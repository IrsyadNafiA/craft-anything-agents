---
name: setup-artcraft
description: >-
  Configure this workspace for ArtCraft skills: verify wordcraft-cli and
  deckcraft-cli binaries, set up MCP servers (headless sandboxed or live GUI
  bridge) with safe read/write roots and author attribution, and validate runtime
  command discovery. Run once before first use of WordCraft or DeckCraft skills.
disable-model-invocation: true
---

# Setup ArtCraft

Configure WordCraft and DeckCraft for reliable MCP-first execution with CLI fallback.

Read [references/mcp-and-cli-reference.md](./references/mcp-and-cli-reference.md) when you need exact flag combinations, harness config paths, or troubleshooting details.

## Steps

### 1. Detect ArtCraft Binaries

Check whether `wordcraft-cli`, `deckcraft-cli`, `wordcraft`, and `deckcraft` are installed and discoverable on `PATH` (or at user-specified paths).

- If any CLI binary is missing, stop and ask the user whether to:
  1. Install via ArtCraft Launcher (`storytold/craft-launcher` / `getartcraft.com`) or provide the custom binary path, or
  2. Build from source (`storytold/wordcraft` and `storytold/deckcraft` via `cargo build --release`).
- Do **not** invent placeholder paths that do not exist on disk.

### 2. Choose Execution Mode

Ask the user which MCP mode to configure (recommend **Headless Sandboxed** as the default):

1. **Headless Sandboxed (Recommended):**
   - Runs `wordcraft-cli mcp` and `deckcraft-cli mcp` in memory with explicit `--automation-read-root` and `--automation-write-root` directories.
   - Pass `--author "<Reviewer Name>"` (for example `"AI Agent"`) to `wordcraft-cli mcp` so tracked changes and comments are cleanly attributed.
2. **Live GUI Bridge:**
   - Attaches `mcp --connect <HOST:PORT>` (for example `127.0.0.1:7990` for DeckCraft) to an already-running desktop app instance with bridge mode enabled.
   - **CRITICAL:** Never combine `--connect` with `--automation-read-root` or `--automation-write-root` — bridged desktop sessions reject sandbox root flags.

### 3. Write or Update MCP Configuration

1. Identify the user's target agent harness config (for example project `.mcp.json`, Claude Desktop config, or Antigravity `mcp_config.json` — see [references/mcp-and-cli-reference.md](./references/mcp-and-cli-reference.md)).
2. Create the target read/write workspace directories if using Headless Sandboxed mode (e.g., `./docs`, `./decks`, `./out`), using absolute paths in the MCP config.
3. Merge the `wordcraft` and `deckcraft` entries into `mcpServers` without overwriting unrelated servers. Start from the templates in [mcp_config.headless.example.json](../../mcp_config.headless.example.json) or [mcp_config.bridge.example.json](../../mcp_config.bridge.example.json).

### 4. Verify Runtime Access

Run non-destructive discovery checks for each available CLI:

- `wordcraft-cli --help` (confirm binary responds)
- `deckcraft-cli commands` and `deckcraft-cli describe slide.new` (confirm runtime command introspection works)
- If MCP is active in the current session, list available WordCraft/DeckCraft MCP tools and verify `inspect_document` (or equivalent read-only inspection tool) is exposed.

### 5. Report Ready State

Summarize for the user:
- Which binaries were found (and versions/paths).
- Which mode was configured (`Headless Sandboxed` with exact read/write roots and `--author`, or `Live GUI Bridge` with host:port).
- Which config file was updated and whether an agent restart/reload is needed for MCP changes to take effect.
