# Craft Anything Agents (`craft-anything-agents`)

**Agent Skills, Rules, Templates & Subagents for ArtCraft — Pure-Rust Office & Creative Automation.**

Composable `.agents/` workflows built for the open-source **ArtCraft** suite ([getartcraft.com](https://getartcraft.com) · `storytold/wordcraft`, `storytold/deckcraft`), combining Antigravity-native `.agents/` structure with cross-agent skill compatibility (`npx skills`, Claude Code plugins, Codex `agents/openai.yaml`, and Cursor).

**Scope (19 Skills):** **WordCraft** (`.docx`), **DeckCraft** (`.pptx` / `.deckcraft`), **Templating** (`craft-template`), **White-Background Mermaid PNG Rendering** (`mermaid-render`), **LaTeX Research Posters** (`latex-posters`), **LibreOffice Draw Vector Graphics** (`draw`), **The Main Flow** (`ask-craft`, `grill-with-docs`, `to-spec`, `to-tickets`, `implement`, `retro`), **`update-artcraft`**, and **`caveman`** chat token compression — running on a **Hybrid (MCP-first + CLI fallback)** execution model.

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

## First-Time Setup & Updates (`/setup-artcraft` & `/update-artcraft`)

- **`/setup-artcraft`:** Paste your ArtCraft folder or binary path and [configure-mcp.mjs](./.agents/skills/setup-artcraft/scripts/configure-mcp.mjs) auto-detects `wordcraft-cli` / `deckcraft-cli`, backs up existing configs (`.bak`), and merges MCP settings (`antigravity`, `claude-code`, `claude-desktop`, or `cursor`).
  - **Headless Sandboxed (Recommended):** Starts `wordcraft-cli mcp` and `deckcraft-cli mcp` with `--automation-read-root`, `--automation-write-root`, and `--author`. See [.agents/mcp_config.headless.example.json](./.agents/mcp_config.headless.example.json).
  - **Live GUI Bridge:** Attaches `mcp --connect <HOST:PORT>` (e.g. `127.0.0.1:7990`) to an open ArtCraft desktop window. Never combine `--connect` with `--automation-*-root`. See [.agents/mcp_config.bridge.example.json](./.agents/mcp_config.bridge.example.json).
- **`/update-artcraft`:** Checks local CLI versions against `storytold/wordcraft` & `storytold/deckcraft` GitHub Releases (supports `--check-only`, `--apply` with SHA-256 verification + `.old` backup) and reports `craft-anything-agents` skill update commands.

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
  TPL["craft-template"] -.-> IMPL
  MMD["mermaid-render (White-BG PNG)"] -.-> IMPL
  IMPL --> WC["WordCraft: author -> review -> convert"]
  IMPL --> DC["DeckCraft: author -> visual-qa -> export"]
  WC --> RETRO["/retro"]
  DC --> RETRO
  CAVE["/caveman (Chat Token Compression)"] -. "excludes .docx/.pptx prose" .-> IMPL
```

---

## Skill Index (19 Skills)

### Setup, Maintenance & Token Optimization (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [setup-artcraft](./.agents/skills/setup-artcraft/SKILL.md) | User-invoked (`/setup-artcraft`) | Detect CLIs from user path, configure MCP (sandboxed or live bridge), and verify runtime command access. |
| [update-artcraft](./.agents/skills/update-artcraft/SKILL.md) | User-invoked (`/update-artcraft`) | Check & update local `wordcraft-cli` / `deckcraft-cli` binaries and `craft-anything-agents` skills. |
| [caveman](./.agents/skills/caveman/SKILL.md) | User-invoked (`/caveman`) | Compress chat output tokens (~65–75%) via `lite`/`full`/`ultra` while keeping `.docx`/`.pptx` prose formal. |

### The Main Flow — Planning & Execution (User-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [ask-craft](./.agents/skills/ask-craft/SKILL.md) | User-invoked (`/ask-craft`) | Route document, slide, review, template, Mermaid PNG, or update goals to the right skill and pipeline. |
| [grill-with-docs](./.agents/skills/grill-with-docs/SKILL.md) | User-invoked (`/grill-with-docs`) | Interrogate doc/deck requirements one question at a time and lock decisions in `docs/briefs/`. |
| [to-spec](./.agents/skills/to-spec/SKILL.md) | User-invoked (`/to-spec`) | Convert grilled decisions into a structured deliverable specification in `docs/specs/`. |
| [to-tickets](./.agents/skills/to-tickets/SKILL.md) | User-invoked (`/to-tickets`) | Split large specs into ordered, atomic vertical-slice tickets in `docs/tickets/`. |
| [implement](./.agents/skills/implement/SKILL.md) | User-invoked (`/implement`) | Execute specs/tickets step-by-step via WordCraft, DeckCraft, Template, and Mermaid skills with QA gates. |
| [retro](./.agents/skills/retro/SKILL.md) | User-invoked (`/retro`) | Audit post-session friction and propose prioritized improvements to skills, rules, or scripts. |

### Templating, Visual Diagrams & Academic Posters (Model-Invoked)

| Skill | Invocation | Purpose |
| :--- | :--- | :--- |
| [craft-template](./.agents/skills/craft-template/SKILL.md) | Model-invoked | Start from 7 starter blueprints (including `Laporan Kuliah` `.dotx`), fill user `.dotx`/`.potx`/`.thmx`/`.deckcraft` templates, or save templates. |
| [mermaid-render](./.agents/skills/mermaid-render/SKILL.md) | Model-invoked | Auto-render Mermaid flow diagrams to high-DPI white-background (`#FFFFFF`) PNGs for `.docx`/`.pptx`/docs. |
| [draw](./.agents/skills/draw/SKILL.md) | Model-invoked | Create, edit, and batch-convert vector graphics/diagrams (ODG, SVG, PDF, PNG) via LibreOffice Draw (`soffice` CLI + Python UNO). |
| [latex-posters](./.agents/skills/latex-posters/SKILL.md) | Model-invoked | Build conference/research posters in LaTeX (`beamerposter`, `tikzposter`, `baposter`) with Poppler PDF preflight (`review_poster.sh`). |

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

- **Rules:** [artcraft-safety.md](./.agents/rules/artcraft-safety.md), [preflight-routing.md](./.agents/rules/preflight-routing.md), [wordcraft-standards.md](./.agents/rules/wordcraft-standards.md), [deckcraft-standards.md](./.agents/rules/deckcraft-standards.md)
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
- **Scientific LaTeX Posters:** [`K-Dense-AI/scientific-agent-skills`](https://github.com/K-Dense-AI/scientific-agent-skills) — Upstream source of the `latex-posters` templates, design guides, and Poppler preflight (`arXiv:2609.00065`).
- **Vector Graphics & ODG Automation:** [`diegosouzapw/awesome-omni-skill`](https://github.com/diegosouzapw/awesome-omni-skill) — Upstream source of the LibreOffice `draw` vector graphics & format-conversion skill.

---

## Contributing & Validation

Read [AGENTS.md](./AGENTS.md) and [CLAUDE.md](./CLAUDE.md) before adding or editing skills, then validate locally with Node.js (zero external dependencies):

```bash
npm run validate
npm test
```

Licensed under the [MIT License](./LICENSE).
