# Roadmap

Phases are done in order. Each is small enough for one pull request and ends in something that can be checked. Task ids refer to the `tasks.md` of the linked spec.

**Now:** phase 2.

## Stage A: a fork the team can build and sync

Spec [000](../docs/kalut/specs/000-fork-and-upstream-sync/spec.md).

- [x] **1. Baseline.** Build the rebranded app and run the unit and end-to-end suites. _Done when_ the results are recorded and every failure is fixed or explained. ([Spec](2026-12-20-baseline/requirements.md), [results](2026-12-20-baseline/results.md))
- [ ] **2. First upstream sync.** Follow the sync procedure once. _Done when_ the merge passes the baseline, and the conflicts and time taken are recorded. (T006)
- [ ] **3. Touchpoint check.** Fail CI when a pull request edits an upstream file that is not in the touchpoint table. _Done when_ a test pull request with an undeclared edit fails. (T004)
- [ ] **4. Own bundle identifier.** Replace `ai.l0ng.openidea`. _Done when_ Kalut and OpenIDEA run side by side without sharing data, keychain entries or sockets. (T011)
- [ ] **5. Team install guide.** Document building and installing Kalut on macOS. _Done when_ a teammate installs it using only the guide.

## Stage B: port forwards

Spec [004](../docs/kalut/specs/004-port-forwards/spec.md). Replaces the team's port-forward scripts.

- [ ] **6. Amend the spec.** Make forwards app-owned, add the `kubectl` and `ssh` types, and settle the window's name next to upstream's Ports view. Record the change to ADR 0004 and the exception to constitution principle 5 in a new ADR. _Done when_ spec, plan and tasks agree.
- [ ] **7. Configuration file.** Create `ide-forwards` with the forward model and a per-user plain-text file. _Done when_ tests cover reading, writing and invalid files. (T001)
- [ ] **8. Start and stop.** Run one forward as a child process from the backend. _Done when_ tests show that Stop and quitting the app leave no process behind. (T002)
- [ ] **9. Status and output.** Report running, stopped or failed, with the exit code and a bounded tail of output. _Done when_ a failing command shows its error. (T003)
- [ ] **10. Tool window.** List the forwards in the file, with status and Start and Stop buttons. _Done when_ a forward can be run without a terminal. (T004, T005)
- [ ] **11. Add, edit and remove.** Manage custom-command forwards in the window. _Done when_ the file never needs editing by hand. (T004)
- [ ] **12. `kubectl` form.** Fields for context, namespace, target and ports. _Done when_ a service in a remote cluster is reachable locally.
- [ ] **13. `ssh` form.** Fields for host, target and ports. _Done when_ a service behind an SSH host is reachable locally.
- [ ] **14. Start all and Stop all.** _Done when_ both work with a mix of running, stopped and failed forwards. (T005)
- [ ] **15. Team trial.** The team uses Kalut for its forwards for a week. _Done when_ the old scripts are unused, or what is missing is written down.

Every phase that adds user-visible text also adds its English and Chinese catalog entries.

## Later: not planned yet

These keep their specs but have no order or date. They will be replanned, and the specs may change.

| Feature                                  | Spec                                                           | Note                                               |
| ---------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| Persistent terminal and agent sessions   | [001](../docs/kalut/specs/001-persistent-sessions/spec.md)     | Also what would let forwards survive quitting      |
| Active agents                            | [002](../docs/kalut/specs/002-active-agents/spec.md)           | As specified, depends on 001                       |
| ClickHouse client                        | [005](../docs/kalut/specs/005-clickhouse-client/spec.md)       | Does not depend on the others                      |
| Per-project forward files                | [004](../docs/kalut/specs/004-port-forwards/spec.md)           | The optional part of FR-005                        |
| Replace remaining in-app "OpenIDEA" text | [000](../docs/kalut/specs/000-fork-and-upstream-sync/tasks.md) | T010                                               |
| Signed builds and updates                | [000](../docs/kalut/specs/000-fork-and-upstream-sync/tasks.md) | T012; not needed while the team builds from source |
| Ubuntu                                   |                                                                | After macOS is in daily use                        |

## Dropped

- Terminal theme files, spec [003](../docs/kalut/specs/003-terminal-theme-files/spec.md).
