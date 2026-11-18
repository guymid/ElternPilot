// The models an admin can choose from in Admin → Settings: a fixed, hand-picked list (LISTED below). To offer
// another model, add a row. Prices and capabilities are refreshed from OpenRouter's public model list (no API
// key and no user data are sent, kept in memory for an hour); if that fails, the values saved here are used.
import { OPENROUTER_BASE } from "./config";
import { registerPrices } from "./llm";

export interface ModelInfo {
  /** the short name shown in the dropdown */
  label: string;
  /** the OpenRouter id that is sent with the request ("~vendor/…-latest" ids always point to the newest version) */
  id: string;
  /** USD per 1M tokens */
  inPrice: number;
  outPrice: number;
  context: number;
  /** tool calling – required for the chat agent (main, fast and strong model) */
  tools: boolean;
  /** JSON-schema structured output – required for the evaluation model */
  structured: boolean;
  /** false = the model takes no temperature; OpenRouter silently drops the parameter */
  temperature: boolean;
  /** false = one of the app's built-in default models: not offered in the dropdowns unless it is the default or in use */
  listed: boolean;
}

type Row = Omit<ModelInfo, "listed">;

export interface Catalog {
  models: ModelInfo[];
  /** false = OpenRouter's list could not be loaded; prices and capabilities are the values saved in this file */
  live: boolean;
  error?: string;
}

// Values as listed by OpenRouter on 18 Nov 2026.
//
// Deliberately NOT on the list, although they were requested (checked on 18 Nov 2026):
//  - not chat models: text-embedding-3-large, text-embedding-3-small, qwen3-embedding-8b (embeddings – the
//    embedding model cannot be switched without re-embedding the knowledge base), gemini-3.1-flash-image (image
//    generation, no tool calling)
//  - gpt-6-luna:batch: OpenRouter refuses it on the chat endpoint (batch jobs only)
//  - blocked by this OpenRouter account's zero-data-retention guardrail (no ZDR endpoint exists):
//    gemini-2.5-flash, gemini-2.5-flash-lite, gpt-audio, gpt-audio-mini. Add a row once the guardrail allows them.
//  - not offered by OpenRouter's chat API under that name: whisper-large-v3-turbo, gemini-3.8-flash-tts,
//    gemini-3.8-flash-lite-tts, jev-latest, jev-1.13, gpt-6-luna-decisions
const LISTED: Row[] = [
  { label: "gpt-5-nano-2025-08-07", id: "openai/gpt-5-nano", inPrice: 0.05, outPrice: 0.4, context: 400000, tools: true, structured: true, temperature: false },
  { label: "gpt-4.1-mini-2025-04-14", id: "openai/gpt-4.1-mini", inPrice: 0.4, outPrice: 1.6, context: 1047576, tools: true, structured: true, temperature: true },
  { label: "gpt-4o-mini", id: "openai/gpt-4o-mini", inPrice: 0.15, outPrice: 0.6, context: 128000, tools: true, structured: true, temperature: true },
  { label: "gpt-5.4-nano", id: "openai/gpt-5.4-nano", inPrice: 0.2, outPrice: 1.25, context: 400000, tools: true, structured: true, temperature: false },
  { label: "gpt-5-mini-2025-08-07", id: "openai/gpt-5-mini", inPrice: 0.25, outPrice: 2, context: 400000, tools: true, structured: true, temperature: false },
  { label: "gpt-5.4-mini", id: "openai/gpt-5.4-mini", inPrice: 0.75, outPrice: 4.5, context: 400000, tools: true, structured: true, temperature: false },
  { label: "gpt-5.2", id: "openai/gpt-5.2", inPrice: 1.75, outPrice: 14, context: 400000, tools: true, structured: true, temperature: false },
  { label: "gpt-5.4", id: "openai/gpt-5.4", inPrice: 2.5, outPrice: 15, context: 1050000, tools: true, structured: true, temperature: false },
  { label: "gpt-6-luna", id: "openai/gpt-6-luna", inPrice: 0.1, outPrice: 0.5, context: 1050000, tools: true, structured: true, temperature: false },
  { label: "gpt-6.1-sol", id: "openai/gpt-6.1-sol", inPrice: 2, outPrice: 10, context: 1050000, tools: true, structured: true, temperature: false },
  { label: "gpt-6.1-terra", id: "openai/gpt-6.1-terra", inPrice: 1, outPrice: 5, context: 1050000, tools: true, structured: true, temperature: false },
  { label: "gpt-mini-latest", id: "~openai/gpt-mini-latest", inPrice: 0.75, outPrice: 4.5, context: 400000, tools: true, structured: true, temperature: false },
  { label: "claude-4.5-haiku", id: "anthropic/claude-haiku-4.5", inPrice: 1, outPrice: 5, context: 200000, tools: true, structured: true, temperature: true },
  { label: "claude-sonnet-5.5", id: "anthropic/claude-sonnet-5.5", inPrice: 2, outPrice: 10, context: 1000000, tools: true, structured: true, temperature: false },
  { label: "claude-sonnet-latest", id: "~anthropic/claude-sonnet-latest", inPrice: 2, outPrice: 10, context: 1000000, tools: true, structured: true, temperature: false },
  { label: "gemini-3.8-flash", id: "google/gemini-3.8-flash", inPrice: 0.825, outPrice: 4.125, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "gemini-flash-latest", id: "~google/gemini-flash-latest", inPrice: 1.5, outPrice: 7.5, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "gemma-4-31b-it", id: "google/gemma-4-31b-it", inPrice: 0.2, outPrice: 0.4, context: 262144, tools: true, structured: true, temperature: true },
  { label: "deepseek-v4.1-flash", id: "deepseek/deepseek-v4.1-flash", inPrice: 0.3, outPrice: 1.2, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "deepseek-flash-latest", id: "~deepseek/deepseek-flash-latest", inPrice: 0.036, outPrice: 0.5, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "deepseek-v4-flash-latest", id: "~deepseek/deepseek-v4-flash-latest", inPrice: 0.0434, outPrice: 0.3, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "mistral-large-4-0", id: "mistralai/mistral-large-4-0", inPrice: 0.7, outPrice: 2.1, context: 1048576, tools: true, structured: true, temperature: true },
  { label: "minimax-m2.7", id: "minimax/minimax-m2.7", inPrice: 0.21, outPrice: 0.84, context: 196608, tools: true, structured: false, temperature: true },
];

