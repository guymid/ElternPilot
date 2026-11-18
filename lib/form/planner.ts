import type { Answers, ParentKey } from "./types";

export type MonthKind = "" | "BEG" | "EGP" | "PB";
export const MAX_LM = 32;
/** Weekly working hours required in every partnership-bonus month (§ 4b Abs. 1 BEEG). */
export const PB_MIN_HOURS = 24;
export const PB_MAX_HOURS = 32;

export interface PlanIssue {
  level: "error" | "warning" | "info";
  code: string;
  message: string;
  rule: string; // legal basis / where it is written
}

/** months[p][lm] for lm = 1..32 (index 0 unused) */
export function planMonths(a: Answers): Record<ParentKey, MonthKind[]> {
  const raw = (a["plan.months"] ?? {}) as Partial<Record<ParentKey, MonthKind[]>>;
  const norm = (arr?: MonthKind[]) => {
    const out: MonthKind[] = Array(MAX_LM + 1).fill("");
    (arr ?? []).forEach((v, i) => {
      if (i >= 1 && i <= MAX_LM) out[i] = v || "";
    });
    return out;
  };
  return { A: norm(raw.A), B: norm(raw.B) };
}

/** Hours typed into the month grid. `null` = nothing typed for that month (0 is an explicit "not working"). */
export function planHoursRaw(a: Answers): Record<ParentKey, (number | null)[]> {
  const raw = (a["plan.hours"] ?? {}) as Partial<Record<ParentKey, (number | string | null)[]>>;
  const norm = (arr?: (number | string | null)[]) => {
    const out: (number | null)[] = Array(MAX_LM + 1).fill(null);
    (arr ?? []).forEach((v, i) => {
      if (i < 1 || i > MAX_LM || v === null || v === undefined || v === "") return;
      const n = Number(v);
      if (Number.isFinite(n)) out[i] = n;
    });
    return out;
  };
  return { A: norm(raw.A), B: norm(raw.B) };
}

/** What a parent declared about working during Elterngeld in sections 13/14 and 15/16. */
export function declaredWork(a: Answers, p: ParentKey) {
  const has = (key: string, v: string) => Array.isArray(a[key]) && (a[key] as string[]).includes(v);
  const works = a[`${p}.workAfterAny`] === "yes" && has(`${p}.workAfterKinds`, "working");
  const hours = works ? Number(a[`${p}.workAfterHours`]) || 0 : 0;
  const birth = String(a["child.birthDate"] ?? "");
  const since = String(a[`${p}.workAfterSince`] ?? "");
  // LM in which the work starts; 1 if no (valid) start date is given
  const sinceLM = works && parseDate(birth) && parseDate(since) ? Math.max(1, lmOfDate(birth, since)) : 1;
  const pbHours = has(`${p}.pbKinds`, "working") ? Number(a[`${p}.pbHours`]) || 0 : 0;
  return { works, hours, sinceLM, pbHours };
}

/**
 * Weekly hours per month of life. A value typed into the grid always wins. Otherwise the hours
 * declared earlier in the form are used: section 13/14 for BEG/EGP months (from the declared
 * start date on, never during the mother's maternity-benefit months) and section 15/16 for PB months.
 */
export function planHoursDetail(a: Answers): { hours: Record<ParentKey, number[]>; derived: Record<ParentKey, boolean[]> } {
  const raw = planHoursRaw(a);
  const months = planMonths(a);
  const mother = a["setup.birthParent"];
  const maternity = motherHasMaternityBenefit(a);
  const hours = { A: Array(MAX_LM + 1).fill(0), B: Array(MAX_LM + 1).fill(0) } as Record<ParentKey, number[]>;
  const derived = { A: Array(MAX_LM + 1).fill(false), B: Array(MAX_LM + 1).fill(false) } as Record<ParentKey, boolean[]>;
  for (const p of ["A", "B"] as ParentKey[]) {
    const w = declaredWork(a, p);
    for (let lm = 1; lm <= MAX_LM; lm++) {
      const typed = raw[p][lm];
      if (typed !== null) {
        hours[p][lm] = typed;
        continue;
      }
      const k = months[p][lm];
      if (!k) continue;
      let h = 0;
      if (k === "PB") h = w.pbHours;
      else if (w.works && lm >= w.sinceLM && !(maternity && mother === p && lm <= 2)) h = w.hours;
      if (h > 0) {
        hours[p][lm] = h;
        derived[p][lm] = true;
      }
    }
  }
  return { hours, derived };
}

