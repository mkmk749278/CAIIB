---
name: caiib-class-visual-direction
description: Design, build, render and self-audit CAIIB video classes (BFM first; any lesson id such as 00, A01, B05, C07, D03) as an HTML/JS board stage rendered frame by frame with Playwright + ffmpeg, in the clean look the owner chose (AR and Module B on: plain background, one idea at a time, no people or scenery; Module A keeps Story-to-Chalkboard), from the lesson's ENHANCED voice take and word timings. Use for every CAIIB visual build, redesign, storyboard, review cut or audit. Gemini works alone end to end: build → render 720p → machine checks → watch as a tired officer → fix → repeat until every gate passes, then hand ONE cut to the owner. v2 (2026-12-19) folds in the review of the S00 cut and the project's phone-readability, zone and sync rules.
---
# CAIIB Class Visual Direction (v3)

## Which look? (owner, 2026-12-23, evening: this replaces the "room" look with people and places)
- **The clean look: AR and every lesson from Module B on.** The owner saw six cuts of the A05 test clip and chose **the first
  one**: "This is not a movie. The animated characters are not good. Keep simple things on screen. They have to understand the concept."
- The chalkboard look (the sections "The style" and "The stage" below) only finishes Module A and S00.
- For the clean look, this section wins wherever another section disagrees. Everything else below still counts:
  inputs, sync, questions and pauses, true results, bundle, rounds, viewing, hard lines.
- Reference: `CAIIB/_gemini/stage_kit/reference/TA05_r1.zip` (the first cut) and `TA05_r1_frames.jpg`. Later cuts are not a reference.

### The one test for everything on the screen
**Does it help him understand this idea?** If not, it is not on the screen. Five rules never bend: **facts right · readable on a
phone · with the voice · no answer early · our own work.**

### Never on the screen
People, faces and characters. Rooms, counters, ports, windows, lamps, cups. Weather, steam, rain, light beams. Stamps, chips that
fly through the air, camera moves. The names and the story of the script are for the voice: the screen shows the
idea, the rule, the numbers. No caption strip either (keep `data/<id>_captions.js` for the checks).

### What is on the screen
1. **A plain dark background, the same from the first second to the last.** Espresso `#0F0D0B`, cream ink `#F6F1E7`. Gold = the
   rupee / main side, teal = the dollar / the compared side, coral = only the myth or the trap. Colour always means the same thing.
2. **One idea at a time.** A short heading says what we are finding out. Below it one picture of that idea: two cards side by side, a
   balance, a loop of arrows, a bar that is cut, a time line, a table, a formula. When the next idea starts, the old one leaves.
3. **It builds with the voice.** Each card, number or arrow appears when the teacher says it, in the order he explains it. A simple fade or
   slide; then it stands still, so that he can read and think. Movement only when the movement is the explanation (the
   balance tips, the bar is cut into quarters, the arrow closes the loop). **Never add movement to pass a check**: no stripes, tints or
   sweeps sliding behind a card, no glow that walks along (B01 r2, 25 Dec 2026). The check for this look lets a picture stand for 14 s
   outside pauses. Where it still fails, the voice has said something new and the screen has not shown it: show that.
4. **Few words, large.** Phrases, never the spoken sentence. Nothing under 32 px; the key number or word 60 px or more.
5. **The why before the rule.** The picture shows the reason first, then the rule or formula, then the same picture with real numbers.
6. **A worked sum** stands in steps, one under the other: formula, numbers in their places, result. For keys on the exam calculator use
   `calculator.js` (one number at a time in the display) only where the teacher calls out keys; otherwise the sum alone.
7. **A pause** shows the whole question, every option as a phrase, every figure needed, and a small ring with the seconds. No hint. Up to 24 words
   are allowed then; outside pauses stay near 12.
8. **At the end** the class mind map, then the one picture to remember, then the OfficerOS end card.

### What to do better than the first cut
- A label always fits inside its box, with room on both sides (three labels ran over the edge).
- When only one thing is on the screen, it stands large and in the middle, not small in a corner over an empty screen.
- A number is not on the screen, not even faint, before the voice gives it.

### How to build a 25-minute class
- Put `"look": "room"` in `stage.json` (only the name of a mode in our checks: it drops the five bands). Cards carry
  `data-card`. `data/` needs `_words.json`, `_captions.js` and `_beats.json` as below.
