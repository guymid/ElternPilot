// AUTO-FILL with PROVENANCE.
// Every form field can get its value from several places: the user's own typing, values read from uploaded
// documents (extraction proposals), or answers already given elsewhere in the form (e.g. the other parent's
// address). This module collects those CANDIDATES per field, pre-fills empty fields when exactly one
// trustworthy candidate exists, records where each value came from (answerMeta), and leaves the choice to the
// user when several different values are known.
// Pure TypeScript: runs on the server (after every state update) and in the browser (instant feedback).
import { buildSteps, findField, isEmpty, isFieldVisible, parentName, fieldKey } from "./engine";
import type { Answers, FieldDef, ParentKey } from "./types";

export type OriginKind = "upload" | "copied" | "agent" | "you" | "demo";

export interface FieldOrigin {
  kind: OriginKind;
  label: string; // human readable, e.g. "From “payslip.pdf”"
  sourceId?: string; // copied: the source field key
  uploadIds?: string[]; // upload: the documents the value was read from
  at?: string;
}

export interface Candidate {
  value: unknown;
  kind: "upload" | "copied";
  label: string;
  sourceId?: string;
  uploadIds?: string[];
  confidence: number;
}

type ProposalLike = { id: string; key: string; value: unknown; status: string; origin: string; sources: string[]; confidence?: number };
type StateLike = { answers: Answers; proposals: ProposalLike[]; uploads: { id: string; filename: string }[]; answerMeta?: Record<string, FieldOrigin> };

/** Values with at least this extraction confidence may be pre-filled without asking. */
export const AUTO_CONFIDENCE = 0.8;

// ------------------------------------------------------------------ value helpers
export function parseNumber(value: unknown): number {
  if (typeof value === "number") return value;
  let s = String(value).replace(/[^\d.,-]/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", "."); // German 2.992,87
  else if ((s.match(/\./g) ?? []).length > 1 || /^\d{1,3}\.\d{3}$/.test(s)) s = s.replace(/\./g, ""); // 12.500
  return Number(s);
}

/** Coerce a raw value (from the LLM or a document) into the field's storage format. */
export function normalizeValue(f: FieldDef, value: unknown): { ok: true; value: unknown } | { ok: false; error: string } {
  if (f.type === "select") {
    const v = String(value);
    const opt = f.options?.find((o) => o.value === v || o.label.toLowerCase() === v.toLowerCase());
    return opt ? { ok: true, value: opt.value } : { ok: false, error: `invalid option "${v}" – allowed: ${f.options?.map((o) => o.value).join(", ")}` };
  }
  if (f.type === "multiselect") {
    const arr = Array.isArray(value) ? value.map(String) : String(value).split(",").map((s) => s.trim());
    const bad = arr.filter((x) => !f.options?.some((o) => o.value === x));
    return bad.length ? { ok: false, error: `invalid options ${bad.join(", ")}` } : { ok: true, value: arr };
  }
  if (f.type === "date") {
    const s = String(value);
    const de = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s);
    const iso = de ? `${de[3]}-${de[2].padStart(2, "0")}-${de[1].padStart(2, "0")}` : s;
    return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? { ok: true, value: iso } : { ok: false, error: "date must be YYYY-MM-DD" };
  }
  if (f.type === "number") {
    const n = parseNumber(value);
    return Number.isFinite(n) ? { ok: true, value: n } : { ok: false, error: "not a number" };
  }
  if (f.type === "taxid") {
    const d = String(value).replace(/\D/g, "");
    return d.length === 11 ? { ok: true, value: d } : { ok: false, error: "tax ID must have 11 digits" };
  }
  if (f.type === "iban") return { ok: true, value: String(value).replace(/\s/g, "").toUpperCase() };
  if (f.type === "siblings") return Array.isArray(value) ? { ok: true, value } : { ok: false, error: "siblings must be a list of {name, birthDate, disabilityDegree}" };
  return { ok: true, value: String(value).trim() };
}

/** Comparison key: "DE75 5006…" equals "de7550 06…", 2992.87 equals "2992,87". */
export function sameValue(a: unknown, b: unknown): boolean {
  return norm(a) === norm(b);
}
function norm(v: unknown): string {
  if (v === undefined || v === null) return "";
  if (Array.isArray(v)) return v.map(norm).sort().join("|");
  if (typeof v === "number") return v.toFixed(2);
  if (typeof v === "object") return JSON.stringify(v);
  const s = String(v);
  if (/^-?[\d.,]+$/.test(s.trim()) && /\d/.test(s)) {
    const n = parseNumber(s);
    if (Number.isFinite(n)) return n.toFixed(2);
  }
  return s.toLowerCase().replace(/[\s.,;:\-–/()]/g, "");
}

