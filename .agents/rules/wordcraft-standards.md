# WordCraft Document Standards

1. **Non-Destructive Review (Mandatory):**
   - Never silently overwrite or directly edit an existing user `.docx` file without Track Changes enabled (`review.trackChanges`) and explicit author attribution (`--author`, `review.setAuthor`, or `file.setAuthor`).
   - Stop and warn the user if Track Changes and author attribution cannot be confirmed before editing.

2. **Semantic Styles Over Manual Hacks:**
   - Use real WordCraft styles (`Title`, `Heading 1`, `Heading 2`, `Heading 3`, `Normal`, native lists, quote/code styles) rather than manually sizing bold paragraphs or stacking empty lines for page breaks.

3. **Closed-Loop Verification:**
   - Always run `inspect_document` after authoring or reviewing a `.docx` to confirm heading hierarchy, table integrity, tracked changes/comments, and layout hygiene before saving or exporting to PDF.

4. **Language Fidelity:**
   - Author and copyedit target documents in the exact language requested by the user.
