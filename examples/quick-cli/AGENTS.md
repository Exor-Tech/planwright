# AGENTS.md: envdrift

Read this first, then `PLAN.md` (the active plan). This file is the shared source of truth for every coding agent in this repo.

## Language
- Code, identifiers, comments, commit messages, branch names and docs: English.
- CLI output: English.
- Talk to the user in Turkish (per profile).

## Git
- Commit identity: the maintainer's GitHub noreply address (set in the real repo).
- Agent attribution and `Co-authored-by` trailers: off.
- Default branch: `main`. Workflow: feature branches and pull requests.
- Commit convention: Conventional Commits.

## Do not
- Never print or log raw values from `.env` files anywhere (keys and line numbers only).
- Do not add external Go module dependencies in v1; use the Go standard library.
- Do not write to or mutate `.env` files.
- Do not create markdown files that are not in the plan.
- Do not start a phase with unanswered open questions.

## Stack
Go (current stable line, stdlib only), `gofmt`, `golangci-lint`, `go test -race`, `govulncheck`, GoReleaser. Versions verified in `PLAN.md` section 3.

## Commands
```sh
go build ./cmd/envdrift
go test -failfast ./internal/parser      # affected package while iterating
go test -race ./...                      # full suite (phase end and CI)
gofmt -l .                               # format check (must output nothing)
golangci-lint run
govulncheck ./...
```

## Testing rules
- Run only the package under change with `-failfast` while iterating; run `go test -race ./...` at phase end and in CI.
- Write table-driven tests with small inline cases or `testdata/` synthetic fixtures. Include a canary value (`CANARY_SECRET_991`) and assert it never appears in command output.
- No third-party assertion libraries.

## Folder map
```
cmd/envdrift/     CLI entry point and flag parsing (no business rules)
internal/parser/  .env and .env.example line parser (pure, no OS exit)
internal/diff/    drift rules (missing, extra, empty-required)
internal/report/  text and JSON formatters (redacted)
testdata/         synthetic .env fixtures
```

## Plans and docs
- `PLAN.md`: active quick-mode plan.
- `docs/plans/done/`: finished plans.
- At the end of every phase: short retro, then output a prompt for the next job.

## Definition of Done
`gofmt`, `golangci-lint`, `govulncheck` and `go build` pass; `go test -race ./...` passes; docs and changelog updated; `PLAN.md` updated; retro done; next-job prompt output.

## Rules learned (from phase retros)
- (empty at the start)
