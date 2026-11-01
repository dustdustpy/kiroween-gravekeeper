# Design — Gravekeeper

## Shape of the thing
One static page. No framework, no build, no network calls. The whole app is
`index.html` + `styles.css` + `app.js`, roughly 20 KB before gzip.

```
gravekeeper/
├── index.html
├── assets/
│   ├── styles.css   # tokens, layout, tombstone shapes, motion
│   └── app.js       # state, render, spec generation, fog canvas
├── .kiro/
│   ├── steering/product.md
│   └── specs/gravekeeper/{requirements,design,tasks}.md
└── README.md
```

## State
Single `state` object: `graves[]`, `filter`, `query`, `resurrected`.
Persisted to `localStorage` under `gravekeeper.v1`; the resurrection counter
under `gravekeeper.v1.res`. On parse failure we fall back to the seed set rather
than showing an empty graveyard — a blank cemetery reads as a bug.

## Rendering
`render()` is a full re-render of the grid. At realistic sizes (tens of graves)
this is cheaper and simpler than diffing. Each tombstone is a `<button>` so
keyboard users get focus and Enter/Space for free.

Filters are composable: `visible()` applies cause filter, then a lowercase
substring match across name, module, cause, and epitaph.

## Motion
- **Fog:** canvas with ~24–90 radial-gradient blobs drifting upward; particle
  count scales with viewport width. Blur is in the gradient, not a CSS filter,
  which keeps it cheap on integrated GPUs.
- **Candles:** pure CSS keyframes on a pseudo-element.
- **Entrance:** tombstones rise with a per-index delay capped at 400 ms.
- Everything collapses under `prefers-reduced-motion: reduce`.

## Spec generation
`buildSpec(grave)` is a pure string builder. It emits a Markdown document with
four sections (why it died, problem, requirements, design sketch, tasks) and a
target path derived from a slug of the grave name. Keeping it pure means the
output is trivially testable and can be regenerated identically.

## Deliberate omissions
- No rich text or Markdown editor for epitaphs — plain text keeps the ritual fast.
- No import from git history — the story matters more than the diff.
- No server sync: the app is a personal artifact, and the repo is the artifact.
