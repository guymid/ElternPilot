// Deterministic Elterngeld estimate (§§ 2, 2a, 4a BEEG). It is an ESTIMATE – the office calculates
// "Elterngeld-Netto" from payslips with flat-rate deductions. Users enter their net income as an
// approximation.
import type { Answers, ParentKey } from "./types";
import { MAX_LM, planMonths, planHours, validatePlan, type MonthKind } from "./planner";

export const CAP_NET = 2770; // income above this is not counted (max 1,800 €)

export function replacementRate(net: number): number {
  if (net < 1000) return Math.min(1, 0.67 + Math.floor((1000 - net) / 2) * 0.001);
  if (net > 1200) return Math.max(0.65, 0.67 - Math.floor((net - 1200) / 2) * 0.001);
  return 0.67;
}

export interface EstimateInput {
  netBefore: number; // 0 → minimum amount
  netAfter?: number; // part-time income in the month
  siblingBonus?: boolean;
  extraMultiples?: number; // number of additional children from a multiple birth
}

export function basisAmount({ netBefore, netAfter = 0, siblingBonus, extraMultiples = 0 }: EstimateInput): number {
  const before = Math.min(Math.max(netBefore, 0), CAP_NET);
  let amount: number;
  if (before <= 0) amount = 300;
  else {
    const diff = Math.max(0, before - Math.min(netAfter, CAP_NET));
    const rate = replacementRate(netAfter > 0 ? diff : before);
    amount = Math.min(1800, Math.max(300, rate * diff));
  }
  if (siblingBonus) amount += Math.max(75, amount * 0.1);
  amount += 300 * extraMultiples;
  return round2(amount);
}

export function plusAmount(inp: EstimateInput): number {
  const noIncome = basisAmount({ ...inp, netAfter: 0, siblingBonus: false, extraMultiples: 0 });
  const before = Math.min(Math.max(inp.netBefore, 0), CAP_NET);
  let amount: number;
  if (before <= 0) amount = 150;
  else if (!inp.netAfter) amount = noIncome / 2;
  else {
    const diff = Math.max(0, before - Math.min(inp.netAfter, CAP_NET));
    amount = Math.min(noIncome / 2, replacementRate(diff) * diff);
    amount = Math.max(150, amount);
  }
  if (inp.siblingBonus) amount += Math.max(37.5, amount * 0.1);
  amount += 150 * (inp.extraMultiples ?? 0);
  return round2(amount);
}

const round2 = (x: number) => Math.round(x * 100) / 100;

export function hasSiblingBonus(a: Answers): boolean {
  // Simplified § 2a: a sibling under 3, two under 6, or a disabled sibling under 14.
  const birth = String(a["child.birthDate"] ?? "");
  const sibs = (Array.isArray(a["household.siblings"]) ? a["household.siblings"] : []) as { birthDate?: string; disabilityDegree?: number | string }[];
  if (!birth || !sibs.length) return false;
  const ageYears = (d?: string) => (d ? (Date.parse(birth) - Date.parse(d)) / (365.25 * 86400000) : 99);
  const under3 = sibs.filter((s) => ageYears(s.birthDate) < 3).length;
  const under6 = sibs.filter((s) => ageYears(s.birthDate) < 6).length;
  const disabled = sibs.filter((s) => Number(s.disabilityDegree) >= 20 && ageYears(s.birthDate) < 14).length;
  return under3 >= 1 || under6 >= 2 || disabled >= 1;
}

export interface MonthEstimate {
  lm: number;
  parent: ParentKey;
  kind: MonthKind;
  amount: number;
}

export function estimatePlan(a: Answers) {
  const months = planMonths(a);
  const hours = planHours(a);
  const parents: ParentKey[] = a["setup.applicants"] === "both" ? ["A", "B"] : ["A"];
  const sibling = hasSiblingBonus(a);
  const extraMultiples = a["child.multiple"] === "yes" ? Math.max(0, Number(a["child.multipleCount"] || 2) - 1) : 0;
  const rows: MonthEstimate[] = [];
  const perParent: Record<string, { total: number; months: number; netBefore: number; basisNoIncome: number }> = {};
  const motherBenefit = a["setup.birthParent"];
  for (const p of parents) {
    const netBefore = a[`${p}.incomeBefore`] === "none" ? 0 : Number(a[`${p}.netIncomeMonthly`] || 0);
    const netAfterVal = Number(a[`${p}.netIncomeAfter`] || 0);
    let total = 0;
    let count = 0;
    for (let lm = 1; lm <= MAX_LM; lm++) {
      const k = months[p][lm];
      if (!k) continue;
      const working = hours[p][lm] > 0;
      const inp = { netBefore, netAfter: working ? netAfterVal : 0, siblingBonus: sibling, extraMultiples };
      let amount = k === "BEG" ? basisAmount(inp) : plusAmount(inp);
      // Maternity benefit is offset against Elterngeld in LM 1–2 (simplified: fully offset)
      if (motherBenefit === p && lm <= 2 && ["statutory", "employer_supplement", "civil_servant"].some((x) => ((a["household.maternity"] as string[]) ?? []).includes(x))) amount = 0;
      rows.push({ lm, parent: p, kind: k, amount });
      total += amount;
      count++;
    }
    perParent[p] = { total: round2(total), months: count, netBefore, basisNoIncome: basisAmount({ netBefore }) };
  }
  const total = round2(Object.values(perParent).reduce((s, x) => s + x.total, 0));
  return { rows, perParent, total, siblingBonus: sibling, extraMultiples };
}

