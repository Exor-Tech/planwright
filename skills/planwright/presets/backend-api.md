# Preset: backend / API

## Questions
1. Consumers: web, mobile, third parties, internal services? Public or internal API?
2. Style: REST with OpenAPI, GraphQL, gRPC, tRPC, webhooks, event-driven?
3. Expected load, latency targets, data volume; multi-tenant?
4. Sync versus async work: queues, scheduled jobs, long-running tasks?
5. Framework and language: ask (see `references/stacks.md`). Modular monolith by default; services only with a reason.
6. Auth and authorization model; rate limiting; API keys for third parties?
7. Database choice (propose from the data shape, user approves), migrations, backups.
8. Deploy target, environments, observability, secrets handling.

## Suggested decisions
- Test depth: integration tests per route group against a real database, unit tests for core logic, auth and permission cases, error-format cases, contract tests if there are consumers; load test only with a performance budget.
- Checklist focus: API contract and versioning, error format (problem details), pagination and idempotency, auth, rate limits, cache, queues, observability, security baseline, migrations and backup, deploy and rollback.
- Say plainly when no gateway is needed; a reverse proxy for TLS is often enough.

## Scaffold (verify against official docs and pin current versions at plan time)
- Node: Fastify (`npm init fastify`), NestJS (`npx @nestjs/cli new`), Hono (`npm create hono@latest`)
- Python: `uv init` then add FastAPI; Django REST framework
- Go: `go mod init` with the standard library or a router of choice
- Rust: `cargo new` then add Axum
- .NET: `dotnet new webapi`
- Java/Kotlin: Spring Initializr, Ktor project generator

## Example plan excerpt
- Phase 0 Foundation: skeleton, config, health check, CI, database and migrations, error format. Done when: CI green and `/health` passes an integration test.
- Phase 1 Core resources with auth. Done when: integration tests for each route group and permission matrix pass.
- Phase 2 Async jobs, rate limits, observability. Done when: job retry and rate-limit cases pass.
- Phase 3 Hardening and deploy: security review, load check against the budget, runbook, rollback rehearsal.
