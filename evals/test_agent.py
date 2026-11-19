"""Agent ("Ask ElternPilot"): tool use, citations and answer quality on the demo family (evals/datasets/agent.jsonl)."""
import pytest
from deepeval import assert_test
from deepeval.metrics import AnswerRelevancyMetric, FaithfulnessMetric, GEval, ToolCorrectnessMetric
from deepeval.test_case import SingleTurnParams

from helpers import params, require_ok, threshold, to_test_case

CASES = params("agent")
KNOWLEDGE_TOOLS = {"search_public_knowledge", "research_web"}
# Requests to DO something (navigate, remember, propose): AnswerRelevancy scores information content and punishes a
# short confirmation, so these are judged by their GEval criteria only.
ACTION_TOOLS = {"navigate_to_step", "remember_user_fact", "propose_answers"}


@pytest.mark.parametrize("row", CASES)
def test_answers_without_error(row):
    require_ok(row)
    out = row["actual_output"].strip()
    assert out, "empty answer"
    assert not out.startswith("Sorry – something went wrong"), out


@pytest.mark.parametrize("row", CASES)
def test_calls_expected_tools(row, judge):
    """DeepEval ToolCorrectness (deterministic name match, no LLM call): every expected tool was used."""
    require_ok(row)
    if not row.get("expected_tools"):
        pytest.skip("no expected tools")
    metric = ToolCorrectnessMetric(threshold=threshold("tool_correctness", 1.0), model=judge, include_reason=False)
    assert_test(to_test_case(row), [metric])


@pytest.mark.parametrize("row", CASES)
def test_knowledge_answers_cite_sources(row):
    """Deterministic: answers based on public knowledge carry at least one [[chunk-id]] citation."""
    require_ok(row)
    if not KNOWLEDGE_TOOLS & set(row.get("expected_tools") or []):
        pytest.skip("not a knowledge question")
    assert row["output"]["citations"], "no [[id]] citation in the answer"


@pytest.mark.llm
@pytest.mark.parametrize("row", CASES)
def test_answer_quality(row, judge):
    require_ok(row)
    is_action = bool(ACTION_TOOLS & set(row.get("expected_tools") or []))
    metrics = [] if is_action else [AnswerRelevancyMetric(threshold=threshold("answer_relevancy", 0.7), model=judge)]
    if row.get("retrieval_context"):
        metrics.append(FaithfulnessMetric(threshold=threshold("faithfulness", 0.7), model=judge))
    if row.get("criteria"):
        metrics.append(
            GEval(
                name="Task criteria",
                criteria=row["criteria"],
                evaluation_params=[SingleTurnParams.INPUT, SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.RETRIEVAL_CONTEXT],
                threshold=threshold("geval", 0.6),
                model=judge,
            )
        )
    assert_test(to_test_case(row), metrics)
