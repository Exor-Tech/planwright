# Copilot instructions

Follow `AGENTS.md` in the repo root and the active `PLAN.md`. Key rules:

- Language: English for code, comments, commits and docs; `tr-TR` and `en-GB` message catalogs for UI strings.
- Keep `packages/domain/` pure TypeScript with zero Next.js or ORM imports; store money in integer minor units and use locale-aware string comparisons (`tr-TR` `i/İ`).
- Run `pnpm --filter @shiftcraft/domain test -- --run` while iterating; full suite and axe-core accessibility checks run at phase end and in CI.
- Never commit secrets, real personal data or `Co-authored-by` agent attribution trailers.
