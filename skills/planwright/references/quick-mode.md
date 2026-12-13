# Quick mode

For small, low-risk projects. Goal: a usable PLAN.md and agent files in one short interview.

## When to suggest it
Suggest quick mode when most of these hold: solo work, one platform, familiar stack, a few weeks or less, own project (no client), no sensitive or regulated data, no payments or auth beyond basics. Suggest full mode if there is a client, sensitive data, several platforms, a team, or a long roadmap. The user confirms either way, and can upgrade to full at any time (keep the answers you already have).

## Questions (one round of 4, then one or two follow-ups; about 8 to 10 in total)
1. What is it and who is it for? (one or two sentences)
2. Platform(s) and target (see `presets/` for the closest type).
3. Language/stack and package manager (from the profile if present; show it).
4. Data: any sensitive or personal data? Where must it live?
5. MVP: the three things v1 must do, and what it must not do.
6. Test depth: unit only, plus integration, plus E2E? (propose from the project type)
7. Where does it run or ship (host, store, installer, npm)?
8. Which agents will work on it (generate the matching files).
9. Anything that must never be automated (signatures, payments, approvals)?
10. TypeScript or JavaScript (if the JS family).

Still ask: design approach if there is a UI; any hard deadline; git identity, attribution, default branch name and workflow (from the profile if present; show it).

## Research
Verify versions of the chosen stack from the registry (light depth). Skip deeper research unless the user asks.

## Output
- `templates/PLAN.quick.template.md` filled in: goal and scope, decisions, stack and verified versions, up to three phases with "done when", short test strategy, do-not list, open questions.
- `AGENTS.md` and the selected wrappers.
- No architecture checklist, no ADRs unless a decision is big, no docs split. Add a one-line security baseline and a hosting line.
- End by offering to switch to the full interview if risks or scope grew.

## Rules that still apply
The eight agent rules (plan mode, no phase with open questions, "done when", stop and report, retro and next-job prompt, no silent changes, token-saving tests, commit identity and attribution from AGENTS.md) go into every quick PLAN.md.
