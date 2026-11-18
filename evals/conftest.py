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

from judge import get_judge, has_api_key  # noqa: E402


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
