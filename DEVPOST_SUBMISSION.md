# Kiroween 2026 — Devpost submission package

Repo: https://github.com/dustdustpy/kiroween-gravekeeper
Live: https://dustdustpy.github.io/kiroween-gravekeeper/
Challenge: 31667 · deadline Dec 5, 2026 05:00 GMT+7
Form: https://devpost.com/software/new?challenge_id=31667

## Title
Gravekeeper

## Tagline
A haunted graveyard where dead code waits to be resurrected as a Kiro spec.

## Inspiration
Every repo has a graveyard: the helper you deleted, the module you rewrote three times, the half-finished
feature that never shipped. Git forgets why. Gravekeeper makes that memory physical — a foggy cemetery
where each tombstone is a dead feature, and the only way to bring one back is to write a real spec for it.

## What it does
- Renders a canvas graveyard with drifting fog, flickering candles and haunted typography.
- Each tombstone is a dead-code entry: name, cause of death, date, epitaph.
- Click a grave → **Resurrect as spec** generates a Kiro-style spec (requirements / design / tasks)
  from that entry and offers it as a copyable markdown block.
- Everything persists in `localStorage`; no backend, no accounts, no dependencies.
- Respects `prefers-reduced-motion` — fog and candle animation stop, layout stays intact.

## How we built it
Vanilla HTML/CSS/JS. One canvas for fog (layered radial gradients + noise drift), CSS for the
candle glow and stone texture, a small state module over `localStorage`, and a spec generator that
maps a grave's fields into the `.kiro/specs` shape used by Kiro (requirements → user stories with
acceptance criteria, design → architecture notes, tasks → ordered checklist).

The repo ships a real `.kiro/` folder at the root:
- `.kiro/steering/product.md`
- `.kiro/specs/gravekeeper/requirements.md`
- `.kiro/specs/gravekeeper/design.md`
- `.kiro/specs/gravekeeper/tasks.md`

## Challenges we ran into
- Keeping the fog cheap: full-canvas `drawImage` per frame dropped mobile to ~20fps, so the fog is
  pre-rendered to an offscreen canvas and scrolled instead of recomputed.
- Making generated specs actually useful rather than templated filler — the generator has to infer
  actors and acceptance criteria from the grave's cause-of-death text.
- Accessibility on a deliberately spooky UI: keyboard-navigable graves, visible focus rings, and a
  motion toggle that is honoured from first paint.

## Accomplishments we're proud of
- Zero dependencies, ~24 KB of JS+CSS, works offline after first load.
- The spec output is directly droppable into a Kiro workspace.
- It reads as a place, not a form: you walk the graveyard, you don't fill a table.

## What we learned
Constraints make atmosphere. Every visual decision had to survive "does this cost a frame?" —
which is also how good specs get written: cut until only the load-bearing parts remain.

## What's next
- Import from `git log --diff-filter=D` to auto-populate graves from real deleted files.
- Share a graveyard as a URL fragment.
- Optional Kiro API hook to open the generated spec directly in a workspace.

## Built with
html, css, javascript, canvas, localstorage, kiro, github-pages

## Links
- Try it: https://dustdustpy.github.io/kiroween-gravekeeper/
- Code: https://github.com/dustdustpy/kiroween-gravekeeper

## Image gallery (order matters: first = thumbnail)
1. `C:\OpenClaw\workspace\projects\gravekeeper\shots\desktop-1440x900.png` (1440×900)
2. `C:\OpenClaw\workspace\projects\gravekeeper\shots\mobile-390x844.png` (390×844)

## Video (optional)
`C:\OpenClaw\workspace\projects\gravekeeper\shots\gravekeeper-demo.mp4` (~1.5 MB)

## Blocker note
Devpost is behind a Cloudflare interactive challenge for this IP (`42.114.127.249`); automated
headless/headed Edge and the openclaw browser profile all land on "Just a moment…" (403).
Per operator instruction: no 2captcha, no extension — operator clears it manually.
