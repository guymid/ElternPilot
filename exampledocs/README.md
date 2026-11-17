# Example documents for testing uploads

These are fictional test documents, one or more for every document type ElternPilot asks for. Every document is watermarked **MUSTER · SPECIMEN** and none is a real certificate. All numbers are invented. The IBANs and tax IDs have valid checksums so they pass the app's checks.

Regenerate them with `python -I scripts/make_exampledocs.py exampledocs`. To use other names, add `--names Father,Mother,Child,Sibling,Last`.

## The family

| | |
|---|---|
| Parent A, birth mother | **Eva Middleton**, born 12.07.1990, German. Employed full-time at Mainblick Logistik GmbH, €4,800 gross / €2,992.87 net. Small side business with profit under €35 a month. |
| Parent B, father | **Guy Middleton**, born 03.02.1987, British, so he needs a residence document. Self-employed web developer with a 2025 profit of €57,050. |
| Child | **Katarina Middleton**, born **25.03.2026** in Frankfurt am Main, premature (due date 08.05.2026). |
| Sibling | Oliver Middleton, born 10.06.2023. Eva received Elterngeld for him. |
| Address | Musterweg 14, 60489 Frankfurt am Main |

To get the parent assignment right, enter **Eva as parent A (birth parent)** and **Guy as parent B** in the first wizard step. Do this before uploading. The AI uses the names in your answers to decide which parent each document belongs to.

## Files

`manifest.json` lists every file with its expected document type, parent and format. `npx tsx scripts/test-exampledocs.ts exampledocs http://localhost:3000` uploads them all and compares the AI's classification with the manifest. The uploads are added to your local data, and a full run costs about $0.03.

- **01–22** (main folder): documents that fit the family above.
- **90–91**: general documents (health insurance card, bank details) that only provide values.
- **other-scenarios/**: document types that can't apply to this family, such as adoption, single parent, EU institution, childminder and military service. They still classify correctly, but they contradict the family scenario.

The formats are mixed on purpose, so all three of the app's reading paths are tested:
- **Text PDFs:** the text is extracted and sent to the LLM.
- **PNG/JPG images:** these look like scans or photos and go to the vision model.
- **TXT files.**

Signatures are the only checklist item with no upload, because they are signed on paper.
