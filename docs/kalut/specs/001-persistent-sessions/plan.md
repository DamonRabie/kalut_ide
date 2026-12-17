# Plan: persistent sessions

## Findings from the upstream audit
- `TerminalManager` in `crates/ide-host` owns PTYs in the app process, so they end on quit.
- `TerminalManager::reattach` already restores scrollback, working directory, title and repaints via SIGWINCH.
- The daemon (`crates/ide-host/src/daemon.rs`, Unix socket, `--attach/--daemon`) exists, used for SSH, WSL and containers.
- `src/features/terminal/persist.ts` stores layout but no scrollback and does not replay commands.

## Approach
1. Run a local daemon instance for local projects using the existing transport; the desktop app connects as a client.
2. Make tab persistence record the daemon terminal id; on start, reattach before creating new PTYs.
3. Add lifecycle handling: confirm-on-close for running processes, explicit stop action.
4. Add resume fallback per agent kind, isolated in a small module so new agents can be added.

## Touchpoints
`crates/ide-host/src/daemon.rs`, `src/features/terminal/persist.ts`, app quit handling in `src-tauri/`. Everything else in a new `crates/ide-sessions` crate and `src/features/sessions/`.

## Risks
- Daemon crash loses sessions: mitigate with a supervisor restart and a persisted session table.
- Orphaned processes: mitigate with an explicit stop action and a session list.

## Measurement
Idle RSS of the daemon with 10 sessions; reattach latency; scrollback memory per session.