// ---------------------------------------------------------------------------
// Optimiser: evaluates a set of standard templates against the rules and the estimate.
// ---------------------------------------------------------------------------
type Template = { name: string; description: string; build: (mother: ParentKey, other: ParentKey) => Partial<Record<ParentKey, [MonthKind, number, number][]>>; needsBoth?: boolean; pb?: boolean };

const TEMPLATES: Template[] = [
  { name: "Classic 12 + 2", description: "Birth parent Basiselterngeld LM 1–12, other parent LM 13–14 (partner months).", needsBoth: true, build: (m, o) => ({ [m]: [["BEG", 1, 12]], [o]: [["BEG", 13, 14]] }) },
  { name: "12 + 2 with one month together", description: "Uses the one allowed month of simultaneous Basiselterngeld right after birth (LM 2).", needsBoth: true, build: (m, o) => ({ [m]: [["BEG", 1, 12]], [o]: [["BEG", 2, 2], ["BEG", 13, 13]] }) },
  { name: "Split 7 + 7", description: "Each parent takes 7 months of Basiselterngeld one after the other.", needsBoth: true, build: (m, o) => ({ [m]: [["BEG", 1, 7]], [o]: [["BEG", 8, 14]] }) },
  { name: "Longer with ElterngeldPlus", description: "Birth parent BEG LM 1–2, then ElterngeldPlus LM 3–22; other parent ElterngeldPlus LM 23–26.", needsBoth: true, build: (m, o) => ({ [m]: [["BEG", 1, 2], ["EGP", 3, 22]], [o]: [["EGP", 23, 26]] }) },
  { name: "Both part-time with Plus", description: "Birth parent BEG LM 1–2, then both parents ElterngeldPlus in parallel LM 3–14 (good with part-time work).", needsBoth: true, build: (m, o) => ({ [m]: [["BEG", 1, 2], ["EGP", 3, 14]], [o]: [["EGP", 3, 14]] }) },
  { name: "12 + 2 + partnership bonus", description: "Classic 12 + 2 plus 4 bonus months LM 15–18 where both work 24–32 h/week.", needsBoth: true, pb: true, build: (m, o) => ({ [m]: [["BEG", 1, 12], ["PB", 15, 18]], [o]: [["BEG", 13, 14], ["PB", 15, 18]] }) },
  { name: "Alone: 12 months Basis", description: "One parent claims Basiselterngeld LM 1–12.", build: (m) => ({ [m]: [["BEG", 1, 12]] }) },
  { name: "Alone: Basis + Plus", description: "Basiselterngeld LM 1–2, then ElterngeldPlus LM 3–22 (20 months at half rate).", build: (m) => ({ [m]: [["BEG", 1, 2], ["EGP", 3, 22]] }) },
];

export function optimise(a: Answers) {
  const both = a["setup.applicants"] === "both";
  const mother: ParentKey = a["setup.birthParent"] === "B" ? "B" : "A";
  const otherP: ParentKey = mother === "A" ? "B" : "A";
  const results = [];
  for (const t of TEMPLATES) {
    if (t.needsBoth && !both) continue;
    if (!t.needsBoth && both) continue;
    const spec = t.build(mother, otherP);
    const months: Record<ParentKey, MonthKind[]> = { A: Array(MAX_LM + 1).fill(""), B: Array(MAX_LM + 1).fill("") };
    const hours: Record<ParentKey, number[]> = { A: Array(MAX_LM + 1).fill(0), B: Array(MAX_LM + 1).fill(0) };
    for (const p of ["A", "B"] as ParentKey[])
      for (const [k, s, e] of spec[p] ?? []) for (let lm = s; lm <= e; lm++) {
        months[p][lm] = k;
        if (k === "PB") hours[p][lm] = 28;
      }
    const trial: Answers = { ...a, "plan.months": months, "plan.hours": hours, "A.incomeReduced": "yes", "B.incomeReduced": "yes" };
    const issues = validatePlan(trial).filter((i) => i.level === "error" && i.code !== "income_limit");
    const est = estimatePlan(trial);
    const lastMonth = Math.max(...(["A", "B"] as ParentKey[]).map((p) => months[p].reduce((acc, v, i) => (v ? i : acc), 0)));
    results.push({ name: t.name, description: t.description, total: est.total, coveredUntilLM: lastMonth, valid: issues.length === 0, issues: issues.map((i) => i.message), months, hours, needsWork: !!t.pb });
  }
  results.sort((x, y) => Number(y.valid) - Number(x.valid) || y.total - x.total);
  return results;
}
