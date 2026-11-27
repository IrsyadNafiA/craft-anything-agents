---
name: mermaid-render
description: >-
  Use this skill whenever authoring or exporting Mermaid flow diagrams for
  ArtCraft documents, presentations, or markdown docs. Automatically renders
  every Mermaid diagram to a high-DPI PNG image with a pure white background
  (#FFFFFF) ready for embedding into WordCraft (.docx) and DeckCraft (.pptx).
---

# Mermaid Render (White-Background PNG)

Render Mermaid diagrams to crisp, pure **white-background (`#FFFFFF`) PNG** images via [scripts/render-mermaid.mjs](./scripts/render-mermaid.mjs).

Read [references/diagram-styling.md](./references/diagram-styling.md) for styling rules that keep diagrams legible in WordCraft `.docx` and DeckCraft `.pptx` deliverables.

## Why This Skill Exists

WordCraft and DeckCraft do **not** render raw SVG or plain Mermaid code blocks into vector graphics automatically — they embed **PNG/JPEG** images cleanly (`insert.picture` / `insert_picture`).
ASCII/Unicode box-drawing or arrow-chain block/interface diagrams inside `.docx`/`.pptx` (including appendices) should also be converted to Mermaid and rendered as white-background PNGs instead of remaining as fragile monospace text.

## Workflow

### 1. Author Clean Mermaid Source

- Follow [references/diagram-styling.md](./references/diagram-styling.md): quote labels containing parentheses, slashes, or colons, and avoid HTML tags.
- Use `flowchart LR`, `flowchart TD`, `sequenceDiagram`, or `stateDiagram-v2`.

### 2. Render to White-Background PNG (`#FFFFFF`)

Choose either single-diagram mode or Markdown extraction mode:

- **Single `.mmd` file:**
  ```bash
  node .agents/skills/mermaid-render/scripts/render-mermaid.mjs --input flow.mmd --output out/flow.png
  ```
- **All ```` ```mermaid ```` blocks inside a `.md` file:**
  ```bash
  node .agents/skills/mermaid-render/scripts/render-mermaid.mjs --from-markdown docs/workflows.md --out-dir docs/assets --prefix workflow
  ```

Defaults: `--bg FFFFFF` (pure white background) and `--scale 2` (crisp retina resolution). Pass `--offline` for confidential diagrams so only local `mmdc` is used.

### 3. Verify & Embed

1. Confirm each output `.png` exists, is non-empty, and starts with valid PNG bytes (`--dry-run` previews targets without writing).
2. Visually inspect the rendered PNG (or verify white background & zero clipped labels).
3. Embed directly into WordCraft (`insert.picture`) or DeckCraft (`insert_picture`), keeping outputs inside `--automation-write-root` when sandboxed.
4. Audit the target deliverable (e.g., via `inspect_document`) to confirm zero unconverted Mermaid code blocks or ASCII/box-drawing diagram paragraphs remain in body sections or appendices.
