"use client";
import { useEffect, useRef, useState } from "react";
import type { AppApi } from "./useAppState";
import type { ChatMsg, TraceEvent } from "@/lib/store/user";
import { Button, Icon, Markdown, fmtUSD, type Citation, type IconName } from "./ui";
import { ProposalCard } from "./Wizard";
import { SETTINGS_SAVED_EVENT } from "./Settings";
import { buildSteps } from "@/lib/form/engine";
import { stepLabel } from "@/lib/form/phases";
import type { StepInstance } from "@/lib/form/types";

const SUGGESTIONS = [
  "What documents do we need to prepare?",
  "Can we both receive Basiselterngeld at the same time?",
  "Which month plan gives us the most Elterngeld?",
  "What do other parents say are common mistakes?",
];

/** Shown on step 1 (Upload documents): the first general question, then questions about which documents help. */
const DOCUMENT_SUGGESTIONS = [
  SUGGESTIONS[0],
  "Which payslips and income documents should I upload?",
  "Which birth certificate does the Elterngeldstelle need?",
  "What extra documents do self-employed parents need?",
];

/** Two or three questions that fit the step the user is looking at. */
function stepSuggestions(inst: StepInstance | undefined): string[] {
  if (!inst) return [];
  const t = inst.step.title;
  const out = [`What do I need for “${t}”?`];
  if (inst.step.docs?.length) out.push(`Which documents prove the answers in “${t}”?`);
  if (inst.step.custom === "planner") out.push("Which month plan gives us the most Elterngeld?");
  else if (inst.step.custom === "review") out.push("What should I check before submitting?");
  else out.push(`What mistakes do parents often make in “${t}”?`);
  return out;
}

const TOOL_LABEL: Record<string, string> = {
  get_form_status: "checking the form status",
  get_step_details: "reading the current step",
  search_public_knowledge: "searching public sources (RAG)",
  search_user_memory: "searching your private data",
  remember_user_fact: "saving a private note",
  propose_answers: "preparing suggestions",
  life_months: "calculating months of life",
  check_month_plan: "checking the month plan",
  estimate_elterngeld: "estimating amounts",
  optimise_plan: "comparing plan options",
  document_checklist: "building the checklist",
  deadline_check: "checking deadlines",
  review_application: "reviewing answers",
  find_office: "finding your Elterngeld office",
  research_web: "researching the web",
  navigate_to_step: "moving the form",
  generate_pdf: "preparing the PDF",
};

/** Progress lines for non-admins: only the friendly tool steps, without AI jargon and without repeats. */
function plainSteps(live: TraceEvent[]): string[] {
  const out: string[] = [];
  for (const e of live) {
    if (e.type !== "tool_call") continue;
    const label = (TOOL_LABEL[String(e.name)] ?? "working on it").replace(" (RAG)", "");
    const line = label.charAt(0).toUpperCase() + label.slice(1) + "…";
    if (!out.includes(line)) out.push(line);
  }
  return out;
}

