# Mission

**Kalut IDE gives our AI and data infrastructure team one window for all of its daily work:** code, terminals, coding agents, and connections to remote clusters and databases.

## Problem

The team's work is spread across an IDE, terminals running coding agents, a separate SQL client, and scripts that keep port forwards alive. Each has its own window, memory cost and lifecycle, and a JVM-based SQL client can take gigabytes of RAM.

## Audience

| Who                                              | What they do                                                                              | What they need from Kalut                                                                         |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Primary: our AI and data infrastructure team** | Run command-line coding agents, and work from a Mac against remote clusters and databases | The terminal, agents, forwards and queries in one place                                           |
| Not a target yet: outside users                  |                                                                                           | The repository is public, but releases, support and user documentation for others are not planned |

## Success

A team member gets through a normal working day without opening a separate terminal app, SQL client or port-forward script.

Each feature is judged by one question: **which separate tool does this let the team close?** When two pieces of work compete, the one that replaces a tool the team opens every day goes first.

## Principles

The binding rules are in the [engineering constitution](../docs/kalut/constitution.md). Three matter most to the mission:

- **Stay close to upstream.** OpenIDEA provides most of the window. Kalut adds only what is missing, in a form that still merges.
- **Safe with production.** The team connects to real clusters and databases, so defaults are cautious and secrets are never logged.
- **Light.** One window must not cost more memory than the tools it replaces.

## Non-goals

- A new agent runtime, or a replacement for the agents themselves.
- Rewriting OpenIDEA features that already work, such as the editor, terminal tabs and splits, right-to-left text, and Markdown and CSV views.
- Databases other than ClickHouse in Kalut's own SQL work.
- Custom terminal theme files. This was specified as [003](../docs/kalut/specs/003-terminal-theme-files/spec.md), then dropped.
