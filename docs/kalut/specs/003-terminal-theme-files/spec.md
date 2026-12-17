# 003 Terminal theme files

**Status:** Specified · **Phase:** 2

## Summary
Users can load terminal colour themes from a file so a theme used in another terminal can be reused.

## Requirements
- **FR-001** A theme file defines foreground, background, cursor, selection and the 16 ANSI colours.
- **FR-002** The user can import a theme file from settings; imported themes appear in the terminal theme picker.
- **FR-003** Themes apply live to open terminals without restart.
- **FR-004** Invalid files produce a clear error and leave the current theme unchanged.
- **NFR-001** Applying a theme does not allocate per-terminal caches that grow with scrollback.

## Acceptance scenarios
1. *Given* a valid theme file, *when* imported and selected, *then* all open terminals change colours immediately.
2. *Given* a malformed file, *when* imported, *then* an error is shown and no theme is added.
3. *Given* a restart, *then* the selected theme is retained.

## Out of scope
Changing the rendering engine. Right-to-left text already renders correctly in the upstream terminal; a regression test is added.

## Open questions
- Which theme file format(s) to support first. Candidates: a simple TOML or JSON of the fields above. The format used by the source terminal is not yet verified.
