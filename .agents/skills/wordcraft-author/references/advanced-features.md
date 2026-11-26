# WordCraft Advanced Features (On-Demand)

Load this reference only when the user explicitly requests one of these capabilities:

## 1. Automated References & Citations
- WordCraft supports automated **Tables of Contents**, **footnotes**, and **bibliographies** in **APA, MLA, Chicago, and IEEE** styles.
- Verify the exact MCP tool names or `wordcraft-cli` commands at runtime before inserting citation blocks or updating TOC fields.
- Ensure every in-text citation maps to a bibliography entry and re-run `inspect_document` after updating fields.

## 2. Mail Merge (CSV Data Sources)
- WordCraft supports **mail merge from CSV**, as well as **envelopes** and **labels**.
- Validate the CSV header row first so merge field names match the template placeholders 1-to-1.
- Test with a 2-row sample subset before running a full batch merge, and confirm all outputs stay inside `--automation-write-root`.

## 3. Document Comparison & Technical Math
- WordCraft supports **document comparison** (redlining differences between two `.docx` versions) and `.tex` (LaTeX) import/export.
- When running document comparison, verify both source files sit inside `--automation-read-root` and save the redlined output inside `--automation-write-root`.
