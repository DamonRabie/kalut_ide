# 002 Active agents in the Agents window

**Status:** Specified · **Roadmap:** Later

## Summary

The existing Agents tool window gains an **Active** section that lists agent sessions that are running now. Selecting one opens or focuses its tab. The list is read in place; nothing is imported or copied.

## User stories

1. **P1** As a user, I open the Agents window and see which agents are running and what state each is in.
2. **P1** I click an agent and its terminal tab opens or is focused.
3. **P2** I am notified when an agent needs my input.

## Requirements

- **FR-001** The Agents tool window shows an Active section above existing content.
- **FR-002** Each row shows agent kind, project, working directory, state and time since last activity.
- **FR-003** States: working, idle, needs input, exited.
- **FR-004** Selecting a row opens the session's tab, or focuses it if open.
- **FR-005** Listing active sessions creates no task records and writes nothing to the application's data directory.
- **FR-006** The tool window badge counts sessions that need input.
- **FR-007** Existing Import and Fork actions are unchanged and remain available.
- **NFR-001** The list refreshes within 2 seconds of a state change and adds no polling when the window is hidden.
- **NFR-002** Memory overhead is proportional to the number of active sessions only.

## Acceptance scenarios

1. _Given_ two agents are running, _when_ the window opens, _then_ both appear with their state.
2. _Given_ an agent row, _when_ clicked, _then_ its tab is shown.
3. _Given_ the Active section has been used, _when_ the application data directory is inspected, _then_ no new task records or transcript copies exist.
4. _Given_ an agent stops, _when_ the next refresh runs, _then_ its row shows exited or disappears per setting.

## Out of scope

Importing history, summarizing sessions, starting agents from this section.

## Open questions

- Reliable detection of the needs-input state. Upstream currently detects only "working" from output density. Options: agent hooks, agent screen manifests, or output patterns.
