# 000 Fork and upstream sync

**Status:** Specified · **Phase:** 1

## Summary
Establish Kalut IDE as a maintainable fork of OpenIDEA that can absorb upstream changes on demand.

## Requirements
- **FR-001** The repository is a public GitHub fork of `l0ng-ai/openidea`.
- **FR-002** A branch `upstream-mirror` always equals `upstream/main` after a sync.
- **FR-003** Kalut development happens on `main`; each upstream merge happens on a `sync/<date>` branch.
- **FR-004** `docs/kalut/upstream-sync.md` lists every edited upstream file.
- **FR-005** `LICENSE` and `NOTICE` are preserved; Apache-2.0 obligations are met.
- **NFR-001** A routine upstream merge is resolvable in under one hour when only touchpoint files conflict.

## Acceptance scenarios
1. *Given* upstream has new commits, *when* the procedure in `upstream-sync.md` is followed, *then* `upstream-mirror` fast-forwards and a `sync/<date>` branch builds and passes CI.
2. *Given* a pull request edits an upstream file, *when* it is reviewed, *then* the file appears in the touchpoint table.
3. *Given* a new contributor clones the repository, *when* they read `docs/kalut/README.md`, *then* they can find the workflow, constitution and feature specs.

## Out of scope
Renaming crates, packages and the bundle identifier, and replacing remaining in-text mentions of the upstream name (tasks T010 and T011). The app display name, window title, icons and About dialog are rebranded.

## Open questions
- Final bundle identifier before the first release (T011).
