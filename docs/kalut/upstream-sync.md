# Upstream sync

Kalut IDE is a fork of [OpenIDEA](https://github.com/l0ng-ai/openidea) (Apache-2.0). Upstream improvements are merged on Kalut's own schedule.

## Branches and remotes

| Name | Role |
|---|---|
| `origin` | This repository |
| `upstream` | OpenIDEA (fetch only; push is disabled locally) |
| `upstream-mirror` | Untouched copy of `upstream/main` |
| `main` | Kalut development |
| `sync/YYYY-MM-DD` | Short-lived branch for one upstream merge |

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

| File | Reason | Spec |
|---|---|---|
| `README.md` | Project README | 000 |

Further entries are added as implementation proceeds.

## Licensing

Apache-2.0 is retained. The upstream `LICENSE` and `NOTICE` files are kept, modified files carry a note of change, and Kalut-specific attribution is added to `NOTICE` when the first source file is modified.
