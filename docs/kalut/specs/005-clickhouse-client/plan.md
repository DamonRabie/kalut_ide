# Plan: ClickHouse client

Reuse the upstream `ide-db` ClickHouse backend and Database tool window. Changes:
1. Default result limit: `maxRows` in `src/features/database/store.ts` changes from 500 to 1000.
2. Read-only default: set `readonly=1` on new ClickHouse sources.
3. Connection test: do not require listing databases in the starting database.
4. Replace eager completion metadata load with on-demand column load and a bounded cache.
5. Add a memory benchmark (backend and web view) to CI as an ignored, manually run test.

Touchpoints: `src/features/database/store.ts`, `crates/ide-db` ClickHouse module. See [ADR 0005](../../decisions/0005-clickhouse-defaults.md).
