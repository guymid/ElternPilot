// PRIVATE, user-specific storage (gitignored .data/). Kept strictly separate from the public RAG index.
// One folder per (demo) login name – .data/users/<slug>/ – see lib/store/session.ts:
//   state.json   – answers, pending AI proposals, uploads, chat history, current step
//   memory.json  – the user's private "memory" (facts with embeddings → private RAG)
//   uploads/     – uploaded documents
//   traces.jsonl – agent traces (for the Agent Trace tab)
import { promises as fs } from "fs";
import path from "path";
import { PATHS } from "../config";
import { dot, embed } from "../rag/embed";
import type { Answers, ParentKey } from "../form/types";
import { applyAutofill, sameValue, type FieldOrigin } from "../form/autofill";
import { matchUploadParents } from "../form/upload-parent";
import { currentUserName, GUEST, userSlug } from "./session";
import { pseudonymizerFor } from "../privacy/pii";

export interface Proposal {
  id: string;
  key: string; // field key, e.g. "A.lastName"
  label: string;
  value: unknown;
  reason: string;
  sources: string[]; // chunk ids or "upload:<id>" or "memory:<id>"
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  origin: "agent" | "extraction";
  confidence?: number; // extraction only (0–1)
}

export interface Upload {
  id: string;
  filename: string;
  storedAs: string;
  mime: string;
  size: number;
  parent?: ParentKey;
  /** Name of the adult the document is about, as read by the extractor – used to match it to a parent later. */
  personName?: string;
  docType?: string; // checklist doc id
  extracted?: Record<string, unknown>;
  summary?: string;
  /** Prompt-injection scan of the document. Blocked documents create no proposals and no memory. */
  security?: { blocked: boolean; reasons: string[]; quotes: string[] };
  createdAt: string;
}

export interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  runId?: string;
  citations?: Record<string, { title: string; url: string; kind: string; section?: string }>;
  /** Model routing (lib/agent/router.ts): which route/model produced this answer. */
  route?: "fast" | "standard" | "strong";
  model?: string;
  /** LLM-as-judge verdict on an assistant answer (see lib/agent/judge.ts). */
  judge?: {
    verdict: "grounded" | "partly" | "unsupported";
    issues: { quote: string; type: "unsupported" | "contradicted" | "wrong_citation"; explanation: string }[];
    summary: string;
    model: string;
    cost: number;
    ms: number;
  };
  /** User rating of an assistant answer (also written to the trace, which survives "Clear chat"). */
  feedback?: { rating: "up" | "down"; comment?: string; at: string };
  at: string;
}

export interface UserState {
  answers: Answers;
  /** Where each answer came from (document, copied from another answer, ElternPilot, typed by the user). */
  answerMeta: Record<string, FieldOrigin>;
  proposals: Proposal[];
  uploads: Upload[];
  chat: ChatMsg[];
  currentStep?: string;
  /** Wizard steps the user has opened, plus pages such as "page:documents" (cleared with everything else when a new application is started). */
  visitedSteps?: string[];
  updatedAt: string;
}

const USERS_DIR = () => path.join(PATHS.dataDir, "users");
export const userDirFor = (name: string) => path.join(USERS_DIR(), userSlug(name));

let migrated: Promise<void> | null = null;
/** Data saved before logins existed (directly in .data/) is moved once to the "guest" user. */
function migrateLegacy(): Promise<void> {
  migrated ??= (async () => {
    const root = PATHS.dataDir;
    const items = ["state.json", "memory.json", "traces.jsonl", "uploads"];
    const present = (await Promise.all(items.map((i) => fs.stat(path.join(root, i)).then(() => i, () => null)))).filter(Boolean) as string[];
    if (!present.length) return;
    const dest = userDirFor(GUEST);
    await fs.mkdir(dest, { recursive: true });
    for (const i of present) await fs.rename(path.join(root, i), path.join(dest, i)).catch(() => undefined);
  })();
  return migrated;
}

