# DeckCraft Visual QA Rubric

Score every rendered slide PNG against these five defect categories before marking a slide `PASS`.

## 1. Critical Defects (Always `FAIL`)
- **Text Clipping / Truncation:** Words cut off by a placeholder, shape border, or slide edge.
- **Element Collision:** Unintended overlap between text blocks, shapes, icons, charts, or footer/slide numbers.
- **Unreadable Contrast:** Light text on light background, dark text on dark shape, or text crossing a busy gradient/border without contrast backing.
- **Unresolved Placeholders:** Default `"Click to add title"`, `"Lorem ipsum"`, or `[TBD]` tokens left visible.

## 2. Layout & Typography Defects (`FAIL` if distracting)
- **Misaligned Grid:** Cards or columns noticeably misaligned horizontally/vertically or having unequal spacing gutters.
- **Cramped Margins:** Content sitting flush against slide edges (< 5% margin) or colliding with header/footer zones.
- **Microscopic Text:** Body font visibly below ~12–14 pt equivalent just to cram extra sentences.
- **Inconsistent Master Chrome:** Missing slide number, shifted title baseline, or wrong theme font on one slide compared to siblings.

## 3. Density Check
- Slide should feel balanced with roughly **>= 30% open whitespace**.
- If a slide has > 60–80 words of dense prose, split it into two focused slides or convert prose into a structured 2-column comparison / KPI cards during the fix pass.
