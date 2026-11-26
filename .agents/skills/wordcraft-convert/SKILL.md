---
name: wordcraft-convert
description: >-
  Use this skill when converting documents between .docx, .md, .html, .odt,
  .rtf, .tex, .txt, and selectable-text .pdf in WordCraft, or running batch
  headless document conversions via wordcraft-cli.
---

# WordCraft Convert

Convert documents across formats cleanly using **WordCraft** (MCP-first) or **`wordcraft-cli`** (headless fallback), ensuring layout fidelity and selectable-text PDF output.

Read [references/cli-batch-scripts.md](./references/cli-batch-scripts.md) when running multi-file batch conversions or JSON job scripts.

## Supported Formats

WordCraft natively reads/writes **`.docx`**, imports/exports **`.odt`, `.rtf`, `.html`, `.md`, `.tex`, and `.txt`**, and exports clean **`.pdf`** files with selectable text. Note: `.doc` is read-only (never written) and `.mht` opens read-only.

## Workflow

### 1. Execution Mode Check (MCP-First, CLI Fallback)

1. For single interactive documents already open or loaded in MCP: use WordCraft MCP export/save tools (such as `file.exportPdf` or equivalent active MCP tool).
2. For direct file-to-file or batch conversion: use `wordcraft-cli convert <input> <output>` (add `--strict` for PDF/PNG) or `wordcraft-cli run --script <job.json>`.
3. If neither MCP nor `wordcraft-cli` is available, stop and recommend `/setup-artcraft`.

### 2. Verify Sandbox Roots & Paths

When running under sandboxed MCP (`--automation-read-root` / `--automation-write-root`):
- Confirm the source file resides inside `--automation-read-root`.
- Confirm the destination path resides inside `--automation-write-root`.
- Avoid overwriting the original source file when exporting to a different format or cleaned copy.

### 3. Pre-Export Quality Audit

Before exporting final **PDF** deliverables (especially from `.md` or `.html` imports):
1. Open/inspect the intermediate document with `inspect_document` (via MCP or script).
2. Check for common import artifacts:
   - Unstyled headings or raw Markdown syntax left behind.
   - Oversized tables overflowing page margins.
   - Orphan headings or awkward page splits.
3. If structural fixes are needed on the `.docx`, fix via `wordcraft-author` (new) or `wordcraft-review` (existing) before exporting the final PDF.

### 4. Execute Conversion & Verify Output

1. For PDF/PNG deliverables, run `file.strictReport {}` (MCP) or `--strict` (CLI, exits `3` with a JSON missing-glyph/picture report on stderr) and check `font.missing {}` if pagination looks off.
2. Run the MCP export tool or CLI conversion command (for example `wordcraft-cli convert report.docx report.pdf --strict`).
3. Verify on disk that:
   - The command exited with status `0` and no warnings/errors.
   - The output file exists at the exact requested path and is non-empty.
   - If exporting `.pdf`, confirm the PDF was generated via WordCraft's native export path (preserving selectable text, not rasterized screenshots).
4. Report the input path, output path, format, and any conversion warnings.