/** Folder of the logged-in user (no login cookie → "guest", e.g. for scripts). */
export async function userDir(): Promise<string> {
  await migrateLegacy();
  return userDirFor((await currentUserName()) ?? GUEST);
}
const STATE = async () => path.join(await userDir(), "state.json");
const MEMORY = async () => path.join(await userDir(), "memory.json");
export const UPLOAD_DIR = async () => path.join(await userDir(), "uploads");
const TRACES = async () => path.join(await userDir(), "traces.jsonl");

/** True when saved application data exists for this user name. */
export async function hasSavedData(name: string): Promise<boolean> {
  await migrateLegacy();
  return fs.stat(path.join(userDirFor(name), "state.json")).then(() => true, () => false);
}

let lock: Promise<unknown> = Promise.resolve();
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = lock.then(fn, fn);
  lock = next.catch(() => undefined);
  return next;
}

const empty = (): UserState => ({ answers: {}, answerMeta: {}, proposals: [], uploads: [], chat: [], updatedAt: new Date().toISOString() });

export async function readState(): Promise<UserState> {
  try {
    return { ...empty(), ...JSON.parse(await fs.readFile(await STATE(), "utf8")) };
  } catch {
    return empty();
  }
}

async function writeState(s: UserState) {
  await fs.mkdir(await userDir(), { recursive: true });
  s.updatedAt = new Date().toISOString();
  const file = await STATE();
  const tmp = file + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(s, null, 1));
  await fs.rename(tmp, file);
}

export function updateState(fn: (s: UserState) => void | Promise<void>): Promise<UserState> {
  return withLock(async () => {
    const s = await readState();
    await fn(s);
    matchUploadParents(s); // documents read before the parents were known (see lib/form/upload-parent.ts)
    applyAutofill(s); // pre-fill fields from documents / earlier answers (see lib/form/autofill.ts)
    await writeState(s);
    return s;
  });
}

/**
 * Write answers. `meta` says where the values came from; without it they count as typed by the user
 * (which also stops auto-fill from overwriting or refilling those fields). `null` meta = no provenance (defaults).
 */
export async function setAnswers(patch: Answers, meta?: Record<string, FieldOrigin | null>) {
  return updateState((s) => {
    for (const [k, v] of Object.entries(patch)) {
      if (v === undefined || v === null) delete s.answers[k];
      else s.answers[k] = v;
      const m = meta ? meta[k] : { kind: "you" as const, label: "Your entry" };
      if (m === null) delete s.answerMeta[k];
      else if (m !== undefined) s.answerMeta[k] = m;
    }
  });
}

export const newId = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export async function addProposals(items: Omit<Proposal, "id" | "status" | "createdAt">[]) {
  const created: Proposal[] = [];
  await updateState((s) => {
    for (const it of items) {
      // keep different values for the same field side by side (the user chooses); only replace a pending
      // proposal from the same origin with the same value or – for the agent – any older agent proposal
      s.proposals = s.proposals.filter((p) => !(p.key === it.key && p.status === "pending" && p.origin === it.origin && (it.origin === "agent" || sameValue(p.value, it.value))));
      const p: Proposal = { ...it, id: newId("prop"), status: "pending", createdAt: new Date().toISOString() };
      s.proposals.push(p);
      created.push(p);
    }
  });
  return created;
}

export async function resolveProposal(id: string, accept: boolean) {
  return updateState((s) => {
    const p = s.proposals.find((x) => x.id === id);
    if (!p || p.status !== "pending") return;
    p.status = accept ? "accepted" : "rejected";
    if (accept) {
      s.answers[p.key] = p.value;
      s.answerMeta[p.key] =
        p.origin === "agent"
          ? { kind: "agent", label: "Suggested by ElternPilot, accepted by you", at: new Date().toISOString() }
          : { kind: "upload", label: `Found in “${s.uploads.find((u) => p.sources.includes(`upload:${u.id}`))?.filename ?? "your document"}”`, uploadIds: p.sources.filter((x) => x.startsWith("upload:")).map((x) => x.slice(7)), at: new Date().toISOString() };
    }
  });
}

