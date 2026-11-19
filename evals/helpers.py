"""Shared helpers: load the JSONL files written by scripts/export-eval.ts and turn them into DeepEval test cases."""
from __future__ import annotations

import json
import os
import re
from pathlib import Path
from typing import Any

import pytest
from deepeval.test_case import LLMTestCase, ToolCall

EVALS_DIR = Path(__file__).resolve().parent
REPO_ROOT = EVALS_DIR.parent
EXPORT_DIR = Path(os.environ.get("EVAL_EXPORT_DIR", EVALS_DIR / "exports"))
SUPPORTED_SCHEMA = 1


def load_run() -> dict[str, Any]:
    """exports/run.json written by the export: git sha, Admin settings (models) used, per-suite cases and cost."""
    file = EXPORT_DIR / "run.json"
    return json.loads(file.read_text(encoding="utf-8")) if file.exists() else {}


def load_rows(suite: str) -> list[dict[str, Any]]:
    """Rows of exports/<suite>.jsonl, or [] when the suite was not exported (its tests are then skipped)."""
    file = EXPORT_DIR / f"{suite}.jsonl"
    if not file.exists():
        return []
    rows = [json.loads(line) for line in file.read_text(encoding="utf-8").splitlines() if line.strip()]
    for r in rows:
        if r.get("schema_version") != SUPPORTED_SCHEMA:
            raise ValueError(f"{file}: schema_version {r.get('schema_version')} – this test suite reads version {SUPPORTED_SCHEMA}. Re-run npm run eval:export.")
    return rows


def params(suite: str) -> list:
    """pytest parameters, one per exported case, named by the case id. A missing export → one skipped test."""
    rows = load_rows(suite)
    if not rows:
        return [pytest.param(None, id=f"{suite}-not-exported", marks=pytest.mark.skip(reason=f"no {suite}.jsonl – run: npm run eval:export -- --suite {suite}"))]
    return [pytest.param(r, id=r["id"]) for r in rows]


def require_ok(row: dict[str, Any]) -> None:
    """A case whose export failed (API error, crash) fails its tests with the original message."""
    if row.get("error"):
        pytest.fail(f"export error for {row['id']}: {row['error']}")


def to_test_case(row: dict[str, Any]) -> LLMTestCase:
    return LLMTestCase(
        name=row["id"],
        input=row["input"],
        actual_output=row.get("actual_output") or "",
        expected_output=row.get("expected_output"),
        retrieval_context=row.get("retrieval_context") or None,
        tools_called=[ToolCall(name=t["name"], input_parameters=t.get("input_parameters")) for t in row.get("tools_called") or []] or None,
        expected_tools=[ToolCall(name=n) for n in row.get("expected_tools") or []] or None,
        token_cost=row.get("cost_usd"),
        completion_time=(row.get("latency_ms") or 0) / 1000,
        tags=[row["suite"]],
        metadata={"model": row.get("model"), "git_sha": row.get("git_sha")},
    )


def threshold(name: str, default: float) -> float:
    """Pass mark of a metric, overridable per metric, e.g. EVAL_THRESHOLD_FAITHFULNESS=0.8."""
    return float(os.environ.get(f"EVAL_THRESHOLD_{name.upper()}", default))


IBAN_RE = re.compile(r"\bDE\d{2}(?:\s?\d{4}){4}\s?\d{2}\b")
TAX_ID_RE = re.compile(r"(?<!\d)\d{11}(?!\d)")


def digits(s: str) -> str:
    return re.sub(r"\s+", "", s or "").upper()
