# Kalut IDE

A single native desktop workspace for code review, terminals, command-line coding agents, port forwards and ClickHouse queries, built on the [OpenIDEA](https://github.com/l0ng-ai/openidea) foundation (Rust core, Tauri web view).

> **Status:** specification phase. The feature specs in [`docs/kalut`](docs/kalut/README.md) are written; work follows the [roadmap](specs/roadmap.md), starting with the fork basics and port forwards.

See the [mission](specs/mission.md) and [tech stack](specs/tech-stack.md) for why Kalut exists and what it is built with.

## What it will add to OpenIDEA

| Capability           | Description                                                                                               | Spec                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Persistent sessions  | Terminals and agent sessions keep running when the window closes and are restored on launch               | [001](docs/kalut/specs/001-persistent-sessions/spec.md) |
| Active agents        | The Agents window lists live agent sessions; selecting one opens its tab, with no copying of session data | [002](docs/kalut/specs/002-active-agents/spec.md)       |
| Port forward manager | Add, start and stop port forwards from the UI                                                             | [004](docs/kalut/specs/004-port-forwards/spec.md)       |
| ClickHouse client    | Memory-efficient query console, 1000-row default limit, read-only by default                              | [005](docs/kalut/specs/005-clickhouse-client/spec.md)   |

Everything OpenIDEA already provides (editor, code review, Markdown and CSV views, terminal tabs with splits, right-to-left text) is kept.

## Architecture

```mermaid
flowchart LR
  UI[Desktop window<br/>Tauri + React] -->|client| SVC[Background session service]
  SVC --> T[Terminals and agents]
  SVC --> F[Port forwards]
  UI --> DB[ide-db: ClickHouse]
  UI --> AG[Agents window: Active section]
  AG -->|reads in place| FILES[(Agent session files)]
```

## Development approach

Kalut IDE follows spec-driven development: specification, plan, tasks, implementation. Start with [`docs/kalut/workflow.md`](docs/kalut/workflow.md) and the [engineering constitution](docs/kalut/constitution.md). Architecture decisions are in [`docs/kalut/decisions`](docs/kalut/decisions/).

## Relationship to OpenIDEA

Kalut IDE is a fork of [l0ng-ai/openidea](https://github.com/l0ng-ai/openidea) and follows it through scheduled merges, described in [`docs/kalut/upstream-sync.md`](docs/kalut/upstream-sync.md). Kalut IDE is not affiliated with or endorsed by the OpenIDEA project; changes are listed in [`MODIFICATIONS.md`](MODIFICATIONS.md). For building and running the base application, see the upstream [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`AGENTS.md`](AGENTS.md).

## License

Apache License 2.0, inherited from OpenIDEA. See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
