# OfficerOS Room Kit (`room/`)

Plain JavaScript + SVG shared parts. Every part is a pure function of time `t` (no CSS animation, no unseeded randomness). Load in order: `tokens.js`, then any parts you need, and prepend `RoomTokens.defsSvg()` to every SVG frame.

- **tokens.js** — Palette, phone-readable type sizes (`>= 32 px`, calc keys `22 px`), easing, seeded RNG, and `RoomTokens.defsSvg()` (warm wall/wood/brass/filled-card gradients, volumetric lamp cones, drop shadows).
- **caption.js** — High-contrast `#cap-pill` from caption cues, with top/bottom step-aside.
- **countdown.js** — Brass pause countdown ring showing exact seconds left.
- **calculator.js** — Real 12-digit basic calculator (one number at a time, lights keys, sets `data-calc-display`, `data-typed`, `data-calc-key`).
- **people.js** — Detailed Indian characters (`officer`, `customer`, `exporter`, `manager`) in `size: 'big'` (~half screen height) or `'small'`, with story-acting poses (`asks`, `shakes`, `runs`, `blocked`, `talks`, `points`, `hands`, `thinks`, `worries`, `glad`), clothing folds, rim light, and articulated hands.
- **places.js** — Six architectural rooms (`branch_counter`, `managers_cabin`, `treasury_room`, `factory_yard`, `port`, `home_table`) in `day`, `evening`, or `night` light with foreground/background depth and lamp/sun cones.
- **props.js** — Physical teaching props: `filledCard` (gold/teal/coral/dark), `goldPlate`, `balance` (specular brass beam with physical weights), `vaultDoor`, `growingCoin`, `flyingChip`, `paperNote`, `splitBar`, `moneyArrows` (self-drawing), `timeline`, `mindMap`.

## How a class uses these parts

Copy this folder into your own bundle as `<ID>/room/` and load it from there (a bundle must stand alone). Change what your class needs:
new people, places and props are welcome, and the look of one class need not be the look of the next. Three things we learned in the test clip:
a person has a full cap of hair (check your own frames, not only the code); a label is drawn only when its box is wide enough; a number
is not on the screen, not even faint, before the voice gives it.
