# Architecture checklist

Propose, then confirm by exception. For each group (A to F), show one table with every item that applies to this project type: proposed decision (needed / not needed / later) and a one-line reason, using the preset's "Checklist focus" and earlier answers. Ask the user to confirm the table or name the rows to change. Never mark a row decided until the user confirms the table. Items that clearly do not apply go in a single "skipped" row with reasons. Record every item in PLAN.md (section "Architecture checklist": item, decision, reason, ADR link if big); "not needed" is recorded with its reason.

Start with the simplest thing that works (modular monolith before services). Add a component only when a requirement needs it.

## A. Topology and API
1. **Topology:** monolith, modular monolith, services; single PC local app vs server.
2. **API gateway / reverse proxy:** needed only for multiple services, a public API needing central auth/rate-limit/transform, or TLS termination (Caddy, Nginx, Traefik, Cloudflare). Say plainly when a plain reverse proxy is enough or nothing is needed.
3. **API contract:** REST + OpenAPI, GraphQL, tRPC; versioning, error format (RFC 9457 problem details), pagination, idempotency keys, validation schemas.
4. **Auth and authorization:** sessions vs tokens, refresh/rotation, MFA, passkeys, roles/permissions model. Ask whether to use an existing auth library or a managed service.
5. **Rate limiting and abuse protection:** per IP/user/key, captcha or proof-of-work.

## B. Data and processing
6. **Database confirmation, migrations, seed data.**
7. **Backup, restore tests, retention, disaster recovery.**
8. **Import/export** (CSV/Excel/PDF), audit log, soft delete, multi-tenancy or multi-company.
9. **Cache:** HTTP, in-process, Redis; invalidation rules.
10. **Queues, background jobs, scheduling:** BullMQ/RabbitMQ/Kafka/cron; retries, outbox pattern.
11. **Realtime:** WebSocket or SSE.
12. **File storage:** local, S3/R2; size limits, scanning, signed URLs.
13. **Search** (if needed).

## C. Reliability and operations
14. **Error handling and logging:** structured logs (for example pino, structlog, slog, tracing), correlation IDs, no personal data in logs.
15. **Observability:** health checks, metrics, tracing (OpenTelemetry), alerting.
16. **Resilience for external services:** timeouts, retries with backoff, circuit breaker, webhook verification.
17. **Deploy, hosting, environments:** dev/stage/prod, containers, CI/CD, IaC (Terraform), rollback, domains/DNS, secrets per environment, rough running cost.
18. **Performance budget:** latency/throughput/size targets, load testing if needed.
19. **Config and feature flags.**

## D. Security and compliance
20. **Security baseline:** threat model, secrets management, OWASP ASVS level, input validation, CORS/CSP/headers, encryption in transit and at rest, supply-chain hygiene (lockfile, provenance, dependency audit).
21. **Privacy and compliance:** GDPR, KVKK, CCPA or the local privacy law when personal data exists (ID numbers, payroll, health data), data minimization, retention, consent, where data may or may not leave the machine.
22. **Telemetry and analytics:** off by default; if wanted, privacy-friendly and opt-in.

## E. Product surface
23. **Accessibility:** WCAG 2.2 AA target for web UIs.
24. **i18n/l10n:** languages, date/number/currency formats, locale-aware sorting.
25. **Notifications:** email, SMS, push; provider, templates, opt-out.
26. **Payments and billing** (if any): provider, taxes/invoicing, webhooks.
27. **Web specifics:** SEO, Core Web Vitals, OG/meta, sitemap.
28. **Mobile/desktop specifics:** offline-first, sync/conflicts, auto-update, code signing, installers, app store rules, licensing/activation for sold software.
29. **Third-party integrations:** list each, its limits, cost, fallback, and whether an official API exists.

## F. Project hygiene
30. **Open source or private:** license, README, SECURITY.md, contributing, public/private naming rules.
31. **Maintenance:** owner, runbook, upgrade policy for dependencies, support expectations.
32. **Cost and effort:** rough cost and phase effort estimate so the user can decide on scope.
33. **Threat model (client work, money, personal data, or anything exposed to the internet):** a short STRIDE-style table in PLAN.md: asset, threat (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege), entry point, mitigation, test that proves it. Ten rows at most; skip with a reason for local-only tools.
