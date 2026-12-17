# Spec-driven development workflow

```mermaid
flowchart LR
  A[Idea] --> B[spec.md]
  B --> C{Review}
  C -- changes --> B
  C -- accepted --> D[plan.md]
  D --> E[tasks.md]
  E --> F[GitHub issues]
  F --> G[Implementation + tests]
  G --> H{Acceptance scenarios pass?}
  H -- no --> G
  H -- yes --> I[Merge + update status]
```

## Artifacts

Each feature has a folder `docs/kalut/specs/NNN-name/`:

- **`spec.md`** describes the *what* and *why*: user stories, functional and non-functional requirements, acceptance scenarios, out of scope, and open questions. It names no implementation details beyond constraints.
- **`plan.md`** describes the *how*: affected crates and files, data flow, risks, measurement plan and test strategy.
- **`tasks.md`** is an ordered checklist of issue-sized tasks, each with an id (`T001`), a dependency note and a link to the requirement it satisfies.

## Rules

1. Requirements are numbered (`FR-001`, `NFR-001`) and referenced from tasks and tests.
2. A task is small enough for one pull request and has a verifiable outcome.
3. Pull requests link the task and the requirement ids they satisfy.
4. If implementation reveals that the spec is wrong, change the spec in the same pull request and say so.
5. Non-trivial technical choices are recorded as ADRs in [decisions/](decisions/).

## Definition of done

- All acceptance scenarios of the task pass, automated where practical.
- The English and Chinese catalog entries exist for new strings.
- Memory budget from the plan is measured and recorded in the pull request.
- The spec status and `tasks.md` checkboxes are updated.
- The upstream touchpoint list is updated if an upstream file was edited.
