---
name: deckcraft-export
description: >-
  Use this skill when exporting a finished DeckCraft presentation to .pptx,
  PDF (slides, speaker notes, or handouts), PNG/JPEG slide images, outlines, or
  animated GIFs via MCP or deckcraft-cli.
---

# DeckCraft Export

Deliver verified presentation artifacts from **DeckCraft** in the exact format(s) requested by the user.

Read [references/export-presets.md](./references/export-presets.md) for format options, notes/handout considerations, and CLI export checks.

## Supported Output Formats

DeckCraft supports saving **`.pptx`** and exporting to **PDF** (slides, speaker notes, handouts), **PNG / JPEG** slide images, **outlines**, and **animated GIFs**.

## Workflow

### 1. Pre-Flight Check

1. Confirm whether `deckcraft-visual-qa` has already run on the current version of the deck. If not, warn the user and offer to run `deckcraft-visual-qa` first before final PDF/PPTX delivery.
2. If the user requested **PDF with speaker notes** or **handouts**, verify that speaker notes actually exist on content slides.
3. Confirm input `.pptx` sits inside `--automation-read-root` and output target(s) sit inside `--automation-write-root` when running sandboxed.

### 2. Execution Mode & Runtime Command Check

1. Prefer active **DeckCraft MCP** export tools if connected.
2. Otherwise use `deckcraft-cli` — always inspect exact export flags/commands first with `deckcraft-cli commands` and `deckcraft-cli describe <export-cmd>` (never guess undocumented flags).
3. If neither MCP nor `deckcraft-cli` is available, stop and recommend `/setup-artcraft`.

### 3. Execute Export

Run the requested export(s):
- **Editable deck:** `.pptx`
- **Review / distribution:** PDF (standard slides, speaker notes view, or multi-slide handouts)
- **Web / thumbnail preview:** PNG or JPEG slide sequence
- **Outline / motion:** Outline text export or animated GIF

### 4. Post-Export Verification

Verify on disk before reporting success:
- Command/tool completed with exit status `0` and zero errors.
- Every expected output file exists and is non-empty.
- For `.pptx` exports, re-open/check with `deckcraft-cli info <out.pptx>` to confirm slide count and titles match (keep `.deckcraft` as the lossless master source).
- For PDF handouts, confirm `perPage` is one of `1 | 2 | 3 | 4 | 6 | 9`.
- For multi-slide image exports (PNG/JPEG), confirm the exported image count matches the deck's slide count (use `file.export { all: true }` or `render --all`, never `convert`).

Report all generated file paths, formats, and slide counts concisely.
