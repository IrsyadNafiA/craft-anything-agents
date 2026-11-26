# Mermaid Diagram Styling for White-Background Exports

1. **Always Quote Special Labels:** Wrap labels containing parentheses, brackets, colons, or slashes in double quotes: `A["WordCraft (.docx)"]` instead of `A[WordCraft (.docx)]`.
2. **Avoid HTML Tags:** Never use `<br/>`, `<b>`, or `<i>` inside node text — use plain short labels or `\n` where supported.
3. **White-Background Readability:** Keep `theme: default` or `neutral` with `#FFFFFF` background so boxes and connectors stay high-contrast when embedded on A4 paper (`.docx`) or light slide masters (`.pptx`).
4. **Keep Node Text Concise:** Prefer 2–5 words per node and 4–10 nodes per diagram; split oversized graphs into two focused flows so text remains readable after scaling onto a slide or page.
