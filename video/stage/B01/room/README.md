# OfficerOS Room Kit (`room/`)

Plain JavaScript + SVG shared parts. Every part is a pure function of time `t` (no CSS animation, no unseeded randomness). Load in order: `tokens.js`, then any parts you need, and prepend `RoomTokens.defsSvg()` to every SVG frame.

- **tokens.js** — Palette, phone-readable type sizes (`>= 32 px`, calc keys `22 px`), easing, seeded RNG, and `RoomTokens.defsSvg()` (warm wall/wood/brass/filled-card gradients, volumetric lamp cones, drop shadows).
- **caption.js** — High-contrast `#cap-pill` from caption cues, with top/bottom step-aside.
- **countdown.js** — Brass pause countdown ring showing exact seconds left.
- **calculator.js** — Real 12-digit basic calculator (one number at a time, lights keys, sets `data-calc-display`, `data-typed`, `data-calc-key`).
- **props.js** — Physical teaching props: `filledCard` (gold/teal/coral/dark), `goldPlate`, `balance` (specular brass beam with physical weights), `vaultDoor`, `growingCoin`, `flyingChip`, `paperNote`, `splitBar`, `moneyArrows` (self-drawing), `timeline`, `mindMap`.

## How a class uses these parts

The clean look (owner, 2026-12-23: "keep simple things on screen, they have to understand the concept"): plain dark background, one idea at a time.
Copy this folder into your own bundle as `<ID>/room/` and load it from there (a bundle must stand alone). From `props.js` use the cards, plate,
balance, bar, arrows, time line and mind map; `vaultDoor`, `flyingChip` and the caption pill stay unused unless they explain the idea.
Write any new picture the concept needs. A label is drawn only when its box is wide enough; a number is not on the screen, not even faint,
before the voice gives it.
