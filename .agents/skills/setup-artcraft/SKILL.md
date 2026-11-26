---
name: setup-artcraft
description: >-
  Configure this workspace for ArtCraft skills: accept the user's ArtCraft
  installation or binary path, auto-detect wordcraft-cli and deckcraft-cli,
  safely merge MCP server settings (headless sandboxed or live GUI bridge), and
  verify runtime command discovery. Run once before first use of WordCraft or
  DeckCraft skills.
disable-model-invocation: true
---

# Setup ArtCraft

Configure **WordCraft** and **DeckCraft** for reliable MCP-first execution with CLI fallback using [scripts/configure-mcp.mjs](./scripts/configure-mcp.mjs).

Read [references/mcp-and-cli-reference.md](./references/mcp-and-cli-reference.md) only when you need flag matrices, custom harness paths, or troubleshooting details.

## Token-Efficiency Rule

**Do NOT run recursive filesystem searches as an LLM to hunt for ArtCraft binaries.** Ask the user once for their ArtCraft path and let [scripts/configure-mcp.mjs](./scripts/configure-mcp.mjs) perform the bounded local lookup.

## Steps

### 1. Quick PATH Check & Single Path Prompt

1. Run a fast lookup on `PATH` for `wordcraft-cli` and `deckcraft-cli` (for example `Get-Command wordcraft-cli, deckcraft-cli` or `which wordcraft-cli deckcraft-cli`).
2. If either binary is missing from `PATH` (or the user wants a specific install location), ask the user **in one concise prompt** for:
   - Their **ArtCraft folder or binary path** (e.g., `C:\Program Files\ArtCraft`, `~/artcraft`, or direct `.exe` paths).
   - Tell them the smart defaults that will be applied automatically unless they want overrides:
     - **Mode:** `Headless Sandboxed` (`--author "AI Agent"`, `--read-root <cwd>`, `--write-root <cwd>/out`) — or specify `Live GUI Bridge` (`--mode bridge`).
     - **Target Harness:** `antigravity` (`~/.gemini/config/mcp_config.json`) — or specify `claude-code`, `claude-desktop`, `cursor`, or a custom `--config` path.
   - If the user does not have ArtCraft installed yet, offer install via ArtCraft Launcher (`storytold/craft-launcher` / `getartcraft.com`) or `cargo build --release` from `storytold/wordcraft` & `storytold/deckcraft`, and stop without writing fake paths.

### 2. Run Bundled Auto-Configurator

Run [scripts/configure-mcp.mjs](./scripts/configure-mcp.mjs) with the user-provided path (use `--dry-run` first if the user wants to preview before writing):

```bash
node .agents/skills/setup-artcraft/scripts/configure-mcp.mjs --artcraft-path "<USER_PATH>"
```

- Pass `--wordcraft-bin` / `--deckcraft-bin` if the user supplied separate executable paths, and add `--mode bridge` or `--harness <name>` only if requested.
- **Safety Guarantees:** The script merges non-destructively into existing `mcpServers`, creates a `.bak` backup before overwriting an existing config, supports partial setup if only one CLI is installed, and rejects combining `--mode bridge` with `--read-root` / `--write-root`.

### 3. Verify Runtime Access

Run non-destructive checks against whichever binaries were configured:

- `"<wordcraft-cli-path>" --help`
- `"<deckcraft-cli-path>" commands` and `"<deckcraft-cli-path>" describe slide.new`

### 4. Report Ready State

Summarize concisely from the script output:
- Resolved paths for `wordcraft-cli` and/or `deckcraft-cli` (plus any missing binary).
- Configured mode (`headless` with exact read/write roots and `--author`, or `bridge` with host:port).
- Updated config path and `.bak` backup path (if created), reminding the user to reload/restart their AI harness to activate the MCP servers.
