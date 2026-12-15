# KIT r3: real motion, so it feels like a live class, not slides

The owner approved the look of kit r2 (layout, zones, colours, sizes) and then asked the right question: "every video
looks the same as these sheets? won't students get bored… just letters changing at fixed places… where is the real
move, real motion, like a class?" Today the kit is a set of cards whose rows light up. That is the grammar; it is
not yet a class. This round adds the motion layer. Keep everything r2 got right (zones, fill, sizes, no clipping).

Start from the files in this folder (`stage_current.txt`, `KitSheet_current.txt`, `A01_current.txt`): they are the
committed r2 + A01 r5.

## 1. The teacher's pen (most important)
A class is a teacher drawing on the board while talking. Add a `Pen` layer every part supports:
- marks addressed by **content, not x/y**: `{at, target: 'row:TT Selling' | 'key:2' | 'col:1' | 'value:85.5054', kind}`
  with kinds `circle`, `underline`, `box`, `arrow` (from target to target), `tick`, `cross`, `strike` (strike out a
  wrong answer), `bracket` (group rows, with a 1–3 word hand label);
- drawn live, stroke by stroke (SVG path with `strokeDashoffset`, 10–20 frames, hand-drawn wobble from a fixed
  seed, not a perfect ellipse), landing on the **spoken word** (`W()` / word timings), staying until the part changes;
- never across digits: a circle goes round the whole row or value with padding (A01 r2 N005 fault).
- Every lesson sentence that names a thing on screen should get a pen mark or a row light; the pen is the default.

## 2. Things that move because the idea moves
Picture parts where the motion **is** the explanation, drawn in SVG, filling zone 3:
- `CounterScene`: a branch forex counter seen from the front: customer on one side, bank desk in the middle, the
  world (foreign bank / Nostro) on the other; currency notes or a SWIFT message **travel** IN or OUT along a path,
  the rupee stack grows or shrinks, the desk's rate tag flips BUY / SELL. Props: who, direction, amount, rate.
- `TimelineScene`: a time line (today → due date → late) where a bill or contract travels; events pop on it;
  "dollars arrive later" visibly slides past the due mark. For crystallisation, cancellation, transit periods.
- `LadderBuild`: the five rungs are **built** one by one from the interbank pair: the margin arrow grows, the rung
  slides into place, the value rolls in.
- `MoneyFlow`: two to four boxes (exporter, bank, foreign bank, importer) with animated flows of goods / documents
  / money, each flow a different style; step numbers appear as each flow runs.
- `CalcPress`: a calculator drawn on screen whose keys **press** (down/up, light) in the order spoken, the display
  rolling to each result (the IIBF basic calculator: + − × ÷ % √, 12 digits).

## 3. Moves between ideas (no more plain crossfades everywhere)
- **Carry-over**: when the next part uses a value from this one, that value **flies** to its new place (shared
  element by key, e.g. `carry: '85.5054'`): TT Selling's value lifts off the ladder and lands in the calculator.
- **Zoom in / zoom out**: a part can zoom into one row to explain it, then pull back (scale + translate of the whole
  part, eased, monotonic), at most once a minute.
- **Build, not swap**: a new card can grow out of the row that led to it.
- Crossfade stays for chapter changes only.

## 4. So two lessons never look alike
- each part has 2–3 **variants** of arrangement (side-by-side / stacked / spotlight) chosen by a prop, so a lesson
  is not the same card layout 40 times;
- a lesson's own **signature scene** (one or two per lesson, written in the lesson file inside zone 3, may use free
  SVG and its own motion, still obeying zones and sizes);
- a per-module **accent** (A gold, B teal, C violet, D coral) on top of the shared navy;
- the rule: no part repeats in the same variant for more than two scenes in a row.

## 5. Proof in motion
- `KitSheet` r3: keep the 24 slots, add a **motion reel**: 8 slots of 6 s each showing the pen marks, the five
  picture parts, carry-over, zoom and build. The owner judges this in motion.
- `A01` r6 on the r3 kit: use the pen on every sentence that names a thing; CounterScene for the father / exporter
  (N008–N015), LadderBuild for N021–N034, CalcPress for every key-press line, TimelineScene for the unpaid export
  bill (N057–N066), carry-over from ladder to calculator in the four-step exam sum; no part in the same variant more
  than twice in a row. Also fix: N062 / N067a three-column CompareColumns clips its bottom pill ("Which rate?",
  "TT Selling"); "MONDAY COUNTER BOARD" wraps onto the first row (one line, or shorter: "MONDAY BOARD").

## Rules (unchanged)
Imports only react, remotion, ./look, ./flow, ../theme; motion from the frame only (no Math.sin / cos sway, no state
hooks, no Math.random: seeded wobble from the mark's index); no text under 48 px, handwriting ≥ 80 px; nothing
outside its zone; no answer before its pause ends; straight quotes. Deliver `KIT_stage`, `KIT_sheet`, `KIT_report`
(per part: what moves and on which beat) and `_inbox/gemini/A01/A01_visuals` (r6), then notify_claude.
