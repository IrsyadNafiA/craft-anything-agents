<div align="center">

<img src="./docs/assets/caa-logo.png" alt="Craft Anything Agents (CAA) Logo" width="144" />

# Craft Anything Agents (`craft-anything-agents`)

**Composable `.agents/` Skills, Rules, Templates & Subagents for [ArtCraft](https://getartcraft.com) — Pure-Rust Office & Creative Automation.**

[![Version](https://img.shields.io/badge/version-v0.3.0-14B8A6?style=for-the-badge&labelColor=0F172A)](#release-highlights)
[![Skills](https://img.shields.io/badge/skills-19_promoted-0D9488?style=for-the-badge&labelColor=0F172A)](#skill-index-19-skills)
[![Rules & Subagents](https://img.shields.io/badge/governance-4_rules_·_2_subagents-0F766E?style=for-the-badge&labelColor=0F172A)](#workspace-rules--subagents-agents)
[![Agents](https://img.shields.io/badge/agents-Antigravity_·_Claude_·_Codex_·_Cursor-115E59?style=for-the-badge&labelColor=0F172A)](#cross-agent-compatibility)
[![License](https://img.shields.io/badge/license-MIT-2DD4BF?style=for-the-badge&labelColor=0F172A)](./LICENSE)

[Quick Install](#quick-install) · [Features](#why-craft-anything-agents) · [Compatibility](#cross-agent-compatibility) · [Workflows](#workflow-pipelines) · [Skill Index](#skill-index-19-skills) · [Release Highlights](#release-highlights) · [Contributing](#contributing--validation)

</div>

---

**Craft Anything Agents (`CAA`)** equips AI coding assistants with disciplined, verified `.agents/` workflows for the open-source **ArtCraft** suite ([getartcraft.com](https://getartcraft.com) · `storytold/wordcraft`, `storytold/deckcraft`). It combines Antigravity-native `.agents/` structure with cross-agent skill compatibility (`npx skills`, Claude Code plugins, Codex `agents/openai.yaml`, and Cursor) on a **Hybrid (MCP-first + CLI fallback)** execution model.

---

## Why Craft Anything Agents?

| Pillar | What It Guarantees |
| :--- | :--- |
| **Hybrid MCP-First + CLI Fallback** | Connects to `wordcraft-cli mcp` / `deckcraft-cli mcp` via runtime command discovery (`commands`, `describe`) and falls back cleanly to CLI automation (`run --script`, `convert --strict`, `render --all`). |
| **Universal Pre-Flight Gate** | [preflight-routing.md](./.agents/rules/preflight-routing.md) verifies domain skill loading, `mcp_config.json`, and local binaries (`wordcraft-cli`, `deckcraft-cli`, `soffice`, `pdflatex`) before authoring or right after `/grill-me`. |
| **Non-Destructive & Visual QA Loops** | WordCraft reviews mandate Track Changes + explicit `--author` attribution; DeckCraft authoring enforces master-first slides, speaker notes, and closed-loop PNG visual audits before export. |
| **Zero-Dependency Verification** | Self-contained Node.js validator (`npm run validate`) and `node:test` suite (`npm test`) enforce skill frontmatter, Codex `openai.yaml` parity, `.claude-plugin/` sync, and link integrity. |

---

## Cross-Agent Compatibility

| Platform | Skill & Config Discovery | Installation Method | MCP Auto-Config Harness |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `.agents/skills/`, `.agents/rules/`, `.agents/agents/` | `install.sh` / `install.ps1` or `npx skills` | `--harness antigravity` (default) |
| **Claude Code** | `.claude-plugin/plugin.json` & `.claude-plugin/marketplace.json` | `claude plugin install` or `npx skills` | `--harness claude-code` |
| **OpenAI Codex** | `SKILL.md` + mirrored `agents/openai.yaml` | `npx skills add` | Custom `--config <path>` |
| **Cursor & Others** | Standard `SKILL.md` + `.agents/` conventions | `npx skills add` | `--harness cursor` / `claude-desktop` |

---

## Quick Install

### Cross-Agent (`npx skills` — Antigravity, Claude Code, Codex, Cursor)

```bash
npx skills add IrsyadNafiA/craft-anything-agents --all
```

Or inspect and install individual skills:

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

## Prerequisites & Toolchain

| Component | Requirement | Used By |
| :--- | :--- | :--- |
| **Node.js (ESM + `node:test`)** | Required for scripts & repo tests | `configure-mcp.mjs`, `update-artcraft.mjs`, `render-mermaid.mjs`, `npm run validate`, `npm test` |
| **ArtCraft CLIs** (`wordcraft-cli`, `deckcraft-cli`) | Required for `.docx` / `.pptx` / `.deckcraft` tasks | `setup-artcraft`, `update-artcraft`, `craft-template`, `wordcraft-*`, `deckcraft-*` |
| **LibreOffice Draw** (`soffice` + Python UNO) | Optional — vector authoring & conversion | `draw` (used to build the CAA vector logo: [ODG](./docs/assets/caa-logo.odg) · [SVG](./docs/assets/caa-logo.svg) · [PNG](./docs/assets/caa-logo.png)) |
| **LaTeX (`pdflatex`) & Poppler** | Optional — academic poster PDF compilation & preflight | `latex-posters` (`pdfinfo`, `pdffonts`, `pdfimages`, `pdftoppm`) |
| **Mermaid CLI (`mmdc`)** | Optional — only needed for `--offline` mode | `mermaid-render` (white-background `#FFFFFF` PNG export) |

---

## First-Time Setup & Updates (`/setup-artcraft` & `/update-artcraft`)

- **`/setup-artcraft`:** Point [configure-mcp.mjs](./.agents/skills/setup-artcraft/scripts/configure-mcp.mjs) at your ArtCraft folder or binary path to auto-detect `wordcraft-cli` / `deckcraft-cli`, back up existing configs (`.bak`), and merge MCP settings (`antigravity`, `claude-code`, `claude-desktop`, or `cursor`).
  - **Headless Sandboxed (Recommended):** Starts `wordcraft-cli mcp` and `deckcraft-cli mcp` with `--automation-read-root`, `--automation-write-root`, and `--author`. See [.agents/mcp_config.headless.example.json](./.agents/mcp_config.headless.example.json).
  - **Live GUI Bridge:** Attaches `mcp --connect <HOST:PORT>` (e.g. `127.0.0.1:7990`) to an open ArtCraft desktop window. Never combine `--connect` with `--automation-*-root`. See [.agents/mcp_config.bridge.example.json](./.agents/mcp_config.bridge.example.json).
- **`/update-artcraft`:** Compares local CLI versions against `storytold/wordcraft` & `storytold/deckcraft` GitHub Releases (`--check-only`, `--apply` with SHA-256 verification + `.old` backup) and reports `craft-anything-agents` skill update commands.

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

| Type | File | Purpose |
| :--- | :--- | :--- |
| **Rule** | [artcraft-safety.md](./.agents/rules/artcraft-safety.md) | Hybrid MCP-first + CLI fallback, runtime discovery, `--connect` vs. sandbox root safety, and white-BG Mermaid PNGs. |
| **Rule** | [preflight-routing.md](./.agents/rules/preflight-routing.md) | Universal pre-flight readiness gate and post-`/grill-me` stop-and-suggest checkpoint across all 19 skills. |
| **Rule** | [wordcraft-standards.md](./.agents/rules/wordcraft-standards.md) | Mandatory Track Changes + attribution, semantic styles, caret safety, `inspect_document` + `--strict` verification. |
| **Rule** | [deckcraft-standards.md](./.agents/rules/deckcraft-standards.md) | Master-first slide construction, 0-based indexing, speaker notes, and closed-loop PNG Visual QA. |
| **Subagent** | [doc-reviewer.md](./.agents/agents/doc-reviewer.md) | Dedicated `.docx` copyeditor enforcing `wordcraft-review` Track Changes and severity-tiered feedback. |
| **Subagent** | [deck-visual-auditor.md](./.agents/agents/deck-visual-auditor.md) | Dedicated PNG slide auditor producing slide-by-slide PASS/FAIL defect matrices. |

---

## Repository Structure

```text
craft-anything-agents/
├── .agents/
│   ├── skills/                     # 19 promoted skills (SKILL.md + agents/openai.yaml + scripts/references)
│   ├── rules/                      # 4 workspace rules (<= 24 KB each)
│   ├── agents/                     # 2 specialized subagent definitions
│   ├── mcp_config.headless.example.json
│   └── mcp_config.bridge.example.json
├── .claude-plugin/                 # plugin.json & marketplace.json (1-to-1 parity with .agents/skills/*)
├── docs/
│   ├── assets/                     # CAA vector logo (.odg, .svg, .png) & rendered Mermaid workflow PNGs
│   ├── workflows.md                # End-to-end WordCraft, DeckCraft & Hybrid execution diagrams
│   ├── skill-directory.md          # Complete index of skills, rules & subagents
│   └── roadmap.md                  # Planned Phase 2–3 ArtCraft suite expansion
├── scripts/
│   └── validate-repo.mjs           # Zero-dependency repository validator
├── tests/
│   └── repo.test.mjs               # Node test suite (node --test)
├── install.sh / install.ps1        # Cross-platform .agents/ workspace installers
└── package.json                    # Version v0.3.0 & validation/test scripts
```

---

## Release Highlights

- **`v0.3.0` (Current):** Added universal [preflight-routing.md](./.agents/rules/preflight-routing.md) stop-and-suggest gate across all 19 skills, added `latex-posters` and `draw` skills, designed the minimalist tosca **`CAA` robot-head logo** via LibreOffice Draw (`caa-logo.odg`/`.svg`/`.png`), and synchronized `package.json` with `.claude-plugin/` at `0.3.0`.
- **`v0.2.0`:** Introduced `update-artcraft` (GitHub Release updater with SHA-256 verification), `mermaid-render` (white-background `#FFFFFF` PNG rendering), `craft-template` (7 starter blueprints including `Laporan Kuliah` `.dotx`), and rendered workflow assets.
- **`v0.1.0`:** Initial `.agents/` architecture with WordCraft & DeckCraft MVP skills, `setup-artcraft` MCP auto-configurator, Main Flow orchestration (`ask-craft`, `grill-with-docs`, `to-spec`, `to-tickets`, `implement`, `retro`), `caveman` token compression, and zero-dep Node validation tests.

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
