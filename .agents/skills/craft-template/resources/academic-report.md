# Blueprint: Academic Engineering Report (WordCraft `.docx` -> `.pdf`)

- **Page Contract:** A4, Normal margins, `differentFirstPage`, running header (`{{COURSE}} | {{STUDENT_ID}} - {{STUDENT_NAME}}`), bottom-right `x of y` footer, Arial/Times New Roman 12 pt, 1.15 line spacing.
- **Structure:**
  1. **Cover Page:** Title (`Title` style), Course, Institution Logo, Student Name/ID, Supervisor, Year.
  2. **AI Transparency & Originality Statement (`Heading 1`, `pageBreakBefore`).**
  3. **Table of Contents (`references.toc`, updated after all headings exist).**
  4. **Chapters (`Heading 1`..`Heading 3`):** Background & Stakeholders (`Table`), Requirements & Constraints (`Table`), Concept Generation & Morphological Chart (`Table`), Decision Matrix & Sensitivity (`Table`), Detailed Architecture (render Mermaid to white-BG PNG via `mermaid-render` + `insert.picture`) + BoM (`Table`) + Pinout (`Table`), Verification Plan & Risk Matrix (`Table`).
  5. **References (IEEE/APA) & Appendices.**
- **Verification:** `inspect_document` (0 skipped headings, 0 caret-inside-table spills) + `file.strictReport {}` / `--strict`.
