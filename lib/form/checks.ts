import { STEPS } from "./schema";
import { taxIdValid } from "./demo";
import { applicants, buildSteps, evalCond, parentName } from "./engine";
import { validatePlan, deadline, planMonths, planHours, parseDate, lmOfDate } from "./planner";
import type { Answers, ParentKey } from "./types";

export interface ChecklistItem {
  id: string; // unique incl. parent
  docId: string;
  label: string;
  de?: string;
  parent?: ParentKey;
  stepId: string;
  uploaded: boolean;
  uploadedFiles: string[];
}

export interface UploadedDoc {
  id: string;
  filename: string;
  docType?: string; // checklist docId it was matched to
  parent?: ParentKey;
}

/** Dynamic checklist (page 21 of the form, but filtered by the user's answers). */
export function checklist(a: Answers, uploads: UploadedDoc[] = []): ChecklistItem[] {
  const out: ChecklistItem[] = [];
  const ps = applicants(a);
  const steps = buildSteps(a);
  for (const inst of steps) {
    if (!inst.visible) continue;
    for (const d of inst.step.docs ?? []) {
      const parentsFor: (ParentKey | undefined)[] = inst.parent ? [inst.parent] : d.perParent ? ps : [undefined];
      for (const p of parentsFor) {
        if (!evalCond(d.when, a, p)) continue;
        const id = p ? `${d.id}@${p}` : d.id;
        if (out.some((x) => x.id === id)) continue;
        const files = uploads.filter((u) => u.docType === d.id && (!p || !u.parent || u.parent === p)).map((u) => u.filename);
        out.push({ id, docId: d.id, label: d.label, de: d.de, parent: p, stepId: inst.step.id, uploaded: files.length > 0, uploadedFiles: files });
      }
    }
  }
  return out;
}

export interface Finding {
  level: "error" | "warning" | "info";
  message: string;
  stepId?: string;
  rule?: string;
}