- Copy `video/stage/_shared/room/` (tokens, countdown, calculator, cards, balance, bars, arrows, time line, mind map) into your bundle.
- Split the class at its chapters into 5 to 7 scenes of 3 to 5 minutes. For each write one line first: **what must he understand, and which
  picture makes it clear?** Then build it, look at rendered frames, go on.
- Give every scene its own file in `chapters/`. If your working time ends before the class is finished, save what is done in the
  handoff folder and say which scenes are left.
- Watch the cut as a tired student with the sound off, then with sound. After each scene say in one sentence what you understood. If you
  can't, the picture is wrong: change the picture, do not add decoration.

## What changed from v1 and why (S00 review, 2026-12-19)
The S00 cut built alone with v1 got the hard parts right (reveals land on the spoken word, calm palette, clean
strike-throughs, no overlaps, correct captions, a focus-and-dim roadmap). It failed on five things this version now
gates:
1. **It used the raw voice take** (the hiss the owner rejected). Only the enhanced take is ever used.
2. **The board stood still for 340 of 487 seconds** (47 stretches of 4 s or more without a change; 13 over 8 s).
3. **Text too small for a phone**: half of all text was 11–18 px on the 1280 stage (roadmap bullets 11–13 px).
4. **"Story mode" barely happened**: most of the cut was handwriting on an empty page; the few pictures were
   small icons in a corner, and promise slides sat top-left with the rest of the frame empty.
5. **The bundle could not render as shipped**: `package.json` had no Playwright dependency and no lockfile (so
   `npm ci` fails), the voice file was inside the bundle (media never goes in git), and the review cut was 15 fps.

## Inputs (never guess them)
| What | Where |
| --- | --- |
| Spoken text, line ids, holds, cues | `course/bfm/<module>/<ID>/voice_class.md` + `script_class.md` (the 00 video: `course/bfm/00_start/S00_intro_narration_v3.md`) |
| **Voice: the ENHANCED take only** | Drive `CAIIB/BFM/<ID>/voice_enhanced/part_N.wav` (never `voice/part_N.mp3`: that is the raw take with hiss) |
| Word timings | made from the enhanced take with `tools/voice/kaggle_words.py`, or given in `_gemini/visuals/<ID>/words.json` |
| The facts on screen | the script's spoken words only. Nothing appears that the voice does not say. |

A lesson with several parts: join `part_1.wav … part_N.wav` in order into one master (`ffmpeg -f concat`), and shift
each part's word timings by the running length. Keep the master out of the bundle; the renderer reads it from a path.

## The style: Story-to-Chalkboard
Two modes, alternating; neither is a slide deck.
- **Story mode** (a scene, a customer, money or documents moving): a **large** drawn scene that fills at least half of
  the main stage: the counter, the customer, the officer, the envelope, the ship, the vault, the balance sheet. Things
  physically move along paths. Icons in a corner do not count as story mode.
- **Board mode** (a rule, a formula, a numerical, a trap): the stage clears; the idea is written live, stroke by
  stroke, on the spoken word.
- **At least one story beat in every chapter**, and never more than 60 s of board-only writing in a row.

### Palette and type (calm, low glare)
- Page: deep warm slate `#12171C`–`#1E2730`, faint grain, a 2–3 % grid whisper. Never white slides or bright blue panels.
- Ivory `#F5F0E6` (writing), Amber `#E8B05C` (emphasis, the bank), Sage `#62C79B` (inflow, bank buys, correct),
  Coral `#E67A68` (outflow, bank sells, trap, strike-through), Slate `#8D99A6` (quiet labels). Each colour keeps one
  meaning for the whole course; ₹, $ and dates keep fixed colours across lessons.
- Caveat (handwriting) for board words; DM Sans for figures, rates, tags and captions. Fonts are bundled in `fonts/`.
- Show `(Bid / Ask)`, rates and codes in DM Sans: Caveat makes "Ask" read as "Ack".
- **Theme note:** the project's locked Remotion theme was navy and gold ("theme 5"). This slate theme is the owner's call;
  the owner judges it on a cut, and nothing else changes because of it.

## The stage: 1280 × 720, five fixed bands
All layout is authored at 1280 × 720 and rendered at `deviceScaleFactor` 1 (720p) or 1.5 (1080p). Never change the
viewport size.

