# ArtCraft Suite Roadmap

`craft-anything-agents` currently ships the **WordCraft** and **DeckCraft** MVP. Upcoming skills for the broader **ArtCraft** suite (`getartcraft.com`) are tracked here until they meet promotion criteria.

> **Rule:** Never place unpromoted draft `SKILL.md` files inside `.agents/skills/` so `npx skills add --all` and Antigravity discovery only surface verified skills.

## Planned Suite Expansion

### Phase 2 — Office Suite Completion
- **GridCraft** (`.xlsx` spreadsheets, formulas, charts, summary tables, CSV/XLSX validation)

### Phase 3 — Creative & Engineering Suite
- **PhotoCraft** (raster editing, layers, color adjustments, export presets)
- **VectorCraft** (SVG/vector illustration, paths, typography, asset exports)
- **FilmCraft** (timeline assembly, cuts, captions, render presets)
- **CADCraft** (parametric parts, dimensions, technical drawings)
- **SoundCraft** (audio multitrack editing, loudness normalization, mastering exports)

## Promotion Criteria

Before promoting a new skill into `.agents/skills/<skill-name>/`:

1. Verify real CLI flags and MCP tool behaviors against the upstream `storytold/*` repository (no guessed commands).
2. Author a concise `SKILL.md` (with `name`, third-person `description`, and progressive disclosure via `references/`).
3. Register the skill in [docs/skill-directory.md](./skill-directory.md), [README.md](../README.md), [.claude-plugin/plugin.json](../.claude-plugin/plugin.json), and [.claude-plugin/marketplace.json](../.claude-plugin/marketplace.json).
4. Pass `npm run validate` and `npm test` with zero errors.
