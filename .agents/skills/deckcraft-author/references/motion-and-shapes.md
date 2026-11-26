# DeckCraft Motion, Transitions & Vector Shapes (On-Demand)

Load this reference only when the user requests custom diagrams, vector effects, or slide animations.

## 1. Vector Shapes & Diagrams

DeckCraft includes 150+ preset shapes with adjustment handles, connectors, freeform/curve tools, shape merging (`union`, `intersect`, `subtract`), gradients, and effects (shadows, reflections, glows).

- Before issuing shape commands, inspect exact command names and JSON schemas via MCP tool introspection or `deckcraft-cli commands` / `deckcraft-cli describe <cmd>`.
- Use connectors anchored to shape edges for architecture or flow diagrams so alignment stays clean.
- Keep decorative shadows and glows subtle so text remains sharp and legible.

## 2. Transitions & Animations

DeckCraft supports slide transitions (including **Morph**) and entrance, emphasis, exit, and motion-path animations, plus animated GIF export.

- **Default restraint:** Only add animations or Morph transitions when they clarify sequence (step-by-step reveal) or state change (comparing two states across slides), or when explicitly requested.
- Avoid stacking multiple entrance animations on decorative borders or headers.
- Verify final static readability of every slide via `deckcraft-visual-qa` even when animations are used.
