# Plan: fork and upstream sync

- Fork created with GitHub; `upstream` remote fetch-only, `upstream-mirror` branch created.
- Add a CI job that fails a pull request when an upstream-owned file is edited but missing from the touchpoint table (a script comparing `git diff --name-only upstream-mirror` with the table).
- Enable `rerere` in contributor setup instructions.
- Risk: README and issue templates drift from upstream; accepted, resolved by keeping Kalut's version.
