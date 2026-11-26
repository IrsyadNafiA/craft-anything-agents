# Blueprint: 1-Page Infographic Poster A3 (DeckCraft `.deckcraft` -> `.pdf` / `.jpg`)

- **Canvas Contract:** Single slide sized to **A3** (Portrait `842×1191` pt or Landscape `1191×842` pt), high-contrast title banner, structured 2- or 3-column card grid, minimum 14 pt body equivalent for A3 print legibility.
- **Sections on 1 Page:**
  1. **Top Banner:** Project Title, Author/ID (`{{AUTHOR}} | {{ID}}`), Institution/Org, QR/Repo link.
  2. **Column 1 — Problem & Objectives:** Quantified problem statement, constraints, key KPIs.
  3. **Column 2 — System Architecture & Flow:** Embedded white-BG (`#FFFFFF`) Mermaid PNG (`mermaid-render`) + hardware/workflow highlights.
  4. **Column 3 — Evaluation, Cost/BoM & Impact:** Decision Matrix summary, total cost/ROI card, and verification outcomes.
- **Verification:** Export via `deckcraft-visual-qa` at high scale (`scale >= 2`), inspect rendered PNG for zero clipping/overlap, then export A3 PDF + high-res JPG via `deckcraft-export`.
