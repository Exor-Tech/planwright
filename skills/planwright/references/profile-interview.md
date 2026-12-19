# Profile interview

Run once, on first use, when no `planwright.profile.md` exists. Keep it short: about 12 questions in 3 rounds; optional ones can be skipped. The profile stores defaults only; every project decision is still confirmed in the project interview.

## Questions
Round 1
1. **Chat language:** the language you talk with the user in (ask first, free text allowed).
2. **Agent-file language:** language for PLAN.md, AGENTS.md, ADRs, notes, code comments and commit messages (default English).
3. **Stack families used most:** JS/TS (Node, Bun, Deno), Python, Go, Rust, .NET, Java/Kotlin, Swift, other.
4. **Agents used:** Claude Code, Codex, Cursor, Gemini CLI, Antigravity, GitHub Copilot, Cline / Roo Code, Windsurf, other (multi-select).

Round 2
5. **Dependency policy:** latest with caret ranges / exact pins / ask each time.
6. **Quality tooling preferences:** formatter, linter, hooks, commit conventions (or "propose per stack").
7. **Test preferences:** levels you want by default, test runners you like, token-saving tactics to keep (see `references/testing-standard.md`).
8. **Workflow defaults:** default branch name (main or master), branching (pull requests, feature branches, direct), CI provider, release approach (or "ask each time").
9. **Git identity:** name and email agents commit with (suggest the GitHub noreply form `ID+username@users.noreply.github.com` so commits link to the profile), and whether agent attribution and co-author trailers are allowed.

Round 3
10. **Known stack and own packages (optional):** technologies you want proposed first, and packages you publish that fit common needs.
11. **Regional rules (optional):** jurisdictions you usually build for (GDPR, KVKK, CCPA, e-invoicing).
12. **Design default:** ask each time / a design tool you use / none.
13. **Privacy defaults:** keep sensitive data local, telemetry off, names of clients or private projects kept out of docs (each yes/no/ask).
14. **Token tools (optional):** none / a shell-output tool / a code-navigation tool / a docs tool / ask each time. Never install for the user.
15. **Quick mode:** offer it when the project looks small / always ask / never offer.

## File: `planwright.profile.md`
Plain Markdown. No secrets, no client names, no personal data beyond preferences. Template: `templates/profile.template.md`.

## Where it lives
- Default: `~/.planwright/planwright.profile.md`, which is shared across projects and stays out of any repo. Tell the user where.
- If the user wants it inside a repo, ask first, add `planwright.profile.md` to that repo's `.gitignore`, and say why: it holds the commit identity and preferences, which must not leak into a public repository.
- If files cannot be written, output the file and ask the user to keep it and provide it next time.

## Using it
- Read it at the start of every run. Show a one-line summary and ask only what changed.
- A profile value is a proposal, never a silent decision: show it in the project interview and let the user confirm.
- If the user corrects a default during a project, offer to update the profile.
