import path from "path";

// Models chosen for low cost (checked on OpenRouter, Nov 2026):
//  - anthropic/claude-haiku-5.5: $0.10 / $0.50 per 1M tokens, tool calling + vision → agent, extraction, review
//  - baai/bge-m3: $0.01 per 1M tokens, multilingual (German sources ↔ English questions) → embeddings
//  - openai/gpt-6-luna: $0.10 / $0.50 per 1M tokens, structured output → judge for chat answers
export const MODELS = {
  agent: process.env.ELTERNPILOT_AGENT_MODEL ?? "anthropic/claude-haiku-5.5",
  cheap: process.env.ELTERNPILOT_CHEAP_MODEL ?? "anthropic/claude-haiku-5.5",
  vision: process.env.ELTERNPILOT_VISION_MODEL ?? "anthropic/claude-haiku-5.5",
  embedding: process.env.ELTERNPILOT_EMBED_MODEL ?? "baai/bge-m3",
  // LLM-as-judge for chat answers: deliberately a different vendor than the agent (no self-grading bias).
  judge: process.env.ELTERNPILOT_JUDGE_MODEL ?? "openai/gpt-6-luna",
};

export const OPENROUTER_BASE = "https://openrouter.ai/api/v1";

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

/** Safety budget per agent turn (limited credits). */
export const LIMITS = {
  maxToolRounds: 8,
  maxOutputTokens: 1200,
  webSearchMaxResults: 3,
};
