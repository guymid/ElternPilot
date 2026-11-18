"use client";
import { useMemo, useState } from "react";
import { applicants, parentName } from "@/lib/form/engine";
import { MAX_LM, PB_MAX_HOURS, PB_MIN_HOURS, deadline, fmtDE, lifeMonths, declaredWork, planBudget, planHoursDetail, planHoursRaw, planMonths, ranges, validatePlan, motherHasMaternityBenefit, type MonthKind } from "@/lib/form/planner";
import { FULL_TIME_HOURS, basisAmount, bestPlans, estimatePlan, netAfterForHours, optimise, plusAmount, type BestPlan, type IncomeBasis } from "@/lib/form/estimate";
import type { ParentKey } from "@/lib/form/types";
import type { AppApi } from "./useAppState";
import { Button, Explainer, Icon, fmtEUR } from "./ui";

const KIND_STYLE: Record<string, string> = {
  "": "bg-zinc-50 text-zinc-400 dark:bg-zinc-800/60",
  BEG: "bg-teal-600 text-white",
  EGP: "bg-sky-500 text-white",
  PB: "bg-violet-600 text-white",
};
const NEXT: Record<string, MonthKind> = { "": "BEG", BEG: "EGP", EGP: "PB", PB: "" };

const PB_HOUR_OPTIONS = Array.from({ length: PB_MAX_HOURS - PB_MIN_HOURS + 1 }, (_, i) => PB_MIN_HOURS + i);

const KIND_GUIDE: { kind: "BEG" | "EGP" | "PB"; name: string; tagline: string; border: string; rows: [string, string][] }[] = [
  {
    kind: "BEG",
    name: "Basiselterngeld",
    tagline: "The full amount – for months when you stay at home.",
    border: "border-t-teal-600",
    rows: [
      ["Amount", "65–67 % of your net income before the birth, between 300 € and 1,800 € per month. A sibling or multiple-birth bonus is added on top."],
      ["How long", "Up to 12 months for one parent, 14 months together if both parents take at least 2."],
      ["When", "Only in the first 14 months of the child's life."],
      ["Work", "Allowed up to 32 h/week, but what you earn reduces the amount."],
      ["Best if", "You do not work in that month."],
    ],
  },
  {
    kind: "EGP",
    name: "ElterngeldPlus",
    tagline: "Half the amount, for twice as long – made for part-time work.",
    border: "border-t-sky-500",
    rows: [
      ["Amount", "At most half of your Basiselterngeld, between 150 € and 900 € per month. A sibling or multiple-birth bonus is added on top."],
      ["How long", "1 month of Basiselterngeld can be swapped for 2 months of ElterngeldPlus."],
      ["When", "Also after month 14 – from month 15 on without gaps."],
      ["Work", "Allowed up to 32 h/week. Part-time income often does not reduce it at all."],
      ["Best if", "You work part-time, or want the payments to last longer."],
    ],
  },
  {
    kind: "PB",
    name: "Partnerschaftsbonus",
    tagline: "Extra months when both parents work part-time at the same time.",
    border: "border-t-violet-600",
    rows: [
      ["Amount", "The same as ElterngeldPlus, including any bonus."],
      ["How long", "2 to 4 months in a row, on top of your normal months."],
      ["When", "Any time. Both parents take it in the same months (single parents alone)."],
      ["Work", `Required: ${PB_MIN_HOURS}–${PB_MAX_HOURS} h/week in every bonus month, for both parents.`],
      ["Best if", "You both want to share work and childcare."],
    ],
  },
];

/** The three kinds of Elterngeld side by side, in the colours used in the month grid. */
interface GuideAmount {
  name: string;
  /** Capped amount without bonuses, and the bonuses added on top (per month, without work). */
  BEG: { base: number; bonus: number };
  EGP: { base: number; bonus: number };
}

