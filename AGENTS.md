# AGENTS.md — Repository Rules for `craft-anything-agents`

This repository provides composable, cross-agent skills (`SKILL.md` + `agents/openai.yaml`), workspace rules, and subagents for the **ArtCraft** open-source Rust suite (`storytold/wordcraft` and `storytold/deckcraft`).

## 1. Repository Layout

- `.agents/skills/<skill-name>/` — Promoted skills (`setup-artcraft`, `update-artcraft`, `caveman`, `craft-template`, `mermaid-render`, `draw`, `latex-posters`, Main Flow `ask-craft`/`grill-with-docs`/`to-spec`/`to-tickets`/`implement`/`retro`, `wordcraft-*`, `deckcraft-*`), each with `SKILL.md`, `agents/openai.yaml`, and optional `references/` / `resources/` / `scripts/`.
- `.agents/rules/` — Concise workspace rules automatically loaded by Antigravity (`artcraft-safety.md`, `preflight-routing.md`, `wordcraft-standards.md`, `deckcraft-standards.md`). Each rule file must stay under 24,000 bytes.
- `.agents/agents/` — Specialized subagent definitions (`doc-reviewer.md`, `deck-visual-auditor.md`).
- `.agents/mcp_config.headless.example.json` & `.agents/mcp_config.bridge.example.json` — Reference MCP templates.
- `.claude-plugin/` — Claude Code plugin (`plugin.json`) and marketplace (`marketplace.json`) manifests.
- `docs/` — Human-facing documentation (`workflows.md`, `skill-directory.md`, `roadmap.md`).
- `install.sh` & `install.ps1` — Cross-platform installers copying `.agents/` assets into a target workspace.
- `scripts/validate-repo.mjs` & `tests/repo.test.mjs` — Zero-dependency validator and Node test suite.

## 2. Skill Authoring Rules

Every promoted skill lives at `.agents/skills/<skill-name>/SKILL.md`:

1. **Frontmatter & Codex Mirror:** Start with valid YAML frontmatter (`---`) containing `name` and `description`.
   - `name` must be lowercase kebab-case (`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`) and match its parent folder name.
   - `description` must be written in third-person and clearly state **what** the skill does and **when** to invoke it.
   - User-invoked setup/router/flow skills must set `disable-model-invocation: true` in `SKILL.md` AND `allow_implicit_invocation: false` in `agents/openai.yaml`.
2. **Progressive Disclosure:** Keep each `SKILL.md` concise (~50–160 lines, strictly under 260 lines). Put bulky checklists, automation caveats, and optional procedures into `./references/*.md` and link to them with relative markdown links.
3. **Runtime Command Discovery:** Never hardcode unverified internal ArtCraft command names or arguments as guaranteed facts. Instruct agents to inspect active MCP tool schemas or run `wordcraft-cli commands` / `deckcraft-cli commands` / `deckcraft-cli describe <cmd>` at runtime.
4. **Mode Safety:** Never combine `--connect <HOST:PORT>` (live GUI bridge) with `--automation-read-root` or `--automation-write-root` (headless sandbox flags).
5. **Non-Destructive Review:** Any skill modifying existing user `.docx` files must enforce Track Changes (`review.trackChanges`) and explicit `--author` attribution (`--author`, `review.setAuthor`, or `file.setAuthor`).
6. **Language & Caveman Guardrail:** Repository files are written in English; agents author target documents and decks in whatever language the user requests and never apply `/caveman` compression inside `.docx` or `.pptx` content.
7. **Pre-Flight Skill & MCP Gate:** Before executing deliverables (especially after generic flows like `/grill-me`), follow [.agents/rules/preflight-routing.md](./.agents/rules/preflight-routing.md) — verify the matching skill is loaded plus MCP/`mcp_config.json`/CLI readiness, and stop to suggest next steps if anything is missing or after planning finishes.

## 3. Keeping Manifests & Docs in Sync

Whenever you add, rename, or remove a promoted skill:

1. Update [docs/skill-directory.md](./docs/skill-directory.md) and top-level [README.md](./README.md).
2. Update the `skills` array in [.claude-plugin/plugin.json](./.claude-plugin/plugin.json) and [.claude-plugin/marketplace.json](./.claude-plugin/marketplace.json). Note that `plugin.json` `repository` must remain a string URL.
3. Run validation and tests before finishing:

```bash
npm run validate
npm test
```
