# Focus Timer release notes

Focus Timer is a fictional practice app. These notes are for your release check only; nothing is published to an app store.

## 1.0.1 (2026-12-17)
- T01: Layout - changed `.app` from `width: 420px` to `width: 100%; max-width: 420px` in index.html, so the page no longer scrolls sideways at 360 px.
- T02: Touch targets - gave the Start, Pause and Reset buttons `min-height: 48px; min-width: 48px` in index.html.
- T03: Labels - added a visible label "Minutes (1 to 60)" tied to the minutes field in index.html.
- T06: Reset - `reset()` in app.js now redraws the display with the chosen time (for example 02:00) instead of leaving the old countdown on screen.
- T09: Saved count - `tick()` in app.js now saves the completed-session count under `STORAGE_KEY`, the same key it is read from, so the count survives a reload.
- Version number changed to 1.0.1 (`APP_VERSION` in app.js); T10 re-checked and the version line still matches.

## 1.0.0
- First practice build: countdown, pause, reset and a count of completed sessions.
