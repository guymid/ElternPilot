import { STEPS, STEP_BY_ID } from "./schema";
import type { Answers, Cond, FieldDef, ParentKey, StepDef, StepInstance } from "./types";
import { planMonths } from "./planner";

export function applicants(a: Answers): ParentKey[] {
  return a["setup.applicants"] === "both" ? ["A", "B"] : ["A"];
}

export function parentName(a: Answers, p: ParentKey): string {
  const n = a[`setup.name${p}`];
  return (typeof n === "string" && n.trim()) || (p === "A" ? "Parent 1" : "Parent 2");
}

export const other = (p: ParentKey): ParentKey => (p === "A" ? "B" : "A");

/** Full storage key of a field inside a step instance. */
export function fieldKey(step: StepDef, field: FieldDef, parent?: ParentKey): string {
  if (step.scope === "parent") return `${parent}.${field.id}`;
  return `${step.ns}.${field.id}`;
}

/** Resolve a reference like "P.x", "O.x", "plan.P.hasPB", "child.x". */
export function resolve(ref: string, a: Answers, parent?: ParentKey): unknown {
  const p = parent ?? "A";
  if (ref.startsWith("plan.P.")) {
    const months = planMonths(a)[p];
    const what = ref.slice("plan.P.".length);
    if (what === "hasPB") return months.includes("PB");
    if (what === "hasBEG") return months.includes("BEG");
    if (what === "hasEGP") return months.includes("EGP");
    return undefined;
  }
  if (ref === "P.isBirthParent") return a["setup.birthParent"] === p;
  if (ref.startsWith("P.")) return valueOf(a, `${p}.${ref.slice(2)}`);
  if (ref.startsWith("O.")) return valueOf(a, `${other(p)}.${ref.slice(2)}`);
  return valueOf(a, ref);
}

/** A field's default value; function defaults (e.g. todayISO) are evaluated now. */
export function defaultOf(f: FieldDef): unknown {
  return typeof f.defaultValue === "function" ? (f.defaultValue as () => unknown)() : f.defaultValue;
}

const FIELD_DEFAULTS: Record<string, unknown> = (() => {
  const d: Record<string, unknown> = {};
  for (const s of STEPS)
    for (const f of s.fields)
      if (f.defaultValue !== undefined) {
        if (s.scope === "parent") {
          d[`A.${f.id}`] = f.defaultValue;
          d[`B.${f.id}`] = f.defaultValue;
        } else d[`${s.ns}.${f.id}`] = f.defaultValue;
      }
  return d;
})();

export function valueOf(a: Answers, key: string): unknown {
  const v = a[key];
  if (v === undefined || v === null || v === "") {
    const d = FIELD_DEFAULTS[key];
    return typeof d === "function" ? (d as () => unknown)() : d;
  }
  return v;
}

export function evalCond(c: Cond | undefined, a: Answers, parent?: ParentKey): boolean {
  if (!c) return true;
  if ("all" in c) return c.all.every((x) => evalCond(x, a, parent));
  if ("any" in c) return c.any.some((x) => evalCond(x, a, parent));
  if ("not" in c) return !evalCond(c.not, a, parent);
  const v = resolve(c.f, a, parent);
  if (c.eq !== undefined) return v === c.eq;
  if (c.ne !== undefined) return v !== c.ne && v !== undefined;
  if (c.in) return c.in.includes(v);
  if (c.includes !== undefined) return Array.isArray(v) && v.includes(c.includes);
  if (c.truthy) return Array.isArray(v) ? v.length > 0 : Boolean(v);
  return Boolean(v);
}

