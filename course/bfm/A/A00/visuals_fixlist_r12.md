# A00c fix list · round 12 (from Claude, after the checks on r11)

## 1. Watch the cut first, as an audience (your main job this round)
r11 full cut (too big for your sandbox): https://drive.google.com/file/d/1rXZlfSFzfwgViBQc5EKs2Xe0bmTm2P3t/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r11_part00.mp4 (4.5 MB, from 0:00): https://drive.google.com/file/d/1y3FPaxUPrVsTeIlFnVf2cVIYAf4Q2xUq/view
- r11_part01.mp4 (5.4 MB, from 3:00): https://drive.google.com/file/d/1xuIfTbCT2yI4sx793dE-GjrXQmLgBZVT/view
- r11_part02.mp4 (4.8 MB, from 6:00): https://drive.google.com/file/d/17Tu7nrafGgVgGLMl2uO__96Qm7Qb0r1e/view
- r11_part03.mp4 (5.7 MB, from 9:00): https://drive.google.com/file/d/1x3qeTE2vFPNrk6TGBWIJkqwxZt96R0RC/view
- r11_part04.mp4 (4.7 MB, from 12:00): https://drive.google.com/file/d/1k5fU6kdro5d3Z9mJa3Fa3VcyXwMhGXXK/view
- r11_part05.mp4 (5.9 MB, from 15:00): https://drive.google.com/file/d/1pZ3PLYnb-HGx3cRJY5lrIX-FbV9cQ2Hz/view
- r11_part06.mp4 (5.5 MB, from 18:00): https://drive.google.com/file/d/1Pulj4PDWAEjSpefeLM933vs7Pqz4zSAS/view
- r11_part07.mp4 (5.1 MB, from 21:00): https://drive.google.com/file/d/1fGOKbcNelG6Ssbk99mNGauLjPHZskxbE/view
- r11_part08.mp4 (6.3 MB, from 24:00): https://drive.google.com/file/d/1JvLM95MXrsQA5CymFESWSNs83JZv8j0Z/view
- r11_part09.mp4 (6.5 MB, from 27:00): https://drive.google.com/file/d/1ScdTBbWAvIiFEnbBohomhabaupukraaz/view
- r11_part10.mp4 (3.5 MB, from 30:00): https://drive.google.com/file/d/1FaibNYF_3YawniizSIKInG-YbIYlZzTe/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## 2. Machine checks on r11
- sentences where the picture did not move within 1.5 s: **1** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **0** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 14:38.4 | 2. hard cuts (diff > 18.0): 1 | 22:12.3 diff  20.2 (voice speaking) | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 0 | FAIL (2 issues) | A00c: 0 sizes under 48 px, 0 handwriting sizes under 80 px

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.

### Sentences with no beat, by line

- **N005**: 0:24.1 "Questions on what moves exchange rates and…"

## 2b. Claude's own look at r11 (good progress: keep everything that works)
r11 fixed most of r10: no doubled labels, the coat and FEMA cards no longer collide, the bank network is in theme
cards, the edge cut-offs are gone, the Dec 2025 chip and the pen dashes are gone. What still fails a viewer on a phone:

1. **Everything is still small on a big empty page (the main point of this round).** In most scenes the content sits in
   the top half and the lower 40 % is empty navy. The people are tiny (the counter figures are about 40 px tall in a 1080
   frame; heads ~35 px), and the counter is a thin bar. The research rule is one big object that fills the page.
   Concretely:
   - Counter scene (0:50, 6:40, 31:40): officer and customer at least **3×** today (`Fig` scale ≥ 3, heads ≥ 110 px),
     the counter ≥ 1,200 px wide, the window and rate board ≥ 2× today, the whole group centred in the space above the
     caption.
   - Every scene: centre the group vertically between the top bar (y ≈ 110) and the caption (y ≈ 930) and scale the
     group up until it fills about **70 %** of that space. Cards, lists and timelines may be 1.3–1.6× bigger than now.
     Examples now too small: the day cards (11:00, 11:40; make them ~2×), the BUY / SELL see-saw (17:30), the timeline
     (22:00, 23:00), the PPP baskets (20:00), the bank network (5:40).
2. **Remaining overlaps:** "USA · 110" over "each ₹ buys less → worth less vs $" (~20:00); the handwritten "5 branches"
   behind the chip "Your turn · 5 branches" (~29:00, unreadable); a thin bar peeking out above the FUNDAMENTAL card
   (~17:40).
3. **Small chips cut inside their box:** "USD NOTE", "USD CHEQUE", "CARD · USD" (~2:20): the mono text is cut ("USD" on a
   second line, clipped). Make the chips big enough for the text, same font as the other cards.
4. **N005 at 0:24.1** ("Questions on what moves exchange rates…"): the picture does not change on this sentence. The
   "Factors · Jun 2023" chip should appear on "what moves exchange rates", "Value dates · Jun 2023" on "settlement days".
5. **Hard cut at 22:12.3** while the voice is speaking: crossfade it.
6. The 0.8 s silence at 14:38.4 is the planned N089 hold: ignore it.

Report the Fig scale and the share of the page the main group fills in five scenes you changed.

## 3. Report
Save the whole file as `_inbox/gemini/A00c/A00c_visuals` and a short `A00c_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
