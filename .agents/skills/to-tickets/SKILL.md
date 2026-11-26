---
name: to-tickets
description: >-
  Use this skill when the user invokes /to-tickets to break a large ArtCraft
  deliverable specification into ordered, atomic vertical-slice tickets with
  explicit blocking dependencies.
disable-model-invocation: true
---

# To Tickets (Atomic ArtCraft Work Breakdown)

Decompose large multi-chapter reports or multi-deliverable bundles (`.docx`, `.pptx`, Visual QA, exports) into atomic tickets that fit cleanly in one turn without context drift. Adapted from `mattpocock/skills`.

## Rules

1. **Vertical Slices Over Monolithic Dumps:** Each ticket produces a testable, inspectable increment (e.g., `T-01: Doc Setup + Cover + TOC`, `T-02: Section A & B + Tables`, `T-03: Export & --strict Audit`, `T-04: A3 Poster + PNG Visual QA`).
2. **Explicit Dependencies:** Declare `Depends on: T-XX` (or `None`) and `Blocks: T-YY` on every ticket.
3. **Verification Per Ticket:** Every ticket ends with a concrete verification check (`inspect_document`, `file.strictReport {}`, or `deckcraft-visual-qa`).

## Workflow

1. Read the specification in `docs/specs/<slug>.md` (or summarize the agreed scope from conversation).
2. Break the work into 3–8 ordered tickets in `docs/tickets/<slug>.md` with:
   - **ID & Title** (`T-01` .. `T-NN`)
   - **Depends on / Blocks**
   - **Target Skill** (`wordcraft-author`, `wordcraft-review`, `wordcraft-convert`, `deckcraft-author`, `deckcraft-visual-qa`, `deckcraft-export`)
   - **Scope & Single Source of Truth Refs**
   - **Done Criteria (Verification Gate)**
   - **Status** (`TODO` | `IN_PROGRESS` | `DONE`)
3. Report the ticket board and recommend `/implement` to start executing sequentially from the unblocked frontier.
