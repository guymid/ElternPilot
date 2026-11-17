import { MODELS, OPENROUTER_BASE, apiKey } from "../config";

export interface EmbedResult {
  vectors: Float32Array[];
  tokens: number;
  cost: number;
  ms: number;
  model: string;
}

/** Calls OpenRouter's OpenAI-compatible /embeddings endpoint (returns usage + cost for the trace). */
export async function embed(texts: string[], batchSize = 48): Promise<EmbedResult> {
  const t0 = Date.now();
  const vectors: Float32Array[] = [];
  let tokens = 0;
  let cost = 0;
  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize).map((t) => t.slice(0, 8000));
    let lastErr: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(`${OPENROUTER_BASE}/embeddings`, {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey()}`, "Content-Type": "application/json", "X-Title": "ElternPilot" },
          body: JSON.stringify({ model: MODELS.embedding, input: batch }),
        });
        if (!res.ok) throw new Error(`embeddings ${res.status}: ${(await res.text()).slice(0, 200)}`);
        const json = (await res.json()) as { data: { embedding: number[]; index: number }[]; usage?: { total_tokens?: number; cost?: number } };
        const sorted = [...json.data].sort((a, b) => a.index - b.index);
        for (const d of sorted) vectors.push(normalize(Float32Array.from(d.embedding)));
        tokens += json.usage?.total_tokens ?? 0;
        cost += json.usage?.cost ?? 0;
        lastErr = undefined;
        break;
      } catch (e) {
        lastErr = e;
        await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
      }
    }
    if (lastErr) throw lastErr;
  }
  return { vectors, tokens, cost, ms: Date.now() - t0, model: MODELS.embedding };
}

export function normalize(v: Float32Array): Float32Array {
  let n = 0;
  for (let i = 0; i < v.length; i++) n += v[i] * v[i];
  n = Math.sqrt(n) || 1;
  for (let i = 0; i < v.length; i++) v[i] /= n;
  return v;
}

export function dot(a: Float32Array, b: Float32Array): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}
