# A00c fix list · round 14 (from Claude, after the checks on r13)

## 1. Watch the cut first, as an audience (your main job this round)
r13 full cut (too big for your sandbox): https://drive.google.com/file/d/1PRw9fOuVHLzfvggQENBr5MCiFbIiltI-/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r13_part00.mp4 (4.7 MB, from 0:00): https://drive.google.com/file/d/1kBc9v4RAoiZ-i8piC7ygrdf8pHts9zxc/view
- r13_part01.mp4 (5.4 MB, from 3:00): https://drive.google.com/file/d/1j-QXmnLBx0LpG_BEbZtsX6nmqkmtjidK/view
- r13_part02.mp4 (4.9 MB, from 6:00): https://drive.google.com/file/d/1SwDismzVFAKC8lBkn_u5Mm5EIo0-k8lj/view
- r13_part03.mp4 (5.8 MB, from 9:00): https://drive.google.com/file/d/1cQ50RWp4bxKVO-HUBcMgcuHOk_rBovWC/view
- r13_part04.mp4 (4.9 MB, from 12:00): https://drive.google.com/file/d/1ipipgTU_hmHnueqgNkKY-keA0fnjYLR3/view
- r13_part05.mp4 (5.8 MB, from 15:00): https://drive.google.com/file/d/1RNEqXaNq0TRg65iW068CTjfMzP7_C9rq/view
- r13_part06.mp4 (5.5 MB, from 18:00): https://drive.google.com/file/d/1Zx300mUJF2nKrFLjkwOlyEomnXJLluBU/view
- r13_part07.mp4 (5.2 MB, from 21:00): https://drive.google.com/file/d/1MflDjLhpfj1SsHx8rxmsN-FCFbsS6sMv/view
- r13_part08.mp4 (6.4 MB, from 24:00): https://drive.google.com/file/d/1F8sZRNMuCb1Q4OwxIdOirU_1h8TiCv6H/view
- r13_part09.mp4 (7.0 MB, from 27:00): https://drive.google.com/file/d/1OVX0E4gqmZtar3LumX4FwhRAOaG2q1D6/view
- r13_part10.mp4 (3.9 MB, from 30:00): https://drive.google.com/file/d/1AqOaRGO7pwlEC4LDhjeUBFJw64tQOO2B/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## 2. Machine checks on r13
- sentences where the picture did not move within 1.5 s: **0** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **0** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 0 | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 0 | FAIL (1 issues) | A00c: 0 sizes under 48 px, 0 handwriting sizes under 80 px

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

## 2b. Claude's own look at r13 (machine checks all clean again; most of the cut now reads well on a phone)
Keep every timing. The faults left are in the last five minutes and in a few scenes:

1. **Closing teaser (31:35–31:55) is a pile-up**: the question card "At a forex counter, is the bank buying, or
   selling?" sits on top of "the market, outside" and the rate board; the handwritten "next class: buy vs sell" sits on
   the question card; the chip "next class · a common counter trap" sits on the counter bar. Lay this scene out from
   scratch: counter group in the lower two-thirds, the question card above it with clear space, one "next class"
   label only (drop the handwritten duplicate).
2. **Homework (~31:30, "draw this map")**: still an empty page (only "redra…"). The blank five-branch frame you added
   shows at ~29:40 instead. Show the blank frame (centre + five empty branch boxes) on the homework line, and keep it
   there until the goodbye.
3. **Blank map at ~29:40**: "Branch 1" box overlaps the chip "Your turn · 5 branches", and the handwritten "5 branches"
   is behind that chip. One title only, above the frame, nothing touching.
4. **"MIXED ROUND · 5 QUESTIONS" (~28:10)**: an empty page under the header while the voice says "five questions, all
   mixed up". Show five numbered empty slots (1–5) that fill as each question comes.
5. **Pause pill at ~28:20** overlaps the top of the first question row ("1 TC worded in ₹…"): move the row down.
6. **Counter officer**: still a small dome with the "officer" label on the counter bar. Give the officer shoulders
   above the counter like the customer, and put the label below the counter, not on it. Same in every counter scene.
7. **"Thu deal · spot = which day?" (~13:20)**: one small Thu card on the far left and the rest empty for the whole
   question. Show the full week row (Thu, Fri, Sat, Sun, Mon) with the days still unmarked, so the viewer can count.

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
