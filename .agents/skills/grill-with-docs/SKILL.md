---
name: grill-with-docs
description: >-
  Use this skill when the user invokes /grill-with-docs to interrogate an
  ArtCraft document or presentation idea one question at a time, lock in a
  Single Source of Truth, and record glossary/design decisions before authoring.
disable-model-invocation: true
---

# Grill with Docs (ArtCraft Alignment Interview)

Resolve every ambiguity in a document, report, or slide deck **before** writing `.docx` or `.pptx` blocks — shifting alignment to cheap text first. Adapted from `mattpocock/skills`.

Read [references/interview-checklist.md](./references/interview-checklist.md) for the domain question tree.

## Rules

1. **Ask ONE question at a time**, always providing a concrete recommended option.
2. **Explore workspace files first** before asking anything already answered by existing docs, notes, or configs.
3. **Never fabricate real-world data:** If field observations, survey numbers, or proprietary metrics are missing, explicitly agree on `[ISI DATA LAPANGAN: ...]` or `[TBD]` placeholders.

## Workflow

1. **Walk the Design Tree** (covering audience, target format/language, structural rubric, Single Source of Truth metrics/tables/specs, visual/layout constraints, and delivery path inside `--automation-write-root`).
2. **Lock Terminology & Invariants:** Establish consistent naming, units, numbers, and rules across all planned deliverables.
3. **Write Brief / Decision Record:** Save the agreed brief and glossary to `docs/briefs/<slug>.md` (or summarize in-thread if the user prefers no extra repo file).
4. **Handoff & Readiness Gate:** Per `.agents/rules/preflight-routing.md`, **stop before creating deliverables**, report the matched domain skill(s) plus MCP/`mcp_config.json`/CLI readiness status, and offer explicit next-step suggestions (`/to-spec`, loading `wordcraft-author`/`deckcraft-author`/`latex-posters`/`draw`, or `/setup-artcraft` if unconfigured).
