# Skill, Rule & Subagent Directory

Complete index of promoted capabilities in **`craft-anything-agents`** under `.agents/`.

## 1. Skills (`.agents/skills/`)

### Shared (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [setup-artcraft](../.agents/skills/setup-artcraft/SKILL.md) | User-invoked (`/setup-artcraft`) | Accept user ArtCraft path, auto-detect `wordcraft-cli` / `deckcraft-cli` via `configure-mcp.mjs`, safely merge MCP config, and verify runtime command discovery. |

### WordCraft — `.docx` Documents (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [wordcraft-author](../.agents/skills/wordcraft-author/SKILL.md) | Model-invoked | Author structured `.docx` documents with semantic styles, tables, headers/footers, TOC, and `inspect_document` verification. |
| [wordcraft-review](../.agents/skills/wordcraft-review/SKILL.md) | Model-invoked | Non-destructive `.docx` review and copyedit enforcing `review.trackChanges` and explicit `--author` margin comments. |
| [wordcraft-convert](../.agents/skills/wordcraft-convert/SKILL.md) | Model-invoked | Convert between `.docx`, `.md`, `.html`, `.odt`, `.rtf`, `.tex`, `.txt`, and selectable-text `.pdf`, including batch CLI scripts. |

### DeckCraft — `.pptx` Presentations (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [deckcraft-author](../.agents/skills/deckcraft-author/SKILL.md) | Model-invoked | Author master-first `.pptx` decks with varied slide archetypes, runtime command discovery, and mandatory speaker notes. |
| [deckcraft-visual-qa](../.agents/skills/deckcraft-visual-qa/SKILL.md) | Model-invoked | Render every slide to PNG and run a closed-loop visual + bounds audit until zero clipping, overlap, or contrast issues remain. |
| [deckcraft-export](../.agents/skills/deckcraft-export/SKILL.md) | Model-invoked | Export verified DeckCraft decks to `.pptx`, PDF (slides/notes/handouts), PNG/JPEG packs, outlines, or animated GIFs. |

---

## 2. Workspace Rules (`.agents/rules/`)

| Rule | Scope |
| :--- | :--- |
| [artcraft-safety.md](../.agents/rules/artcraft-safety.md) | Hybrid MCP-first + CLI fallback, runtime command discovery, `--connect` vs. sandbox root exclusivity, and read/write root boundaries. |
| [wordcraft-standards.md](../.agents/rules/wordcraft-standards.md) | Mandatory Track Changes + attribution for existing `.docx` edits, semantic styles, `inspect_document` loop, and user language fidelity. |
| [deckcraft-standards.md](../.agents/rules/deckcraft-standards.md) | Master-first slide construction, anti-bullet-dump hierarchy, speaker notes, and closed-loop PNG Visual QA before export. |

---

## 3. Subagents (`.agents/agents/`)

| Subagent | Role |
| :--- | :--- |
| [doc-reviewer.md](../.agents/agents/doc-reviewer.md) | Dedicated WordCraft `.docx` reviewer following `wordcraft-review` Track Changes and severity-tier protocols. |
| [deck-visual-auditor.md](../.agents/agents/deck-visual-auditor.md) | Dedicated DeckCraft PNG slide auditor returning slide-by-slide PASS/FAIL defect matrices. |
