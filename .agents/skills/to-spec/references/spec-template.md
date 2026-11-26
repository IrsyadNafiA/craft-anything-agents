# Deliverable Specification: `<Project Title>`

- **Target Formats & Paths:** (all outputs inside `--automation-write-root`)
- **Language & Audience:** `<language>` | `<audience>`
- **Formatting Contract:** Font, spacing, margins, slide ratio/theme, header/footer rules

## 1. Single Source of Truth (Locked Invariants)
- Key numbers, constraints, BoM totals, pinouts, terminology that MUST match everywhere.

## 2. Structural Outline / Slide Map
- Ordered `H1 -> H2 -> H3` + tables (WordCraft), or numbered slides + master layout + takeaway (DeckCraft).

## 3. Acceptance & Verification Gates
- WordCraft: `inspect_document` (0 skipped headings, 0 empty break hacks), `file.strictReport {}` / `--strict` pass.
- DeckCraft: `deckcraft-visual-qa` PNG audit PASS on all slides + `deckcraft-cli info` match.

## 4. Open Placeholders (`[ISI DATA LAPANGAN: ...]`)
- List exact items the human owner will populate post-generation.
