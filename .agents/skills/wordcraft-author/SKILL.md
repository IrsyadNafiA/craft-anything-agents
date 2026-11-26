---
name: wordcraft-author
description: >-
  Use this skill when creating a new .docx document or restructuring content in
  WordCraft. Enforces semantic styles, outline-first planning, structured tables
  and headers/footers, and closed-loop verification via inspect_document.
---

# WordCraft Author

Create clean, production-grade `.docx` documents in **WordCraft** using real semantic styles and closed-loop inspection.

Read [references/document-structure-checklist.md](./references/document-structure-checklist.md) for layout and style standards, [references/automation-conventions.md](./references/automation-conventions.md) for WordCraft caret/story guardrails and format limits, or [references/advanced-features.md](./references/advanced-features.md) only when the user requests mail merge, citations/bibliography, footnotes, or LaTeX math.

## Workflow

### 1. Execution Mode Check (MCP-First, CLI Fallback)

1. Prefer active **WordCraft MCP** tools if connected.
2. If no WordCraft MCP server is available, fall back to `wordcraft-cli` (`wordcraft-cli run --script <job.json>` or `wordcraft-cli convert` for Markdown-to-DOCX seeding followed by WordCraft styling).
3. If neither MCP nor `wordcraft-cli` is available, stop and recommend running `/setup-artcraft`.

### 2. Runtime Command Discovery

Never guess internal WordCraft command names or arguments.
- In MCP mode: inspect the live WordCraft tool schemas exposed in your session.
- In CLI mode: inspect available commands/help from `wordcraft-cli` before generating scripts.

### 3. Outline & Document Plan First

Before writing content into the document:
- Confirm the document type (proposal, SOP, technical spec, report, memo), target audience, and language (always match the user's requested language).
- Draft a concise section outline (Title, Metadata/Summary, H1/H2/H3 hierarchy, tables/figures, optional Table of Contents, and page header/footer scheme).
- If editing an **existing** user `.docx` rather than authoring a new file, switch to `wordcraft-review` so Track Changes are preserved.

### 4. Build with Real Styles (No Visual Hacks)

- Use WordCraft's semantic style system (`Title`, `Heading 1`, `Heading 2`, `Heading 3`, `Normal`, list styles, quote/code styles) instead of manually sizing bold paragraphs to fake headings.
- Configure headers, footers, page numbers, and Table of Contents where appropriate for multi-page documents.
- Format tables with explicit header rows, readable column widths, and consistent cell padding.
- Keep paragraphs scannable: lead sections with clear topic sentences and use lists or comparison tables instead of walls of text.
- **Templates & Diagrams:** If starting from a standard blueprint or user `.dotx` template, use `craft-template`. Whenever a Mermaid flow is included, render it to a white-background (`#FFFFFF`) PNG via `mermaid-render` and embed it with `insert.picture` instead of leaving plain Mermaid code alone.

### 5. Closed-Loop Verification (`inspect_document`)

Before declaring the document done:
1. Run `inspect_document` (or the active WordCraft JSON inspection tool) to parse the document tree, styles, and layout structure.
2. Verify against [references/document-structure-checklist.md](./references/document-structure-checklist.md):
   - No skipped heading levels (e.g., `H1` -> `H3` without `H2`).
   - No orphan headings at the bottom of a page or empty trailing paragraphs.
   - Tables, lists, and TOC entries render cleanly with consistent styles.
3. Fix any defects found, re-run `inspect_document`, and save the `.docx` inside the allowed write root (`--automation-write-root` when sandboxed).

### 6. Handoff

Report the saved `.docx` path, outline summary, and any remaining placeholders for user input. Recommend `wordcraft-review` if a second-pass audit is needed, or `wordcraft-convert` if a PDF deliverable is required.
