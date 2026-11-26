# Blueprint: Executive Pitch / Project Deck (DeckCraft `.deckcraft` -> `.pptx` / `.pdf`)

- **Canvas Contract:** 16:9 (`960×540` pt), light master theme, body >= 14 pt, >= 30% whitespace, mandatory speaker notes on every content slide.
- **8-Slide Archetype Map:**
  1. **Slide 1 (Title):** Deck title, subtitle, presenter (`{{AUTHOR}}`), date (`{{DATE}}`).
  2. **Slide 2 (Context / Problem):** 3-card or 2-column pain summary with quantified baseline.
  3. **Slide 3 (Objectives & Constraints):** Clean 2-column split (Criteria vs Constraints).
  4. **Slide 4 (Option Trade-offs):** Compact comparison table or scored chart.
  5. **Slide 5 (System Architecture):** Embedded high-DPI white-BG Mermaid PNG (`mermaid-render`) + 3 concise callouts.
  6. **Slide 6 (Implementation / Metrics):** 2x2 KPI Grid (large metric + short label).
  7. **Slide 7 (Risks & Mitigations):** 3-row concise Risk/Mitigation table.
  8. **Slide 8 (Recommendation & Next Steps):** Statement slide + 3 dated action items.
- **Verification:** Run `deckcraft-visual-qa` (`render --all` PNG loop) before `deckcraft-export`.
