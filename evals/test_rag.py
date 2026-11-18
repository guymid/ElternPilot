"""RAG: retrieval quality and answers grounded ONLY in the retrieved chunks (rag/eval/questions.json)."""
import pytest
from deepeval import assert_test
from deepeval.metrics import (
    AnswerRelevancyMetric,
    ContextualPrecisionMetric,
    ContextualRecallMetric,
    ContextualRelevancyMetric,
    FaithfulnessMetric,
)

from helpers import params, require_ok, threshold, to_test_case

CASES = params("rag")


@pytest.mark.parametrize("row", CASES)
def test_retrieves_an_expected_source(row):
    """Deterministic: at least one of the top-5 chunks comes from a source that answers the question (hit rate)."""
    require_ok(row)
    got = [r["source"] for r in row["output"]["retrieved"]]
    assert set(got) & set(row["expected"]["sources"]), f"retrieved {got}, expected one of {row['expected']['sources']}"


@pytest.mark.parametrize("row", CASES)
def test_context_contains_key_facts(row):
    """Deterministic: a key term of the correct answer (e.g. '175', '32') appears in the retrieved text."""
    require_ok(row)
    keywords = row["expected"]["keywords"]
    if not keywords:
        pytest.skip("no keywords for this question")
    text = " ".join(row["retrieval_context"]).lower()
    assert any(k.lower() in text for k in keywords), f"none of {keywords} in the retrieved chunks"


@pytest.mark.llm
@pytest.mark.parametrize("row", CASES)
def test_answer_quality(row, judge):
    """DeepEval: the answer is relevant, faithful to the chunks, and the chunks are relevant (and complete, if a reference answer exists)."""
    require_ok(row)
    metrics = [
        AnswerRelevancyMetric(threshold=threshold("answer_relevancy", 0.7), model=judge),
        FaithfulnessMetric(threshold=threshold("faithfulness", 0.7), model=judge),
        ContextualRelevancyMetric(threshold=threshold("contextual_relevancy", 0.4), model=judge),
    ]
    if row.get("expected_output"):
        metrics += [
            ContextualPrecisionMetric(threshold=threshold("contextual_precision", 0.5), model=judge),
            ContextualRecallMetric(threshold=threshold("contextual_recall", 0.6), model=judge),
        ]
    assert_test(to_test_case(row), metrics)
