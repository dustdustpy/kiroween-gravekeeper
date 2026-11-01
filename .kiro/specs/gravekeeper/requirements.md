# Requirements — Gravekeeper

## User stories

### R1 — Bury a dead module
**As** a developer cleaning up a codebase
**I want** to record a dead module with dates, cause, and an epitaph
**So that** the loss is documented somewhere a teammate will actually read.

Acceptance criteria
- R1.1 A grave requires a name; everything else is optional.
- R1.2 Saving a grave persists it locally and it appears in the graveyard immediately.
- R1.3 A grave records: name, module path, born date, died date, cause of death, epitaph.
- R1.4 Causes come from a fixed vocabulary with a `Mysterious` fallback.

### R2 — Wander the graveyard
- R2.1 Graves render as tombstones in a responsive grid.
- R2.2 The grid is searchable across name, module, cause, and epitaph.
- R2.3 Causes are filterable via chips; `All graves` resets the filter.
- R2.4 An empty result explains itself instead of showing a blank page.
- R2.5 Counters show total graves, distinct causes, and resurrection count.

### R3 — Read a grave
- R3.1 Selecting a tombstone opens a detail panel with the full record.
- R3.2 The panel can remove the grave, with the list updating immediately.

### R4 — Resurrect as a spec
- R4.1 Resurrect generates a Markdown spec: why it died, problem, numbered
  requirements, design sketch, tasks.
- R4.2 The spec names the target path `.kiro/specs/<slug>/requirements.md`.
- R4.3 The generated spec can be copied in one action, with visible confirmation.
- R4.4 Resurrecting increments the resurrected counter and marks the grave.

### R5 — Atmosphere without cost
- R5.1 Ambient fog and candle flicker run on canvas/CSS only; no assets, no network.
- R5.2 `prefers-reduced-motion: reduce` disables ambient animation.
- R5.3 The app is usable with keyboard only; dialogs trap focus natively.

### R6 — Constraints
- R6.1 No backend, no accounts, no third-party requests.
- R6.2 Works from `file://` and from a static host.
- R6.3 Data survives reload via `localStorage`; corrupt data falls back to the seed set.