export function displayValue(f: FieldDef | undefined, v: unknown): string {
  if (isEmpty(v)) return "–";
  if (f?.type === "select") return f.options?.find((o) => o.value === v)?.label ?? String(v);
  if (f?.type === "multiselect" && Array.isArray(v)) return v.map((x) => f.options?.find((o) => o.value === x)?.label ?? x).join(", ");
  if (f?.type === "number" && typeof v === "number") return v.toLocaleString("de-DE");
  if (f?.type === "date") {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v));
    if (m) return `${m[3]}.${m[2]}.${m[1]}`;
  }
  if (Array.isArray(v)) return v.map((x) => (typeof x === "object" ? Object.values(x as object).filter(Boolean).join(" ") : String(x))).join("; ");
  return String(v);
}

// ------------------------------------------------------------------ copy rules (answers known elsewhere)
type Rule = { target: string; source: string[]; value: (a: Answers) => unknown; label: (a: Answers) => string };
const str = (a: Answers, k: string) => (typeof a[k] === "string" ? (a[k] as string).trim() : a[k] === undefined || a[k] === null ? "" : String(a[k]));
const town = (pc: string) => pc.replace(/^\s*\d{4,5}\s*/, "").trim();

const RULES: Rule[] = (() => {
  const r: Rule[] = [];
  for (const p of ["A", "B"] as ParentKey[]) {
    const o: ParentKey = p === "A" ? "B" : "A";
    const n = (a: Answers) => parentName(a, p);
    r.push({ target: `${p}.firstNames`, source: [`setup.name${p}`], value: (a) => str(a, `setup.name${p}`), label: () => "From your answer in “Getting started”" });
    // same household → same address; parents who are married to each other share the marital status
    r.push({ target: `${o}.street`, source: [`${p}.street`], value: (a) => str(a, `${p}.street`), label: (a) => `Copied from ${n(a)}'s address` });
    r.push({ target: `${o}.postcodeCity`, source: [`${p}.postcodeCity`], value: (a) => str(a, `${p}.postcodeCity`), label: (a) => `Copied from ${n(a)}'s address` });
    r.push({
      target: `${o}.maritalStatus`,
      source: [`${p}.maritalStatus`],
      value: (a) => (["married", "cohabiting"].includes(str(a, `${p}.maritalStatus`)) ? str(a, `${p}.maritalStatus`) : ""),
      label: (a) => `Copied from ${n(a)}'s answer`,
    });
    r.push({ target: `${o}.maritalSince`, source: [`${p}.maritalSince`], value: (a) => (str(a, `${p}.maritalStatus`) === "married" ? str(a, `${p}.maritalSince`) : ""), label: (a) => `Copied from ${n(a)}'s answer` });
    r.push({ target: `${o}.childrenInHousehold`, source: [`${p}.childrenInHousehold`], value: (a) => a[`${p}.childrenInHousehold`], label: (a) => `Copied from ${n(a)}'s answer (same household)` });
    r.push({ target: "child.lastName", source: [`${p}.lastName`], value: (a) => str(a, `${p}.lastName`), label: (a) => `Same as ${n(a)}'s last name` });
    r.push({
      target: "child.address",
      source: [`${p}.street`, `${p}.postcodeCity`],
      value: (a) => (str(a, `${p}.street`) && str(a, `${p}.postcodeCity`) ? `${str(a, `${p}.street`)}, ${str(a, `${p}.postcodeCity`)}` : ""),
      label: (a) => `${n(a)}'s address`,
    });
    r.push({ target: `${p}.signPlace`, source: [`${p}.postcodeCity`], value: (a) => town(str(a, `${p}.postcodeCity`)), label: () => "Town from your address" });
  }
  return r;
})();

// ------------------------------------------------------------------ candidates
/** Keys of all fields that are currently shown somewhere in the wizard. */
export function visibleFieldKeys(a: Answers): Set<string> {
  const keys = new Set<string>();
  for (const inst of buildSteps(a)) {
    if (!inst.visible) continue;
    for (const f of inst.step.fields) if (isFieldVisible(inst.step, f, a, inst.parent)) keys.add(fieldKey(inst.step, f, inst.parent));
  }
  return keys;
}

