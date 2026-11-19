// Reversible pseudonymisation of personal data at the LLM boundary.
//
//   user data ──pseudonymize()──▶ "[NAME_1] [SURNAME_1], IBAN [IBAN_1]" ──▶ LLM provider
//   screen    ◀──restore()──────  "[NAME_1] can apply for …"            ◀── LLM output
//
// The vault (placeholder ↔ real value) only ever lives in our server process; the provider sees placeholders.
// Two detectors fill it:
//   1. KNOWN values from the user's own answers (names, dates of birth, street, tax ID, IBAN, insurance number, …),
//      numbered in a fixed order so the same person gets the same placeholder in every run.
//   2. PATTERNS in free text (chat messages, memory notes, document text): IBAN, e-mail, phone, Steuer-ID,
//      health-insurance number. A regex cannot recognise a name it has never seen ("my mother Gisela") – that
//      would need a local NER model; names the user typed into the form ARE caught.
// Kept on purpose (needed for the task, weak identifiers on their own): the child's date of birth (all month
// planning depends on it), postcode/town (office lookup), income figures (the estimate).
import type { Answers } from "../form/types";

export const PII_KINDS = ["NAME", "SURNAME", "DOB", "ADDRESS", "IBAN", "TAXID", "INSURANCE", "EMAIL", "PHONE"] as const;
export type PiiKind = (typeof PII_KINDS)[number];

/**
 * Switched OFF by default for now: placeholders made the document reader treat IBANs and tax IDs as redacted, and
 * names could not be matched to a parent. Re-enable (ELTERNPILOT_PSEUDONYMIZE=1) once documents are processed
 * locally / privately.
 */
export const pseudonymizationEnabled = () => process.env.ELTERNPILOT_PSEUDONYMIZE === "1";

const LETTER_OR_DIGIT = "\\p{L}\\p{N}";
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const compact = (s: string) => s.replace(/[\s./-]/g, "").toLowerCase();

/** Pattern detectors for personal data in free text. */
const PATTERNS: { kind: PiiKind; re: RegExp; ok?: (m: string) => boolean }[] = [
  { kind: "EMAIL", re: /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g },
  { kind: "IBAN", re: /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,4})?\b/g },
  { kind: "INSURANCE", re: /\b[A-Z]\d{9}\b/g },
  { kind: "TAXID", re: /\b[1-9]\d(?: ?\d{3}){3}\b/g, ok: (m) => m.replace(/\D/g, "").length === 11 },
  { kind: "PHONE", re: /(?:\+49|0049|\b0)[ /-]?[1-9][\d /-]{5,16}\d\b/g, ok: (m) => m.replace(/\D/g, "").length >= 8 && !/^\d{4}-\d{2}-\d{2}/.test(m) },
];

/** Answer keys that hold personal data, in a fixed order (stable placeholder numbers). Field keys: lib/form/schema.ts */
const KNOWN_FIELDS: { key: string; kind: PiiKind; split?: boolean }[] = [
  ...["A", "B"].flatMap((p) => [
    { key: `setup.name${p}`, kind: "NAME" as PiiKind, split: true },
    { key: `${p}.firstNames`, kind: "NAME" as PiiKind, split: true },
    { key: `${p}.lastName`, kind: "SURNAME" as PiiKind, split: true },
  ]),
  { key: "child.firstNames", kind: "NAME", split: true },
  { key: "child.lastName", kind: "SURNAME", split: true },
  ...["A", "B"].flatMap((p) => [
    { key: `${p}.birthDate`, kind: "DOB" as PiiKind },
    { key: `${p}.street`, kind: "ADDRESS" as PiiKind },
    { key: `${p}.taxId`, kind: "TAXID" as PiiKind },
    { key: `${p}.insuranceNumber`, kind: "INSURANCE" as PiiKind },
    { key: `${p}.iban`, kind: "IBAN" as PiiKind },
    { key: `${p}.accountHolder`, kind: "NAME" as PiiKind, split: true },
  ]),
];

/** Words that are never treated as names even if typed into a name field (defaults and very common words). */
const NOT_NAMES = new Set(["parent", "the", "and", "und", "von", "van", "der", "de", "den", "zu", "mother", "father", "mutter", "vater"]);

interface Entry {
  placeholder: string;
  kind: PiiKind;
  value: string;
  re: RegExp;
}

export interface PiiEntity {
  placeholder: string;
  kind: PiiKind;
  value: string;
  source: "answers" | "detected";
}

export class Pseudonymizer {
  private entries: Entry[] = [];
  private byNorm = new Map<string, Entry>();
  private byPlaceholder = new Map<string, Entry>();
  private counters: Partial<Record<PiiKind, number>> = {};
  private sources = new Map<string, PiiEntity["source"]>();
  /** How often each placeholder was substituted in outgoing text (for the trace). */
  readonly hits = new Map<string, number>();

