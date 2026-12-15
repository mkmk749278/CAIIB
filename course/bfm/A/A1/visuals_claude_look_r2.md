# A01 r2 · Claude's own look (gate stills, 20 frames into lines; 2026-12-15)

Gate PASS after one fix by Claude: the `kit/flow` import had lost `makeFlow` and `Timeline` (14 TypeScript errors).
The 5-zone contract holds in every still: no stamp, note or callout on a card, the dock clean, captions alone.
What is still wrong is **size and fill**, the owner's r7 complaint ("they need to look deep to understand"):

1. **Zone 3 is half empty almost everywhere.** Cards sit in the top third of the stage at about 600 × 200 px and
   the lower 300 px stay bare (N001, N011, N017, N024, N029, N034, N043, N049a, N056, N062, N067a, N073, N076,
   N076f, N076l, N076r, N076x, N080a). Rule: the idea being spoken fills at least half the page. Grow the one
   live object (rate board, ladder, flow diagram, deal table, calculator) to fill zone 3 (about 1500 × 560) and
   centre it vertically; card body text 64–72 px, the key number 96+ px.
2. **Empty cards** (rule "No empty cards"): N062 TRAP · UNPAID EXPORT BILL is a big red box with two lines in its
   top corner; N076f EXPORTER · $40,000 BILL is an empty box waiting for its sum. A card appears with its text and
   is sized to it.
3. **N005 rate board**: the two ellipses run through the digits of 85.6337 / 85.5054 and 85.3573 / 85.2719. Draw the
   rings around the pairs with clear margin (or a bracket beside them), never across a digit.
4. **Tags that wrap to two lines**: "INTERBANK MARKET (ILLUSTRATIVE)", "EXPORTER CANCEL (ON/AFTER DUE)",
   "IMPORTER CANCEL (ON/AFTER DUE)". Shorten to fit one line ("INTERBANK · ILLUSTRATIVE", "EXPORTER CANCELS",
   "IMPORTER CANCELS") or widen the card.
5. **N024 interbank card**: "USD/INR 85.40 / 85.42" breaks after "/". Keep a rate pair on one line, big (96 px).
6. **N029 / N034**: a lone "Interbank (bid / ask) 85.40 / 85.42" strip floats beside the timing card with nothing
   linking it; make it part of the ladder or drop it.
7. Pause bar text: checked, the longest of the 44 questions (50 characters) fits on one line. No change.
8. Handwritten notes in zone 2 must be FT.hand ≥ 80 px and at most 4 words (check every `B()` note text).

Machine checks on the render follow below in the fix list.
