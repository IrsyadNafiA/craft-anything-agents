# WordCraft Document Structure Checklist

Verify these criteria using `inspect_document` before finalizing any authored `.docx`:

## 1. Style & Hierarchy Integrity
- [ ] Document title uses the `Title` (or cover) style, not an oversized `Normal` paragraph.
- [ ] Headings use native `Heading 1` / `Heading 2` / `Heading 3` styles so the navigation pane and Table of Contents stay accurate.
- [ ] Heading levels never skip (no `H1` directly to `H3`).
- [ ] No fake lists built from manual hyphens/spaces when native bulleted or numbered list styles apply.

## 2. Layout & Pagination Hygiene
- [ ] No empty spacer paragraphs stacked to push content onto the next page — use explicit page breaks or spacing-before/after styles.
- [ ] No orphan headings sitting alone at the bottom of a page.
- [ ] Multi-page documents include a subtle header (document title/section) and footer (page numbers / confidentiality or date).
- [ ] Margins and line spacing are consistent across all sections.

## 3. Tables & Callouts
- [ ] Every data table has a clearly styled header row.
- [ ] Numeric columns are right-aligned (or decimal-aligned); text columns are left-aligned.
- [ ] Long tables do not split awkwardly without repeating headers where supported.

## 4. Language & Content Completeness
- [ ] Content language matches the user prompt's language (e.g., Bahasa Indonesia or English) consistently throughout headings, body, headers, and footers.
- [ ] Zero leftover `TODO` / `[TBD]` / placeholder tokens unless explicitly marked for user sign-off.
