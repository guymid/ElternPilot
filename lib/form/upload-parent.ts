// Documents uploaded BEFORE the form is filled in: the reader often cannot tell whether a payslip or bank letter
// belongs to parent A or B. Its values are then kept on the upload with "P." keys (e.g. "P.iban") and turned into
// proposals once the parent is known – either automatically, when the name on the document matches a parent's
// first name in the form, or when the user picks the parent on the upload row.
// Pure TypeScript: runs on the server (every state update) and in the browser (instant feedback), so proposal ids
// are deterministic – both sides create the same ones.
import { findField } from "./engine";
import { normalizeValue, sameValue } from "./autofill";
import type { Answers, ParentKey } from "./types";

export type ExtractedField = { key: string; label: string; value: string; confidence: number };

type UploadLike = { id: string; filename: string; parent?: ParentKey; personName?: string; extracted?: Record<string, unknown>; security?: { blocked: boolean } };
type ProposalLike = { id: string; key: string; label: string; value: unknown; reason: string; sources: string[]; status: "pending" | "accepted" | "rejected"; createdAt: string; origin: "agent" | "extraction"; confidence?: number };
type StateLike = { answers: Answers; uploads: UploadLike[]; proposals: ProposalLike[] };
type NewProposal = Omit<ProposalLike, "id" | "status" | "createdAt">;

/** Extracted values below this confidence are not proposed at all. */
export const MIN_PROPOSAL_CONFIDENCE = 0.5;

const fieldsOf = (u: UploadLike) => ((u.extracted?.fields ?? []) as ExtractedField[]).filter((f) => f && typeof f.key === "string");

/**
 * The parent's first name as the document gives it: the extracted first names, else the person's name on the document
 * without the extracted last name (or simply its first word). Fills "Who is applying?" when the user has not typed it yet.
 */
function firstNameOf(u: UploadLike, parent: ParentKey): ExtractedField | null {
  const fields = fieldsOf(u);
  const own = (k: string) => fields.find((f) => f.key === `P.${k}` || f.key === `${parent}.${k}`);
  const first = own("firstNames");
  if (first?.value.trim()) return { ...first, key: `setup.name${parent}` };
  let name = (u.personName ?? "").trim();
  if (!name) return null;
  if (name.includes(",")) name = name.slice(name.indexOf(",") + 1).trim(); // "Middleton, Eva"
  const last = own("lastName")?.value.trim();
  const rest = last && name.toLowerCase().endsWith(last.toLowerCase()) ? name.slice(0, -last.length).trim() : name.split(/\s+/)[0];
  return rest ? { key: `setup.name${parent}`, label: "", value: rest, confidence: 0.9 } : null;
}

/** Proposals for an upload's extracted values. "P." values are included only once `parent` is known. */
export function extractionProposals(u: UploadLike, parent: ParentKey | undefined): NewProposal[] {
  const name = parent ? firstNameOf(u, parent) : null;
  return [...fieldsOf(u), ...(name ? [name] : [])]
    .filter((f) => f.confidence >= MIN_PROPOSAL_CONFIDENCE && (!f.key.startsWith("P.") || parent))
    .flatMap((f) => {
      const key = f.key.startsWith("P.") ? `${parent}.${f.key.slice(2)}` : f.key;
      const def = findField(key);
      const n = def ? normalizeValue(def.field, f.value) : null;
      return n?.ok ? [{ key, label: def!.field.label, value: n.value, confidence: f.confidence, reason: `Read from “${u.filename}” (confidence ${Math.round(f.confidence * 100)} %)`, sources: [`upload:${u.id}`], origin: "extraction" as const }] : [];
    });
}

/** True while the upload holds values that wait for the user (or a name match) to say whose document it is. */
export function needsParent(u: UploadLike): boolean {
  return !u.parent && !u.security?.blocked && fieldsOf(u).some((f) => f.key.startsWith("P.") && f.confidence >= MIN_PROPOSAL_CONFIDENCE);
}

const tokens = (s: unknown) => (typeof s === "string" ? s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").split(/[^a-z]+/).filter((t) => t.length > 1) : []);

/** The parent whose first name appears in `personName` – only when exactly one parent matches. */
export function matchParent(a: Answers, personName: string | undefined): ParentKey | null {
  const name = new Set(tokens(personName));
  if (!name.size) return null;
  const hits = (["A", "B"] as ParentKey[]).filter((p) => [...tokens(a[`setup.name${p}`]), ...tokens(a[`${p}.firstNames`])].some((t) => name.has(t)));
  return hits.length === 1 ? hits[0] : null;
}

/** Say whose document an upload is, and propose its waiting "P." values for that parent. Mutates the state. */
export function assignUploadParent(s: StateLike, uploadId: string, parent: ParentKey) {
  const u = s.uploads.find((x) => x.id === uploadId);
  if (!u || u.security?.blocked) return;
  const had = u.parent;
  u.parent = parent;
  if (had === parent) return;
  // values proposed for the previously chosen parent go away (unless already accepted)
  if (had) s.proposals = s.proposals.filter((p) => !(p.id.startsWith(`prop_${u.id}_`) && p.status !== "accepted"));
  const at = new Date().toISOString();
  // only the values that waited for the parent (the others were proposed at upload time)
  const waited = (key: string) => key === `setup.name${parent}` || fieldsOf(u).some((f) => f.key === `P.${key.slice(2)}`);
  for (const it of extractionProposals(u, parent).filter((p) => waited(p.key))) {
    const id = `prop_${u.id}_${it.key}`; // deterministic: the browser and the server create the same proposal
    if (s.proposals.some((p) => p.id === id || (p.key === it.key && p.origin === "extraction" && p.status === "pending" && sameValue(p.value, it.value)))) continue;
    s.proposals.push({ ...it, id, status: "pending", createdAt: at });
  }
}

/** Assign every waiting upload whose name on the document matches exactly one parent. Mutates the state. */
export function matchUploadParents(s: StateLike) {
  for (const u of s.uploads) {
    if (!needsParent(u)) continue;
    const p = matchParent(s.answers, u.personName);
    if (p) assignUploadParent(s, u.id, p);
  }
}
