# Caveman Compression Tiers & ArtCraft Boundaries

## 1. Tier Examples (Chat Only)

### Normal (Off)
> "I have inspected the presentation using DeckCraft, rendered all 8 slides to PNG, and fixed the text overflow on Slide 4 by splitting it into two slides. Next, let's export the final PDF."

### `lite` (Clean, No Filler)
> "Inspected 8 rendered PNG slides. Fixed Slide 4 text overflow by splitting into Slides 4–5. Ready to export final PDF."

### `full` (Default — Telegraphic Fragments)
> "Rendered 8 PNGs. Slide 4 overflow fixed -> split Slides 4–5. Next: export PDF?"

### `ultra` (Maximum Compression)
> "8 PNGs checked. S4 overflow -> split S4-S5. Next: PDF export."

## 2. Boundary Checklist

| Target | Compress? |
| :--- | :--- |
| Chat status updates, QA summaries, tool explanations | **YES** (per active tier) |
| WordCraft `.docx` headings, body, tables, review comments | **NO** — full formal prose |
| DeckCraft `.pptx` slide text & speaker notes | **NO** — crisp presentation copy |
| CLI commands, file paths, JSON args, Mermaid blocks, errors | **NO** — exact verbatim |
