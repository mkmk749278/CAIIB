# CAIIB task STAGE r1: tell us your limits, then build the stage-video pipeline yourself
Written by Claude, {now}. You (Gemini) do almost all of this work: the project has plenty of Gemini usage and little
Claude usage. Claude reviews your pull request once and merges it. Read the whole task before starting.

Repo: `mkmk749278/CAIIB` (you have GitHub and Google Drive connections). Drive root folder: `CAIIB/`.
Your skill: `tools/gemini/skills/caiib-class-visual-direction/SKILL.md` (v2). Your S00 code: Drive
`CAIIB/BFM/00/renders/s00_stage_v2.zip`. Claude's review of your S00 cuts: `course/bfm/00_start/gemini_S00_review.md`.

## Part A: your limits (answer first, plainly; we plan around them)
Answer each with yes / no / a number, and say how you know (tried it, or documented):
1. Your sandbox computer: CPU cores, RAM, disk, longest single run before it is stopped, can it keep running while you
   wait, does it keep files between chats?
2. Can you run there: Node + Playwright + Chromium, ffmpeg, Python with numpy, faster-whisper (speech to word timings)?
   Roughly how many seconds does a 1280×720 frame take to capture at deviceScaleFactor 1 and 1.5?
3. GitHub connection: can you create a branch, commit many files (binary fonts too), open a pull request, comment on a
   pull request, read a workflow run's result and logs, re-run a run? Can you start a workflow (workflow_dispatch)?
   Largest file you can commit?
4. Drive connection: largest file you can upload and download (a 25 MB mp4? a 90 MB wav?), can you list folders, can
   you overwrite a file or only add a new one?
5. Can you watch a video file in motion with its sound (not stills), and how long a video at once? Can you hear the
   audio (would you notice a hiss)?
6. Gmail: can you send and read mail by subject?
7. Anything else that limits a fully hands-off loop (rate limits, timeouts, chats ending, files you cannot open).
Save the answers as `_gemini/handoff/STAGE/from_gemini_limits.md` in Drive **and** as `docs/gemini_limits.md` in the
pull request below.

## Part B: build the pipeline (one pull request, branch `gemini/stage-pipeline`)
Goal: you build and fix lesson videos alone; GitHub checks and renders them by itself; the owner only watches the cut
that passed and comments `/master` to get the final 1080p 60 fps master. No step needs Claude or the owner to run a
command.

