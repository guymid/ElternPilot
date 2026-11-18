import { ChatOpenAI } from "@langchain/openai";
import { MODELS, OPENROUTER_BASE, apiKey, LIMITS, DEFAULT_TEMPERATURE } from "./config";

// Prices in USD per 1M tokens (OpenRouter, Nov 2026) – used to show cost per call in the trace.
const PRICES: Record<string, [number, number]> = {
  "anthropic/claude-haiku-5.5": [0.1, 0.5],
  "openai/gpt-6-luna": [0.1, 0.5],
  "deepseek/deepseek-v4.1-flash-1017": [0.036, 0.5],
  "anthropic/claude-sonnet-5.5": [2, 10],
  "baai/bge-m3": [0.01, 0],
};

/** Adds prices of models chosen in Admin → Settings (taken from OpenRouter's model list), so their cost is shown correctly. */
export function registerPrices(prices: Record<string, [number, number]>) {
  Object.assign(PRICES, prices);
}

export function costOf(model: string, input: number, output: number): number {
  const p = PRICES[model] ?? [0.5, 1.5];
  return (input * p[0] + output * p[1]) / 1e6;
}

export function chatModel(opts: { model?: string; maxTokens?: number; temperature?: number; reasoningTokens?: number } = {}) {
  const reasoning = opts.reasoningTokens ?? 512;
  return new ChatOpenAI({
    model: opts.model ?? MODELS.agent,
    apiKey: apiKey(),
    temperature: opts.temperature ?? DEFAULT_TEMPERATURE,
    // max_tokens counts hidden reasoning tokens TOO. Without this allowance a model that thinks a lot (Sonnet used
    // ~600 of 1,200) has little or nothing left for the visible answer, which then ends mid-sentence or is empty.
    // The reasoning cap is soft, so the allowance is 1.5× the cap.
    maxTokens: (opts.maxTokens ?? LIMITS.maxOutputTokens) + Math.ceil(reasoning * 1.5),
    maxRetries: 1,
    timeout: 90_000,
    // OpenRouter: cap hidden "thinking" tokens so structured answers are not cut off (and cost stays low)
    modelKwargs: { reasoning: { max_tokens: reasoning } },
    configuration: {
      baseURL: OPENROUTER_BASE,
      defaultHeaders: { "X-Title": "ElternPilot (learning project)" },
    },
  });
}

/** Plain OpenRouter call used for features LangChain doesn't expose (web search plugin, PDF/file input). */
export async function openrouterRaw(body: Record<string, unknown>) {
  const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey()}`, "Content-Type": "application/json", "X-Title": "ElternPilot (learning project)" },
    body: JSON.stringify({ usage: { include: true }, ...body }),
  });
  if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return (await res.json()) as {
    choices: { message: { content: string; annotations?: { type: string; url_citation?: { url: string; title?: string; content?: string } }[] } }[];
    usage?: { prompt_tokens: number; completion_tokens: number; cost?: number };
  };
}
