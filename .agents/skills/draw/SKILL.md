---
name: draw
description: >-
  Use this skill when creating, editing, or converting vector graphics,
  technical drawings, and diagrams across ODG, SVG, PDF, and high-DPI PNG
  formats using LibreOffice Draw (soffice headless CLI and Python UNO).
---

# LibreOffice Draw

Create, edit, convert, and automate vector graphics and technical diagrams using LibreOffice Draw's native ODG (OpenDocument Drawing) format and headless `soffice` workflows.

## When to Use

- Creating vector graphics, schematics, flowcharts, org charts, or technical drawings in ODG format
- Converting between ODG, SVG, PDF, PNG, and other graphic formats in headless/batch pipelines
- Automating diagram generation or shape manipulation via Python UNO (`uno`) or CLI (`soffice`)

## ArtCraft & LaTeX Integration

- **For WordCraft (`.docx`) & DeckCraft (`.pptx`):** ArtCraft does not embed raw `.svg` files directly. Export finished ODG/SVG graphics to high-DPI PNG (on a clean white `#FFFFFF` background when embedding on pages/slides) inside `--automation-write-root`, or use `mermaid-render` for Mermaid diagrams.
- **For `latex-posters` (`.tex` -> PDF):** Export vector diagrams to `.pdf` (via `soffice --headless --convert-to pdf`) for crisp `\includegraphics` scaling without raster loss.

## Core Capabilities

1. **Graphics Creation:** Build new ODG drawings from templates, flowcharts, org charts, and technical schematics.
2. **Format Conversion:** Convert ODG <-> SVG / PDF, and export ODG -> PNG, JPG, GIF, BMP, WMF, EMF (single or batch).
3. **Diagram & Shape Automation:** Programmatic shape, layer, bezier path, and text manipulation via Python UNO or ODF libraries (`ezodf`, `odfpy`, `svgwrite`).

## Workflows

### Creating a New Drawing

- **Command-Line:** `soffice --draw template.odg`
- **Python with UNO (connected to headless LibreOffice socket):**

```python
import uno

def create_drawing():
    local_ctx = uno.getComponentContext()
    resolver = local_ctx.ServiceManager.createInstanceWithContext(
        "com.sun.star.bridge.UnoUrlResolver", local_ctx
    )
    ctx = resolver.resolve(
        "uno:socket,host=localhost,port=8100;urp;StarOffice.ComponentContext"
    )
    smgr = ctx.ServiceManager
    doc = smgr.createInstanceWithContext("com.sun.star.drawing.DrawingDocument", ctx)
    page = doc.getDrawPages().getByIndex(0)
    doc.storeToURL("file:///path/to/drawing.odg", ())
    doc.close(True)
```

### Converting Drawings (Headless `soffice`)

```bash
# ODG to SVG / PDF / PNG
soffice --headless --convert-to svg drawing.odg
soffice --headless --convert-to pdf drawing.odg
soffice --headless --convert-to png:PNG_drawing drawing.odg

# SVG to ODG
soffice --headless --convert-to odg drawing.svg

# Batch convert (POSIX shell)
for file in *.odg; do
    soffice --headless --convert-to pdf "$file"
done
```

```powershell
# Batch convert (Windows PowerShell)
Get-ChildItem *.odg | ForEach-Object { soffice --headless --convert-to pdf $_.FullName }
```

## Format Conversion Reference

- **Supported Inputs:** `ODG` (native), `SVG`, `PDF`
- **Supported Outputs:** `ODG`, `SVG`, `PDF`, `PNG`, `JPG`, `GIF`, `BMP`, `WMF`, `EMF`
- **Optional Python Libraries:** `pip install ezodf odfpy svgwrite`

## Best Practices

1. Use layers and named objects in `.odg` templates for clean automation and version control.
2. Keep vector `.odg` sources under version control and export `.pdf` (for LaTeX/print) or high-DPI `.png` (for WordCraft/DeckCraft) when assembling deliverables.
3. Verify converted outputs visually after batch runs (especially font substitution and bounding boxes).

## Troubleshooting

- **Cannot open UNO socket:** Restart LibreOffice headless listener:
  ```bash
  # macOS / Linux
  killall soffice.bin
  soffice --headless --accept="socket,host=localhost,port=8100;urp;"
  ```
  ```powershell
  # Windows PowerShell
  Stop-Process -Name soffice* -Force -ErrorAction SilentlyContinue
  soffice --headless --accept="socket,host=localhost,port=8100;urp;"
  ```
- **Low resolution or clipped PNG export:** Pass explicit filter dimensions:
  ```bash
  soffice --headless --convert-to png:PNG_drawing_Export --filterData='{"Width":2048,"Height":2048}' drawing.odg
  ```

## Resources & Related Skills

- **Upstream Docs:** [LibreOffice Draw Guide](https://documentation.libreoffice.org/) · [UNO API Reference](https://api.libreoffice.org/) · [SVG Specification](https://www.w3.org/TR/SVG/)
- **Related Repo Skills:** [wordcraft-author](../wordcraft-author/SKILL.md), [deckcraft-author](../deckcraft-author/SKILL.md), [mermaid-render](../mermaid-render/SKILL.md), [latex-posters](../latex-posters/SKILL.md)
