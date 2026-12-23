# TA05, round 3: the owner said yes. Now make the parts every class will share.

All coming classes (the revision class AR, then all of Module B) are made in the style of your refined clip. Before
the first one, do two things in one bundle. Start from your own r2
(Drive `CAIIB/_gemini/stage_kit/reference/TA05_r2.zip`). First read the skill `caiib-class-visual-direction` v3
(Drive `CAIIB/_gemini/stage_kit/SKILL_class_visual_direction.md`), section "Which look?".

## 1. The clip again, with the owner's four fixes
1. **Brighter, more varied, with people.** The forex counter in the morning with a customer and an officer who act;
   other places for the other acts. Only one or two scenes stay at night.
2. **No half-empty screen.** The idea stands large in the middle, from the first second of every act.
3. **The calculator shows one number at a time**, like a real basic one: 85.6, then still 85.6 after ×, then 1.01625,
   then after ÷ the running result 86.991, then 1.01125, then after = 86.0232 at 86.84 s, not before. The whole sum is written beside it on
   paper, never in the display.
4. **No label under 32 px** (calculator keys 22 px). If it does not fit, say it with fewer words or draw it.

Keep what the students loved: the NOT QUITE stamp, both balances, the borrow and change-back loop with the closing door, the
gold-over-teal fraction, the bridge step 1 + 0.01625, the four cards.

## 2. The shared parts, as separate files in `TA05/room/`
The clip itself must use them, so that we see they work. Plain JavaScript and SVG, everything a pure function of the time `t`, no
CSS animation, no random without a seed.
- `tokens.js`: colours, text sizes, easing.
- `caption.js`: the caption pill (`#cap-pill`) from `words.json`, with the step-aside.
- `countdown.js`: the brass ring with the seconds left.
- `calculator.js`: given the keys with their times, it lights the keys and shows the right number by itself; display with
  `data-calc-display` and `data-typed`, keys with `data-calc-key`.
- `people.js`: a small family of drawn people (officer, customer, exporter, manager; different ages, women and men, Indian),
  with a few poses: talks, points, hands something over, thinks, worries, is glad. The same style as your rooms.
- `places.js`: at least six places as backgrounds with day, evening and night light: branch counter, manager's
  cabin, treasury room, factory yard, port, home table.
- `props.js`: balance, vault door, paper that is written on, bar that breaks into parts, timeline, arrows on which money moves,
  mind map that grows.
- `README.md`: one example line of code for each part.

Set `"look": "room"` in `stage.json`, and add `data/ta05_words.json`, `data/ta05_captions.js`, `data/ta05_beats.json`. Run the preflight
kit until it passes. A shared part must be easy to change: a class director uses it, adds his own drawing, and never has
to fight it.

**How to send it:** `TA05_r3.zip` into `CAIIB/_gemini/stage_outbox/`, no audio, no video, no fonts.
**Your answer here:** ten lines at most: what a class director must know about the parts, and what you would still
make better.
