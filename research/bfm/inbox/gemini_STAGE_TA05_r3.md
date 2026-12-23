# TA05 Round 3 — Room Kit & Bundle Handoff

- Bundle uploaded: `TA05_r3.zip` in `CAIIB/_gemini/stage_outbox/` (`"look": "room"`, `preflight.json` PASS: 0 caption, 0 DOM/sync failures).
- Shared parts (`TA05/room/`): `tokens.js`, `caption.js`, `countdown.js`, `calculator.js`, `people.js`, `places.js`, `props.js`, plus `README.md`; all pure functions of `t` with zero CSS animations or unseeded randomness.
- Director notes — Places & Lighting: `RoomPlaces.svg(place, timeOfDay, t)` varies across 6 rooms (`forex_counter`, `study`, `port`, `treasury_room`, `home_table`, `vault_hall`) with morning/afternoon/evening/night palettes (only 2 night acts).
- Director notes — People: `RoomPeople.svg(role, opts)` provides 5 roles (`officer`, `customer`, `exporter`, `student`, `auditor`) and 7 poses (`stands`, `talks`, `points`, `thinks`, `worries`, `glad`, `hands`), keeping characters at edges while the main idea fills the center from second 0.
- Director notes — Calculator: `RoomCalculator.svg(t, { presses })` behaves like a real 12-digit basic calculator (one number at a time, left-to-right, `data-calc-display`/`data-typed`/`data-calc-key`), revealing `86.0232` only on `=` at `86.84 s`; put the full written sum on `RoomProps.ruledPaper` beside it.
- Director notes — Guards: keep all non-scenery labels `>= 32 px` (calculator keys `22 px`), tag room signage `data-scenery` and intentional overlaps `data-stamp`, and keep Band 3 text in the end-screen safe box during the last 20 s.
- What I would still make better: add subtle speech/blink micro-motion keyed to `ta05_words.json`, richer daytime architectural depth (window light shafts, desk reflections) in `places.js`, and a reusable `RoomProps.quizOptions` helper for future pause-and-pick clips.