function KindGuide({ amounts, bonusLabel }: { amounts: GuideAmount[]; bonusLabel: string }) {
  return (
    <section aria-label="The three kinds of Elterngeld">
      <h3 className="mb-2 text-sm font-semibold">The three kinds of Elterngeld</h3>
      <div className="grid gap-3 md:grid-cols-3">
        {KIND_GUIDE.map((g) => (
          <div key={g.kind} className={`rounded-lg border border-t-4 border-zinc-200 p-3 text-sm dark:border-zinc-800 ${g.border}`}>
            <div className="flex items-center gap-2">
              <span className={`rounded px-1.5 py-0.5 text-xs font-semibold ${KIND_STYLE[g.kind]}`}>{g.kind}</span>
              <span className="font-semibold">{g.name}</span>
            </div>
            <p className="mt-1 text-zinc-700 dark:text-zinc-300">{g.tagline}</p>
            <dl className="mt-2 space-y-1 text-xs">
              {g.rows.map(([label, text]) => (
                <div key={label} className="grid grid-cols-[64px_1fr] gap-2">
                  <dt className="font-medium text-zinc-500">{label}</dt>
                  <dd className="text-zinc-700 dark:text-zinc-300">{text}</dd>
                </div>
              ))}
            </dl>
            {g.kind !== "PB" && amounts.length ? (
              <div className="mt-2 rounded bg-zinc-50 px-2 py-1 text-xs dark:bg-zinc-800/60">
                <div className="text-zinc-500">For you, per month without work:</div>
                {amounts.map((x) => {
                  const v = x[g.kind as "BEG" | "EGP"];
                  return (
                    <div key={x.name}>
                      {x.name}: <b className="font-mono">{fmtEUR2(v.base + v.bonus)}</b>
                      {v.bonus > 0 ? (
                        <span className="text-zinc-500">
                          {" "}
                          = {fmtEUR2(v.base)} + {fmtEUR2(v.bonus)} {bonusLabel}
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

/** Euro amount that keeps cents when there are any (929.50 € instead of a rounded 930 €). */
const fmtEUR2 = (x: number) => (Number.isInteger(x) ? fmtEUR(x) : x.toLocaleString("en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }));

const num = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(1));

/** "BEG 1–7, PB 14–17" */
function describeMonths(months: MonthKind[]): string {
  const parts = (["BEG", "EGP", "PB"] as MonthKind[]).flatMap((k) => ranges(months, k).map(([s, e]) => ({ s, text: `${k} ${s === e ? s : `${s}–${e}`}` })));
  return parts.length ? parts.sort((x, y) => x.s - y.s).map((x) => x.text).join(", ") : "no months";
}

/** The month budget: how many Basis-equivalent months are used, how many are allowed, and whether the plan is compliant. */
function BudgetPanel({ budget, names, errors, planned }: { budget: ReturnType<typeof planBudget>; names: Record<ParentKey, string>; errors: number; planned: boolean }) {
  const pct = Math.min(100, (budget.used / Math.max(budget.limit, 1)) * 100);
  const status = !planned
    ? { text: "No months planned yet", cls: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300" }
    : errors === 0
      ? { text: "✓ Compliant with the Elterngeld rules (BEEG)", cls: "bg-teal-100 text-teal-900 dark:bg-teal-950 dark:text-teal-200" }
      : { text: `✗ Not compliant – ${errors} rule violation${errors > 1 ? "s" : ""} (see Rule check)`, cls: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200" };
  return (
    <section aria-label="Month budget" className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">Month budget</h3>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.cls}`}>{status.text}</span>
      </div>
      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
        {budget.both
          ? `Together you can take ${budget.fullLimit} Basis-equivalent months: ${budget.fullLimit - 2} plus 2 partner months when both parents take part.`
          : `You can take ${budget.fullLimit} Basis-equivalent months.`}{" "}
        <b>2 ElterngeldPlus months (EGP) count as 1 Basiselterngeld month (BEG).</b> One parent can take at most {budget.maxPerParent}. Partnership-bonus months come on top and are not counted.
        {budget.extra ? ` Includes ${budget.extra} extra month${budget.extra > 1 ? "s" : ""} for the premature birth.` : ""}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className={`text-2xl font-bold tabular-nums ${budget.over ? "text-red-700 dark:text-red-400" : ""}`}>
          {num(budget.used)} <span className="text-base font-medium text-zinc-500">of {budget.limit}</span>
        </span>
        <span className="text-xs text-zinc-500">Basis-equivalent months used</span>
        <span className={`ml-auto text-xs font-medium ${budget.over ? "text-red-700 dark:text-red-400" : "text-zinc-600 dark:text-zinc-300"}`}>
          {budget.over ? `${num(budget.used - budget.limit)} too many` : budget.remaining > 0 ? `${num(budget.remaining)} left = ${num(budget.remaining)} BEG or ${num(budget.remaining * 2)} EGP months` : "fully used"}
        </span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div className={`h-full transition-all ${budget.over ? "bg-red-600" : "bg-teal-600"}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
        {budget.parents.map((p) => {
          const x = budget.perParent[p];
          return (
            <div key={p} className="rounded bg-zinc-50 px-2 py-1 dark:bg-zinc-800/50">
              <b>{names[p]}:</b> {num(x.used)} = {x.beg} BEG{x.egp ? ` + ${x.egp} EGP ÷ 2` : ""}
              {x.pb ? <span className="text-zinc-500"> · plus {x.pb} bonus months (extra)</span> : null}
            </div>
          );
        })}
      </div>
      {budget.partnerMonthsHint ? <div className="mt-2 text-xs text-amber-700 dark:text-amber-400">{budget.partnerMonthsHint}</div> : null}
    </section>
  );
}

/** Shows which salary answers from earlier sections the estimate uses, with links to change them. */
function IncomeUsed({ name, b, onEdit, stepKeys }: { name: string; b: IncomeBasis; onEdit?: (stepKey: string) => void; stepKeys: { income: string; workAfter: string } }) {
  const edit = (key: string, label: string) =>
    onEdit ? (
      <button className="ml-1 font-medium text-teal-700 hover:underline dark:text-teal-400" onClick={() => onEdit(key)}>
        {label}
      </button>
    ) : null;
  const partTime = b.works && b.workHours > 0 ? netAfterForHours(b, b.workHours) : 0;
  return (
    <div className="rounded-md bg-zinc-50 p-2 text-xs dark:bg-zinc-800/50">
      <div className="font-medium">{name}</div>
      <div className="mt-0.5">
        Net income before the birth:{" "}
        {!b.answered ? (
          <span className="text-amber-700 dark:text-amber-400">not answered yet – the estimate uses the minimum amount</span>
        ) : b.noIncome ? (
          <span>none – minimum amount (300 € / 150 €)</span>
        ) : b.netBefore > 0 ? (
          <b className="font-mono">{fmtEUR(b.netBefore)}</b>
        ) : (
          <span className="text-amber-700 dark:text-amber-400">no amount entered – the estimate uses the minimum amount</span>
        )}
        {edit(stepKeys.income, "section 11 →")}
      </div>
      <div className="mt-0.5">
        Work during Elterngeld:{" "}
        {b.works && b.workHours > 0 ? (
          <span>
            <b>{b.workHours} h/week</b>
            {b.workSinceLM > 1 ? ` from LM ${b.workSinceLM}` : ""}, <b className="font-mono">{fmtEUR(partTime)}</b> net
            {b.netAfter > 0 ? "" : ` (estimated from ${FULL_TIME_HOURS} h/week before the birth – enter the expected net income for a better estimate)`}
          </span>
        ) : b.works ? (
          <span className="text-amber-700 dark:text-amber-400">yes, but no weekly hours entered</span>
        ) : (
          <span>none</span>
        )}
        {edit(stepKeys.workAfter, "section 13/14 →")}
      </div>
    </div>
  );
}

export function Planner({ api, onEdit }: { api: AppApi; onEdit?: (stepKey: string) => void }) {
  const a = api.state!.answers;
  const ps = applicants(a);
  const months = planMonths(a);
  const { hours, derived } = useMemo(() => planHoursDetail(a), [a]);
  const birth = String(a["child.birthDate"] ?? "");
  const lms = useMemo(() => (birth ? lifeMonths(birth) : []), [birth]);
  const issues = useMemo(() => validatePlan(a), [a]);
  const est = useMemo(() => estimatePlan(a), [a]);
  const dl = useMemo(() => deadline(a), [a]);
  const [opts, setOpts] = useState<ReturnType<typeof optimise> | null>(null);
  const budget = useMemo(() => planBudget(a), [a]);
  const [best, setBest] = useState<BestPlan[] | null>(null);
  const [bestBusy, setBestBusy] = useState(false);
  const [withBonus, setWithBonus] = useState(false);
  // Recovery of the birth parent: complete rest first, part-time work afterwards
  const birthParent = a["setup.birthParent"];
  const motherApplies = (birthParent === "A" || birthParent === "B") && ps.includes(birthParent);
  const [useRest, setUseRest] = useState(true);
  const [restMonths, setRestMonths] = useState(6);
  const [hoursAfterRest, setHoursAfterRest] = useState(() => (motherApplies ? declaredWork(a, birthParent as ParentKey).hours : 0) || 20);
  const findBest = (includeBonus: boolean) => {
    setBestBusy(true);
    // let the button show "Searching…" before the (synchronous, ~0.5 s) search starts
    setTimeout(() => {
      setBest(bestPlans(a, { includeBonus, motherRest: motherApplies && useRest ? { months: restMonths, hoursAfter: hoursAfterRest } : undefined }));
      setBestBusy(false);
    }, 20);
  };
  const [range, setRange] = useState<{ p: ParentKey; kind: MonthKind; from: number; to: number }>({ p: "A", kind: "BEG", from: 1, to: 12 });
  const mother = a["setup.birthParent"] as ParentKey | undefined;
  const maternity = motherHasMaternityBenefit(a);
  // Capped amount and the bonuses on top, per parent (shown in the guide cards)
  const hasBonus = est.siblingBonus || est.extraMultiples > 0;
  const bonusLabel = [est.siblingBonus ? "sibling bonus" : "", est.extraMultiples ? "multiple-birth bonus" : ""].filter(Boolean).join(" and ");
  const guideAmounts: GuideAmount[] = ps
    .filter((p) => est.basis[p]?.answered)
    .map((p) => {
      const netBefore = est.basis[p]!.netBefore;
      const withBonus = { netBefore, siblingBonus: est.siblingBonus, extraMultiples: est.extraMultiples };
      const beg = basisAmount({ netBefore });
      const egp = plusAmount({ netBefore });
      return { name: parentName(a, p), BEG: { base: beg, bonus: basisAmount(withBonus) - beg }, EGP: { base: egp, bonus: plusAmount(withBonus) - egp } };
    });

  // Only what the user types is stored; an empty field falls back to the hours from sections 13–16.
  const setHour = (p: ParentKey, lm: number, h: number | null) => {
    const raw = planHoursRaw(a);
    const arr = [...raw[p]];
    arr[lm] = h;
    api.setAnswers({ "plan.hours": { ...raw, [p]: arr } });
  };
  const cycle = (p: ParentKey, lm: number) => {
    const arr = [...months[p]];
    arr[lm] = NEXT[arr[lm] || ""];
    if (arr[lm] === "BEG" && lm > 14 + 4) arr[lm] = "EGP";
    // Hours typed for the old kind do not carry over: bonus months need their own 24–32 h,
    // other months fall back to the hours from section 13/14.
    const raw = planHoursRaw(a);
    const h = [...raw[p]];
    h[lm] = null;
    api.setAnswers({ "plan.months": { ...months, [p]: arr }, "plan.hours": { ...raw, [p]: h } });
  };
  const applyRange = () => {
    const arr = [...months[range.p]];
    for (let lm = Math.max(1, range.from); lm <= Math.min(MAX_LM, range.to); lm++) arr[lm] = range.kind;
    // like clicking a cell: hours typed for the old kind do not carry over
    const raw = planHoursRaw(a);
    const h = [...raw[range.p]];
    for (let lm = Math.max(1, range.from); lm <= Math.min(MAX_LM, range.to); lm++) h[lm] = null;
    api.setAnswers({ "plan.months": { ...months, [range.p]: arr }, "plan.hours": { ...raw, [range.p]: h } });
  };
  const lastUsed = Math.max(14, ...ps.map((p) => months[p].reduce((acc, v, i) => (v ? i : acc), 0)));
  const showTo = Math.min(MAX_LM, Math.max(lastUsed + 4, 18));
  const amountFor = (p: ParentKey, lm: number) => est.rows.find((r) => r.parent === p && r.lm === lm)?.amount;

  return (
    <div className="space-y-4">
      <Explainer title="How the planner works (and where the rules come from)">
        <p>
          Click a month to cycle: <b className="text-teal-700">BEG</b> Basiselterngeld → <b className="text-sky-600">EGP</b> ElterngeldPlus → <b className="text-violet-700">PB</b> Partnerschaftsbonus → empty. Weekly working hours are pre-filled from sections 13–16 (shown in italics); type a number to change a month, 0 for a month without work. In partnership-bonus months you can only choose 24–32 hours.
        </p>
        <p>The checks below are a deterministic <b>rules engine</b> (TypeScript code implementing § 4 BEEG) – not the AI. The AI agent calls the same code via its <code>check_month_plan</code> tool, so it never has to “guess” legal rules. The estimate uses the same principle.</p>
      </Explainer>

      <KindGuide amounts={guideAmounts} bonusLabel={bonusLabel} />

      {hasBonus ? (
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
          <Icon name="plus" className="mr-1 inline h-4 w-4 align-[-3px]" />Your amounts include the {bonusLabel}
          {est.siblingBonus ? " (Geschwisterbonus: +10 %, at least 75 € on Basiselterngeld and 37.50 € on ElterngeldPlus)" : ""}
          {est.extraMultiples ? ` (multiple birth: +300 € on Basiselterngeld and +150 € on ElterngeldPlus per additional child)` : ""}. It is added on top of the capped amount, so the months below can show more than 1,800 € (BEG) or 900 € (EGP).
        </div>
      ) : null}

      <BudgetPanel budget={budget} names={{ A: parentName(a, "A"), B: parentName(a, "B") }} errors={issues.filter((i) => i.level === "error").length} planned={ps.some((p) => months[p].some(Boolean))} />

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
                    {maternity && mother && lm <= 2 ? <span className="ml-1 rounded bg-pink-100 px-1 text-[11px] text-pink-800 dark:bg-pink-950 dark:text-pink-200">maternity</span> : null}
                  </td>
                  {ps.map((p) => {
                    const k = months[p][lm];
                    const amt = amountFor(p, lm);
                    return [
                      <td key={`${p}k`} className="px-1 py-0.5">
                        <button onClick={() => cycle(p, lm)} className={`w-16 rounded px-1 py-1 text-xs font-semibold ${KIND_STYLE[k]}`} title={amt !== undefined ? `≈ ${fmtEUR(amt)}${hasBonus && amt > 0 ? ` (incl. ${bonusLabel})` : ""}` : "click to set"}>
                          {k || "–"}
                        </button>
                        {amt !== undefined ? <span className="ml-1 text-[11px] text-zinc-500">{fmtEUR(amt)}</span> : null}
                      </td>,
                      <td key={`${p}h`} className="px-1 py-0.5">
                        {k === "PB" ? (
                          // Bonus months: only 24–32 h/week can be chosen
                          <select
                            aria-label={`hours ${p} LM ${lm}`}
                            value={hours[p][lm] >= PB_MIN_HOURS && hours[p][lm] <= PB_MAX_HOURS ? hours[p][lm] : ""}
                            title={derived[p][lm] ? "From your answer in section 15/16. Choose another value to change this month." : `The partnership bonus requires ${PB_MIN_HOURS}–${PB_MAX_HOURS} h/week`}
                            onChange={(e) => setHour(p, lm, e.target.value === "" ? null : Number(e.target.value))}
                            className={`w-14 rounded border px-0.5 py-0.5 text-xs dark:bg-zinc-900 ${hours[p][lm] >= PB_MIN_HOURS && hours[p][lm] <= PB_MAX_HOURS ? "border-zinc-200 dark:border-zinc-700" : "border-red-400 text-red-700"} ${derived[p][lm] ? "italic text-zinc-500" : ""}`}
                          >
                            <option value="">h?</option>
                            {PB_HOUR_OPTIONS.map((h) => (
                              <option key={h} value={h}>
                                {h}
                              </option>
                            ))}
                          </select>
                        ) : k ? (
                          <input
                            aria-label={`hours ${p} LM ${lm}`}
                            type="number"
                            min={0}
                            max={40}
                            value={derived[p][lm] || hours[p][lm] ? hours[p][lm] : ""}
                            placeholder="0"
                            title={derived[p][lm] ? "From your answers in sections 13–16. Type to change this month." : undefined}
                            onChange={(e) => setHour(p, lm, e.target.value === "" ? null : Number(e.target.value))}
                            className={`w-12 rounded border border-zinc-200 px-1 py-0.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 ${derived[p][lm] ? "italic text-zinc-500" : ""}`}
                          />
                        ) : null}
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
            <div className="mt-1 text-xs text-zinc-500">
              {hasBonus ? `Includes the ${bonusLabel}, which is added on top of the 1,800 € / 900 € caps. ` : ""}Maternity-benefit months count as 0 €. Not an official decision.
            </div>
          </div>
          <div className="space-y-2 rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <div className="font-medium">Salary data used (from your earlier answers)</div>
            {ps.map((p) => (est.basis[p] ? <IncomeUsed key={p} name={parentName(a, p)} b={est.basis[p]!} onEdit={onEdit} stepKeys={{ income: `income@${p}`, workAfter: `workAfter@${p}` }} /> : null))}
            <div className="text-xs text-zinc-500">In months with work, the part-time income is scaled to the weekly hours of that month.</div>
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
          <div className="rounded-lg border-2 border-teal-300 p-3 text-sm dark:border-teal-800">
            <div className="font-medium">Best plan for you</div>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Searches all valid plans for the highest total Elterngeld{ps.length > 1 ? " and for the most even split of the months between you that pays the same – so sharing childcare costs you nothing" : ""}. Uses your salary data from above.
            </p>
            {motherApplies ? (
              <div className="mt-2 rounded bg-zinc-50 p-2 text-xs dark:bg-zinc-800/50">
                <label className="flex items-start gap-2 font-medium">
                  <input type="checkbox" checked={useRest} onChange={(e) => { setUseRest(e.target.checked); setBest(null); }} />
                  <span>Plan around the recovery of {parentName(a, mother as ParentKey)}</span>
                </label>
                {useRest ? (
                  <div className="mt-1 space-y-1 pl-5">
                    <div>
                      Complete rest for the first{" "}
                      <input aria-label="rest months" type="number" min={2} max={12} value={restMonths} onChange={(e) => { setRestMonths(Math.max(0, Math.min(12, Number(e.target.value) || 0))); setBest(null); }} className="w-12 rounded border border-zinc-200 px-1 py-0.5 dark:border-zinc-700 dark:bg-zinc-900" />{" "}
                      months – at home on Basiselterngeld (the full amount), no work.
                    </div>
                    <div>
                      Then part-time work of{" "}
                      <input aria-label="hours after rest" type="number" min={0} max={32} value={hoursAfterRest} onChange={(e) => { setHoursAfterRest(Math.max(0, Math.min(32, Number(e.target.value) || 0))); setBest(null); }} className="w-12 rounded border border-zinc-200 px-1 py-0.5 dark:border-zinc-700 dark:bg-zinc-900" />{" "}
                      h/week from month {restMonths + 1} on (0 = no work).
                    </div>
                    {hoursAfterRest > 0 && est.basis[birthParent as ParentKey] ? (
                      <div className="text-zinc-500">
                        ≈ {fmtEUR(netAfterForHours(est.basis[birthParent as ParentKey]!, hoursAfterRest))} net salary per month from this work, in every plan. In those months ElterngeldPlus usually pays more than Basiselterngeld.
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
            <label className="mt-2 flex items-start gap-2 text-xs">
              <input
                type="checkbox"
                checked={withBonus}
                onChange={(e) => {
                  setWithBonus(e.target.checked);
                  if (best) findBest(e.target.checked);
                }}
              />
              <span>
                Include the partnership bonus ({ps.length > 1 ? "both of you work" : "you work"} {PB_MIN_HOURS}–{PB_MAX_HOURS} h/week for up to 4 extra months)
              </span>
            </label>
            <Button variant="primary" className="mt-2" disabled={bestBusy} onClick={() => findBest(withBonus)}>
              {bestBusy ? "Searching…" : best ? "Search again" : "Find the best plan"}
            </Button>
            {best && best.length === 0 ? <div className="mt-2 text-xs text-red-600">No valid plan found for your answers.</div> : null}
            {best && best.length > 0 && (
              <ul className="mt-2 space-y-2">
                {best.map((b) => (
                  <li key={b.id} className="rounded border border-zinc-200 p-2 text-xs dark:border-zinc-700">
                    <div className="flex justify-between gap-2 font-medium">
                      <span>{b.title}</span>
                      <span className="font-mono">{fmtEUR(b.total)}</span>
                    </div>
                    <div className={b.lossVsMax > 0 ? "font-medium text-amber-700 dark:text-amber-400" : "font-medium text-teal-700 dark:text-teal-400"}>
                      {b.lossVsMax > 0 ? `${fmtEUR(b.lossVsMax)} less than the maximum` : "Nothing lost – this is the maximum"}
                      {est.total > 0 && Math.abs(b.total - est.total) >= 1 ? ` · ${b.total > est.total ? "+" : "−"}${fmtEUR(Math.abs(b.total - est.total))} vs. your current plan` : ""}
                    </div>
                    <div className="text-zinc-500">{b.description}</div>
                    <ul className="mt-1">
                      {ps.map((p) => (
                        <li key={p}>
                          <b>{parentName(a, p)}</b> ({b.split[p]} months): {describeMonths(b.months[p])}
                        </li>
                      ))}
                    </ul>
                    <div className="text-zinc-500">
                      Paid until LM {b.coveredUntilLM}.{b.needsWork ? ` Requires ${PB_MIN_HOURS}–${PB_MAX_HOURS} h/week of work in the bonus months.` : ""}
                    </div>
                    <button
                      className="mt-1 font-medium text-teal-700 dark:text-teal-400"
                      onClick={() => api.setAnswers({ "plan.months": b.months, "plan.hours": b.hours, "A.incomeReduced": b.incomeReduced.A, ...(ps.length > 1 ? { "B.incomeReduced": b.incomeReduced.B } : {}) })}
                    >
                      Use this plan
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-lg border border-violet-200 p-3 text-sm dark:border-violet-900">
            <div className="flex items-center justify-between">
              <span className="font-medium">Compare standard plans</span>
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
