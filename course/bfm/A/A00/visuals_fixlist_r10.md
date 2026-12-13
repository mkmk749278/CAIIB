# A00c r10: the rebuild (owner's theme + phone-readable + research), 2026-12-13

r9 is still not readable on a phone and still looks like r7. Your report said "no text under 40 px", but Claude's
check of the code and the rendered cut found:
- **211 literal sizes under 48 px** (33 at 40, 27 at 42, 16 at 44, 4 at 46): `tools/gemini/size_check.py` now runs on
  every round and fails anything under 48 px (handwriting under 80 px).
- **The mind map is drawn inside a scaled-down SVG**, so its leaves render at about 30 px even where the code says 42.
  Never scale text below 1. Show one branch at a time, large; the full map only at the close, with every leaf 48 px or
  more AFTER scaling (fewer words per leaf if needed).
- Coat scene: the pocket labels overlap ("Pocket 1 · FCY kept" over "e.g. Exporter's USD a/c"); the counter scene's
  "the market, outside" label sits under the officer's face.
- Hard cuts at 12:12.9 and 12:16.5 (crossfade only); a still stretch 2:46–2:52; 4 sentences with little movement
  (4:20.8 N024, 17:43.6 N107, 23:01.1 N130, 29:33.4 N159).

## What r10 must be (read the skill's new "Theme" and "Readable on a phone" sections first)
1. **The owner's theme**: main **5 · Midnight navy and gold**, secondary **7 · Blueprint** for worked sums, timelines,
   money-flow diagrams and the closing map. `ThemeSample_reference.txt` in this folder is working code for the page,
   the rate board, the question pill, the exam stamp, the trap tag, the marker swipe and the day cards: reuse its
   look and colours (themes E and G in it). Nothing cream or paper is left.
2. **Sizes after research** (`visuals_research.md` in this folder): nothing under 48 px; picture labels 56; card body
   64–72; key phrase 96–140; handwriting 80+ and 4 words at most; captions 56 in a local caption component; about
   12 words on screen outside the caption; labels on the thing they name.
3. **Not generic**: one big object per idea that changes (the coat's pockets fill with coins, the see-saw tips, the
   board digits roll, the road pans); a slow camera zoom (1.6–2.5× over ~1 s) into the detail being spoken, or a new
   setting, every 20–60 s; the officer and the customer get simple faces that react (smile, raised brows, nod) at
   the turns of the story; each chapter opens with its question in the gold pill and ends with a visible payoff (the
   answer stamps into the picture).
4. **No exam stamp yet**: the "asked in exam" lines come later, when the recalled questions are matched. Do not add
   any stamp now.
5. Keep: timeline, words, facts, numbers, captions text, crossfades only, every r7 fix (no ghost notes, no repeated
   questions, no 1993 give-away in the N140 pause, "econ · pipes · mood", "a common counter trap").

## Self-check in the report
The smallest font size in the file AFTER any scale, how many literal sizes are under 48 (must be 0), the longest
handwritten note (≤ 4 words), the longest stretch with no camera move or new setting, and the 5 scenes you changed most.
Watch r9 first (BFM/A00c/renders/r9_watch/) to see what a phone viewer sees.
