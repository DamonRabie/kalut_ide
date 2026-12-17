# ADR 0005: ClickHouse defaults

**Status:** Accepted

## Context
Queries run against production-scale warehouses. Large results and unrestricted queries are the main risks for memory and safety.

## Decision
Default result limit is 1000 rows. New connections are read-only. Column metadata loads lazily.

## Consequences
Predictable memory and safe defaults. Users can raise the limit per console and opt out of read-only per connection.
