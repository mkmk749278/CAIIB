# A00c fix list · round 5 (from Claude, after the checks on r4)

## 1. Watch the cut first, as an audience (your main job this round)
r4 full cut (too big for your sandbox): https://drive.google.com/file/d/18Je3Waqy-dwVe7scj8-qHZTmcpX15fF4/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r4_part00.mp4 (3.1 MB, from 0:00): https://drive.google.com/file/d/1wVV15032Rt9t3dp8lmza7l3uDWmdH_8A/view
- r4_part01.mp4 (2.9 MB, from 3:00): https://drive.google.com/file/d/1srcaMAnWcK-p352FzWb-S0sP1c3c3TDp/view
- r4_part02.mp4 (2.9 MB, from 6:00): https://drive.google.com/file/d/1jg_8nyXN3KS2WLJQUnI6xmAfcj5rNyO2/view
- r4_part03.mp4 (2.9 MB, from 9:00): https://drive.google.com/file/d/1ZYdIWOHQcputQNkOREhSwWmiyVScJ4Nk/view
- r4_part04.mp4 (2.7 MB, from 12:00): https://drive.google.com/file/d/1AREV0_N1cMduknkxyg9TBKAd0HLqmf7w/view
- r4_part05.mp4 (3.1 MB, from 15:00): https://drive.google.com/file/d/1R3fwfVYXYGDQtoi4CVTr0P4oPWqcchHe/view
- r4_part06.mp4 (3.0 MB, from 18:00): https://drive.google.com/file/d/1lyJLGUqoyzeMfMGuOw3EGMS9KH0Aircq/view
- r4_part07.mp4 (3.0 MB, from 21:00): https://drive.google.com/file/d/1_IgLFuMxt6IyGCSgkKiBP_UG1WdOng-2/view
- r4_part08.mp4 (3.3 MB, from 24:00): https://drive.google.com/file/d/162C4TnbVMHRptpJZQC24m1B69XNdky1D/view
- r4_part09.mp4 (2.8 MB, from 27:00): https://drive.google.com/file/d/1YvljHYq6gxCBIqycsBRPBsmysNhrWrtB/view
- r4_part10.mp4 (1.9 MB, from 30:00): https://drive.google.com/file/d/1t9Qd7OYwY_38-usPiQ-7THgwlIuWYmJ5/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## Claude's own look at r4 (fix these; this should be the last round)
Excellent round: the top notes no longer write over each other, the pause cards are clear, the N083 note is right now
(checked against the script), the machine checks are nearly clean. Left:
- **~25:50 chapter 5 recap map (zoomed-in map):** the right branch "Why rates move" runs off the right edge of the
  screen: "economy · plumbing · mo…" is cut, "PPP · forward discount" touches the edge. Keep every word inside the frame
  (a 60 px margin) at this zoom: shrink the zoom or move the map left.
- **~31:10 mixed round:** a faint top note "4–5: ready · fewer: rewatch tonight" ghosts above the same words in the chip:
  show it once.
- **~23:20 and ~31:05:** the pause card and a chip under it repeat the same question word for word: keep one.
- The still stretch 24:58–25:05 below: give it one beat. The 6 sentences below do move slightly (just under the meter's
  0.6 line): strengthen their beat only if it reads naturally.
- The 0.8 s silence at 14:38 is the planned pause: leave it.
Watch every part again after fixing; say PASS only if a viewer would find nothing.

## 2. Machine checks on r4
- sentences where the picture did not move within 1.5 s: **6** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **1** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 5 | FAIL (1 issues)

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N042**: 6:07.9 "The foreign money itself and three pockets…"
- **N087**: 15:28.3 "A customer's forward contract falls due on…"
- **N093**: 15:47.8 "And spot is the second one. And…"; 15:54.3 "Sudden, go forward.…"
- **N160**: 29:37.2 "This time, you fill it first. Five…"
- **N169**: 31:41.0 "One question there trips up a lot…"

### Still stretches over 6 s

- 24:58.0–25:05.0 (N137c)

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
