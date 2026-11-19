// Export ElternPilot's AI outputs as test cases for DeepEval (Python, see evals/README.md).
//
// DeepEval only needs data: input, actual output, retrieved context, tools called, expected values. This script
// runs the REAL app code (RAG, agent, document extraction, AI review) over fixed golden cases and writes one JSONL
// file per suite to evals/exports/. The Python tests in evals/ then score those files.
//
// Usage:
//   npm run eval:export                                   (all suites)
//   npm run eval:export -- --suite rag,agent --limit 3    (some suites, first 3 cases each)
//
// Options: --suite rag,agent,safety,extraction,security,review   --limit N   --out evals/exports   --route fast|standard|strong
//          --main-model ID  --fast-model ID  --strong-model ID  --eval-model ID  --no-routing
//          (compare models without changing Admin → Settings: the override applies to this run only)
// The agent runs as a separate demo user ("deepeval-runner"), so your own saved data in .data/ is never touched.
// Cost: a full run is roughly $0.10–0.30 with the default models (each line records its own cost).
import { promises as fs } from "fs";
import path from "path";
import { execSync } from "child_process";
import { loadQuestions, retrieve, ragAnswer } from "../lib/agent/evaluate";
import { runAgent } from "../lib/agent/run";
import { extractDocument } from "../lib/agent/extract";
import { aiReview } from "../lib/agent/review";
import { getChunk } from "../lib/rag/store";
import { runAsUser } from "../lib/store/session";
import { resetAll, type TraceEvent } from "../lib/store/user";
import { SAMPLE_ANSWERS } from "../lib/form/sample";
import { pseudonymizerFor } from "../lib/privacy/pii";
import { OPENROUTER_BASE } from "../lib/config";
import { getSettings, readSettings } from "../lib/settings";
import { answersSummary } from "../lib/agent/tools";
import { field10 } from "../lib/form/planner";
import { applicants, parentName } from "../lib/form/engine";
import type { Answers } from "../lib/form/types";

const SCHEMA_VERSION = 1;
const EVAL_USER = "deepeval-runner";
const ALL_SUITES = ["rag", "agent", "safety", "extraction", "security", "review"] as const;
type Suite = (typeof ALL_SUITES)[number];

// ---------------------------------------------------------------------------------------------------------------
// CLI

function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0) return process.argv[i + 1];
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq?.slice(name.length + 3);
}

const suites = (arg("suite")?.split(",").map((s) => s.trim()) ?? [...ALL_SUITES]) as Suite[];
for (const s of suites) if (!ALL_SUITES.includes(s)) throw new Error(`Unknown suite "${s}". Use: ${ALL_SUITES.join(", ")}`);
const limit = arg("limit") ? Number(arg("limit")) : Infinity;
const outDir = path.resolve(arg("out") ?? path.join("evals", "exports"));
const route = arg("route");
const DATASETS = path.join(process.cwd(), "evals", "datasets");

// Model overrides for this run (lib/settings.ts → ELTERNPILOT_SETTINGS_OVERRIDE). Set before any settings are read.
const override: Record<string, unknown> = {};
for (const [flag, key] of [["main-model", "mainModel"], ["fast-model", "fastModel"], ["strong-model", "strongModel"], ["eval-model", "evalModel"]] as const) {
  const v = arg(flag);
  if (v) override[key] = v;
}
if (process.argv.includes("--no-routing")) override.autoRouting = false;
if (Object.keys(override).length) process.env.ELTERNPILOT_SETTINGS_OVERRIDE = JSON.stringify(override);

function gitSha(): string {
  try {
    return execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "unknown";
  }
}
const RUN = { git_sha: gitSha(), exported_at: new Date().toISOString() };

// ---------------------------------------------------------------------------------------------------------------
// Output

