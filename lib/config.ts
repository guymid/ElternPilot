import path from "path";

// Models chosen for low cost (checked on OpenRouter, Nov 2026):
//  - anthropic/claude-haiku-5.5: $0.10 / $0.50 per 1M tokens, tool calling + vision → agent, extraction, review
//  - baai/bge-m3: $0.01 per 1M tokens, multilingual (German sources ↔ English questions) → embeddings
//  - openai/gpt-6-luna: $0.10 / $0.50 per 1M tokens, structured output → judge for chat answers
//  - deepseek/deepseek-v4.1-flash-1017: $0.036 / $0.50 → "fast" route (simple questions)
//  - anthropic/claude-sonnet-5.5: $2 / $10 → "strong" route (complex planning, used rarely)
export const MODELS = {
  agent: process.env.ELTERNPILOT_AGENT_MODEL ?? "anthropic/claude-haiku-5.5",
  // Model routing (lib/agent/router.ts): simple questions → fast, complex planning → strong, everything else → agent.
  fast: process.env.ELTERNPILOT_FAST_MODEL ?? "deepseek/deepseek-v4.1-flash-1017",
  strong: process.env.ELTERNPILOT_STRONG_MODEL ?? "anthropic/claude-sonnet-5.5",
  cheap: process.env.ELTERNPILOT_CHEAP_MODEL ?? "anthropic/claude-haiku-5.5",
  vision: process.env.ELTERNPILOT_VISION_MODEL ?? "anthropic/claude-haiku-5.5",
  embedding: process.env.ELTERNPILOT_EMBED_MODEL ?? "baai/bge-m3",
  // LLM-as-judge for chat answers: deliberately a different vendor than the agent (no self-grading bias).
  judge: process.env.ELTERNPILOT_JUDGE_MODEL ?? "openai/gpt-6-luna",
  // Prompt-injection classifier: also not the agent's model, so an attack tuned against one model is less likely to fool both.
  guard: process.env.ELTERNPILOT_GUARD_MODEL ?? "openai/gpt-6-luna",
};

export const OPENROUTER_BASE = "https://openrouter.ai/api/v1";

/** Government / official Elterngeld domains (subdomains included): higher trust when researched, always allowed as links. */
export const OFFICIAL_DOMAINS = ["bund.de", "gesetze-im-internet.de", "familienportal.de", "familienatlas.de", "hessen.de", "bmfsfj.de", "berlin.de", "elterngeld-digital.de"];
export const isOfficialHost = (host: string) => OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));

export function apiKey(): string {
  const k = process.env.OPENROUTER_API_KEY;
  if (!k) throw new Error("OPENROUTER_API_KEY is not set (.env.local)");
  return k;
}

export const PATHS = {
  publicIndexDir: path.join(process.cwd(), "rag", "public"),
  agentIndexDir: path.join(process.cwd(), "rag", "public", "agent-added"),
  rawDir: path.join(process.cwd(), "rag", "public", "raw"),
  dataDir: path.join(process.cwd(), ".data"),
};

/** Sampling temperature of the chat agent. Structured tasks (judge, extraction, review, evals) always use 0. */
export const DEFAULT_TEMPERATURE = 0.2;

/** Safety budget per agent turn (limited credits). maxToolRounds and maxOutputTokens are the defaults of Admin → Settings. */
export const LIMITS = {
  maxToolRounds: 8,
  maxOutputTokens: 1200,
  webSearchMaxResults: 3,
};
