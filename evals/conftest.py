"""pytest/DeepEval setup: environment, markers and the judge fixture.

Tests marked @pytest.mark.llm call the judge model (costs a little). Everything else is deterministic and free:
    deepeval test run evals            # all tests
    pytest evals -m "not llm"          # free checks only
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

import pytest
from dotenv import load_dotenv

EVALS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(EVALS_DIR))

# Same key file as the app (npm run dev). CI passes the key as an environment variable instead.
load_dotenv(EVALS_DIR.parent / ".env.local")
load_dotenv(EVALS_DIR.parent / ".env")
os.environ.setdefault("DEEPEVAL_TELEMETRY_OPT_OUT", "YES")

import re  # noqa: E402
from datetime import datetime, timezone  # noqa: E402

from helpers import load_run  # noqa: E402
from judge import get_judge, has_api_key, judge_model_name  # noqa: E402


def pytest_configure(config: pytest.Config) -> None:
    config.addinivalue_line("markers", "llm: uses the judge model through OpenRouter (costs a little)")


def pytest_collection_modifyitems(config: pytest.Config, items: list[pytest.Item]) -> None:
    skip_reason = None
    if os.environ.get("EVAL_SKIP_LLM") == "1":
        skip_reason = "EVAL_SKIP_LLM=1"
    elif not has_api_key():
        skip_reason = "OPENROUTER_API_KEY not set (.env.local)"
    if skip_reason:
        for item in items:
            if "llm" in item.keywords:
                item.add_marker(pytest.mark.skip(reason=skip_reason))


@pytest.fixture(scope="session")
def judge():
    return get_judge()


# ---------------------------------------------------------------------------------------------------------------
# Summary: a short table per suite, printed at the end and saved to evals/results/summary.md (paste into a PR/Slack).

SUITES = ["rag", "agent", "safety", "extraction", "security", "review"]


def _suite(nodeid: str) -> str:
    m = re.search(r"test_(\w+)\.py", nodeid)
    return m.group(1) if m else "other"


def _message(report) -> str:
    crash = getattr(getattr(report, "longrepr", None), "reprcrash", None)
    text = crash.message if crash else (getattr(report, "longreprtext", "") or "")
    text = " ".join(text.strip().split("\n")[0].split())
    return text[:220] + ("…" if len(text) > 220 else "")


def pytest_terminal_summary(terminalreporter, exitstatus, config) -> None:
    stats = terminalreporter.stats
    rows = {s: {"passed": 0, "failed": 0, "skipped": 0} for s in SUITES}
    failures = []
    for outcome in ("passed", "failed", "skipped", "error"):
        for rep in stats.get(outcome, []):
            nodeid = getattr(rep, "nodeid", "")
            if not nodeid:
                continue
            if outcome == "passed" and rep.when != "call":
                continue
            key = "failed" if outcome == "error" else outcome
            rows.setdefault(_suite(nodeid), {"passed": 0, "failed": 0, "skipped": 0})[key] += 1
            if key == "failed":
                failures.append((nodeid.split("::", 1)[-1], _message(rep)))
    if not any(sum(r.values()) for r in rows.values()):
        return
    run = load_run()
    st = run.get("settings") or {}
    passed = sum(r["passed"] for r in rows.values())
    failed = sum(r["failed"] for r in rows.values())
    rate = 100 * passed / max(passed + failed, 1)
    lines = [
        f"## ElternPilot evaluation – {passed}/{passed + failed} checks passed ({rate:.0f}%)",
        "",
        f"- Code: `{run.get('git_sha', '?')}` · exported {str(run.get('exported_at', '?'))[:16].replace('T', ' ')} UTC · scored {datetime.now(timezone.utc):%Y-%m-%d %H:%M} UTC",
        f"- App models ({run.get('settings_source', '?')}): main `{st.get('mainModel', '?')}` · fast `{st.get('fastModel', '?')}` · strong `{st.get('strongModel', '?')}` · routing {'on' if st.get('autoRouting', True) else 'off'}",
        f"- Judge: `{judge_model_name()}` · export cost ${sum((v.get('cost_usd') or 0) for v in (run.get('suites') or {}).values()):.2f}",
        "",
        "| Suite | Passed | Failed | Skipped |",
        "| --- | ---: | ---: | ---: |",
    ]
    for name, r in rows.items():
        if sum(r.values()):
            lines.append(f"| {name} | {r['passed']} | {r['failed']} | {r['skipped']} |")
    if failures:
        lines += ["", "**Failed**", ""] + [f"- `{n}` – {m}" for n, m in failures]
    text = "\n".join(lines) + "\n"
    out = EVALS_DIR / "results"
    out.mkdir(exist_ok=True)
    (out / "summary.md").write_text(text, encoding="utf-8")
    terminalreporter.write_sep("=", "ElternPilot evaluation summary (saved to evals/results/summary.md)")
    terminalreporter.write_line(text)
