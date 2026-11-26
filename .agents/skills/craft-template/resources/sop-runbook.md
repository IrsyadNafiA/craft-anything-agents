# Blueprint: SOP & Operations Runbook (WordCraft `.docx`)

- **Page Contract:** A4, Narrow/Normal margins, running header (`{{SOP_ID}} | {{SERVICE_NAME}}`), page `x of y`, crisp monospace for commands.
- **Structure:**
  1. **Control Table:** SOP ID, Owner, Last Reviewed (`{{DATE}}`), Severity/SLA.
  2. **Purpose, Scope & Prerequisites (`Heading 1`).**
  3. **Workflow Overview:** Mermaid decision/escalation flow -> white-BG PNG (`mermaid-render`) embedded via `insert.picture`.
  4. **Step-by-Step Procedure (`Heading 1` + Table):** Step #, Action, Command/Tool, Expected Verification Output.
  5. **Rollback, Troubleshooting & Escalation Contacts (`Heading 1` + Table).**
- **Verification:** `inspect_document` (ensure repeating table headers on multi-page procedures via `table.repeatHeader`).
