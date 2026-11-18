// Deterministic Elterngeld estimate (§§ 2, 2a, 4a BEEG). It is an ESTIMATE – the office calculates
// "Elterngeld-Netto" from payslips with flat-rate deductions. Users enter their net income as an
// approximation.
import type { Answers, ParentKey } from "./types";
import { MAX_LM, PB_MAX_HOURS, PB_MIN_HOURS, declaredWork, motherHasMaternityBenefit, planMonths, planHours, prematureExtra, validatePlan, type MonthKind } from "./planner";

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
    // § 2 Abs. 3 BEEG: the percentage follows the income BEFORE the birth and is applied to the difference
    amount = Math.min(1800, Math.max(300, replacementRate(before) * diff));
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
    amount = Math.min(noIncome / 2, replacementRate(before) * diff);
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
  /** Net income from work assumed for this month (0 = not working). */
  netAfter: number;
}

/** Weekly hours assumed for "full-time before the birth" when no part-time income was entered. */
export const FULL_TIME_HOURS = 40;

/** The salary information from earlier sections that the estimate is based on. */
export interface IncomeBasis {
  /** Section 11 answered at all? */
  answered: boolean;
  /** "None – I claim the minimum amount" */
  noIncome: boolean;
  /** Average monthly net before the birth (section 11). 0 → minimum amount. */
  netBefore: number;
  /** Works during Elterngeld months (section 13/14). */
  works: boolean;
  workHours: number;
  workSinceLM: number;
  /** Expected monthly net from that work (section 13/14); 0 if not entered. */
  netAfter: number;
  /** Weekly hours in partnership-bonus months (section 15/16); 0 if not entered. */
  pbHours: number;
}

export function incomeBasis(a: Answers, p: ParentKey): IncomeBasis {
  const kind = a[`${p}.incomeBefore`];
  const noIncome = kind === "none";
  const w = declaredWork(a, p);
  return {
    answered: kind !== undefined && kind !== null && kind !== "",
    noIncome,
    netBefore: noIncome ? 0 : Number(a[`${p}.netIncomeMonthly`]) || 0,
    works: w.works,
    workHours: w.hours,
    workSinceLM: w.sinceLM,
    netAfter: w.works ? Number(a[`${p}.netIncomeAfter`]) || 0 : 0,
    pbHours: w.pbHours,
  };
}

/**
 * Net income for a month with `hours` of work per week.
 * - If a part-time net was entered in section 13/14, it is scaled to the hours of this month
 *   (e.g. 20 h declared, 26 h in a bonus month → 26/20 of that income).
 * - Otherwise it is estimated from the net before the birth, assuming 40 h/week before.
 */
export function netAfterForHours(b: IncomeBasis, hours: number): number {
  if (hours <= 0 || b.netBefore <= 0) return 0;
  if (b.netAfter > 0) return round2(b.workHours > 0 ? (b.netAfter * hours) / b.workHours : b.netAfter);
  return round2(Math.min(b.netBefore, (b.netBefore * hours) / FULL_TIME_HOURS));
}

