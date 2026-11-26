---
name: craft-template
description: >-
  Use this skill when starting a WordCraft (.docx) or DeckCraft (.deckcraft /
  .pptx) deliverable from a reusable starter blueprint, filling a user's
  existing .dotx/.potx/.thmx template, or saving a finished design as a reusable
  template.
---

# Craft Template (Starter Blueprints + BYOT)

Accelerate consistent document and presentation authoring using reusable starter blueprints, Bring-Your-Own-Template (BYOT) files, and ArtCraft's native template commands.

## Mode A — Starter Blueprints (`./resources/`)

Pick the blueprint matching the user's goal, customize `{{PLACEHOLDER}}` tokens, render any Mermaid diagrams via `mermaid-render` (white `#FFFFFF` PNG), then build via `wordcraft-author` or `deckcraft-author`:

| Blueprint | Target App | Use Case |
| :--- | :--- | :--- |
| [academic-report.md](./resources/academic-report.md) | WordCraft (`.docx`) | University / engineering reports (Cover, TOC, Sections, BoM/Test tables, IEEE References, Appendix) |
| [technical-spec.md](./resources/technical-spec.md) | WordCraft (`.docx`) | Architecture specs, RFCs, and system design docs with Mermaid block PNGs |
| [business-proposal.md](./resources/business-proposal.md) | WordCraft (`.docx`) | Client proposals, executive summary, scope, timeline, and pricing table |
| [sop-runbook.md](./resources/sop-runbook.md) | WordCraft (`.docx`) | Standard Operating Procedures & incident runbooks with step tables & verification |
| [executive-deck.md](./resources/executive-deck.md) | DeckCraft (`.deckcraft`/`.pptx`) | 8-slide narrative deck with varied master layouts, KPI cards, and speaker notes |
| [poster-a3.md](./resources/poster-a3.md) | DeckCraft (`.deckcraft`/`.pdf`) | 1-page A3 infographic summary poster (Problem, Architecture PNG, Trade-offs, Results) |

## Mode B — Bring Your Own Template (BYOT)

When the user supplies `.dotx`, `.docx`, `.potx`, `.thmx`, or `.deckcraft`:
1. **WordCraft:** Load via `file.newFromTemplate` or `open_document` inside `--automation-read-root`. Inspect styles/placeholders with `inspect_document`, replace `{{PLACEHOLDER}}` tokens without breaking header/footer or style definitions, and save as a new `.docx` inside `--automation-write-root`.
2. **DeckCraft:** Load `.deckcraft`/`.potx` via `open_presentation` or apply `.thmx`/`.potx` theme via `design.browseTheme`. Populate master placeholders (keeping `.deckcraft` as master source) and verify via `deckcraft-visual-qa`.

## Mode C — Save as Reusable Template

To turn a polished `.docx` or `.deckcraft` into a reusable template:
1. Replace project-specific values with clear `{{PLACEHOLDER}}` tokens.
2. Save via `file.saveTemplate` (WordCraft `.dotx`, DeckCraft `.potx`/template) inside `--automation-write-root` (remember WordCraft personal templates support one subfolder level and <= 500 entries).
