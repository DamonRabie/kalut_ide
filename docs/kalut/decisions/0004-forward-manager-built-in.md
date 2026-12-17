# ADR 0004: Build the port forward manager into the app

**Status:** Accepted

## Context
Port forwards are currently managed by external scripts. Users need to add, start and stop them from the UI.

## Decision
Implement a built-in tool window and crate. Supervise processes through the session service so they outlive the window. Keep the feature minimal: add, start, stop, status.

## Consequences
One install, shared lifecycle with terminals. Not usable as a separate plugin. Dependencies, retries and imports are deferred.
