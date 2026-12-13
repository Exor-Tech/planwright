# Examples

Fictional outputs showing what planwright produces across modes, presets and language families. Names, numbers and decisions are invented. Version fields are left as placeholders because planwright fills them with verified values on the day it runs.

| Path | Project | Mode & preset | Highlights |
|---|---|---|---|
| `planwright.profile.md` | Sample user profile | Profile | Saved defaults (languages, agents, stack preferences, GitHub noreply identity, regional checks) |
| `quick-cli/` | `envdrift`, a zero-dependency `.env` drift checker | **Quick mode** · CLI / library | Go stdlib, 3-phase quick `PLAN.md`, table-driven parser tests, secret redaction rules |
| `scoped-feature/` | `HarbourDesk`, adding an outbound webhooks module | **Scoped feature mode** · Existing repo | TypeScript modular monolith, inherited repo conventions, transactional outbox, SSRF threat model, `Rules learned` |
| `web-saas/` | `ShiftCraft`, a shift and overtime planner | **Full mode** · Web | TypeScript + Next.js + Postgres, Figma design step & tokens, KVKK/GDPR & Turkish `i/İ` locale rules, plus `CLAUDE.md`, `GEMINI.md` and `.github/copilot-instructions.md` wrappers |
| `offline-mobile/` | `TrailCheck`, an offline field inspection app | **Full mode** · Mobile | Dart / Flutter, SQLCipher encrypted storage, outbox sync & conflict cases, Maestro E2E, client handover phase |
| `local-first-desktop/` | `ShelfLedger`, an offline shop inventory tracker | **Full mode** · Desktop | JavaScript + Electron + encrypted SQLite, golden stock/rounding reference cases, hardware scanner risk |
| `rest-api/` | `TaskLane API`, a multi-tenant task API | **Full mode** · Backend / API | Python + FastAPI + PostgreSQL, real-DB integration tests, cross-tenant isolation & STRIDE threat model |

Every project folder contains `PLAN.md` and `AGENTS.md`; `web-saas/` also includes the thin wrapper files generated when multiple coding agents work on the same repository.
