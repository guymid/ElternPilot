import { promises as fs } from "fs";
import path from "path";
import { MODELS, PATHS, isOfficialHost } from "../config";
import { embed } from "./embed";
import { chunkHtml, chunkPdf, type RawChunk } from "./extract";
import { loadAll, saveDir, type Chunk, type IndexFile } from "./store";
import type { SourceDef } from "./sources";
import { scanText, type ScanResult } from "../security/injection";

const UA = "Mozilla/5.0 (compatible; ElternPilot-learning-project/0.1)";
const MAX_BYTES = 8_000_000;

export async function fetchBytes(src: SourceDef): Promise<{ bytes: Uint8Array; contentType: string }> {
  if (src.localPath) {
    const b = await fs.readFile(path.join(process.cwd(), src.localPath));
    return { bytes: new Uint8Array(b), contentType: src.format === "pdf" ? "application/pdf" : "text/html" };
  }
  const cacheFile = path.join(PATHS.rawDir, `${src.id}.${src.format}`);
  try {
    const b = await fs.readFile(cacheFile);
    return { bytes: new Uint8Array(b), contentType: src.format === "pdf" ? "application/pdf" : "text/html" };
  } catch {
    /* not cached */
  }
  const { bytes, contentType } = await safeFetch(src.url);
  await fs.mkdir(PATHS.rawDir, { recursive: true });
  await fs.writeFile(cacheFile, bytes);
  return { bytes, contentType };
}

/** Fetch a public URL with basic SSRF protection and size limits. */
export async function safeFetch(url: string): Promise<{ bytes: Uint8Array; contentType: string }> {
  const u = new URL(url);
  if (!/^https?:$/.test(u.protocol)) throw new Error("Only http(s) URLs are allowed");
  if (/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1)/i.test(u.hostname) || u.hostname.endsWith(".local"))
    throw new Error("Private network addresses are not allowed");
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,application/pdf;q=0.9,*/*;q=0.5" }, redirect: "follow", signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const contentType = res.headers.get("content-type") ?? "";
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.byteLength > MAX_BYTES) throw new Error("Document too large");
  return { bytes: buf, contentType };
}

export async function chunkSource(src: SourceDef, bytes: Uint8Array, contentType: string): Promise<RawChunk[]> {
  const isPdf = src.format === "pdf" || contentType.includes("pdf");
  if (isPdf) return chunkPdf(bytes, src);
  return chunkHtml(new TextDecoder("utf-8").decode(bytes), src);
}

function toChunks(src: SourceDef, raw: RawChunk[], addedBy: "curated" | "agent", offset = 0): Chunk[] {
  return raw.map((r, i) => ({
    id: `${src.id}#${offset + i}`,
    sourceId: src.id,
    title: src.title,
    url: r.url,
    kind: src.kind,
    trust: src.trust,
    lang: src.lang,
    section: r.section,
    page: r.page,
    text: r.text,
    addedBy,
  }));
}

const embedText = (c: Chunk) => `${c.title}${c.section ? ` – ${c.section}` : ""}\n${c.text}`;

/** Build the curated public index from scratch. */
export async function ingestAll(sources: SourceDef[], log: (s: string) => void = console.log) {
  const chunks: Chunk[] = [];
  const meta: IndexFile["sources"] = [];
  for (const src of sources) {
    try {
      const { bytes, contentType } = await fetchBytes(src);
      const raw = await chunkSource(src, bytes, contentType);
      const cs = toChunks(src, raw, "curated");
      chunks.push(...cs);
      meta.push({ ...src, addedBy: "curated", chunkCount: cs.length, fetchedAt: new Date().toISOString() });
      log(`✓ ${src.id}: ${cs.length} chunks`);
    } catch (e) {
      log(`✗ ${src.id}: ${(e as Error).message}`);
    }
  }
  log(`embedding ${chunks.length} chunks with ${MODELS.embedding} …`);
  const e = await embed(chunks.map(embedText));
  const index: IndexFile = { model: MODELS.embedding, dims: e.vectors[0].length, createdAt: new Date().toISOString(), sources: meta, chunks };
  await saveDir(PATHS.publicIndexDir, index, e.vectors);
  log(`saved ${chunks.length} chunks · ${e.tokens} tokens · $${e.cost.toFixed(5)} · ${e.ms} ms`);
  return { chunks: chunks.length, tokens: e.tokens, cost: e.cost };
}

