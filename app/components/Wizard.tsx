"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildSteps, defaultOf, fieldKey, isEmpty, isFieldVisible, parentName, valueOf } from "@/lib/form/engine";
import { candidatesByKey, choicesFor } from "@/lib/form/autofill";
import { phaseOf, phaseStatus, stepLabel } from "@/lib/form/phases";
import type { Answers, StepInstance } from "@/lib/form/types";
import type { Proposal } from "@/lib/store/user";
import type { AppApi } from "./useAppState";
import { FieldInput } from "./FieldInput";
import { Button, Card, Icon, KindBadge, fmtUSD, type IconName } from "./ui";
import { Planner } from "./Planner";
import { SourceText } from "./SourceText";
import { Review } from "./Review";
import { useAdmin } from "./admin-context";

export function ProposalCard({ p, onResolve }: { p: Proposal; onResolve: (id: string, accept: boolean) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-3 py-2 text-sm dark:border-teal-800 dark:bg-teal-950/50">
      <Icon name="sparkles" className="h-4 w-4 text-teal-700 dark:text-teal-400" />
      <span className="flex-1">
        <span className="font-medium">{p.origin === "extraction" ? "Found in your document" : "ElternPilot suggests"}:</span> {p.label} = <span className="font-mono font-semibold">{Array.isArray(p.value) ? (p.value as unknown[]).map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).join(", ") : String(p.value)}</span>
        <span className="block text-xs text-zinc-600 dark:text-zinc-400">{p.reason}</span>
      </span>
      <Button variant="primary" onClick={() => onResolve(p.id, true)}>
        Accept
      </Button>
      <Button variant="ghost" onClick={() => onResolve(p.id, false)}>
        Reject
      </Button>
    </div>
  );
}

function StatusIcon({ i, current, passed }: { i: StepInstance; current: boolean; passed: boolean }) {
  const base = "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold";
  if (!i.visible) return <Icon name="skip" className="h-4 w-4 text-subtle" title="skipped" />;
  if (i.complete) return <span className={`${base} bg-primary text-white dark:text-zinc-950`}><Icon name="check" className="h-3 w-3" title="complete" /></span>;
  if (current) return <span className={`${base} border-2 border-primary`} aria-hidden><span className="h-2 w-2 rounded-full bg-primary" /></span>;
  if (passed) return <span className={`${base} bg-warning-soft text-warning ring-1 ring-warning`} aria-label="incomplete">!</span>;
  return <span className={`${base} border border-line-strong`} aria-hidden />;
}

/** Field keys that belong to a step instance (incl. the planner's month grid). */
function stepKeys(i: StepInstance): string[] {
  const keys = i.step.fields.map((f) => fieldKey(i.step, f, i.parent));
  if (i.step.custom === "planner") keys.push("plan.months", "plan.hours");
  return keys;
}

/**
 * Index (in `visible`) of the last step where the user entered something themselves (typed, chose or accepted).
 * Incomplete steps before it were "passed" and get a warning mark. Pre-filled values don't count.
 */
function lastManualIndex(visible: StepInstance[], meta: Record<string, { kind: string }> = {}): number {
  const manual = new Set(Object.entries(meta).filter(([, m]) => m.kind === "you" || m.kind === "agent" || m.kind === "demo").map(([k]) => k));
  let last = -1;
  visible.forEach((inst, idx) => {
    if (stepKeys(inst).some((k) => manual.has(k))) last = idx;
  });
  return last;
}

const INTRO_KEY = "ep-intro-done";

