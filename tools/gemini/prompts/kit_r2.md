# KIT r2: make the scene kit fill the stage (and A01 r5 on it)

Good work on r1. Everything compiled with one fix by Claude (RateLadder used `roll` without a prop; added
`roll?: boolean`, default true). The numbers on the sheet check out, the zones hold, and r4 is 848 lines on the kit.
Claude also fixed r4: timeline import is `./a01_lines.json` (not `./data/…`), `->` inside on-screen text is now `→`,
Q4 answer shows the calculator keys `84.60 × 0.9995 = 84.5577 × 10000`, and `<Audio>` only when `tl.voice` is set.

**Start from the files in this folder** (`stage_current.txt`, `KitSheet_current.txt`, `A01_current.txt`), not your
own r1 copies: they hold Claude's fixes. Look at the two frame sheets here before you change anything:
`kitsheet_r1.png` (every kit part, short and long, at frame 60 of its slot) and `a01_r4_stills.png` (20 stills of
A01 r4, each 20 frames into its line).

## What is wrong (seen on both sheets)

1. **Zone 3 is still half empty: the same fault as A01 r3.** On a 1080 frame zone 3 is 1680 × 614. Most cards are
   300–330 px tall and about 1380 px wide; one-line cards are worse: QuizCard Q3 / Q6 (~170 px), CalcStrip
   "85.40 × ? = ?" and "40,000 × ? = ?" (~150 px), TitleCard short (~240 px), RateBoard short (~200 px). "Height
   auto, centred" fixed the hollow boxes but left 300+ px of bare navy above and below. Fix in the kit, not per lesson:
   - every part fills **at least 85 % of zone 3's height (≥ 520 px) and ≥ 1500 px of its width**;
   - the part grows its **type and spacing** to fill, not an empty box: body 64–72 px, rows 80–110 px tall, key figures
     96–140 px, a lone question 72–84 px, a calculator strip's keys 96 px with 140 px result; few rows = bigger rows;
   - many rows (6-row table, 5-rung ladder, 4-option quiz) still fit, down to the 48 px floor, never clipped;
   - a card that is short on content gets a real second element from its props (the question's given data as a
     strip, the rule in a ribbon), never filler, never a hollow frame.
   Add a self-measure: render each sheet slot and check the card's box ≥ 520 × 1500; list the result in KIT_report.
2. **Card titles outside the card cross into zone 2.** At A01 N062 and N067a ("UNDO RULE vs THE UNPAID IMPORT
   TRAP") the CompareColumns title sits above the card at y ≈ 175–200 and collides with the handwritten note; at N005
   the board's "MONDAY COUNTER BOARD" header touches the top of zone 3. Every title goes **inside** its card, and the
   card keeps ≥ 24 px clear of zone 3's top and bottom edges.
3. **MindMap numbers twice**: "1. 1. Bank Side", "2. 2. TT vs Bill" (A01 N080a). The kit numbers the branch; the
   lesson's label must not (or the kit drops its own). One number only.
4. **Note lane: the last glyph is cut.** Caveat leans right; `clipPath: inset(…)` on the span clips the overhang even
   at 100 % ("Bank side onl", "Out means sel", "12-digit hero tota" on the sheets; some are mid-write, but the end
   overhang is cut for good). Give the span `paddingRight: 24` (and a little left) so the reveal box covers the tail.
5. **KitSheet LONG RateLadder: Bill Selling 85.63370 is wrong at five decimals.** 85.50542 × 1.0015 = 85.63368
   (from the 4-decimal 85.5054: 85.63366). Use 85.63368 or show four decimals (85.6337) like the lesson.

## What to deliver

- `KIT_stage` (the whole `video/src/kit/stage.tsx`), `KIT_sheet` (`video/src/KitSheet.tsx`), `KIT_report` (what
  changed, the fill self-measure per part), and `_inbox/gemini/A01/A01_visuals` = A01 r5 on the new kit (content
  unchanged apart from fault 3; keep every CAP rule, PAUSE and fix Claude made).
- Same rules as r1: imports only react, remotion, ./look, ./flow, ../theme; no Math.sin/cos, no state hooks; no text
  under 48 px, handwriting ≥ 80 px; straight quotes; nothing outside its zone; no answer before its pause ends.
- Then queue notify_claude as usual. Claude renders the sheet and A01 r5 and sends the sheet to the owner.
