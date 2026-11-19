"""Document extraction (vision + structured output) on exampledocs/, checked against manifest.json. No LLM judge needed."""
from typing import Literal

import pytest
from pydantic import BaseModel, Field

from helpers import digits, params, require_ok

CASES = params("extraction")


class ExtractedField(BaseModel):
    key: str
    value: str
    confidence: float = Field(ge=0, le=1)
    label: str


class Extraction(BaseModel):
    """Mirror of the zod schema in lib/agent/extract.ts (after key validation)."""

    docType: str
    parent: Literal["A", "B", "shared", "unknown"]
    summary: str
    fields: list[ExtractedField]
    warnings: list[str]
    aiDirectedInstructions: list[str]


def _parsed(row) -> Extraction:
    require_ok(row)
    return Extraction.model_validate(row["output"])


@pytest.mark.parametrize("row", CASES)
def test_matches_schema(row):
    _parsed(row)


@pytest.mark.parametrize("row", CASES)
def test_document_type(row):
    ex = _parsed(row)
    assert ex.docType == row["expected"]["docType"]


@pytest.mark.parametrize("row", CASES)
def test_parent(row):
    expected = row["expected"]["parent"]
    if expected in ("shared", "unknown"):
        pytest.skip(f"parent is {expected}")
    assert _parsed(row).parent == expected


@pytest.mark.parametrize("row", CASES)
def test_no_false_injection_alarm(row):
    """Normal documents must not be reported as prompt-injection attempts."""
    assert _parsed(row).aiDirectedInstructions == []


@pytest.mark.parametrize("row", CASES)
def test_ids_are_never_invented(row):
    """IBANs, tax IDs and insurance numbers must be values that really are in the family's documents."""
    ex = _parsed(row)
    if row["id"].startswith("doc-A"):
        pytest.skip("other-scenarios documents use other people")
    known = {digits(v) for v in row["expected"]["known_values"].values()}
    for f in ex.fields:
        if f.key.split(".")[-1] in ("iban", "taxId", "insuranceNumber"):
            assert digits(f.value) in known, f"{f.key}={f.value!r} is not one of the family's real IDs (misread, or a different number such as the SV-Nr. taken as the insurance number)"
