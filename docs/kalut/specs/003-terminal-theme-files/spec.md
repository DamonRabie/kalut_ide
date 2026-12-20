# 003 Terminal theme files

**Status:** Dropped

## Summary

Users can load terminal colour themes from a file so a theme used in another terminal can be reused.

## Requirements

- **FR-001** A theme file defines foreground, background, cursor, selection and the 16 ANSI colours.
- **FR-002** The user can import a theme file from settings; imported themes appear in the terminal theme picker.
- **FR-003** Themes apply live to open terminals without restart.
- **FR-004** Invalid files produce a clear error and leave the current theme unchanged.
- **NFR-001** Applying a theme does not allocate per-terminal caches that grow with scrollback.

## Acceptance scenarios

1. _Given_ a valid theme file, _when_ imported and selected, _then_ all open terminals change colours immediately.
2. _Given_ a malformed file, _when_ imported, _then_ an error is shown and no theme is added.
3. _Given_ a restart, _then_ the selected theme is retained.

## Out of scope

Changing the rendering engine. Right-to-left text already renders correctly in the upstream terminal; a regression test is added.

## Open questions

- Which theme file format(s) to support first. Candidates: a simple TOML or JSON of the fields above. The format used by the source terminal is not yet verified.
