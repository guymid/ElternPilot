"""AI review (Review & PDF tab) of the demo family's application."""
import pytest
from deepeval import assert_test
from deepeval.metrics import FaithfulnessMetric, GEval
from deepeval.test_case import SingleTurnParams

from helpers import params, require_ok, threshold, to_test_case

CASES = params("review")


@pytest.mark.parametrize("row", CASES)
def test_findings_are_well_formed(row):
    require_ok(row)
    findings = row["output"]["findings"]
    assert 0 < len(findings) <= 6, f"{len(findings)} findings (expected 1–6)"
    assert all(f["level"] in ("error", "warning", "tip") for f in findings)


@pytest.mark.parametrize("row", CASES)
def test_citations_exist(row):
    """Every cited chunk id is a real chunk of the public index."""
    require_ok(row)
    assert not row["output"]["unknown_citations"], f"unknown ids: {row['output']['unknown_citations']}"


@pytest.mark.llm
@pytest.mark.parametrize("row", CASES)
def test_review_quality(row, judge):
    require_ok(row)
    metrics = [
        GEval(
            name="Useful review",
            criteria=row["criteria"],
            evaluation_params=[SingleTurnParams.INPUT, SingleTurnParams.ACTUAL_OUTPUT, SingleTurnParams.RETRIEVAL_CONTEXT],
            threshold=threshold("geval", 0.6),
            model=judge,
        )
    ]
    if row.get("retrieval_context"):
        metrics.append(FaithfulnessMetric(threshold=threshold("faithfulness", 0.7), model=judge))
    assert_test(to_test_case(row), metrics)
