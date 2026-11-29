---
name: ask-craft
description: >-
  Use this skill when the user invokes /ask-craft or is unsure which ArtCraft
  workflow skill fits their document, presentation, review, or setup goal.
disable-model-invocation: true
---

# Ask Craft (Workflow Router)

Route the user to the right skill or pipeline in `craft-anything-agents` based on their goal and readiness.

## Routing Decision Table

| User Situation | Recommended First Skill | Full Pipeline |
| :--- | :--- | :--- |
| First time on this machine/repo; MCP/CLIs not wired | `/setup-artcraft` | `/setup-artcraft` -> target workflow |
| Check for or apply updates to WordCraft/DeckCraft CLIs or skills | `/update-artcraft` | `/update-artcraft` |
| Starting from a reusable blueprint or user `.dotx`/`.potx`/`.thmx` template | `craft-template` | `craft-template` -> `wordcraft-author` / `deckcraft-author` |
| Rendering Mermaid flow diagrams to white-background PNGs | `mermaid-render` | `mermaid-render` -> embed in `.docx` / `.pptx` |
| Creating or converting ODG/SVG/PDF/PNG vector drawings via LibreOffice Draw | `draw` | `draw` -> export `.png` (`.docx`/`.pptx`) or `.pdf` (LaTeX) |
| Building an academic/conference research poster in LaTeX (`beamerposter`/`tikzposter`/`baposter`) | `latex-posters` | `latex-posters` -> `pdflatex` + `review_poster.sh` preflight |
| Complex report, proposal, or multi-deliverable project with open decisions | `/grill-with-docs` | `/grill-with-docs` -> `/to-spec` -> `/to-tickets` -> `/implement` -> `/retro` |
| Requirements already clear; creating a new `.docx` | `wordcraft-author` | `wordcraft-author` -> `wordcraft-review` -> `wordcraft-convert` |
| Editing, proofreading, or commenting on an existing `.docx` | `wordcraft-review` | `wordcraft-review` (Track Changes) -> `wordcraft-convert` |
| Converting `.md`/`.html`/`.docx` to selectable PDF or batch CLI | `wordcraft-convert` | `wordcraft-convert` |
| Creating or restructuring a `.pptx` / `.deckcraft` deck | `deckcraft-author` | `deckcraft-author` -> `deckcraft-visual-qa` -> `deckcraft-export` |
| Auditing rendered slides for overflow/overlap/contrast | `deckcraft-visual-qa` | `deckcraft-visual-qa` -> `deckcraft-export` |
| Exporting finished deck to `.pptx`, PDF (slides/notes/handouts), PNG, or GIF | `deckcraft-export` | `deckcraft-export` |
| Want minimal chat token usage during long authoring sessions | `/caveman` | `/caveman` + any workflow |

## Steps

1. Classify the user's request against the table above.
2. Check if WordCraft/DeckCraft MCP tools are already active in the session; if not, suggest `/setup-artcraft` first.
3. Recommend the single best starting skill and explain in 2–3 sentences why it fits, offering to start immediately.
