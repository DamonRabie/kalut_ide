# Modifications to OpenIDEA

Kalut IDE is a modified version of [OpenIDEA](https://github.com/l0ng-ai/openidea), distributed under the Apache License 2.0. This file is the notice of changes required by section 4(b) of that license. The complete record is the git history of this repository (`git log upstream-mirror..main`).

## Changed upstream files

| File                                                                        | Change                                                                                                               |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `README.md`                                                                 | Replaced with the Kalut IDE README                                                                                   |
| `NOTICE`                                                                    | Kalut IDE attribution block added above the retained upstream notices                                                |
| `src-tauri/tauri.conf.json`                                                 | Product name, window title, copyright line and descriptions; automatic update artifacts and update endpoint disabled |
| `src-tauri/icons/*`                                                         | Application icons replaced                                                                                           |
| `src/assets/openidea-logo.svg`                                              | In-app logo replaced (file name kept to avoid import edits)                                                          |
| `index.html`                                                                | Page title and splash wordmark                                                                                       |
| `src-tauri/src/lib.rs`, `src-tauri/src/cli.rs`, `src-tauri/src/relaunch.rs` | Window title and installed application path                                                                          |
| `src/features/app/AboutDialog.tsx`                                          | Product name shown in the About dialog                                                                               |
| `src-tauri/src/commands/window.rs`                                          | Update endpoint test expects no configured update endpoint                                                           |

## Added files

`specs/**`, `docs/kalut/**`, `MODIFICATIONS.md`, `scripts/app-icons.test.ts`, `.github/ISSUE_TEMPLATE/task.yml`.

## Unchanged

`LICENSE`, `THIRD_PARTY_LICENSES.md`, all upstream copyright, patent, trademark and attribution notices in source files, and the upstream notices in `NOTICE`.

## Trademarks

The names and logo of OpenIDEA are not used as the name or logo of Kalut IDE. The name OpenIDEA appears only to state where this work comes from. IntelliJ and IntelliJ IDEA are trademarks of JetBrains s.r.o.; see `NOTICE`.