/** `admin`: show the technical progress (routing, LLM calls, retrieval) and model details. Others see plain-language steps only. */
export function Chat({ api, ask, onAsked, onLiveEvent, currentStep, onCollapse, admin = false, onDocuments = false }: { api: AppApi; ask: string | null; onAsked: () => void; onLiveEvent: (e: TraceEvent) => void; currentStep?: string; onCollapse?: () => void; admin?: boolean; onDocuments?: boolean }) {
  const s = api.state!;
  const stepInst = buildSteps(s.answers).find((x) => x.key === currentStep && x.visible);
  const stepQs = stepSuggestions(stepInst);
  const baseQs = onDocuments ? DOCUMENT_SUGGESTIONS : SUGGESTIONS;
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [live, setLive] = useState<TraceEvent[]>([]);
  const [optimisticUser, setOptimisticUser] = useState<string | null>(null);
  const [allowWeb, setAllowWeb] = useState(false);
  const [lastCost, setLastCost] = useState<number | null>(null);
  const [routeMode, setRouteMode] = useState<"auto" | "fast" | "standard" | "strong">("auto");
  // the models behind each route (Under the hood → Settings), shown in the model picker
  const [models, setModels] = useState<{ fast: string; standard: string; strong: string; autoRouting: boolean } | null>(null);
  useEffect(() => {
    const load = () =>
      fetch("/api/settings", { cache: "no-store" })
        .then((r) => r.json())
        .then((d: { settings?: { mainModel: string; fastModel: string; strongModel: string; autoRouting: boolean } }) => d.settings && setModels({ fast: d.settings.fastModel, standard: d.settings.mainModel, strong: d.settings.strongModel, autoRouting: d.settings.autoRouting }))
        .catch(() => undefined);
    load();
    window.addEventListener(SETTINGS_SAVED_EVENT, load);
    return () => window.removeEventListener(SETTINGS_SAVED_EVENT, load);
  }, []);
  // Token streaming: text of the LLM round that is currently being generated.
  const [stream, setStream] = useState<{ round: number; text: string } | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const prevStep = useRef(currentStep);
  const pending = s.proposals.filter((p) => p.status === "pending");
  // The answer is shown as soon as it exists; the LLM-as-judge check runs afterwards.
  const liveFinal = live.find((e) => e.type === "final");
  const judging = !!liveFinal && live.some((e) => e.type === "judge_start") && !live.some((e) => e.type === "judge");

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [s.chat.length, live.length, busy]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    setBusy(true);
    busyRef.current = true;
    setInput("");
    setLive([]);
    setOptimisticUser(text);
    await api.flush();
    try {
      const res = await fetch("/api/agent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text, currentStep, allowWeb, route: routeMode === "auto" ? undefined : routeMode }) });
      const reader = res.body!.getReader();
      const dec = new TextDecoder();
      let buf = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line) as TraceEvent;
          // streamed tokens update the answer bubble only (they are not trace events)
          if (ev.type === "token") {
            const round = Number(ev.round);
            setStream((s) => (s && s.round === round ? { round, text: s.text + String(ev.text) } : { round, text: String(ev.text) }));
            continue;
          }
          if (ev.type === "token_reset") {
            setStream(null);
            continue;
          }
          // a round that ended in tool calls: its preamble text ("Let me check…") gives way to the tool steps
          if (ev.type === "llm_call" && (ev.toolCalls as unknown[]).length) setStream(null);
          onLiveEvent(ev);
          setLive((l) => [...l, ev]);
          if (ev.type === "ui_action" && ev.action === "navigate") api.setCurrentStep(String(ev.step));
          if (ev.type === "final") setLastCost(Number(ev.cost));
          if (ev.type === "judge" && ev.cost) setLastCost((c) => (c ?? 0) + Number(ev.cost));
        }
      }
    } finally {
      await api.refresh();
      setOptimisticUser(null);
      setLive([]);
      setStream(null);
      setBusy(false);
      busyRef.current = false;
    }
  };

  // A new step starts with an empty panel. Not while the agent is answering: it may have moved the form itself
  // (navigate_to_step), and its answer belongs with that move.
  useEffect(() => {
    if (prevStep.current === currentStep) return;
    prevStep.current = currentStep;
    if (busyRef.current) return;
    const t = setTimeout(() => {
      setLastCost(null);
      if (api.state?.chat.length) api.action("clearChat");
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  useEffect(() => {
    if (!ask) return;
    const t = setTimeout(() => {
      send(ask);
      onAsked();
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ask]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-line px-3 py-2">
        <div className="flex items-center gap-2">
          <Icon name="bot" className="h-5 w-5 text-primary" />
          <div className="min-w-0 flex-1">
            <div className="font-semibold leading-tight">Ask ElternPilot</div>
            <div className="text-xs text-subtle">Answers with official sources</div>
          </div>
          <Button variant="ghost" className="text-xs" onClick={() => api.action("clearChat")}>
            Clear
          </Button>
          {onCollapse ? (
            <button onClick={onCollapse} className="rounded-lg p-1.5 text-muted hover:bg-surface-sunken" title="Hide the chat – the form gets the full width" aria-label="Hide chat">
              <Icon name="panelClose" />
            </button>
          ) : null}
        </div>
        {stepInst ? (
          <div className="mt-1.5 inline-flex max-w-full items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs text-primary-ink" title="The assistant knows which step you are on">
            <span className="shrink-0">Asking about:</span>
            <span className="truncate font-medium">{stepLabel(s.answers, stepInst)}</span>
          </div>
        ) : null}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {s.chat.length === 0 && !optimisticUser && (
          <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <p>Hi! I can explain any step, answer questions with official sources and experiences of other parents, plan your months and read your documents.</p>
            <div className="flex flex-wrap gap-1.5">
              {[...stepQs, ...baseQs.filter((q) => !stepQs.includes(q))].slice(0, 5).map((q) => (
                <button key={q} onClick={() => send(q)} className="rounded-full border border-zinc-300 px-2.5 py-1 text-xs hover:border-teal-500 dark:border-zinc-700">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {s.chat.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-8 rounded-xl rounded-br-sm bg-teal-700 px-3 py-2 text-sm text-white">
              {m.content}
            </div>
          ) : (
            <div key={i} className="mr-4 rounded-xl rounded-bl-sm bg-zinc-100 px-3 py-2 dark:bg-zinc-800">
              <Markdown text={m.content} citations={m.citations} />
              {m.judge && <JudgeBadge j={m.judge} admin={admin} />}
              {m.runId && <FeedbackBar runId={m.runId} feedback={m.feedback} onSaved={api.refresh} route={admin ? m.route : undefined} model={admin ? m.model : undefined} />}
            </div>
          ),
        )}
        {optimisticUser && <div className="ml-8 rounded-xl rounded-br-sm bg-teal-700 px-3 py-2 text-sm text-white">{optimisticUser}</div>}
        {busy && liveFinal && (
          <div className="mr-4 rounded-xl rounded-bl-sm bg-zinc-100 px-3 py-2 dark:bg-zinc-800">
            <Markdown text={String(liveFinal.text ?? "")} citations={(liveFinal.citations ?? {}) as Record<string, Citation>} />
            {judging && <div className="mt-1.5 flex animate-pulse items-center gap-1 text-xs text-zinc-500"><Icon name="search" className="h-3.5 w-3.5" /> Checking this answer against the sources…</div>}
          </div>
        )}
        {busy && !liveFinal && (
          <div className="mr-4 space-y-1 rounded-xl border border-dashed border-zinc-300 px-3 py-2 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            <div className={`font-medium ${stream ? "" : "animate-pulse"}`}>{stream ? "Answering…" : "Thinking…"}</div>
            {!admin &&
              plainSteps(live).map((line) => (
                <div key={line} className="flex items-center gap-1.5">
                  <Icon name="check" className="h-3.5 w-3.5" /> {line}
                </div>
              ))}
            {admin && live
              .filter((e) => e.type === "route" || e.type === "tool_call" || e.type === "llm_call" || e.type === "retrieval")
              .map((e, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <Icon name={e.type === "route" ? (e.fallback ? "reset" : (ROUTE_LABEL[String(e.route)]?.icon ?? "flag")) : e.type === "llm_call" ? "cpu" : e.type === "tool_call" ? "flask" : "book"} className="h-3.5 w-3.5" />
                  {e.type === "route"
                    ? e.fallback
                      ? `${String(e.from)} model failed – retrying on ${String(e.to)}`
                      : `routed to ${ROUTE_LABEL[String(e.route)]?.label ?? e.route} model (${shortModel(String(e.model))})`
                    : e.type === "llm_call"
                      ? `LLM call #${e.round} (${e.inputTokens} → ${e.outputTokens} tokens)`
                      : e.type === "tool_call"
                        ? `${TOOL_LABEL[String(e.name)] ?? e.name}`
                        : `${(e.hits as unknown[]).length} chunks retrieved for “${String(e.query).slice(0, 50)}”`}
                </div>
              ))}
          </div>
        )}
        {busy && !liveFinal && stream?.text && (
          <div className="mr-4 rounded-xl rounded-bl-sm bg-zinc-100 px-3 py-2 dark:bg-zinc-800" aria-live="polite">
            <Markdown text={stream.text} />
            <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-zinc-400 align-middle" aria-hidden />
          </div>
        )}
        {pending.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-zinc-500">Suggestions waiting for your confirmation{admin ? " (human-in-the-loop)" : ""}:</div>
            {pending.slice(0, 6).map((p) => (
              <ProposalCard key={p.id} p={p} onResolve={api.resolveProposal} />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>
      <form
        className="space-y-1.5 border-t border-zinc-200 p-2 dark:border-zinc-800"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={2}
          placeholder="Ask anything, or tell me facts (e.g. “Anna was born on 8 March 1991”)…"
          className="w-full resize-none rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600 dark:border-zinc-700 dark:bg-zinc-950"
        />
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <label className="flex items-center gap-1.5 text-xs text-zinc-500" title="Lets the agent search the web and add pages to the public knowledge base (costs a little more)">
            <input type="checkbox" checked={allowWeb} onChange={(e) => setAllowWeb(e.target.checked)} /> allow web research
          </label>
          <label className="flex items-center gap-1 text-xs text-zinc-500" title="Model routing: Auto lets a semantic router pick the cheapest model that fits the question">
            model
            <select value={routeMode} onChange={(e) => setRouteMode(e.target.value as typeof routeMode)} className="rounded border border-zinc-300 bg-white px-1 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-950">
              <option value="auto">{models && !models.autoRouting ? `Auto · ${shortModel(models.standard)} (routing off)` : "Auto"}</option>
              <option value="fast">Fast{models ? ` · ${shortModel(models.fast)}` : ""}</option>
              <option value="standard">Standard{models ? ` · ${shortModel(models.standard)}` : ""}</option>
              <option value="strong">Strong{models ? ` · ${shortModel(models.strong)}` : ""}</option>
            </select>
          </label>
          {lastCost !== null && <span className="text-xs text-zinc-400">last answer {fmtUSD(lastCost)}</span>}
          <Button type="submit" variant="primary" disabled={busy || !input.trim()}>
            Send
          </Button>
        </div>
      </form>
    </div>
  );
}

/** Human feedback on one answer: 👍 / 👎 (+ optional comment). Feeds the Metrics tab (judge vs. human agreement). */
const ROUTE_LABEL: Record<string, { icon: IconName; label: string }> = {
  fast: { icon: "clock", label: "fast" },
  standard: { icon: "cpu", label: "standard" },
  strong: { icon: "sparkles", label: "strong" },
};
const shortModel = (m: string) => m.split("/").pop() ?? m;

function FeedbackBar({ runId, feedback, onSaved, route, model }: { runId: string; feedback?: ChatMsg["feedback"]; onSaved: () => Promise<unknown> | void; route?: string; model?: string }) {
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState(feedback?.comment ?? "");
  const [saving, setSaving] = useState(false);
  const send = async (rating: "up" | "down", text?: string) => {
    setSaving(true);
    try {
      await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ runId, rating, comment: text }) });
      await onSaved();
    } finally {
      setSaving(false);
    }
  };
  const btn = (active: boolean) => `rounded px-1.5 py-0.5 text-xs transition ${active ? "bg-zinc-300 dark:bg-zinc-600" : "opacity-60 hover:bg-zinc-200 hover:opacity-100 dark:hover:bg-zinc-700"}`;
  return (
    <div className="mt-1.5 text-xs text-zinc-500">
      <div className="flex items-center gap-1">
        <span className="mr-1">Helpful?</span>
        <button aria-label="Good answer" title="Good answer" disabled={saving} className={btn(feedback?.rating === "up")} onClick={() => (setOpen(false), send("up"))}>
          👍
        </button>
        <button aria-label="Bad answer" title="Bad answer – tell us why" disabled={saving} className={btn(feedback?.rating === "down")} onClick={() => (setOpen(true), feedback?.rating !== "down" && send("down"))}>
          👎
        </button>
        {feedback && !open && <span className="ml-1">Thanks{feedback.comment ? " – comment saved" : ""}.</span>}
        {route && model && (
          <span className="ml-auto inline-flex items-center gap-1 text-zinc-400" title={`Model routing chose the ${route} route: ${model}`}>
            {ROUTE_LABEL[route] ? <Icon name={ROUTE_LABEL[route].icon} className="h-3.5 w-3.5" /> : null} {shortModel(model)}
          </span>
        )}
      </div>
      {open && (
        <form
          className="mt-1 flex gap-1"
          onSubmit={(e) => {
            e.preventDefault();
            send("down", comment);
            setOpen(false);
          }}
        >
          <input value={comment} onChange={(e) => setComment(e.target.value)} placeholder="What was wrong? (optional)" className="min-w-0 flex-1 rounded border border-zinc-300 bg-white px-2 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-950" />
          <Button type="submit" variant="ghost" className="text-xs" disabled={saving}>
            Save
          </Button>
        </form>
      )}
    </div>
  );
}

const ISSUE_LABEL: Record<string, string> = { unsupported: "not found in sources", contradicted: "sources say otherwise", wrong_citation: "cited source doesn't say this" };

/** Result of the LLM-as-judge check (lib/agent/judge.ts) shown under an assistant answer. */
function JudgeBadge({ j, admin }: { j: NonNullable<ChatMsg["judge"]>; admin: boolean }) {
  const tip = admin ? `Checked by a second AI model (${j.model}) against the sources retrieved for this answer · ${fmtUSD(j.cost)} · ${(j.ms / 1000).toFixed(1)} s` : "Checked automatically against the official sources";
  if (j.verdict === "grounded")
    return (
      <div className="mt-1.5 flex items-center gap-1 text-xs text-teal-700 dark:text-teal-400" title={tip}>
        <Icon name="check" className="h-3.5 w-3.5" /> Checked against sources
      </div>
    );
  const strong = j.verdict === "unsupported";
  return (
    <details className={`mt-2 rounded-lg border px-2 py-1.5 text-xs ${strong ? "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-200" : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200"}`} open={strong}>
      <summary className="cursor-pointer font-medium" title={tip}>
        ⚠ {strong ? "This answer is not backed by the sources" : `${j.issues.length} statement${j.issues.length === 1 ? "" : "s"} not confirmed by the sources`} – please double-check
      </summary>
      <p className="mt-1">{j.summary}</p>
      <ul className="mt-1 space-y-1">
        {j.issues.map((it, k) => (
          <li key={k}>
            <q className="italic">{it.quote}</q> <span className="font-medium">({ISSUE_LABEL[it.type] ?? it.type})</span> – {it.explanation}
          </li>
        ))}
      </ul>
    </details>
  );
}
