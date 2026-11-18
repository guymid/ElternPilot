"use client";
import { useEffect, useState } from "react";
import type { Metrics as M, Verdict } from "@/lib/metrics";
import { Button, Card, fmtUSD } from "./ui";

const VERDICT: Record<string, { icon: string; label: string; bar: string; text: string }> = {
  grounded: { icon: "✓", label: "Grounded", bar: "bg-teal-600", text: "text-teal-700 dark:text-teal-400" },
  partly: { icon: "⚠", label: "Partly supported", bar: "bg-amber-500", text: "text-amber-700 dark:text-amber-400" },
  unsupported: { icon: "✕", label: "Unsupported", bar: "bg-red-600", text: "text-red-700 dark:text-red-400" },
  skipped: { icon: "–", label: "Skipped (no facts)", bar: "bg-zinc-400", text: "text-zinc-500" },
  error: { icon: "!", label: "Judge failed", bar: "bg-zinc-500", text: "text-zinc-500" },
  none: { icon: "·", label: "Before judge existed", bar: "bg-zinc-300 dark:bg-zinc-700", text: "text-zinc-400" },
};

const pct = (x: number) => `${Math.round(x * 100)} %`;
const sec = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

export function Metrics({ goTab }: { goTab: (t: string) => void }) {
  const [m, setM] = useState<M | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = () =>
    fetch("/api/metrics", { cache: "no-store" })
      .then((r) => r.json())
      .then(setM)
      .catch((e) => setErr(String(e)));
  useEffect(() => {
    load();
  }, []);
  if (err) return <Card className="text-sm text-red-700">Could not load metrics: {err}</Card>;
  if (!m) return <Card className="text-sm text-zinc-500">Loading metrics…</Card>;

  const judged = m.judge.grounded + m.judge.partly + m.judge.unsupported;
  const downs = m.runs.filter((r) => r.feedback === "down");

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Online metrics – how is the agent doing?</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Computed from the agent trace of <b>your</b> chat runs. Offline evals (Knowledge tab) test a fixed question set before a change; these online metrics watch real use after it: volume, cost, latency, the automatic <b>LLM-as-judge</b> verdict and your <b>👍/👎 feedback</b>. Comparing the two tells you whether the judge can be trusted.
            </p>
          </div>
          <Button variant="ghost" className="shrink-0 text-xs" onClick={load}>
            Refresh
          </Button>
        </div>
      </Card>

      {m.totals.runs === 0 ? (
        <Card className="text-sm text-zinc-500">No chat runs yet – ask ElternPilot something in the chat, then rate the answer with 👍 or 👎.</Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            <Tile label="Chat answers" value={String(m.totals.runs)} sub={`${m.totals.avgLlmCalls.toFixed(1)} LLM calls · ${m.totals.avgTools.toFixed(1)} tools each`} />
            <Tile label="Cost per answer" value={fmtUSD(m.totals.avgCost)} sub={`total ${fmtUSD(m.totals.cost)} incl. judge`} />
            {m.streaming.runs > 0 ? (
              <Tile label="Answer visible after (p50)" value={sec(m.streaming.ttftP50)} sub={`complete after ${sec(m.streaming.totalP50)} · streaming`} />
            ) : (
              <Tile label="Latency p50 / p95" value={`${sec(m.totals.p50Ms)}`} sub={`p95 ${sec(m.totals.p95Ms)} until the answer`} />
            )}
            <Tile label="Grounded (judge)" value={judged ? pct(m.judge.grounded / judged) : "–"} sub={`of ${judged} judged answers`} />
            <Tile label="Feedback rate" value={pct(m.feedback.rate)} sub={`👍 ${m.feedback.up} · 👎 ${m.feedback.down}`} />
            <Tile label="Judge ↔ human agreement" value={m.agreement.n ? pct(m.agreement.rate) : "–"} sub={m.agreement.n ? `${m.agreement.agree} of ${m.agreement.n} rated answers` : "rate some judged answers"} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <h3 className="font-semibold">LLM-as-judge verdicts</h3>
              <p className="mb-2 text-xs text-zinc-500">Every factual answer is checked by a second model against the sources it retrieved.</p>
              <HBars rows={(["grounded", "partly", "unsupported", "skipped", "error", "none"] as const).filter((k) => m.judge[k] > 0).map((k) => ({ key: k, label: `${VERDICT[k].icon} ${VERDICT[k].label}`, value: m.judge[k], bar: VERDICT[k].bar }))} total={m.totals.runs} />
            </Card>

            <Card>
              <h3 className="font-semibold">Judge vs. human (who judges the judge?)</h3>
              <p className="mb-2 text-xs text-zinc-500">
                Answers that have both a judge verdict and your rating. Agreement = “grounded” rated 👍, or “partly/unsupported” rated 👎. Many “grounded + 👎” means the judge misses problems; many “unsupported + 👍” means it is too strict (or the user did not notice).
              </p>
              <AgreementMatrix matrix={m.agreement.matrix} />
            </Card>

            <Card>
              <h3 className="font-semibold">Tool usage</h3>
              <p className="mb-2 text-xs text-zinc-500">How often the agent called each tool across all answers.</p>
              <HBars rows={m.tools.slice(0, 12).map((t) => ({ key: t.name, label: t.name, value: t.count, bar: "bg-teal-600" }))} total={Math.max(...m.tools.map((t) => t.count), 1)} mono />
            </Card>

            <Card>
              <h3 className="font-semibold">Answers per day</h3>
              <p className="mb-2 text-xs text-zinc-500">Last 30 days with activity. Hover a bar for cost and feedback.</p>
              <DailyBars daily={m.daily} />
            </Card>
          </div>

          <Card>
            <h3 className="font-semibold">🧭 Model routing</h3>
            <p className="mb-2 text-xs text-zinc-500">
              A semantic router sends simple questions to a cheap model and complex planning to a strong one. Compare cost <b>and</b> quality per route – a cheap route is only a win if its judge and 👍 rates hold up.
              {m.routing.routedRuns > 0 && (
                <>
                  {" "}
                  Across {m.routing.routedRuns} routed answers, routing {m.routing.saving >= 0 ? "saved" : "cost an extra"} <b>{fmtUSD(Math.abs(m.routing.saving))}</b> compared with always using the standard model ({fmtUSD(m.routing.baselineCost)}).
                </>
              )}
            </p>
            {m.routing.routes.length === 0 ? (
              <div className="text-sm text-zinc-500">No routed answers yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="text-left text-zinc-500">
                    <tr>
                      <th className="py-1 pr-2 font-medium">Route</th>
                      <th className="pr-2 font-medium">Model</th>
                      <th className="pr-2 text-right font-medium">Answers</th>
                      <th className="pr-2 text-right font-medium">Avg cost</th>
                      <th className="pr-2 text-right font-medium">Grounded (judge)</th>
                      <th className="text-right font-medium">👍 / 👎</th>
                    </tr>
                  </thead>
                  <tbody>
                    {m.routing.routes.map((r) => (
                      <tr key={r.route} className="border-t border-zinc-100 dark:border-zinc-800">
                        <td className="py-1 pr-2 font-medium">{r.route === "fast" ? "⚡ fast" : r.route === "strong" ? "🧠 strong" : "⚖️ standard"}</td>
                        <td className="pr-2 font-mono text-[11px]">{r.models.map((x) => x.split("/").pop()).join(", ")}</td>
                        <td className="pr-2 text-right tabular-nums">{r.runs}</td>
                        <td className="pr-2 text-right tabular-nums">{fmtUSD(r.avgCost)}</td>
                        <td className="pr-2 text-right tabular-nums">{r.judged ? `${pct(r.grounded / r.judged)} of ${r.judged}` : "–"}</td>
                        <td className="text-right tabular-nums">
                          {r.up} / {r.down}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Card>
            <h3 className="font-semibold">🛡️ Security events</h3>
            <p className="mb-2 text-xs text-zinc-500">
              Prompt-injection defense activity: {m.security.total} events{Object.keys(m.security.byStage).length ? ` (${Object.entries(m.security.byStage).map(([k, v]) => `${k}: ${v}`).join(", ")})` : ""} · {m.security.quarantinedPages} web pages quarantined.{" "}
              <button className="text-teal-700 hover:underline dark:text-teal-400" onClick={() => goTab("security")}>
                Open Security tab →
              </button>
            </p>
            {m.security.recent.length > 0 && (
              <ul className="space-y-0.5 text-xs">
                {m.security.recent.slice(0, 6).map((s, i) => (
                  <li key={i}>
                    <span className="text-zinc-400">{s.at.slice(0, 16).replace("T", " ")}</span> · <b>{s.stage}</b>: {s.action} <span className="text-zinc-500">{s.detail.slice(0, 120)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          {downs.length > 0 && (
            <Card>
              <h3 className="font-semibold">👎 Answers to look at</h3>
              <p className="mb-2 text-xs text-zinc-500">The most valuable data for improving prompts, retrieval and the eval set: add these questions to rag/eval/questions.json.</p>
              <ul className="space-y-2 text-sm">
                {downs.slice(0, 10).map((r) => (
                  <li key={r.runId} className="rounded-lg border border-zinc-200 p-2 dark:border-zinc-800">
                    <div className="font-medium">“{r.question}”</div>
                    <div className="mt-0.5 text-xs text-zinc-500">
                      {r.at.slice(0, 16).replace("T", " ")} · judge: <span className={VERDICT[r.judge].text}>{VERDICT[r.judge].icon} {VERDICT[r.judge].label}</span>
                      {r.judgeIssues ? ` (${r.judgeIssues} issues)` : ""}
                    </div>
                    {r.comment && <div className="mt-1 text-xs">💬 {r.comment}</div>}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card>
            <h3 className="mb-2 font-semibold">Recent answers</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="text-left text-zinc-500">
                  <tr>
                    <th className="py-1 pr-2 font-medium">When</th>
                    <th className="pr-2 font-medium">Question</th>
                    <th className="pr-2 font-medium">Judge</th>
                    <th className="pr-2 font-medium">You</th>
                    <th className="pr-2 text-right font-medium">Tools</th>
                    <th className="pr-2 text-right font-medium">Time</th>
                    <th className="text-right font-medium">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {m.runs.slice(0, 30).map((r) => (
                    <tr key={r.runId} className="border-t border-zinc-100 align-top dark:border-zinc-800">
                      <td className="whitespace-nowrap py-1 pr-2 text-zinc-500">{r.at.slice(5, 16).replace("T", " ")}</td>
                      <td className="pr-2">
                        <span className="line-clamp-1">{r.question}</span>
                      </td>
                      <td className={`whitespace-nowrap pr-2 ${VERDICT[r.judge].text}`}>
                        {VERDICT[r.judge].icon} {r.judge === "none" ? "–" : r.judge}
                      </td>
                      <td className="pr-2">{r.feedback === "up" ? "👍" : r.feedback === "down" ? "👎" : ""}</td>
                      <td className="pr-2 text-right tabular-nums">{r.tools.length}</td>
                      <td className="pr-2 text-right tabular-nums">{sec(r.ms)}</td>
                      <td className="text-right tabular-nums">{fmtUSD(r.cost)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

function Tile({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <Card className="p-3">
      <div className="text-xs text-zinc-500">{label}</div>
      <div className="mt-0.5 text-2xl font-semibold tabular-nums">{value}</div>
      <div className="mt-0.5 text-[11px] text-zinc-500">{sub}</div>
    </Card>
  );
}

/** Horizontal bars: one hue per meaning, value label at the end, native tooltip on hover. */
function HBars({ rows, total, mono }: { rows: { key: string; label: string; value: number; bar: string }[]; total: number; mono?: boolean }) {
  if (!rows.length) return <div className="text-sm text-zinc-500">No data yet.</div>;
  return (
    <div className="space-y-1.5">
      {rows.map((r) => (
        <div key={r.key} className="grid grid-cols-[minmax(0,11rem)_1fr_2.5rem] items-center gap-2 text-xs" title={`${r.label}: ${r.value}${total ? ` (${pct(r.value / total)})` : ""}`}>
          <span className={`truncate ${mono ? "font-mono text-[11px]" : ""}`}>{r.label}</span>
          <div className="h-2.5 rounded-r bg-zinc-100 dark:bg-zinc-800">
            <div className={`h-full rounded-r ${r.bar}`} style={{ width: `${Math.max(2, (r.value / Math.max(total, 1)) * 100)}%` }} />
          </div>
          <span className="text-right tabular-nums text-zinc-600 dark:text-zinc-300">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

function AgreementMatrix({ matrix }: { matrix: Record<Verdict, { up: number; down: number }> }) {
  const max = Math.max(1, ...Object.values(matrix).flatMap((x) => [x.up, x.down]));
  const cell = (n: number, agrees: boolean) => (
    <td className="p-0.5">
      <div
        className={`rounded px-2 py-2 text-center tabular-nums ${agrees ? "text-teal-900 dark:text-teal-100" : "text-zinc-800 dark:text-zinc-100"}`}
        style={{ background: n ? (agrees ? `rgba(13,148,136,${0.12 + 0.5 * (n / max)})` : `rgba(220,38,38,${0.08 + 0.35 * (n / max)})`) : undefined }}
        title={`${n} answer${n === 1 ? "" : "s"} – ${agrees ? "judge and human agree" : "judge and human disagree"}`}
      >
        {n}
        <span className="ml-1 text-[10px] opacity-70">{agrees ? "agree" : "disagree"}</span>
      </div>
    </td>
  );
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="text-zinc-500">
          <th className="py-1 text-left font-medium">Judge verdict ↓ / your rating →</th>
          <th className="font-medium">👍</th>
          <th className="font-medium">👎</th>
        </tr>
      </thead>
      <tbody>
        {(["grounded", "partly", "unsupported"] as const).map((v) => (
          <tr key={v}>
            <td className={`pr-2 ${VERDICT[v].text}`}>
              {VERDICT[v].icon} {VERDICT[v].label}
            </td>
            {cell(matrix[v].up, v === "grounded")}
            {cell(matrix[v].down, v !== "grounded")}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DailyBars({ daily }: { daily: M["daily"] }) {
  if (!daily.length) return <div className="text-sm text-zinc-500">No data yet.</div>;
  const max = Math.max(...daily.map((d) => d.runs), 1);
  return (
    <div>
      <div className="flex h-32 items-end gap-1 border-b border-zinc-200 dark:border-zinc-700">
        {daily.map((d) => (
          <div key={d.date} className="group flex h-full min-w-0 flex-1 flex-col justify-end" title={`${d.date}: ${d.runs} answers · ${fmtUSD(d.cost)} · 👍 ${d.up} · 👎 ${d.down}`}>
            <div className="text-center text-[10px] tabular-nums text-zinc-500 opacity-0 group-hover:opacity-100">{d.runs}</div>
            <div className="mx-auto w-full max-w-8 rounded-t bg-teal-600 group-hover:bg-teal-700" style={{ height: `${(d.runs / max) * 85}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
        <span>{daily[0].date}</span>
        {daily.length > 1 && <span>{daily.at(-1)!.date}</span>}
      </div>
    </div>
  );
}
