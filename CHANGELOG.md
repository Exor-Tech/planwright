# Changelog

All notable changes are documented here. Format based on Keep a Changelog; versions follow Semantic Versioning.

## [0.4.0] - 2026-12-19
### Added
- Interview state saved to `.planwright/session.md`, with resume and a progress header.
- `references/token-tooling.md`: native settings first, then a neutral by-layer table of optional tools (rtk as one verified example); `token_tools` profile field.
- Concise test and lint command table in `references/stacks.md`.
- Size budget for generated files and a delivery self-check.
- Claude Code plugin manifest and marketplace file; release workflow that attaches a skill zip.
- `evals/`: seven manual scenarios and fake fixtures.
- Validator checks: orphan files, identical agent-rules block, `## Security` in examples, dangerous command patterns, SKILL.md size limit, version consistency.
- `.gitattributes`, `.editorconfig`, `.planwright/` and `.vscode/` in `.gitignore`.

### Changed
- Nine agent rules, defined once in the two PLAN templates (rule 9: smallest change that meets the phase); `SKILL.md` and `quick-mode.md` point to them.
- Architecture checklist, legal and regional items are shown as proposal tables confirmed by exception.
- Description gains a negative trigger.
- README rewritten.

## [0.3.1] - 2026-12-19
### Added
- Safety section in `SKILL.md`: untrusted content is data, no secret values, no commands run without approval, no overwrite without a diff.
- Security section in `AGENTS.template.md`, the Copilot template and all examples.
- `templates/commit-msg.template.sh`: removes agent co-author trailers and keeps human ones.

### Changed
- Profile defaults to `~/.planwright/` so it stays out of public repos.
- README step count and quick-mode wording corrected; Nuxt scaffold command updated.
- Phase-effort note moved from the git section to the delivery step; test-first wording aligned.
- `scripts/validate.mjs` leak scan now covers `.sh` files.

## [0.3.0] - 2026-12-13
### Added
- Scoped feature and module planning mode in `references/existing-project.md` for mature repositories.
- Fast-forward batch confirmation rule in `SKILL.md` so users can confirm remaining open decisions in a single proposal table without silent defaults.
- Antigravity, Cline and Roo Code coverage in agent instruction and profile references.
- Cross-file reference checking, multiline YAML frontmatter support, vendor tool-name checks, and macOS/Windows home-path leak detection in `scripts/validate.mjs`.

### Changed
- Listed explicit preset filenames in `SKILL.md` so agents resolve preset paths unambiguously.
- Updated example `PLAN.md` files to include all eight agent rules, git/architecture/regional decision rows, per-phase agent effort estimates, and threat model sections.
- Pinned GitHub Actions in `.github/workflows/validate.yml` to commit SHAs.

### Fixed
- Aligned global profile path to `~/.planwright/planwright.profile.md` across `SKILL.md` and `references/profile-interview.md` (keeping `~/.planwright/profile.md` fallback).
- Replaced vendor-specific `AskUserQuestion` references and hardcoded `CLAUDE.md` output in existing-project audit mode with agent-neutral wording.
- Aligned quick-mode rule numbering and description with the eight shared agent rules.

## [0.2.0] - 2026-12-11
### Added
- Existing-project modes: audit a repo into a plan, update a running plan.
- Architecture styles reference.
- Regional compliance and locale reference.
- Git identity, default branch and agent attribution rules; profile fields for them, known stack, own packages and regional checks.
- Threat model checklist item and client handover phase.
- Agent-effort estimates per phase.

## [0.1.0] - 2026-12-11
### Added
- Initial release: interview-driven project planning skill with full and quick modes.
- Profile interview that saves `planwright.profile.md`.
- Presets: web, mobile, desktop, backend-api, cli-library, game, extension, tv-kiosk.
- Stack notes for common language families.
- Output files for Claude Code, Codex and other AGENTS.md readers, Cursor, Gemini CLI and GitHub Copilot.
- Examples and a dependency-free validation script run in CI.
