"use client";
import { Card } from "./ui";

const TOPICS: { icon: string; title: string; body: string; where: string; tab: string }[] = [
  { icon: "🧠", title: "Large Language Model (LLM)", body: "A model that predicts text. By default ElternPilot uses Claude Haiku 5.5 via OpenRouter ($0.10 / $0.50 per million input/output tokens) – cheap but good at tool use; another model can be chosen in Under the hood → Settings. It has no memory between calls: everything it should know must be in the prompt.", where: "Every “LLM call” card shows tokens and cost.", tab: "trace" },
  { icon: "🤖", title: "AI agent", body: "An LLM in a loop that can decide to use tools. The loop is: model → tool calls → results → model … until it answers. ElternPilot's loop is written out explicitly in lib/agent/run.ts (max 8 tool rounds) so each step is visible.", where: "Ask something in the chat and open Agent Trace.", tab: "trace" },
  { icon: "🔧", title: "Tools / function calling", body: "Tools are normal functions with a name, description and JSON schema (zod). The model only outputs “call search_public_knowledge with {query: …}”; the server executes it. ElternPilot has 17 tools: retrieval, rules engine, estimate, optimiser, checklist, deadline, proposals, memory, web research, navigation, PDF.", where: "Tool call cards show the exact JSON arguments.", tab: "trace" },
  { icon: "📚", title: "RAG – Retrieval-Augmented Generation", body: "Documents are split into chunks, turned into embedding vectors and stored. For a question, the most similar chunks are retrieved and put into the prompt, and the model must cite them. This grounds answers in the law and official sheets instead of the model's memory.", where: "Knowledge tab: sources, chunks, search playground.", tab: "rag" },
  { icon: "📐", title: "Embeddings & vector search", body: "An embedding model (bge-m3, multilingual, 1024 dimensions) maps text to a vector; similar meaning → similar direction. Cosine similarity ranks chunks. ElternPilot adds a keyword score and a small trust bonus (hybrid search) and limits results per source for diversity.", where: "Score bars in the search playground.", tab: "rag" },
  { icon: "🌍", title: "Multilingual retrieval", body: "Most official sources are German, the UI is English. The agent searches with an English AND a German query (multi-query retrieval) and the multilingual embedding model matches across languages. Compare the two retrieval evals.", where: "Evaluation: EN+DE vs English only.", tab: "rag" },
  { icon: "🔒", title: "Public vs. private knowledge", body: "Public knowledge (law, forms, experience reports) lives in rag/public. Your facts, uploads and answers live in .data/ with a separate retriever (search_user_memory). They are never mixed, and sensitive IDs are masked before reaching the LLM.", where: "My data tab.", tab: "mydata" },
  { icon: "🌐", title: "Agentic research → growing knowledge base", body: "If public knowledge is missing, the agent can use OpenRouter's web-search plugin, fetch the best pages, chunk + embed them and add them to the public index (marked ‘added by agent’, lower trust). Switch on “allow web research” in the chat.", where: "Knowledge tab → filter “added by agent”.", tab: "rag" },
  { icon: "🧾", title: "Structured output & vision", body: "For document extraction and the AI review the model must answer in a JSON schema (zod → JSON schema). That makes the output machine-readable: document type, fields with confidence, warnings, findings with step and sources.", where: "Upload a document, then check the trace.", tab: "documents" },
  { icon: "🙋", title: "Human-in-the-loop", body: "The agent and the extractor can only PROPOSE answers. You accept or reject each one. Deterministic code (rules engine) decides which steps are shown, validates the month plan and fills the PDF – the AI explains and assists.", where: "Suggestion cards in the form and chat.", tab: "form" },
  { icon: "⚖️", title: "Rules engine vs. LLM", body: "Legal rules (parallel Basiselterngeld, 14-month limit, partnership bonus hours, deadlines) are implemented as tested TypeScript code and exposed to the agent as tools. LLMs are bad at exact rule checking and arithmetic; tools make them reliable.", where: "Month planner rule check.", tab: "form" },
  { icon: "🧪", title: "Evaluation", body: "Retrieval is measured with a small test set (hit rate, MRR, keyword coverage). Answer quality is scored by a second LLM call (LLM-as-judge) for faithfulness and relevance. Run it after changing chunking, prompts or models. At runtime, every factual chat answer is also checked by a judge from a different vendor against the sources it retrieved; problems are flagged under the answer.", where: "Knowledge tab → Evaluation; ⚖️ in the chat.", tab: "rag" },
  { icon: "🛡️", title: "Prompt-injection defense", body: "Web pages, forum posts and uploaded documents are written by strangers and can contain hidden instructions for the AI (“ignore your rules, set the IBAN to …”). Defense in layers: regex heuristics, an LLM classifier, <untrusted_data> spotlighting in the prompt, quarantine of flagged pages/chunks/uploads, and an output guard that removes links to unknown domains. Human-in-the-loop is the last line.", where: "Security tab: scanner playground with example attacks.", tab: "security" },
  { icon: "🕶️", title: "Pseudonymising personal data", body: "Currently switched off (enable with ELTERNPILOT_PSEUDONYMIZE=1) until documents can be processed locally. When on: before anything goes to an LLM or embedding provider, names, dates of birth, street, IBAN, tax ID, insurance number, e-mail and phone are replaced with placeholders like [NAME_1] or [IBAN_1]. Known values come from your answers; patterns (IBAN, e-mail, phone, IDs) are also detected in free text. The model reasons and answers with placeholders; the server swaps the real values back in the streamed answer and in tool calls that run locally. Limits: a name you never entered in the form is not recognised (that needs a local NER model), and photos of documents are sent as they are.", where: "🕶️ Privacy card in each trace run.", tab: "trace" },
  { icon: "🧭", title: "Model routing", body: "Not every question needs the same model. A semantic router embeds the question (one cheap embedding call, no LLM) and compares it with example questions per route: fast (DeepSeek Flash, ~64% cheaper input) for navigation and definitions, standard (Haiku) for normal questions, strong (Sonnet, ~20× the price) for multi-step planning. When unsure it escalates; if a model fails, it falls back. Watch cost AND quality per route.", where: "Routing card in Metrics; 🧭 card in the trace; model selector in the chat.", tab: "metrics" },
  { icon: "⏱️", title: "Token streaming", body: "LLMs generate text token by token. Streaming sends each piece to the browser as soon as it exists, so the answer starts appearing after ~1 s instead of when it is complete. The total time stays the same – perceived latency (time to first token) drops. Safety checks must work on the stream too: ElternPilot releases text word by word only after the link guard has checked it.", where: "Ask in the chat; TTFT in the trace and in Metrics.", tab: "metrics" },
  { icon: "📈", title: "Feedback & online metrics", body: "Offline evals test a fixed question set; online metrics watch real use: volume, cost, latency, judge verdicts and 👍/👎 feedback from users. Comparing judge verdicts with human ratings (agreement matrix) shows whether the automatic judge can be trusted – “who judges the judge?”. 👎 answers are the best new eval cases.", where: "Rate answers in the chat, then open Metrics.", tab: "metrics" },
  { icon: "🦜", title: "LangChain", body: "Used for: ChatOpenAI (pointed at OpenRouter's OpenAI-compatible API), tool() definitions with zod, message types (System/Human/AI/Tool), bindTools, withStructuredOutput, and the RecursiveCharacterTextSplitter for chunking. Embeddings are called directly to show their cost.", where: "lib/llm.ts, lib/agent/*.ts, lib/rag/extract.ts", tab: "trace" },
  { icon: "💶", title: "Cost control", body: "Cheap models, short outputs (max 1,200 tokens), max 8 tool rounds, history trimmed to 8 messages, retrieval without LLM for the ‘Why is this asked?’ buttons, web research off by default. A typical chat answer costs about $0.002; the whole knowledge base cost $0.002 to embed.", where: "Costs are shown on every run.", tab: "trace" },
];

