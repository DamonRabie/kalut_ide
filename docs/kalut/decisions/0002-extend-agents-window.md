# ADR 0002: Extend the Agents tool window for active agents

**Status:** Accepted

## Context
Users want a movable icon that opens a list of active agents, like the Project, Database and Git tool windows. OpenIDEA already registers an Agents tool window with a badge and task list.

## Decision
Add an Active section to the existing Agents window instead of a new tool window. The section reads running sessions in place and never creates task records.

## Consequences
No new navigation concept. Import and Fork stay as they are. Edits to three upstream files are required and listed as touchpoints.
