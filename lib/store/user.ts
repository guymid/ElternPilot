// PRIVATE, user-specific storage (gitignored .data/). Kept strictly separate from the public RAG index.
//   .data/state.json   – answers, pending AI proposals, uploads, chat history
//   .data/memory.json  – the user's private "memory" (facts with embeddings → private RAG)
//   .data/uploads/     – uploaded documents
//   .data/traces.jsonl – agent traces (for the Agent Trace tab)
import { promises as fs } from "fs";
import path from "path";
import { PATHS } from "../config";
import { dot, embed } from "../rag/embed";
import type { Answers, ParentKey } from "../form/types";
import { applyAutofill, sameValue, type FieldOrigin } from "../form/autofill";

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
  docType?: string; // checklist doc id
  extracted?: Record<string, unknown>;
  summary?: string;
  createdAt: string;
}

export interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  runId?: string;
  citations?: Record<string, { title: string; url: string; kind: string; section?: string }>;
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
  updatedAt: string;
}

const STATE = () => path.join(PATHS.dataDir, "state.json");
const MEMORY = () => path.join(PATHS.dataDir, "memory.json");
export const UPLOAD_DIR = () => path.join(PATHS.dataDir, "uploads");
const TRACES = () => path.join(PATHS.dataDir, "traces.jsonl");

let lock: Promise<unknown> = Promise.resolve();
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = lock.then(fn, fn);
  lock = next.catch(() => undefined);
  return next;
}

const empty = (): UserState => ({ answers: {}, answerMeta: {}, proposals: [], uploads: [], chat: [], updatedAt: new Date().toISOString() });

export async function readState(): Promise<UserState> {
  try {
    return { ...empty(), ...JSON.parse(await fs.readFile(STATE(), "utf8")) };
  } catch {
    return empty();
  }
}

async function writeState(s: UserState) {
  await fs.mkdir(PATHS.dataDir, { recursive: true });
  s.updatedAt = new Date().toISOString();
  const tmp = STATE() + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(s, null, 1));
  await fs.rename(tmp, STATE());
}

export function updateState(fn: (s: UserState) => void | Promise<void>): Promise<UserState> {
  return withLock(async () => {
    const s = await readState();
    await fn(s);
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

export async function resetAll() {
  await withLock(async () => {
    await fs.rm(PATHS.dataDir, { recursive: true, force: true });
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
    return JSON.parse(await fs.readFile(MEMORY(), "utf8"));
  } catch {
    return [];
  }
}

export async function listMemory() {
  return (await readMemory()).map(({ vector: _v, ...rest }) => rest);
}

export async function remember(text: string, source: string, parent?: ParentKey) {
  const e = await embed([text]);
  return withLock(async () => {
    const facts = await readMemory();
    const fact: MemoryFact = { id: newId("mem"), text, source, parent, createdAt: new Date().toISOString(), vector: Array.from(e.vectors[0]) };
    facts.push(fact);
    await fs.mkdir(PATHS.dataDir, { recursive: true });
    await fs.writeFile(MEMORY(), JSON.stringify(facts));
    return { id: fact.id, cost: e.cost };
  });
}

export async function forget(id: string) {
  return withLock(async () => {
    const facts = (await readMemory()).filter((f) => f.id !== id);
    await fs.writeFile(MEMORY(), JSON.stringify(facts));
  });
}

export async function searchMemory(query: string, k = 5) {
  const facts = await readMemory();
  if (!facts.length) return { hits: [], cost: 0 };
  const e = await embed([query]);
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
  await fs.mkdir(PATHS.dataDir, { recursive: true });
  await fs.appendFile(TRACES(), events.map((e) => JSON.stringify(e)).join("\n") + "\n");
}

export async function readTraces(limitRuns = 30): Promise<TraceEvent[]> {
  try {
    const lines = (await fs.readFile(TRACES(), "utf8")).trim().split("\n").filter(Boolean);
    const events = lines.map((l) => JSON.parse(l) as TraceEvent);
    const runIds = [...new Set(events.map((e) => e.runId))].slice(-limitRuns);
    return events.filter((e) => runIds.includes(e.runId));
  } catch {
    return [];
  }
}
