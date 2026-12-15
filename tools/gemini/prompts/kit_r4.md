# KIT r4: finish the motion kit, fix what the student saw, A01 r7

KIT r3 works: keys press, numbers fly, rungs grow, the pen draws. Your own student review (COMPARE r1, in
`_gemini/handoff/COMPARE/`) set the direction, and the owner agrees: **Video 2's clean five-zone stage plus Video 1's
live pen and moving real-world scenes.** This round makes that true across a whole lesson. Start from the committed
files in this folder (`stage_current.txt`, `KitSheet_current.txt`, `A01_current.txt` = r6), and read
`claude_look_kit_r3.md` and, when present, `A01_fixlist_r6.md` (the machine checks of the r6 render) here.

**A01 is now voiced** (the owner's takes, raw, for testing; 24:29; `a01_lines.json` re-timed from them, so every
`S()` / `H()` moves with the voice). Watch the voiced r6 cut in Drive `CAIIB/BFM/A01/renders/` (the newest `r*_watch/`
parts) with sound, as the student, before you change anything: the voice now decides when each thing must appear.

## A. Wrong on screen (fix first: these would teach a student the wrong thing)
The screen must say what the voice says. Shorten, never change. A01 r6 still has:
1. **N017**: voice "five thousand dollars abroad **for his sister's medical treatment**"; screen says "for travel".
2. **N076n (past-exam Q1)**: the screen's four options and answer are a different question. Use the spoken ones:
   A "Collection bill → TT buying once $ reach Nostro", B "Unpaid LC import bill crystallised without flipping
   sides", C "FEDAI fixes the margin banks must charge", D "Booked forward beats the board rate". Answer (after the
   hold, N076o): "C — FEDAI says which rate for which deal; each bank sets its own margin".
3. **N076p (Q2)**: statement 2 is "Bill buying is the lowest rate on the board" (screen says "Bank sets margin").
   Statements: 1 "TT rates sit closer to the market than bill rates", 2 "Bill buying is the lowest rate on the
   board", 3 "Bill selling = ask + bill margin". Answer (N076q): "1 and 2 — 3 is the trap: bill selling builds on
   TT selling".
4. **New rule for every lesson**: before you deliver, read every quiz, case and card text against its line's spoken
   text in the timeline JSON (`a01_lines.json` `text`) and list in the report each card you checked. Same people,
   same amounts, same options, same order.

## B. The kit (Claude's look at the r3 reel, `claude_look_kit_r3.md`)
1. Pen marks never touch digits: ticks / crosses in a margin cell beside the row; circles round the whole row with
   ≥ 12 px clear; strike only on a wrong-answer word.
2. **CalcPress shows what is typed** (8 → 84 → 84. → 84.6 → 84.64, ×, 1.0015 typed the same way, result whole on
   "="). No rolling digits on the calculator.
3. LadderBuild: a rung not yet built shows its label and an empty value cell, no ghost numbers.
4. CounterScene: a drawn bank counter (desk, glass window, rate board on the wall, customer and officer figures),
   a real stack of notes that visibly grows / shrinks, the travelling pill on its own track (never over the names).
5. MoneyFlow: two rows (India side / abroad side), big nodes with icons (ship = goods, envelope = documents, ₹ / $ =
   money), thick animated arrows, step badges; no clipped labels; fill the card.
6. Zoom keeps content inside x 120–1800; **use zoom at most twice a lesson** (the student found zoom gimmicky).
7. TimelineScene: thicker track, larger nodes, bigger travelling bill.
8. **Module accents subtle**: header dot, tag and one thin accent line only; never change the rate colours (buy green,
   sell red, gold, blue).

## C. What bored the student (COMPARE r1 §2, §4, §6)
1. **No robotic row-cycling.** A highlight sits on the row the voice is naming now and moves only when the voice
   moves to another row (use the word timings). If no row is named, no row is lit. Never on a timer.
2. **No part on screen for more than ~45 s unchanged in kind.** Long stretches in r4/r6 (Bid/Ask box 1:42, five-row
   table 2:00, UNDO three-column box 3:14, four calculator screens in a row, six identical quiz boxes): break each
   into the picture the voice describes. When the voice says "picture a ladder", the ladder appears; when it tells
   the LC story (N069–N070), MoneyFlow shows it; the Nostro wait is a TimelineScene; the father / exporter is the
   CounterScene.
3. **Past-exam round (N076m–N076y) in mixed formats**: Q1 options on a card, Q2 statements as a checklist, Q3 the
   ladder with the rung lit after the hold, Q4 CalcPress, Q5 the TimelineScene, Q6 a BigNumber multiplier. Never two
   quiz boxes of the same look in a row.
4. **Signature metaphors per lesson** like Video 1's coat pockets and seesaw: give A01 two (for example: the counter
   as a two-way shop window "we buy low / we sell high"; the ladder as a real ladder with the market on the middle
   rung). Drawn in SVG inside zone 3, obeying zones and sizes.
5. Carry-over values fly visibly every time a number is reused (85.50542 into Bill Selling, 84.9365 into the total).

## D. Deliver
`KIT_stage`, `KIT_sheet` (update the reel slots to show B1–B7), `KIT_report` (per fix: what changed; the card-text
check list from A4; the longest time any one part stays on screen in A01 r7), and `_inbox/gemini/A01/A01_visuals`
= A01 r7. Same rules: imports react, remotion, ./look, ./flow, ../theme only; no Math.sin / cos / random, Date or
state hooks; text ≥ 48 px, handwriting ≥ 80 px; nothing outside its zone; no answer before its pause ends;
straight quotes; under ~1,200 lines for A01. Then notify_claude.
