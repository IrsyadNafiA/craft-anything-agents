# WordCraft CLI & Batch Conversion Reference

Patterns for headless conversion and automation using `wordcraft-cli`.

## 1. Single-File CLI Conversion

```bash
wordcraft-cli convert input.docx output.pdf --strict
wordcraft-cli render input.docx page1.png --page 1 --scale 2 --strict
wordcraft-cli convert draft.md draft.docx
wordcraft-cli convert spec.docx spec.html
```

Always check `wordcraft-cli --help` or `wordcraft-cli convert --help` at runtime for exact version-specific flags. Note: `--strict` (PDF/PNG only) writes nothing and exits `3` if a glyph cannot be drawn or a picture is missing/undecodable; `.doc` and `.mht` cannot be written.

## 2. Scripted Batch Jobs

For multi-step or multi-file pipelines (open -> inspect -> style/update -> export PDF):

```bash
wordcraft-cli run --script job.json
```

Before writing `job.json`, discover exact command names and parameter schemas supported by your installed `wordcraft-cli` version (`wordcraft-cli commands` or `--help`).

## 3. Troubleshooting Conversion Issues

- **`automation path rejected`**: Ensure source paths sit inside `--automation-read-root` and destination paths sit inside `--automation-write-root`.
- **Broken table widths after `.md` / `.html` import**: Import to `.docx` first, inspect with `inspect_document`, normalize table widths/styles, then export to `.pdf`.
- **Tracked changes appearing in final PDF**: Ask the user whether the exported PDF should show redlines or represent the clean accepted version before exporting.
