# AI Graphics for Posters

AI generation is optional and appropriate for conceptual illustrations. Scientific
results come from analysis code and original observations. Use the scientific-schematics
skill for detailed diagram authoring when available, or the helpers shipped here.

## Choose the correct visual source

| Visual | Recommended source | Required checks |
| --- | --- | --- |
| Numerical plot, statistical summary | Analysis code and verified data | Values, units, scales, uncertainty, sample size, provenance |
| Microscopy, spectra, instrument data | Original research output | Faithful processing, scale bars, provenance |
| Exact pathway, workflow, architecture | TikZ/vector editor or reviewed AI draft | Nodes, edges, labels, omitted steps, scientific meaning |
| Conceptual illustration | Optional AI image generation | Accuracy, misleading implications, rights, visual clarity |
| Title, metric callout, citation, QR code | LaTeX, plotting code, `qrcode` | Exact text/value/URL and final-size legibility |
| Institution/company logo | Official asset | Correct identity, permission, print resolution |

Do not choose or suppress comparison methods solely to fit a graphic. Simplify the
presentation while preserving information needed to interpret the finding. Axes,
units, legends, baselines, denominators, and uncertainty must remain where needed.

## Before generation

1. State the single idea and intended final printed width/height.
2. Identify the essential components and labels. Three or four large components is
   often a useful starting point, not a scientific constraint.
3. Split crowded diagrams without removing necessary qualifications or making a
   hypothesis look like an established result.
4. Use exact short labels, strong contrast, ample spacing, and simple shapes. Put
   longer explanations into editable LaTeX captions.
5. Ensure the prompt contains only information appropriate to send to the service.

## Local & Repo Diagram Alternatives (No Paid OpenRouter Scripts Shipped)

This repository intentionally omits the upstream `generate_schematic.py` / `generate_schematic_ai.py` OpenRouter helpers to avoid paid API key requirements. Instead:

- **Flowcharts, architectures, and workflows:** Author in Mermaid and render a high-DPI `#FFFFFF` PNG via `node .agents/skills/mermaid-render/scripts/render-mermaid.mjs` (or convert to vector PDF via the `draw` skill).
- **Vector technical schematics & callout graphics:** Author in LibreOffice Draw (`.odg`) or SVG and export directly to vector PDF (`soffice --headless --convert-to pdf`) for crisp `\includegraphics` scaling.
- **Raster artwork resolution check:** A request or prompt cue like "300 DPI" is never a physical print guarantee—always verify actual pixel dimensions divided by placed inches (e.g., `2048 px` wide at `12 in` = `171 PPI`) and prefer vector PDF when available.

## Review before assembly

Open the generated image and verify each node, arrow, label, symbol, and implication
against the intended scientific content. An automated vision review can miss errors.
Check spelling, contrast, visibility of labels, and space around the edges. If changes
are necessary, correct editable vector elements or regenerate and inspect again.

After inclusion, inspect a rendered poster at its intended size and viewing distance.
“25% zoom” on an arbitrary display is not a calibrated physical-size test. For a
25% printed proof, viewing from 1 foot approximates a full-size viewing distance
of 4 feet. Check an actual-size crop for image sharpness and QR scanning.

## Assembly

These are illustrative fragments inside the appropriate poster class:

```latex
% tikzposter: a precise caption remains editable
\block{Methods}{
  \begin{tikzfigure}[Conceptual overview; see the text for study details.]
    \includegraphics[width=0.85\linewidth]{figures/methods.png}
  \end{tikzfigure}
}

% baposter: the named box is positioned relative to an existing intro box
\headerbox{Methods}{name=methods,column=0,below=intro}{
  \centering
  \includegraphics[width=0.85\linewidth]{figures/methods.png}
}
```

Do not delete the scripts/data needed to regenerate quantitative figures. Preserve
image-generation prompt/model metadata with the project if AI artwork is included.

## Official sources

- [OpenRouter image generation](https://openrouter.ai/docs/guides/overview/multimodal/image-generation)
- [OpenRouter image inputs for vision review](https://openrouter.ai/docs/guides/overview/multimodal/image-understanding)
- [Current image-provider capabilities](https://openrouter.ai/api/v1/images/models/google/gemini-3.1-flash-image/endpoints)
- [General model catalogue](https://openrouter.ai/api/v1/models)
