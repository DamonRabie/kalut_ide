# Engineering constitution

These principles bind every spec, plan and pull request. A change that violates one needs an ADR that explains why.

1. **Specification before code.** No feature work starts without an accepted `spec.md`. Behaviour is defined by acceptance scenarios, not by the implementation.
2. **Memory is a feature.** Resident memory is budgeted and measured, never assumed. Data is loaded lazily, lists are virtualized, and caches are bounded. Any feature that adds a long-lived cache states its bound in its plan.
3. **Never copy user data.** Session transcripts and history written by other tools stay where those tools wrote them. Kalut reads them in place and never duplicates or deletes them.
4. **Safe by default with production data.** Database connections are read-only unless the user opts out, and result sets are limited by default.
5. **Sessions outlive windows.** Closing a window or quitting the UI never terminates a user's running process. Only an explicit user action does.
6. **Small, mergeable diff against upstream.** New behaviour lives in new crates and new `src/features/<name>/` folders. Edits to existing upstream files are kept minimal and listed in [upstream-sync.md](upstream-sync.md).
7. **Inherit the host's rules.** The upstream constraints in `PRODUCT.md` and `AGENTS.md` apply: keymap compatibility, an English and Chinese catalog entry for every user-visible string, design tokens instead of colour literals, and a stable action id for every operation.
8. **Every requirement is testable.** A requirement without an acceptance scenario is not a requirement.
9. **Secrets never appear in logs, specs, fixtures or issues.**
10. **Honest status.** Specs separate verified facts from assumptions. Open questions are listed and resolved before the plan is accepted.