export function candidatesByKey(s: StateLike): Map<string, Candidate[]> {
  const out = new Map<string, Candidate[]>();
  const add = (key: string, c: Candidate) => {
    const list = out.get(key) ?? [];
    const same = list.find((x) => x.kind === c.kind && sameValue(x.value, c.value));
    if (same && c.kind === "upload") {
      same.uploadIds = [...new Set([...(same.uploadIds ?? []), ...(c.uploadIds ?? [])])];
      same.confidence = Math.max(same.confidence, c.confidence);
      same.label = same.uploadIds.length > 1 ? `Found in ${same.uploadIds.length} documents` : same.label;
    } else if (!same) list.push(c);
    out.set(key, list);
  };
  const files = new Map(s.uploads.map((u) => [u.id, u.filename]));
  for (const p of s.proposals) {
    if (p.origin !== "extraction" || p.status === "rejected") continue;
    const uploadIds = p.sources.filter((x) => x.startsWith("upload:")).map((x) => x.slice(7)).filter((id) => files.has(id));
    if (!uploadIds.length) continue; // document was deleted
    add(p.key, { value: p.value, kind: "upload", label: `Found in “${files.get(uploadIds[0])}”`, uploadIds, confidence: p.confidence ?? 1 });
  }
  for (const r of RULES) {
    const v = r.value(s.answers);
    if (isEmpty(v)) continue;
    const def = findField(r.target);
    if (!def) continue;
    const n = normalizeValue(def.field, v);
    if (n.ok) add(r.target, { value: n.value, kind: "copied", label: r.label(s.answers), sourceId: r.source[0], confidence: 1 });
  }
  return out;
}

/** The choices to offer for one field: the current value plus every different known value. */
export function choicesFor(s: StateLike, key: string, cands = candidatesByKey(s)): { value: unknown; label: string; origin: FieldOrigin; current: boolean }[] {
  const cur = s.answers[key];
  const meta = s.answerMeta?.[key];
  const list: { value: unknown; label: string; origin: FieldOrigin; current: boolean }[] = [];
  if (!isEmpty(cur)) list.push({ value: cur, label: meta?.label ?? "Your entry", origin: meta ?? { kind: "you", label: "Your entry" }, current: true });
  for (const c of cands.get(key) ?? []) {
    if (list.some((x) => sameValue(x.value, c.value))) continue;
    list.push({ value: c.value, label: c.label, origin: originOf(c), current: false });
  }
  return list;
}

function originOf(c: Candidate): FieldOrigin {
  return { kind: c.kind, label: c.label, sourceId: c.sourceId, uploadIds: c.uploadIds };
}

// ------------------------------------------------------------------ the auto-fill pass
/**
 * Mutates the state: fills EMPTY visible fields that have exactly one high-confidence candidate, keeps copied
 * values in sync with their source, and marks extraction proposals that match the current answer as accepted.
 * Never overwrites a value the user typed or chose, and never refills a field the user cleared.
 */
export function applyAutofill(s: StateLike): string[] {
  const meta = (s.answerMeta ??= {});
  const changed: string[] = [];
  for (let round = 0; round < 4; round++) {
    // values can chain (A.street → B.street → child.address), so repeat until nothing changes
    const vis = visibleFieldKeys(s.answers);
    const cands = candidatesByKey(s);
    let any = false;
    for (const key of vis) {
      const list = cands.get(key) ?? [];
      const m = meta[key];
      const cur = s.answers[key];
      if (m?.kind === "copied") {
        // a copied value follows its source until the user edits it
        const c = list.find((x) => x.kind === "copied" && x.sourceId === m.sourceId);
        if (c && !sameValue(c.value, cur)) {
          s.answers[key] = c.value;
          meta[key] = { ...originOf(c), at: new Date().toISOString() };
          changed.push(key);
          any = true;
        }
        continue;
      }
      if (m || !isEmpty(cur) || !list.length) continue;
      if (list.some((c) => !sameValue(c.value, list[0].value))) continue; // conflicting values → the user chooses
      // the same value from several places: prefer the document as the stated source
      const best = list.find((c) => c.kind === "upload") ?? list[0];
      if (Math.max(...list.map((c) => c.confidence)) < AUTO_CONFIDENCE) continue;
      s.answers[key] = best.value;
      meta[key] = { ...originOf(best), at: new Date().toISOString() };
      changed.push(key);
      any = true;
    }
    if (!any) break;
  }
  // extraction suggestions that are now the field's value need no separate confirmation
  for (const p of s.proposals) if (p.status === "pending" && p.origin === "extraction" && sameValue(p.value, s.answers[p.key])) p.status = "accepted";
  return changed;
}

/** Forget values that came only from a deleted document (unless the user changed them since). */
export function forgetUpload(s: StateLike, uploadId: string) {
  const meta = (s.answerMeta ??= {});
  for (const [key, m] of Object.entries(meta)) {
    if (m.kind !== "upload" || !m.uploadIds?.includes(uploadId)) continue;
    const rest = m.uploadIds.filter((x) => x !== uploadId);
    const name = s.uploads.find((u) => u.id === rest[0])?.filename;
    if (rest.length) meta[key] = { ...m, uploadIds: rest, label: rest.length > 1 ? `Found in ${rest.length} documents` : `Found in “${name ?? "another document"}”` };
    else {
      delete s.answers[key];
      delete meta[key];
    }
  }
  s.proposals = s.proposals.filter((p) => !(p.origin === "extraction" && p.sources.includes(`upload:${uploadId}`)));
}
