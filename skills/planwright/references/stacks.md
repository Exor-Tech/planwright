# Stacks and tooling

Tool names are common choices, not mandates. Ask the user, show the profile default, and verify every version from the registry at plan time (never from memory). Record the verification date in PLAN.md. Do not recommend deprecated or unmaintained packages.

## How to verify current versions
Use the registry page or CLI: `npm view <pkg> version`, `pip index versions <pkg>` or the PyPI page, `cargo search` or crates.io, `go list -m -versions <module>`, the NuGet gallery, Maven Central, pub.dev, Packagist, RubyGems. For runtimes (Node, Python, Go, Rust, .NET, JDK) check the official release page for the current stable or LTS line.

## Language families

| Family | Package/build | Format and lint | Tests | Types | Other |
|---|---|---|---|---|---|
| JS/TS (Node, Bun, Deno) | npm, pnpm, Yarn, bun, deno; workspaces for monorepos | Prettier or Biome; ESLint or Biome | `node --test`, Vitest, Jest, `bun test`, `deno test`; Playwright for E2E | TypeScript (always ask JS or TS); JSDoc if JS | Husky + lint-staged + commitlint (optional) |
| Python | uv, pip + venv, Poetry | Ruff (lint and format) | pytest, pytest-cov, Hypothesis | mypy or pyright | pre-commit |
| Go | Go modules | gofmt/goimports, golangci-lint | `go test` (with `-race`), table-driven tests | built in | govulncheck |
| Rust | Cargo (workspaces) | rustfmt, clippy | `cargo test`, nextest, proptest | built in | cargo audit or cargo deny |
| .NET (C#, F#) | dotnet CLI, NuGet | `dotnet format`, analyzers, `.editorconfig` | xUnit, NUnit or MSTest, coverlet | built in | Testcontainers for .NET |
| Java / Kotlin | Gradle or Maven | Spotless or Checkstyle (Java); ktlint or detekt (Kotlin) | JUnit 5, Kotest, Mockito or MockK, JaCoCo | built in | Testcontainers |
| Swift | SwiftPM, Xcode | SwiftLint, swift-format | Swift Testing or XCTest, XCUITest | built in | |
| Dart / Flutter | pub | `dart format`, `dart analyze` | `dart test`, `flutter test`, integration_test | built in | |
| PHP | Composer | PHP-CS-Fixer or Pint, PHPStan | PHPUnit or Pest | PHPStan levels | |
| Ruby | Bundler | RuboCop | RSpec or Minitest | Sorbet (optional) | |
| C / C++ | CMake + vcpkg or Conan | clang-format, clang-tidy | GoogleTest or Catch2 | built in | sanitizers (ASan, UBSan) |
| Elixir | Mix | `mix format`, Credo | ExUnit | Dialyzer | |

## Concise commands for AGENTS.md
Use these when filling the "Commands" section: one line per command, an iterate variant (affected files, quiet, fail fast) and a full variant. Verify at plan time: flags change between major versions, and the project's own scripts win over this table.

| Stack | Iterate (affected, quiet, fail fast) | Lint quiet |
|---|---|---|
| Vitest | `vitest related <files> --run --reporter=dot --bail=1` | `eslint --quiet` or `biome check --diagnostic-level=error` |
| Jest | `jest -o --silent --bail` | `eslint --quiet` |
| Node test runner | `node --test --test-reporter=dot <file>` | |
| pytest | `pytest -q -x --no-header -rfE <path>` (`--lf` reruns failures) | `ruff check --output-format concise` |
| Go | `go test -failfast ./<pkg>/...` | `golangci-lint run` |
| Rust | `cargo test -q <name>` (nextest: `cargo nextest run`) | `cargo clippy -q` |
| .NET | `dotnet test --nologo -v q --filter <expr>` | |
| TypeScript | `tsc --noEmit --pretty false` | |
| git | `git status -sb`, `git log --oneline -n 20`, `git diff --stat` | |

## Always ask for the chosen family
- Language and runtime line (current LTS or stable, verified).
- Package manager and repo layout (single package or workspace/monorepo).
- Formatter, linter, hooks, commit convention.
- Test runner(s) and the levels from `references/testing-standard.md`.
- Type checking (for the JS family: TypeScript or JavaScript with JSDoc).
- Dependency policy: latest with compatible ranges, exact pins, or ask each time. Lockfile committed; CI installs with the frozen/immutable flag.
- Security scanning (dependency audit, vulnerability scanner) and license scanning.

## Money and time
Store money as integer minor units (never floats) or a decimal type; store time in UTC with the user's zone kept separately; confirm both in the decisions table when the project handles them.
