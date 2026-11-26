# Craft Anything Agents (`craft-anything-agents`)

**Agent Skills, Rules & Subagents for ArtCraft — Pure-Rust Office & Creative Automation.**

Composable `.agents/` workflows built for the open-source **ArtCraft** suite ([getartcraft.com](https://getartcraft.com) · `storytold/wordcraft`, `storytold/deckcraft`), combining Antigravity-native `.agents/` structure with cross-agent skill compatibility (`npx skills`, Claude Code plugins, Codex, and Cursor).

**MVP Scope:** **WordCraft** (`.docx`) and **DeckCraft** (`.pptx`) using a **Hybrid (MCP-first + CLI fallback)** execution model.

---

## Quick Install

### Cross-Agent (`npx skills` — Antigravity, Claude Code, Codex, Cursor)

Install all promoted skills:

```bash
npx skills add IrsyadNafiA/craft-anything-agents --all
```

Or list and pick individual skills:

```bash
npx skills add IrsyadNafiA/craft-anything-agents --list
npx skills add IrsyadNafiA/craft-anything-agents --skill wordcraft-author
```

### Antigravity Workspace Installer (Skills + Rules + Subagents + MCP Templates)

Clone and install `.agents/` directly into your target project:

```bash
git clone https://github.com/IrsyadNafiA/craft-anything-agents.git
# macOS / Linux
./craft-anything-agents/install.sh --target /path/to/your-project
# Windows PowerShell
.\craft-anything-agents\install.ps1 -Target C:\path\to\your-project
```

### Claude Code Plugin / Marketplace

```bash
claude plugin marketplace add IrsyadNafiA/craft-anything-agents
claude plugin install craft-anything-skills@craft-anything-agents
```

---

## First-Time Setup (`/setup-artcraft`)

Run **`/setup-artcraft`** once per machine or project — paste your ArtCraft folder or binary path and [configure-mcp.mjs](./.agents/skills/setup-artcraft/scripts/configure-mcp.mjs) will auto-detect `wordcraft-cli` / `deckcraft-cli`, create a `.bak` backup, and safely merge the MCP servers into your config (`antigravity`, `claude-code`, `claude-desktop`, or `cursor`):

- **Headless Sandboxed (Recommended):** Starts `wordcraft-cli mcp` and `deckcraft-cli mcp` with `--automation-read-root`, `--automation-write-root`, and `--author`. See [.agents/mcp_config.headless.example.json](./.agents/mcp_config.headless.example.json).
- **Live GUI Bridge:** Attaches `mcp --connect <HOST:PORT>` (e.g. `127.0.0.1:7990`) to an open ArtCraft desktop window. Never combine `--connect` with `--automation-*-root`. See [.agents/mcp_config.bridge.example.json](./.agents/mcp_config.bridge.example.json).
- **CLI Fallback:** When MCP isn't active, skills fall back to `wordcraft-cli` / `deckcraft-cli` with runtime command discovery (`commands`, `describe`).

---

## Workflow Pipelines

See [docs/workflows.md](./docs/workflows.md) for the full pipeline guide and [docs/skill-directory.md](./docs/skill-directory.md) for the complete `.agents/` catalog.

```text
Documents:     /setup-artcraft ──► wordcraft-author ──► wordcraft-review ──► wordcraft-convert
Presentations: /setup-artcraft ──► deckcraft-author ──► deckcraft-visual-qa ──► deckcraft-export
```

---

## Skill Index (MVP)

### Shared

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [setup-artcraft](./.agents/skills/setup-artcraft/SKILL.md) | User-invoked (`/setup-artcraft`) | Detect CLIs, configure MCP (sandboxed or live bridge), and verify runtime command access. |

### WordCraft (`.docx`)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [wordcraft-author](./.agents/skills/wordcraft-author/SKILL.md) | Model-invoked | Create structured `.docx` documents with real styles, tables, TOC, and `inspect_document` validation. |
| [wordcraft-review](./.agents/skills/wordcraft-review/SKILL.md) | Model-invoked | Non-destructive `.docx` review & copyedit with mandatory Track Changes and `--author` comments. |
| [wordcraft-convert](./.agents/skills/wordcraft-convert/SKILL.md) | Model-invoked | Convert between `.docx`, `.md`, `.html`, `.odt`, `.rtf`, `.tex`, `.txt`, and selectable-text `.pdf`. |

### DeckCraft (`.pptx`)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [deckcraft-author](./.agents/skills/deckcraft-author/SKILL.md) | Model-invoked | Author master-first `.pptx` decks with varied archetypes, runtime command discovery, and speaker notes. |
| [deckcraft-visual-qa](./.agents/skills/deckcraft-visual-qa/SKILL.md) | Model-invoked | Render slides to PNG and run a closed-loop visual + bounds audit until zero defects remain. |
| [deckcraft-export](./.agents/skills/deckcraft-export/SKILL.md) | Model-invoked | Export verified decks to `.pptx`, PDF (slides/notes/handouts), PNG/JPEG packs, outlines, or GIFs. |

---

## Workspace Rules & Subagents (`.agents/`)

- **Rules:** [artcraft-safety.md](./.agents/rules/artcraft-safety.md), [wordcraft-standards.md](./.agents/rules/wordcraft-standards.md), [deckcraft-standards.md](./.agents/rules/deckcraft-standards.md)
- **Subagents:** [doc-reviewer.md](./.agents/agents/doc-reviewer.md), [deck-visual-auditor.md](./.agents/agents/deck-visual-auditor.md)

---

## ArtCraft Suite Roadmap

- **MVP (Available Now):** **WordCraft** (`.docx`) & **DeckCraft** (`.pptx`)
- **Planned ([docs/roadmap.md](./docs/roadmap.md)):** **GridCraft**, **PhotoCraft**, **VectorCraft**, **FilmCraft**, **CADCraft**, **SoundCraft**

---

## Contributing & Validation

Read [AGENTS.md](./AGENTS.md) and [CLAUDE.md](./CLAUDE.md) before adding or editing skills, then validate locally with Node.js (zero external dependencies):

```bash
npm run validate
npm test
```

Licensed under the [MIT License](./LICENSE).
