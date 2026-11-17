// File-based vector store for PUBLIC knowledge. Two parts:
//   rag/public/index.json + vectors.bin            ← curated sources (scripts/ingest.ts)
//   rag/public/agent-added/index.json + vectors.bin ← pages the agent researched at runtime
// User-specific information is NEVER stored here (see lib/store/user.ts).
import { promises as fs } from "fs";
import path from "path";
import { PATHS } from "../config";
import { dot, embed } from "./embed";
import type { SourceDef, SourceKind } from "./sources";

export interface Chunk {
  id: string;
  sourceId: string;
  title: string;
  url: string;
  kind: SourceKind;
  trust: number;
  lang: string;
  section?: string;
  page?: number;
  text: string;
  addedBy?: "curated" | "agent";
}

export interface IndexFile {
  model: string;
  dims: number;
  createdAt: string;
  sources: (SourceDef & { chunkCount: number; fetchedAt: string })[];
  chunks: Chunk[];
}

interface Loaded {
  index: IndexFile;
  vectors: Float32Array[];
}

const cache = new Map<string, { mtime: number; data: Loaded }>();

async function loadDir(dir: string): Promise<Loaded | null> {
  const ip = path.join(dir, "index.json");
  const vp = path.join(dir, "vectors.bin");
  let stat;
  try {
    stat = await fs.stat(ip);
  } catch {
    return null;
  }
  const hit = cache.get(dir);
  if (hit && hit.mtime === stat.mtimeMs) return hit.data;
  const index = JSON.parse(await fs.readFile(ip, "utf8")) as IndexFile;
  const buf = await fs.readFile(vp);
  const all = new Float32Array(buf.buffer, buf.byteOffset, buf.byteLength / 4);
  const vectors = index.chunks.map((_, i) => all.subarray(i * index.dims, (i + 1) * index.dims));
  const data = { index, vectors };
  cache.set(dir, { mtime: stat.mtimeMs, data });
  return data;
}

export async function saveDir(dir: string, index: IndexFile, vectors: Float32Array[]) {
  await fs.mkdir(dir, { recursive: true });
  const flat = new Float32Array(vectors.length * index.dims);
  vectors.forEach((v, i) => flat.set(v, i * index.dims));
  await fs.writeFile(path.join(dir, "vectors.bin"), Buffer.from(flat.buffer));
  await fs.writeFile(path.join(dir, "index.json"), JSON.stringify(index));
  cache.delete(dir);
}

export async function loadAll(): Promise<Loaded> {
  const a = await loadDir(PATHS.publicIndexDir);
  const b = await loadDir(PATHS.agentIndexDir);
  const index: IndexFile = {
    model: a?.index.model ?? b?.index.model ?? "",
    dims: a?.index.dims ?? b?.index.dims ?? 0,
    createdAt: a?.index.createdAt ?? "",
    sources: [...(a?.index.sources ?? []), ...(b?.index.sources ?? [])],
    chunks: [...(a?.index.chunks ?? []), ...(b?.index.chunks ?? [])],
  };
  return { index, vectors: [...(a?.vectors ?? []), ...(b?.vectors ?? [])] };
}

export interface SearchHit {
  chunk: Chunk;
  score: number;
  vectorScore: number;
  keywordScore: number;
  trustBonus: number;
}

export interface SearchOptions {
  k?: number;
  kinds?: SourceKind[];
  minTrust?: number;
  sourceIds?: string[];
}

const STOP = new Set(["what", "when", "which", "does", "with", "that", "this", "have", "from", "your", "much", "how", "der", "die", "das", "und", "oder", "eine", "einer", "ist", "wird", "for", "the", "and", "can", "ich", "wie"]);

export function keywordScore(query: string, text: string): number {
  const terms = [...new Set(query.toLowerCase().split(/[^a-zäöüß0-9§]+/).filter((t) => t.length >= 4 && !STOP.has(t)))];
  if (!terms.length) return 0;
  const lower = text.toLowerCase();
  return terms.filter((t) => lower.includes(t)).length / terms.length;
}

/** Hybrid search: cosine similarity + keyword overlap + small trust bonus. Returns a score breakdown for teaching. */
export async function searchPublic(query: string, opts: SearchOptions = {}) {
  const { index, vectors } = await loadAll();
  if (!index.chunks.length) return { hits: [] as SearchHit[], embedding: null, total: 0 };
  const e = await embed([query]);
  const q = e.vectors[0];
  const hits: SearchHit[] = [];
  index.chunks.forEach((c, i) => {
    if (opts.kinds && !opts.kinds.includes(c.kind)) return;
    if (opts.minTrust && c.trust < opts.minTrust) return;
    if (opts.sourceIds && !opts.sourceIds.includes(c.sourceId)) return;
    const vs = dot(q, vectors[i]);
    const ks = keywordScore(query, `${c.section ?? ""} ${c.text}`);
    const tb = (c.trust - 1) * 0.015;
    hits.push({ chunk: c, vectorScore: round(vs), keywordScore: round(ks), trustBonus: round(tb), score: round(vs + 0.12 * ks + tb) });
  });
  hits.sort((x, y) => y.score - x.score);
  // diversity: at most 2 chunks per source in the top-k
  const perSource = new Map<string, number>();
  const top: SearchHit[] = [];
  for (const h of hits) {
    const n = perSource.get(h.chunk.sourceId) ?? 0;
    if (n >= 2) continue;
    perSource.set(h.chunk.sourceId, n + 1);
    top.push(h);
    if (top.length >= (opts.k ?? 6)) break;
  }
  return { hits: top, embedding: { tokens: e.tokens, cost: e.cost, ms: e.ms, model: e.model }, total: index.chunks.length };
}

const round = (x: number) => Math.round(x * 1000) / 1000;

export async function getChunk(id: string): Promise<Chunk | undefined> {
  const { index } = await loadAll();
  return index.chunks.find((c) => c.id === id);
}
