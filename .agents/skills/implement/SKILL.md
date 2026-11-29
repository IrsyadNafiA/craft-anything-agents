---
name: implement
description: >-
  Use this skill when the user invokes /implement to execute an ArtCraft
  deliverable spec or ticket board step-by-step using WordCraft and DeckCraft
  skills with mandatory closed-loop verification.
disable-model-invocation: true
---

# Implement (Spec & Ticket Execution Orchestrator)

Execute an agreed ArtCraft deliverable specification (`docs/specs/*.md`) or ticket board (`docs/tickets/*.md`) faithfully without silently redesigning upstream decisions. Adapted from `mattpocock/skills`.

## Rules

0. **Pre-Flight Readiness Gate:** Follow `.agents/rules/preflight-routing.md` — confirm the matching domain skill(s) are loaded and required MCP servers (`mcp_config.json` / active session) or local CLI binaries (`wordcraft-cli`, `deckcraft-cli`, `pdflatex`, `soffice`, `mmdc`) are ready before mutating deliverables; stop and present suggestions if missing.
1. **Respect the Spec:** Never alter locked Single Source of Truth numbers, pinouts, BoM totals, or constraints silently. If a spec gap appears, stop and ask the user (or `/grill-with-docs`).
2. **Delegate by App & Stage:**
   - Templates & blueprints -> follow `craft-template` (`.dotx`/`.potx`/`.thmx` or `./resources/`).
   - Flow diagrams -> whenever a Mermaid flow is created, render a white-background (`#FFFFFF`) PNG via `mermaid-render` and embed it into the `.docx`/`.pptx`.
   - `.docx` authoring -> follow `wordcraft-author` (`inspect_document` + `caret.docEnd` after tables + `insert.closeHeader` after headers/footers).
   - Existing `.docx` edits -> follow `wordcraft-review` (`review.trackChanges` + `--author`).
   - Format export -> follow `wordcraft-convert` (`file.strictReport {}` / `--strict` before delivering PDF/PNG).
   - `.pptx` / `.deckcraft` authoring -> follow `deckcraft-author` -> ALWAYS run `deckcraft-visual-qa` before `deckcraft-export`.
3. **Verify Every Ticket Before Advancing:** Never mark a ticket `DONE` until its verification gate passes on the current saved state.

## Workflow

1. Load the active spec/ticket file and identify the next unblocked `TODO` ticket(s).
2. Execute the ticket cleanly inside `--automation-write-root`.
3. Run the ticket's verification gate (`inspect_document`, `file.strictReport`, or PNG Visual QA).
4. Mark the ticket `DONE` in `docs/tickets/<slug>.md`, report saved file paths + verification results, and continue or hand off to `/retro` once all tickets are complete.
