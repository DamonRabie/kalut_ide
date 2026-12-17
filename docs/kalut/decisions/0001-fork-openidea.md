# ADR 0001: Fork OpenIDEA instead of rewriting

**Status:** Accepted

## Context
The product needs an IDE, terminals, a SQL client and session persistence. OpenIDEA already provides a Rust and Tauri core, terminal tabs with splits, Markdown and CSV views, a database module and an agents window.

## Decision
Fork OpenIDEA and add features in new crates and feature folders.

## Consequences
Fast start and a proven base. The fork must be kept mergeable, see upstream-sync.md. Upstream design constraints apply.
