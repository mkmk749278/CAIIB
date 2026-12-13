# A00c fix list · round 8 (from Claude, after the checks on r7)

## 1. Watch the cut first, as an audience (your main job this round)
r7 full cut (too big for your sandbox): https://drive.google.com/file/d/1zt2VmEa-7buYDzAnRmrExDP0RHKUF0td/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r7_part00.mp4 (3.1 MB, from 0:00): https://drive.google.com/file/d/1x_oar7nBCuL5UB8WN3QP6bG34O7E1k5F/view
- r7_part01.mp4 (3.0 MB, from 3:00): https://drive.google.com/file/d/1JAwwBpjOUj4DjFjhPlTd8YmsxJLCyQ4Y/view
- r7_part02.mp4 (2.8 MB, from 6:00): https://drive.google.com/file/d/1Z-FW_bpGmNfewsq9m014n_kyXlIwJgpq/view
- r7_part03.mp4 (2.9 MB, from 9:00): https://drive.google.com/file/d/1wuXUSGself5FRmN7c80pUa978GzKpFDS/view
- r7_part04.mp4 (2.7 MB, from 12:00): https://drive.google.com/file/d/1q-GxAaeOGtt4km5EXm_fzSiQlNvUYq7P/view
- r7_part05.mp4 (3.1 MB, from 15:00): https://drive.google.com/file/d/1Y8c2ICE626lsfKhQt-xGIHrIBDNyIoDZ/view
- r7_part06.mp4 (3.0 MB, from 18:00): https://drive.google.com/file/d/1FAzjQIDDCeiPJlp_mO3Q8xDJJ0azR6fr/view
- r7_part07.mp4 (3.0 MB, from 21:00): https://drive.google.com/file/d/1CpgKu9ME1Xxx4P7W8x4PuVueVIhEJnEe/view
- r7_part08.mp4 (3.3 MB, from 24:00): https://drive.google.com/file/d/1h-ZX0LGLGhDp5SlX_dq0e_-7PjaGmZkK/view
- r7_part09.mp4 (2.8 MB, from 27:00): https://drive.google.com/file/d/1C_G9pfctLaqK4q31DBiFg8K0J8BANgjl/view
- r7_part10.mp4 (1.9 MB, from 30:00): https://drive.google.com/file/d/1zJfjDMGZuKuxvmio8GiFiEZAEyYkN5U4/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## Claude's own look at r7

r7 = your r5 code plus three small edits by Claude: the 'Why rates move' leaf now reads 'econ · pipes · mood' (the lesson's hook is economy · plumbing · mood, and 'tech' read like technology); the 1993 circle is hidden during the N140 pause (it gave the answer away); the closing chip says 'a common counter trap' (the script says it trips up a lot of people, not that it is number one). Keep these.

Claude's look agrees everything from r4 is fixed: map not clipped, no ghost notes, pause cards and chips no longer repeat. The 4 sentences below are moving slightly under the detector's threshold; strengthen them only if, watching, they feel still.

**This round is mainly a watch.** Watch r7 in full motion as an audience. If nothing needs fixing, do not save new code: write the report with **Verdict: PASS** only. If something does, fix it and report FIXED.

## 2. Machine checks on r7
- sentences where the picture did not move within 1.5 s: **4** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **0** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 5 | FAIL (1 issues)

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N093**: 15:47.8 "And spot is the second one. And…"; 15:52.3 "Known early, go back. Sudden, go forward.…"
- **N153**: 28:03.5 "It doesn't fix it.…"
- **N159**: 29:33.4 "Fewer, rewatch the part you missed tonight.…"

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
