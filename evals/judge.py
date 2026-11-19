"""The judge model for DeepEval's LLM metrics, called through OpenRouter (same API key as the app).

Which model judges, in this order:
1. EVAL_JUDGE_MODEL (e.g. anthropic/claude-sonnet-5.5)
2. the evaluation model chosen in Admin → Settings, as recorded in exports/run.json by the export
3. openai/gpt-6-luna – cheap, and a different vendor than the default agent (anthropic/claude-haiku-5.5)
"""
from __future__ import annotations

import os
from functools import lru_cache

from deepeval.models import OpenRouterModel

from helpers import load_run

DEFAULT_JUDGE = "openai/gpt-6-luna"


def judge_model_name() -> str:
    return os.environ.get("EVAL_JUDGE_MODEL") or (load_run().get("settings") or {}).get("evalModel") or DEFAULT_JUDGE


def has_api_key() -> bool:
    return bool(os.environ.get("OPENROUTER_API_KEY"))


@lru_cache(maxsize=1)
def get_judge() -> OpenRouterModel:
    return OpenRouterModel(
        model=judge_model_name(),
        # Deterministic metrics (e.g. ToolCorrectness) need a model object but never call it, so they also run offline.
        api_key=os.environ.get("OPENROUTER_API_KEY") or "offline",
        base_url="https://openrouter.ai/api/v1",
        temperature=0,
    )
