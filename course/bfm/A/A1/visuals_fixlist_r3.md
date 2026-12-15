# A01 fix list · round 3 (from Claude, after the checks on r2)

## 1. Watch the cut first, as an audience (your main job this round)
r2 full cut (too big for your sandbox): https://drive.google.com/file/d/12LSgZksmdG2BTnDhehrYev5bgRyrYgEj/view
Watch-copies, 3 minutes each, every one under 10 MB, so you can download them all:
- r2_part00.mp4 (2.4 MB, from 0:00): https://drive.google.com/file/d/1MFRY10UAxS5JuarLzF25RLiwQ-KGLuel/view
- r2_part01.mp4 (1.7 MB, from 3:00): https://drive.google.com/file/d/1UWDhhc9mBnLdoagXDmEK48IvG-stp7zg/view
- r2_part02.mp4 (2.3 MB, from 6:00): https://drive.google.com/file/d/1dGAgvHrPH1UT50q_R8U8Ku88Mv54Mgs8/view
- r2_part03.mp4 (2.1 MB, from 9:00): https://drive.google.com/file/d/1hQTdyDjUzO5TnbR2vMg6k7NUzKOXc2FC/view
- r2_part04.mp4 (2.1 MB, from 12:00): https://drive.google.com/file/d/12atCute4xXfOD1ArmrV1bruPW0uwb_mt/view
- r2_part05.mp4 (1.8 MB, from 15:00): https://drive.google.com/file/d/16pVB2rVIZnStzQaR1rNEwN7jSQLfaLld/view
- r2_part06.mp4 (1.6 MB, from 18:00): https://drive.google.com/file/d/11HA1Suendk5vHz3eHzkBeH6NL9Myv7ZX/view
- r2_part07.mp4 (1.7 MB, from 21:00): https://drive.google.com/file/d/1vdFvMtB7jAAHfhA8sGXXiM2oIFcGqYVg/view
- r2_part08.mp4 (1.6 MB, from 24:00): https://drive.google.com/file/d/1QD3v25GobkvDZ8kR-39IMVK3-ZIuiQHD/view

Download the full cut and watch it in full motion, start to end, as a bank officer studying on a phone in the evening
(then step frame by frame through any moment that looks off). Note every moment (time + what
you saw) that a viewer would feel: board empty or still while the voice moves on; picture not matching the
words; text too small, cut off, overlapping or crowded; something appearing late or too early (giving an
answer before the pause); motion that distracts; a pause card missing in a pause; a wrong number, date or
spelling on screen; a caption error; a dull stretch. Then fix each one in the code yourself.
Also check motion itself: jerky or too-fast moves, things popping in without a fade, flicker, two cards crossing.

## 2. Machine checks on r2
- sentences where the picture did not move within 1.5 s: **45** (target under 30)
- stretches over 6 s of voice with an unchanged picture: **60** (target 0)
- smoothness: 1. dead silences > 0.8 s: 1 00:00.0 | 2. hard cuts (diff > 18.0): 2 | 20:49.9 diff  20.3 (IN SILENCE) | 21:12.2 diff  18.5 (IN SILENCE) | 3. frozen > 4 s: 0  | inside planned pause countdowns (not failed): 8 | FAIL (3 issues) | A01: 0 sizes under 48 px, 0 handwriting sizes under 80 px

Every sentence gets its own visible change on its first word (`W()` / `B()` with the `words` timings);
never an empty board under a question; list items appear one by one as spoken. Never change the timeline,
words, facts, numbers or caption text. Crossfades only.


## 3. Layer check on r2 (5 layers rendered apart, every 2 s)
- **Zones: 0 faults.** Nothing crossed a band anywhere in 26:42: the 5-zone contract works. Keep it.
- crowded: 25:26 (4 s, 24 % of the stage inked) and 25:44 (6 s, 25 %): the closing map; let it breathe (fewer
  words per slot, or reveal slot by slot).
- empty: 4:00, 8 s of voice ("Good. But the board showed two lower rates…") over an almost empty stage.

## 4. Claude's own quality points (look at the stills and the 12-frame sheet; the big one is 1)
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

## 5. Order of work
Fix 4.1 (fill the stage) first: it fixes most of the 60 still stretches too, because a big live object that changes on
every sentence (ring, roll, highlight, step) is the beat. Then 4.2–4.6, then the beat list in section 2.

### Sentences with no beat, by line

