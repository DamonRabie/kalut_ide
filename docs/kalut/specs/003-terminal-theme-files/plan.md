# Plan: terminal theme files

Upstream themes are CSS design tokens (`src/styles/tokens.css`); the terminal is xterm.js with a PTY backend. Plan: add a parser module that maps a theme file to xterm theme options, a settings page entry to import files, and a store that persists imported themes in the user data directory. Add a regression test with right-to-left sample text. Touchpoint: terminal settings page only; the rest in `src/features/terminal-themes/`.
