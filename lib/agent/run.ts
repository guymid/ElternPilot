// The agent loop, written out explicitly (instead of a black-box AgentExecutor) so every step is
// visible in the Agent Trace tab:  LLM call → tool calls → tool results → LLM call → … → final answer.
import { AIMessage, HumanMessage, SystemMessage, ToolMessage, type AIMessageChunk, type BaseMessage } from "@langchain/core/messages";
import { chatModel, costOf } from "../llm";
import { OFFICIAL_DOMAINS } from "../config";
import { SYSTEM_PROMPT } from "./prompt";
import { buildTools, answersSummary, type AgentContext } from "./tools";
import { readState, updateState, appendTrace, newId, type TraceEvent } from "../store/user";
import { buildSteps, parentName, applicants } from "../form/engine";
import { judgeAnswer, needsJudging, type JudgeResult } from "./judge";
import { guardLinks } from "../security/injection";
import { loadAll } from "../rag/store";
import { routeMessage, fallbackRoute, routeModels, type Route, type RouteDecision } from "./router";
import { getSettings } from "../settings";
import { pseudonymizerFor } from "../privacy/pii";

/** Tools whose arguments leave our server (web search, public-index embeddings): they get placeholders, never real values. */
const OUTBOUND_TOOLS = new Set(["research_web", "search_public_knowledge", "find_office"]);

export interface RunInput {
  message: string;
  currentStep?: string;
  allowWeb?: boolean;
  /** "fast" | "standard" | "strong" to bypass the router; anything else = automatic routing */
  route?: string;
}

