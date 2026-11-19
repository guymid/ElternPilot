import { buildSteps, parentName } from "./engine";
import { checklist, consistencyChecks, type UploadedDoc } from "./checks";
import { deadline, fmtDE, parseDate } from "./planner";
import type { Answers, StepInstance } from "./types";

/**
 * Orientation layer on top of the rules engine: groups the steps into phases (wizard sidebar)
 * and the phases into the four-stage journey shown in the header. Pure functions, no UI.
 */
export const PHASES = [
  { id: "family", title: "Your family", steps: ["setup", "child", "household"] },
  { id: "you", title: "About you", steps: ["personal", "relationship", "otherParent", "residence", "insurance"] },
  { id: "income", title: "Income & work", steps: ["income", "annexShift", "annexEmployment", "workAfter", "annexAfter"] },
  { id: "months", title: "Months & payment", steps: ["bank", "plan", "partnerBonus"] },
  { id: "finish", title: "Sign & review", steps: ["declaration", "review"] },
] as const;

export type PhaseId = (typeof PHASES)[number]["id"];

export function phaseOf(stepId: string): (typeof PHASES)[number] {
  return PHASES.find((p) => (p.steps as readonly string[]).includes(stepId)) ?? PHASES[PHASES.length - 1];
}

export interface PhaseStatus {
  id: PhaseId;
  title: string;
  index: number; // 0-based
  steps: StepInstance[]; // visible steps only
  skipped: StepInstance[];
  done: number;
  total: number; // the review step is not counted
  missingFields: number;
}

export function phaseStatus(steps: StepInstance[]): PhaseStatus[] {
  return PHASES.map((ph, index) => {
    const mine = steps.filter((s) => phaseOf(s.step.id).id === ph.id);
    const visible = mine.filter((s) => s.visible);
    const counted = visible.filter((s) => s.step.custom !== "review");
    return {
      id: ph.id,
      title: ph.title,
      index,
      steps: visible,
      skipped: mine.filter((s) => !s.visible),
      done: counted.filter((s) => s.complete).length,
      total: counted.length,
      missingFields: counted.reduce((n, s) => n + s.missing.length, 0),
    };
  });
}

/** Display name of a step instance, e.g. "Income before the birth (Anna)". */
export function stepLabel(a: Answers, inst: StepInstance): string {
  return inst.parent ? `${inst.step.title} (${parentName(a, inst.parent)})` : inst.step.title;
}

// ---------------------------------------------------------------------------
// Journey: Documents → Fill in → Plan months → Review & PDF
// ---------------------------------------------------------------------------
export type JourneyId = "fill" | "plan" | "documents" | "review";
export type JourneyState = "done" | "active" | "todo" | "attention";

export interface JourneyStage {
  id: JourneyId;
  n: number;
  title: string;
  state: "done" | "todo" | "attention";
  detail: string; // short status text, e.g. "3 fields missing"
}

const PLAN_STEPS = new Set(["plan", "partnerBonus"]);

/**
 * `begun` = the user has got past the welcome screen (opened the Documents page or uploaded something). Until then the
 * review stage reports no errors: a user who has not entered anything yet would only see a wall of "missing" problems.
 */
export function journey(a: Answers, uploads: UploadedDoc[] = [], begun = true): JourneyStage[] {
  const steps = buildSteps(a).filter((s) => s.visible);
  const fill = steps.filter((s) => !PLAN_STEPS.has(s.step.id) && s.step.custom !== "review");
  const plan = steps.filter((s) => PLAN_STEPS.has(s.step.id));
  const fillMissing = fill.reduce((n, s) => n + s.missing.length, 0);
  const planMissing = plan.reduce((n, s) => n + s.missing.length, 0);
  const docs = checklist(a, uploads);
  const docsDone = docs.filter((d) => d.uploaded).length;
  const errors = begun ? consistencyChecks(a).filter((f) => f.level === "error").length : 0;
  const started = Object.keys(a).length > 0;
  return [
    {
      id: "documents",
      n: 1,
      title: "Documents",
      state: docs.length && docsDone === docs.length ? "done" : "todo",
      detail: docs.length ? `${docsDone}/${docs.length} uploaded` : uploads.length ? `${uploads.length} uploaded` : started ? "none needed yet" : "upload what you have",
    },
    {
      id: "fill",
      n: 2,
      title: "Fill in",
      state: fillMissing === 0 ? "done" : "todo",
      detail: fillMissing === 0 ? "complete" : `${fill.filter((s) => s.complete).length}/${fill.length} steps`,
    },
    {
      id: "plan",
      n: 3,
      title: "Plan months",
      state: planMissing === 0 && plan.length ? "done" : "todo",
      detail: planMissing === 0 && plan.length ? "planned" : "not planned yet",
    },
    {
      id: "review",
      n: 4,
      title: "Review & PDF",
      state: errors ? "attention" : fillMissing + planMissing === 0 ? "done" : "todo",
      detail: errors ? `${errors} to fix` : fillMissing + planMissing === 0 ? "ready to print" : "after the other steps",
    },
  ];
}

/** Which journey stage the user is looking at right now. */
export function activeStage(tab: string, currentStepId?: string): JourneyId | null {
  if (tab === "documents") return "documents";
  if (tab !== "form") return null;
  if (currentStepId && PLAN_STEPS.has(currentStepId)) return "plan";
  if (currentStepId === "review") return "review";
  return "fill";
}

// ---------------------------------------------------------------------------
// Deadline for full payment (retroactive payment covers only 3 months of life)
// ---------------------------------------------------------------------------
export interface DeadlineInfo {
  date: string; // ISO
  label: string; // DD.MM.YYYY
  daysLeft: number;
  lostMonths: number[];
  level: "info" | "soon" | "urgent" | "lost";
}

export function deadlineInfo(a: Answers, today = new Date()): DeadlineInfo | null {
  const dl = deadline(a, today);
  if (!dl || dl.beforeBirth || !dl.deadlineForLM1) return null;
  const end = parseDate(dl.deadlineForLM1)!;
  const t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const daysLeft = Math.round((end.getTime() - t) / 86400000);
  const level = dl.lostPlannedMonths.length ? "lost" : daysLeft < 0 ? "info" : daysLeft <= 14 ? "urgent" : daysLeft <= 45 ? "soon" : "info";
  return { date: dl.deadlineForLM1, label: fmtDE(dl.deadlineForLM1), daysLeft, lostMonths: dl.lostPlannedMonths, level };
}
