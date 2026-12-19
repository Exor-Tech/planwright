# planwright

An agent skill that interviews you, researches, and writes the plan for a new project before any code exists. It produces a `PLAN.md`, a shared `AGENTS.md`, wrappers for the agents you use, and a ready-to-paste prompt for the next job.

It asks instead of assuming: platform, scope, risks, stack, tests, design, architecture, agent setup, delivery. Every default is a proposal you confirm.

## Install

```
npx skills add ExorTek/planwright --skill planwright
```

Add `-g` for a user-level install, or omit it to install into the current project. You can also copy `skills/planwright/` into your agent's skills folder by hand.

## Use

Tell your agent something like: "plan a new project with planwright". It will:

1. Look for `planwright.profile.md` (your saved defaults). On first use it runs a short profile interview and saves the file.
2. If the repo already has code, offer to **audit it into a plan**, **plan a scoped feature**, or **update a running plan** instead.
3. Otherwise propose **quick mode** for small projects or **full mode** for larger ones; you decide.
4. Ask step by step, with a preset for your project type (web, mobile, desktop, backend API, CLI or library, game, browser extension, TV or kiosk).
5. Research current versions and options at plan time.
6. Write the files into your repo, or hand them over as a zip when it has no file access.

## Outputs

| File | Purpose |
|---|---|
| `PLAN.md` | Active plan: scope, risks, decisions, stack, tests, phases, definition of done |
| `AGENTS.md` | Single source of truth read by many agents |
| `CLAUDE.md` | Imports `AGENTS.md` for Claude Code |
| `GEMINI.md` | Imports `AGENTS.md` for Gemini CLI |
| `.cursor/rules/*.mdc` | Optional pointer rule for Cursor |
| `.github/copilot-instructions.md` | Short summary for GitHub Copilot |
| next-job prompt | Paste into the agent to start the next phase |

Only the files for the agents you choose are written.

## Modes

- **Full**: seventeen steps covering platform, business, data and legal, research, design, architecture checklist, testing, agent environment, delivery and maintenance.
- **Quick**: about ten questions, plus a one-line confirmation of profile defaults (git identity, branch, workflow), and a three-phase plan, for small projects.

## Also covered

- Architecture styles (monolith, modular monolith, microservices, event-driven, serverless, local-first) with a framework-free domain core.
- Regional compliance and locale checks (data-protection laws, e-invoicing, tax, locale pitfalls), asked per project.
- Git identity and agent attribution rules written into every plan.
- A short threat model for client and sensitive projects, and a client handover phase.

## Stacks and presets

Stack notes cover JavaScript and TypeScript (Node, Bun, Deno), Python, Go, Rust, .NET, Java and Kotlin, Swift and more in `skills/planwright/references/stacks.md`. Presets live in `skills/planwright/presets/`. Scaffold commands are typical starting points; the skill verifies them against official docs at plan time.

## Customize

- Edit `planwright.profile.md` to change your defaults (language, agents, stack families, tooling).
- Add a preset by following `CONTRIBUTING.md`.
- Fork the templates in `skills/planwright/templates/` to match your house style.

## Examples

See `examples/` for a sample `planwright.profile.md` and six fictional project outputs covering quick mode (Go CLI), scoped feature planning on an existing repo (TypeScript modular monolith), full-stack web SaaS with Figma design tokens and agent wrappers, offline-first Flutter mobile with client handover, local-first Electron desktop, and a multi-tenant Python REST API.

## Contributing and license

See `CONTRIBUTING.md`. Released under the MIT license (`LICENSE`).
