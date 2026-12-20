# Baseline: requirements

Roadmap [phase 1](../roadmap.md) · Branch `feat/000-baseline` · [Plan](plan.md) · [Validation](validation.md)

## Goal

Know which tests pass on the rebranded tree, so that later changes and upstream merges have something to be compared against.

## Context

- Kalut was rebranded from OpenIDEA: name, window title, icons, logo, About dialog, and updates turned off. No build or test run of the result is recorded.
- Phase 2, the first upstream merge, is done only when the merge "passes the baseline". This phase defines what that means.
- The edits to upstream code are few. The files are listed in [upstream-sync.md](../../docs/kalut/upstream-sync.md), and `upstream-mirror` holds the code without them.

## Scope

| Id  | Requirement                                                                                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------------------- |
| R1  | The rebranded desktop app builds and launches on macOS.                                                                            |
| R2  | The Rust tests (`cargo nextest`), frontend unit tests (Vitest) and end-to-end tests (Playwright, Chromium and WebKit) run in full. |
| R3  | Every run uses the tool versions pinned in `mise.toml`.                                                                            |
| R4  | Every failure is fixed or explained, under the decisions below.                                                                    |
| R5  | Tests that did not really run because a tool is missing are listed, not counted as covered.                                        |
| R6  | The results are recorded in `results.md` in this folder, with enough detail for someone else to repeat the run.                    |

## Out of scope

- Formatting, lint, clippy, type, unused-code and `cargo deny` checks. They have no baseline after this phase.
- GitHub Actions on the fork. It has never run there, and its result does not block this phase.
- Plugin crates, the Linux server build, language smoke tests, evals and performance runs.
- Fixing failures that upstream also has.
- The bundle identifier (phase 4) and remaining "OpenIDEA" text in the app.

## Decisions

| Topic                     | Decision                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Failures from the rebrand | Fixed in this branch. If a test expects the old name, update the test; if the app is wrong, fix the app.                                                     |
| Other failures            | Explained, not fixed. The cause is one of: upstream, this machine, or flaky. Each needs the evidence described in the plan.                                  |
| Edited upstream files     | Any upstream file edited for a fix is added to `upstream-sync.md` and `MODIFICATIONS.md`.                                                                    |
| Old spec                  | This folder replaces task T013 of [spec 000](../../docs/kalut/specs/000-fork-and-upstream-sync/spec.md). The rest of spec 000 stays for the later phases.    |
| Launch check              | Uses `pnpm tauri dev`, which gives the app its own identity and data. A release build still uses OpenIDEA's identifier, so it is not launched until phase 4. |

## Known before starting

Checked on 2026-12-20, on the machine that will run the baseline:

- The default shell finds Rust 1.96.0, Node 22.23.3 and pnpm 10.10.0. The pinned versions (1.100.0, 22.23.5, 11.28.12) are installed, but only used through mise.
- Playwright's WebKit browser is not installed. Nine spec files need it.
- `svn`, `mvn` and `dotnet` are not installed. Upstream's CI workflow says the Subversion and .NET tests skip without their tools unless `CI` is set.
- `scripts/gitignore.test.ts` is expected to fail, because the user's global `~/.gitignore` ignores `lib/` and `build/`. This was seen on 2026-12-17.
- About 29 GB of disk is free, and `target/` uses 42 GB. A second full Rust build may not fit.
