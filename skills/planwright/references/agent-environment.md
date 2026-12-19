# Agent environment

Decide these with the user and write the result into PLAN.md (section "Agent environment") and `AGENTS.md`. Configuration formats differ per agent and change often: verify them against the vendor's current docs at plan time instead of writing them from memory.

## 1. Which agents
Ask which agents work on the repo (profile default). Generate the matching instruction files per `references/agent-files.md`.

## 2. Permissions, hooks, tools
- **Permissions:** an allowlist of safe commands (test, lint, build, format, read-only git) and denies for dangerous or secret-touching actions (deleting outside the repo, reading `.env` and key files, force push). Personal overrides stay in local, uncommitted settings.
- **Hooks:** for example format on edit or block commits that contain secrets. Add a hook only if it saves effort; every hook adds friction.
- **Tool servers (MCP or equivalent):** name each one the project needs (design tool, browser automation, GitHub, a DB inspector), why, and any sensitive-data risk. Prefer none over many.
- **Subagents or roles:** only if a recurring role exists (a test writer, a reviewer). Define role and scope in one line.
- Settings that contain secrets are never committed.

## 3. Parallel agents and worktrees
- Identify independent workstreams (different packages or apps, docs versus code, tests versus features).
- One agent per git worktree and branch; define file or package ownership so edits do not collide.
- Serialize anything shared: DB migrations, shared packages, lockfile and dependency changes, config files.
- State the merge order and who resolves conflicts.
- Do not parallelize tightly coupled work or the first (foundation) phase.

## 4. Model, effort and token budget
- Choose model and effort per phase: stronger or higher effort for architecture, security and tricky logic; lighter for mechanical work (scaffolding, renames, docs).
- Use plan mode at the start of each phase; clear or compact context between phases; keep instruction files short because they load on every turn.
- Set a rough usage budget per phase, check it with the agent's usage tooling, and record actual usage at the retro.
- Token tooling (optional, user installs): `references/token-tooling.md`.

## 5. Phase retro
At the end of every phase, before the next-job prompt:
- What worked, what was slow or costly, what the agent got wrong.
- Turn repeated mistakes into one-line rules in the instruction file; remove rules that no longer matter so the file stays short.
- Update PLAN.md, ADRs, the risk register and the next phase's open questions.
- Record usage versus budget.
