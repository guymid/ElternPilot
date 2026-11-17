"use client";
import { useMemo, useState } from "react";
import { applicants, parentName } from "@/lib/form/engine";
import { MAX_LM, deadline, fmtDE, lifeMonths, planHours, planMonths, validatePlan, motherHasMaternityBenefit, type MonthKind } from "@/lib/form/planner";
import { estimatePlan, optimise } from "@/lib/form/estimate";
import type { ParentKey } from "@/lib/form/types";
import type { AppApi } from "./useAppState";
import { Button, Explainer, fmtEUR } from "./ui";

const KIND_STYLE: Record<string, string> = {
  "": "bg-zinc-50 text-zinc-400 dark:bg-zinc-800/60",
  BEG: "bg-teal-600 text-white",
  EGP: "bg-sky-500 text-white",
  PB: "bg-violet-600 text-white",
};
const NEXT: Record<string, MonthKind> = { "": "BEG", BEG: "EGP", EGP: "PB", PB: "" };

export function Planner({ api }: { api: AppApi }) {
  const a = api.state!.answers;
  const ps = applicants(a);
  const months = planMonths(a);
  const hours = planHours(a);
  const birth = String(a["child.birthDate"] ?? "");
  const lms = useMemo(() => (birth ? lifeMonths(birth) : []), [birth]);
  const issues = useMemo(() => validatePlan(a), [a]);
  const est = useMemo(() => estimatePlan(a), [a]);
  const dl = useMemo(() => deadline(a), [a]);
  const [opts, setOpts] = useState<ReturnType<typeof optimise> | null>(null);
  const [range, setRange] = useState<{ p: ParentKey; kind: MonthKind; from: number; to: number }>({ p: "A", kind: "BEG", from: 1, to: 12 });
  const mother = a["setup.birthParent"] as ParentKey | undefined;
  const maternity = motherHasMaternityBenefit(a);

  const setMonths = (p: ParentKey, arr: MonthKind[]) => api.setAnswers({ "plan.months": { ...months, [p]: arr } });
  const setHour = (p: ParentKey, lm: number, h: number) => {
    const arr = [...hours[p]];
    arr[lm] = h;
    api.setAnswers({ "plan.hours": { ...hours, [p]: arr } });
  };
  const cycle = (p: ParentKey, lm: number) => {
    const arr = [...months[p]];
    arr[lm] = NEXT[arr[lm] || ""];
    if (arr[lm] === "BEG" && lm > 14 + 4) arr[lm] = "EGP";
    setMonths(p, arr);
  };
  const applyRange = () => {
    const arr = [...months[range.p]];
    for (let lm = Math.max(1, range.from); lm <= Math.min(MAX_LM, range.to); lm++) arr[lm] = range.kind;
    setMonths(range.p, arr);
  };
  const lastUsed = Math.max(14, ...ps.map((p) => months[p].reduce((acc, v, i) => (v ? i : acc), 0)));
  const showTo = Math.min(MAX_LM, Math.max(lastUsed + 4, 18));
  const amountFor = (p: ParentKey, lm: number) => est.rows.find((r) => r.parent === p && r.lm === lm)?.amount;

  return (
    <div className="space-y-4">
      <Explainer title="How the planner works (and where the rules come from)">
        <p>
          Click a month to cycle: <b className="text-teal-700">BEG</b> Basiselterngeld → <b className="text-sky-600">EGP</b> ElterngeldPlus → <b className="text-violet-700">PB</b> Partnerschaftsbonus → empty. Enter weekly working hours if you work in that month.
        </p>
        <p>The checks below are a deterministic <b>rules engine</b> (TypeScript code implementing § 4 BEEG) – not the AI. The AI agent calls the same code via its <code>check_month_plan</code> tool, so it never has to “guess” legal rules. The estimate uses the same principle.</p>
      </Explainer>

      {dl && (
        <div className={`rounded-lg px-3 py-2 text-sm ${dl.lostPlannedMonths.length ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`}>
          ⏰ {dl.beforeBirth ? "The child is not born yet – you can prepare everything now and submit right after the birth." : `Today is in LM ${dl.todayLM}. An application arriving today is paid from LM ${dl.firstPayableLM}.`} {dl.deadlineForLM1 && !dl.beforeBirth ? `To keep LM 1, the application must arrive by ${fmtDE(dl.deadlineForLM1)}.` : ""}
          {dl.lostPlannedMonths.length ? ` Planned months ${dl.lostPlannedMonths.join(", ")} would be LOST – submit immediately!` : ""}
        </div>
      )}

      <div className="flex flex-wrap items-end gap-2 rounded-lg border border-dashed border-zinc-300 p-2 text-sm dark:border-zinc-700">
        <span className="font-medium">Quick fill:</span>
        <select className="rounded border px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900" value={range.p} onChange={(e) => setRange({ ...range, p: e.target.value as ParentKey })}>
          {ps.map((p) => (
            <option key={p} value={p}>
              {parentName(a, p)}
            </option>
          ))}
        </select>
        <select className="rounded border px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900" value={range.kind} onChange={(e) => setRange({ ...range, kind: e.target.value as MonthKind })}>
          <option value="BEG">Basiselterngeld</option>
          <option value="EGP">ElterngeldPlus</option>
          <option value="PB">Partnership bonus</option>
          <option value="">(clear)</option>
        </select>
        LM <input type="number" min={1} max={32} className="w-14 rounded border px-1 py-1 dark:border-zinc-700 dark:bg-zinc-900" value={range.from} onChange={(e) => setRange({ ...range, from: +e.target.value })} />
        to <input type="number" min={1} max={32} className="w-14 rounded border px-1 py-1 dark:border-zinc-700 dark:bg-zinc-900" value={range.to} onChange={(e) => setRange({ ...range, to: +e.target.value })} />
        <Button onClick={applyRange}>Apply</Button>
        <Button variant="ghost" onClick={() => api.setAnswers({ "plan.months": {}, "plan.hours": {} })}>
          Clear plan
        </Button>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_300px]">
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-800/60">
              <tr>
                <th className="px-2 py-1.5 text-left">LM</th>
                <th className="px-2 py-1.5 text-left">Dates</th>
                {ps.map((p) => (
                  <th key={p} className="px-2 py-1.5 text-left" colSpan={2}>
                    {parentName(a, p)} <span className="font-normal">(kind · h/week)</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: showTo }, (_, i) => i + 1).map((lm) => (
                <tr key={lm} className={`border-t border-zinc-100 dark:border-zinc-800 ${lm === 15 ? "border-t-2 border-t-zinc-300" : ""}`}>
                  <td className="px-2 py-1 font-mono text-xs">{lm}</td>
                  <td className="whitespace-nowrap px-2 py-1 text-xs text-zinc-500">
                    {lms[lm - 1] ? `${fmtDE(lms[lm - 1].start).slice(0, 6)}–${fmtDE(lms[lm - 1].end)}` : "–"}
                    {maternity && mother && lm <= 2 ? <span className="ml-1 rounded bg-pink-100 px-1 text-[10px] text-pink-800 dark:bg-pink-950 dark:text-pink-200">maternity</span> : null}
                  </td>
                  {ps.map((p) => {
                    const k = months[p][lm];
                    const amt = amountFor(p, lm);
                    return [
                      <td key={`${p}k`} className="px-1 py-0.5">
                        <button onClick={() => cycle(p, lm)} className={`w-16 rounded px-1 py-1 text-xs font-semibold ${KIND_STYLE[k]}`} title={amt !== undefined ? `≈ ${fmtEUR(amt)}` : "click to set"}>
                          {k || "–"}
                        </button>
                        {amt !== undefined ? <span className="ml-1 text-[10px] text-zinc-500">{fmtEUR(amt)}</span> : null}
                      </td>,
                      <td key={`${p}h`} className="px-1 py-0.5">
                        {k ? <input aria-label={`hours ${p} LM ${lm}`} type="number" min={0} max={40} value={hours[p][lm] || ""} placeholder="0" onChange={(e) => setHour(p, lm, Number(e.target.value))} className="w-12 rounded border border-zinc-200 px-1 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-900" /> : null}
                      </td>,
                    ];
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3">
          <div className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <div className="mb-1 font-medium">Rule check</div>
            {issues.length === 0 ? <div className="text-teal-700 dark:text-teal-400">✓ No rule violations found.</div> : null}
            <ul className="space-y-1.5">
              {issues.map((i, n) => (
                <li key={n} className={`rounded px-2 py-1 text-xs ${i.level === "error" ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200" : i.level === "warning" ? "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200" : "bg-sky-50 text-sky-900 dark:bg-sky-950 dark:text-sky-200"}`}>
                  {i.message} <span className="opacity-60">({i.rule})</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <div className="mb-1 font-medium">Estimate</div>
            {ps.map((p) => (
              <div key={p} className="flex justify-between">
                <span>
                  {parentName(a, p)} <span className="text-xs text-zinc-500">({est.perParent[p]?.months ?? 0} months)</span>
                </span>
                <span className="font-mono">{fmtEUR(est.perParent[p]?.total ?? 0)}</span>
              </div>
            ))}
            <div className="mt-1 flex justify-between border-t pt-1 font-semibold dark:border-zinc-700">
              <span>Total</span>
              <span className="font-mono">{fmtEUR(est.total)}</span>
            </div>
            <div className="mt-1 text-[11px] text-zinc-500">
              Based on the net income entered in step 11 (and 13 for part-time). {est.siblingBonus ? "Includes sibling bonus. " : ""}Maternity-benefit months count as 0 €. Not an official decision.
            </div>
          </div>
          {ps.map((p) => (
            <label key={p} className="flex items-start gap-2 text-xs">
              <input type="checkbox" checked={a[`${p}.incomeReduced`] === "yes"} onChange={(e) => api.setAnswers({ [`${p}.incomeReduced`]: e.target.checked ? "yes" : "no" })} />
              <span>{parentName(a, p)}: earned income is reduced after the birth in at least 2 claimed months (needed for the 2 partner months → 14 in total)</span>
            </label>
          ))}
          {ps.length === 1 && (
            <label className="flex items-start gap-2 text-xs">
              <input type="checkbox" checked={a["A.singleParentRelief"] === "yes"} onChange={(e) => api.setAnswers({ "A.singleParentRelief": e.target.checked ? "yes" : "no" })} />
              <span>Single parent with tax relief (§ 24b EStG) – may claim all 14 months alone</span>
            </label>
          )}
          <div className="rounded-lg border border-violet-200 p-3 text-sm dark:border-violet-900">
            <div className="flex items-center justify-between">
              <span className="font-medium">Plan optimiser</span>
              <Button onClick={() => setOpts(optimise(a))}>Compare options</Button>
            </div>
            {opts && (
              <ul className="mt-2 space-y-2">
                {opts.map((o) => (
                  <li key={o.name} className={`rounded border p-2 text-xs ${o.valid ? "border-zinc-200 dark:border-zinc-700" : "border-red-200 opacity-70 dark:border-red-900"}`}>
                    <div className="flex justify-between font-medium">
                      <span>{o.name}</span>
                      <span className="font-mono">{fmtEUR(o.total)}</span>
                    </div>
                    <div className="text-zinc-500">
                      {o.description} Covers until LM {o.coveredUntilLM}.{o.needsWork ? " Requires both to work 24–32 h/week in bonus months." : ""}
                    </div>
                    {!o.valid && <div className="text-red-600">{o.issues[0]}</div>}
                    <button className="mt-1 font-medium text-teal-700 dark:text-teal-400" onClick={() => api.setAnswers({ "plan.months": o.months, "plan.hours": o.hours })}>
                      Use this plan
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
