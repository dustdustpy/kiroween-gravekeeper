# 🪦 Gravekeeper

**Kiroween 2026 — Costume Contest entry**

Gravekeeper is a haunted graveyard for your dead code. Paste a list of deprecated
functions, retired endpoints, or abandoned modules, and the app buries them as
tombstones in a foggy cemetery — each with an epitaph, a date of death, and a
cause. Select a grave and **Resurrect** it to generate a Kiro-ready spec that
brings the idea back to life.

## Why

Every codebase has a graveyard: the `legacy/` folder nobody opens, the OAuth
flow replaced twice, the cron job that ran on a server that no longer exists.
Gravekeeper makes that history visible, ceremonial, and — with one click —
actionable again.

## Stack

- Zero dependencies. Static HTML + CSS + vanilla JS.
- Canvas particle fog, CSS candle flicker, no build step.
- Data lives in `data/graveyard.json`; the UI degrades to an inline seed list
  when opened from `file://`.

## Run

```bash
python -m http.server 8080
# then open http://localhost:8080
```

## Built with Kiro

The spec in `.kiro/specs/gravekeeper/` is the source of truth: requirements,
design, and a task list that was executed in order. Steering notes live in
`.kiro/steering/product.md`.

## License

MIT
