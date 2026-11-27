# WordCraft Automation Conventions & Verified Limits

Distilled from `midasmatterhorn/artcraft-skills` and live WordCraft MCP verification.

## 1. Caret & Story Guardrails (Prevent Misplaced Content)

- **Header/Footer caret trap:** Commands such as `insert.header` and `insert.pageNumber` move the caret into the header/footer story (`story: { part: N }`). Always call `insert.closeHeader` (`{}`) immediately afterward before inserting body content or `references.toc`.
- **Table caret trap:** `insert_table` leaves the caret inside cell `(0, 0)` of the newly inserted table (`path: [idx, 0, 0, 0]`). Always call `caret.docEnd` (`{}`) as the first command before inserting subsequent headings or paragraphs.
- **TOC timing:** Insert `references.toc` after headings exist (or position the caret at the target TOC paragraph with `caret.set` and run `references.toc` + `references.updateToc`).
- **Clean pagination:** Prefer `para.pageBreakBefore: { value: true }` on chapter headings over stacking blank paragraphs.
- **Single-undo text cleanup:** Use `para.removeExtraSpaces`, `para.removeBlank`, `para.convertBreaks`, or `para.spacesToIndent` with `{"scope": "all"}` instead of retyping.
- **Multiple front-matter lists (`Daftar Isi` + `Daftar Tabel` + `Daftar Gambar`):** `references.toc` manages a single document-wide TOC field (calling it twice overwrites the existing TOC in place), and `references.tableOfFigures` skips alphanumeric appendix numbers (e.g., `Gambar B.1`). Use `references.toc` exclusively for the Table of Contents; build List of Tables and List of Figures by placing `insert.bookmark` on each `Caption Tabel` / `Caption Gambar` paragraph and inserting `TOC 1` entries with a right-aligned dot-leader tab stop (`para.tabs: [{ pos: <usableWidthPt>, align: "right", leader: "dot" }]`) plus `insert.crossReference { to: "bookmark", show: "page" }`.
- **Two-line chapter headings that flatten in TOC:** For academic 2-line chapter titles (`BAB I` / `PENDAHULUAN`), put both lines in a single `Heading 1` paragraph separated by `text.lineBreak {}` instead of two `Heading 1` paragraphs, so body pages render 2 centered lines while `DAFTAR ISI` flattens cleanly to one line.
- **Multi-section footer isolation:** When switching from front-matter Roman numerals (bottom-center) to main-body Arabic numerals (top-right, start `1`), explicitly override the main-body section footer (non-inherited) so front-matter Roman numerals do not bleed into the main body, then call `insert.closeHeader {}`.

## 2. Verification & Font Checks

- **`file.strictReport {}` (or CLI `--strict`):** Checks drawn glyphs and pictures before PDF/PNG delivery (CLI exits `3` with JSON report on stderr if a code point cannot be drawn or a picture is missing/undecodable). This verifies render completeness, not layout aesthetics — pair it with `inspect_document` and `render_page`.
- **`font.missing {}`:** Check missing fonts before diagnosing unexpected pagination shifts; `metricCompatible` substitutes preserve line breaks, whereas other fallbacks can reflow pages.

## 3. Multi-Document Addressing & Known Format Limits

- Open multiple documents with `open_document` / `file.new`, inspect IDs with `list_documents`, pass `"doc": <id>` to tools, and close cleanly with `file.closeDocument {id, force?}`.
- **Launcher vs CLI:** The ArtCraft Launcher installs the desktop app, not `wordcraft-cli`; configure explicit binary paths via `/setup-artcraft`.
- **Known limits:** `.doc` is read-only (never writes Word 97–2003); MHT opens but cannot save; SVG/ICO/HEIC images do not load (convert logos/diagrams to PNG first); charts/SmartArt/OLE/native ink imported from Word are preserved on save as read-only (WordCraft's own charts/SmartArt remain editable).
- **Do not:** drive GUI blindly by guessed coordinates, assume headless sessions write auto-recovery snapshots, or expect `view.arrangeAll` / `view.sideBySide` to run headlessly.