/** Forget that the first-run screen was seen (used by "Start over"). */
export function resetIntro() {
  try {
    window.localStorage.removeItem(INTRO_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function Wizard({ api, onAsk, goTab }: { api: AppApi; onAsk: (msg: string) => void; goTab: (t: string) => void }) {
  const s = api.state!;
  const a = s.answers;
  const steps = useMemo(() => buildSteps(a), [a]);
  const phases = useMemo(() => phaseStatus(steps), [steps]);
  const visible = steps.filter((x) => x.visible);
  const current = steps.find((x) => x.key === s.currentStep && x.visible) ?? visible[0];
  const idx = visible.findIndex((x) => x.key === current.key);
  const curPhase = phases.find((p) => p.steps.some((x) => x.key === current.key)) ?? phases[0];
  const idxInPhase = curPhase.steps.findIndex((x) => x.key === current.key);
  const lastManual = lastManualIndex(visible, s.answerMeta);
  const passed = (i: StepInstance) => i.visible && !i.complete && visible.indexOf(i) < lastManual;
  const skippedCount = steps.filter((x) => !x.visible).length;
  const [showSkipped, setShowSkipped] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // Entering another phase collapses everything else and opens the new phase
  // (manual open/close choices only last while you stay in the same phase).
  const [expandedFor, setExpandedFor] = useState(curPhase.id);
  if (expandedFor !== curPhase.id) {
    setExpandedFor(curPhase.id);
    setExpanded({});
  }
  const fresh = Object.keys(s.answerMeta ?? {}).length === 0 && s.uploads.length === 0;
  const [introDone, setIntroDone] = useState(() => {
    try {
      return typeof window !== "undefined" && window.localStorage.getItem(INTRO_KEY) === "1";
    } catch {
      return false;
    }
  });
  const finishIntro = () => {
    setIntroDone(true);
    try {
      window.localStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* not kept in private mode */
    }
  };
  const go = (key: string) => {
    api.setCurrentStep(key);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const prev = idx > 0 ? visible[idx - 1] : undefined;
  // "Next" skips steps that were already visited and have no missing mandatory fields;
  // when all later steps are done, it goes to the last step (review).
  const visited = new Set(s.visitedSteps ?? []);
  const last = visible[visible.length - 1];
  const next = visible.slice(idx + 1).find((x) => !visited.has(x.key) || x.missing.length > 0) ?? (idx < visible.length - 1 ? last : undefined);
  const showIntro = fresh && !introDone;
  // the step on screen counts as visited, also when it was opened without a click (e.g. the first step)
  useEffect(() => {
    if (!showIntro && !s.visitedSteps?.includes(current.key)) api.setCurrentStep(current.key);
  }, [showIntro, current.key, s.visitedSteps, api]);

  if (showIntro)
    return (
      <FirstRun
        onStart={() => {
          finishIntro();
          goTab("documents"); // stage 1: upload documents, then fill in the form
        }}
        onDemo={() => {
          finishIntro();
          api.action("demo");
        }}
      />
    );

  return (
    <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
      {/* step navigation: phases on large screens */}
      <nav className="hidden lg:block" aria-label="Form steps">
        <div className="sticky top-[84px] max-h-[calc(100vh-100px)] space-y-1 overflow-y-auto pb-4 pr-1">
          {phases.map((ph) => {
            if (!ph.steps.length && !(showSkipped && ph.skipped.length)) return null;
            const isCur = ph.id === curPhase.id;
            const open = expanded[ph.id] ?? isCur;
            const complete = ph.total > 0 && ph.done === ph.total;
            const list = showSkipped ? steps.filter((x) => phaseOf(x.step.id).id === ph.id) : ph.steps;
            return (
              <section key={ph.id} className={`rounded-card ${isCur ? "border border-line bg-surface shadow-card" : ""}`}>
                <button
                  onClick={() => {
                    // Another section: jump to its first unfinished step (the panel then opens it).
                    // Current section: just open/close it.
                    const target = ph.steps.find((x) => !x.complete) ?? ph.steps[0];
                    if (!isCur && target) go(target.key);
                    else setExpanded((e) => ({ ...e, [ph.id]: !open }));
                  }}
                  aria-expanded={open} className="flex w-full items-center gap-2 rounded-card px-3 py-2.5 text-left hover:bg-surface-sunken">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${complete ? "bg-primary text-white dark:text-zinc-950" : isCur ? "bg-primary-soft text-primary-ink ring-1 ring-primary/40" : "bg-surface-sunken text-muted"}`}>
                    {complete ? <Icon name="check" className="h-3.5 w-3.5" /> : ph.index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={`block text-sm ${isCur ? "font-semibold" : "font-medium"}`}>{ph.title}</span>
                    <span className="block text-xs text-subtle">{ph.total ? (complete ? "complete" : `${ph.done} of ${ph.total} steps done`) : "review & print"}</span>
                  </span>
                  <Icon name="chevronDown" className={`h-4 w-4 text-subtle transition ${open ? "rotate-180" : ""}`} />
                </button>
                {open ? (
                  <ol className="space-y-0.5 px-1.5 pb-2 text-sm">
                    {list.map((i) => {
                      const isCurrent = i.key === current.key;
                      return (
                        <li key={i.key}>
                          <button
                            disabled={!i.visible}
                            onClick={() => go(i.key)}
                            aria-current={isCurrent ? "step" : undefined}
                            title={i.skippedBecause ? `Skipped: ${i.skippedBecause}` : i.missing.length ? `${passed(i) ? "Passed but incomplete – missing" : "Missing"}: ${i.missing.join(", ")}` : undefined}
                            className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left transition ${isCurrent ? "bg-primary-soft font-medium text-primary-ink" : i.visible ? "hover:bg-surface-sunken" : "cursor-help text-subtle"}`}
                          >
                            <StatusIcon i={i} current={isCurrent} passed={passed(i)} />
                            <span className="min-w-0 flex-1 leading-snug">
                              {i.step.title}
                              {i.parent ? <span className="ml-1 whitespace-nowrap rounded bg-surface-sunken px-1 text-xs text-muted">{parentName(a, i.parent)}</span> : null}
                              {!i.visible && i.skippedBecause ? <span className="block text-xs leading-tight">{i.skippedBecause}</span> : null}
                            </span>
                            {i.visible && !i.complete && i.missing.length && (passed(i) || isCurrent) ? (
                              <span className="shrink-0 rounded-full bg-warning-soft px-1.5 text-xs font-medium text-warning" title={`${i.missing.length} missing`}>
                                {i.missing.length}
                              </span>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                ) : null}
              </section>
            );
          })}
          {skippedCount ? (
            <button onClick={() => setShowSkipped((v) => !v)} className="flex items-center gap-1.5 px-3 pt-2 text-xs text-muted hover:text-foreground hover:underline">
              <Icon name="help" className="h-3.5 w-3.5" />
              {showSkipped ? "Hide skipped steps" : `Why are some steps skipped? (${skippedCount})`}
            </button>
          ) : null}
          {showSkipped ? <p className="px-3 text-xs text-subtle">Skipped steps do not apply to your family, based on your earlier answers. Each one says which answer made it disappear.</p> : null}
        </div>
      </nav>

      <div className="min-w-0 space-y-4">
        {/* compact step picker on small screens */}
        <label className="block lg:hidden">
          <span className="sr-only">Go to step</span>
          <select value={current.key} onChange={(e) => go(e.target.value)} className="w-full rounded-lg border border-line-strong bg-surface px-3 py-2.5 text-sm font-medium">
            {phases
              .filter((ph) => ph.steps.length)
              .map((ph) => (
                <optgroup key={ph.id} label={`${ph.index + 1}. ${ph.title} (${ph.done}/${ph.total})`}>
                  {ph.steps.map((i) => (
                    <option key={i.key} value={i.key}>
                      {i.key === current.key ? `Step ${idx + 1} of ${visible.length} – ` : i.complete ? "✓ " : "   "}
                      {stepLabel(a, i)}
                    </option>
                  ))}
                </optgroup>
              ))}
          </select>
        </label>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted" aria-label="You are here">
          <span className="font-medium text-primary">
            Phase {curPhase.index + 1} of {phases.length}
          </span>
          <Icon name="chevronRight" className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">{curPhase.title}</span>
          <Icon name="chevronRight" className="h-3.5 w-3.5" />
          <span>
            step {idxInPhase + 1} of {curPhase.steps.length}
          </span>
          <div className="ml-auto hidden items-center gap-1 sm:flex" aria-hidden>
            {curPhase.steps.map((x) => (
              <span key={x.key} className={`h-1.5 w-6 rounded-full ${x.key === current.key ? "bg-primary" : x.complete ? "bg-primary/40" : "bg-line-strong"}`} />
            ))}
          </div>
        </div>

        <StepView key={current.key} inst={current} api={api} onAsk={onAsk} goTab={goTab} />

        <div className="sticky bottom-0 z-10 -mx-4 border-t border-line bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-card sm:border sm:bg-surface/95 sm:shadow-card">
          <div className="flex items-center gap-3">
            <Button disabled={!prev} onClick={() => prev && go(prev.key)} className="max-w-[40%]" title={prev ? `Back to ${stepLabel(a, prev)}` : undefined}>
              <Icon name="chevronLeft" />
              <span className="truncate">{prev ? <span className="hidden sm:inline">{stepLabel(a, prev)}</span> : null}<span className="sm:hidden">Back</span></span>
            </Button>
            <div className="min-w-0 flex-1 text-center text-xs text-subtle">
              <div>
                Step {idx + 1} of {visible.length}
              </div>
              {current.missing.length && current.step.custom !== "review" ? (
                <button className="font-medium text-warning hover:underline" onClick={() => jumpToMissing(current, a)}>
                  {current.missing.length} field{current.missing.length === 1 ? "" : "s"} still missing
                </button>
              ) : current.step.custom !== "review" ? (
                <span className="text-success">This step is complete</span>
              ) : null}
            </div>
            <Button variant="primary" disabled={!next} onClick={() => next && go(next.key)} className="max-w-[45%]" title={next ? `Next: ${stepLabel(a, next)}${current.missing.length ? " – you can come back to the missing fields later" : ""}` : undefined}>
              <span className="truncate">{next ? (current.missing.length ? "Continue anyway: " : "Next: ") : "Last step"}{next ? <span className="hidden sm:inline">{stepLabel(a, next)}</span> : null}</span>
              <Icon name="chevronRight" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Keys of required, visible, still-empty fields of a step instance. */
function missingKeys(inst: StepInstance, a: Answers): string[] {
  return inst.step.fields.filter((f) => f.required && isFieldVisible(inst.step, f, a, inst.parent) && isEmpty(valueOf(a, fieldKey(inst.step, f, inst.parent)))).map((f) => fieldKey(inst.step, f, inst.parent));
}

function jumpToMissing(inst: StepInstance, a: Answers) {
  const k = missingKeys(inst, a)[0];
  const el = k ? document.getElementById(`field-${k}`) : null;
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.querySelector<HTMLElement>("input, select, textarea")?.focus({ preventScroll: true });
}

function FirstRun({ onStart, onDemo }: { onStart: () => void; onDemo: () => void }) {
  const stages: [IconName, string, string][] = [
    ["paperclip", "Upload documents", "Photos or PDFs of your documents. ElternPilot reads them and fills in what it finds – you confirm every value."],
    ["form", "Fill in the form", "About your family, yourselves and your income – in English, step by step. Values from your documents are already there; steps that don't apply to you are skipped."],
    ["calendar", "Plan your months", "Choose Basiselterngeld, ElterngeldPlus or partnership-bonus months for both parents, with live rule checks and an estimate."],
    ["review", "Review & print", "Rule checks, an AI review and the filled official Hessen PDF – one per applying parent."],
  ];
  const docs = ["Birth certificate marked “for Elterngeld”", "Tax ID (Steuer-ID) of each parent", "Health insurance name and number", "Payslips of the 12 months before the birth (or tax assessment if self-employed)", "IBAN of the account to be paid into", "If you work part-time during Elterngeld: your employer's confirmation"];
  return (
    <div className="mx-auto max-w-3xl animate-step-in space-y-5">
      <Card className="space-y-5 p-6 sm:p-8">
        <div>
          <div className="text-sm font-medium text-primary">Welcome to ElternPilot</div>
          <h1 className="mt-1 text-page font-semibold">Your Elterngeld application in four stages</h1>
          <p className="mt-2 text-muted">
            Most families need <b className="text-foreground">30–45 minutes</b>. Everything is saved as you go, so you can stop and continue at any time. The assistant on the right can explain any step.
          </p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {stages.map(([icon, title, body], i) => (
            <li key={title} className="flex gap-3 rounded-lg border border-line p-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-ink">
                <Icon name={icon} />
              </span>
              <span>
                <span className="block font-medium">
                  {i + 1}. {title}
                </span>
                <span className="block text-sm text-muted">{body}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="rounded-lg bg-surface-sunken p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <Icon name="paperclip" /> Good to have at hand
          </div>
          <ul className="grid gap-1 text-sm text-muted sm:grid-cols-2">
            {docs.map((d) => (
              <li key={d} className="flex gap-2">
                <Icon name="check" className="mt-0.5 h-3.5 w-3.5 text-primary" />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-subtle">Missing something? You can start anyway and add it later.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={onStart} className="px-5 py-2.5 text-base">
            Start my application <Icon name="chevronRight" />
          </Button>
          <Button variant="ghost" onClick={onDemo} title="Fill in a fictional family to explore every feature">
            <Icon name="flask" /> Explore with a demo family
          </Button>
        </div>
      </Card>
    </div>
  );
}

type Hit = { chunk: { id: string; title: string; url: string; kind: string; section?: string; text: string }; score: number; vectorScore: number; keywordScore: number };

function WhyAsked({ query }: { query: string }) {
  const admin = useAdmin();
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [cost, setCost] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);
  const load = async () => {
    setLoading(true);
    const r = await fetch(`/api/rag?q=${encodeURIComponent(query)}&k=4`).then((x) => x.json());
    setHits(r.hits);
    setCost(r.embedding?.cost);
    setLoading(false);
  };
  if (!hits)
    return (
      <Button onClick={load} disabled={loading} title={admin ? "Runs a vector search (RAG retrieval) over the public knowledge base – no LLM involved" : "Shows the official sources this question is based on"}>
        <Icon name="book" className="h-4 w-4" />
        {loading ? "Searching…" : "Why is this asked? (show sources)"}
      </Button>
    );
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500">
        {admin ? <>Retrieved by RAG: the query “{query}” was embedded and compared with {"~"}1,100 chunks · embedding cost {fmtUSD(cost)}</> : "The most relevant passages from official sources:"}
      </div>
      {hits.map((h) => (
        <div key={h.chunk.id} className="rounded-lg border border-zinc-200 p-2.5 text-sm dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <KindBadge kind={h.chunk.kind} />
            <a href={h.chunk.url} target="_blank" rel="noreferrer" className="font-medium hover:text-teal-700 hover:underline">
              {h.chunk.title} ↗
            </a>
            {admin && <span className="ml-auto text-xs text-zinc-400">score {h.score.toFixed(2)}</span>}
          </div>
          <SourceText id={h.chunk.id} text={h.chunk.text} section={h.chunk.section} className="mt-1" textClassName="line-clamp-4 text-xs text-zinc-600 dark:text-zinc-400" />
        </div>
      ))}
    </div>
  );
}

const ADVICE_MIN_SCORE = 0.55; // below this, community passages were found to be off-topic (e.g. bank-account ads on "Bank details")

/** Experience reports (community sources only) relevant to the step. Searched when the box scrolls into view. */
function ParentsSay({ query, onAsk }: { query: string; onAsk: (m: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [error, setError] = useState(false);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || hits) return;
    let alive = true;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      fetch(`/api/rag?q=${encodeURIComponent(query)}&k=6&kinds=community&advice=1`)
        .then((r) => r.json())
        .then((r: { hits?: Hit[] }) => alive && setHits((r.hits ?? []).filter((h) => h.score >= ADVICE_MIN_SCORE && h.chunk.text.length >= 120)))
        .catch(() => alive && setError(true));
    });
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [query, hits]);
  const shown = hits ? (more ? hits : hits.slice(0, 2)) : [];
  return (
    <div ref={ref} className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-sm dark:border-amber-900 dark:bg-amber-950/20">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <div className="flex items-center gap-1.5 font-medium text-amber-900 dark:text-amber-200"><Icon name="message" className="h-4 w-4" /> What other parents say</div>
        <div className="text-xs text-amber-800/80 dark:text-amber-300/70">experience reports, guides and comments – not official rules, may be out of date</div>
      </div>
      {error ? <div className="mt-1 text-xs text-zinc-500">Could not load experience reports.</div> : null}
      {!hits && !error ? <div className="mt-1 animate-pulse text-xs text-zinc-500">Searching experience reports…</div> : null}
      {hits && !hits.length ? <div className="mt-1 text-xs text-zinc-500">No experience reports in the knowledge base match this step closely enough.</div> : null}
      <div className="mt-2 space-y-2">
        {shown.map((h) => (
          <div key={h.chunk.id} className="rounded-md border border-amber-200/70 bg-white p-2.5 dark:border-amber-900/60 dark:bg-zinc-900">
            <a href={h.chunk.url} target="_blank" rel="noreferrer" className="text-xs font-medium text-amber-900 hover:underline dark:text-amber-200" title={`relevance ${h.score.toFixed(2)}`}>
              {h.chunk.title} ↗
            </a>
            <SourceText id={h.chunk.id} text={h.chunk.text} section={h.chunk.section} textClassName={`text-xs text-zinc-700 dark:text-zinc-300 ${more ? "" : "line-clamp-5"}`} />
          </div>
        ))}
      </div>
      {hits?.length ? (
        <div className="mt-2 flex flex-wrap gap-3 text-xs font-medium">
          <button className="text-amber-800 hover:underline dark:text-amber-300" onClick={() => setMore((m) => !m)}>
            {more ? "Show less" : hits.length > 2 ? `Show all ${hits.length} in full` : "Show full text"}
          </button>
          <button className="text-teal-700 hover:underline dark:text-teal-400" onClick={() => onAsk(`What do other parents report about this step ("${query.split(":")[0]}")? Please check their experiences against the official rules.`)}>
            <span className="inline-flex items-center gap-1"><Icon name="bot" className="h-3.5 w-3.5" /> Ask ElternPilot to check this against the rules</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

function StepView({ inst, api, onAsk, goTab }: { inst: StepInstance; api: AppApi; onAsk: (m: string) => void; goTab: (t: string) => void }) {
  const s = api.state!;
  const a = s.answers;
  const { step, parent } = inst;
  const pending = s.proposals.filter((p) => p.status === "pending");
  const keysHere = new Set(step.fields.map((f) => fieldKey(step, f, parent)));
  const proposalsHere = pending.filter((p) => keysHere.has(p.key) && p.origin === "agent"); // document values appear as choices instead
  const cands = useMemo(() => candidatesByKey(s), [s]);
  const missing = new Set(missingKeys(inst, a));
  // Missing fields are only outlined after the user has interacted with this step or left it once before,
  // so a fresh step doesn't greet them with a wall of warnings.
  const [touched, setTouched] = useState(() => step.fields.some((f) => s.answerMeta?.[fieldKey(step, f, parent)]));
  useEffect(() => {
    // apply default values once so they are saved
    const patch: Record<string, unknown> = {};
    for (const f of step.fields) {
      const k = fieldKey(step, f, parent);
      if (f.defaultValue !== undefined && a[k] === undefined) patch[k] = defaultOf(f);
    }
    if (Object.keys(patch).length) api.setAnswers(patch, Object.fromEntries(Object.keys(patch).map((k) => [k, null])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inst.key]);
  const isReview = step.custom === "review";
  const fields = step.fields.filter((f) => isFieldVisible(step, f, a, parent));

  return (
    <Card className="animate-step-in space-y-6 p-5 sm:p-7">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {parent ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary-ink">
              <Icon name="user" className="h-3 w-3" /> Application of {parentName(a, parent)}
            </span>
          ) : null}
          {inst.complete && !isReview ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">
              <Icon name="check" className="h-3 w-3" /> Complete
            </span>
          ) : null}
          <button onClick={() => onAsk(`Please explain the step "${step.title}" (section ${step.section}) and what I need to prepare for it.`)} className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-primary hover:bg-primary-soft">
            <Icon name="bot" /> Ask about this step
          </button>
        </div>
        <h2 className="text-step font-semibold tracking-tight">{step.title}</h2>
        <p className="max-w-prose leading-relaxed text-muted">{step.description}</p>
      </header>

      {!isReview && inst.missing.length && touched ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-amber-300 bg-warning-soft px-4 py-2.5 text-sm dark:border-amber-900">
          <Icon name="alert" className="h-4 w-4 text-warning" />
          <span>
            <b>
              {inst.missing.length} required field{inst.missing.length === 1 ? "" : "s"} still empty:
            </b>{" "}
            {inst.missing.join(", ")}
          </span>
          {missing.size ? (
            <button className="ml-auto font-medium text-warning underline" onClick={() => jumpToMissing(inst, a)}>
              Jump to first
            </button>
          ) : null}
        </div>
      ) : null}

      <StepHelp step={step} onAsk={onAsk} goTab={goTab} isReview={isReview} />

      {step.custom === "planner" ? (
        <Planner
          api={api}
          onEdit={(key) => {
            api.setCurrentStep(key);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : null}
      {isReview ? <Review api={api} goTab={goTab} /> : null}

      {fields.length ? (
        <div className="grid gap-5" onChangeCapture={() => setTouched(true)} onClickCapture={() => setTouched(true)}>
          {fields.map((f, n) => {
            const k = fieldKey(step, f, parent);
            const prop = proposalsHere.find((p) => p.key === k);
            const groupStart = f.group && f.group !== fields[n - 1]?.group;
            return (
              <div key={k} className={groupStart && n > 0 ? "border-t border-line pt-5" : ""}>
                {groupStart ? <h3 className="mb-3 text-section font-semibold">{f.group}</h3> : null}
                <div id={`field-${k}`} className={`scroll-mt-28 transition-[border,padding] ${touched && missing.has(k) ? "field-missing" : ""}`}>
                  <FieldInput
                    field={f}
                    fieldKey={k}
                    value={valueOf(a, k)}
                    onChange={(v) => api.setAnswers({ [k]: v })}
                    origin={s.answerMeta?.[k]}
                    choices={choicesFor(s, k, cands)}
                    onChoose={(v, origin) => api.setAnswers({ [k]: v }, { [k]: origin })}
                    proposal={prop ? <ProposalCard p={prop} onResolve={api.resolveProposal} /> : null}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </Card>
  );
}

/** Background for a step, folded away so the form starts right below the title. */
function StepHelp({ step, onAsk, goTab, isReview }: { step: StepInstance["step"]; onAsk: (m: string) => void; goTab: (t: string) => void; isReview: boolean }) {
  const [open, setOpen] = useState(false);
  if (isReview) return null;
  return (
    <details className="group rounded-lg border border-line bg-surface-sunken/60" open={open} onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
        <Icon name="help" className="text-primary" />
        Help with this step
        <span className="text-xs font-normal text-subtle">
          sources{step.docs?.length ? `, ${step.docs.length} document${step.docs.length === 1 ? "" : "s"}` : ""}, experiences of other parents
        </span>
        <Icon name="chevronDown" className="ml-auto h-4 w-4 text-subtle transition group-open:rotate-180" />
      </summary>
      {open ? (
        <div className="space-y-4 border-t border-line px-4 py-4">
          <div className="space-y-1 text-sm text-muted">
            <div>
              German form: <i>„{step.de}“</i> · section {step.section}
              {step.pdfPages ? ` · PDF page ${step.pdfPages.join(", ")}` : ""}
            </div>
          </div>
          {step.sources?.length ? (
            <div className="flex flex-wrap gap-2">
              {step.sources.map((src) => (
                <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-2.5 py-0.5 text-xs hover:border-primary">
                  <KindBadge kind={src.kind} /> {src.title}
                </a>
              ))}
            </div>
          ) : null}
          {step.docs?.length ? (
            <div className="rounded-lg bg-surface p-3 text-sm">
              <div className="mb-1 flex items-center gap-1.5 font-medium">
                <Icon name="paperclip" /> Documents for this step
              </div>
              <ul className="list-disc space-y-0.5 pl-5 text-muted">
                {step.docs.map((d) => (
                  <li key={d.id}>{d.label}</li>
                ))}
              </ul>
              <button className="mt-1 text-sm font-medium text-primary hover:underline" onClick={() => goTab("documents")}>
                Upload in Documents →
              </button>
            </div>
          ) : null}
          <WhyAsked query={step.ragQuery} />
          <ParentsSay key={step.id} query={`${step.title}: ${step.ragQuery}`} onAsk={onAsk} />
        </div>
      ) : null}
    </details>
  );
}
