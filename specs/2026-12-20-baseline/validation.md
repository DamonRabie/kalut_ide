# Baseline: validation

[Requirements](requirements.md) · [Plan](plan.md)

The baseline is accepted on recorded local results and a launch check. Failing tests do not block the merge if they are explained; unexplained ones do.

## Commands

Run from the repository root, on the commit named in `results.md`.

| Check            | Command                                                              | Passes when                                                 |
| ---------------- | -------------------------------------------------------------------- | ----------------------------------------------------------- |
| Frontend build   | `mise exec -- pnpm build`                                            | Exits with 0                                                |
| App build        | `mise exec -- pnpm tauri build --debug --no-bundle`                  | Exits with 0                                                |
| Rust tests       | `mise exec -- cargo nextest run --workspace --no-fail-fast`          | Every failure is in `results.md`                            |
| Generated files  | `git diff --exit-code src/bindings.ts src-tauri/tests/commands.snap` | No difference after the Rust tests                          |
| Frontend tests   | `mise exec -- pnpm test`                                             | Every failure is in `results.md`                            |
| End-to-end tests | `mise exec -- pnpm e2e`                                              | Every failure is in `results.md`; both browser projects ran |

## Launch check

Start the app with `mise exec -- pnpm tauri dev`.

- [ ] The splash screen, window title and About dialog say Kalut IDE.
- [ ] The Dock icon and in-app logo are Kalut's.
- [ ] A project folder opens, and a file in it can be edited and saved.
- [ ] A terminal tab opens and runs a command.
- [ ] The app does not offer an OpenIDEA update.
- [ ] The app quits normally and leaves no process behind.

## What `results.md` must contain

- The commit, date, macOS version, processor and tool versions.
- For each suite: the command, duration, and passed, failed, skipped and flaky counts.
- For each failure: the test name, the cause, the evidence, and the fix or explanation.
- Tests that did not really run because a tool is missing, and which tool.
- The result of the launch check.
- How to compare a later run with this one. This is what phase 2 will use.

It must not contain personal paths, host names or secrets.

## Ready to merge

- [x] Both builds succeed and the launch check passes.
- [ ] All three suites ran in full on the final commit of code, with the pinned tools. _Accepted with one exception: the full end-to-end run is from before the fixes. See [results](results.md)._
- [x] No failure is caused by the rebrand, and none is unexplained.
- [x] `results.md` is complete.
- [x] Every upstream file edited here is in `upstream-sync.md` and `MODIFICATIONS.md`.
- [x] The roadmap and tech stack are updated.

GitHub Actions may start when the pull request is opened. Its result is not required, but anything it shows is worth a note for phase 3.