- **N009**: 1:42.7 "Is the foreign currency coming into the…"
- **N019**: 3:41.4 "It's tempting to say the importer buys,…"
- **N026**: 5:01.4 "Your counter is different: it's the merchant…"
- **N027**: 5:38.0 "In an exam sum, the margin is…"
- **N029**: 6:03.7 "These are the TT rates. TT means…"
- **N033**: 7:21.4 "Then tell me: which rate is the…"
- **N039**: 9:38.8 "Pause the video if you need longer;…"
- **N040**: 10:03.2 "Eighty-five point two seven one nine.…"
- **N041**: 10:11.2 "On the buying side, both margins come…"; 10:15.0 "On the selling side, think of an…"
- **N042b**: 11:12.3 "So the order you just used, TT…"
- **N057**: 13:25.0 "On collection means the bank only collects…"
- **N063**: 14:50.2 "Or bill selling? Neither. It's TT selling.…"; 14:52.1 "It's TT selling.…"
- **N067**: 15:52.1 "From the bank's side, it was a…"
- **N067a**: 16:14.4 "The bank had agreed to sell him…"
- **N069**: 16:51.9 "The bank paid an importer's supplier under…"; 17:02.5 "The importer doesn't pay the bank on…"
- **N070**: 17:15.3 "On the unpaid export bill, the bank…"; 17:24.4 "Here, the bank already sold dollars and…"; 17:28.8 "That sale stands; nothing is undone. The…"; 17:31.6 "The importer simply owes for it, so…"
- **N073**: 18:18.3 "Three. An exporter has a forward contract…"; 18:18.8 "An exporter has a forward contract at…"
- **N075a**: 19:00.7 "Now the rupees: eighteen thousand times that.…"
- **N076c**: 19:59.5 "The paper gives you the screen and…"
- **N076d**: 20:25.5 "TT buying, point zero five percent.…"
- **N076e**: 20:28.1 "Step one. Which side of the counter,…"; 20:28.9 "Which side of the counter, and which…"
- **N076f**: 20:42.2 "And the TT buying margin? Not needed.…"; 20:44.2 "Not needed. The examiner adds it on…"
- **N076h**: 21:09.3 "Keep the full figure on your display.…"
- **N076l**: 22:02.5 "Each step fed the next. That's how…"; 22:04.0 "That's how today's cases are built.…"
- **N076n**: 22:17.1 "Which of these is not correct? A:…"
- **N076o**: 22:49.7 "Each bank sets its own margin.…"
- **N076p**: 22:54.1 "Statement one: TT rates sit closer to…"
- **N076q**: 23:17.4 "Statement three is the trap: bill selling…"
- **N076r**: 23:32.9 "At which rate does the bank undo…"
- **N076s**: 23:41.6 "The bank had agreed to buy, so…"
- **N076w**: 24:38.7 "The bank pays now and waits for…"
- **N076y**: 24:56.0 "Adding a percentage is multiplying by one…"
- **N079**: 25:36.0 "What happens when a deal is undone?…"
- **N080**: 25:58.8 "That's the whole lesson.…"
- **N080a**: 26:09.8 "If one step made you pause, go…"

### Still stretches over 6 s

- 0:47.0–0:54.0 (N004)
- 1:07.0–1:15.0 (N005)
- 1:50.0–1:59.0 (N010)
- 2:13.0–2:28.0 (N012)
- 2:31.0–2:39.0 (N013)
- 2:49.0–2:56.0 (N015)
- 3:02.0–3:08.0 (N016)
- 3:39.0–3:47.0 (N019)
- 4:11.0–4:22.0 (N023)
- 4:27.0–4:38.0 (N024)
- 4:52.0–5:00.0 (N025a)
- 4:56.0–5:07.0 (N025a)
- 5:17.0–5:23.0 (N026)
- 5:29.0–5:36.0 (N027)
- 5:44.0–5:53.0 (N028)
- 5:56.0–6:09.0 (N029)
- 6:18.0–6:26.0 (N030)
- 6:31.0–6:55.0 (N031)
- 7:45.0–7:53.0 (N035)
- 8:12.0–8:19.0 (N035)
- 8:30.0–8:38.0 (N036)
- 8:52.0–9:04.0 (N037)
- 9:07.0–9:15.0 (N038)
- 10:08.0–10:29.0 (N041)
- 10:31.0–10:39.0 (N042)
- 10:50.0–10:58.0 (N042a)
- 11:01.0–11:19.0 (N042b)
- 11:41.0–11:48.0 (N045)
- 12:02.0–12:08.0 (N048)
- 13:03.0–13:14.0 (N055)
- 13:24.0–13:32.0 (N057)
- 13:39.0–13:45.0 (N058)
- 14:04.0–14:11.0 (N061)
- 14:17.0–14:26.0 (N061)
- 15:10.0–15:16.0 (N065)
- 15:18.0–15:26.0 (N065)
- 15:33.0–15:39.0 (N066)
- 15:49.0–15:57.0 (N067)
- 16:13.0–16:36.0 (N067a)
- 16:38.0–16:45.0 (N068)
- 16:48.0–17:09.0 (N069)
- 17:15.0–17:41.0 (N070)
- 17:57.0–18:08.0 (N072)
- 18:16.0–18:22.0 (N073)
- 18:35.0–18:43.0 (N074)
- 18:58.0–19:04.0 (N075a)
- 19:58.0–20:06.0 (N076c)
- 20:23.0–20:31.0 (N076d)
- 20:38.0–20:49.0 (N076f)
- 21:34.0–21:40.0 (N076j)
- 21:59.0–22:05.0 (N076l)
- 22:08.0–22:14.0 (N076m)
- 23:00.0–23:09.0 (N076p)
- 23:50.0–23:59.0 (N076t)
- 24:15.0–24:24.0 (N076u)
- 25:17.0–25:24.0 (N078)
- 25:36.0–25:43.0 (N079)
- 25:50.0–26:00.0 (N080)
- 26:03.0–26:16.0 (N080a)
- 26:25.0–26:32.0 (N082)

## 6. Report
Save the whole file as `_inbox/gemini/A01/A01_visuals` and a short `A01_visuals_report`: what you saw
as a viewer, what you fixed, and your verdict: **FIXED** (you changed the code) or **PASS** (you watched it,
found nothing a viewer would notice, and the machine list is empty). Then wake Claude as the request says.
