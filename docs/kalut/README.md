# Kalut IDE: engineering documentation

Kalut IDE is developed spec-first. Every change starts as a written specification, is turned into a technical plan and a task list, and only then is implemented.

| Document                                                                                                      | Purpose                                                  |
| ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [constitution.md](constitution.md)                                                                            | Non-negotiable engineering principles                    |
| [workflow.md](workflow.md)                                                                                    | The spec-driven development loop and definition of done  |
| [Mission](../../specs/mission.md), [tech stack](../../specs/tech-stack.md), [roadmap](../../specs/roadmap.md) | Why, with what, and in which order                       |
| [upstream-sync.md](upstream-sync.md)                                                                          | How the fork follows OpenIDEA                            |
| [decisions/](decisions/)                                                                                      | Architecture decision records (ADRs)                     |
| [specs/](specs/)                                                                                              | One folder per feature: `spec.md`, `plan.md`, `tasks.md` |

## Feature index

| ID                                              | Feature                                | Roadmap | Status                   |
| ----------------------------------------------- | -------------------------------------- | ------- | ------------------------ |
| [000](specs/000-fork-and-upstream-sync/spec.md) | Fork and upstream sync                 | Stage A | In progress              |
| [001](specs/001-persistent-sessions/spec.md)    | Persistent terminal and agent sessions | Later   | Specified                |
| [002](specs/002-active-agents/spec.md)          | Active agents in the Agents window     | Later   | Specified                |
| [003](specs/003-terminal-theme-files/spec.md)   | Terminal theme files                   | None    | Dropped                  |
| [004](specs/004-port-forwards/spec.md)          | Port forward manager                   | Stage B | Specified, to be amended |
| [005](specs/005-clickhouse-client/spec.md)      | ClickHouse SQL client                  | Later   | Specified                |

Status values: Draft, Specified (spec reviewed), Planned (plan and tasks ready), In progress, Done, Dropped.
