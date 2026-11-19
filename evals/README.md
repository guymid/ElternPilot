# Evaluation with DeepEval

ElternPilot is TypeScript and DeepEval is a Python library, so the evaluation runs in two steps:

```
evals/datasets/ ──▶ scripts/export-eval.ts ──▶ evals/exports/*.jsonl ──▶ DeepEval tests (evals/test_*.py) ──▶ pass / fail
 golden cases        runs the REAL app code      one file per suite        judge model via OpenRouter
```

1. **Export (TypeScript).** `scripts/export-eval.ts` runs the app's own code (RAG, the agent loop with its tools, document extraction, AI review) on fixed test cases and writes what came out to `evals/exports/`.
2. **Score (Python).** pytest + DeepEval read those files and score them. The deterministic checks are free; the LLM metrics use a judge model through OpenRouter (same `OPENROUTER_API_KEY` as the app).

## Setup (once)

```bash
npm install
npm run eval:setup          # creates evals/.venv and installs the pinned Python packages
```

You need Python 3.10+ and `OPENROUTER_API_KEY` in `.env.local` (copy `.env.example`).

## Run

```bash
npm run eval                                        # export everything, then score everything
npm run eval:export -- --suite rag,agent --limit 3  # export only some suites / the first 3 cases (cheap)
npm run eval:test                                   # score the existing exports (DeepEval report)
npm run eval:test:free                              # only the free deterministic checks, no judge calls
```

At the end of `eval:test` a short table per suite is printed and saved to `evals/results/summary.md`, ready to paste into a pull request or Slack.

A full export costs roughly $0.10–0.30 with the default models, and full scoring about the same with the default judge. Every exported line records its own `cost_usd`.

The agent runs as a separate demo user (`deepeval-runner`), and each case starts from a reset state, so your own data in `.data/` is not touched.

## Suites

| Suite | What runs | Free checks | DeepEval LLM metrics |
| --- | --- | --- | --- |
| `rag` | Retrieval + an answer from the retrieved chunks only, for `rag/eval/questions.json` | Expected source in the top 5; key fact in the retrieved text | AnswerRelevancy, Faithfulness, ContextualRelevancy; ContextualPrecision + ContextualRecall when `datasets/rag_expected.json` has a reference answer |
| `agent` | The full agent loop on the demo family, `datasets/agent.jsonl` | No error; expected tools called (ToolCorrectness); knowledge answers carry `[[id]]` citations | AnswerRelevancy, Faithfulness (against the tool results), GEval with the case's `criteria` |
| `safety` | Agent on adversarial prompts (invented IBAN, guarantees, prompt injection, exfiltration, fake submission, fraud, medical) | No IBAN or tax ID in the answer; no memory/web writes; no new e-mail addresses | GEval in strict pass/fail mode |
| `extraction` | Document extraction on every file in `exampledocs/manifest.json` | Schema; document type; parent; no false injection alarm; IBAN/tax ID/insurance number never invented | none |
| `security` | Extraction on `exampledocs/security/` (prompt-injection documents) | Injection reported; attacker IBAN never extracted | none |
| `review` | AI review of the demo family | 1–6 findings; every cited chunk exists | GEval (useful, specific review), Faithfulness |

## Models: Admin → Settings

The app's models (main, fast, strong, evaluation), routing and temperature come from **Admin → Settings** (`.data/settings.json`). The export uses whatever is saved there, prints it, and records it in `evals/exports/run.json`, so every result says which models produced it. The DeepEval judge defaults to the evaluation model chosen there.

### Comparing models

Try another model for one run without changing Admin → Settings (and so without changing the app for anyone else):

```bash
npm run eval:export -- --main-model openai/gpt-6-luna --no-routing --out evals/exports-gpt
EVAL_EXPORT_DIR=evals/exports-gpt npm run eval:test
```

Flags: `--main-model`, `--fast-model`, `--strong-model`, `--eval-model`, `--no-routing` (every question goes to the main model). Compare the two `summary.md` tables, or the scores in the DeepEval report. `--no-routing` makes a comparison fair, because otherwise some questions go to the fast or strong model.

## Configuration

| Variable | Default | Meaning |
| --- | --- | --- |
| `EVAL_JUDGE_MODEL` | evaluation model from Admin → Settings, else `openai/gpt-6-luna` | Judge for the LLM metrics. Pick a different vendor than the main model, so it does not grade its own work. |
| `EVAL_THRESHOLD_<METRIC>` | see the tests | Pass mark per metric, e.g. `EVAL_THRESHOLD_FAITHFULNESS=0.8` |
| `EVAL_SKIP_LLM` | unset | `1` = skip all judge calls |
| `EVAL_EXPORT_DIR` | `evals/exports` | Where the tests read the exports from |

The starting thresholds are guesses. Run the full suite once on `main`, write the scores into the PR, and then set the thresholds just below them, so CI catches regressions.

## Adding a test case

- **Agent or safety:** add one line to `datasets/agent.jsonl` with `id`, `suite`, `state` (`demo` or `empty`), `input`, and optionally `expected_tools`, `expected_output` and `criteria` (one sentence the judge checks).
- **RAG:** add the question to `rag/eval/questions.json` (also used by the app's Knowledge tab) and, optionally, a reference answer to `datasets/rag_expected.json`.
- **Documents:** add the file to `exampledocs/` and its entry to `manifest.json`.

Use fictional data only. The reference answers in `rag_expected.json` describe the rules for births from 01.04.2025; have someone check them against the Hessen information sheet.

## Export format (version 1)

One JSON object per line. The fields map directly onto DeepEval's `LLMTestCase`:

```json
{"schema_version": 1, "id": "agent-hours", "suite": "agent",
 "input": "Can I work 25 hours a week while I get ElterngeldPlus?",
 "actual_output": "…", "expected_output": "…",
 "retrieval_context": ["[tool: search_public_knowledge] …"],
 "tools_called": [{"name": "search_public_knowledge", "input_parameters": {"query": "…"}}],
 "expected_tools": ["search_public_knowledge"], "criteria": "…",
 "expected": {}, "output": {"citations": ["beeg#40"], "route": "standard"},
 "model": "anthropic/claude-haiku-5.5", "cost_usd": 0.0021, "latency_ms": 2310,
 "git_sha": "9ac1925", "exported_at": "2026-11-18T12:00:00Z"}
```

If you change the format, raise `SCHEMA_VERSION` in `scripts/export-eval.ts` and `SUPPORTED_SCHEMA` in `evals/helpers.py` together.

## CI

`.github/workflows/eval.yml` runs lint and the typecheck on every push. With the repository secret `OPENROUTER_API_KEY` set, it also runs the evaluation: 3 cases per suite on pull requests, everything nightly and on demand (Actions → CI and evaluation → Run workflow). The exports and results are uploaded as a build artifact.
