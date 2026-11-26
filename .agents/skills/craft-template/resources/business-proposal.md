# Blueprint: Business Proposal (WordCraft `.docx` -> `.pdf`)

- **Page Contract:** A4, Normal margins, `differentFirstPage`, branded header/footer, clean 11–12 pt sans-serif typography, 1.15 spacing.
- **Structure:**
  1. **Cover Page:** Proposal Title, Client (`{{CLIENT_NAME}}`), Prepared By (`{{COMPANY_NAME}}`), Date (`{{DATE}}`).
  2. **Executive Summary (`Heading 1`):** Client pain points, proposed outcome, headline ROI.
  3. **Scope & Solution Architecture (`Heading 1`):** Deliverables table + optional process flow PNG (`mermaid-render`, `#FFFFFF` background).
  4. **Timeline & Milestones (`Heading 1` + Table):** Phase, Deliverable, Owner, Target Week.
  5. **Investment / Pricing & Terms (`Heading 1` + Table):** Line items, unit cost, total, payment milestones, validity.
- **Verification:** `inspect_document` + `file.strictReport {}` before PDF delivery.
