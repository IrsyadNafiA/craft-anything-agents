# ArtCraft Agent Workflows (`craft-anything-agents`)

These `.agents/` skills turn AI agents into disciplined **WordCraft** and **DeckCraft** operators using a **Hybrid (MCP-first + CLI fallback)** execution model, reusable **Templates**, **Mermaid White-BG PNG** rendering, and an end-to-end engineering alignment flow.

---

## 1. The Main Flow (Idea to Verified Deliverable)

```mermaid
flowchart LR
  ASK["/ask-craft (Router)"] --> GRILL["/grill-with-docs (Align & Brief)"]
  GRILL --> SPEC["/to-spec (Deliverable Spec)"]
  SPEC --> TICKETS["/to-tickets (Atomic Slices)"]
  TICKETS --> IMPL["/implement (Orchestrate & QA)"]
  TPL["craft-template (Blueprints / .dotx / .potx)"] -.-> IMPL
  MMD["mermaid-render (White-BG PNG #FFFFFF)"] -.-> IMPL
  IMPL --> DOCS["WordCraft / DeckCraft Skills"]
  DOCS --> RETRO["/retro (Improve Repo)"]
  CAVE["/caveman (Optional Chat Token Compression)"] -. "chat only; .docx/.pptx prose stays formal" .-> IMPL
```

Rendered preview (`#FFFFFF` background): ![The Main Flow](./assets/workflow-01.png)

---

## 2. WordCraft Document Pipeline

```mermaid
flowchart LR
  SETUP["/setup-artcraft (Once per Workspace)"] --> ROUTE{"New or Existing .docx?"}
  ROUTE -- "New Document" --> TPL["craft-template (Optional Blueprint / .dotx)"]
  TPL --> AUTH["wordcraft-author (Styles + TOC)"]
  MMD["mermaid-render (White-BG PNG #FFFFFF)"] -. "insert.picture" .-> AUTH
  ROUTE -- "Existing .docx" --> REV["wordcraft-review (Track Changes + --author)"]
  AUTH --> INSP["Closed-Loop inspect_document + --strict"]
  REV --> INSP
  INSP --> CONV["wordcraft-convert (.docx / .md / .html -> PDF)"]
```

Rendered preview (`#FFFFFF` background): ![WordCraft Document Pipeline](./assets/workflow-02.png)

---

## 3. DeckCraft Presentation Pipeline

```mermaid
flowchart LR
  SETUP2["/setup-artcraft (Once per Workspace)"] --> DTPL["craft-template (Optional Blueprint / .potx / .thmx)"]
  DTPL --> DAUTH["deckcraft-author (Master-First + Speaker Notes)"]
  MMD2["mermaid-render (White-BG PNG #FFFFFF)"] -. "insert_picture" .-> DAUTH
  DAUTH --> VQA["deckcraft-visual-qa (Render All PNGs + Bounds Audit)"]
  VQA -- "Defects Found" --> FIX["Fix Bounds / Split Slide"]
  FIX --> VQA
  VQA -- "All Slides PASS" --> DEXP["deckcraft-export (.deckcraft, .pptx, PDF, PNG, GIF)"]
```

Rendered preview (`#FFFFFF` background): ![DeckCraft Presentation Pipeline](./assets/workflow-03.png)

---

## 4. Hybrid Execution & Updater Decision Flow

```mermaid
flowchart TD
  START["Agent Task Starts"] --> MCP{"ArtCraft MCP Active?"}
  MCP -- "Yes" --> MODE{"Which MCP Mode?"}
  MODE -- "Headless (Recommended)" --> HS["wordcraft-cli / deckcraft-cli mcp + --automation-read-root + --automation-write-root"]
  MODE -- "Live GUI Bridge" --> BR["mcp --connect HOST:PORT (Never mix with sandbox roots)"]
  MCP -- "No" --> CLI{"CLI Binary Available?"}
  CLI -- "Yes" --> CLIFB["CLI Fallback (commands, describe, run --script, convert)"]
  CLI -- "No" --> RUNSETUP["Stop and Run /setup-artcraft"]
  UPD["/update-artcraft"] -. "keep CLIs & skills current" .-> START
```

Rendered preview (`#FFFFFF` background): ![Hybrid Execution & Updater Decision Flow](./assets/workflow-04.png)

| Mode | WordCraft Entry | DeckCraft Entry |
| :--- | :--- | :--- |
| **MCP Headless Sandboxed (Recommended)** | `wordcraft-cli mcp --author "AI Agent" --automation-read-root <dir> --automation-write-root <dir>` | `deckcraft-cli mcp --automation-read-root <dir> --automation-write-root <dir>` |
| **MCP Live GUI Bridge** | `wordcraft-cli mcp --author "AI Agent" --connect 127.0.0.1:7980` | `deckcraft-cli mcp --connect 127.0.0.1:7990` |
| **CLI Fallback (Headless)** | `wordcraft-cli commands`, `wordcraft-cli convert <in> <out> --strict`, `wordcraft-cli run --script <job.json>` | `deckcraft-cli commands`, `deckcraft-cli describe <cmd>`, `deckcraft-cli render <deck> --all` |

See [.agents/mcp_config.headless.example.json](../.agents/mcp_config.headless.example.json) and [.agents/mcp_config.bridge.example.json](../.agents/mcp_config.bridge.example.json) for ready-to-copy templates.
