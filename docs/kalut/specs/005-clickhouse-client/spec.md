# 005 ClickHouse SQL client

**Status:** Specified · **Roadmap:** Later

## Summary

A memory-efficient ClickHouse query console and schema browser inside the existing Database tool window.

## Requirements

- **FR-001** Connect to ClickHouse over HTTP with host, port, user, password and starting database.
- **FR-002** The connection works when the starting database is any database the user can read, not only `default`.
- **FR-003** Browse databases, tables and views; load columns lazily when a table is expanded or needed for completion.
- **FR-004** Query consoles run as editor tabs and can be split with other tabs.
- **FR-005** The default result limit is **1000 rows**, adjustable per console.
- **FR-006** New connections are read-only by default (`readonly=1`); the user can opt out per connection.
- **FR-007** Results render in a virtualized grid; only visible rows are in the DOM.
- **FR-008** Cancelling a running query stops it on the server.
- **NFR-001** Total resident memory (main process plus web view) after a 10-minute browsing and querying session stays below 500 MB on a schema with 1,000+ tables. The target is to be confirmed by measurement.
- **NFR-002** Opening a connection and listing databases takes under 200 ms on a local tunnel.
- **NFR-003** No credentials in logs or crash reports.

## Acceptance scenarios

1. _Given_ valid credentials, _when_ Test Connection is pressed, _then_ the server version is shown.
2. _Given_ a schema with over 1,000 tables, _when_ the tree is expanded, _then_ only table names load, and columns load on demand.
3. _Given_ a query without LIMIT, _when_ run, _then_ at most 1000 rows are returned and the UI says so.
4. _Given_ a write statement on a read-only connection, _then_ the server rejects it and the error is shown.
5. _Given_ a 1000-row result, _when_ scrolled, _then_ memory stays within the budget and scrolling is smooth.

## Out of scope

Other databases, data editing, import and export beyond CSV of the current result.

## Measured baseline (backend only)

Against ClickHouse 25.8 through a local tunnel, with about 1,400 tables across 12 databases: connect 52 ms; list databases 32 ms; list all tables 147 ms; 1000-row sample about 210 ms; resident memory about 20 MB; preloading completion metadata for every table took 1.0 s and raised memory to about 38 MB. This is why FR-003 requires lazy loading. The web view and grid are not yet measured.

## Open questions

- Server-side memory per query cannot be read by a low-privilege account; use client-side measures.
