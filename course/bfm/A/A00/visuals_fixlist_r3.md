# A00c fix list · round 4 (from Claude, after the checks on r3)

## 1. Watch the cut first, as an audience (your main job this round)
r3 full cut (too big for your sandbox): https://drive.google.com/file/d/10qIfKxyS7I_TU08QtSOkdQktYuE5r6vH/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r3_part00.mp4 (2.1 MB, from 0:00): https://drive.google.com/file/d/1pYy82DOqeyIw9dLB4YB2E2BPuIGh_kuP/view
- r3_part01.mp4 (1.8 MB, from 3:00): https://drive.google.com/file/d/1UorjNKDKTFKNF0S0aGD9Ucbb-HGDiH3Z/view
- r3_part02.mp4 (1.9 MB, from 6:00): https://drive.google.com/file/d/186FH33DACsGgB8m0g9tQ359ZE0H758I0/view
- r3_part03.mp4 (1.9 MB, from 9:00): https://drive.google.com/file/d/1o-it57wfNJLksJBkx76nsHV715TLPM8Q/view
- r3_part04.mp4 (1.9 MB, from 12:00): https://drive.google.com/file/d/1a4zF764BlwmIYFBrvBdXsj9k8txkLp8Q/view
- r3_part05.mp4 (2.0 MB, from 15:00): https://drive.google.com/file/d/1OCQBsBrQ87Q8gH17yVWe0vtcVfbxQUOM/view
- r3_part06.mp4 (2.0 MB, from 18:00): https://drive.google.com/file/d/1kJlQY_jtruy9TM1nu0lePQdl1EwbpXSQ/view
- r3_part07.mp4 (1.9 MB, from 21:00): https://drive.google.com/file/d/1AcoE2oeOkl9FcGaorhWprYQ-lyjb5eRF/view
- r3_part08.mp4 (2.1 MB, from 24:00): https://drive.google.com/file/d/1VROOA1Azs6GLvHqqns2engrxIeK6tw81/view
- r3_part09.mp4 (1.8 MB, from 27:00): https://drive.google.com/file/d/15o1uopUstPQyI41aRr4n8Ue6KCFnwK1x/view
- r3_part10.mp4 (1.2 MB, from 30:00): https://drive.google.com/file/d/1h6qomU1tAMIs1W7ZFb02bbOsNXxN6EkK/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## Claude's own look at r3 (fix these too)
Big step: sentences with no beat 89 → 4, still stretches 18 → 3, frozen 0; the r2 overlaps (pocket cards, the 1993 chip,
value-date cards) are fixed. One new kind of fault, seen several times:
- **The handwritten top note writes over the old note before the old one has faded** (text over text): e.g. ~26:50
  "sinc…" over "RBI until 2018 · FBIL since 10 Jul", and ~31:30 "redr…" over "next forex-sums classes". Rule for every
  top note: the old note is fully gone (or moved out of the way) before the next one starts writing. Check all of them.
- Fix the 4 sentences and 3 still stretches listed below.
- The 0.8 s silence at 14:38 is a planned pause: leave it.
If after this you watch every part and find nothing a viewer would notice, say PASS.

## 2. Machine checks on r3
- sentences where the picture did not move within 1.5 s: **4** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **3** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 4 | FAIL (1 issues)

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N042**: 6:07.9 "The foreign money itself and three pockets…"
- **N033**: 6:20.3 "Price first. The exchange rate is simply…"
- **N093**: 15:54.3 "Sudden, go forward.…"
- **N161**: 29:56.0 "Branch two. What is its price and…"

### Still stretches over 6 s

- 6:19.0–6:25.0 (N033)
- 21:28.0–21:34.0 (N112d)
- 24:05.0–24:11.0 (N136)

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
