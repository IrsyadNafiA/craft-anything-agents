---
name: to-spec
description: >-
  Use this skill when the user invokes /to-spec to turn a grilled brief or
  conversation into a structured ArtCraft Deliverable Specification with outline,
  Single Source of Truth invariants, and verification gates.
disable-model-invocation: true
---

# To Spec (ArtCraft Deliverable Specification)

Synthesize resolved decisions into an actionable specification before generating `.docx` or `.pptx` artifacts. Adapted from `mattpocock/skills`.

Read [references/spec-template.md](./references/spec-template.md) for the specification layout.

## Workflow

1. **Gather Inputs:** Read any brief in `docs/briefs/` plus the active conversation decisions and target workspace constraints (`--automation-read-root`, `--automation-write-root`).
2. **Draft Deliverable Spec:** Write `docs/specs/<slug>.md` using [references/spec-template.md](./references/spec-template.md), including:
   - Target artifact paths and formats (`.docx`, `.pdf`, `.deckcraft`, `.pptx`, PNGs).
   - Complete chapter/section hierarchy (`H1–H3`) or slide-by-slide layout archetype plan.
   - **Single Source of Truth** table (locked numbers, constraints, BoM, pinouts, terminology).
   - Formatting & verification contract (`inspect_document`, `file.strictReport`/`--strict`, `deckcraft-visual-qa`).
   - Explicit list of `[ISI DATA LAPANGAN: ...]` / `[TBD]` placeholders.
3. **Confirm & Hand Off:** Present the spec path and ask whether to split into atomic tickets with `/to-tickets` (recommended for multi-chapter or multi-file bundles) or execute directly with `/implement`.
