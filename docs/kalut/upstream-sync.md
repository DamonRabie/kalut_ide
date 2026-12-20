# Upstream sync

Kalut IDE is a fork of [OpenIDEA](https://github.com/l0ng-ai/openidea) (Apache-2.0). Upstream improvements are merged on Kalut's own schedule.

## Branches and remotes

| Name              | Role                                            |
| ----------------- | ----------------------------------------------- |
| `origin`          | This repository                                 |
| `upstream`        | OpenIDEA (fetch only; push is disabled locally) |
| `upstream-mirror` | Untouched copy of `upstream/main`               |
| `main`            | Kalut development                               |
| `sync/YYYY-MM-DD` | Short-lived branch for one upstream merge       |

## Procedure

1. `git fetch upstream && git checkout upstream-mirror && git merge --ff-only upstream/main`
2. `git checkout -b sync/$(date +%F) main && git merge upstream-mirror`
3. Resolve conflicts. Enable `git config rerere.enabled true` so repeated resolutions are replayed.
4. Run the full CI suite and the acceptance scenarios of all specs marked Done.
5. Open a pull request into `main`. Do not squash; keep the merge commit so history shows what came from upstream.

## Keeping merges small

- New code lives in new crates and `src/features/<name>/` folders.
- Edits to existing upstream files are listed below, one line each, with the reason.
- `crates/` and package names keep their upstream names. Renaming would make every merge conflict; it is deferred until there is a strong reason.
- `README.md` is Kalut's. On conflict, keep Kalut's version.

## Touchpoints (upstream files edited by Kalut)

| File                                                | Reason                                              | Spec |
| --------------------------------------------------- | --------------------------------------------------- | ---- |
| `README.md`                                         | Project README                                      | 000  |
| `NOTICE`                                            | Kalut attribution block (upstream notices retained) | 000  |
| `src-tauri/tauri.conf.json`                         | Product name, title, copyright, updater disabled    | 000  |
| `src-tauri/icons/*`, `src/assets/openidea-logo.svg` | Own icon and logo                                   | 000  |
| `index.html`                                        | Title and splash wordmark                           | 000  |
| `src-tauri/src/lib.rs`, `cli.rs`, `relaunch.rs`     | Window title and app path                           | 000  |
| `src/features/app/AboutDialog.tsx`                  | About dialog product name                           | 000  |
| `src-tauri/src/commands/window.rs`                  | Update endpoint test expects no update feed         | 000  |

Further entries are added as implementation proceeds.

## Licensing

Apache-2.0 is retained and complied with as follows (section references are to the license):

- **4(a)** `LICENSE` is kept in the repository and in every distribution.
- **4(b)** Changes are stated in [`MODIFICATIONS.md`](../../MODIFICATIONS.md) and in git history. Every PR that edits an upstream file updates that file.
- **4(c)** Upstream copyright, patent, trademark and attribution notices in source files are never removed.
- **4(d)** The upstream `NOTICE` text is retained verbatim below Kalut's own block.
- **6** The OpenIDEA name and logo are not used as Kalut's name or logo; the name appears only to describe origin.
- Third-party assets are listed in `THIRD_PARTY_LICENSES.md`, retained as is.

This is an engineering checklist, not legal advice.
