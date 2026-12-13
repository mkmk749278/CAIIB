# A00c fix list for r9: readable on a phone (owner's viewer feedback, 2026-12-13)

r7 passed every check and your watch, but the owner showed it to a real viewer. Their words: "feels generic, not so
satisfactory; they need to look deep to understand the letters on screen." This is the first video of the course: a
viewer decides on the whole course from it. Quality matters more than speed.

## 0. Sizes updated after research (Claude, 2026-12-13, read this first)
The research came back stricter than the numbers below: **nothing under 48 px; picture labels 56; card body 64–72;
key phrase 96–140; handwriting 80 px+ and 4 words at most (it draws a third smaller); 12 words on screen outside the
caption; labels on the thing they name; a slow camera zoom or new setting every 20–60 s; captions 56 in a local copy.**
Where this list says 40 / 44 / 52 / 56, use these. The skill's "Readable on a phone" section has the full rule.

## 1. Watch r7 on a phone-sized screen first
r7: https://drive.google.com/file/d/1zt2VmEa-7buYDzAnRmrExDP0RHKUF0td/view (watch copies in BFM/A00c/renders/r7_watch/).
Watch it at about 14 cm wide, as a viewer on a phone held sideways. Note every frame where you have to lean in to read.

## 2. Read the new rulebook section first
`VISUALS_START_HERE.md` / the skill now has **"Readable on a phone"**: no text under 40 px; picture labels 44+; card
body 52–64; titles / key phrase 64–96; handwriting only for 5 words or fewer at 56+; about 15 words on screen at once,
8 per card; the idea being spoken fills the page; no grey text the viewer must read.
In r7 the code has about 120 text sizes between 26 and 38 px, and many handwritten italic lines (map leaves, timeline
sub-labels like "2 rounds · ≈ 18%", "LERMS · dual", the BoP card body, the value-date sub-lines, "the market,
outside"). All of these must grow or go.

## 3. Fix in A00c.tsx (only this file)
- Raise every text to the new sizes. Where text no longer fits, **cut words or split into two beats**, never shrink.
- Rows of 3–4 small boxes (value dates T / T+1 / T+2 / T+2+, the regime cards, the timeline steps, the three factor
  groups) become one big card or picture at a time, the one being spoken large and centred, the finished ones small
  and dimmed or gone. The timeline can stay as a road, but each step's label 44+ and its sub-label either 40+ or cut.
- The kit parts A00c uses with small text (`PauseCard` labels, `GrowMap` leaves and branch titles, `ClassBar` chapter
  strip, `Page` note text, `Tag2`): **write local versions inside A00c.tsx** with the new sizes (as you did with
  `CleanNotes`); do not change the kit files (other videos use them).
- Make the pictures bigger and more alive where a scene is only cards: the three-pocket coat, the see-saw, the
  counter, the dealing room should fill the page; add a small motion on the spoken word (a coin dropping into a pocket,
  the see-saw tipping, the board digits changing), not more text.
- Keep: timeline, words, facts, numbers, captions, the crossfade-only rule, the r7 fixes (no ghost notes, no
  repeated questions, no 1993 give-away in the N140 pause, "econ · pipes · mood", "a common counter trap").

## 4. Self-check before saving
List in the report: the smallest text size left in the file (must be 40+), the number of handwritten notes over
5 words (must be 0), and the 5 scenes you changed most.

## 5. Report
Verdict FIXED with the report as before.
