# OfficerOS Room Kit (`room/`)

Plain JavaScript + SVG shared parts. Every part is a pure function of time `t` (no CSS animation, no unseeded randomness). Load in order: `tokens.js`, then any parts you need.

- **tokens.js** — Palette, phone-readable type sizes (`>= 32 px`, calc keys `22 px`), easing, seeded RNG:
  `const { PALETTE, TYPE, step } = window.RoomTokens;`
- **caption.js** — High-contrast `#cap-pill` from `words.json` or caption cues, with top/bottom step-aside:
  `RoomCaption.render(t, window.TA05_CAPTIONS, { position: t >= 115 ? 'top' : 'bottom' });`
- **countdown.js** — Brass pause countdown ring showing exact seconds left:
  `svg += RoomCountdown.svg(t, { start: 76.84, end: 86.84, cx: 1090, cy: 118, r: 44 });`
- **calculator.js** — Real 12-digit basic calculator (one number at a time, lights keys, sets `data-calc-display`, `data-typed`, `data-calc-key`):
  `svg += RoomCalculator.svg(t, { x: 860, y: 170, presses: [{ t: 69.32, k: '8' }, { t: 70.44, k: '×' }] });`
- **people.js** — Drawn Indian characters (`officer`, `customer`, `exporter`, `manager`) with poses (`talks`, `points`, `hands`, `thinks`, `worries`, `glad`):
  `svg += RoomPeople.svg('officer', { x: 140, y: 600, pose: 'points', t });`
- **places.js** — Six architectural rooms (`branch_counter`, `managers_cabin`, `treasury_room`, `factory_yard`, `port`, `home_table`) in `day`, `evening`, or `night` light:
  `svg += RoomPlaces.svg('branch_counter', 'day', t);`
- **props.js** — Physical teaching props (`balance`, `vaultDoor`, `paperNote`, `splitBar`, `timeline`, `moneyArrows`, `mindMap`):
  `svg += RoomProps.balance({ cx: 640, cy: 340, tiltDeg: -10, leftLabel: '₹ 6.5%', rightLabel: '$ 4.5%' });`
