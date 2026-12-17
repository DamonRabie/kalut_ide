# 001 Persistent terminal and agent sessions

**Status:** Specified · **Phase:** 1

## Summary
Terminals, and the command-line agents running in them, keep running when the window closes and are restored when the application starts again. The window is a viewer; a background service owns the processes.

## User stories
1. **P1** As a user, I start an agent in a terminal tab, close the application, reopen it, and find the same running session with its scrollback.
2. **P1** As a user, quitting with Cmd+Q does not terminate my sessions.
3. **P2** If a session's process is gone, I can resume the agent conversation with one action.

## Requirements
- **FR-001** Local terminals are hosted by a background service that is independent of the window lifecycle.
- **FR-002** On start, the app reattaches to existing sessions and restores tabs, working directory, title, scrollback and window size.
- **FR-003** Closing a tab asks for confirmation when its process is still running, and only then terminates it.
- **FR-004** The service starts automatically when the app starts and stays alive after the app quits.
- **FR-005** When a session's process no longer exists and the agent supports resuming, the tab offers *Resume* using the agent's own resume command with its recorded session id.
- **FR-006** The user can stop the background service and all sessions explicitly (menu action and CLI flag).
- **NFR-001** The idle background service uses less than 50 MB resident memory with 10 sessions.
- **NFR-002** Scrollback kept per session is bounded and configurable.
- **NFR-003** Reattach latency after launch is under 500 ms for 10 sessions.

## Acceptance scenarios
1. *Given* an agent is running in a tab, *when* the app is quit and restarted, *then* the tab shows the same process with prior scrollback and the process was never interrupted.
2. *Given* the app is closed, *when* the machine keeps running for an hour, *then* a long-running command in a session completes normally.
3. *Given* a session's process exited while the app was closed, *when* the app starts, *then* the tab shows the exit state and a Resume action.
4. *Given* a running session, *when* the user chooses Stop background service, *then* all sessions end and the next launch starts clean.

## Out of scope
Surviving a machine reboot. The goal is close and reopen.

## Open questions
- How to obtain an agent's session id reliably: a session-start hook, or the newest transcript file for the working directory. Both are unverified.
- Whether the service should run as a login item or only start on demand.