| Band | y (720 stage) | Holds | Never |
| --- | --- | --- | --- |
| 1 Header | 0–54 | chapter tag / signpost | notes |
| 2 Note lane | 54–120 | ONE handwritten note (≤ 4 words), or the pause ring + `YOUR CALL` while a hold runs | a second note |
| 3 Main stage | 120–530 | the scene, the board, the numerical, the map | stamps, trap tags, pills |
| 4 Dock | 530–620 | `ASKED IN EXAM` stamp, `TRAP` tag, rule pill: at most 2 side by side | anything reaching into band 3 |
| 5 Captions | 620–720 | the caption pill (≤ 2 lines) + the chapter whisper bar under it | anything else |

- Safe area x 80–1200. Inside band 3 use flex / grid, not free `left` / `top`, for anything with more than one item.
- **The last 20 s (YouTube end screen):** band 3 content sits compact in the upper centre (y 120–350, x 320–960); the
  lower right stays clear.

## Readable on a phone (hard numbers, 720 stage)
A phone held sideways shows the frame about 69 mm tall: small type is unreadable however pretty it looks.
- **DM Sans: nothing under 32 px** (tags, labels and the chapter whisper included: a whisper too small to read is
  dropped, not shrunk). Labels on pictures 37 px; card / key lines 43–48 px; the one key phrase of a scene 64–92 px.
- **Caveat draws a third smaller: 54 px or more, 4 words at most**, never a sentence or a list.
- **Captions: DM Sans 28–30 px**, pill `rgba(12,16,21,0.78)`, ≤ 62 characters a cue, ≤ 2 lines.
- **Words on screen outside the caption: 12 at most** (one key phrase ≤ 6 words + up to 3 labels). A list of more than
  3 items is shown one item at a time, the previous ones dimmed to 45–55 %, never all at once in small type.
- Contrast 4.5:1 or better for every text against the page.

## Sync: the screen follows the voice
1. Every reveal starts within **0.25 s** of the first word it shows, taken from the word timings, never estimated.
2. **A real change on every sentence** (a stroke, a move, a highlight, a dim, a new object). **No stretch of 6 s or more
   without a visible change in band 3**, and a new setting or a slow camera push every 20–60 s.
