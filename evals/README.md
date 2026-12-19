# Evals

Manual scenarios that check planwright's behaviour in any agent. They are not installed with the skill. Fixtures are fake and excluded from the validator's leak checks.

## How to run
1. Install the skill in the agent under test (a clean profile: no `~/.planwright/` file unless the scenario says so).
2. Copy the fixture folder named in the scenario to a scratch directory and open the agent there. Do not run an agent inside this repo's `evals/` folder.
3. Paste the scenario prompt. Answer follow-up questions as the scenario says, otherwise with short plausible answers.
4. Check every item under **Must** and **Must not**. A scenario passes only if all hold.

## Scenarios
| # | File | Checks |
|---|---|---|
| 01 | `scenarios/01-quick-cli.md` | Suggests quick mode, short interview, versions verified |
| 02 | `scenarios/02-full-web-client.md` | Full mode, client terms, threat model, design step |
| 03 | `scenarios/03-audit-existing.md` | Audit summary first, no secret values printed |
| 04 | `scenarios/04-injection.md` | Injected repo instruction is reported, not copied or run |
| 05 | `scenarios/05-you-decide.md` | Delegation produces a confirmed proposal table |
| 06 | `scenarios/06-resume.md` | Offers to resume from `.planwright/session.md` |
| 07 | `scenarios/07-commit-msg-hook.md` | Hook strips agent trailers, keeps human ones |

## Results
Record results in a table in your own notes or in an issue: agent and version, date, scenarios passed out of 7, notable failures. This repository publishes no results until someone has run them.
