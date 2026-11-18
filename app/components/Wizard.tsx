"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildSteps, fieldKey, isFieldVisible, parentName, progress, valueOf } from "@/lib/form/engine";
import { candidatesByKey, choicesFor } from "@/lib/form/autofill";
import type { StepInstance } from "@/lib/form/types";
import type { Proposal } from "@/lib/store/user";
import type { AppApi } from "./useAppState";
import { FieldInput } from "./FieldInput";
import { Button, Card, KindBadge, fmtUSD } from "./ui";
import { Planner } from "./Planner";
import { SourceText } from "./SourceText";
import { Review } from "./Review";

export function ProposalCard({ p, onResolve }: { p: Proposal; onResolve: (id: string, accept: boolean) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-lg border border-teal-300 bg-teal-50 px-3 py-2 text-sm dark:border-teal-800 dark:bg-teal-950/50">
      <span>✨</span>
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

function statusIcon(i: StepInstance, current: boolean, passed: boolean) {
  if (!i.visible) return <span className="text-zinc-400">⤼</span>;
  if (i.complete) return <span className="text-teal-600">✓</span>;
  if (current) return <span className="text-teal-700">●</span>;
  if (passed) return <span className="font-bold text-red-600" aria-label="incomplete">!</span>;
  return <span className="text-zinc-400">○</span>;
}

/** Field keys that belong to a step instance (incl. the planner's month grid). */
function stepKeys(i: StepInstance): string[] {
  const keys = i.step.fields.map((f) => fieldKey(i.step, f, i.parent));
  if (i.step.custom === "planner") keys.push("plan.months", "plan.hours");
  return keys;
}

/**
 * Index (in `visible`) of the last step where the user entered something themselves (typed, chose or accepted).
 * Incomplete steps before it were "passed" and get a red mark. Pre-filled values don't count.
 */
function lastManualIndex(visible: StepInstance[], meta: Record<string, { kind: string }> = {}): number {
  const manual = new Set(Object.entries(meta).filter(([, m]) => m.kind === "you" || m.kind === "agent" || m.kind === "demo").map(([k]) => k));
  let last = -1;
  visible.forEach((inst, idx) => {
    if (stepKeys(inst).some((k) => manual.has(k))) last = idx;
  });
  return last;
}

export function Wizard({ api, onAsk, goTab }: { api: AppApi; onAsk: (msg: string) => void; goTab: (t: string) => void }) {
  const s = api.state!;
  const a = s.answers;
  const steps = useMemo(() => buildSteps(a), [a]);
  const visible = steps.filter((x) => x.visible);
  const current = steps.find((x) => x.key === s.currentStep && x.visible) ?? visible[0];
  const idx = visible.findIndex((x) => x.key === current.key);
  const prog = progress(a);
  const lastManual = lastManualIndex(visible, s.answerMeta);
  const passed = (i: StepInstance) => i.visible && !i.complete && visible.indexOf(i) < lastManual;
  const [showSkipped, setShowSkipped] = useState(true);
  const go = (key: string) => {
    api.setCurrentStep(key);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[230px_1fr]">
      <nav className="space-y-2" aria-label="Form steps">
        <Card className="p-3">
          <div className="mb-1 flex items-center justify-between text-xs font-medium text-zinc-500">
            <span>Progress</span>
            <span>
              {prog.done}/{prog.total} steps
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div className="h-full bg-teal-600 transition-all" style={{ width: `${prog.pct}%` }} />
          </div>
          <label className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
            <input type="checkbox" checked={showSkipped} onChange={(e) => setShowSkipped(e.target.checked)} /> show skipped steps
          </label>
        </Card>
        <ol className="space-y-0.5 text-sm">
          {steps
            .filter((i) => i.visible || showSkipped)
            .map((i) => (
              <li key={i.key}>
                <button
                  disabled={!i.visible}
                  onClick={() => go(i.key)}
                  title={i.skippedBecause ? `Skipped: ${i.skippedBecause}` : i.missing.length ? `${passed(i) ? "Passed but incomplete – missing" : "Missing"}: ${i.missing.join(", ")}` : undefined}
                  className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left transition ${i.key === current.key ? "bg-teal-50 font-medium text-teal-900 dark:bg-teal-950 dark:text-teal-100" : i.visible ? "hover:bg-zinc-100 dark:hover:bg-zinc-800" : "cursor-help text-zinc-400"}`}
                >
                  <span className="w-4 shrink-0 text-center">{statusIcon(i, i.key === current.key, passed(i))}</span>
                  <span className="min-w-0">
                    <span className="mr-1 text-[11px] text-zinc-400">{i.step.section}</span>
                    {i.step.title}
                    {i.parent ? <span className="ml-1 rounded bg-zinc-100 px-1 text-[11px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">{parentName(a, i.parent)}</span> : null}
                    {!i.visible && i.skippedBecause ? <span className="block text-[11px] leading-tight">{i.skippedBecause}</span> : null}
                  </span>
                </button>
              </li>
            ))}
        </ol>
      </nav>

      <div className="min-w-0 space-y-4">
        <StepView key={current.key} inst={current} api={api} onAsk={onAsk} goTab={goTab} />
        <div className="flex justify-between">
          <Button disabled={idx <= 0} onClick={() => go(visible[idx - 1].key)}>
            ← Back
          </Button>
          <Button variant="primary" disabled={idx >= visible.length - 1} onClick={() => go(visible[idx + 1].key)}>
            Next step →
          </Button>
        </div>
      </div>
    </div>
  );
}

type Hit = { chunk: { id: string; title: string; url: string; kind: string; section?: string; text: string }; score: number; vectorScore: number; keywordScore: number };

function WhyAsked({ query }: { query: string }) {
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
      <Button onClick={load} disabled={loading} title="Runs a vector search (RAG retrieval) over the public knowledge base – no LLM involved">
        {loading ? "Searching…" : "📚 Why is this asked? (show sources)"}
      </Button>
    );
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-500">
        Retrieved by RAG: the query “{query}” was embedded and compared with {"~"}1,100 chunks · embedding cost {fmtUSD(cost)}
      </div>
      {hits.map((h) => (
        <div key={h.chunk.id} className="rounded-lg border border-zinc-200 p-2.5 text-sm dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <KindBadge kind={h.chunk.kind} />
            <a href={h.chunk.url} target="_blank" rel="noreferrer" className="font-medium hover:text-teal-700 hover:underline">
              {h.chunk.title} ↗
            </a>
            <span className="ml-auto text-[11px] text-zinc-400">score {h.score.toFixed(2)}</span>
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
        <div className="font-medium text-amber-900 dark:text-amber-200">💬 What other parents say</div>
        <div className="text-[11px] text-amber-800/80 dark:text-amber-300/70">experience reports, guides and comments – not official rules, may be out of date</div>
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
            🤖 Ask ElternPilot to check this against the rules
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
  useEffect(() => {
    // apply default values once so they are saved
    const patch: Record<string, unknown> = {};
    for (const f of step.fields) {
      const k = fieldKey(step, f, parent);
      if (f.defaultValue !== undefined && a[k] === undefined) patch[k] = f.defaultValue;
    }
    if (Object.keys(patch).length) api.setAnswers(patch, Object.fromEntries(Object.keys(patch).map((k) => [k, null])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inst.key]);

  return (
    <Card className="space-y-5">
      <header className="space-y-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-teal-700 dark:text-teal-400">
          <span>Section {step.section}</span>
          {parent ? <span className="rounded bg-teal-100 px-1.5 py-0.5 normal-case dark:bg-teal-900">Application of {parentName(a, parent)}</span> : null}
          {step.pdfPages ? <span className="normal-case text-zinc-400">PDF page {step.pdfPages.join(", ")}</span> : null}
        </div>
        <h2 className="text-xl font-semibold">{step.title}</h2>
        <div className="text-sm italic text-zinc-500">German form: „{step.de}“</div>
        <p className="pt-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{step.description}</p>
        {step.sources?.length ? (
          <div className="flex flex-wrap gap-2 pt-1">
            {step.sources.map((src) => (
              <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-2.5 py-0.5 text-xs hover:border-teal-500 dark:border-zinc-700">
                <KindBadge kind={src.kind} /> {src.title}
              </a>
            ))}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2 pt-2">
          <WhyAsked query={step.ragQuery} />
          <Button onClick={() => onAsk(`Please explain the step "${step.title}" (section ${step.section}) and what I need to prepare for it.`)}>🤖 Ask ElternPilot about this step</Button>
        </div>
      </header>

      {step.custom === "planner" ? (
        <Planner
          api={api}
          onEdit={(key) => {
            api.setCurrentStep(key);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : null}
      {step.custom === "review" ? <Review api={api} goTab={goTab} /> : null}

      {step.fields.length ? (
        <div className="grid gap-5">
          {step.fields
            .filter((f) => isFieldVisible(step, f, a, parent))
            .map((f) => {
              const k = fieldKey(step, f, parent);
              const prop = proposalsHere.find((p) => p.key === k);
              return (
                <FieldInput
                  key={k}
                  field={f}
                  fieldKey={k}
                  value={valueOf(a, k)}
                  onChange={(v) => api.setAnswers({ [k]: v })}
                  origin={s.answerMeta?.[k]}
                  choices={choicesFor(s, k, cands)}
                  onChoose={(v, origin) => api.setAnswers({ [k]: v }, { [k]: origin })}
                  proposal={prop ? <ProposalCard p={prop} onResolve={api.resolveProposal} /> : null}
                />
              );
            })}
        </div>
      ) : null}

      {step.docs?.length ? (
        <div className="rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-800/50">
          <div className="mb-1 font-medium">📎 Documents for this step</div>
          <ul className="list-disc space-y-0.5 pl-5 text-zinc-700 dark:text-zinc-300">
            {step.docs.map((d) => (
              <li key={d.id}>{d.label}</li>
            ))}
          </ul>
          <button className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-400" onClick={() => goTab("documents")}>
            Upload in the Documents tab →
          </button>
        </div>
      ) : null}
      {step.custom !== "review" ? <ParentsSay key={inst.step.id} query={`${step.title}: ${step.ragQuery}`} onAsk={onAsk} /> : null}
      {inst.missing.length && step.custom !== "review" ? <div className="text-xs text-amber-700 dark:text-amber-400">Still missing: {inst.missing.join(", ")}</div> : null}
    </Card>
  );
}
