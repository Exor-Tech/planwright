# Testing standard

Goal: real confidence at low token cost. Test code is expensive for an agent to write and re-read, so spend it where the risk is. Tool names per language are in `references/stacks.md`.

## Levels (offer each, record what is chosen)
- **Unit:** pure logic, calculations, helpers.
- **Integration (API + DB):** call the real service layer or HTTP handler in-process against a real database (in-memory or temporary SQLite, or containers via Testcontainers for Postgres, MySQL, Mongo, Redis). A real database is usually less code than heavy mocking and finds more bugs.
- **E2E / UI:** Playwright for web and Electron; Maestro (YAML flows) for mobile and web; platform tools for native apps (XCUITest, Espresso, Compose tests); component tests with the framework's runner.
- **Contract:** schema or OpenAPI checks between services and clients.
- **Coverage threshold and golden/reference cases:** thresholds on core logic only (for example 90 to 95 percent); critical calculations (money, payroll, crypto, parsing, scoring) get fixed reference cases with expected values written in the plan.
- **Non-functional (only with a budget):** load tests (k6, Locust, Gatling), accessibility checks, security scans, fuzzing for parsers and crypto.

## Depth by project type (propose, the user approves)
- Library or package: unit-heavy, high coverage, test vectors for crypto and parsers, property-based tests where useful.
- Backend API: integration tests per route group with a real DB, unit tests for core, auth and permission cases, error cases. Load test only with a performance budget.
- Web app: component tests for logic-heavy components, E2E for 3 to 5 critical journeys, no pixel tests unless asked.
- Mobile app: unit tests for logic, Maestro or native UI tests for critical journeys.
- Desktop app: unit core, integration for storage and IPC, E2E smoke through the desktop test driver.
- Game: unit tests for pure logic (state, math, ECS), a smoke test that the game boots, a manual playtest checklist per phase. No pixel tests.
- Finance, payroll, legal-impact logic: golden reference values are mandatory.
- CLI or scaffolding tool: table-driven tests on outputs, temp-dir fixtures, avoid large snapshots.
- Browser extension: unit tests plus an automated browser run with the extension loaded.
- TV, kiosk, embedded: logic unit tests, emulator or device smoke, a soak-test checklist.

## Token-saving tactics (standard; the user may drop any)
1. **Risk-based testing:** core logic, money, auth and data integrity get full tests; UI polish and glue code get smoke only.
2. **Data-driven tests:** tables and fixtures with many cases and little code; golden/reference tables.
3. **Tests written in bulk at the end of each phase.** Test-first only for core calculations.
4. **Agent reads test output as a summary:** concise or fail-only reporter, and never re-runs the whole suite repeatedly. An optional output compressor is covered in `references/token-tooling.md`.
5. **Run only what changed** while iterating (the runner's "changed" or "related" mode, or a single file path). The full suite runs in CI and at phase end.
6. **Fail fast** during agent iterations.
7. **Shared helpers:** one factory, fixture or builder module per package; do not duplicate setup.
8. **Small test files next to small modules.** Keep source files small and domain-split: an agent reads less per change and writes less per test.
9. **No giant snapshots or inline mock blobs.** Assert on the few fields that matter.
10. **Real in-memory dependencies over mocks** where cheap.
11. **Measure it.** Compare before and after with the agent's usage tooling. Output-compression tools reduce delivered tokens, but billed cost depends heavily on cache traffic, so confirm savings in real usage rather than assuming.

## Frequency and where tests run (always ask)
Offer: affected tests on pre-commit, full unit on pre-push, full suite plus E2E in CI on every pull request and on main, a manual test checklist at the end of each phase, scheduled audits (dependency audit, vulnerability scans). Record the choice and the reason.

## Test budget per phase (always ask)
If yes: each phase lists what is tested, what is intentionally not tested, and which reference cases must pass, next to its "done when" criterion.

## What goes in PLAN.md
Section "Test strategy": levels, tools, thresholds, reference cases, where and when tests run, and the token rules for the agent.
