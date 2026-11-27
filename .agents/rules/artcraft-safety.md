# ArtCraft Safety & Runtime Rules

1. **Hybrid Execution (MCP-First, CLI Fallback):**
   - Prefer active WordCraft or DeckCraft MCP tools when available.
   - Fall back to `wordcraft-cli` / `deckcraft-cli` headless commands when MCP is not connected.
   - If neither MCP nor CLI is available, stop and recommend `/setup-artcraft`.

2. **Runtime Command Discovery:**
   - Never guess or hardcode unverified internal ArtCraft command names or JSON arguments.
   - Always inspect live MCP tool schemas or run `wordcraft-cli commands` / `deckcraft-cli commands` and `deckcraft-cli describe <cmd>` at runtime before issuing mutations.

3. **Mode Safety (`--connect` vs. Sandbox Roots):**
   - **Never combine `--connect <HOST:PORT>` with `--automation-read-root` or `--automation-write-root`.**
   - Live GUI bridge sessions reject sandbox root flags.

4. **Sandbox Path Boundaries:**
   - In Headless Sandboxed mode, keep all inputs inside `--automation-read-root` and all saved or exported outputs inside `--automation-write-root`.

5. **Diagram-to-White-Background PNG Rule (Zero Raw Diagrams):**
   - Whenever authoring a Mermaid diagram **or** ASCII/Unicode box-drawing/arrow-chain architecture, component, or interface diagram (including in appendices) for a `.docx`, `.pptx`, or workflow doc, render it to a pure white-background (`#FFFFFF`) PNG via `node .agents/skills/mermaid-render/scripts/render-mermaid.mjs` and embed/link the generated PNG.
   - Never leave raw Mermaid source or ASCII/box-drawing diagrams as plain text inside deliverables unless the user explicitly asks for raw source code.
