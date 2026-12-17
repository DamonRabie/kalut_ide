# Vision

## Problem

Day-to-day engineering work is spread across several tools: an IDE for code review and documents, terminals for command-line coding agents, a separate SQL client, and scripts that keep port forwards alive. Each tool has its own window, memory cost and lifecycle. Agent sessions are lost when a window closes, and a JVM-based SQL client can consume gigabytes of RAM.

## Product

Kalut IDE is one native desktop application, built on the OpenIDEA foundation (Rust core with a Tauri web view), that brings these workflows into a single window of tabs:

- Code review and editing, Markdown and CSV viewing and editing (inherited from OpenIDEA).
- Terminals as editor tabs, splittable with any other tab type (inherited).
- **Persistent sessions:** terminals and agent sessions survive closing the window.
- **Active agents:** a tool window listing live agent sessions; selecting one opens its tab.
- **Port forward manager:** define, start and stop forwards from the UI.
- **ClickHouse SQL client:** a memory-efficient query console and schema browser.

## Users

Engineers who run command-line coding agents and work against data warehouses and clusters from a laptop.

## Platforms

macOS first. Ubuntu later; specs avoid macOS-only assumptions where the cost is low.

## Roadmap

| Phase | Scope | Specs |
|---|---|---|
| 1 | Fork, upstream sync, persistent sessions, active agents | 000, 001, 002 |
| 2 | Terminal theme files | 003 |
| 3 | Port forward manager | 004 |
| 4 | ClickHouse SQL client | 005 |

## Non-goals

- Replacing the agents themselves or acting as a new agent runtime.
- Rewriting OpenIDEA features that already work (terminal tabs and splits, RTL text, Markdown and CSV views).
- Supporting databases other than ClickHouse in the first release.

## Evidence base

Decisions are grounded in an audit of the upstream code and in measurements. Key findings:

- Terminal state in the upstream app persists only tab name, working directory, shell and layout. Scrollback is not stored and running commands are not replayed. Local PTYs live in the app process and end when it quits.
- The upstream project already ships a background daemon with a session reattach mechanism, used today only for remote hosts.
- The upstream Agents tool window already provides the structure Kalut needs (movable tool window, badge, task list).
- The upstream database backend (`ide-db`) connected to a production-scale ClickHouse (25.8, 12 databases, about 1,400 tables) and ran sample queries within roughly 20 MB of resident memory, rising to about 38 MB when completion metadata for every table was preloaded. Measurements cover the backend only; the web view and result grid are measured in spec 005.
