# Agent instruction files

Principle: **one source of truth.** `AGENTS.md` holds the shared instructions. Wrappers for specific agents stay minimal and point at it, so nothing drifts. Generate wrappers only for the agents the user selected (default from the profile). If the user does not know, generate `AGENTS.md` only and ask.

Formats below were checked against vendor docs and community references in December 2026. Re-verify the details marked "verify" against the current docs when you generate files; tools change fast.

## Mapping

| Agent | File(s) | How it works | Notes |
|---|---|---|---|
| Codex, Cursor, Antigravity, Copilot (agent), Gemini CLI (configured), Cline, Roo Code, Aider, Zed, Windsurf, many others | `AGENTS.md` | Open, tool-neutral "README for agents"; nearest file in the tree wins | Canonical file |
| Claude Code | `CLAUDE.md` containing `@AGENTS.md` | Claude Code reads `AGENTS.md` directly only when there is no `CLAUDE.md`; when both exist it reads `CLAUDE.md` only unless `CLAUDE.md` imports `AGENTS.md`. Imports use `@path` and expand up to four hops | Keep `CLAUDE.md` short (docs recommend under 200 lines); put Claude-only notes below the import |
| Gemini CLI | `GEMINI.md` containing `@./AGENTS.md` | `GEMINI.md` supports `@file.md` imports; alternatively set `context.fileName` in `settings.json` to include `AGENTS.md` | Antigravity also reads `GEMINI.md` and `AGENTS.md` natively; generate `GEMINI.md` only when Gemini CLI is used or an explicit import is wanted |
| GitHub Copilot | `.github/copilot-instructions.md` | Reads repo-wide `.github/copilot-instructions.md`, path-specific `.github/instructions/*.instructions.md` (frontmatter `applyTo` glob), and `AGENTS.md` files | No import mechanism known: keep the file short (about 30 lines): top rules plus "follow AGENTS.md" |
| Cursor | `.cursor/rules/*.mdc` (optional) | Cursor reads `AGENTS.md` natively; `.cursor/rules/*.mdc` is the current rules format, `.cursorrules` is legacy | Generate a rule only if the user wants scoped rules (globs) or an always-on pointer. Verify frontmatter fields (`description`, `globs`, `alwaysApply`) against current Cursor docs |

## What goes in `AGENTS.md` (use `templates/AGENTS.template.md`)
Language rules, do-not list, stack, commands, testing rules, folder map, where PLAN.md and docs live, installed skills, agent-environment notes, Definition of Done summary. Keep it focused and short; move rarely needed detail to `docs/` and link it.

Budget: `AGENTS.md` is loaded on every agent turn. Target under 150 lines and about 1,500 tokens (bytes divided by 4). Wrappers stay under 30 lines. In `PLAN.md` only the current phase is detailed; finished phases move to `docs/plans/done/`. After writing, report the estimated token size of each generated file in the final summary.

## Wrapper rules
- A wrapper never repeats content that `AGENTS.md` already holds, except Copilot's short summary.
- Claude-only items (plan mode habits, skills, hooks, subagents) go below the import in `CLAUDE.md`.
- List the generated files in PLAN.md under "Agent environment" so the user knows what exists.
- Monorepos: nested `AGENTS.md` per package for package-specific commands; the nearest file wins.
- Never put secrets, tokens or personal data in any instruction file.

## Generation checklist
1. Selected agents confirmed with the user.
2. `AGENTS.md` written from the template, filled with the project's real commands. Run them only with the user's approval of each command; otherwise mark them `# unverified`.
3. Wrappers written from `templates/` for the selected agents: `templates/CLAUDE.template.md`, `templates/GEMINI.template.md`, `templates/copilot-instructions.template.md`, `templates/cursor-rule.template.mdc`.
4. Each wrapper checked: points at `AGENTS.md`, no duplicated blocks, under its size limit.
5. Verification note for the user: how to confirm each agent loaded the file (for example `/memory` in Claude Code or the footer context-file count in Gemini CLI).

## Commit attribution
When the user turns agent attribution off:
- Claude Code: `"attribution": { "commit": "", "pr": "" }` in `.claude/settings.json` (the older `includeCoAuthoredBy` key is deprecated).
- Other agents: check each agent's current docs for an attribution or co-author setting at plan time; do not guess key names.
- In every case offer the `commit-msg` hook from `templates/commit-msg.template.sh` as a safety net, and state the rule in the AGENTS.md Git section. Install it only after the user agrees. Prefer a committed hooks folder (`.githooks/commit-msg` plus `git config core.hooksPath .githooks`) or the repo's existing hook manager (Husky, lefthook, pre-commit). Never overwrite an existing `commit-msg` hook; chain it. Human `Co-authored-by` trailers are kept.
