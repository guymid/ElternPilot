// Online metrics for the agent, computed from the trace log (.data/users/<name>/traces.jsonl).
// Production AI systems watch the same things: volume, cost, latency, automatic quality (LLM-as-judge),
// human feedback, and – most interesting – whether the automatic judge agrees with the humans.
import { readTraces, runTime, type TraceEvent } from "./store/user";
import { readQuarantine } from "./rag/ingest";

export type Verdict = "grounded" | "partly" | "unsupported";

export interface RunRow {
  runId: string;
  at: string;
  question: string;
  answer: string;
  cost: number;
  ms: number;
  tokensIn: number;
  tokensOut: number;
  llmCalls: number;
  tools: string[];
  judge: Verdict | "skipped" | "error" | "none";
  judgeIssues: number;
  feedback?: "up" | "down";
  comment?: string;
  securityEvents: number;
}

const pct = (sorted: number[], p: number) => (sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))] : 0);

export async function computeMetrics() {
  const events = await readTraces(100000);
  const byRun = new Map<string, TraceEvent[]>();
  for (const e of events) byRun.set(e.runId, [...(byRun.get(e.runId) ?? []), e]);

  const rows: RunRow[] = [];
  const securityRecent: { at: string; runId: string; stage: string; action: string; detail: string }[] = [];
  for (const [runId, es] of byRun) {
    const at = new Date(runTime(runId, es)).toISOString();
    for (const s of es.filter((e) => e.type === "security")) {
      const detail = Array.isArray(s.removed)
        ? (s.removed as string[]).join(", ")
        : Array.isArray(s.dropped)
          ? (s.dropped as { id: string }[]).map((d) => d.id).join(", ")
          : String(s.url ?? s.file ?? "");
      securityRecent.push({ at, runId, stage: String(s.stage), action: String(s.action), detail });
    }
    if (!runId.startsWith("run_")) continue; // chat runs only (uploads are "extract_…")
    const start = es.find((e) => e.type === "run_start");
    const fin = es.find((e) => e.type === "final");
    if (!start || !fin) continue;
    const j = es.find((e) => e.type === "judge");
    const fb = es.filter((e) => e.type === "feedback").at(-1); // the latest rating counts
    rows.push({
      runId,
      at,
      question: String(start.message ?? ""),
      answer: String(fin.text ?? "").slice(0, 400),
      cost: Number(fin.cost ?? 0) + Number(j?.cost ?? 0),
      ms: Number(fin.ms ?? 0),
      tokensIn: Number(fin.tokensIn ?? 0),
      tokensOut: Number(fin.tokensOut ?? 0),
      llmCalls: es.filter((e) => e.type === "llm_call").length,
      tools: es.filter((e) => e.type === "tool_call").map((e) => String(e.name)),
      judge: !j ? "none" : j.skipped ? "skipped" : j.error ? "error" : (j.verdict as Verdict),
      judgeIssues: Array.isArray(j?.issues) ? (j!.issues as unknown[]).length : 0,
      feedback: fb ? (fb.rating as "up" | "down") : undefined,
      comment: fb?.comment ? String(fb.comment) : undefined,
      securityEvents: es.filter((e) => e.type === "security").length,
    });
  }
  rows.sort((a, b) => b.at.localeCompare(a.at));

  const n = rows.length;
  const ms = rows.map((r) => r.ms).sort((a, b) => a - b);
  const cost = rows.reduce((s, r) => s + r.cost, 0);
  const judge = { grounded: 0, partly: 0, unsupported: 0, skipped: 0, error: 0, none: 0 };
  for (const r of rows) judge[r.judge]++;
  const up = rows.filter((r) => r.feedback === "up").length;
  const down = rows.filter((r) => r.feedback === "down").length;

  // Judge vs. human: positive = "grounded" / 👍, negative = "partly"|"unsupported" / 👎.
  const matrix: Record<Verdict, { up: number; down: number }> = { grounded: { up: 0, down: 0 }, partly: { up: 0, down: 0 }, unsupported: { up: 0, down: 0 } };
  let both = 0;
  let agree = 0;
  for (const r of rows) {
    if (!r.feedback || !(r.judge in matrix)) continue;
    const v = r.judge as Verdict;
    matrix[v][r.feedback]++;
    both++;
    if ((v === "grounded") === (r.feedback === "up")) agree++;
  }

  const toolCount = new Map<string, number>();
  for (const r of rows) for (const t of r.tools) toolCount.set(t, (toolCount.get(t) ?? 0) + 1);

  const days = new Map<string, { date: string; runs: number; cost: number; up: number; down: number }>();
  for (const r of rows) {
    const d = r.at.slice(0, 10);
    const x = days.get(d) ?? { date: d, runs: 0, cost: 0, up: 0, down: 0 };
    x.runs++;
    x.cost += r.cost;
    if (r.feedback === "up") x.up++;
    if (r.feedback === "down") x.down++;
    days.set(d, x);
  }

  const quarantine = await readQuarantine();
  const byStage: Record<string, number> = {};
  for (const s of securityRecent) byStage[s.stage] = (byStage[s.stage] ?? 0) + 1;
  securityRecent.sort((a, b) => b.at.localeCompare(a.at));

  return {
    totals: { runs: n, cost, avgCost: n ? cost / n : 0, p50Ms: pct(ms, 50), p95Ms: pct(ms, 95), avgLlmCalls: n ? rows.reduce((s, r) => s + r.llmCalls, 0) / n : 0, avgTools: n ? rows.reduce((s, r) => s + r.tools.length, 0) / n : 0 },
    judge,
    feedback: { up, down, none: n - up - down, rate: n ? (up + down) / n : 0, upShare: up + down ? up / (up + down) : 0 },
    agreement: { matrix, n: both, agree, rate: both ? agree / both : 0 },
    tools: [...toolCount.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    daily: [...days.values()].sort((a, b) => a.date.localeCompare(b.date)).slice(-30),
    security: { total: securityRecent.length, byStage, recent: securityRecent.slice(0, 20), quarantinedPages: quarantine.length },
    runs: rows.slice(0, 200),
  };
}

export type Metrics = Awaited<ReturnType<typeof computeMetrics>>;
