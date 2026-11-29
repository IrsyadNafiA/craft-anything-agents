# Pre-Flight Skill Routing & Stop-and-Suggest Gate

Universal readiness and routing rule across **all 19 promoted skills** (WordCraft, DeckCraft, Templating, Mermaid, LibreOffice Draw, LaTeX Posters, Setup/Update, and Main Flow), regardless of how the session started (including generic prompts or built-in slash commands such as `/grill-me`).

## 1. Two Mandatory Stop-and-Suggest Checkpoints

1. **Pre-Execution Readiness Gate:** Before creating or modifying any deliverable file, if (a) the matching `.agents/skills/<skill-name>/SKILL.md` has not yet been loaded/activated, **or** (b) any required MCP server, `mcp_config.json` entry, or local CLI binary is missing or disconnected, **STOP immediately** and do not proceed silently.
2. **Post-Planning / Post-Interview Handoff Gate:** Right after any grilling or planning session (`/grill-me`, `/grill-with-docs`, or requirement interview) completes — before creating or editing deliverable files — **STOP**, display the matched domain skill(s) and MCP/CLI readiness status, and present explicit next-step suggestions.

## 2. Universal Pre-Flight Readiness Check (All Skills)

- **ArtCraft MCP Skills (`wordcraft-*`, `deckcraft-*`, `craft-template`):**
  1. Check whether the required live MCP server (`wordcraft` / `deckcraft`) is active in the current session.
  2. If inactive, inspect the active harness `mcp_config.json` (e.g., `~/.gemini/config/mcp_config.json` or harness equivalent) and check `PATH` for `wordcraft-cli` / `deckcraft-cli`.
  3. Report the exact state clearly:
     - *Configured in `mcp_config.json` but not loaded in-session:* inform the user that the config entry exists and recommend reloading/restarting their AI harness to activate MCP **or** explicitly authorizing headless CLI fallback.
     - *Missing from both `mcp_config.json` and `PATH`:* **STOP** and recommend running `/setup-artcraft`.
  4. **No Silent Ad-Hoc Fallbacks:** Never silently bypass WordCraft/DeckCraft with `python-docx`, `python-pptx`, or improvised scripts without explicit user approval.
- **Non-MCP Tool Skills (`latex-posters`, `draw`, `mermaid-render`):**
  - Check required local binaries before execution (`pdflatex` + Poppler `pdfinfo`/`pdffonts`/`pdfimages`/`pdftoppm` for `latex-posters`; `soffice` for `draw`; `node` and local `mmdc` for `--offline` in `mermaid-render`). If any required binary is missing, **STOP** and suggest installation steps or an approved alternative.

## 3. Structured Stop-and-Suggest Action Menu

Whenever stopping at either checkpoint, output a concise **Readiness Summary** (matched skill(s), MCP/`mcp_config.json`/CLI status) and offer concrete options via `ask_question` (or a numbered list):

1. **Load & Run Domain Skill:** Activate the matched skill(s) (`wordcraft-author`, `wordcraft-review`, `deckcraft-author`, `craft-template`, `mermaid-render`, `draw`, or `latex-posters`).
2. **Continue Main Flow:** Formalize requirements or split work via `/to-spec`, `/to-tickets`, `/implement`, or `/ask-craft`.
3. **Resolve Setup / Reload Harness:** Run `/setup-artcraft` to configure `mcp_config.json`, or reload the AI harness if already configured.
4. **Approve Fallback:** Explicitly authorize CLI fallback (`wordcraft-cli` / `deckcraft-cli`) or an alternative workflow.