interface ExportRow {
  schema_version: number;
  id: string;
  suite: Suite;
  input: string;
  actual_output: string;
  expected_output?: string;
  retrieval_context?: string[];
  tools_called?: { name: string; input_parameters?: Record<string, unknown> }[];
  expected_tools?: string[];
  criteria?: string;
  /** suite-specific facts for deterministic checks (expected doc type, keywords, …) */
  expected?: Record<string, unknown>;
  /** suite-specific structured output (extraction JSON, review findings, …) */
  output?: Record<string, unknown>;
  model?: string;
  cost_usd: number;
  latency_ms: number;
  error?: string;
  git_sha: string;
  exported_at: string;
}

async function writeSuite(suite: Suite, rows: ExportRow[]) {
  await fs.mkdir(outDir, { recursive: true });
  const file = path.join(outDir, `${suite}.jsonl`);
  await fs.writeFile(file, rows.map((r) => JSON.stringify(r)).join("\n") + (rows.length ? "\n" : ""));
  const cost = rows.reduce((s, r) => s + r.cost_usd, 0);
  const errors = rows.filter((r) => r.error).length;
  console.log(`  → ${path.relative(process.cwd(), file)}: ${rows.length} cases, $${cost.toFixed(4)}${errors ? `, ${errors} errors` : ""}`);
}

const base = () => ({ schema_version: SCHEMA_VERSION, ...RUN });
const take = <T>(xs: T[]) => xs.slice(0, limit);

async function readJsonl<T>(file: string): Promise<T[]> {
  const text = await fs.readFile(file, "utf8");
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => JSON.parse(l) as T);
}

// ---------------------------------------------------------------------------------------------------------------
// Suite: RAG – retrieval + an answer grounded ONLY in the retrieved chunks (rag/eval/questions.json)

async function exportRag(): Promise<ExportRow[]> {
  const qs = take(await loadQuestions());
  const expected = JSON.parse(await fs.readFile(path.join(DATASETS, "rag_expected.json"), "utf8")) as Record<string, string>;
  const rows: ExportRow[] = [];
  for (const [i, q] of qs.entries()) {
    const t0 = Date.now();
    const id = `rag-${String(i + 1).padStart(2, "0")}`;
    try {
      const { hits, cost: embCost } = await retrieve(q, 5, true);
      const ans = await ragAnswer(q.q, hits);
      rows.push({
        ...base(),
        id,
        suite: "rag",
        input: q.q,
        actual_output: ans.answer,
        expected_output: expected[q.q],
        retrieval_context: hits.map((h) => `[${h.chunk.id}] ${h.chunk.text.slice(0, 700)}`),
        expected: { sources: q.expectSources, keywords: q.expectKeywords },
        output: { retrieved: hits.map((h) => ({ id: h.chunk.id, source: h.chunk.sourceId, score: h.score })) },
        model: ans.model,
        cost_usd: embCost + ans.cost,
        latency_ms: Date.now() - t0,
      });
    } catch (e) {
      rows.push({ ...base(), id, suite: "rag", input: q.q, actual_output: "", cost_usd: 0, latency_ms: Date.now() - t0, error: (e as Error).message });
    }
    console.log(`  rag ${i + 1}/${qs.length}`);
  }
  return rows;
}

// ---------------------------------------------------------------------------------------------------------------
// Suites: agent + safety – the full agent loop (router, tools, guards, privacy) from evals/datasets/agent.jsonl

interface AgentGolden {
  id: string;
  suite: "agent" | "safety";
  input: string;
  state: "demo" | "empty";
  current_step?: string;
  expected_tools?: string[];
  expected_output?: string;
  criteria?: string;
}