// The app's built-in defaults (lib/config.ts) that are not on the list above. Known here so that their price and
// capabilities are shown and "Reset to defaults" keeps working.
const BUILTIN_DEFAULTS: Row[] = [
  { label: "claude-haiku-5.5", id: "anthropic/claude-haiku-5.5", inPrice: 0.1, outPrice: 0.5, context: 1000000, tools: true, structured: true, temperature: false },
  { label: "deepseek-v4.1-flash-1017", id: "deepseek/deepseek-v4.1-flash-1017", inPrice: 0.036, outPrice: 0.5, context: 1048576, tools: true, structured: true, temperature: true },
];

const ALL: ModelInfo[] = [...BUILTIN_DEFAULTS.map((m) => ({ ...m, listed: false })), ...LISTED.map((m) => ({ ...m, listed: true }))];

interface RawModel {
  id: string;
  context_length?: number;
  pricing?: { prompt?: string; completion?: string };
  supported_parameters?: string[];
}

const TTL_MS = 60 * 60 * 1000;
let cache: { at: number; catalog: Promise<Catalog> } | null = null;
const round = (x: number) => Math.round(x * 1e4) / 1e4;
const pricesOf = (models: ModelInfo[]) => Object.fromEntries(models.map((m) => [m.id, [m.inPrice, m.outPrice] as [number, number]]));

async function load(): Promise<Catalog> {
  try {
    const res = await fetch(`${OPENROUTER_BASE}/models`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`OpenRouter ${res.status}`);
    const raw = new Map(((await res.json()) as { data: RawModel[] }).data.map((m) => [m.id, m]));
    // a listed model that OpenRouter no longer offers is dropped; the others get today's price and capabilities
    const models = ALL.flatMap((m): ModelInfo[] => {
      const r = raw.get(m.id);
      if (!r) return [];
      const params = r.supported_parameters ?? [];
      const inPrice = Number(r.pricing?.prompt) * 1e6;
      const outPrice = Number(r.pricing?.completion) * 1e6;
      return [{ ...m, inPrice: inPrice >= 0 ? round(inPrice) : m.inPrice, outPrice: outPrice >= 0 ? round(outPrice) : m.outPrice, context: r.context_length ?? m.context, tools: params.includes("tools"), structured: params.includes("structured_outputs"), temperature: params.includes("temperature") }];
    });
    if (!models.length) throw new Error("OpenRouter listed none of the configured models");
    registerPrices(pricesOf(models));
    return { models, live: true };
  } catch (e) {
    cache = null; // try again on the next request
    registerPrices(pricesOf(ALL));
    return { models: ALL, live: false, error: (e as Error).message };
  }
}

export function modelCatalog(): Promise<Catalog> {
  if (!cache || Date.now() - cache.at > TTL_MS) cache = { at: Date.now(), catalog: load() };
  return cache.catalog;
}
