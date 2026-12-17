# ADR 0003: Host local terminals in the background daemon

**Status:** Accepted

## Context
Local PTYs live in the app process and end when it quits. Upstream already has a daemon with a reattach mechanism, used for remote hosts only.

## Decision
Run the same daemon locally and make the window a client. Closing or quitting the window leaves sessions running.

## Consequences
Sessions survive close and reopen. A new lifecycle must be managed: auto-start, explicit stop, crash recovery. Reboot persistence is out of scope.