/**
 * Delete ALL of the logged-in user's data (answers, uploads, memory, chat, traces) and save a fresh state
 * – optionally with initial answers (the demo family). Other users' data is not touched.
 */
export async function resetAll(answers: Answers = {}) {
  return withLock(async () => {
    await fs.rm(await userDir(), { recursive: true, force: true });
    const s: UserState = { ...empty(), answers: structuredClone(answers) };
    applyAutofill(s);
    await writeState(s);
    return s;
  });
}

// ---------------------------------------------------------------------------
// Private memory (user-specific RAG)
// ---------------------------------------------------------------------------
export interface MemoryFact {
  id: string;
  text: string;
  source: string; // "chat", "upload:<id>", "form"
  parent?: ParentKey;
  createdAt: string;
  vector: number[];
}

async function readMemory(): Promise<MemoryFact[]> {
  try {
    return JSON.parse(await fs.readFile(await MEMORY(), "utf8"));
  } catch {
    return [];
  }
}

export async function listMemory() {
  return (await readMemory()).map(({ vector: _v, ...rest }) => rest);
}

/** Embeddings are computed by an external API, so the text is pseudonymized first; only the vector is stored for it. */
async function embedPrivate(text: string) {
  return embed([pseudonymizerFor((await readState()).answers).pseudonymize(text)]);
}

export async function remember(text: string, source: string, parent?: ParentKey) {
  const e = await embedPrivate(text);
  return withLock(async () => {
    const facts = await readMemory();
    const fact: MemoryFact = { id: newId("mem"), text, source, parent, createdAt: new Date().toISOString(), vector: Array.from(e.vectors[0]) };
    facts.push(fact);
    await fs.mkdir(await userDir(), { recursive: true });
    await fs.writeFile(await MEMORY(), JSON.stringify(facts));
    return { id: fact.id, cost: e.cost };
  });
}

export async function forget(id: string) {
  return withLock(async () => {
    const facts = (await readMemory()).filter((f) => f.id !== id);
    await fs.writeFile(await MEMORY(), JSON.stringify(facts));
  });
}

export async function searchMemory(query: string, k = 5) {
  const facts = await readMemory();
  if (!facts.length) return { hits: [], cost: 0 };
  const e = await embedPrivate(query);
  const q = e.vectors[0];
  const hits = facts
    .map((f) => ({ id: f.id, text: f.text, source: f.source, parent: f.parent, score: Math.round(dot(q, Float32Array.from(f.vector)) * 1000) / 1000 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  return { hits, cost: e.cost };
}

// ---------------------------------------------------------------------------
// Traces
// ---------------------------------------------------------------------------
export interface TraceEvent {
  runId: string;
  t: number; // ms since run start
  type: string;
  [k: string]: unknown;
}

export async function appendTrace(events: TraceEvent[]) {
  if (!events.length) return;
  await fs.mkdir(await userDir(), { recursive: true });
  await fs.appendFile(await TRACES(), events.map((e) => JSON.stringify(e)).join("\n") + "\n");
}

/** Timestamp of a run: run_start.at for new runs, otherwise decoded from the id (prefix_<base36 ms><4 random>). */
export function runTime(runId: string, events: TraceEvent[] = []): number {
  const at = events.find((e) => e.type === "run_start" && typeof e.at === "string")?.at as string | undefined;
  if (at) return Date.parse(at);
  const body = runId.slice(runId.indexOf("_") + 1, -4);
  const ms = parseInt(body, 36);
  return Number.isFinite(ms) ? ms : 0;
}

export async function readTraces(limitRuns = 30): Promise<TraceEvent[]> {
  try {
    const lines = (await fs.readFile(await TRACES(), "utf8")).trim().split("\n").filter(Boolean);
    const events = lines.map((l) => JSON.parse(l) as TraceEvent);
    const runIds = [...new Set(events.map((e) => e.runId))].slice(-limitRuns);
    return events.filter((e) => runIds.includes(e.runId));
  } catch {
    return [];
  }
}