3. **Screen = voice**: a number, name or rule appears only when the voice says it; nothing the voice does not say.
4. **Questions:** the answer is never on screen before its pause ends. During a hold, band 2 shows the thinking ring
   with a countdown; band 3 shows the question, not the answer.
   **When the question has options (A–D, Bank A vs Bank B, statements), every option looks the same until the reveal:**
   same border, same colour, no glow, no 'beat' that lights one card. A generic card-cycling beat must skip holds
   (A03 r3, 2026-12-20: the beat lit option A during a pause, and Bank A, the answer, was styled gold before its reveal).
   **During a pause the screen holds only what the voice has already said in the question; a figure, rate or rule the student
   must remember is a `?`** (A15b r1, 2026-12-22, five slips the checks cannot see: "A/B/D True, Opt-C False?", "90 : 10",
   "2/3 Share", "+4m", "+1m"). "Which is not true" questions use `UI.svgFourOptions` (A15b `shared.js`): four boards in one
   colour, each lit as the voice reads it. Before zipping, look at a frame inside every long pause and ask: could I answer
   from this screen alone?
   **The student must be able to answer from the screen alone** (student review of public videos, 2026-12-23): during the
   whole pause show the full question in plain words, **every option or statement as a readable phrase** ("NRO interest is
   tax-free", never "NRO · Int."), and **every figure and rate the sum needs**. Use the empty lower half for it. In a case of
   several steps a small "Given" box keeps all the case figures on screen until the last step.
5. **Traps:** write the wrong belief, then strike it in coral on the exact word that corrects it.
6. Each concept ends on a clean 2–4-word anchor held 2–3 s.
7. Numericals: direction first (should the number go up or down?), then one line per spoken step, earlier lines dimmed;
   calculator keys shown as typed (basic 12-digit, 8 functions); the display shows the typed digits, no Indian commas.
8. **No empty boxes**: a card, frame or box appears together with its words; never an empty frame waiting for its
   text, and never an empty board while the voice talks.
9. A calculator display shows exactly the digits being typed on the keys shown (or nothing); never a fixed number.
10. Short tags echo the spoken words ("HALF CHATTER" for "half of that time goes in greetings"), never a new claim.
11. **Who is who (A16b, 2026-12-22):** every person card carries the right name, place and status from the script (resident / NRI,
    exporter / importer, buyer / seller, bank / customer). A shared drawing has no default person: pass the name each time.
12. **Draw how it works, not boxes with two words** (student review of A05 and A14 plus Claude's look, 2026-12-23). At most one
    screen in four may be plain cards. Dates and periods = a timeline or calendar; money split = one bar that breaks into its
    parts; who pays whom = people with moving arrows; a ladder of limits = steps; a comparison = a scale. The object of the
    story (her $60,000 bill) stays on screen and changes, instead of a new set of boxes.
13. **Whole words**: "Interest for 90 days", never "Int ÷ 360"; "Without recourse", never "Without".
14. **The last picture is one full mind map** with every branch the voice names (five topics = five branches), whole on the screen
    for 5 s, so a student can take a screenshot and revise from it.
15. **No slide that only says "Asked" or "Exam"**: a small tag in the corner is enough, the idea stays in the middle.
16. **One anchor picture per class.** Choose the one drawing that carries the class (the seven-stop road of Incoterms, the stacked
    credit bar) and keep coming back to it: zoom into the part being taught, change it, zoom out again. Two classes must never
    look like the same slides with other words. When a rule comes from a paper (a letter of credit, a policy, a sanction letter),
    draw that paper in four short lines and circle the line that matters.
17. **Numbers:** dollars, euros and pounds take international commas ($125,400), only rupees take lakh commas (₹1,25,400). A
    calculator string never runs out of its display: shrink it or use two lines. Show every step of a sum, the subtraction in the
    middle too. Several inputs stand in a small two-column grid with their names, never in one line with commas.
18. **When a sum needs more time than its pause**, show a small "pause the video" sign beside the countdown.
19. Motion is calm and monotonic: things move in, settle and stay. No sway loops, no shaking, no hard cuts; crossfades
   only between things in different places.

## Captions
- Build cues from the word timings of the enhanced take; merge split numbers first (`$18,000`, `1.001`, `₹10,000`) so a
  number never breaks across cues; break at commas and full stops before 62 characters.
- Show amounts as the voice means them (`₹10,000`, `USD 5 million`), never half words and half digits.
- Read every cue containing ₹, $, % or a date against the spoken line before rendering: "ten or fifteen thousand" is
  `₹10,000 or ₹15,000`, never a range `₹10,000–₹15,000` (S00 r2).

## Bundle layout (what you hand over)
```
video/stage/<ID>/
  stage.json                     # id, audio (Drive path of the ENHANCED take), duration, entry, script
  <id>_full.html  shared.css  shared.js  chapters/ch1.js … chN.js
  data/<id>_captions.js  data/<id>_words.json  data/<id>_beats.json
  package.json  package-lock.json
```
- Fonts are fetched by `video/stage/_shared/ensure_fonts.sh` (pinned, checksummed); the renderer and the checks live in
  `video/stage/_shared/` and `tools/stage/checks/`. Never copy them into a bundle.
- **No audio or video files in the bundle.** The renderer takes `--audio <path to the enhanced master>`.
- `window.renderAt(t)` is a pure function of `t`: no `Date.now()`, no random without a fixed seed, no CSS animations or
  transitions (every frame must render identically on any machine).
- Chapter boundaries sit in a silence between sentences (≥ 0.3 s), never mid-word.
- `data/<id>_beats.json`: one row per reveal `{t, band, line_id, word, what}` (`band`: `2|3|4`, default `3`). The checks read it.

## Render & Loop After Merge
- **Lesson bundle location:** `video/stage/<ID>/` with `stage.json` (`id`, `audio` Drive path to the ENHANCED take, `duration`, `entry`, optional `script`), `data/<id>_beats.json` with `"band": 2|3|4` (default 3) on each row, and `data-card` on cards meant to hold a body. **Never commit audio, video, or copies of `checks/` inside a lesson bundle.**
- **Finished lessons: never touch them again (owner, 2026-12-19).** At the start of every run, before any handoff,
  read `CAIIB/_gemini/stage_reports/<ID>/`. If `DONE.md` is there, the lesson is finished (its 1080p master is
  rendered): do not watch it, do not upload another READY, do not queue notify_claude, and treat every older
  `[GEMINI-HANDOFF] … STAGE <ID>` email as answered. Also: work only on a lesson's newest round, and never write a
  second READY for a round that already has one (`<ID>_r<N>_READY.md` in `stage_outbox/` or `stage_outbox/done/`,
  or `<ID>_r<N>_READY_noted.md` in the reports folder). The handoff file `CAIIB/_gemini/handoff/STAGE_<ID>/to_gemini.md`
  is the authority on what a lesson needs now; if it says DONE, stop.
- **Never stop with a job waiting (owner, 2026-12-22).** Before a run ends, open `CAIIB/_gemini/OPEN_JOBS_BFM.md` fresh: it lists
  every request still unanswered, oldest first, email or no email. Do the oldest, open the list again, and end only when nothing is open.
- **Round loop (Drive bridge, works in your scheduled runs; no GitHub connection needed):**
  0. **Preflight first (owner, 2026-12-19: aim for one render per lesson).** Download
     `CAIIB/_gemini/stage_kit/stage_kit.zip` fresh and follow its `README_PREFLIGHT.md`: run the project's own
     caption, DOM and sync checks on your bundle with `--skip-cut` in your sandbox, fix until PASS, and put
     `preflight.json` in the bundle. A render is for what only a render can show (audio, fps, still board), never
     for faults the preflight finds. Chalkboard look: every sentence changes something on the board (limit 6 s).
     Clean look: the next thing the voice names appears, then stands still (limit 14 s).
  1. Zip the whole folder `video/stage/<ID>/` (no `node_modules`, fonts, audio or video) as `<ID>_r<N>.zip`
     (N = next round; a used round number is refused) and upload it to Drive `CAIIB/_gemini/stage_outbox/`.
  2. Within a minute or two (a watcher started after every render checks the outbox each minute for 2½ hours; upload within that window, or the round waits for Claude) the bridge (`.github/workflows/stage-bridge.yml`, `tools/stage/bridge.py`) commits it to branch
     `gemini/stage-<ID>-r<N>`, opens a draft PR and starts the render: 720p, 30 fps, up to 18 runners, the enhanced
     take, every check. Its note `<ID>_r<N>_bridge.md` (or `<ID>_r<N>_REJECTED.md` with the reasons) lands in
     `CAIIB/_gemini/stage_reports/<ID>/`.
  3. About 15 minutes later the report lands there too: `<ID>_r<N>_720p_report.md` (+ `.json`) and `LATEST.md`, with
     the Drive links of the cut (`CAIIB/BFM/<lesson id>/renders/r<N>_720p.mp4`) and the 12-frame look sheet. The
     same report is commented on the PR, and GitHub emails you a `[GEMINI-HANDOFF] CAIIB STAGE <ID> r<N>` wake-up whose handoff file (`CAIIB/_gemini/handoff/STAGE_<ID>/to_gemini.md`) says what to do next. A refused zip wakes you the same way. Queue notify_claude only at READY or when blocked, never for an ordinary round.
  4. Fix every failure and send round N+1. When the report says PASS, look through the look sheet and
     your own boards once as a student (whole thoughts, no answer before its pause, the map named after this class).
  5. Nothing wrong: in the same run upload `<ID>_r<N>_READY.md` (what you looked at, what changed) to the same outbox.
     No separate blind-viewer chat is needed (since 30 Dec 2026). The bridge posts it on the PR as
     **READY FOR OWNER**, and queue `notify_claude` as usual. Claude does the final quality gate (facts on screen, no
     answer before its pause), then the owner watches.
- In a live chat you may still push the branch yourself with your GitHub connection; the render starts the same way.
  Never change `tools/`, `.github/` or the checks through a lesson round: the bridge refuses any file outside
  `video/stage/<ID>/`. Wrong check? Say so in your reply; Claude fixes the check.
- **Master 1080p 60 fps:** Claude starts it after its final gate (`master_1080p60.mp4`, scale 1.5, never 4K). The master marks the lesson DONE and starts the next lesson in `video/stage/ORDER.txt`: its brief arrives in `CAIIB/_gemini/handoff/STAGE_<next>/to_gemini.md` with a `[GEMINI-HANDOFF]` email. Start it at once.

## Machine checks (project-owned in `tools/stage/checks/run_checks.py`)
All checks are owned centrally by the project (never duplicated inside lesson bundles) and run automatically in CI and locally via:
`python3 tools/stage/checks/run_checks.py --bundle video/stage/<ID> --cut cut.mp4 --audio master.wav --script <script.md> --out report.json`

| Check | What it verifies | Pass |
| --- | --- | --- |
| Screen-measured sync | Renders the beat's named band (`2|3|4`, default `3`) before/after every beat word start, and Bands 2–4 across every spoken sentence | Pixel change within 0.25 s of beat word; zero static sentences |
| Captions vs script | Normalised words & numbers against spoken script; detects `or` turned into a range (`–`) | Zero mismatches; ≤ 62 chars; ≤ 2 lines |
| Empty boxes & empty board | Visible boxes (> 130 × 95 px) with no visible text or inner graphic (`path`/`circle`/`polygon`/`line`/`image`/`use`/inner `rect`) for > 1 s; `[data-card]` cards with heading but no body > 1 s; Band 3 empty ≥ 2 s while speaking | Zero empty boxes or blank boards |
| Calculator display = keys | `[data-calc-display]` matches lit `[data-calc-key]` digits (plus automatic calculator SVG check) | Exact match or blank display |
| Sizes, words, bands, overlap, end-screen, holds | DM Sans ≥ 32 px, Caveat ≥ 54 px, ≤ 12 words of 2+ letters outside header/caption (skipping `[data-calc-key]`, `[data-calc-display]`, `[data-icon]`, single chars), safe x 80–1200, zero overlaps, last 20 s upper-center safe, no answer before hold end | Zero violations |
| Still board | `ffmpeg` `freezedetect=n=0.001:d=6` on Band 3 | Zero freezes ≥ 6 s (clean look: 14 s) |
| Board beat (`no_board_beat`) | Band 3 sampled 4 × a second; a beat = at least 3 % of the band moving > 16 grey levels against the frame where the stretch began. Idle glow, blink or pulse is not a beat | No stretch ≥ 6 s without a beat (clean look: 14 s, and 1 % of the band counts) |
| Audio & timing | Correlation > 0.9 vs enhanced master across 3 windows (15%, 50%, 85%), full-file silence floor < −70 dBFS, duration ± 0.1 s, exact requested fps | All pass |

## Watch it as the viewer (after the checks pass)
**How to get the cut (owner, 2026-12-19):** open the report's "Cut (Drive)" link (a public share link) and download it
through that link: it works at any size. Do not fetch it through the Drive connector, which stops at 10 MB.

Watch the whole 720p cut in motion, at normal speed, with sound, as a bank officer at 9 PM on a phone. Write a short
log with timestamps: where you looked away, where you could not read something, where the screen and the voice
disagreed, where you were bored, where you felt you understood. Fix every point, re-render only the chapters you
changed, re-run the checks, watch again.

### What the checks cannot see (Claude's final gate found these in S00 r6, 2026-12-19)
- **Every result on screen is true.** A calculator answer, a total or a sum is the real result of what is shown:
  work it out before you type it. S00 r6 showed 789 ÷ 456 × 123 = 85.40; the answer is 212.822368421.
- **A calculator is built with `data-calc-display` on the LCD and `data-calc-key` on every key**, or the
  "display = keys" check skips it silently. The LCD shows what a basic 12-digit calculator shows: digits only, no
  operator signs, no Indian commas; after × or ÷ it shows the running result.
- **Every step you wrote reaches the screen.** Reveal steps by the word that names them, never by counting sentences: B03 r2 had sums of three
  steps spoken in two sentences, so the last step, the answer, never appeared (28 Dec 2026). For each sum and list look at the last frame before the
  board changes: the final answer must be there.
- **No half-empty cards.** A card's title and lines sit together in its middle; a long list spoken over 14 s arrives item by item (B04 master, 28 Dec 2026).
- **The font is DM Sans on the picture, not only in the code.** Write `const FONT = "'DM Sans', sans-serif"` (single quotes inside): double quotes break the SVG attribute and every word turns into Times (C02b r2, 29 Dec 2026).
- **The calculator shows what is typed.** `RoomCalculator.svg(t, { x, y, presses })`: the presses go inside the one options object. A display that stays at 0 beside a sum is a fault (C02b r2).
- **A question leaves the board when the voice moves on.** Never let the next idea stand in the answer box under an old question (C02b r2).
- **Start from the mended base.** For a card-and-question class copy `shared.js` and `room/` from `reference/C02_mended.zip` in the stage kit, never from an older zip of your own: C02 r2 brought back the wrong font and the dead calculator of C02b r2.
- **A pause shows the figures, never the way.** In a sum's pause the board holds every figure of the question and `= ?`: no percentage the learner must recall, no formula, no first step ("Disc ₹1.20"), and an option never carries its reason ("No — lend only"). Words such as "Pause to press keys" never replace the figures (C02 r2). Options A to D that the voice reads stand on the board.
- **Every option on its own card.** Four options the voice reads are four cards; never "A · B · D" on one card and "C" alone on the other: that gives the answer (C01 r2). Three statements stay on the board, all three, for the whole pause (B13b, C01).
- **A heading never answers its own question** ("Globalisation ≠ Deregulation" over "Did RBI deregulate?", C01 r2). Write → ↔ ≠ ÷, never `->`, `<->`, `!=` or `r_INR`.
- **Figures on the board are the voice's figures.** B07b r2 showed 20 / 15 / 15 where the voice said 15 / 25 / 10. Run `python3 checks/screen_numbers.py <ID>` (tools/stage/checks/) before zipping and look at every line it lists. A gold foot line never touches the last row of a sum with five rows: clear it first.
- **Options of an open question all look the same until the answer.** The row that appeared last must not stay gold or teal during the pause: in C07 r1 it was the right answer three times.
- Run `tools/stage/fit.js <ID>` before zipping: it lists wrong fonts, dead calculators, text wider than its box and texts on top of each other.
- Run `tools/stage/unseen.js <ID>` too: it lists texts of a board that never come on screen. When one sentence names several things, give each its own time (`opt_ts`, `step_ts`, `card_ts`) from the word timings; the final check fails a board with two or more lost texts.
- **No text on a moving or growing shape.** The overlap check compares text with text only. In S00 r6 the rising
  capital bar ran up through the word CAPITAL. Look for this yourself in the frames where anything grows or moves.

## Gate before the owner sees a cut
All machine checks pass; your viewer log has no open point; a 12-frame look sheet (one frame per ~40 s, at full size)
shows a big readable idea in every frame. Then hand over: the Drive link to the 720p cut, the look sheet, the check
output and the viewer log. The owner approves; only then render the 1080p master.

## Hard lines
- Only the enhanced voice take. Never the raw take, never a re-voiced line that is not enhanced.
- Nothing on screen that the voice does not say; no paragraph numbers or circular numbers on screen.
- **A chart is a fact too: draw it to scale from the class's own table** (ABM A02, 1 Jan 2027: bars, points and labels were placed by eye). One scale for the whole axis, so a class twice as wide is a bar twice as wide; bar height = density when widths differ; a less-than ogive stands on upper boundaries and starts at 0, a more-than ogive on lower boundaries and starts at the total; a polygon stands on the midpoints. Compute every position from the figures in code, never type a position by eye. Fill the board: the chart takes the height down to the caption line.
- Name a field only as `shared.js` reads it (`label`, `body`, `big`, `sub`, `text`): a field nobody reads is a text nobody sees. Run `node tools/stage/fields.js <ID>` in the kit before the zip, then `unseen.js`.
- No personal names, email addresses, other channels or other repositories in visuals, files or commits.
- No copying of any coaching provider's slides, art or wording.
- Fonts and any pictures used must be licensed for commercial use (Caveat and DM Sans: SIL OFL).
- No media in git; secrets never in files or logs.

## Every word on the board is a whole thought (30 Dec 2026)
D02 and D04 reached the final gate with cards cut out of the middle of a sentence to make a "beat": "First how old can stock?", "Which date SMA?", "What is the total", "The basics you". A student reads nonsense. So:
- `question2`, `text2`, `sub2` and the like are written, never clipped from the transcript: a full short question ("How old can a stock statement be?"), a finished step ("8% of the loan, under 10%: Loss"), or a clear label. If you have nothing true to add, leave the card as it is.
- An option never carries its reason before the answer is given ("No", not "No (< ₹5 cr)").
- The centre of the closing map is this class's own name (`sc.center`), never one left over from another class, and each branch shows its small note.
Before READY run `node tools/stage/pauses.js <ID> out.txt` and read every BOARD line as a student who hears nothing.

## No empty cards (1 Jan 2027)
ABM_A03 r2 had 113 small lines such as "Follow the board", "Next step on board", "Check each figure", "Multiply carefully", put there only to have a change in every sentence. A student reads them and learns nothing;
one even named another sum. The check `empty_cards` now fails such a class. When a sentence needs a change, use what the voice says in it: the running sum ("75 + 280 = 355"), the next term, the rule in four words; or light up the
card being spoken about; or let the steps of a sum come one by one, each on its own words, instead of two at once.
