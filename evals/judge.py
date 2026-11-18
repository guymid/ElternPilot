"""The judge model for DeepEval's LLM metrics, called through OpenRouter (same API key as the app).

Default: openai/gpt-6-luna – cheap, and a different vendor than the agent (anthropic/claude-haiku-5.5),
so the agent does not grade its own work. Override with EVAL_JUDGE_MODEL, e.g. anthropic/claude-sonnet-5.5.
"""
from __future__ import annotations

import os
from functools import lru_cache

from deepeval.models import OpenRouterModel

DEFAULT_JUDGE = "openai/gpt-6-luna"


def has_api_key() -> bool:
    return bool(os.environ.get("OPENROUTER_API_KEY"))


@lru_cache(maxsize=1)
def get_judge() -> OpenRouterModel:
    return OpenRouterModel(
        model=os.environ.get("EVAL_JUDGE_MODEL", DEFAULT_JUDGE),
        # Deterministic metrics (e.g. ToolCorrectness) need a model object but never call it, so they also run offline.
        api_key=os.environ.get("OPENROUTER_API_KEY") or "offline",
        base_url="https://openrouter.ai/api/v1",
        temperature=0,
    )