  constructor(readonly enabled = true) {}

  add(kind: PiiKind, raw: string, source: PiiEntity["source"]): void {
    const value = raw.trim();
    if (value.length < 2) return;
    const isName = kind === "NAME" || kind === "SURNAME";
    if (isName && (NOT_NAMES.has(value.toLowerCase()) || !/\p{L}{2}/u.test(value))) return;
    const norm = isName || kind === "ADDRESS" || kind === "EMAIL" ? value.toLowerCase() : compact(value);
    if (this.byNorm.has(norm)) return; // also stops "Muster" from being both a NAME and a SURNAME
    const n = (this.counters[kind] = (this.counters[kind] ?? 0) + 1);
    const placeholder = `[${kind}_${n}]`;
    let pattern: string;
    if (kind === "DOB") pattern = dateVariants(value).map(escapeRe).join("|");
    else if (["IBAN", "TAXID", "INSURANCE", "PHONE"].includes(kind))
      pattern = [...compact(value)].map(escapeRe).join("[\\s./-]?"); // matches any spacing of the same digits
    else pattern = value.split(/\s+/).map(escapeRe).join("\\s+");
    // Unicode-aware word boundaries; a trailing genitive "s" is allowed and kept ("Annas Gehalt" → "[NAME_1]s Gehalt").
    const tail = isName ? `(?=s?(?![${LETTER_OR_DIGIT}]))` : `(?![${LETTER_OR_DIGIT}])`;
    const re = new RegExp(`(?<![${LETTER_OR_DIGIT}])(?:${pattern})${tail}`, "giu");
    const e: Entry = { placeholder, kind, value, re };
    this.entries.push(e);
    this.byNorm.set(norm, e);
    this.byPlaceholder.set(placeholder, e);
    this.sources.set(placeholder, source);
    // longest values first, so "Anna-Lena" is replaced before "Anna"
    this.entries.sort((a, b) => b.value.length - a.value.length);
  }

  /** Replace personal data with placeholders. Also learns new values found by the pattern detectors. */
  pseudonymize(text: string): string {
    if (!this.enabled || !text) return text;
    for (const p of PATTERNS) for (const m of text.matchAll(p.re)) if (!p.ok || p.ok(m[0])) this.add(p.kind, m[0], "detected");
    let out = text;
    for (const e of this.entries) {
      out = out.replace(e.re, () => {
        this.hits.set(e.placeholder, (this.hits.get(e.placeholder) ?? 0) + 1);
        return e.placeholder;
      });
    }
    return out;
  }

  /** Pseudonymize every string inside a JSON-like value. */
  pseudonymizeDeep<T>(v: T): T {
    return mapStrings(v, (s) => this.pseudonymize(s));
  }

  /** Put the real values back. Tolerates a model that dropped the brackets ("NAME_1") or changed the case. */
  restore(text: string): string {
    if (!this.enabled || !text || !this.entries.length) return text;
    return text.replace(/\[?\b(NAME|SURNAME|DOB|ADDRESS|IBAN|TAXID|INSURANCE|EMAIL|PHONE)_(\d+)\b\]?/gi, (m, kind: string, n: string) => {
      const e = this.byPlaceholder.get(`[${kind.toUpperCase()}_${n}]`);
      return e ? e.value : m;
    });
  }

  restoreDeep<T>(v: T): T {
    return mapStrings(v, (s) => this.restore(s));
  }

  /** The vault, for the trace (stays on our server – the user's own data). */
  entities(): PiiEntity[] {
    return [...this.byPlaceholder.values()].map((e) => ({ placeholder: e.placeholder, kind: e.kind, value: e.value, source: this.sources.get(e.placeholder)! }));
  }
}

function mapStrings<T>(v: T, f: (s: string) => string): T {
  if (typeof v === "string") return f(v) as T;
  if (Array.isArray(v)) return v.map((x) => mapStrings(x, f)) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapStrings(x, f)])) as T;
  return v;
}

/** 1991-03-08 → also 08.03.1991 and 8.3.1991, the ways a date appears in German text. */
function dateVariants(iso: string): string[] {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return [iso];
  const [, y, mo, d] = m;
  return [...new Set([iso, `${d}.${mo}.${y}`, `${Number(d)}.${Number(mo)}.${y}`])];
}

/** A pseudonymizer pre-loaded with the personal data in the user's answers. */
export function pseudonymizerFor(answers: Answers): Pseudonymizer {
  const p = new Pseudonymizer(pseudonymizationEnabled());
  for (const f of KNOWN_FIELDS) {
    const v = answers[f.key];
    if (typeof v !== "string" || !v.trim()) continue;
    if (f.split) for (const part of v.split(/[\s,]+/)) p.add(f.kind, part, "answers");
    else p.add(f.kind, v, "answers");
  }
  return p;
}
