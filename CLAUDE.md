# CLAUDE.md

Read [AGENTS.md](./AGENTS.md) for the complete repository structure, `.agents/` conventions, and ArtCraft safety rules.

## Quick Rules for Claude Code

- Promoted skills live at `.agents/skills/<skill-name>/SKILL.md`.
- Workspace rules live at `.agents/rules/*.md` and subagents at `.agents/agents/*.md`.
- Keep [.claude-plugin/plugin.json](./.claude-plugin/plugin.json) and [.claude-plugin/marketplace.json](./.claude-plugin/marketplace.json) in exact 1-to-1 parity with `.agents/skills/*` (`repository` in `plugin.json` must remain a string URL).
- Verify all changes with:

```bash
npm run validate
npm test
```
