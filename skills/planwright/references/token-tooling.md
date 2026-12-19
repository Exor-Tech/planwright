# Token tooling (optional)

Goal: lower context cost without losing correctness. Native settings first; tools only if the user wants them. Never install anything for the user. Verify each tool's install method, agent support, license and data handling at plan time from its own repository; do not quote vendor savings figures.

## 1. Native (always propose)
- Concise test and lint commands from `references/stacks.md` in AGENTS.md.
- AGENTS.md within budget (`references/agent-files.md`); only the active phase detailed in PLAN.md.
- Plan mode at phase start; clear or compact context between phases.
- Deny reading generated, vendored and data folders in the agent's permission settings.

## 2. Optional tools by layer
Pick at most one per layer. This table is neutral: no row is a default. Examples are illustrations, not endorsements.

| Layer | What it does | Example | Check before proposing |
|---|---|---|---|
| Shell output | Rewrites or filters command output before the agent reads it | rtk | Which agents it supports and how (hook or rules file); which tools bypass it (built-in file read and search); license; telemetry; lossy output |
| Large tool or MCP output | Keeps raw output outside the context and returns a summary | a tool-output sandbox or MCP server | What it stores locally; what it can access |
| Code navigation | Symbol-level lookup instead of whole-file reads | an LSP-based MCP server | Per-language setup; gain on small repos is low |
| Library docs | Current docs on demand | a docs MCP server | Third-party service; docs only, never a replacement for registry version checks |
| Measurement | Shows real usage | the agent's usage view, or a log-reading CLI | Agent support |

## 3. Rules
- Record the choice in PLAN.md "Agent environment" and one line in AGENTS.md, including how to bypass the tool when debugging a failure.
- Hooks rewrite commands and proxies see all traffic, including keys. State what each tool can access, its license and its telemetry default, then leave the install to the user.
- Do not stack tools on the same layer.
- Measure before and after at the retro. Output compression reduces delivered tokens; billed cost also depends on cache reads, so keep a tool only if measured usage drops.

## 4. Example row: rtk (verified 2026-12-19 from its repository; re-verify)
- License: Apache-2.0 for the CLI; BUSL-1.1 for the separate engine and proxy components (free for production use; offering them to third parties as a paid or hosted service needs a commercial license; converts to Apache-2.0 on the stated change date).
- Telemetry: off by default; opt-in with `rtk telemetry enable`. Check its privacy page for the fields collected.
- Install: `rtk init -g` sets up a hook for some agents and a rules file for others. Built-in read, grep and glob tools are not rewritten. `rtk bypass <command>` runs a command unfiltered.
- Name clash: another project named rtk exists on crates.io. Confirm the binary with `rtk gain`.