/** Human-readable explanation of a condition (for "skipped because …"). */
export function describeCond(c: Cond): string {
  if ("all" in c) return c.all.map(describeCond).join(" AND ");
  if ("any" in c) return c.any.map(describeCond).join(" OR ");
  if ("not" in c) return `NOT (${describeCond(c.not)})`;
  const label = labelForRef(c.f);
  if (c.eq !== undefined) return `${label} = “${String(c.eq)}”`;
  if (c.ne !== undefined) return `${label} ≠ “${String(c.ne)}”`;
  if (c.in) return `${label} is one of ${c.in.map((x) => `“${x}”`).join(", ")}`;
  if (c.includes) return `${label} includes “${c.includes}”`;
  return `${label} is answered`;
}

function labelForRef(ref: string): string {
  const id = ref.split(".").pop()!;
  for (const s of STEPS) for (const f of s.fields) if (f.id === id) return f.label;
  return ref;
}

export function isFieldVisible(step: StepDef, f: FieldDef, a: Answers, parent?: ParentKey) {
  return evalCond(f.when, a, parent);
}

export function isEmpty(v: unknown) {
  return v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
}

export function buildSteps(a: Answers): StepInstance[] {
  const out: StepInstance[] = [];
  const ps = applicants(a);
  for (const step of STEPS) {
    const parents: (ParentKey | undefined)[] = step.scope === "parent" ? ps : [undefined];
    for (const parent of parents) {
      const visible = evalCond(step.when, a, parent);
      const missing: string[] = [];
      if (visible) {
        for (const f of step.fields) {
          if (!f.required || !isFieldVisible(step, f, a, parent)) continue;
          if (isEmpty(valueOf(a, fieldKey(step, f, parent)))) missing.push(f.label);
        }
        if (step.custom === "planner") {
          const pm = planMonths(a);
          for (const p of ps) if (!pm[p].some(Boolean)) missing.push(`Months for ${parentName(a, p)}`);
        }
      }
      out.push({
        key: parent ? `${step.id}@${parent}` : step.id,
        step,
        parent,
        visible,
        skippedBecause: visible ? undefined : step.whenText ?? (step.when ? `Only shown when ${describeCond(step.when)}` : undefined),
        complete: visible && missing.length === 0,
        missing,
      });
    }
  }
  return out;
}

export function progress(a: Answers) {
  const steps = buildSteps(a).filter((s) => s.visible && s.step.custom !== "review");
  const done = steps.filter((s) => s.complete).length;
  return { done, total: steps.length, pct: steps.length ? Math.round((done / steps.length) * 100) : 0 };
}

export function getStep(id: string) {
  return STEP_BY_ID[id];
}

/** Compact, LLM-friendly summary of a step instance with current values. */
export function describeStepForAgent(inst: StepInstance, a: Answers) {
  const { step, parent } = inst;
  return {
    key: inst.key,
    section: step.section,
    title: step.title + (parent ? ` (${parentName(a, parent)})` : ""),
    germanTitle: step.de,
    description: step.description,
    visible: inst.visible,
    skippedBecause: inst.skippedBecause,
    missing: inst.missing,
    fields: step.fields
      .filter((f) => isFieldVisible(step, f, a, parent))
      .map((f) => ({
        key: fieldKey(step, f, parent),
        label: f.label,
        german: f.de,
        type: f.type,
        required: !!f.required,
        options: f.options?.map((o) => `${o.value} = ${o.label}`),
        value: valueOf(a, fieldKey(step, f, parent)),
        help: f.help,
      })),
  };
}

/** Find field definition by full key, e.g. "A.lastName" or "child.birthDate". */
export function findField(key: string): { step: StepDef; field: FieldDef } | undefined {
  const [ns, id] = [key.slice(0, key.indexOf(".")), key.slice(key.indexOf(".") + 1)];
  for (const s of STEPS) {
    const ok = s.scope === "parent" ? ns === "A" || ns === "B" : s.ns === ns;
    if (!ok) continue;
    const f = s.fields.find((x) => x.id === id);
    if (f) return { step: s, field: f };
  }
  // B.* fields of the "otherParent" step overlap parent-scoped keys
  return undefined;
}
