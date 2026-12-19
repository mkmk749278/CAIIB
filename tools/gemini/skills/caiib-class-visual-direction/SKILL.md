---
name: caiib-class-visual-direction
description: Design, build, render and self-audit CAIIB video classes (BFM first; any lesson id such as 00, A01, B05, C07, D03) as an HTML/JS board stage rendered frame by frame with Playwright + ffmpeg, in the Story-to-Chalkboard style, from the lesson's ENHANCED voice take and word timings. Use for every CAIIB visual build, redesign, storyboard, review cut or audit. Gemini works alone end to end: build → render 720p → machine checks → watch as a tired officer → fix → repeat until every gate passes, then hand ONE cut to the owner. v2 (2026-12-19) folds in the review of the S00 cut and the project's phone-readability, zone and sync rules.
---
# CAIIB Class Visual Direction (v2)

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
5. **Traps:** write the wrong belief, then strike it in coral on the exact word that corrects it.
6. Each concept ends on a clean 2–4-word anchor held 2–3 s.
7. Numericals: direction first (should the number go up or down?), then one line per spoken step, earlier lines dimmed;
   calculator keys shown as typed (basic 12-digit, 8 functions); the display shows the typed digits, no Indian commas.
8. **No empty boxes**: a card, frame or box appears together with its words; never an empty frame waiting for its
   text, and never an empty board while the voice talks.
9. A calculator display shows exactly the digits being typed on the keys shown (or nothing); never a fixed number.
10. Short tags echo the spoken words ("HALF CHATTER" for "half of that time goes in greetings"), never a new claim.
11. Motion is calm and monotonic: things move in, settle and stay. No sway loops, no shaking, no hard cuts; crossfades
   only between things in different places.

## Captions
- Build cues from the word timings of the enhanced take; merge split numbers first (`$18,000`, `1.001`, `₹10,000`) so a
  number never breaks across cues; break at commas and full stops before 62 characters.
- Show amounts as the voice means them (`₹10,000`, `USD 5 million`), never half words and half digits.
- Read every cue containing ₹, $, % or a date against the spoken line before rendering: "ten or fifteen thousand" is
  `₹10,000 or ₹15,000`, never a range `₹10,000–₹15,000` (S00 r2).

## Bundle layout (what you hand over)
```
<id>_stage/
  <id>_full.html  shared.css  shared.js  chapters/ch1.js … chN.js
  data/<id>_captions.js  data/<id>_words.json  data/<id>_beats.json
  fonts/Caveat.ttf  fonts/DMSans.ttf
  package.json  package-lock.json      # playwright pinned; `npm ci` must work
  render_chapter.js  render_all.sh  checks/ (the scripts below)
```
- **No audio or video files in the bundle.** The renderer takes `--audio <path to the enhanced master>`.
- `window.renderAt(t)` is a pure function of `t`: no `Date.now()`, no random without a fixed seed, no CSS animations or
  transitions (every frame must render identically on any machine).
- Chapter boundaries sit in a silence between sentences (≥ 0.3 s), never mid-word.
- `data/<id>_beats.json`: one row per reveal `{t, line_id, word, what}`. The checks read it.

## Render (branch → push → CI → blind viewer → owner `/master`)
- **Lesson bundle location:** `video/stage/<ID>/` with `stage.json` (`id`, `audio` Drive path to the ENHANCED take, `duration`, `entry`, optional `script`). **Never commit audio, video, or copies of `checks/` inside a lesson bundle.**
- **Automated 720p review cut (on push):** Push changes under `video/stage/<ID>/**` to a branch named `gemini/stage-*` with an open PR. `.github/workflows/stage-render.yml` runs automatically: splits the render across up to 18 parallel runners using `video/stage/_shared/render_segment.js` (1280 × 720, 30 fps, `scale 1`, x264 crf 22, JPEG q=95), joins with `ffmpeg -f concat -c copy`, lays the enhanced master audio from Drive once (`-map 0:v -map 1:a -c:a aac -b:a 192k -shortest -movflags +faststart`), uploads `CAIIB/BFM/<ID>/renders/r<N>_720p.mp4` + 12-frame look sheet, and posts the check report as a PR comment.
- **Fix loop:** Read the PR report comment, fix every CI failure, push again until CI is green, then run a fresh **blind viewer** audit (`tools/gemini/prompts/viewer_blind.md`) on the cut. Fix every blind-viewer point until all three scores are **8+/10** with zero open faults.
- **Master 1080p 60 fps (owner-gated):** Only after CI is clean and the blind viewer passes 8+ does the owner watch the cut and comment `/master <ID>` on the PR. That triggers `stage-render.yml` (`scale 1.5`, 1920 × 1080, 60 fps, crf 18) and uploads `CAIIB/BFM/<ID>/renders/master_1080p60.mp4`. Never 4K.

## Machine checks (project-owned in `tools/stage/checks/run_checks.py`)
All checks are owned centrally by the project (never duplicated inside lesson bundles) and run automatically in CI and locally via:
`python3 tools/stage/checks/run_checks.py --bundle video/stage/<ID> --cut cut.mp4 --audio master.wav --script <script.md> --out report.json`

| Check | What it verifies | Pass |
| --- | --- | --- |
| Screen-measured sync | Renders Band 3 pixels before/after every beat word start and every spoken sentence | Pixel change within 0.25 s of beat word; zero static sentences |
| Captions vs script | Normalised words & numbers against spoken script; detects `or` turned into a range (`–`) | Zero mismatches; ≤ 62 chars; ≤ 2 lines |
| Empty boxes & empty board | Visible bordered shapes > 120 × 60 px (and tall cards) with no body text for > 1 s; Band 3 empty ≥ 2 s while speaking | Zero empty boxes or blank boards |
| Calculator display = keys | `[data-calc-display]` matches lit `[data-calc-key]` digits (plus automatic calculator SVG check) | Exact match or blank display |
| Sizes, words, bands, overlap, end-screen, holds | DM Sans ≥ 32 px, Caveat ≥ 54 px, ≤ 12 words outside caption, safe x 80–1200, zero overlaps, last 20 s upper-center safe, no answer before hold end | Zero violations |
| Still board | `ffmpeg` `freezedetect=n=0.001:d=6` on Band 3 | Zero freezes ≥ 6 s |
| Audio & timing | Correlation > 0.9 vs enhanced master across 3 windows (15%, 50%, 85%), full-file silence floor < −70 dBFS, duration ± 0.1 s, exact requested fps | All pass |

## Watch it as the viewer (after the checks pass)
Watch the whole 720p cut in motion, at normal speed, with sound, as a bank officer at 9 PM on a phone. Write a short
log with timestamps: where you looked away, where you could not read something, where the screen and the voice
disagreed, where you were bored, where you felt you understood. Fix every point, re-render only the chapters you
changed, re-run the checks, watch again.

## Gate before the owner sees a cut
All machine checks pass; your viewer log has no open point; a 12-frame look sheet (one frame per ~40 s, at full size)
shows a big readable idea in every frame. Then hand over: the Drive link to the 720p cut, the look sheet, the check
output and the viewer log. The owner approves; only then render the 1080p master.

## Hard lines
- Only the enhanced voice take. Never the raw take, never a re-voiced line that is not enhanced.
- Nothing on screen that the voice does not say; no paragraph numbers or circular numbers on screen.
- No personal names, email addresses, other channels or other repositories in visuals, files or commits.
- No copying of any coaching provider's slides, art or wording.
- Fonts and any pictures used must be licensed for commercial use (Caveat and DM Sans: SIL OFL).
- No media in git; secrets never in files or logs.