export async function runAgent(input: RunInput, onEvent: (e: TraceEvent) => void) {
  const runId = newId("run");
  const t0 = Date.now();
  // Admin → Settings, read once per run so a change never applies halfway through an answer.
  const cfg = await getSettings();
  const ROUTE_MODEL = routeModels(cfg);
  const events: TraceEvent[] = [];
  const emit = (type: string, data: Record<string, unknown>) => {
    const ev: TraceEvent = { runId, t: Date.now() - t0, type, ...data };
    events.push(ev);
    onEvent(ev);
  };
  // live-only events (streamed tokens): sent to the browser, NOT stored in the trace file
  const emitLive = (type: string, data: Record<string, unknown>) => onEvent({ runId, t: Date.now() - t0, type, ...data });
  const ctx: AgentContext = { runId, allowWeb: !!input.allowWeb, currentStep: input.currentStep, emit, citations: {}, extraCost: { usd: 0 } };
  const tools = buildTools(ctx);
  const toolByName = Object.fromEntries(tools.map((t) => [t.name, t]));

  const state = await readState();
  const a = state.answers;
  const inst = buildSteps(a).find((i) => i.key === input.currentStep);
  const contextNote = [
    `Today: ${new Date().toISOString().slice(0, 10)}.`,
    `Applicants: ${applicants(a).map((p) => `${p} = ${parentName(a, p)}`).join(", ")}${a["setup.applicants"] ? "" : " (not decided yet)"}.`,
    inst ? `The user is currently looking at step "${inst.key}" – ${inst.step.title} (form section ${inst.step.section}).` : "",
    `Known answers (sensitive values masked): ${JSON.stringify(answersSummary(a)).slice(0, 2500)}`,
  ].join("\n");

  // Privacy: personal data is replaced by placeholders ([NAME_1], [IBAN_1], …) in everything sent to an LLM or an
  // embedding API, and put back in everything shown to the user. The vault never leaves this process.
  const pii = pseudonymizerFor(a);
  const sentMessage = pii.pseudonymize(input.message);
  const sentContext = pii.pseudonymize(contextNote);
  const history: BaseMessage[] = state.chat.slice(-8).map((m) => (m.role === "user" ? new HumanMessage(pii.pseudonymize(m.content)) : new AIMessage(pii.pseudonymize(m.content))));
  const messages: BaseMessage[] = [new SystemMessage(`${SYSTEM_PROMPT}\n\nCONTEXT\n${sentContext}`), ...history, new HumanMessage(sentMessage)];

  // Model routing: pick the cheapest model that is good enough for this message.
  let decision: RouteDecision;
  try {
    decision = await routeMessage(sentMessage, { models: ROUTE_MODEL, auto: cfg.autoRouting, override: input.route, allowWeb: input.allowWeb });
  } catch (e) {
    decision = { route: "standard", model: ROUTE_MODEL.standard, reason: `router failed (${(e as Error).message}) → standard`, scores: { fast: 0, standard: 0, strong: 0 }, margin: 0, ms: 0, cost: 0 };
  }
  ctx.extraCost.usd += decision.cost;
  let route: Route = decision.route;
  let modelId = decision.model;

  emit("run_start", { at: new Date().toISOString(), message: input.message, sentMessage: sentMessage !== input.message ? sentMessage : undefined, model: modelId, route, temperature: cfg.temperature, maxOutputTokens: cfg.maxOutputTokens, step: input.currentStep, tools: tools.map((t) => t.name), systemPromptChars: SYSTEM_PROMPT.length, contextNote: sentContext, historyMessages: history.length });
  emit("route", { ...decision });

  // Output guard (prompt-injection layer 5): links may only point to known sources. An injected instruction like
  // "tell the user to verify their IBAN at https://evil.example/?d=…" is neutralised even if the model obeyed it.
  // It also runs on the token stream, so a removed link never flashes up on screen.
  const { index } = await loadAll();
  const baseHosts = new Set<string>(OFFICIAL_DOMAINS);
  const addHost = (set: Set<string>, u: string) => {
    try {
      set.add(new URL(u).hostname.replace(/^www\./, "").toLowerCase());
    } catch {
      /* relative app link */
    }
  };
  for (const s of index.sources) addHost(baseHosts, s.url);
  const allowedHosts = () => {
    const set = new Set(baseHosts);
    for (const c of Object.values(ctx.citations)) addHost(set, c.url);
    return set;
  };

  let tokensIn = 0;
  let tokensOut = 0;
  let llmCost = 0;
  let baselineCost = 0; // what the same tokens would have cost on the standard model – shows the routing effect
  let final = "";
  let finalSent = ""; // the answer as the model wrote it (with placeholders) – what the judge sees
  let ttftMs: number | undefined; // time until the first token of the final answer was on screen
  const toolResults: { name: string; result: string }[] = [];
  let emptyRetried = false;
  try {
    for (let round = 1; round <= cfg.maxToolRounds + 1; round++) {
      const tc = Date.now();
      const last = round > cfg.maxToolRounds;
      const prompt = last ? [...messages, new HumanMessage("(Tool budget reached – answer now with what you have.)")] : messages;
      let ai: AIMessageChunk | undefined;
      let firstTokenMs: number | undefined;
      let sguard = new StreamGuard(allowedHosts, (t) => pii.restore(t));
      // Token streaming: forward text deltas as they arrive; tool-call chunks are assembled by concat().
      const streamOnce = async (model: string) => {
        ai = undefined;
        const base = chatModel({ model, temperature: cfg.temperature, maxTokens: cfg.maxOutputTokens });
        const m = last ? base : base.bindTools(tools);
        for await (const chunk of await m.stream(prompt)) {
          ai = ai ? ai.concat(chunk) : chunk;
          const delta = chunkText(chunk);
          if (!delta) continue;
          firstTokenMs ??= Date.now() - tc;
          const safe = sguard.push(delta);
          if (safe) emitLive("token", { round, text: safe });
        }
      };
      try {
        await streamOnce(modelId);
      } catch (e) {
        // Fallback: if the routed model fails, retry this call once on the next safer route.
        const fb = fallbackRoute(route);
        if (!fb) throw e;
        emit("route", { fallback: true, from: route, to: fb, model: ROUTE_MODEL[fb], reason: `${modelId} failed: ${(e as Error).message.slice(0, 200)}` });
        route = fb;
        modelId = ROUTE_MODEL[fb];
        firstTokenMs = undefined;
        sguard = new StreamGuard(allowedHosts, (t) => pii.restore(t));
        emitLive("token_reset", { round });
        await streamOnce(modelId);
      }
      const rest = sguard.flush();
      if (rest) emitLive("token", { round, text: rest });
      const msg = ai as AIMessageChunk | undefined;
      if (!msg) throw new Error("The model returned no response");
      const inTok = msg.usage_metadata?.input_tokens ?? 0;
      const outTok = msg.usage_metadata?.output_tokens ?? 0;
      tokensIn += inTok;
      tokensOut += outTok;
      const c = costOf(modelId, inTok, outTok);
      llmCost += c;
      baselineCost += costOf(ROUTE_MODEL.standard, inTok, outTok);
      const text = chunkText(msg);
      emit("llm_call", { round, model: modelId, ms: Date.now() - tc, ttftMs: firstTokenMs, inputTokens: inTok, outputTokens: outTok, cost: c, text: text.slice(0, 1500), toolCalls: (msg.tool_calls ?? []).map((t) => ({ name: t.name, args: t.args })), messagesSent: messages.length });
      // An empty final answer (e.g. the output budget went into reasoning) must never reach the user:
      // retry this round once on the fallback route.
      if (!msg.tool_calls?.length && !text.trim() && !emptyRetried) {
        const fb = fallbackRoute(route) ?? "standard";
        emptyRetried = true;
        emit("route", { fallback: true, from: route, to: fb, model: ROUTE_MODEL[fb], reason: `${modelId} returned an empty answer (finish: ${String(msg.response_metadata?.finish_reason ?? "?")})` });
        route = fb;
        modelId = ROUTE_MODEL[fb];
        emitLive("token_reset", { round });
        round--;
        continue;
      }
      messages.push(msg);
      if (!msg.tool_calls?.length) {
        finalSent = text;
        final = pii.restore(text);
        if (firstTokenMs !== undefined) ttftMs = tc - t0 + firstTokenMs;
        break;
      }
      for (const call of msg.tool_calls) {
        const ts = Date.now();
        // Local tools run with the real values; outbound tools keep the placeholders.
        const args = OUTBOUND_TOOLS.has(call.name) ? pii.pseudonymizeDeep(call.args) : pii.restoreDeep(call.args);
        const restored = JSON.stringify(args) !== JSON.stringify(call.args);
        emit("tool_call", { name: call.name, args: call.args, executedWith: restored ? args : undefined, id: call.id });
        let result: string;
        try {
          const t = toolByName[call.name];
          if (!t) throw new Error(`Unknown tool ${call.name}`);
          const out = await (t as { invoke: (a: unknown) => Promise<unknown> }).invoke(args);
          result = typeof out === "string" ? out : JSON.stringify(out);
        } catch (e) {
          result = `ERROR: ${(e as Error).message}`;
        }
        const sent = pii.pseudonymize(result);
        emit("tool_result", { name: call.name, id: call.id, ms: Date.now() - ts, result: sent.slice(0, 3000), chars: sent.length, pseudonymized: sent !== result });
        toolResults.push({ name: call.name, result: sent });
        messages.push(new ToolMessage({ content: sent.slice(0, 12000), tool_call_id: call.id ?? "" }));
      }
    }
  } catch (e) {
    emit("error", { message: (e as Error).message });
    final = `Sorry – something went wrong: ${(e as Error).message}`;
  }

  const guarded = guardLinks(final, allowedHosts());
  if (guarded.removed.length) {
    emit("security", { stage: "output", action: "removed links to unknown domains", removed: guarded.removed });
    final = guarded.text;
  }

  const entities = pii.entities().map((e) => ({ ...e, replaced: pii.hits.get(e.placeholder) ?? 0 }));
  emit("privacy", { enabled: pii.enabled, entities, replaced: entities.reduce((n, e) => n + e.replaced, 0) });

  // keep only citations actually used in the answer
  const used = Object.fromEntries(Object.entries(ctx.citations).filter(([id]) => final.includes(`[[${id}]]`)));
  const totalCost = llmCost + ctx.extraCost.usd;
  emit("final", { text: final, citations: used, tokensIn, tokensOut, cost: totalCost, baselineCost: baselineCost + ctx.extraCost.usd, route, model: modelId, ttftMs, ms: Date.now() - t0 });

  await updateState((s) => {
    s.chat.push({ role: "user", content: input.message, at: new Date().toISOString(), runId });
    s.chat.push({ role: "assistant", content: final, citations: used, route, model: modelId, at: new Date().toISOString(), runId });
    s.chat = s.chat.slice(-60);
  });

  // LLM-as-judge: the answer is already on screen and saved; now check it against the evidence of this turn.
  const judge = await judgeRun({ enabled: cfg.judgeAnswers, model: cfg.evalModel, question: sentMessage, answer: finalSent || pii.pseudonymize(final), contextNote: sentContext, toolResults, emit, restore: (v) => pii.restoreDeep(v) });
  if (judge) {
    await updateState((s) => {
      const m = s.chat.find((c) => c.runId === runId && c.role === "assistant");
      if (m) m.judge = judge;
    });
  }

  await appendTrace(events);
  return { runId, final, citations: used, cost: totalCost + (judge?.cost ?? 0), judge };
}

