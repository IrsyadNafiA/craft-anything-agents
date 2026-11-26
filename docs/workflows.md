# ArtCraft Agent Workflows (`craft-anything-agents`)

These `.agents/` skills turn AI agents into disciplined **WordCraft** and **DeckCraft** operators using a **Hybrid (MCP-first + CLI fallback)** execution model and an end-to-end engineering alignment flow.

---

## 1. The Main Flow (Idea to Verified Deliverable)

```mermaid
flowchart LR
  ASK["/ask-craft (Router)"] --> GRILL["/grill-with-docs (Align & Brief)"]
  GRILL --> SPEC["/to-spec (Deliverable Spec)"]
  SPEC --> TICKETS["/to-tickets (Atomic Slices)"]
  TICKETS --> IMPL["/implement (Orchestrate & QA)"]
  IMPL --> DOCS["WordCraft / DeckCraft Skills"]
  DOCS --> RETRO["/retro (Improve Repo)"]
  CAVE["/caveman (Optional Chat Token Compression)"] -. "chat only; .docx/.pptx prose stays formal" .-> IMPL
```

- **Simple tasks:** jump straight to `wordcraft-*` or `deckcraft-*`.
- **Complex multi-chapter / multi-artifact projects:** run `/grill-with-docs` -> `/to-spec` -> `/to-tickets` -> `/implement` -> `/retro`.

---

## 2. WordCraft Document Pipeline

```mermaid
flowchart LR
  SETUP["/setup-artcraft (Once per Workspace)"] --> ROUTE{"New or Existing .docx?"}
  ROUTE -- "New Document" --> AUTH["wordcraft-author (Styles + TOC)"]
  ROUTE -- "Existing .docx" --> REV["wordcraft-review (Track Changes + --author)"]
  AUTH --> INSP["Closed-Loop inspect_document + --strict"]
  REV --> INSP
  INSP --> CONV["wordcraft-convert (.docx / .md / .html -> PDF)"]
```

---

## 3. DeckCraft Presentation Pipeline

```mermaid
flowchart LR
  SETUP2["/setup-artcraft (Once per Workspace)"] --> DAUTH["deckcraft-author (Master-First + Speaker Notes)"]
  DAUTH --> VQA["deckcraft-visual-qa (Render All PNGs + Bounds Audit)"]
  VQA -- "Defects Found" --> FIX["Fix Bounds / Split Slide"]
  FIX --> VQA
  VQA -- "All Slides PASS" --> DEXP["deckcraft-export (.deckcraft, .pptx, PDF, PNG, GIF)"]
```

---

## 4. Hybrid Execution Decision Flow

```mermaid
flowchart TD
  START["Agent Task Starts"] --> MCP{"ArtCraft MCP Active?"}
  MCP -- "Yes" --> MODE{"Which MCP Mode?"}
  MODE -- "Headless (Recommended)" --> HS["wordcraft-cli / deckcraft-cli mcp + --automation-read-root + --automation-write-root"]
  MODE -- "Live GUI Bridge" --> BR["mcp --connect HOST:PORT (Never mix with sandbox roots)"]
  MCP -- "No" --> CLI{"CLI Binary Available?"}
  CLI -- "Yes" --> CLIFB["CLI Fallback (commands, describe, run --script, convert)"]
  CLI -- "No" --> RUNSETUP["Stop and Run /setup-artcraft"]
```

| Mode | WordCraft Entry | DeckCraft Entry |
| :--- | :--- | :--- |
| **MCP Headless Sandboxed (Recommended)** | `wordcraft-cli mcp --author "AI Agent" --automation-read-root <dir> --automation-write-root <dir>` | `deckcraft-cli mcp --automation-read-root <dir> --automation-write-root <dir>` |
| **MCP Live GUI Bridge** | `wordcraft-cli mcp --author "AI Agent" --connect 127.0.0.1:7980` | `deckcraft-cli mcp --connect 127.0.0.1:7990` |
| **CLI Fallback (Headless)** | `wordcraft-cli commands`, `wordcraft-cli convert <in> <out> --strict`, `wordcraft-cli run --script <job.json>` | `deckcraft-cli commands`, `deckcraft-cli describe <cmd>`, `deckcraft-cli render <deck> --all` |

See [.agents/mcp_config.headless.example.json](../.agents/mcp_config.headless.example.json) and [.agents/mcp_config.bridge.example.json](../.agents/mcp_config.bridge.example.json) for ready-to-copy templates.
