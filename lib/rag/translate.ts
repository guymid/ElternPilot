// English translations of PUBLIC knowledge-base chunks, cached on disk so each chunk is translated (and paid
// for) only once: rag/public/translations.json. Only public chunks are translated – never private data.
import { promises as fs } from "fs";
import path from "path";
import { createHash } from "crypto";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { chatModel, costOf } from "../llm";
import { MODELS, PATHS } from "../config";
import { getChunk } from "./store";

export interface ChunkTranslation {
  text: string; // English
  section?: string; // English section heading
  same?: boolean; // the source is already English
}

type Cache = Record<string, ChunkTranslation & { hash: string }>;
const FILE = () => path.join(PATHS.publicIndexDir, "translations.json");

let cache: Cache | null = null;
let lock: Promise<unknown> = Promise.resolve();

async function load(): Promise<Cache> {
  if (cache) return cache;
  try {
    cache = JSON.parse(await fs.readFile(FILE(), "utf8")) as Cache;
  } catch {
    cache = {};
  }
  return cache;
}

async function save() {
  const run = lock.then(async () => {
    const tmp = FILE() + ".tmp";
    await fs.writeFile(tmp, JSON.stringify(cache, null, 0));
    await fs.rename(tmp, FILE());
  });
  lock = run.catch(() => undefined);
  await run;
}

const hashOf = (s: string) => createHash("sha1").update(s).digest("hex").slice(0, 12);

/** Cheap check so English sources (and English-only chunks) are not sent for translation. */
function looksGerman(text: string): boolean {
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? [];
  const de = words.filter((w) => ["der", "die", "das", "und", "nicht", "ist", "mit", "für", "auf", "den", "dem", "sie", "wird", "eine", "oder", "bei", "nach"].includes(w)).length;
  const en = words.filter((w) => ["the", "and", "is", "of", "to", "for", "with", "you", "are", "be", "or", "in", "on"].includes(w)).length;
  return de >= en;
}

async function translateOne(section: string | undefined, text: string) {
  const model = chatModel({ model: MODELS.cheap, maxTokens: 1500, temperature: 0 });
  const r = await model.invoke([
    new SystemMessage(
      `Translate German text from official documents about Elterngeld into clear, faithful English for parents. Keep legal terms in German in brackets the first time (e.g. "partnership bonus (Partnerschaftsbonus)"), keep § references, numbers and amounts exactly. Answer in exactly the input's tag structure${section ? " (<heading>…</heading> then <body>…</body>)" : " (<body>…</body>)"} and nothing else.`,
    ),
    new HumanMessage(`${section ? `<heading>${section}</heading>\n` : ""}<body>\n${text.slice(0, 5000)}\n</body>`),
  ]);
  const out = String(r.content);
  const tag = (t: string) => new RegExp(`<${t}>([\\s\\S]*?)(?:</${t}>|$)`).exec(out)?.[1]?.trim();
  const u = r.usage_metadata;
  return {
    section: section ? tag("heading") : undefined,
    text: tag("body") ?? out.replace(/<\/?(heading|body)>/g, "").trim(),
    cost: costOf(MODELS.cheap, u?.input_tokens ?? 0, u?.output_tokens ?? 0),
  };
}

/** English versions of the given public chunks (from cache, otherwise translated now, 4 at a time). */
export async function translateChunks(ids: string[]): Promise<{ translations: Record<string, ChunkTranslation>; cost: number; translated: number }> {
  const c = await load();
  const translations: Record<string, ChunkTranslation> = {};
  const todo: { id: string; section?: string; text: string; hash: string }[] = [];
  let dirty = false;
  for (const id of [...new Set(ids)].slice(0, 40)) {
    const chunk = await getChunk(id);
    if (!chunk) continue; // unknown or private id – nothing is sent anywhere
    const hash = hashOf(`${chunk.section ?? ""}|${chunk.text}`);
    const hit = c[id];
    if (hit && hit.hash === hash) translations[id] = { text: hit.text, section: hit.section, same: hit.same };
    else if (chunk.lang === "en" || !looksGerman(chunk.text)) {
      c[id] = { hash, text: chunk.text, section: chunk.section, same: true };
      dirty = true;
      translations[id] = c[id];
    } else todo.push({ id, section: chunk.section, text: chunk.text, hash });
  }
  let cost = 0;
  for (let i = 0; i < todo.length; i += 4) {
    const batch = todo.slice(i, i + 4);
    const results = await Promise.allSettled(batch.map((t) => translateOne(t.section, t.text)));
    results.forEach((r, j) => {
      if (r.status !== "fulfilled") return; // leave untranslated; the UI shows the German original
      const t = batch[j];
      cost += r.value.cost;
      dirty = true;
      c[t.id] = { hash: t.hash, text: r.value.text, section: r.value.section };
      translations[t.id] = { text: r.value.text, section: r.value.section };
    });
  }
  if (dirty) await save();
  return { translations, cost, translated: todo.length };
}