/** Deterministic cross-field consistency checks; the AI review builds on top of these. */
export function consistencyChecks(a: Answers): Finding[] {
  const f: Finding[] = [];
  const ps = applicants(a);
  const birth = String(a["child.birthDate"] ?? "");
  const b = parseDate(birth);

  for (const inst of buildSteps(a))
    if (inst.visible && inst.missing.length && inst.step.custom !== "review")
      f.push({ level: "error", stepId: inst.step.id, message: `${inst.step.title}${inst.parent ? ` (${parentName(a, inst.parent)})` : ""}: missing ${inst.missing.join(", ")}` });

  for (const i of validatePlan(a)) f.push({ level: i.level, message: i.message, rule: i.rule, stepId: "plan" });

  if (b && b.getTime() > Date.now()) f.push({ level: "info", message: "The child's date of birth is in the future – you can prepare everything now, but the application can only be submitted after the birth.", stepId: "child" });
  const dl = deadline(a);
  if (dl && dl.lostPlannedMonths.length)
    f.push({ level: "error", message: `If the application arrives today (LM ${dl.todayLM}), planned months ${dl.lostPlannedMonths.join(", ")} can no longer be paid (max. 3 months retroactively). Submit immediately and re-plan these months.`, rule: "§ 7 Abs. 1 BEEG", stepId: "plan" });

  for (const p of ps) {
    const n = parentName(a, p);
    const tax = String(a[`${p}.taxId`] ?? "").replace(/\s/g, "");
    if (tax && !/^\d{11}$/.test(tax)) f.push({ level: "error", stepId: "personal", message: `${n}: the tax ID must have exactly 11 digits.` });
    else if (tax && !taxIdValid(tax)) f.push({ level: "warning", stepId: "personal", message: `${n}: the tax ID's check digit does not match – please double-check it.` });
    const iban = String(a[`${p}.iban`] ?? "").replace(/\s/g, "").toUpperCase();
    if (iban && !ibanValid(iban)) f.push({ level: "error", stepId: "bank", message: `${n}: the IBAN checksum is invalid – please double-check it.` });
    const pb = planMonths(a)[p].includes("PB");
    const kinds = (a[`${p}.pbKinds`] ?? []) as string[];
    if (pb && Array.isArray(kinds) && kinds.includes("none")) f.push({ level: "error", stepId: "partnerBonus", message: `${n}: partnership bonus planned but 'not working' selected – the bonus requires 24–32 h/week.` });
    const pbH = Number(a[`${p}.pbHours`] || 0);
    if (pb && pbH && (pbH < 24 || pbH > 32)) f.push({ level: "error", stepId: "partnerBonus", message: `${n}: ${pbH} h/week entered for the partnership bonus – must be between 24 and 32.` });
    const wh = Number(a[`${p}.workAfterHours`] || 0);
    if (wh > 32) f.push({ level: "error", stepId: "workAfter", message: `${n}: ${wh} h/week – Elterngeld is only possible with at most 32 h/week.`, rule: "§ 1 Abs. 6 BEEG" });
    const pm = planMonths(a)[p];
    const hoursPlanned = planHours(a)[p].some((h, lm) => h > 0 && pm[lm] && pm[lm] !== "PB");
    if (hoursPlanned && a[`${p}.workAfterAny`] === "no") f.push({ level: "warning", stepId: "workAfter", message: `${n}: working hours are entered in the month planner, but field 13 says you will not work.` });
    if (a[`${p}.workAfterAny`] === "yes" && a[`${p}.incomeBefore`] !== "none" && a[`${p}.afterEmployed`] !== "yes" && a[`${p}.afterSelf`] !== "yes")
      f.push({ level: "warning", stepId: "annexAfter", message: `${n}: you will work after the birth – also answer 'Yes' in the income declaration (part C) for the type of income.` });
    if (a[`${p}.incomeBefore`] === "none" && a[`${p}.occupationType`] === "job")
      f.push({ level: "warning", stepId: "income", message: `${n}: an occupation is given but 'no earned income before the birth' is selected. If you earned anything in the 12 months before the birth (even a mini job), declaring it usually increases Elterngeld above the 300 € minimum.` });
    const since = String(a[`${p}.workAfterSince`] ?? "");
    if (b && since && lmOfDate(birth, since) === 0) f.push({ level: "warning", stepId: "workAfter", message: `${n}: work start date is before the birth.` });
    if (a[`${p}.signDate`] && b && String(a[`${p}.signDate`]) < birth) f.push({ level: "warning", stepId: "declaration", message: `${n}: the signature date is before the child's birth – the application can only be submitted after the birth.` });
  }

  const mother = a["setup.birthParent"];
  const mat = (a["household.maternity"] ?? []) as string[];
  if (Array.isArray(mat) && mat.includes("none") && mat.length > 1) f.push({ level: "error", stepId: "household", message: "Maternity benefits: 'no maternity benefit' is combined with another benefit." });
  if ((mother === "A" || mother === "B") && ps.includes(mother) && a[`${mother}.insurance`] === "statutory" && a[`${mother}.incomeBefore`] === "employed" && Array.isArray(mat) && mat.includes("none"))
    f.push({ level: "warning", stepId: "household", message: "Employed mothers with statutory insurance usually receive Mutterschaftsgeld plus the employer supplement – please check field 7." });
  if (a["child.premature"] === "yes" && a["child.dueDate"] && b) {
    const weeks = (Date.parse(String(a["child.dueDate"])) - b.getTime()) / (7 * 86400000);
    const claimed = Number(a["child.prematureWeeks"] || 0);
    if (weeks < 6) f.push({ level: "error", stepId: "child", message: `Due date is only ${weeks.toFixed(1)} weeks after the birth – 'very early birth' requires at least 6 weeks.` });
    else if (claimed && weeks < claimed) f.push({ level: "error", stepId: "child", message: `You selected ${claimed} weeks early, but the dates give ${weeks.toFixed(1)} weeks.` });
  }
  if (ps.length === 1 && a["setup.singleParent"] !== "yes" && a["setup.nameB"] && !a["B.lastName"])
    f.push({ level: "error", stepId: "otherParent", message: "Section 5a: the other parent's details are required." });
  return f;
}

export function ibanValid(iban: string): boolean {
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban)) return false;
  const re = iban.slice(4) + iban.slice(0, 4);
  const digits = re.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let rem = 0;
  for (const ch of digits) rem = (rem * 10 + Number(ch)) % 97;
  return rem === 1;
}

export const ALL_DOC_TYPES = STEPS.flatMap((s) => (s.docs ?? []).map((d) => ({ id: d.id, label: d.label })));
