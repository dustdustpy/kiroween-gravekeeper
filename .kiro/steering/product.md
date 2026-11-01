# Product steering — Gravekeeper

## What this is
A single-page, offline-first web app that turns a repository's dead code into a
browsable graveyard, then drafts a Kiro spec to resurrect the parts worth saving.

## Who it is for
Developers doing cleanup, hand-offs, or archaeology on a codebase that has been
alive for years. They need a lightweight ritual, not another dashboard.

## Product principles
1. **Ceremony over dashboards.** The metaphor (graves, epitaphs, candles) carries the
   information; no chart junk.
2. **Zero backend.** Everything lives in the browser. No accounts, no telemetry.
3. **One useful action.** The only conversion that matters is "resurrect into a spec".
4. **Restraint in motion.** Ambient animation must never cost readability; respect
   `prefers-reduced-motion`.
5. **Kiro-native output.** Generated text drops straight into `.kiro/specs/<name>/`.

## Voice
Dry, warm, slightly morbid. Never cute. Epitaphs are short enough to read on a
tombstone at a glance.
