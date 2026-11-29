# Skill, Rule & Subagent Directory

Complete index of all **19 promoted skills**, **4 workspace rules**, and **2 subagents** in **`craft-anything-agents`** under `.agents/`.

## 1. Skills (`.agents/skills/`)

### Setup, Maintenance & Token Optimization (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [setup-artcraft](../.agents/skills/setup-artcraft/SKILL.md) | User-invoked (`/setup-artcraft`) | Accept user ArtCraft path, auto-detect `wordcraft-cli` / `deckcraft-cli` via `configure-mcp.mjs`, safely merge MCP config, and verify runtime command discovery. |
| [update-artcraft](../.agents/skills/update-artcraft/SKILL.md) | User-invoked (`/update-artcraft`) | Check & update `wordcraft-cli` / `deckcraft-cli` from `storytold/*` GitHub Releases (with SHA-256 & `.old` backup) and update `craft-anything-agents` skills. |
| [caveman](../.agents/skills/caveman/SKILL.md) | User-invoked (`/caveman`) | Compress chat output tokens (~65–75%) via `lite`/`full`/`ultra` modes while keeping `.docx`, `.pptx`, paths, and code formal. |

### The Main Flow — Planning & Execution (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [ask-craft](../.agents/skills/ask-craft/SKILL.md) | User-invoked (`/ask-craft`) | Route any document, slide, review, template, Mermaid PNG, or update goal to the best starting skill and pipeline. |
| [grill-with-docs](../.agents/skills/grill-with-docs/SKILL.md) | User-invoked (`/grill-with-docs`) | Interrogate an ArtCraft doc/deck design one question at a time and lock invariants in `docs/briefs/`. |
| [to-spec](../.agents/skills/to-spec/SKILL.md) | User-invoked (`/to-spec`) | Turn grilled decisions into a structured ArtCraft deliverable specification (`docs/specs/`). |
| [to-tickets](../.agents/skills/to-tickets/SKILL.md) | User-invoked (`/to-tickets`) | Break a large deliverable spec into ordered, atomic vertical-slice tickets (`docs/tickets/`). |
| [implement](../.agents/skills/implement/SKILL.md) | User-invoked (`/implement`) | Execute an ArtCraft spec or ticket graph via WordCraft/DeckCraft/Template/Mermaid skills with mandatory QA gates. |
| [retro](../.agents/skills/retro/SKILL.md) | User-invoked (`/retro`) | Audit post-session ArtCraft friction and propose prioritized fixes to skills, rules, or scripts. |

### Templating, Visual Diagrams & Academic Posters (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [craft-template](../.agents/skills/craft-template/SKILL.md) | Model-invoked | Start from 7 starter blueprints (including `Laporan Kuliah` `.dotx`), fill user `.dotx`/`.potx`/`.thmx`/`.deckcraft` templates (BYOT), or save reusable templates (`file.saveTemplate`). |
| [mermaid-render](../.agents/skills/mermaid-render/SKILL.md) | Model-invoked | Automatically render Mermaid flow diagrams to high-DPI white-background (`#FFFFFF`) PNGs for `.docx`, `.pptx`, and docs. |
| [draw](../.agents/skills/draw/SKILL.md) | Model-invoked | Create, edit, and batch-convert vector graphics and diagrams (ODG, SVG, PDF, PNG) using LibreOffice Draw (`soffice` CLI & Python UNO). |
| [latex-posters](../.agents/skills/latex-posters/SKILL.md) | Model-invoked | Create academic/conference research posters in LaTeX (`beamerposter`, `tikzposter`, `baposter`) with Poppler PDF preflight (`review_poster.sh`). |

### WordCraft — `.docx` Documents (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [wordcraft-author](../.agents/skills/wordcraft-author/SKILL.md) | Model-invoked | Author structured `.docx` documents with semantic styles, caret/story safety, tables, TOC, and `inspect_document` verification. |
| [wordcraft-review](../.agents/skills/wordcraft-review/SKILL.md) | Model-invoked | Non-destructive `.docx` review and copyedit enforcing `review.trackChanges` and explicit `--author` margin comments. |
| [wordcraft-convert](../.agents/skills/wordcraft-convert/SKILL.md) | Model-invoked | Convert between `.docx`, `.md`, `.html`, `.odt`, `.rtf`, `.tex`, `.txt`, and selectable-text `.pdf` with `--strict` render verification. |

### DeckCraft — `.pptx` Presentations (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [deckcraft-author](../.agents/skills/deckcraft-author/SKILL.md) | Model-invoked | Author master-first `.deckcraft` / `.pptx` decks with varied slide archetypes, 0-based coordinate safety, and mandatory speaker notes. |
| [deckcraft-visual-qa](../.agents/skills/deckcraft-visual-qa/SKILL.md) | Model-invoked | Render every slide to PNG (`render --all` / `file.export`) and run a closed-loop visual + bounds audit until zero defects remain. |
| [deckcraft-export](../.agents/skills/deckcraft-export/SKILL.md) | Model-invoked | Export verified DeckCraft decks to `.pptx`, PDF (slides/notes/handouts), PNG/JPEG packs, outlines, or animated GIFs. |

---

## 2. Workspace Rules (`.agents/rules/`)

| Rule | Scope |
| :--- | :--- |
| [artcraft-safety.md](../.agents/rules/artcraft-safety.md) | Hybrid MCP-first + CLI fallback, runtime discovery, `--connect` vs. sandbox roots, read/write roots, and white-BG Mermaid PNG generation. |
| [preflight-routing.md](../.agents/rules/preflight-routing.md) | Universal pre-flight skill activation, MCP/`mcp_config.json`/CLI readiness checks, and stop-and-suggest checkpoints (including post-`/grill-me`) across all 19 skills. |
| [wordcraft-standards.md](../.agents/rules/wordcraft-standards.md) | Mandatory Track Changes + attribution, semantic styles, `insert.closeHeader`/`caret.docEnd` safety, `inspect_document` + `--strict` loop, and formal prose guardrail. |
| [deckcraft-standards.md](../.agents/rules/deckcraft-standards.md) | Master-first slide construction, 0-based indexing & `.deckcraft` master format, speaker notes, and closed-loop PNG Visual QA before export. |

---

## 3. Subagents (`.agents/agents/`)

| Subagent | Role |
| :--- | :--- |
| [doc-reviewer.md](../.agents/agents/doc-reviewer.md) | Dedicated WordCraft `.docx` reviewer following `wordcraft-review` Track Changes and severity-tier protocols. |
| [deck-visual-auditor.md](../.agents/agents/deck-visual-auditor.md) | Dedicated DeckCraft PNG slide auditor returning slide-by-slide PASS/FAIL defect matrices. |