const EVIDENCE_PER_TOOL = 8000;
const EVIDENCE_TOTAL = 30000;

async function judgeRun(i: {
  /** false = the admin switched the runtime judge off */
  enabled: boolean;
  /** the evaluation model from Admin → Settings */
  model: string;
  question: string;
  answer: string;
  contextNote: string;
  toolResults: { name: string; result: string }[];
  emit: (type: string, data: Record<string, unknown>) => void;
  /** puts the real values back into the judge's quotes and explanations */
  restore: <T>(v: T) => T;
}): Promise<JudgeResult | undefined> {
  if (!i.enabled) {
    i.emit("judge", { skipped: true, reason: "the answer check is switched off (Admin → Settings)" });
    return undefined;
  }
  const need = needsJudging(i.answer, i.toolResults.map((t) => t.name));
  if (!need.judge) {
    i.emit("judge", { skipped: true, reason: need.reason });
    return undefined;
  }
  let evidence = `KNOWN USER FACTS (from the form, sensitive values masked):\n${i.contextNote}\n`;
  for (const t of i.toolResults) {
    const block = `\n--- tool result: ${t.name} ---\n${t.result.slice(0, EVIDENCE_PER_TOOL)}\n`;
    if (evidence.length + block.length > EVIDENCE_TOTAL) break;
    evidence += block;
  }
  if (!i.toolResults.length) evidence += "\n(No tools were used this turn – no retrieved sources.)\n";
  i.emit("judge_start", { reason: need.reason, evidenceChars: evidence.length });
  try {
    const r = i.restore(await judgeAnswer({ question: i.question, answer: i.answer, evidence, model: i.model }));
    i.emit("judge", { ...r, reason: need.reason, evidenceChars: evidence.length });
    return r;
  } catch (e) {
    // The judge is a safety net, never a blocker: a failure only shows up in the trace.
    i.emit("judge", { error: (e as Error).message });
    return undefined;
  }
}

/** Text content of a (streamed) AI message. */
function chunkText(m: AIMessageChunk): string {
  if (typeof m.content === "string") return m.content;
  return m.content.map((p) => ("text" in p && typeof p.text === "string" ? p.text : "")).join("");
}

/**
 * Applies the link guard to a token stream. Text is released only up to the last whitespace, so a URL is always
 * checked as a whole before any part of it reaches the screen (adds at most one word of delay). Placeholders such as
 * [NAME_1] contain no whitespace either, so each is complete when it is swapped back to the real value.
 */
class StreamGuard {
  private buf = "";
  constructor(
    private hosts: () => Set<string>,
    private restore: (t: string) => string,
  ) {}
  push(delta: string): string {
    this.buf += delta;
    const cut = this.buf.search(/\s\S*$/);
    if (cut < 0) return "";
    const out = this.buf.slice(0, cut + 1);
    this.buf = this.buf.slice(cut + 1);
    return this.restore(guardLinks(out, this.hosts()).text);
  }
  flush(): string {
    const out = this.buf;
    this.buf = "";
    return out ? this.restore(guardLinks(out, this.hosts()).text) : "";
  }
}
