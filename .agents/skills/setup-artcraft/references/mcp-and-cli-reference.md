# ArtCraft MCP & CLI Reference

Reference details for configuring `wordcraft-cli` and `deckcraft-cli` across AI agent harnesses.

## 1. CLI Flags Summary

| Flag | Applies To | Purpose & Behavior |
| :--- | :--- | :--- |
| `mcp` | `wordcraft-cli`, `deckcraft-cli` | Starts the stdio Model Context Protocol server. |
| `--author "<Name>"` | `wordcraft-cli mcp` | Sets author identity for Track Changes and comments (default is `"WordCraft User"`). |
| `--automation-read-root <DIR>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Restricts file opening/reading/importing to `<DIR>`. Blocks reads outside this root. |
| `--automation-write-root <DIR>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Restricts saving/exporting files to `<DIR>`. Blocks writes outside this root. |
| `--connect <HOST:PORT>` | `wordcraft-cli mcp`, `deckcraft-cli mcp` | Bridges MCP to a running desktop GUI instance (e.g., `127.0.0.1:7990` for DeckCraft). |

## 2. Mode Incompatibility Rule

- **Headless Sandboxed:** Use `--automation-read-root` + `--automation-write-root`. Do **not** pass `--connect`.
- **Live GUI Bridge:** Use `--connect <HOST:PORT>`. Do **not** pass `--automation-read-root` or `--automation-write-root`. Bridged sessions operate against the active desktop app's loopback control key and refuse sandbox root flags.

## 3. Common Harness Config Locations

| Harness | Typical Config Path |
| :--- | :--- |
| **Claude Code (project)** | `.mcp.json` at repository root (or `claude mcp add ...`) |
| **Claude Desktop (macOS)** | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| **Claude Desktop (Windows)** | `%APPDATA%\Claude\claude_desktop_config.json` |
| **Antigravity / Cursor** | Workspace or global `mcp_config.json` / `.cursor/mcp.json` |

## 4. Troubleshooting

- **`automation path rejected: absolute paths must be inside the automation root`**:
  The requested input or output file sits outside `--automation-read-root` or `--automation-write-root`. Either move/copy the working file inside the configured root or update the root path and reload MCP.
- **Bridge connection refused (`--connect 127.0.0.1:7990`)**:
  Ensure the desktop application is open with its local bridge/automation server active on that port, or switch to Headless Sandboxed mode for background work.
- **CLI not found on `PATH`**:
  Provide the full executable path (e.g., `C:\...\deckcraft-cli.exe` or `/usr/local/bin/wordcraft-cli`) in the MCP `command` field, or build from `storytold/wordcraft` / `storytold/deckcraft` with `cargo build --release`.
