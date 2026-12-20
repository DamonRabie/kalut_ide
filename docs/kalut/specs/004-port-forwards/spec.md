# 004 Port forward manager

**Status:** Specified, to be amended in roadmap phase 6 · **Roadmap:** Stage B

## Summary

A built-in tool window to define port forwards, start and stop them, and see their status. Forwards keep running after the window closes.

## Requirements

- **FR-001** The user can add, edit and remove a forward with a name and a command (for example `ssh -N -L ...` or `kubectl port-forward ...`).
- **FR-002** Each forward has Start and Stop actions and a status: running, stopped or failed.
- **FR-003** Forwards run under the background service from spec 001 and survive closing the window.
- **FR-004** Failed forwards show the last lines of output and the exit code.
- **FR-005** Forwards are stored per user and optionally per project, in a plain-text file that can be committed or shared without secrets.
- **FR-006** Start all and Stop all actions.
- **NFR-001** Each running forward adds no more than one child process and a bounded output buffer.

## Acceptance scenarios

1. _Given_ a defined forward, _when_ Start is pressed, _then_ the status becomes running and the process is owned by the service.
2. _Given_ a running forward, _when_ the window is closed and reopened, _then_ it is still running and shown as such.
3. _Given_ a forward whose command fails, _then_ its status is failed and output is visible.
4. _Given_ Stop, _then_ the process ends and the status is stopped.

## Out of scope

Ordering or dependencies between forwards, wait or retry loops, importing other tools' configuration files, and automatic restart. These may be specified later.

## Open questions

- Whether status should additionally check the local port is accepting connections.