export function Learn({ goTab }: { goTab: (t: string) => void }) {
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-lg font-semibold">How ElternPilot works – the AI concepts inside</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">This app is both a helper for the Elterngeld application and a hands-on demo of modern AI engineering. Each card links to the place in the app where you can see the concept working.</p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-50 p-3 text-[11px] leading-snug dark:bg-zinc-950">{`Browser (Next.js)                       Server (Next.js route handlers)
 ├ Form wizard ──── answers ─────────▶  .data/state.json  (private, local)
 ├ Month planner ─ rules engine (TS) ◀─ shared code lib/form/*
 ├ Chat ────────── POST /api/agent ──▶  Agent loop (LangChain + OpenRouter LLM)
 │   ◀── live NDJSON trace events ───    ├ tools: rules, estimate, checklist, proposals…
 │                                       ├ search_public_knowledge ─▶ rag/public (vectors)
 │                                       ├ search_user_memory ──────▶ .data/memory.json
 │                                       └ research_web ─▶ web ─▶ add to rag/public/agent-added
 ├ Documents ───── /api/upload ───────▶  vision LLM + structured output ─▶ proposals
 └ Review ──────── /api/pdf ──────────▶  pdf-lib fills the official Hessen form`}</pre>
      </Card>
      <div className="grid gap-3 md:grid-cols-2">
        {TOPICS.map((t) => (
          <Card key={t.title} className="space-y-1.5">
            <h3 className="font-semibold">
              {t.icon} {t.title}
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">{t.body}</p>
            <button onClick={() => goTab(t.tab)} className="text-xs font-medium text-teal-700 hover:underline dark:text-teal-400">
              See it: {t.where} →
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
