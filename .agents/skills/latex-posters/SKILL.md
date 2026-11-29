---
name: latex-posters
description: >-
  Use this skill when creating research or conference posters in LaTeX using
  beamerposter, tikzposter, or baposter, covering multi-column academic layouts,
  figure integration, typography, compilation, and Poppler PDF preflight.
---

# LaTeX Research Posters

Create a conference-sized PDF from scientific content, editable LaTeX, and verified figures. Use for new posters, paper-to-poster adaptation, institutional templates, and poster compilation or print preflight.

## Choose the Poster Package

| Package | Use when | Reviewed target |
| :--- | :--- | :--- |
| `beamerposter` | Beamer blocks or institutional Beamer themes fit the project | CTAN 1.13 |
| `tikzposter` | TikZ styling and automatically stacked blocks are useful | CTAN 2.0 |
| `baposter` | A supplied project uses its named, relative-positioned boxes | Archived class v2.0 (2011/11/26) |

The bundled templates target `pdflatex` with Poppler verification (`review_poster.sh`). Details and layout caveats: [references/latex_poster_packages.md](./references/latex_poster_packages.md).

## Workflow

### 1. Establish Scientific Content & Output Requirements

- Record exact paper width, height, orientation, venue rules, and printer requirements.
- Choose 1–3 main messages and supporting results (a typical budget is 300–800 words with 3–5 figures).
- Preserve study design, sample sizes, units, effect sizes, uncertainty, limitations, citations, contact, and acknowledgments.
- Use actual analysis outputs for plots and original research images for evidence (never invent numerical charts or data).

### 2. Prepare & Review Figures

- Prefer vector PDF for numerical plots, TikZ for precise diagrams, and crisp high-DPI PNG/JPEG for photographs. Convert SVG to vector PDF before `\includegraphics` (e.g., via the [draw](../draw/SKILL.md) skill using LibreOffice Draw, since pdfLaTeX does not embed SVG directly).
- For optional conceptual flow diagrams or block architectures, render crisp `#FFFFFF` PNGs via [mermaid-render](../mermaid-render/SKILL.md) (or export vector PDFs via `draw`) rather than using external paid image APIs. Keep titles, citations, numbers, and QR codes editable in LaTeX.
- Inspect every figure before assembly for labels, units, contrast, license, pixel dimensions, and placed PPI (see [references/ai_graphics_for_posters.md](./references/ai_graphics_for_posters.md)).

### 3. Create the Layout

Copy one of the starter templates under `./assets/` into your poster project directory:
- [assets/beamerposter_template.tex](./assets/beamerposter_template.tex)
- [assets/tikzposter_template.tex](./assets/tikzposter_template.tex)
- [assets/baposter_template.tex](./assets/baposter_template.tex)

Replace all draft figure boxes, placeholder author details, logos, example references, and QR links before delivery. Use 2–3 columns with generous margins/gutters (`~0.85\linewidth` figures, `~24–36 pt` body at final print size; verify actual rendered font scale).

### 4. Compile & Inspect the Actual PDF

```bash
pdflatex -interaction=nonstopmode -halt-on-error poster.tex
pdflatex -interaction=nonstopmode -halt-on-error poster.tex
pdfinfo poster.pdf
pdffonts poster.pdf
pdfimages -list poster.pdf
pdftoppm -scale-to 2000 -singlefile -png poster.pdf poster-preview
```

Use `lualatex`/`xelatex` when `fontspec` OpenType fonts are required, and run `bibtex`/`biber` when using bibliography databases. Visually inspect `poster-preview.png` for column overlaps, clipped labels, and edge margins (clean LaTeX logs do not catch TikZ/baposter overlaps).

Run the bundled read-only Poppler preflight script:

```bash
bash .agents/skills/latex-posters/scripts/review_poster.sh poster.pdf
```

Exit codes: `0` pass, `1` PDF failure (unreadable, multi-page, unembedded fonts), `2` missing Poppler tools.

### 5. Proof & Deliver

- Confirm exact 1-page PDF dimensions match venue specs, all `pdffonts` entries show embedded fonts, raster imagery hits print PPI targets (`>= 300 PPI` at placed size where applicable), and color/bleed settings match printer rules.
- Verify against [assets/poster_quality_checklist.md](./assets/poster_quality_checklist.md) and [references/compilation_and_quality_control.md](./references/compilation_and_quality_control.md).

## Installation Requirements

```bash
# On TeX Live (plus Poppler pdfinfo/pdffonts/pdfimages/pdftoppm)
tlmgr install beamerposter tikzposter qrcode graphics xcolor booktabs
kpsewhich beamerposter.sty tikzposter.cls baposter.cls
```

Obtain a licensed `baposter.cls` separately if compiling `baposter_template.tex`.

## Supporting References

- [references/README.md](./references/README.md) — Index of all poster references
- [references/latex_poster_reference.md](./references/latex_poster_reference.md) — Figures, sizes, typography, themes, QR codes
- [references/latex_poster_packages.md](./references/latex_poster_packages.md) — `beamerposter`, `tikzposter`, and `baposter` package options
- [references/poster_layout_design.md](./references/poster_layout_design.md) — Grids, reading order, whitespace, discipline layouts
- [references/poster_design_principles.md](./references/poster_design_principles.md) — Contrast, accessible encoding, visual hierarchy
- [references/poster_content_guide.md](./references/poster_content_guide.md) — Sections, stats reporting, adapting manuscripts
- [references/poster_patterns_and_presentation.md](./references/poster_patterns_and_presentation.md) — Content patterns, accessibility, presentation tips
- [references/compilation_and_quality_control.md](./references/compilation_and_quality_control.md) — Build commands, logs, Poppler preflight
- [references/ai_graphics_for_posters.md](./references/ai_graphics_for_posters.md) — Figure inspection and schematic placement guidance

## Upstream Attribution (`K-Dense-AI/scientific-agent-skills`)

Adapted from Scientific Agent Skills by K-Dense (`arXiv:2609.00065`, `https://doi.org/10.48550/arXiv.2609.00065`). When `latex-posters` materially supports an academic manuscript or poster release, cite the latest version via `https://arxiv.org/abs/2609.00065`.
