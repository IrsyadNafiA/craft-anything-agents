---
name: retro
description: >-
  Use this skill when the user invokes /retro after completing an ArtCraft
  session to audit workflow friction, CLI/MCP quirks, and propose prioritized
  improvements to skills, rules, or scripts.
disable-model-invocation: true
---

# Retro (Session Retrospective & Continuous Improvement)

Inspect friction encountered during an ArtCraft authoring, review, or export session and turn real lessons into durable skill/rule improvements. Adapted from `mattpocock/skills`.

## Workflow

1. **Review Session Evidence:** Scan what actually happened in the current session (MCP/CLI errors, caret/pagination surprises, sandbox root rejections, Visual QA iterations, missing references, or token waste).
2. **Rank Findings (Most Severe First):**
   - **P0 — Silent Failure / Data Risk** (e.g., untracked edits, overwritten files, lost text in wrong story)
   - **P1 — Verification / Fidelity Gap** (e.g., missing `--strict` check, skipped Visual QA, font mismatch)
   - **P2 — Ergonomics / Token Efficiency** (e.g., verbose repeated lookups, missing reference snippet)
3. **Propose Concrete Edits:** For each finding, name the exact target file (`.agents/skills/*/SKILL.md`, `references/*.md`, `.agents/rules/*.md`, or `scripts/*.mjs`) and the minimal fix.
4. **Apply Only When Approved:** Ask the user which P0–P2 fixes to apply, then run `npm run validate` and `npm test` after any repo edit.
