# Business, scope, risks, data and legal

Ask each item below in rounds (structured question tool if available, max 4 per call). Record answers in PLAN.md. If an item clearly does not apply (for example migration on a greenfield project), say you are skipping it and why.

## A. Business and delivery
1. **Whose work is it:** client project, own product, open source, internal tool for an own business.
2. **If client work:** who approves (name/role, not necessarily the client's real name in docs), how scope changes are handled (change request), acceptance criteria per phase, payment milestones tied to phases, who owns the code and repo, handover package (repo transfer, docs, accounts created under the client's ownership, credentials via a secure channel), warranty and support period.
3. **Budget, deadline, schedule:** target date, weekly hours available, phase estimates as ranges with a buffer, running costs (hosting, domains, third-party APIs, store fees, certificates).
4. **Success criteria and MVP boundary:** measurable "done" for v1, an explicit "not in v1" list, and a "later" backlog. Prefer the smallest version that proves value.
5. **Risk register and spikes:** list risks with likelihood, impact, mitigation. For risky unknowns (third-party approval, undocumented API, hardware, performance) plan a timeboxed spike or proof of concept before the phase that depends on it, with a pass/fail criterion. List external dependencies and approvals (store entitlements, API access, certificates) with their lead times.

## B. Data and migration
6. **Existing data and migration:** sources (Excel, old system, paper), formats, volume, cleaning rules, import tool, dry-run, reconciliation against known totals, rollback, and whether a parallel-run period is needed.
7. **Test and seed data:** no real personal data in dev or in the repo (names, ID numbers, salaries); use synthetic or anonymized generators; production data never copied to dev; data folders in `.gitignore`; fixtures use placeholders.

## C. Legal and brand
Propose, then confirm by exception: show items 8 and 9 as one table with a proposed decision and reason each, and ask the user to confirm it or name the rows to change.

8. **License compliance:** license of the project itself; dependency license scan with an allowed list (for example MIT, Apache-2.0, BSD) and a caution list (GPL, AGPL, unknown); licenses and attribution for assets (fonts, audio, sprites, 3D models, icons), especially for games and sold software; keep an attribution file if required.
9. **Brand and naming:** project/product name availability (GitHub, npm scope/package, domain, quick trademark search), domain and DNS, logo and favicons, social handles if relevant. Keep client and private project names out of public output.