export function estimatePlan(a: Answers) {
  const months = planMonths(a);
  const hours = planHours(a);
  const parents: ParentKey[] = a["setup.applicants"] === "both" ? ["A", "B"] : ["A"];
  const sibling = hasSiblingBonus(a);
  const extraMultiples = a["child.multiple"] === "yes" ? Math.max(0, Number(a["child.multipleCount"] || 2) - 1) : 0;
  const rows: MonthEstimate[] = [];
  const perParent: Record<string, { total: number; months: number; netBefore: number; basisNoIncome: number }> = {};
  const basis: Partial<Record<ParentKey, IncomeBasis>> = {};
  const motherBenefit = a["setup.birthParent"];
  for (const p of parents) {
    const b = incomeBasis(a, p);
    basis[p] = b;
    const netBefore = b.netBefore;
    let total = 0;
    let count = 0;
    for (let lm = 1; lm <= MAX_LM; lm++) {
      const k = months[p][lm];
      if (!k) continue;
      const netAfter = netAfterForHours(b, hours[p][lm]);
      const inp = { netBefore, netAfter, siblingBonus: sibling, extraMultiples };
      let amount = k === "BEG" ? basisAmount(inp) : plusAmount(inp);
      // Maternity benefit is offset against Elterngeld in LM 1–2 (simplified: fully offset)
      if (motherBenefit === p && lm <= 2 && ["statutory", "employer_supplement", "civil_servant"].some((x) => ((a["household.maternity"] as string[]) ?? []).includes(x))) amount = 0;
      rows.push({ lm, parent: p, kind: k, amount, netAfter });
      total += amount;
      count++;
    }
    perParent[p] = { total: round2(total), months: count, netBefore, basisNoIncome: basisAmount({ netBefore }) };
  }
  const total = round2(Object.values(perParent).reduce((s, x) => s + x.total, 0));
  return { rows, perParent, basis, total, siblingBonus: sibling, extraMultiples };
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
    // null = "nothing typed": BEG/EGP months then use the working hours declared in section 13/14
    const hours: Record<ParentKey, (number | null)[]> = { A: Array(MAX_LM + 1).fill(null), B: Array(MAX_LM + 1).fill(null) };
    for (const p of ["A", "B"] as ParentKey[]) {
      const declaredPb = declaredWork(a, p).pbHours;
      for (const [k, s, e] of spec[p] ?? []) for (let lm = s; lm <= e; lm++) {
        months[p][lm] = k;
        if (k === "PB") hours[p][lm] = declaredPb >= PB_MIN_HOURS && declaredPb <= PB_MAX_HOURS ? declaredPb : 28;
      }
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

// ---------------------------------------------------------------------------
// Best plan: searches the valid month plans (not just a few templates) for
//  1. the highest total Elterngeld ("maximum cash flow"), and
//  2. the most even split of the months between the parents that still pays that maximum
//     ("shared childcare without losing money").
// Every candidate is checked with validatePlan and priced with estimatePlan, so the result
// follows the same rules and salary data as the planner itself.
// ---------------------------------------------------------------------------
export interface BestPlan {
  id: "cashflow" | "shared" | "equal";
  title: string;
  description: string;
  total: number;
  /** Difference to the maximum total (0 = no money lost). */
  lossVsMax: number;
  /** Claimed months per parent (BEG + EGP + PB). */
  split: Record<ParentKey, number>;
  coveredUntilLM: number;
  months: Record<ParentKey, MonthKind[]>;
  hours: Record<ParentKey, (number | null)[]>;
  incomeReduced: Record<ParentKey, "yes" | "no">;
  needsWork: boolean;
  /** Net salary from part-time work in the claimed months (not Elterngeld, but household income). */
  workIncome: number;
}

export interface BestPlanOptions {
  includeBonus?: boolean;
  /**
   * The birth parent rests completely for the first `months` months of life (no work, on
   * Basiselterngeld) and works `hoursAfter` hours per week from the month after (0 = does not work).
   */
  motherRest?: { months: number; hoursAfter: number };
}

type Candidate = Omit<BestPlan, "id" | "title" | "description" | "lossVsMax">;

export function bestPlans(a: Answers, opts: BestPlanOptions = {}): BestPlan[] {
  const both = a["setup.applicants"] === "both";
  const M: ParentKey = a["setup.birthParent"] === "B" && both ? "B" : "A";
  const O: ParentKey = M === "A" ? "B" : "A";
  const extra = prematureExtra(a);
  const singleRelief = a["A.singleParentRelief"] === "yes" && !both;
  const maxOwn = 12 + extra + (singleRelief ? 2 : 0);
  const totalMax = both ? 14 + extra : maxOwn;
  const isMother = a["setup.birthParent"] === M;
  const minMotherBeg = isMother && motherHasMaternityBenefit(a) ? 2 : 0;
  const rest = isMother && opts.motherRest ? { months: Math.max(0, Math.min(MAX_LM, Math.round(opts.motherRest.months))), hoursAfter: Math.max(0, Math.min(32, opts.motherRest.hoursAfter)) } : null;
  // The partner months need reduced income: true for every parent who earned something before the birth
  const incomeReduced = { A: incomeBasis(a, "A").netBefore > 0 ? "yes" : "no", B: both && incomeBasis(a, "B").netBefore > 0 ? "yes" : "no" } as Record<ParentKey, "yes" | "no">;
  const pbHours = (p: ParentKey) => {
    const h = declaredWork(a, p).pbHours;
    return h >= PB_MIN_HOURS && h <= PB_MAX_HOURS ? h : 28;
  };

  const applicantsList = (both ? ["A", "B"] : ["A"]) as ParentKey[];
  /** Checks a plan against the rules and prices it. Returns null if it breaks a rule. */
  const evaluate = (months: Record<ParentKey, MonthKind[]>, hours: Record<ParentKey, (number | null)[]>, last: number, bonus: number): Candidate | null => {
    const trial: Answers = { ...a, "plan.months": months, "plan.hours": hours, "A.incomeReduced": incomeReduced.A, "B.incomeReduced": incomeReduced.B };
    if (validatePlan(trial).some((i) => i.level === "error" && i.code !== "income_limit")) return null;
    const claimed = (p: ParentKey) => months[p].filter(Boolean).length;
    const est = estimatePlan(trial);
    const workIncome = round2(est.rows.reduce((sum, r) => sum + r.netAfter, 0));
    return { total: est.total, workIncome, split: { A: claimed("A"), B: claimed("B") }, coveredUntilLM: last, months, hours, incomeReduced, needsWork: bonus > 0 };
  };

  const seen = new Set<string>();
  const valid: Candidate[] = [];
  const consider = (spec: Partial<Record<ParentKey, [MonthKind, number, number][]>>) => {
    const months: Record<ParentKey, MonthKind[]> = { A: Array(MAX_LM + 1).fill(""), B: Array(MAX_LM + 1).fill("") };
    const hours: Record<ParentKey, (number | null)[]> = { A: Array(MAX_LM + 1).fill(null), B: Array(MAX_LM + 1).fill(null) };
    let last = 0;
    for (const p of ["A", "B"] as ParentKey[])
      for (const [k, s, n] of spec[p] ?? []) {
        if (n <= 0) continue;
        if (s + n - 1 > MAX_LM) return;
        for (let lm = s; lm < s + n; lm++) months[p][lm] = k;
        last = Math.max(last, s + n - 1);
      }
    if (rest) {
      // Rest period: the mother is at home and does not work. These months are always Basiselterngeld
      // (the full amount) – never ElterngeldPlus, which would pay only half while she is resting.
      // One parent can take at most `maxOwn` Basis months; a longer rest continues with ElterngeldPlus.
      for (let lm = 1; lm <= rest.months; lm++) if (months[M][lm] !== (lm <= maxOwn ? "BEG" : "EGP")) return;
      // Afterwards she works part-time in every month she claims.
      for (let lm = 1; lm <= MAX_LM; lm++) if (months[M][lm]) hours[M][lm] = lm <= rest.months ? 0 : rest.hoursAfter;
    }
    const key = months.A.join() + "|" + months.B.join();
    if (seen.has(key)) return;
    seen.add(key);
    const c = evaluate(months, hours, last, 0);
    if (c) valid.push(c);
  };

  /**
   * Adds the longest possible partnership bonus (4, 3 or 2 months) right after the last claimed month.
   * Bonus months pay the same whatever the rest of the plan looks like, so they are added after the search.
   */
  const withBonus = (c: Candidate): Candidate => {
    for (const len of [4, 3, 2]) {
      if (c.coveredUntilLM + len > MAX_LM) continue;
      if (rest && c.coveredUntilLM + 1 <= rest.months) continue; // no work during the rest period
      const months = { A: [...c.months.A], B: [...c.months.B] };
      const hours = { A: [...c.hours.A], B: [...c.hours.B] };
      for (const p of applicantsList)
        for (let lm = c.coveredUntilLM + 1; lm <= c.coveredUntilLM + len; lm++) {
          months[p][lm] = "PB";
          hours[p][lm] = pbHours(p);
        }
      const up = evaluate(months, hours, c.coveredUntilLM + len, len);
      if (up) return up;
    }
    return c;
  };

  if (!both) {
    for (let mB = minMotherBeg; mB <= maxOwn; mB++) consider({ A: [["BEG", 1, mB], ["EGP", mB + 1, 2 * (maxOwn - mB)]] });
  } else {
    for (let mB = minMotherBeg; mB <= maxOwn; mB++)
      for (let mP = 0; mB + mP / 2 <= maxOwn; mP += 2) {
        if (mB + mP / 2 < 2) continue; // each parent claims at least 2 month-amounts
        const mEnd = mB + mP;
        const mother: [MonthKind, number, number][] = [["BEG", 1, mB], ["EGP", mB + 1, mP]];
        const rem = totalMax - mB - mP / 2;
        for (let pB = 0; pB <= Math.min(rem, maxOwn); pB++) {
          const pP = 2 * (rem - pB);
          if (pB + pP / 2 < 2 || pB + pP / 2 > maxOwn) continue;
          // the other parent follows the mother
          consider({ [M]: mother, [O]: [["BEG", mEnd + 1, pB], ["EGP", mEnd + pB + 1, pP]] });
          // the other parent is also at home in the first month (the one month both may take BEG)
          if (pB >= 1) consider({ [M]: mother, [O]: [["BEG", 1, 1], ["BEG", mEnd + 1, pB - 1], ["EGP", mEnd + pB, pP]] });
          // both on ElterngeldPlus at the same time
          if (pB === 0 && mP > 0) consider({ [M]: mother, [O]: [["EGP", mB + 1, pP]] });
        }
      }
  }
  if (!valid.length) return [];

  const max = Math.max(...valid.map((c) => c.total));
  const noLoss = valid.filter((c) => c.total >= max - 0.005);
  const gap = (c: Candidate) => Math.abs(c.split.A - c.split.B);
  const sooner = (x: Candidate, y: Candidate) => x.coveredUntilLM - y.coveredUntilLM;
  const out: BestPlan[] = [];
  const finish = (c: Candidate) => (opts.includeBonus ? withBonus(c) : c);
  const cash = [...noLoss].sort(sooner)[0];
  const best = finish(cash).total;
  const add = (plan: Candidate, id: BestPlan["id"], title: string, description: string) => {
    const c = finish(plan);
    if (out.some((o) => o.months.A.join() + o.months.B.join() === c.months.A.join() + c.months.B.join())) return;
    out.push({ ...c, id, title, description, lossVsMax: Math.max(0, round2(best - c.total)) });
  };

  if (!both) {
    add(cash, "cashflow", "Maximum cash flow", "The highest total Elterngeld, paid out as early as possible.");
    return out;
  }
  const shared = [...noLoss].sort((x, y) => gap(x) - gap(y) || sooner(x, y))[0];
  const equal = [...valid].sort((x, y) => gap(x) - gap(y) || y.total - x.total)[0];
  if (gap(shared) < gap(cash)) {
    add(shared, "shared", "Shared childcare, same money", "The most even split of the months between you that still pays the maximum total – nothing is lost.");
    add(cash, "cashflow", "Maximum cash flow, paid earliest", "The same total, with the money paid out as early as possible.");
  } else {
    add(cash, "cashflow", "Maximum cash flow", "The highest total Elterngeld. No more even split of the months pays the same amount.");
  }
  if (gap(equal) < gap(shared)) add(equal, "equal", "Most equal split", "The months divided as evenly as possible between you. This costs part of the maximum total.");
  return out;
}
