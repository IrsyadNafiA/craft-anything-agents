---
name: deckcraft-author
description: >-
  Use this skill when creating a new .pptx presentation or restructuring slides
  in DeckCraft. Enforces runtime command discovery, master-first themes and
  layouts, anti-bullet-dump visual hierarchy, and mandatory speaker notes.
---

# DeckCraft Author

Build clean, executive-ready `.pptx` presentations in **DeckCraft** using master layouts, varied visual archetypes, and speaker notes.

Read [references/slide-design-principles.md](./references/slide-design-principles.md) for layout archetypes and density rules, [references/automation-conventions.md](./references/automation-conventions.md) for coordinates, 0-based indexing, `.deckcraft` vs `.pptx`, and MCP startup rules, or [references/motion-and-shapes.md](./references/motion-and-shapes.md) only when the user requests Morph transitions, animations, or custom vector shapes.

## Workflow

### 1. Execution Mode Check (MCP-First, CLI Fallback)

1. Prefer active **DeckCraft MCP** tools (headless sandboxed or live GUI bridge such as `--connect 127.0.0.1:7990`).
2. If no DeckCraft MCP server is connected, fall back to `deckcraft-cli` (`deckcraft-cli run ...`).
3. If neither MCP nor `deckcraft-cli` is available, stop and recommend `/setup-artcraft`.

### 2. Runtime Command Discovery

Never guess DeckCraft command names or JSON parameter schemas.
- In MCP mode: inspect the active DeckCraft MCP tool schemas in your session.
- In CLI mode: run `deckcraft-cli commands` to list available commands, and `deckcraft-cli describe <command>` (for example `deckcraft-cli describe slide.new`) to inspect exact parameter syntax before issuing edits.

### 3. Narrative & Slide Plan First

Before creating slides:
- Confirm audience, goal, total slide count, slide aspect ratio (default 16:9), and language (match the user prompt's language).
- Draft a **one-takeaway-per-slide** outline using varied slide archetypes (Title, Agenda/Section Divider, Problem/Context, 2-Column Comparison, KPI/Metric Cards, Process/Diagram, Summary/Next Steps).
- **Anti-bullet-dump rule:** Never produce 5 consecutive title-plus-bullet slides. Break dense text into comparisons, cards, timelines, or concise callouts.

### 4. Master-First Construction

Always establish the presentation foundation **before** populating individual slides:
1. Configure theme colors, typography pairing, slide size, and footer/slide-number placeholders.
2. Select and use **master layouts** and their inherited placeholders rather than manually drawing raw text boxes on blank slides for standard structures.
3. Keep text concise inside placeholders (aim for <= 6–8 words per bullet, >= 30% whitespace).
4. **Templates & Diagrams:** Use `craft-template` when starting from a blueprint (e.g., Executive Deck or Poster A3) or a user `.potx`/`.thmx`/`.deckcraft` template. Whenever adding a Mermaid process/architecture diagram, render it to a white-background (`#FFFFFF`) PNG via `mermaid-render` first and embed via `insert_picture`.

### 5. Mandatory Speaker Notes

Every content slide MUST include speaker notes containing:
- The core spoken message (what the presenter says, not a verbatim copy of the slide bullets).
- Key data caveats or transition cue to the next slide.

### 6. Save & Hand Off to Visual QA

1. Save the `.pptx` inside the allowed write root (or commit changes in live bridge mode).
2. **Always recommend running `deckcraft-visual-qa`** next to render every slide to PNG and verify there is zero text clipping, overlap, or contrast failure before exporting.
