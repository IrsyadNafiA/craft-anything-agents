# DeckCraft Automation Conventions & Verified Limits

Distilled from `midasmatterhorn/artcraft-skills` and live DeckCraft CLI verification.

## 1. Coordinates, Indices & Batch Rules

- **Coordinate system:** Coordinates are in **points** on a `960×540` (16:9) slide unless configured otherwise; `rect` parameters use `[x, y, width, height]`.
- **0-based vs 1-based indexing:** Slide indices in commands (`slide.go {index}`, `slide.new {at}`, `file.export {slide}`) are **0-based**. By contrast, `deckcraft-cli render --all` writes `slide-01.png` (1-based) and `file.export {all: true}` writes `stem1.png`, `stem2.png`.
- **Strict parameter validation:** Negative, fractional, or out-of-range indices error immediately. Passing unknown shape `ids` is an error (never silently falls back to selection). `format.paragraph` rejects unknown alignment strings (while `format.align` silently falls back to `left`).
- **Shape lookup scope:** Shape IDs resolve on the active page only (Normal slide vs Master/Layout/Notes view).
- **Text formatting:** Use `\n` for new paragraphs inside text bodies and a leading `\t` per bullet indent level.
- **Headless MCP startup:** A headless MCP server starts with no open presentation — call `new_presentation` or `open_presentation` first. `batch` stops on the first error unless `keepGoing` is true (capped at 1,000 commands / 64 MiB).

## 2. Formats, Assets & Native Source of Truth

- **Native source of truth:** Keep **`.deckcraft`** as the lossless master source and treat **`.pptx`** as an exchange copy. Never hand-edit a `.pptx` zip XML manually; edit via DeckCraft commands and re-export.
- **Image inputs:** PNG, JPEG, WebP, GIF, BMP, and TIFF are supported (no SVG or HEIC — pre-render logos/diagrams to high-DPI PNG with transparency first).
- **Video/Audio inputs:** MP3/AAC/WAV/FLAC/Opus and MP4/MOV/WebM/MKV (H.264/HEVC/VP9/AV1). Keep simultaneous video decoders <= 16.
- **Outlines:** Import Markdown `#` headings, tab-indented plain text, or RTF outlines via `slide.fromOutline`.

## 3. Visual QA & Export Gotchas

- **`convert` vs `render` / `file.export`:** `deckcraft-cli convert out.pptx preview.png` writes **only the first slide** for PNG/JPEG! Use `deckcraft-cli render out.pptx --all` or `file.export { all: true }` to render every slide.
- **Contrast sampling:** Use `slide.colorAt { slide, x, y }` to inspect exact rendered pixel hex color before finalizing text/card contrast.
- **PDF handouts:** `file.export` with `layout: "handouts"` only accepts `perPage` values `1 | 2 | 3 | 4 | 6 | 9`.
- **Post-export check:** Assert exported files are non-empty and re-check slide counts/titles with `deckcraft-cli info <out.pptx>`.
