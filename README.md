# Craft Anything Agents (`craft-anything-agents`)

**Agent Skills, Rules & Subagents for ArtCraft — Pure-Rust Office & Creative Automation.**

Composable `.agents/` workflows built for the open-source **ArtCraft** suite ([getartcraft.com](https://getartcraft.com) · `storytold/wordcraft`, `storytold/deckcraft`), combining Antigravity-native `.agents/` structure with cross-agent skill compatibility (`npx skills`, Claude Code plugins, Codex `agents/openai.yaml`, and Cursor).

**Scope:** **WordCraft** (`.docx`) and **DeckCraft** (`.pptx` / `.deckcraft`), **The Main Flow** (`ask-craft`, `grill-with-docs`, `to-spec`, `to-tickets`, `implement`, `retro`), and **`caveman`** chat token compression — running on a **Hybrid (MCP-first + CLI fallback)** execution model.

---

## Quick Install

### Cross-Agent (`npx skills` — Antigravity, Claude Code, Codex, Cursor)

```bash
npx skills add IrsyadNafiA/craft-anything-agents --all
```

Or list and pick individual skills:

```bash
npx skills add IrsyadNafiA/craft-anything-agents --list
npx skills add IrsyadNafiA/craft-anything-agents --skill wordcraft-author
```

### Antigravity Workspace Installer (Skills + Rules + Subagents + MCP Templates)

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

See [docs/workflows.md](./docs/workflows.md) for all detailed diagrams and [docs/skill-directory.md](./docs/skill-directory.md) for the complete `.agents/` catalog.

```mermaid
flowchart LR
  SETUP["/setup-artcraft"] --> ASK["/ask-craft"]
  ASK --> GRILL["/grill-with-docs"]
  GRILL --> SPEC["/to-spec"]
  SPEC --> TICKETS["/to-tickets"]
  TICKETS --> IMPL["/implement"]
  IMPL --> WC["WordCraft: author -> review -> convert"]
  IMPL --> DC["DeckCraft: author -> visual-qa -> export"]
  WC --> RETRO["/retro"]
  DC --> RETRO
  CAVE["/caveman (Chat Token Compression)"] -. "excludes .docx/.pptx prose" .-> IMPL
```

---

## Skill Index (14 Skills)

### Setup & Token Optimization (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [setup-artcraft](./.agents/skills/setup-artcraft/SKILL.md) | User-invoked (`/setup-artcraft`) | Detect CLIs from user path, configure MCP (sandboxed or live bridge), and verify runtime command access. |
| [caveman](./.agents/skills/caveman/SKILL.md) | User-invoked (`/caveman`) | Compress chat output tokens (~65–75%) via `lite`/`full`/`ultra` while keeping `.docx`/`.pptx` prose formal. |

### The Main Flow — Planning & Execution (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [ask-craft](./.agents/skills/ask-craft/SKILL.md) | User-invoked (`/ask-craft`) | Route document, slide, review, or setup goals to the right ArtCraft skill and pipeline. |
| [grill-with-docs](./.agents/skills/grill-with-docs/SKILL.md) | User-invoked (`/grill-with-docs`) | Interrogate doc/deck requirements one question at a time and lock decisions in `docs/briefs/`. |
| [to-spec](./.agents/skills/to-spec/SKILL.md) | User-invoked (`/to-spec`) | Convert grilled decisions into a structured deliverable specification in `docs/specs/`. |
| [to-tickets](./.agents/skills/to-tickets/SKILL.md) | User-invoked (`/to-tickets`) | Split large specs into ordered, atomic vertical-slice tickets in `docs/tickets/`. |
| [implement](./.agents/skills/implement/SKILL.md) | User-invoked (`/implement`) | Execute specs/tickets step-by-step via WordCraft and DeckCraft skills with QA gates. |
| [retro](./.agents/skills/retro/SKILL.md) | User-invoked (`/retro`) | Audit post-session friction and propose prioritized improvements to skills, rules, or scripts. |

### WordCraft (`.docx`) (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [wordcraft-author](./.agents/skills/wordcraft-author/SKILL.md) | Model-invoked | Create structured `.docx` documents with real styles, caret/story safety, tables, TOC, and `inspect_document`. |
| [wordcraft-review](./.agents/skills/wordcraft-review/SKILL.md) | Model-invoked | Non-destructive `.docx` review & copyedit with mandatory Track Changes and `--author` comments. |
| [wordcraft-convert](./.agents/skills/wordcraft-convert/SKILL.md) | Model-invoked | Convert between `.docx`, `.md`, `.html`, `.odt`, `.rtf`, `.tex`, `.txt`, and selectable-text `.pdf` with `--strict` checks. |

### DeckCraft (`.pptx` / `.deckcraft`) (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [deckcraft-author](./.agents/skills/deckcraft-author/SKILL.md) | Model-invoked | Author master-first `.deckcraft` / `.pptx` decks with varied archetypes, 0-based coordinates, and speaker notes. |
| [deckcraft-visual-qa](./.agents/skills/deckcraft-visual-qa/SKILL.md) | Model-invoked | Render all slides to PNG (`render --all` / `file.export`) and run a closed-loop visual + bounds audit. |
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

## Related & Credits

This repository stands on the shoulders of these open-source projects and references:

- **ArtCraft Suite:** [`storytold/wordcraft`](https://github.com/storytold/wordcraft) & [`storytold/deckcraft`](https://github.com/storytold/deckcraft) ([getartcraft.com](https://getartcraft.com)) — Pure-Rust clean-room office applications with first-class CLI, JSON, and MCP automation.
- **Engineering Workflow Pattern:** [`mattpocock/skills`](https://github.com/mattpocock/skills) — Inspiration for progressive disclosure, composable workflows, and the Main Flow (`ask-*`, `grill-with-docs`, `to-spec`, `to-tickets`, `implement`, `retro`).
- **Antigravity `.agents/` Architecture:** [`rafaelghif/antigravity-agents-core`](https://github.com/rafaelghif/antigravity-agents-core) — Reference layout for `.agents/skills/`, `.agents/rules/`, `.agents/agents/`, cross-platform installers, and Node validation tests.
- **ArtCraft Automation Conventions:** [`midasmatterhorn/artcraft-skills`](https://github.com/midasmatterhorn/artcraft-skills) — Verified WordCraft & DeckCraft operational surfaces, `--strict` checks, coordinate/index conventions, and format limitations.
- **Token Optimization:** [`JuliusBrussee/caveman`](https://github.com/JuliusBrussee/caveman) — Inspiration for the `/caveman` terse communication compression skill.

---

## Contributing & Validation

Read [AGENTS.md](./AGENTS.md) and [CLAUDE.md](./CLAUDE.md) before adding or editing skills, then validate locally with Node.js (zero external dependencies):

```bash
npm run validate
npm test
```

Licensed under the [MIT License](./LICENSE).