export function planHours(a: Answers): Record<ParentKey, number[]> {
  return planHoursDetail(a).hours;
}

/** [3,4,5,8] → "3–5, 8" */
export function compactLMs(lms: number[]): string {
  const parts: string[] = [];
  for (let i = 0; i < lms.length; i++) {
    let j = i;
    while (j + 1 < lms.length && lms[j + 1] === lms[j] + 1) j++;
    parts.push(i === j ? `${lms[i]}` : `${lms[i]}–${lms[j]}`);
    i = j;
  }
  return parts.join(", ");
}

/** Consecutive ranges of a kind, e.g. [[1,12],[15,16]] */
export function ranges(months: MonthKind[], kind: MonthKind): [number, number][] {
  const out: [number, number][] = [];
  let start = 0;
  for (let lm = 1; lm <= MAX_LM + 1; lm++) {
    const on = lm <= MAX_LM && months[lm] === kind;
    if (on && !start) start = lm;
    if (!on && start) {
      out.push([start, lm - 1]);
      start = 0;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Lebensmonate (months of life) – § 4 Abs. 1 BEEG with §§ 187, 188 BGB
// ---------------------------------------------------------------------------
export interface LifeMonth {
  lm: number;
  start: string; // ISO
  end: string;
}

export function parseDate(s: unknown): Date | null {
  if (typeof s !== "string" || !s) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (!m) return null;
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
}
const iso = (d: Date) => d.toISOString().slice(0, 10);
export const fmtDE = (s?: string | null) => {
  const d = parseDate(s ?? "");
  return d ? `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}` : "";
};

export function lifeMonths(birthISO: string, count = MAX_LM): LifeMonth[] {
  const b = parseDate(birthISO);
  if (!b) return [];
  const out: LifeMonth[] = [];
  let start = b;
  for (let k = 1; k <= count; k++) {
    const y = b.getUTCFullYear();
    const m = b.getUTCMonth() + k;
    const day = b.getUTCDate();
    const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    // End = day before the corresponding day; if that day doesn't exist → last day of that month
    const end = day > lastDay ? new Date(Date.UTC(y, m, lastDay)) : new Date(Date.UTC(y, m, day - 1));
    out.push({ lm: k, start: iso(start), end: iso(end) });
    start = new Date(end.getTime() + 86400000);
  }
  return out;
}

/** Which LM does a date fall in? */
export function lmOfDate(birthISO: string, dateISO: string): number {
  const d = parseDate(dateISO);
  if (!d) return 0;
  const lms = lifeMonths(birthISO, 60);
  const hit = lms.find((x) => dateISO >= x.start && dateISO <= x.end);
  if (hit) return hit.lm;
  return d < parseDate(birthISO)! ? 0 : 61;
}

// ---------------------------------------------------------------------------
// Rules
// ---------------------------------------------------------------------------
export function prematureExtra(a: Answers): number {
  if (a["child.premature"] !== "yes") return 0;
  return { "6": 1, "8": 2, "12": 3, "16": 4 }[String(a["child.prematureWeeks"])] ?? 1;
}

export function parallelException(a: Answers): boolean {
  const sib = Array.isArray(a["household.siblings"]) && (a["household.siblings"] as unknown[]).length > 0;
  return (
    a["child.multiple"] === "yes" ||
    a["child.premature"] === "yes" ||
    a["child.disability"] === "yes" ||
    a["household.siblingDisability"] === "yes" ||
    sib
  );
}

const MATERNITY_BENEFITS = ["statutory", "employer_supplement", "private_sick", "civil_servant"];
export function motherHasMaternityBenefit(a: Answers): boolean {
  const m = (a["household.maternity"] ?? []) as string[];
  return Array.isArray(m) && m.some((x) => MATERNITY_BENEFITS.includes(x));
}

export function monthAmounts(months: MonthKind[]): number {
  let n = 0;
  for (let lm = 1; lm <= MAX_LM; lm++) {
    if (months[lm] === "BEG") n += 1;
    else if (months[lm] === "EGP") n += 0.5;
  }
  return n;
}

/**
 * The month budget (§ 4 Abs. 3–5 BEEG) in "Basis-equivalent months":
 * 1 BEG month = 1, 1 EGP month = 0.5, partnership-bonus months are extra and not counted.
 * Uses the same numbers as validatePlan (maternity-benefit months count as BEG of the mother).
 */
export function planBudget(a: Answers) {
  const both = a["setup.applicants"] === "both";
  const parents: ParentKey[] = both ? ["A", "B"] : ["A"];
  const months = planMonths(a);
  const extra = prematureExtra(a);
  const singleRelief = a["A.singleParentRelief"] === "yes" && !both;
  const mother = a["setup.birthParent"] as ParentKey | "none" | undefined;
  const effective: Record<ParentKey, MonthKind[]> = { A: [...months.A], B: [...months.B] };
  if ((mother === "A" || mother === "B") && motherHasMaternityBenefit(a)) for (const lm of [1, 2]) effective[mother][lm] = "BEG";

  const count = (arr: MonthKind[], k: MonthKind) => arr.filter((x, i) => i >= 1 && x === k).length;
  const perParent = {} as Record<ParentKey, { beg: number; egp: number; pb: number; used: number; claimedMonths: number }>;
  for (const p of ["A", "B"] as ParentKey[]) {
    const on = parents.includes(p);
    const eff = on ? effective[p] : [];
    perParent[p] = { beg: count(eff, "BEG"), egp: count(eff, "EGP"), pb: count(eff, "PB"), used: on ? monthAmounts(effective[p]) : 0, claimedMonths: eff.filter((x, i) => i >= 1 && x).length };
  }
  const used = perParent.A.used + perParent.B.used;
  const bothTwo = both && perParent.A.used >= 2 && perParent.B.used >= 2;
  const reduced = a["A.incomeReduced"] === "yes" || a["B.incomeReduced"] === "yes";
  const base = 12 + extra;
  /** What is possible at most in this family situation. */
  const fullLimit = base + (both || singleRelief ? 2 : 0);
  /** What applies to the plan as it is now. */
  const limit = base + (both ? (bothTwo && reduced ? 2 : 0) : singleRelief ? 2 : 0);
  const maxPerParent = base + (singleRelief ? 2 : 0);
  let partnerMonthsHint: string | null = null;
  if (both && limit < fullLimit)
    partnerMonthsHint = !bothTwo
      ? "The 2 partner months are added when BOTH parents claim at least 2 Basis-equivalent months each."
      : "The 2 partner months are added when earned income is reduced in at least 2 claimed months – tick 'income reduced' below.";
  if (!both && !singleRelief) partnerMonthsHint = "Alone you can claim 12; 14 only as a single parent with tax relief (§ 24b EStG) or when the other parent also claims.";
  return { both, parents, perParent, used, limit, fullLimit, maxPerParent, extra, remaining: Math.max(0, limit - used), over: used > limit, partnerMonthsHint };
}

export function validatePlan(a: Answers): PlanIssue[] {
  const issues: PlanIssue[] = [];
  const both = a["setup.applicants"] === "both";
  const parents: ParentKey[] = both ? ["A", "B"] : ["A"];
  const months = planMonths(a);
  const hours = planHours(a);
  const extra = prematureExtra(a);
  const begLast = 14 + extra;
  const egpStart = 15 + extra; // start of the "must be consecutive" zone
  const name = (p: ParentKey) => String(a[`setup.name${p}`] || (p === "A" ? "Parent 1" : "Parent 2"));
  const singleRelief = a["A.singleParentRelief"] === "yes" && !both;

  if (a["household.incomeLimit"] === "sure_yes")
    issues.push({ level: "error", code: "income_limit", message: "Your taxable income exceeds 175,000 € – there is no entitlement to Elterngeld.", rule: "§ 1 Abs. 8 BEEG / form field 9" });

  // Mother's maternity months count as BEG
  const mother = a["setup.birthParent"] as ParentKey | "none" | undefined;
  const effective: Record<ParentKey, MonthKind[]> = { A: [...months.A], B: [...months.B] };
  if ((mother === "A" || mother === "B") && motherHasMaternityBenefit(a)) {
    for (const lm of [1, 2]) {
      if (months[mother][lm] === "EGP" || months[mother][lm] === "PB")
        issues.push({ level: "error", code: "maternity_egp", message: `LM ${lm}: ${name(mother)} receives maternity benefits – these months always count as Basiselterngeld and cannot be ElterngeldPlus.`, rule: "§ 4 Abs. 5 S. 3 BEEG / form field 10" });
      else if (months[mother][lm] === "" && parents.includes(mother))
        issues.push({ level: "warning", code: "maternity_beg", message: `LM ${lm}: maternity benefit months count as Basiselterngeld of ${name(mother)} anyway – mark them as BEG (maternity benefit is offset against Elterngeld).`, rule: "§ 3 Abs. 1, § 4 Abs. 5 BEEG" });
      effective[mother][lm] = "BEG";
    }
  }

  for (const p of parents) {
    const m = months[p];
    const amounts = monthAmounts(effective[p]);
    const claims = m.some(Boolean);
    if (!claims) continue;
    for (let lm = 1; lm <= MAX_LM; lm++) {
      if (m[lm] === "BEG" && lm > begLast)
        issues.push({ level: "error", code: "beg_after_14", message: `${name(p)}: Basiselterngeld is only possible up to LM ${begLast} (LM ${lm} selected).`, rule: "§ 4 Abs. 1 BEEG" });
      const h = hours[p][lm];
      if (m[lm] && h > 32)
        issues.push({ level: "error", code: "hours_32", message: `${name(p)}: ${h} h/week in LM ${lm} – more than 32 h/week is not allowed while receiving Elterngeld.`, rule: "§ 1 Abs. 6 BEEG" });
    }
    if (amounts < 2)
      issues.push({ level: "error", code: "min_two", message: `${name(p)}: at least two month-amounts must be claimed (1 BEG month = 2 EGP months).`, rule: "§ 4 Abs. 5 BEEG / form field 10" });
    const maxOwn = 12 + extra + (singleRelief ? 2 : 0);
    if (amounts > maxOwn)
      issues.push({ level: "error", code: "max_own", message: `${name(p)}: ${amounts} month-amounts claimed – one parent can claim at most ${maxOwn}.`, rule: "§ 4 Abs. 5 BEEG" });
    // Partnership bonus checks
    const pb = ranges(m, "PB");
    if (pb.length > 1)
      issues.push({ level: "error", code: "pb_consecutive", message: `${name(p)}: partnership-bonus months must be consecutive.`, rule: "§ 4b BEEG" });
    for (const [s, e] of pb) {
      const len = e - s + 1;
      if (len < 2 || len > 4)
        issues.push({ level: "error", code: "pb_len", message: `${name(p)}: the partnership bonus lasts 2–4 consecutive months (${len} selected).`, rule: "§ 4b Abs. 1 BEEG" });
      for (let lm = s; lm <= e; lm++) {
        const h = hours[p][lm];
        if (h < PB_MIN_HOURS || h > PB_MAX_HOURS)
          issues.push({ level: "error", code: "pb_hours", message: `${name(p)}: LM ${lm} needs ${PB_MIN_HOURS}–${PB_MAX_HOURS} working hours/week for the partnership bonus (entered: ${h || 0}).`, rule: "§ 4b Abs. 1 BEEG" });
        if (both && months[other(p)][lm] !== "PB")
          issues.push({ level: "error", code: "pb_both", message: `LM ${lm}: the partnership bonus must be claimed by BOTH parents in the same months.`, rule: "§ 4b BEEG" });
      }
    }
  }

  if (both) {
    // Simultaneous BEG
    const parallel: number[] = [];
    for (let lm = 1; lm <= MAX_LM; lm++) if (effective.A[lm] === "BEG" && effective.B[lm] === "BEG") parallel.push(lm);
    if (!parallelException(a)) {
      if (parallel.length > 1)
        issues.push({ level: "error", code: "parallel_beg", message: `Both parents receive Basiselterngeld simultaneously in LM ${parallel.join(", ")}. Since 01.04.2024 this is only allowed in ONE month (unless multiples, premature birth, disability or sibling bonus).`, rule: "§ 4 Abs. 6 BEEG / form field 10" });
      if (parallel.some((lm) => lm > 12))
        issues.push({ level: "error", code: "parallel_after_12", message: "The one month of simultaneous Basiselterngeld must be within the first 12 months of life.", rule: "§ 4 Abs. 6 BEEG" });
    }
    // Total amounts
    const total = monthAmounts(effective.A) + monthAmounts(effective.B);
    const bothTwo = monthAmounts(effective.A) >= 2 && monthAmounts(effective.B) >= 2;
    const reduced = a["A.incomeReduced"] === "yes" || a["B.incomeReduced"] === "yes";
    const limit = 12 + extra + (bothTwo && reduced ? 2 : 0);
    if (total > limit)
      issues.push({
        level: "error",
        code: "total",
        message: `Together you claim ${total} month-amounts; the limit is ${limit}${bothTwo && !reduced ? " (14 only if income is reduced in at least 2 months – tick 'income reduced')" : ""}.`,
        rule: "§ 4 Abs. 4 BEEG",
      });
  } else if (!singleRelief) {
    const total = monthAmounts(effective.A);
    if (total > 12 + extra)
      issues.push({ level: "error", code: "total_single", message: `${total} month-amounts claimed; alone you can claim 12 (14 only as a single parent with tax relief § 24b EStG, or if the other parent also claims).`, rule: "§ 4 Abs. 4 BEEG" });
  }

  // Continuous claim from LM 15
  let lastClaim = 0;
  for (let lm = 1; lm <= MAX_LM; lm++) if (parents.some((p) => months[p][lm])) lastClaim = lm;
  if (lastClaim >= egpStart) {
    const gaps: number[] = [];
    for (let lm = egpStart; lm <= lastClaim; lm++) if (!parents.some((p) => months[p][lm])) gaps.push(lm);
    if (gaps.length)
      issues.push({ level: "error", code: "gap_after_14", message: `From LM ${egpStart} on, ElterngeldPlus must be received without gaps by at least one parent – gap in LM ${gaps.join(", ")}.`, rule: "§ 4 Abs. 1 S. 3 BEEG" });
  }

  // One note per parent and number of hours (instead of one per month)
  for (const p of parents) {
    const byHours = new Map<number, number[]>();
    for (let lm = 1; lm <= MAX_LM; lm++) {
      const h = hours[p][lm];
      if (months[p][lm] && months[p][lm] !== "PB" && h > 0 && h <= 32) byHours.set(h, [...(byHours.get(h) ?? []), lm]);
    }
    for (const [h, lms] of byHours)
      issues.push({ level: "info", code: "parttime", message: `${name(p)} works ${h} h/week in LM ${compactLMs(lms)}: Elterngeld is reduced (difference method). ElterngeldPlus is often better with part-time work.`, rule: "§ 2 Abs. 3, § 4a BEEG" });
  }

  return dedupe(issues);
}

function other(p: ParentKey): ParentKey {
  return p === "A" ? "B" : "A";
}

function dedupe(issues: PlanIssue[]) {
  const seen = new Set<string>();
  return issues.filter((i) => (seen.has(i.code + i.message) ? false : (seen.add(i.code + i.message), true)));
}

// ---------------------------------------------------------------------------
// Values for the paper form (field 10)
// ---------------------------------------------------------------------------
export function field10(a: Answers, p: ParentKey) {
  const m = planMonths(a)[p];
  const beg = ranges(m, "BEG").filter(([s]) => s <= 12 || true);
  const begCore = beg.map(([s, e]) => [s, Math.min(e, 12)] as [number, number]).filter(([s, e]) => s <= e);
  const all12 = begCore.length === 1 && begCore[0][0] === 1 && begCore[0][1] === 12;
  const lm13 = m[13] === "BEG";
  const lm14 = m[14] === "BEG";
  const singleRelief = a[`${p}.singleParentRelief`] === "yes";
  // For single parents claiming 13/14 there are separate checkboxes; otherwise ranges include them
  const begRanges = singleRelief ? begCore : beg;
  return {
    hasBEG: beg.length > 0,
    all12: all12 && (!lm13 || singleRelief) && (!lm14 || singleRelief),
    begRanges: begRanges.slice(0, 2),
    egpRanges: ranges(m, "EGP").slice(0, 3),
    pbRange: ranges(m, "PB")[0],
    lm13: singleRelief && lm13,
    lm14: singleRelief && lm14,
    overflow: begRanges.length > 2 || ranges(m, "EGP").length > 3,
  };
}

// ---------------------------------------------------------------------------
// Deadline guard: retroactive payment only for the last 3 LM before the LM of receipt
// ---------------------------------------------------------------------------
export function deadline(a: Answers, today = new Date()) {
  const birth = String(a["child.adoption"] === "yes" ? a["child.adoptionDate"] ?? "" : a["child.birthDate"] ?? "");
  if (!parseDate(birth)) return null;
  const todayISO = iso(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())));
  const lmNow = lmOfDate(birth, todayISO);
  const firstPayable = Math.max(1, lmNow - 3);
  const months = planMonths(a);
  const lost: number[] = [];
  for (let lm = 1; lm < firstPayable; lm++) if (months.A[lm] || months.B[lm]) lost.push(lm);
  const lms = lifeMonths(birth, 36);
  // Latest date to submit so that LM1 is still paid: before the end of LM4
  const deadlineForLM1 = lms[3]?.end;
  return { todayLM: lmNow, firstPayableLM: firstPayable, lostPlannedMonths: lost, deadlineForLM1, beforeBirth: lmNow === 0 };
}
