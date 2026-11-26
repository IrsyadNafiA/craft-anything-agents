# Blueprint: Technical Specification / RFC (WordCraft `.docx`)

- **Page Contract:** A4 or Letter, Normal margins, running header (`{{DOC_ID}} | {{TITLE}}`), bottom-right page numbers, 11–12 pt body, 1.15 line spacing.
- **Structure:**
  1. **Header Metadata Table:** Doc ID, Author (`{{AUTHOR}}`), Status (`Draft|Review|Approved`), Date (`{{DATE}}`).
  2. **Context & Goals / Non-Goals (`Heading 1` / `Heading 2`).**
  3. **System Architecture (`Heading 1`):** Author Mermaid `flowchart` / `sequenceDiagram` -> render white-BG PNG (`#FFFFFF`) via `mermaid-render` -> embed via `insert.picture`.
  4. **Data Model, API / Interface Contracts & Error Handling (`Heading 1` + Tables).**
  5. **Security, Observability & Rollout / Verification Plan (`Heading 1`).**
- **Verification:** `inspect_document` + `wordcraft-review` (Track Changes if iterating) + `--strict` PDF export.
