# ArtCraft Agent Workflows (`craft-anything-agents`)

These `.agents/` skills turn AI agents into disciplined **WordCraft** and **DeckCraft** operators using a **Hybrid (MCP-first + CLI fallback)** execution model.

---

## 1. End-to-End Pipelines

### WordCraft Document Pipeline

```text
/setup-artcraft ──► wordcraft-author ──► wordcraft-review ──► wordcraft-convert
  (once per repo)    (outline, styles,     (Track Changes +     (.docx / .md / .html
                      inspect_document)     --author comments)    ──► selectable PDF)
```

- **New document:** `wordcraft-author` -> optional `wordcraft-review` -> `wordcraft-convert`
- **Existing `.docx` edit or copyedit:** `wordcraft-review` (enforces Track Changes & attribution) -> `wordcraft-convert`

### DeckCraft Presentation Pipeline

```text
/setup-artcraft ──► deckcraft-author ──► deckcraft-visual-qa ──► deckcraft-export
  (once per repo)    (narrative, master     (render PNGs, vision     (.pptx, PDF slides/
                      layouts, notes)        audit, fix & re-render)  handouts/notes, GIF)
```

- Always run `deckcraft-visual-qa` after `deckcraft-author` (or manual edits) before `deckcraft-export`.

---

## 2. Hybrid Execution Model: MCP-First + CLI Fallback

| Mode | When to Use | WordCraft Entry | DeckCraft Entry |
| :--- | :--- | :--- | :--- |
| **MCP Headless Sandboxed (Recommended)** | Automated document/deck generation, CI-safe file access, tracked reviews | `wordcraft-cli mcp --author "AI Agent" --automation-read-root <dir> --automation-write-root <dir>` | `deckcraft-cli mcp --automation-read-root <dir> --automation-write-root <dir>` |
| **MCP Live GUI Bridge** | Co-editing a deck or document visibly open in the desktop app | `wordcraft-cli mcp --author "AI Agent" --connect <host:port>` | `deckcraft-cli mcp --connect 127.0.0.1:7990` |
| **CLI Fallback (Headless)** | MCP server is not configured, or running batch conversions & scripted jobs | `wordcraft-cli commands`, `wordcraft-cli convert <in> <out>`, `wordcraft-cli run --script <job.json>` | `deckcraft-cli commands`, `deckcraft-cli describe <cmd>`, `deckcraft-cli run ...` |

See [.agents/mcp_config.headless.example.json](../.agents/mcp_config.headless.example.json) and [.agents/mcp_config.bridge.example.json](../.agents/mcp_config.bridge.example.json) for ready-to-copy templates.

### Critical Mode Rules

1. **Never mix `--connect` with `--automation-read-root` or `--automation-write-root`.** Live GUI bridge sessions reject sandbox root flags.
2. **Respect sandbox roots.** In headless sandboxed mode, keep all input files under `--automation-read-root` and all saved/exported files under `--automation-write-root` to avoid `automation path rejected` errors.
3. **Discover commands at runtime.** Agents inspect live MCP tool schemas or run `wordcraft-cli commands` / `deckcraft-cli commands` + `deckcraft-cli describe <cmd>` rather than guessing command names.
