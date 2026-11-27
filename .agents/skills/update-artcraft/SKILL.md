---
name: update-artcraft
description: >-
  Use this skill when the user invokes /update-artcraft to check for or apply
  updates to local wordcraft-cli / deckcraft-cli binaries from GitHub Releases
  and update the craft-anything-agents skills repository.
disable-model-invocation: true
---

# Update ArtCraft

Check installed **WordCraft** / **DeckCraft** CLI versions against `storytold/wordcraft` and `storytold/deckcraft` GitHub Releases, optionally apply verified updates with `.old` backups, and check `craft-anything-agents` skill updates.

> **Scope Guard:** `/update-artcraft` is for updating ArtCraft CLI binaries and skills, **not** editing user `.docx`/`.pptx` files. If the user invokes `/update-artcraft` while asking to modify a document or presentation, briefly clarify and route to `wordcraft-author` / `wordcraft-review` / `deckcraft-author` (or `/ask-craft`) instead of running binary updates.

## Steps

### 1. Check Versions Safely (`--check-only`)

Run [scripts/update-artcraft.mjs](./scripts/update-artcraft.mjs) in read-only check mode first:

```bash
node .agents/skills/update-artcraft/scripts/update-artcraft.mjs --check-only --check-skills
```

- Automatically discovers `wordcraft-cli` and `deckcraft-cli` paths from `~/.gemini/config/mcp_config.json` (or `--config`, `--wordcraft-bin`, `--deckcraft-bin`, or `PATH`).
- Reports local `--version` vs latest GitHub Release tag, matching platform archive, and `craft-anything-agents` git/skill update status.

### 2. Apply CLI Updates (With User Confirmation)

If newer releases exist and the user approves updating:

```bash
node .agents/skills/update-artcraft/scripts/update-artcraft.mjs --apply
```

- Downloads the release asset into a temp directory, verifies SHA-256 against `SHA256SUMS.txt` when provided, backs up the existing executable to `<bin>.old`, replaces the binary, and re-runs `--version`.
- Use `--app wordcraft` or `--app deckcraft` to update only one binary.

### 3. Update `craft-anything-agents` Skills

Depending on how the user installed this repo:
- **Cloned repo / Antigravity workspace:** `git pull --ff-only` followed by `./install.ps1 -Target <workspace>` (Windows) or `./install.sh --target <workspace>` (macOS/Linux).
- **Cross-agent CLI:** `npx skills add IrsyadNafiA/craft-anything-agents --all`
- **Claude Code plugin:** `claude plugin update craft-anything-skills@craft-anything-agents`

### 4. Verify & Report

Confirm updated `--version` output for each CLI and remind the user to reload their AI harness if MCP binaries changed.
