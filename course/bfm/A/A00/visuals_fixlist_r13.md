# A00c fix list · round 13 (from Claude, after the checks on r12)

## 1. Watch the cut first, as an audience (your main job this round)
r12 full cut (too big for your sandbox): https://drive.google.com/file/d/1Uq0PzJn8xAZgj2zGarlYMmuOIymnDY03/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r12_part00.mp4 (4.7 MB, from 0:00): https://drive.google.com/file/d/1InSE2NnzuI8gllzE1nWPuGimtaviFXhu/view
- r12_part01.mp4 (5.4 MB, from 3:00): https://drive.google.com/file/d/1-adgmrYBtup3SaXLQo_eFufjf4j7JMGP/view
- r12_part02.mp4 (4.9 MB, from 6:00): https://drive.google.com/file/d/1ExC-i-JpCNbNLNptQQ9-NjYb410uX1R8/view
- r12_part03.mp4 (5.7 MB, from 9:00): https://drive.google.com/file/d/1gEpPLuoh2OK8SaXFlWhItzCAYqFeCfNW/view
- r12_part04.mp4 (4.9 MB, from 12:00): https://drive.google.com/file/d/12K2PeyoXeTIBwUmvqFKXFfnWef9xSyby/view
- r12_part05.mp4 (5.9 MB, from 15:00): https://drive.google.com/file/d/1ZIhD8kHt2c8dzat8E9bos_YBbP3hQ4mf/view
- r12_part06.mp4 (5.5 MB, from 18:00): https://drive.google.com/file/d/1r2dHj7Jta84RBuuEnG1qEJRccexufR1K/view
- r12_part07.mp4 (5.2 MB, from 21:00): https://drive.google.com/file/d/1EkYcwsSSlQE7F5l084CnhGtQO9fBASOc/view
- r12_part08.mp4 (6.4 MB, from 24:00): https://drive.google.com/file/d/1BDEGIWPfletGvlcxWC9_bdXljeYpCcEe/view
- r12_part09.mp4 (6.4 MB, from 27:00): https://drive.google.com/file/d/13Lq2ZK2GgLcBiEh9_RIBqkxEc689oqAB/view
- r12_part10.mp4 (3.5 MB, from 30:00): https://drive.google.com/file/d/1RHPywYM74sf4kUnOHHbnFN4sSJm-yIge/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## 2. Machine checks on r12
- sentences where the picture did not move within 1.5 s: **0** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **0** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 0 | FAIL (1 issues) | A00c: 0 sizes under 48 px, 0 handwriting sizes under 80 px

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

## 2b. Claude's own look at r12 (machine checks all clean: keep every timing as it is)
r12 is the best cut so far: no hard cuts, every sentence moves, chips fixed, day cards bigger, faces bigger. What a
viewer would still notice:

1. **Things touching or hidden by the caption bar** (keep 24 px clear above the caption box, y ≈ 900 in 1080):
   the "2" on the Wed SPOT card (~11:00); the customer / exporter figure and its label (0:50, 6:40, 31:40: the label
   sits on the caption); the timeline bars and their labels (22:00, 23:00).
2. **Right edge**: the REFORM STEPS bar runs off the right edge (~22:00). 80 px margin everywhere.
3. **Overlaps left**: "today ₹ 85.65" box cut by the BUY $ pill (~17:30, reads "₹ 85.6"); the "✓ chapter 2" badge on top
   of the "MODULE A · CLASS 1" header (~11:00); "CAD: I…" handwriting touching the BUY $ pill (~17:32).
4. **Still half-empty pages** (your report said 68–83 % fill; these are under 35 %): the map card at ~11:00 sits small in
   the top-left with the rest empty (centre it, 1.5×); "UPPER TIER · WHOLESALE" card at ~5:40; the interest-rate card at
   ~18:00; the "merchant forward contract" card at ~14:20; the see-saw summary card at ~22:00 (the "more ₹ per $"
   card); the FUNDAMENTAL card has a big empty lower half (~17:30: fill it or shrink the box to its text).
5. **Homework at the end (~31:30, "without looking at this video, draw this map")**: the page is empty while the voice
   speaks about the map. Show the empty map frame (five blank branch boxes around the centre) so the viewer sees what
   to draw.
6. The counter: the officer's body is a small dome behind the counter; make the officer clearly visible above the
   counter (head and shoulders), like the customer.

Report how you checked the caption clearance and the right edge in every scene.

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
