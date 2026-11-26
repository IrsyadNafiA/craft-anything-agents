---
name: deckcraft-visual-qa
description: >-
  Use this skill to visually inspect a DeckCraft .pptx presentation by rendering
  every slide to PNG, auditing the rendered images and layout bounds for text
  overflow, overlapping shapes, alignment, contrast, and density, and fixing
  defects in a closed loop until all slides pass.
---

# DeckCraft Visual QA

Never assume a generated slide deck looks clean from JSON state alone — render every slide to PNG, inspect it visually, and iterate until every slide passes.

Read [references/visual-qa-rubric.md](./references/visual-qa-rubric.md) for the complete defect checklist and pass/fail thresholds.

## Workflow

### 1. Execution Mode Check (MCP-First, CLI Fallback)

1. Prefer active **DeckCraft MCP** tools for inspecting slides and exporting PNG previews.
2. Otherwise fall back to `deckcraft-cli` (discover exact render/export flags first via `deckcraft-cli commands` and `deckcraft-cli describe <cmd>`).
3. Ensure the PNG output folder sits inside `--automation-write-root` when running in sandboxed mode.

### 2. Render All Slides to PNG

Export every slide of the presentation to numbered PNG files using `deckcraft-cli render <deck> --all` (writes `slide-01.png`, `slide-02.png`, ...) or `file.export { all: true }` in a scratch/QA directory (note: `deckcraft-cli convert` writes only slide 1 for PNG/JPEG).
- Confirm the number of rendered PNG files matches the deck's total slide count.
- Use `slide.colorAt` when verifying exact foreground/background contrast hex values.

### 3. Dual Inspection (Vision + Structural State)

Inspect **each** rendered PNG image visually (using file/image reading) alongside slide/shape JSON metadata if available, checking every item in [references/visual-qa-rubric.md](./references/visual-qa-rubric.md):

1. **Text Overflow & Clipping:** Text cut off by box edges, overflowing cards, or colliding with footers/slide numbers.
2. **Overlapping Elements:** Shapes, labels, or connectors colliding unintentionally.
3. **Alignment & Grid Discipline:** Off-grid cards, uneven gutters, or inconsistent margins.
4. **Contrast & Legibility:** Low-contrast text on colored cards or tiny fonts (< 12 pt body).
5. **Density & Whitespace:** Walls of text violating the >= 30% whitespace rule.

### 4. Fix-and-Rerender Loop (Up to 3 Iterations)

If any slide fails:
1. Group defects per slide and apply targeted DeckCraft fixes (adjust bounds, tighten copy, or **split an overloaded slide into two** — never shrink body text below readable floor just to force-fit).
2. Re-render the modified slide(s) to PNG.
3. Re-inspect the updated PNG(s) to confirm the defect is resolved and no new overlap appeared.
4. If a slide still overflows after 3 focused iterations because source content exceeds slide capacity, stop and report the exact trade-off to the user.

### 5. Final QA Report

Output a concise slide-by-slide table (`Slide # | Status (PASS/FAIL) | Issues Found & Fixed | Notes`) and confirm the clean `.pptx` is saved before recommending `deckcraft-export`.
