---
name: wordcraft-review
description: >-
  Use this skill when reviewing, copyediting, proofreading, redlining, or adding
  feedback comments to an existing .docx document in WordCraft. Strictly enforces
  Track Changes and explicit author attribution before any edit is applied.
---

# WordCraft Review (Non-Destructive)

Review and edit existing `.docx` documents transparently so human owners can inspect, accept, or reject every AI modification inside WordCraft.

Read [references/review-protocol.md](./references/review-protocol.md) for severity rubrics and comment writing standards.

## Non-Negotiable Guardrail

**NEVER silently overwrite or edit an existing user `.docx` without Track Changes active and explicit author attribution set.**
If Track Changes or author attribution cannot be confirmed at runtime, **stop** and warn the user instead of making untracked edits.

## Workflow

### 1. Execution Mode Check (MCP-First, CLI Fallback)

1. Prefer active **WordCraft MCP** tools configured with `--author "<Reviewer Name>"` (for example `--author "AI Reviewer"`).
2. If running via `wordcraft-cli` fallback, pass `--author` or invoke the session author command (`review.setAuthor` / `file.setAuthor`) and track-changes toggle (`review.trackChanges`) explicitly inside the script.
3. If neither MCP nor `wordcraft-cli` is available, stop and recommend running `/setup-artcraft`.

### 2. Inspect First (Read-Only Baseline)

1. Open the target document from `--automation-read-root` (when sandboxed).
2. Run `inspect_document` to read the full structure, existing comments, existing tracked changes, and style map before touching any text.
3. Confirm whether the user wants edits saved to a new reviewed copy (recommended default, e.g., `<name>-reviewed.docx` inside `--automation-write-root`) or in place.

### 3. Lock In Attribution & Track Changes

Before applying the first edit:
1. Verify/set author identity (`--author`, `review.setAuthor`, or `file.setAuthor` — never leave as generic default if identifiable attribution is available). Under Restrict Editing, author changes and most `file.*` writes are refused; do not attempt to bypass protection.
2. Enable `review.trackChanges` and verify in tool output/document state that Track Changes is **ON**.
3. For whitespace/line-break cleanup without retyping, prefer `para.removeExtraSpaces` / `para.removeBlank` (`{"scope": "all"}`), which preserve tracked changes in one undo step.

### 4. Execute Multi-Pass Review

Work systematically rather than making ad-hoc scattered edits:
- **Pass 1 — Structure & Clarity:** Flag missing sections, weak logic, contradictions, or ambiguous requirements using **margin comments** rather than rewriting whole sections unasked.
- **Pass 2 — Accuracy & Consistency:** Check terminology, numbers, dates, cross-references, and style consistency; fix clear mismatches with tracked changes and leave a brief comment explaining why.
- **Pass 3 — Copyedit & Grammar:** Fix typos, punctuation, and awkward phrasing with tracked changes in the document's original language.

### 5. Verify & Summarize for Human Sign-Off

1. Re-run `inspect_document` to confirm:
   - Tracked revisions and margin comments are recorded under the expected author name.
   - Document styles and tables remain intact.
2. Save the reviewed `.docx` inside the allowed write root.
3. Deliver a concise review summary grouped by severity (`Blocking`, `Suggestion`, `Copyedit`) so the user can review efficiently in WordCraft.