/** Called by the agent's research tool: add ONE public web page to the agent-added index. */
export async function ingestUrl(url: string, title: string, why: string) {
  const { index: all } = await loadAll();
  const existing = all.sources.find((s) => s.url === url);
  if (existing) return { alreadyIndexed: true, sourceId: existing.id, added: 0, chunkIds: all.chunks.filter((c) => c.sourceId === existing.id).map((c) => c.id), cost: 0 };
  const host = new URL(url).hostname.replace(/^www\./, "");
  const official = isOfficialHost(host);
  const src: SourceDef = {
    id: `web-${host.replace(/[^a-z0-9]/gi, "-")}-${Date.now().toString(36)}`,
    title: title || host,
    url,
    kind: official ? "official" : "community",
    trust: official ? 2 : 1,
    lang: /\.de$/.test(host) ? "de" : "en",
    format: url.toLowerCase().endsWith(".pdf") ? "pdf" : "html",
    addedBy: "agent",
    note: `Added by ElternPilot agent: ${why}`.slice(0, 300),
  };
  const { bytes, contentType } = await safeFetch(url);
  const raw = (await chunkSource(src, bytes, contentType)).slice(0, 60);
  if (!raw.length) throw new Error("No readable text found on that page");
  // Prompt-injection check BEFORE the page can reach the public index (and therefore every future answer).
  const security = await scanText(raw.map((r) => r.text).join("\n\n"), url, { llm: true });
  if (security.blocked) {
    await quarantine(url, title, security);
    return { alreadyIndexed: false, rejected: true as const, sourceId: src.id, added: 0, chunkIds: [] as string[], cost: security.cost, security };
  }
  const chunks = toChunks(src, raw, "agent");
  const e = await embed(chunks.map(embedText));
  // append to agent-added index
  const dir = PATHS.agentIndexDir;
  let idx: IndexFile = { model: e.model, dims: e.vectors[0].length, createdAt: new Date().toISOString(), sources: [], chunks: [] };
  let vecs: Float32Array[] = [];
  try {
    idx = JSON.parse(await fs.readFile(path.join(dir, "index.json"), "utf8"));
    const buf = await fs.readFile(path.join(dir, "vectors.bin"));
    const flat = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
    vecs = idx.chunks.map((_, i) => flat.slice(i * idx.dims, (i + 1) * idx.dims));
  } catch {
    /* first agent-added doc */
  }
  idx.sources.push({ ...src, chunkCount: chunks.length, fetchedAt: new Date().toISOString() });
  idx.chunks.push(...chunks);
  vecs.push(...e.vectors);
  await saveDir(dir, idx, vecs);
  return { alreadyIndexed: false, sourceId: src.id, kind: src.kind, trust: src.trust, added: chunks.length, chunkIds: chunks.map((c) => c.id), cost: e.cost + security.cost, security };
}

/** Rejected pages are logged (not indexed) so they can be inspected in the Security tab. */
async function quarantine(url: string, title: string, security: ScanResult) {
  const file = path.join(PATHS.agentIndexDir, "quarantine.json");
  let list: unknown[] = [];
  try {
    list = JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    /* first entry */
  }
  list.push({ url, title, at: new Date().toISOString(), security });
  await fs.mkdir(PATHS.agentIndexDir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(list.slice(-100), null, 1));
}

export async function readQuarantine(): Promise<{ url: string; title: string; at: string; security: ScanResult }[]> {
  try {
    return JSON.parse(await fs.readFile(path.join(PATHS.agentIndexDir, "quarantine.json"), "utf8"));
  } catch {
    return [];
  }
}
