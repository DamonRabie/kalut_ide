# Plan: port forwards

New crate `ide-forwards` (process supervision, config file, status) exposed through `ide-host` commands, and a new tool window `forwards` in `src/features/forwards/`. Supervision is delegated to the session service of spec 001 so lifetime matches terminals. See [ADR 0004](../../decisions/0004-forward-manager-built-in.md). Config lives in the user config directory; no secrets are stored. Touchpoints: the tool window and command registration lists only.
