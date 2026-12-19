# planwright profile

Defaults for planwright. These are proposals; every project decision is still confirmed in the interview. No secrets, client names or personal data here.

- chat_language:
- agent_file_language: English
- stack_families: []          # js-ts, python, go, rust, dotnet, java-kotlin, swift, other
- agents: []                  # claude-code, codex, cursor, gemini-cli, antigravity, copilot, cline, windsurf, other
- dependency_policy:          # latest-with-ranges | exact-pins | ask
- quality_tooling:            # formatter, linter, hooks, commit convention, or "propose per stack"
- test_preferences:           # levels, runners, token-saving tactics to keep
- branching:                  # pull-requests | feature-branches | direct | ask
- default_branch:             # main | master | ask
- commit_identity:            # name and email for agent commits (GitHub noreply recommended)
- agent_attribution:          # off | on | ask
- known_stack: []             # technologies you use and want proposed first
- own_packages: []            # your published packages to propose when they fit
- regional_checks: []         # e.g. gdpr, kvkk, ccpa, e-invoicing; asked per project
- ci:                         # provider or ask
- release:                    # approach or ask
- design_default:             # ask | <tool> | none
- privacy_defaults:           # keep-data-local: yes/no/ask; telemetry-off: yes/no/ask; hide-client-names: yes/no/ask
- token_tools: []             # none | shell-output | tool-output | code-navigation | docs | ask
- quick_mode:                 # offer-when-small | always-ask | never
