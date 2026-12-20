# Baseline: results

[Requirements](requirements.md) · [Plan](plan.md) · [Validation](validation.md)

Recorded on 2026-12-20. **The rebranded app builds, launches and works.** Two rebrand problems were found and fixed. Every other failure is explained below.

## What was run

| Item      | Value                                                                               |
| --------- | ----------------------------------------------------------------------------------- |
| First run | `984f99c0d`: the rebranded code before any fix                                      |
| Final run | `9654d34b2`: after both fixes                                                       |
| Upstream  | `3f7d221b6`, the `upstream-mirror` commit used for comparison                       |
| Machine   | Apple M5, 10 cores, 16 GB, macOS 27.2.1                                             |
| Tools     | Node 22.23.5, pnpm 11.28.12, Rust 1.100.0, cargo-nextest 0.9.154, Playwright 1.64.1 |

| Suite                  | Commit      | Passed | Failed | Skipped | Duration | Workers |
| ---------------------- | ----------- | -----: | -----: | ------: | -------: | ------: |
| App and frontend build | `9654d34b2` |        |        |         |    133 s |  4 jobs |
| Rust (nextest)         | `9654d34b2` | 10,289 |     27 |     303 |    454 s |       4 |
| Frontend (Vitest)      | `9654d34b2` | 25,883 |      1 |      48 |    628 s |       3 |
| End-to-end             | `984f99c0d` |  1,725 |      6 |       0 |  2,591 s |       2 |

The durations are from warm builds with limited workers on a machine in use. They are not performance measurements.

**The end-to-end suite did not run in full on the final commit.** That run was stopped after about 137 tests because it overloaded the machine, and the earlier full run was accepted instead. Between the two commits only the PNG app icons, one Rust test, one new Vitest file and documentation changed. All 18 WebKit tests passed.

The Rust tests did not change `src/bindings.ts` or `src-tauri/tests/commands.snap`.

## Fixed: caused by the rebrand

| Problem                                                                                             | Found by     | Fix                                                                          |
| --------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------- |
| The app crashed at every launch. The new PNG icons had 16 bits per channel; the window icon needs 8 | Launch check | Icons converted to 8-bit; `scripts/app-icons.test.ts` now checks them        |
| `channel_endpoints_match_the_build_configuration` expected OpenIDEA's update address                | Rust tests   | The test now expects no update address, which is what the configuration says |

Phase 2 will conflict on the same icons, so keep Kalut's versions and the icon test.

## Explained: this machine

**Rust, 27 tests.** All 27 pass when rerun without the two local settings below. Only these tests were rerun that way, not the whole suite.

- **A global git ignore file** with rules such as `lib/` and `build/`: 15 tests that create folders with those names, in `ide-host`, `ide-index`, `ide-search`, `ide-vcs`, `ide-vfs` and `ide-workspace`.
- **`HTTP_PROXY` and `HTTPS_PROXY`**: the proxy also receives the tests' requests to `127.0.0.1`. This affects tests in `ide-dap`, `ide-db`, `ide-http` and `ide-tools`. Which ones fail varies from run to run: 11 in the first run and 12 in the final one, with some different names.

**Vitest, 1 test.** `scripts/gitignore.test.ts` fails because of the same global ignore file, here and on upstream. It passes on both when that file is bypassed.

## Explained: upstream

These end-to-end tests failed three times out of three, both here and on upstream. The cause was not investigated, and it may also depend on this machine.

- `cornerInset.spec.ts:4`
- `diff.spec.ts:169`, the `data/no-eol.txt` case
- `diff.spec.ts:206`
- `diff.spec.ts:225`
- `toolbarCustomization.spec.ts:172`

## Explained: flaky

- `mobileSettings.spec.ts:41` failed in the full run, then passed two of three times here and three of three on upstream.
- `agentComposerPopup.spec.ts:132` passed in the full run, failed in the stopped one, then passed one of three times alone on an otherwise quiet machine. It was not run on upstream.

## Not really covered

Many tests return early, and count as passed, when a tool is missing. These tools were missing, so their tests are not evidence that the feature works:

- Subversion (`svn`), Perforce (`p4`), Maven, Gradle, .NET and PHP.
- Tests that need a variable to be set, such as `OPENIDEA_TEST_JAVA`, `NETCOREDBG`, `PHP_DEBUG_ADAPTER` or `GODOT_BIN`.

The list comes from reading the test sources and may be incomplete. In addition, 303 Rust tests were skipped by the runner.

## Launch check

Done with `pnpm tauri dev`, driven through the app's development bridge.

- [x] The window title and About dialog say Kalut IDE. The splash screen was checked in `index.html`, not seen on screen.
- [x] The in-app logo is Kalut's. The Dock icon was not looked at; the icon files are Kalut's.
- [x] A project opened, and a file was edited and saved to disk.
- [x] A terminal tab opened and ran a command.
- [x] The update check reports that updates are turned off.
- [x] The app quit and left no process behind.

Known and left for later (T010 in spec 000): the welcome screen, the exit question and parts of the About dialog still say OpenIDEA.

## Comparing a later run

1. Use the pinned tools through `mise exec --`, and run one suite at a time with limited workers: `--test-threads 4` for nextest, `--maxWorkers=3` for Vitest, and `--workers=1` for Playwright if the machine is in use.
2. **Rust:** run the suite, then rerun whatever failed with the proxy variables unset and `HOME` pointing to an empty folder with a minimal `.gitconfig`. Keep `CARGO_HOME` and `RUSTUP_HOME` on their real folders. Nothing should still fail.
3. **Vitest:** only `scripts/gitignore.test.ts` may fail, and only with a global ignore file like the one above.
4. **End-to-end:** only the five upstream tests should fail. Rerun the two flaky ones alone before counting them.
5. Launch the app. The tests did not notice that it crashed at startup.

Anything else is new and needs an explanation.

The build folder grew to 59 GB during this work. `target/debug/incremental` can be deleted when no build is running; the next build is slower.
