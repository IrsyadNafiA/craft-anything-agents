---
name: caveman
description: >-
  Use this skill when the user invokes /caveman to compress agent-to-user chat
  responses and status updates for maximum token efficiency without altering
  document prose, slide content, paths, or code.
disable-model-invocation: true
---

# Caveman (Token-Optimized Communication)

Compress agent-to-user chat output (~65–75% fewer tokens) while keeping technical accuracy and formal ArtCraft deliverables intact. Inspired by `JuliusBrussee/caveman`.

Read [references/compression-tiers.md](./references/compression-tiers.md) for tier examples and boundary rules.

## Modes

- `/caveman` or `/caveman full` *(default)* — Telegraphic fragments. Drop articles (`a`, `an`, `the`), pleasantries, hedging, and filler. Keep exact symbols, paths, and commands.
- `/caveman lite` — Keep clear grammar, drop filler/apologies/preamble only.
- `/caveman ultra` — Maximum compression: terse abbreviations, arrows (`->`), and bullet fragments only.
- `/caveman off` or `stop caveman` — Immediately restore normal conversational prose.

## ArtCraft Content Guardrail (Non-Negotiable)

**NEVER apply caveman compression inside deliverables or machine inputs.** Always use normal, clear, formal language (in the user's requested language) for:
1. **WordCraft `.docx` content:** headings, paragraphs, tables, headers/footers, Track Changes comments, and citations.
2. **DeckCraft `.pptx` content:** slide titles, body text, labels, charts, and speaker notes.
3. **Specs, tickets, and code:** `docs/specs/*.md`, `docs/tickets/*.md`, file paths, CLI commands, JSON/YAML/Mermaid blocks, and verbatim error messages.

## Active Behavior

When enabled:
- Skip greetings, restating the prompt, and closing pleasantries.
- State action, result, file link, and next step in minimal fragments.
- Confirm activation with one short line: `Caveman mode ON (<tier>). Document/slide prose stays formal.`
