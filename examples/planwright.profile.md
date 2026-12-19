# planwright profile

Defaults for planwright. These are proposals; every project decision is still confirmed in the interview. No secrets, client names or personal data here.

- chat_language: Turkish
- agent_file_language: English
- stack_families: [js-ts, go, python, dart-flutter]
- agents: [claude-code, codex, antigravity, cursor, copilot]
- dependency_policy: latest-with-ranges
- quality_tooling: propose per stack (Biome for TS, Ruff for Python, golangci-lint for Go)
- test_preferences: unit + integration against real DB; affected-only while iterating, concise reporters, bulk tests at phase end
- branching: pull-requests
- default_branch: main
- commit_identity: Alex Dev <10000001+alex-dev@users.noreply.github.com>
- agent_attribution: off
- known_stack: [TypeScript, Node LTS, Fastify, Next.js, PostgreSQL, SQLite, Go, Flutter]
- own_packages: []
- regional_checks: [kvkk, gdpr, e-invoicing]
- ci: GitHub Actions
- release: conventional commits + automated changelog
- design_default: Figma for user-facing web and mobile; none for CLI and APIs
- privacy_defaults: keep-data-local: ask; telemetry-off: yes; hide-client-names: yes
- token_tools: []
- quick_mode: offer-when-small
