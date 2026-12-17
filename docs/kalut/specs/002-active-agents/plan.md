# Plan: active agents

## Decision
Extend the existing Agents tool window rather than add a new one. See [ADR 0002](../../decisions/0002-extend-agents-window.md).

## Findings
- `src/features/agents/index.ts` registers the `agents` tool window (right bar, movable icon, badge).
- `agent_external_sessions` in `crates/ide-host/src/ops/agent.rs` only reads transcripts from disk and creates nothing.
- Copying occurs only in `agent_import_session` and `agent_fork_session`.

## Approach
1. Add a read-only command `agent_active_sessions` in `ide-host`, fed by the session service from spec 001.
2. Add `active` state to the agents store next to `external`, refreshed by events from the service.
3. Render an Active section in `AgentsView.tsx`; row activation opens the editor tab.
4. State detection module with pluggable per-agent detectors.
5. Catalog entries in English and Chinese.

## Touchpoints
`src/features/agents/AgentsView.tsx`, `src/features/agents/store.ts`, `crates/ide-host/src/ops/agent.rs`. Detection logic in `crates/ide-sessions`.

## Risks
State detection is heuristic; ship `working` and `idle` first, `needs input` behind a per-agent detector.
