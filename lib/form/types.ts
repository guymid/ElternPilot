// Core types for the ElternPilot form engine.
// The form engine is deterministic: it decides which steps/fields are visible.
// The AI agent never decides branching — it explains, extracts and proposes answers.

export type ParentKey = "A" | "B";

/** A condition in a tiny declarative DSL, so the UI can explain *why* a step was skipped.
 *  Field refs: "child.x", "household.x", "setup.x", "P.x" (current parent), "O.x" (other parent),
 *  "plan.P.hasBEG" etc. (derived values). */
export type Cond =
  | { f: string; eq?: unknown; ne?: unknown; in?: unknown[]; truthy?: boolean; includes?: string }
  | { all: Cond[] }
  | { any: Cond[] }
  | { not: Cond };

export type FieldType =
  | "text"
  | "date"
  | "number"
  | "select"
  | "multiselect"
  | "boolean"
  | "textarea"
  | "iban"
  | "taxid"
  | "siblings";

export interface Option {
  value: string;
  label: string;
  de?: string;
  hint?: string;
}

export interface FieldDef {
  id: string; // local id, e.g. "lastName"; full key is "<scope>.<id>"
  label: string;
  de?: string; // original German label on the paper form
  help?: string;
  type: FieldType;
  options?: Option[];
  required?: boolean;
  when?: Cond;
  placeholder?: string;
  /** Not printed on the PDF — only used for estimates/optimiser. */
  estimateOnly?: boolean;
  /** Pre-filled value. A function is evaluated when the value is needed, e.g. today's date. */
  defaultValue?: unknown;
  /** UI only: fields with the same group are shown under a small subheading. */
  group?: string;
}

export interface DocRule {
  id: string;
  label: string;
  de?: string;
  when?: Cond;
  /** Which parent the document belongs to (parent-scoped steps) */
  perParent?: boolean;
}

export interface SourceLink {
  title: string;
  url: string;
  kind: "law" | "official" | "form" | "community";
}

export interface StepDef {
  id: string;
  section: string; // number on the paper form, e.g. "1", "5a", "Anlage N"
  title: string;
  de: string;
  description: string;
  scope: "setup" | "shared" | "parent";
  /** namespace for shared fields, e.g. "child" or "household" */
  ns?: string;
  fields: FieldDef[];
  when?: Cond;
  whenText?: string; // human explanation shown when skipped
  docs?: DocRule[];
  ragQuery: string;
  sources?: SourceLink[];
  pdfPages?: number[]; // 1-based pages in the official form
  /** special UI renderers */
  custom?: "planner" | "review";
}

export type Answers = Record<string, unknown>;

export interface StepInstance {
  key: string; // e.g. "personal@A" or "child"
  step: StepDef;
  parent?: ParentKey;
  visible: boolean;
  skippedBecause?: string;
  complete: boolean;
  missing: string[];
}
