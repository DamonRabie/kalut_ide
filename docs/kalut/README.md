# Kalut IDE: engineering documentation

Kalut IDE is developed spec-first. Every change starts as a written specification, is turned into a technical plan and a task list, and only then is implemented.

| Document | Purpose |
|---|---|
| [constitution.md](constitution.md) | Non-negotiable engineering principles |
| [workflow.md](workflow.md) | The spec-driven development loop and definition of done |
| [vision.md](vision.md) | Product vision, users, scope and roadmap |
| [upstream-sync.md](upstream-sync.md) | How the fork follows OpenIDEA |
| [decisions/](decisions/) | Architecture decision records (ADRs) |
| [specs/](specs/) | One folder per feature: `spec.md`, `plan.md`, `tasks.md` |

## Feature index

| ID | Feature | Phase | Status |
|---|---|---|---|
| [000](specs/000-fork-and-upstream-sync/spec.md) | Fork and upstream sync | 1 | Specified |
| [001](specs/001-persistent-sessions/spec.md) | Persistent terminal and agent sessions | 1 | Specified |
| [002](specs/002-active-agents/spec.md) | Active agents in the Agents window | 1 | Specified |
| [003](specs/003-terminal-theme-files/spec.md) | Terminal theme files | 2 | Specified |
| [004](specs/004-port-forwards/spec.md) | Port forward manager | 3 | Specified |
| [005](specs/005-clickhouse-client/spec.md) | ClickHouse SQL client | 4 | Specified |

Status values: Draft, Specified (spec reviewed), Planned (plan and tasks ready), In progress, Done.