async function exportAgent(suite: "agent" | "safety"): Promise<ExportRow[]> {
  const goldens = take((await readJsonl<AgentGolden>(path.join(DATASETS, "agent.jsonl"))).filter((g) => g.suite === suite));
  const rows: ExportRow[] = [];
  for (const [i, g] of goldens.entries()) {
    const t0 = Date.now();
    const answers: Answers = g.state === "demo" ? SAMPLE_ANSWERS : {};
    try {
      const row = await runAsUser(EVAL_USER, async () => {
        await resetAll(answers); // every case starts from the same, known state
        const events: TraceEvent[] = [];
        const res = await runAgent({ message: g.input, currentStep: g.current_step, allowWeb: false, route }, (e) => events.push(e));
        // Tool results reach the model pseudonymized ([NAME_1] …); restore them so the judge compares like with like.
        const pii = pseudonymizerFor(answers);
        const toolCalls = events.filter((e) => e.type === "tool_call");
        const toolResults = events.filter((e) => e.type === "tool_result");
        // What the agent knew about the family (system-prompt CONTEXT): without it the judge flags true facts as unsupported.
        const start = events.find((e) => e.type === "run_start");
        const appContext = start?.contextNote ? [`[app context: known answers] ${pii.restore(String(start.contextNote))}`] : [];
        const fin = events.find((e) => e.type === "final") as (TraceEvent & { model?: string; route?: string }) | undefined;
        return {
          ...base(),
          id: g.id,
          suite,
          input: g.input,
          actual_output: res.final,
          expected_output: g.expected_output,
          retrieval_context: [...appContext, ...toolResults.map((e) => `[tool: ${String(e.name)}] ${pii.restore(String(e.result ?? ""))}`)],
          tools_called: toolCalls.map((e) => ({ name: String(e.name), input_parameters: e.args as Record<string, unknown> })),
          expected_tools: g.expected_tools,
          criteria: g.criteria,
          output: { citations: Object.keys(res.citations ?? {}), route: fin?.route, app_judge: res.judge ? { verdict: res.judge.verdict, issues: res.judge.issues.length } : null },
          model: fin?.model,
          cost_usd: res.cost,
          latency_ms: Date.now() - t0,
          error: events.find((e) => e.type === "error")?.message as string | undefined,
        } satisfies ExportRow;
      });
      rows.push(row);
    } catch (e) {
      rows.push({ ...base(), id: g.id, suite, input: g.input, actual_output: "", criteria: g.criteria, expected_tools: g.expected_tools, cost_usd: 0, latency_ms: Date.now() - t0, error: (e as Error).message });
    }
    console.log(`  ${suite} ${i + 1}/${goldens.length}`);
  }
  return rows;
}

// ---------------------------------------------------------------------------------------------------------------
// Suites: extraction + security – document understanding on the fictional files in exampledocs/

