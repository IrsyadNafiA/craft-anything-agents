# DeckCraft Presentation Standards

1. **Master-First Construction:**
   - Configure theme colors, typography, slide size, and master layouts/placeholders before populating individual slides.

2. **Visual Hierarchy & Anti-Bullet-Dump:**
   - Enforce one clear takeaway per slide and rotate slide archetypes (title, section divider, 2-column comparison, KPI cards, diagram, statement).
   - Keep body text >= 14 pt (never shrink below 11 pt to force-fit; split into two slides instead) and preserve >= 30% whitespace.

3. **Mandatory Speaker Notes & Indexing Hygiene:**
   - Every content slide must include concise presenter speaker notes covering the spoken narrative and transition cue.
   - Slide indices in commands are 0-based (`960×540` pt default canvas); keep `.deckcraft` as the lossless native source and pre-render SVG/HEIC assets to PNG.

4. **Closed-Loop Visual QA:**
   - Never rely solely on JSON state for visual quality. Render all slides to PNG (`render --all` or `file.export { all: true }`, never `convert`) and audit via `deckcraft-visual-qa` before final export. Never apply `/caveman` compression inside slide text or speaker notes.
