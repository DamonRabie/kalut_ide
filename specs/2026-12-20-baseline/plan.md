# Baseline: plan

[Requirements](requirements.md) · [Validation](validation.md)

Run every command through the pinned tools: `mise exec -- <command>`. Keep full logs outside the repository; only the summary goes into `results.md`.

## 1. Prepare

- **1.1** Commit the pending documentation changes, so that the baseline refers to a commit and not to a modified tree.
- **1.2** Confirm that `mise exec` gives the versions pinned in `mise.toml` (R3).
- **1.3** Install dependencies with `pnpm install --frozen-lockfile`.
- **1.4** Install the test browsers with `pnpm exec playwright install chromium webkit`.
- **1.5** Check free disk space. If it is low, ask before deleting anything in `target/`.
- **1.6** List the optional tools that are missing, with the tests that depend on them (R5). Installing them is optional; record the choice.

## 2. Build and launch

- **2.1** Build the frontend with `pnpm build`. This comes first because the Rust build needs `dist/`.
- **2.2** Build the app without installers, using `pnpm tauri build --debug --no-bundle`. Do not launch this binary.
- **2.3** Launch with `pnpm tauri dev` and go through the launch check in [validation.md](validation.md) (R1).
- **2.4** Quit the app and the development session before running any tests.

## 3. Run the suites

Run one suite at a time, so that they do not slow each other down and cause timeouts.

- **3.1** Rust: `cargo nextest run --workspace --no-fail-fast`.
- **3.2** Confirm the Rust run did not change `src/bindings.ts` or `src-tauri/tests/commands.snap`, which it regenerates.
- **3.3** Frontend unit tests: `pnpm test`.
- **3.4** End-to-end: check that nothing is using port 1450, because Playwright would reuse that server, then run `pnpm e2e`.
- **3.5** Record passed, failed, skipped and flaky counts and the duration of each suite.

## 4. Sort the failures

- **4.1** Rerun each failing test alone, three times. If the results differ, it is flaky.
- **4.2** Run the tests that still fail against `upstream-mirror`, in a separate worktree. Run only those tests, and check disk space before any Rust build there.
- **4.3** Give each failure one cause:

| Cause        | Evidence needed                                                                     | Action  |
| ------------ | ----------------------------------------------------------------------------------- | ------- |
| Rebrand      | Passes on `upstream-mirror`, fails here                                             | Fix     |
| Upstream     | Fails in the same way on `upstream-mirror`                                          | Explain |
| This machine | Passes once the named local setting or tool is corrected, without changing the code | Explain |
| Flaky        | Passes and fails on the same commit                                                 | Explain |

- **4.4** Remove the worktree when done.

## 5. Fix rebrand failures

- **5.1** Fix each one with the smallest possible edit.
- **5.2** Add every newly edited upstream file to `upstream-sync.md` and `MODIFICATIONS.md`.
- **5.3** If anything was fixed, commit it and rerun all three suites in full, so that the recorded results describe the final code.

## 6. Record and close

- **6.1** Write `results.md` with the contents listed in [validation.md](validation.md) (R6).
- **6.2** Remove the baseline gap from [tech-stack.md](../tech-stack.md).
- **6.3** Tick phase 1 in [roadmap.md](../roadmap.md) and move "Now" to phase 2.
- **6.4** Open the pull request, with the summary from `results.md` as its evidence.