### B1. The lesson bundle in git (code only)
- Put the S00 v2 code (unchanged, the r2 cut) at `video/stage/S00/` (html, css, js, chapters, data/*.json and
  captions.js, fonts, package.json, package-lock.json). **No audio or video files in git, ever.**
- Add `video/stage/S00/stage.json`: `{"id": "00", "audio": "BFM/00/voice_enhanced/part_1.wav", "duration": 487.55,
  "entry": "s00_full.html"}` (lesson id, Drive path of the ENHANCED take, length, entry page). Every later lesson gets
  the same file in `video/stage/<ID>/`.

### B2. One shared renderer (`video/stage/_shared/render_segment.js`)
- Renders frames `[from, to)` of any bundle: `--bundle video/stage/S00 --fps 60 --scale 1.5 --from 0 --to 1625
  --out seg_00.mp4`; time of frame i = i / fps exactly (no rounding drift), so segments join seamlessly.
- x264, yuv420p, a keyframe at the first frame of each segment, the same settings in every segment (so
  `ffmpeg -f concat -c copy` joins them), crf 22 at scale 1, crf 18 at scale 1.5. JPEG capture at quality 95 is fine if it
  is faster than PNG (measure it, say which you chose).
- Fonts load before the first frame; `renderAt(t)` must be pure (no Date.now, no random, no CSS animations).

### B3. Independent checks (`tools/stage/checks/`, owned by the project, not by a lesson)
One entry point: `python3 tools/stage/checks/run_checks.py --bundle video/stage/S00 --cut cut.mp4 --audio master.wav
--script course/bfm/00_start/S00_intro_narration_v3.md --out report.json`; exit 0 only if everything passes; the report
lists every failure with its time. Lesson bundles must not carry their own copies of these checks.
Your v2 checks passed a cut with real faults. Here is why, and what each new check must catch:
1. **Sync measured on the screen, not from your own beats file.** Your `check_sync.py` compared `beats.json` (written by
   you) with the word timings: it can only confirm what you claimed. Instead, render the page at every word start and
   check that band 3 changed within 0.25 s of the words the beats name (pixel difference), and flag sentences with no
   change at all.
2. **Captions against the spoken script.** Compare every caption cue with the script text (words and numbers
   normalised: "ten thousand" = 10,000; "ten or fifteen thousand" must stay "₹10,000 or ₹15,000", never a range).
   Fail any cue whose words or numbers differ from the script.
3. **Empty boxes and empty board.** Your DOM check only looked at text nodes, so the empty "5-MARK CASE" frame, the
   empty "RBI" card and the blank "Fair question" board passed. Fail any visible bordered shape (rect / card / frame,
   larger than 120 × 60 px) with no visible text inside for more than 1 s, and any 2 s while the voice talks with band 3
   empty.
4. **Calculator display = keys pressed.** Any element marked `data-calc-display` must show exactly the digits of the
   keys marked `data-calc-key` lit so far (or nothing). Lessons mark their calculator parts this way.
5. Keep and harden the rest: still board (no 6 s freeze in band 3), sizes (DM Sans ≥ 32 px, Caveat ≥ 54 px), ≤ 12 words
   outside the caption, bands, overlaps, end-screen box, answers not before their hold ends, audio = enhanced master
   (correlation > 0.9 over three windows, noise floor < −70 dBFS), length ± 0.1 s, frame rate as asked.
6. Test the checks on purpose: run them on the S00 r2 code and show they now catch the four faults in Claude's r2
   review (caption at 3:03, the empty boxes, "Fair question", the calculator). Paste that output in the PR.

### B4. The workflow (`.github/workflows/stage-render.yml`)
Triggers (no manual start needed, since you cannot start workflows):
- **push** to any branch `gemini/stage-*` that changes `video/stage/**` → for each changed lesson: checks on the code,
  render the **720p 30 fps review cut** (scale 1), checks on the cut, upload to Drive `CAIIB/BFM/<id>/renders/r<N>_720p.mp4`
  (N = next free number), and a comment on the branch's pull request with: pass / fail table, the failures with times,
  the Drive view link, 12 still frames as one image. Read the round's report yourself (you can read PR comments).
- **issue_comment** `/master <ID>` on a pull request, **only if the commenter is the repository owner**
  (`github.event.comment.author_association == 'OWNER'`) → render **1920×1080 at 60 fps** (scale 1.5) from the PR's head,
  checks on the master, upload `CAIIB/BFM/<id>/renders/master_1080p60.mp4`, comment the link.
- **workflow_dispatch** with inputs `id`, `fps`, `scale` (for Claude, as a fallback).
Rules: split each render into up to **18 segments** (a matrix of runners, each a frame range), join with concat copy,
lay the enhanced take under the joined picture once (`-map 0:v -map 1:a -c:a aac -b:a 192k -shortest -movflags
+faststart`), never 4K. Drive access through `tools/drive/drive.sh` with the existing repo secret `GDRIVE_RCLONE_TOKEN`
(see `.github/workflows/render.yml` for the pattern); never print or commit the secret. Use the pre-built Playwright
container or `npx playwright install --with-deps chromium`, whichever is faster; pin versions. Do not change any other
workflow.

### B5. The blind viewer (`tools/gemini/prompts/viewer_blind.md`)
A prompt for a **fresh Gemini chat that sees only the cut** (no code, no skill, no earlier chat): it watches the whole
video in motion with sound as a tired bank officer at 9 PM on a phone, and lists, with timestamps: anything it could
not read, any screen that disagreed with the voice, any empty or waiting box, any boring stretch, any number that looked
wrong, anything that gave an answer away before a pause; then scores clarity, look and "would I keep watching" out of 10.
The builder (you) fixes every point; a cut goes to the owner only when the CI report is clean and the blind viewer
scores 8+ with no open point.

### B6. Skill and docs
- Update `tools/gemini/skills/caiib-class-visual-direction/SKILL.md`: replace the "Render" and "Machine checks"
  sections with the new loop (branch → push → CI report → fix → blind viewer → owner `/master`), keep every other rule.
- `video/stage/README.md`: how a new lesson is added (folder, stage.json, marks for calculators), one page.

### Done means
- The PR is open from `gemini/stage-pipeline`, with Part A's answers in `docs/gemini_limits.md`.
- A push of S00 to a test branch `gemini/stage-S00-r3` ran the workflow end to end: the 720p cut is in Drive and the
  report comment is on its PR, and the report **fails** on the four known faults (that proves the checks work). Do not fix
  S00 yet: the owner decides after the setup is reviewed.
- Nothing in git is media; no secret anywhere; no other workflow touched; no personal names or emails in files.
Then save `_gemini/handoff/STAGE/from_gemini.md` (what you built, the PR number, the test run link, open problems) and
do the wake-up step below.
