"use client";
import { useEffect, useMemo, useState } from "react";
import { applicants, buildSteps, parentName } from "@/lib/form/engine";
import { checklist, consistencyChecks } from "@/lib/form/checks";
import { estimatePlan } from "@/lib/form/estimate";
import { deadlineInfo } from "@/lib/form/phases";
import type { AppApi } from "./useAppState";
import { Button, Explainer, Icon, KindBadge, Markdown, fmtEUR, fmtUSD, type Citation } from "./ui";

type AiReview = {
  rules: { level: string; message: string }[];
  ai: { findings: { level: string; title: string; detail: string; stepId?: string; citations: string[] }[]; overall: string };
  citations: Record<string, Citation>;
  cost: number;
  ms: number;
};

export function Review({ api, goTab }: { api: AppApi; goTab: (t: string) => void }) {
  const a = api.state!.answers;
  const uploads = api.state!.uploads;
  const rules = useMemo(() => consistencyChecks(a), [a]);
  const docs = useMemo(() => checklist(a, uploads.map((u) => ({ id: u.id, filename: u.filename, docType: u.docType, parent: u.parent }))), [a, uploads]);
  const est = useMemo(() => estimatePlan(a), [a]);
  const [ai, setAi] = useState<AiReview | null>(null);
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState<Record<string, { pages: number[]; filled: number; manual: string[] }>>({});
  const ps = applicants(a);
  const errors = rules.filter((r) => r.level === "error");
  const allComplete = useMemo(() => buildSteps(a).filter((i) => i.visible && i.step.custom !== "review").every((i) => i.complete), [a]);
  const dl = useMemo(() => deadlineInfo(a), [a]);
  const stepKeyFor = (stepId?: string) => buildSteps(a).find((i) => i.step.id === stepId && i.visible)?.key;

  useEffect(() => {
    (async () => {
      await api.flush();
      const out: typeof info = {};
      for (const p of ps) out[p] = await fetch(`/api/pdf?parent=${p}&info=1`).then((r) => r.json());
      setInfo(out);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ps.join(",")]);

  const runAi = async () => {
    setBusy(true);
    await api.flush();
    const r = await fetch("/api/review", { method: "POST" }).then((x) => x.json());
    if (r.error) alert(`AI review failed: ${r.error}`);
    else setAi(r);
    setBusy(false);
  };

  return (
    <div className="space-y-5">
      <section>
        <h3 className="mb-2 font-semibold">1 · Rule-engine checks {errors.length ? <span className="text-red-600">({errors.length} to fix)</span> : <Icon name="check" className="inline h-4 w-4 text-teal-600" />}</h3>
        <ul className="space-y-1">
          {rules.length === 0 && <li className="text-sm text-teal-700">No problems found by the deterministic checks.</li>}
          {rules.map((r, i) => (
            <li key={i} className={`flex items-start justify-between gap-2 rounded px-2 py-1.5 text-sm ${r.level === "error" ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : r.level === "warning" ? "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`}>
              <span>{r.message}</span>
              {stepKeyFor(r.stepId) ? (
                <button className="shrink-0 text-xs font-medium underline" onClick={() => api.setCurrentStep(stepKeyFor(r.stepId)!)}>
                  fix →
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-semibold">2 · AI review (LLM + RAG, structured output)</h3>
          <Button onClick={runAi} disabled={busy}>
            {busy ? "Reviewing…" : ai ? "Run again" : "Run AI review"}
          </Button>
        </div>
        <Explainer title="What happens when you click this?">
          <p>The server retrieves “common mistakes” and rule chunks from the public knowledge base (RAG), sends them with your (masked) answers and the rule-engine results to the LLM, and forces the answer into a JSON schema (structured output) – so the UI can render each finding with its level, the step to fix and the supporting sources.</p>
        </Explainer>
        {ai && (
          <div className="mt-2 space-y-2">
            <div className="text-xs text-zinc-500">
              {(ai.ms / 1000).toFixed(1)} s · {fmtUSD(ai.cost)}
            </div>
            <Markdown text={ai.ai.overall} />
            {ai.ai.findings.map((f, i) => (
              <div key={i} className={`rounded-lg border p-2.5 text-sm ${f.level === "error" ? "border-red-300" : f.level === "warning" ? "border-amber-300" : "border-sky-300"} dark:border-zinc-700`}>
                <div className="flex items-center gap-2 font-medium">
                  <Icon name={f.level === "error" ? "xCircle" : f.level === "warning" ? "alert" : "bulb"} className={`h-4 w-4 ${f.level === "error" ? "text-danger" : f.level === "warning" ? "text-amber-600" : "text-sky-600"}`} />
                  {f.title}
                  {stepKeyFor(f.stepId) ? (
                    <button className="ml-auto text-xs font-normal underline" onClick={() => api.setCurrentStep(stepKeyFor(f.stepId)!)}>
                      go to step →
                    </button>
                  ) : null}
                </div>
                <Markdown text={`${f.detail} ${f.citations.map((c) => `[[${c}]]`).join(" ")}`} citations={ai.citations} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-2 font-semibold">3 · Documents ({docs.filter((d) => d.uploaded).length}/{docs.length} uploaded)</h3>
        <ul className="grid gap-1 text-sm sm:grid-cols-2">
          {docs.map((d) => (
            <li key={d.id} className="flex gap-1.5">
              {d.uploaded ? <Icon name="checkSquare" className="mt-0.5 h-4 w-4 text-success" /> : <Icon name="square" className="mt-0.5 h-4 w-4 text-subtle" />}
              <span>
                {d.label}
                {d.parent ? <span className="text-zinc-500"> – {parentName(a, d.parent)}</span> : null}
              </span>
            </li>
          ))}
        </ul>
        <button className="mt-1 text-xs font-medium text-teal-700 dark:text-teal-400" onClick={() => goTab("documents")}>
          Manage documents →
        </button>
      </section>

      <section>
        <h3 className="mb-2 font-semibold">4 · Your filled applications</h3>
        <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">
          One official Hessen PDF per applying parent, filled with your answers (blue “ink”). Estimated Elterngeld for your plan: <b>{fmtEUR(est.total)}</b>.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {ps.map((p) => (
            <div key={p} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="font-medium">Application of {parentName(a, p)}</div>
              {info[p] && (
                <div className="mt-1 text-xs text-zinc-500">
                  Pages {info[p].pages.join(", ")} · {info[p].filled} entries
                  <ul className="mt-1 list-disc pl-4">
                    {info[p].manual.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-2 flex gap-2">
                <a href={`/api/pdf?parent=${p}`} target="_blank" rel="noreferrer">
                  <Button variant="primary">View PDF</Button>
                </a>
                <a href={`/api/pdf?parent=${p}&download=1`}>
                  <Button>Download</Button>
                </a>
              </div>
            </div>
          ))}
        </div>
        {errors.length ? <p className="mt-2 text-xs text-amber-700">You can already generate the PDFs to check them, but fix the {errors.length} error(s) above before submitting.</p> : null}
        <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
          <KindBadge kind="form" /> Source form: Hessisches Amt für Versorgung und Soziales, Stand 04.2025 (familienatlas.de). Submit to your Elterngeldstelle by post – Hessen also offers its own online application at elterngeld.hessen.de.
        </div>
      </section>

      {allComplete && !errors.length ? <WhatNext names={ps.map((p) => parentName(a, p))} manual={ps.flatMap((p) => info[p]?.manual ?? [])} missingDocs={docs.filter((d) => !d.uploaded).map((d) => d.label + (d.parent ? ` (${parentName(a, d.parent)})` : ""))} deadline={dl?.daysLeft !== undefined && dl.daysLeft >= 0 ? dl.label : undefined} /> : null}
    </div>
  );
}

/** Closing screen: shown once every step is complete and the rules engine finds no errors. */
function WhatNext({ names, manual, missingDocs, deadline }: { names: string[]; manual: string[]; missingDocs: string[]; deadline?: string }) {
  const items: { title: string; body: React.ReactNode }[] = [
    { title: `Print ${names.length > 1 ? "both applications" : "your application"}`, body: "Use “Download” above and print every page single-sided." },
    {
      title: "Add what the PDF can't fill in",
      body: manual.length ? (
        <ul className="list-disc pl-4">
          {[...new Set(manual)].map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      ) : (
        "Sign and date each application where the form asks for signatures."
      ),
    },
    {
      title: "Enclose your documents",
      body: missingDocs.length ? (
        <>
          Still to add (you can attach paper copies):
          <ul className="list-disc pl-4">
            {missingDocs.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </>
      ) : (
        "All documents on your checklist are uploaded – enclose copies of them."
      ),
    },
    {
      title: "Send it to your Elterngeldstelle",
      body: <>By post, or use Hessen&apos;s online application instead.{deadline ? <> Send it by <b>{deadline}</b> so no planned month is lost (Elterngeld is only paid back for the three months of life before the month your application arrives).</> : null}</>,
    },
    { title: "Wait for the decision (Bescheid)", body: "The office may write to you if anything is missing. Keep a copy of everything you send." },
  ];
  return (
    <section aria-labelledby="whatnext" className="rounded-card border border-teal-300 bg-teal-50/70 p-4 dark:border-teal-800 dark:bg-teal-950/30">
      <h3 id="whatnext" className="flex items-center gap-2 text-section font-semibold text-teal-900 dark:text-teal-200">
        <Icon name="checkSquare" className="h-5 w-5" /> You&apos;re done – what happens next
      </h3>
      <ol className="mt-3 space-y-3">
        {items.map((it, i) => (
          <li key={it.title} className="flex gap-3 text-sm">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-700 text-xs font-semibold text-white dark:bg-teal-500 dark:text-zinc-950">{i + 1}</span>
            <div>
              <div className="font-medium">{it.title}</div>
              <div className="text-zinc-700 dark:text-zinc-300">{it.body}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
