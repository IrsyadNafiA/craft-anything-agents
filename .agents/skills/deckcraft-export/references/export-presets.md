# DeckCraft Export Presets & Verification

Guidance for selecting the right DeckCraft output format and verifying deliverables.

## 1. Format Selection Guide

| Deliverable Need | Format | Notes |
| :--- | :--- | :--- |
| Co-editing / handoff to PowerPoint or DeckCraft | `.pptx` | Preserves master layouts, shapes, speaker notes, and transitions. |
| Email / executive read-ahead | PDF (slides) | Fixed layout; run `deckcraft-visual-qa` first. |
| Presenter script / async reading packet | PDF (notes / handouts) | Requires speaker notes on slides; verify notes aren't placeholder text. |
| Social preview / embedding in docs | PNG / JPEG | One image per slide; verify count matches total slides. |
| Quick motion showcase | Animated GIF | Best for short decks with intentional transitions/animations. |
| Structural review in plain text | Outline | Useful for fast editorial sign-off before styling. |

## 2. Runtime Discovery Reminder

Always check your installed `deckcraft-cli` version before scripting exports:

```bash
deckcraft-cli commands
deckcraft-cli --help
```

Check `deckcraft-cli describe <command>` for the exact export argument keys in your local build.