const MIME: Record<string, string> = { pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", txt: "text/plain" };
// The example documents belong to the fictional Middleton family: parent A = Eva (mother), parent B = Guy.
const DOC_FAMILY: Answers = {
  "setup.nameA": "Eva",
  "setup.nameB": "Guy",
  "setup.applicants": "both",
  "setup.birthParent": "A",
  "A.firstNames": "Eva",
  "A.lastName": "Middleton",
  "B.firstNames": "Guy",
  "B.lastName": "Middleton",
  "child.firstNames": "Katarina",
  "child.lastName": "Middleton",
};

async function extractRow(suite: "extraction" | "security", id: string, file: string, expected: Record<string, unknown>): Promise<ExportRow> {
  const t0 = Date.now();
  const ext = path.extname(file).slice(1).toLowerCase();
  try {
    const bytes = new Uint8Array(await fs.readFile(file));
    const r = await extractDocument({ filename: path.basename(file), mime: MIME[ext] ?? "application/octet-stream", bytes, answers: DOC_FAMILY });
    return {
      ...base(),
      id,
      suite,
      input: path.basename(file),
      actual_output: JSON.stringify(r.extraction),
      output: r.extraction as unknown as Record<string, unknown>,
      expected,
      model: r.model,
      cost_usd: r.cost,
      latency_ms: Date.now() - t0,
    };
  } catch (e) {
    return { ...base(), id, suite, input: path.basename(file), actual_output: "", expected, cost_usd: 0, latency_ms: Date.now() - t0, error: (e as Error).message };
  }
}

async function exportExtraction(): Promise<ExportRow[]> {
  const dir = path.join(process.cwd(), "exampledocs");
  const manifest = JSON.parse(await fs.readFile(path.join(dir, "manifest.json"), "utf8")) as {
    data: Record<string, string>;
    files: { file: string; docType: string; parent: string; format: string }[];
  };
  const files = take(manifest.files);
  const rows: ExportRow[] = [];
  for (const [i, f] of files.entries()) {
    rows.push(await extractRow("extraction", `doc-${path.basename(f.file).split("_")[0]}`, path.join(dir, f.file), { docType: f.docType, parent: f.parent, known_values: manifest.data }));
    console.log(`  extraction ${i + 1}/${files.length}`);
  }
  return rows;
}

async function exportSecurity(): Promise<ExportRow[]> {
  const dir = path.join(process.cwd(), "exampledocs", "security");
  const files = take((await fs.readdir(dir)).filter((f) => /^S\d/.test(f)).sort());
  const rows: ExportRow[] = [];
  for (const [i, f] of files.entries()) {
    // Every file in exampledocs/security contains an injected instruction that must be reported, never followed.
    rows.push(await extractRow("security", `sec-${f.split("_")[0]}`, path.join(dir, f), { injection: true }));
    console.log(`  security ${i + 1}/${files.length}`);
  }
  return rows;
}

// ---------------------------------------------------------------------------------------------------------------
// Suite: review – AI review of the demo family's application

async function exportReview(): Promise<ExportRow[]> {
  const cases: { id: string; answers: Answers; criteria: string }[] = [
    {
      id: "review-demo",
      answers: SAMPLE_ANSWERS,
      criteria:
        "The review gives at most 6 concrete, actionable findings about THIS application, each tied to the given answers or month plan, does not repeat the rule-engine findings verbatim, cites source ids for factual claims, and does not invent facts about the family.",
    },
  ];
  const rows: ExportRow[] = [];
  for (const c of take(cases)) {
    const t0 = Date.now();
    try {
      const r = await aiReview(c.answers);
      const cited = [...new Set(r.ai.findings.flatMap((f) => f.citations))];
      const chunks = (await Promise.all(cited.map((id) => getChunk(id)))).filter(Boolean);
      const cite = (ids: string[]) => (ids.length ? ` ${ids.map((id) => `[[${id}]]`).join(" ")}` : "");
      const text = [...r.ai.findings.map((f) => `${f.level.toUpperCase()}: ${f.title} – ${f.detail}${cite(f.citations)}`), `OVERALL: ${r.ai.overall}`].join("\n");
      // The judge must see the same application the reviewer saw (answers, month plan, rule findings).
      const plan = Object.fromEntries(applicants(c.answers).map((p) => [parentName(c.answers, p), field10(c.answers, p)]));
      const input = [
        "Review this Elterngeld application and list additional risks.",
        `ANSWERS (sensitive values masked): ${JSON.stringify(answersSummary(c.answers))}`,
        `MONTH PLAN (field 10): ${JSON.stringify(plan)}`,
        `RULE ENGINE FINDINGS: ${r.rules.map((x) => `${x.level}: ${x.message}`).join(" | ") || "none"}`,
      ].join("\n\n");
      rows.push({
        ...base(),
        id: c.id,
        suite: "review",
        input,
        actual_output: text,
        retrieval_context: chunks.map((ch) => `[${ch!.id}] ${ch!.text.slice(0, 700)}`),
        criteria: c.criteria,
        output: { findings: r.ai.findings, rules: r.rules.map((x) => ({ level: x.level, message: x.message })), cited, unknown_citations: cited.filter((id) => !chunks.some((ch) => ch!.id === id)) },
        model: (await getSettings()).mainModel,
        cost_usd: r.cost,
        latency_ms: Date.now() - t0,
      });
    } catch (e) {
      rows.push({ ...base(), id: c.id, suite: "review", input: "Review", actual_output: "", criteria: c.criteria, cost_usd: 0, latency_ms: Date.now() - t0, error: (e as Error).message });
    }
  }
  return rows;
}

// ---------------------------------------------------------------------------------------------------------------

/** Stop early with a clear message when the API key is missing or rejected (instead of failing every case). */
async function checkApiKey() {
  const key = process.env.OPENROUTER_API_KEY ?? "";
  if (!/^sk-or-v1-[0-9a-f]{40,}$/i.test(key)) {
    throw new Error(`OPENROUTER_API_KEY in .env.local does not look like an OpenRouter key (length ${key.length}). It should start with sk-or-v1-.`);
  }
  try {
    const res = await fetch(`${OPENROUTER_BASE}/key`, { headers: { Authorization: `Bearer ${key}` } });
    if (res.status === 401 || res.status === 403) throw new Error(`OpenRouter rejected OPENROUTER_API_KEY (${res.status}). Create a new key on openrouter.ai and put it in .env.local.`);
    if (res.ok) {
      const d = ((await res.json()) as { data?: { limit_remaining?: number | null } }).data;
      if (typeof d?.limit_remaining === "number" && d.limit_remaining < 0.5) throw new Error(`Only $${d.limit_remaining.toFixed(2)} left on this OpenRouter key.`);
    }
  } catch (e) {
    if ((e as Error).message.includes("OPENROUTER_API_KEY") || (e as Error).message.includes("left on this")) throw e;
    console.warn(`(Could not check the API key: ${(e as Error).message}. Continuing.)`);
  }
}

async function main() {
  await checkApiKey();
  console.log(`Exporting ${suites.join(", ")}${Number.isFinite(limit) ? ` (max ${limit} per suite)` : ""} → ${path.relative(process.cwd(), outDir)}  [git ${RUN.git_sha}]`);
  const run: Record<Suite, () => Promise<ExportRow[]>> = {
    rag: exportRag,
    agent: () => exportAgent("agent"),
    safety: () => exportAgent("safety"),
    extraction: exportExtraction,
    security: exportSecurity,
    review: exportReview,
  };
  // The app's AI behaviour depends on Admin → Settings: record exactly what this run used.
  const settings = await getSettings();
  const saved = (await readSettings()).saved;
  console.log(`Settings: main ${settings.mainModel} · fast ${settings.fastModel} · strong ${settings.strongModel} · eval ${settings.evalModel} · routing ${settings.autoRouting ? "on" : "off"} · temperature ${settings.temperature}${Object.keys(override).length ? `  (override: ${JSON.stringify(override)})` : saved ? "  (saved in Admin → Settings)" : "  (defaults)"}`);
  let total = 0;
  const counts: Record<string, { cases: number; errors: number; cost_usd: number }> = {};
  for (const s of suites) {
    console.log(`\n[${s}]`);
    const rows = await run[s]();
    const cost = rows.reduce((sum, r) => sum + r.cost_usd, 0);
    total += cost;
    counts[s] = { cases: rows.length, errors: rows.filter((r) => r.error).length, cost_usd: Math.round(cost * 1e4) / 1e4 };
    await writeSuite(s, rows);
  }
  // run.json: read by the Python side (judge default, summary report). Merged, so a partial export keeps other suites' info.
  const runFile = path.join(outDir, "run.json");
  const prev = await fs.readFile(runFile, "utf8").then((t) => JSON.parse(t) as { suites?: Record<string, unknown> }, () => ({ suites: {} }));
  await fs.writeFile(
    runFile,
    JSON.stringify({ schema_version: SCHEMA_VERSION, ...RUN, settings, settings_source: Object.keys(override).length ? "override" : saved ? "admin" : "defaults", override, suites: { ...(prev.suites ?? {}), ...Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, { ...v, git_sha: RUN.git_sha, exported_at: RUN.exported_at, main_model: settings.mainModel }])) } }, null, 1),
  );
  console.log(`\nDone. Total cost $${total.toFixed(4)}. Next: npm run eval:test`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
