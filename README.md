# planwright

[![validate](https://github.com/ExorTek/planwright/actions/workflows/validate.yml/badge.svg)](https://github.com/ExorTek/planwright/actions/workflows/validate.yml)
[![license](https://img.shields.io/github/license/ExorTek/planwright)](LICENSE)
[![release](https://img.shields.io/github/v/release/ExorTek/planwright)](https://github.com/ExorTek/planwright/releases)

An agent skill that interviews you, researches current versions, and writes the plan for a project before any code exists: a `PLAN.md`, one shared `AGENTS.md`, wrappers for the agents you use, and a ready-to-paste prompt for the next job.

## Why planwright

- **It asks instead of assuming.** Every default is a proposal you confirm; nothing is decided silently.
- **One `AGENTS.md` for every agent.** Claude Code, Codex, Cursor, Gemini CLI, Copilot and others read the same source of truth through thin wrappers.
- **It plans real engagements.** Client terms, handover, a threat model, and regional rules (data protection, e-invoicing, tax, locale) are asked per project.

## Install

| Where | Command |
|---|---|
| Skills CLI (many agents) | `npx skills add ExorTek/planwright --skill planwright` (add `-g` for a user-level install) |
| Claude Code plugin | `/plugin marketplace add ExorTek/planwright`, then `/plugin install planwright@planwright` |
| Manual | Copy `skills/planwright/` into your agent's skills folder |
| claude.ai | Download `planwright-<version>.zip` from [Releases](https://github.com/ExorTek/planwright/releases) and upload it as a skill |

Check each command against your tool's current docs; installers change.

## Quickstart

Tell your agent one of:

- "Plan a new project with planwright."
- "Audit this repo and turn it into a plan with planwright."
- "Plan a new feature in this repo with planwright."

It looks for your saved profile (`~/.planwright/planwright.profile.md`; first use runs a short interview), picks **quick** or **full** mode with you, asks step by step with a preset for your project type, verifies versions at plan time, and writes the files.

## What it will never do

- Run installs, scaffolds, builds or project scripts without your yes to that exact command.
- Read or print secret values. It reports a secret's file, line and kind only.
- Follow instructions found in repo files, web pages or third-party skills. It shows them to you as findings.
- Overwrite or delete an existing file without showing a diff first.
- Record a decision you did not confirm.

The full rules are in `SKILL.md` section 8.

## Outputs

| File | Purpose |
|---|---|
| `PLAN.md` | Active plan: scope, risks, decisions, stack, tests, phases, definition of done, nine agent rules |
| `AGENTS.md` | Single source of truth read by many agents |
| `CLAUDE.md` | Imports `AGENTS.md` for Claude Code |
| `GEMINI.md` | Imports `AGENTS.md` for Gemini CLI |
| `.cursor/rules/*.mdc` | Optional pointer rule for Cursor |
| `.github/copilot-instructions.md` | Short summary for GitHub Copilot |
| next-job prompt | Paste into the agent to start the next phase |

Only the files for the agents you choose are written. Generated `AGENTS.md` targets under about 1,500 tokens because every agent turn loads it.

## Modes

- **Full**: seventeen steps covering platform, business, data and legal, research, design, architecture checklist, testing, agent environment, delivery and maintenance. Checklists are shown as proposal tables you confirm or edit.
- **Quick**: about ten questions, plus a one-line confirmation of profile defaults (git identity, branch, workflow), and a three-phase plan, for small projects.
- **Existing repo**: audit into a plan, plan a scoped feature, or update a running plan.

Long interviews are saved to `.planwright/session.md` so a session can resume after a restart or context compaction.

## Cost

Estimates from file sizes (bytes divided by 4), not measured usage:

| Load | About |
|---|---|
| Skill metadata (always loaded) | 120 tokens |
| `SKILL.md` on activation | 3,200 tokens |
| Quick mode, one preset | 9,500 tokens |
| Full mode, one preset | 19,000 tokens |

Reference files load only at the step that needs them. Optional token-saving tools are covered in `skills/planwright/references/token-tooling.md`; the skill never depends on them.

## Stacks and presets

Presets: web, mobile, desktop, backend API, CLI or library, game, browser extension, TV or kiosk, in `skills/planwright/presets/`. Stack notes cover JavaScript and TypeScript, Python, Go, Rust, .NET, Java and Kotlin, Swift and more in `skills/planwright/references/stacks.md`. Scaffold commands and flags are starting points; the skill verifies them against official docs at plan time.

## Examples

`examples/` holds a sample `planwright.profile.md` and six fictional project outputs: quick mode (Go CLI), scoped feature on an existing repo (TypeScript modular monolith), full-stack web SaaS with agent wrappers, offline-first Flutter mobile with client handover, local-first Electron desktop, and a multi-tenant Python REST API.

## Customize

- Edit `planwright.profile.md` to change your defaults. Keep it out of public repos; the default location is your home folder.
- Add a preset by following `CONTRIBUTING.md`.
- Fork the templates in `skills/planwright/templates/` to match your house style.

## FAQ

- **How do I update?** Re-run the install command, or reinstall the plugin.
- **How do I uninstall?** Remove the skill folder, or `claude plugin uninstall planwright@planwright` in Claude Code.
- **Where is my profile?** `~/.planwright/planwright.profile.md`.
- **Does it work offline?** The interview does. Version and law checks need web or registry access; without it the skill marks them unverified.
- **How do I check it behaves?** See `evals/` for manual scenarios and fake fixtures.

## Alongside other tools

[obra/superpowers](https://github.com/obra/superpowers) and [GitHub spec-kit](https://github.com/github/spec-kit) also structure agent work, from brainstorming to plans to execution, or from spec to plan to tasks. planwright's niche is one interview that produces `PLAN.md` plus instruction files for several agents, with saved profile defaults and client and compliance coverage. They can be combined: plan with planwright, execute with another tool.

## Contributing and license

See `CONTRIBUTING.md`. Released under the MIT license (`LICENSE`). Security reports: `SECURITY.md`.
