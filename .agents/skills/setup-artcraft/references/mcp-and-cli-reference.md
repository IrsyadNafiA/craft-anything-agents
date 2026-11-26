# ArtCraft MCP & CLI Reference

Reference details for configuring `wordcraft-cli` and `deckcraft-cli` across AI agent harnesses.

## 1. Auto-Configurator Script (`scripts/configure-mcp.mjs`)

Instead of editing MCP JSON by hand or scanning directories with LLM tool calls, pass the user's ArtCraft path to `configure-mcp.mjs`:

```bash
node .agents/skills/setup-artcraft/scripts/configure-mcp.mjs --artcraft-path "<USER_PATH>"
```

| Flag | Default | Purpose |
| :--- | :--- | :--- |
| `--artcraft-path <path>` | — | Root ArtCraft folder or binary path (repeatable; bounded scan max depth 3, skipping `node_modules`/`.git`/`debug`). |
| `--wordcraft-bin <path>` | auto | Explicit path to `wordcraft-cli` / `wordcraft-cli.exe`. |
| `--deckcraft-bin <path>` | auto | Explicit path to `deckcraft-cli` / `deckcraft-cli.exe`. |
| `--mode <headless\|bridge>` | `headless` | `headless` sets `--automation-read-root` & `--automation-write-root`; `bridge` sets `--connect`. |
| `--harness <name>` | `antigravity` | `antigravity`, `claude-code`, `claude-desktop`, or `cursor`. |
| `--config <path>` | — | Explicit MCP JSON path (overrides `--harness`). |
| `--read-root <dir>` | `<cwd>` | Headless `--automation-read-root` directory (auto-created). |
| `--write-root <dir>` | `<cwd>/out` | Headless `--automation-write-root` directory (auto-created). |
| `--author "<Name>"` | `"AI Agent"` | Author attribution passed to `wordcraft-cli mcp --author`. |
| `--wordcraft-connect <addr>` | `127.0.0.1:7980` | WordCraft live GUI bridge host:port (`--mode bridge` only). |
| `--deckcraft-connect <addr>` | `127.0.0.1:7990` | DeckCraft live GUI bridge host:port (`--mode bridge` only). |
| `--dry-run` | `false` | Preview configuration summary without writing files or `.bak` backups. |

- **Non-destructive merge & backup:** Existing `mcpServers` entries and unrelated keys are preserved, and `<config>.bak` is created before modifying an existing config file.
- **Partial setup:** If only one of `wordcraft-cli` or `deckcraft-cli` is found, the script configures that server and reports the missing CLI.

## 2. CLI Flags Summary

| Flag | Applies To | Purpose & Behavior |
| :--- | :--- | :--- |
| `mcp` | `wordcraft-cli`, `deckcraft-cli` | Starts the stdio Model Context Protocol server. |
| `--author "<Name>"` | `wordcraft-cli mcp` | Sets author identity for Track Changes and comments (default is `"WordCraft User"`). |
| `--automation-read-root <DIR>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Restricts file opening/reading/importing to `<DIR>`. Blocks reads outside this root. |
| `--automation-write-root <DIR>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Restricts saving/exporting files to `<DIR>`. Blocks writes outside this root. |
| `--connect <HOST:PORT>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Bridges MCP to a running desktop GUI instance (e.g., `127.0.0.1:7990` for DeckCraft). |

## 3. Mode Incompatibility Rule

- **Headless Sandboxed:** Use `--automation-read-root` + `--automation-write-root`. Do **not** pass `--connect`.
- **Live GUI Bridge:** Use `--connect <HOST:PORT>`. Do **not** pass `--automation-read-root` or `--automation-write-root`. Bridged sessions operate against the active desktop app's loopback control key and refuse sandbox root flags.

## 4. Common Harness Config Locations

| Harness | Preset (`--harness`) | Typical Config Path |
| :--- | :--- | :--- |
| **Antigravity (global)** | `antigravity` | `~/.gemini/config/mcp_config.json` |
| **Claude Code (project)** | `claude-code` | `.mcp.json` at repository root |
| **Claude Desktop (macOS)** | `claude-desktop` | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| **Claude Desktop (Windows)** | `claude-desktop` | `%APPDATA%\Claude\claude_desktop_config.json` |
| **Cursor (project)** | `cursor` | `.cursor/mcp.json` |

## 5. Troubleshooting

- **`automation path rejected: absolute paths must be inside the automation root`**:
  The requested input or output file sits outside `--automation-read-root` or `--automation-write-root`. Either move/copy the working file inside the configured root or update the root path and reload MCP.
- **Bridge connection refused (`--connect 127.0.0.1:7990`)**:
  Ensure the desktop application is open with its local bridge/automation server active on that port, or switch to Headless Sandboxed mode for background work.
- **CLI not found on `PATH`**:
  Pass your ArtCraft installation folder or binary path to `configure-mcp.mjs --artcraft-path "<path>"`, or build from `storytold/wordcraft` / `storytold/deckcraft` with `cargo build --release`.
