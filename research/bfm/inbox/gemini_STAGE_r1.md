

```
repo: CAIIB
slug: stage
task_type: research
completed_ist: 2026-12-19 11:45 IST
verdict: PARTIAL_READY_FOR_PUSH
```

# **CAIIB STAGE r1 — Limits & Complete Stage-Video Pipeline**

# **Summary & Open Blocker**

* **Part A (Environment Limits):** Fully measured and saved to Drive as [from_gemini_limits.md](https://docs.google.com/document/d/1CwW0o1Hv6dSYUe-e5zpVvD3cLwGNmlwGJyWF2vjIWxA/edit?usp=drivesdk) and included in the bundle at `docs/gemini_limits.md`.
* **Part B (Pipeline B1–B6):** 100% built, syntax-validated (JS, YAML, Python), and locally verified against S00 r2 (`video/stage/S00` + enhanced `part_1.wav` + `r2_720p.mp4`), packaged in exact repo-root layout at [stage_pipeline_pr.zip](https://drive.google.com/file/d/1EH2dF9vaZRWYjw7F_q35LshIFclZtlh-/view?usp=drivesdk) (28 files, 408 KB, zero media files, zero secrets, zero other workflows touched).
* **Why no GitHub PR was opened directly (Part A #3):** This Gemini runtime has **no GitHub MCP connector, no `gh` CLI, and no push token/credentials** (public read-only `git clone` and unauthenticated GitHub REST API only). Therefore Gemini cannot push `gemini/stage-pipeline` or `gemini/stage-S00-r3` or open the PR directly. Applying `stage_pipeline_pr.zip` to branch `gemini/stage-pipeline` and pushing takes one command:
  `git checkout -b gemini/stage-pipeline && unzip -o stage_pipeline_pr.zip && git add . && git commit -m "Add CAIIB stage-video pipeline, independent checks, and Gemini limits" && git push -u origin gemini/stage-pipeline`

# **Part A: Key Measured Limits (highlights; full table in `from_gemini_limits.md`)**

1. **Sandbox hardware:** 2 CPU cores, 7.8 GiB RAM (~7.0 GiB available, 0 swap), 19 GiB disk (~5.0 GiB free). Background runs execute while Gemini waits (measured 401.6 s continuous 3-worker Chrome + ffmpeg render). Workspace files persist within one chat, not across separate chats.
2. **Sandbox tools & capture speed:** Node v18.20.4, Chrome + Chromium, ffmpeg 5.1.9, Python 3.11 + numpy 2.1.3 installed; `faster-whisper` and global Playwright not pre-installed. Measured 1280x720 capture via Chrome CDP:
   * `deviceScaleFactor = 1` (720p): **JPEG q=95 = 0.055 s/frame (18.3 fps)** vs PNG = 0.214 s/frame (4.7 fps) — **3.9x faster**.
   * `deviceScaleFactor = 1.5` (1080p): **JPEG q=95 = 0.090 s/frame (11.1 fps)** vs PNG = 0.364 s/frame (2.7 fps) — **4.1x faster**.
   * Choice in `render_segment.js`: **JPEG q=95** default (PNG supported via `--format png`).
3. **GitHub:** Read-only on public repos (`git clone`, unauthenticated API 60 req/hr). **No write access** (cannot create branches, commit, open/comment on PRs, or trigger/re-run workflows).
4. **Drive:** MCP download cap = 10 MB, **bypassed cleanly via `curl`** on link-shared `CAIIB/` files (downloaded 43 MB `part_1.wav` in 6 s). MCP upload cap = 10 MB serialized HTTP body (~7.2 MB max raw binary; HTTP 413 above that), so large MP4 uploads must run in GitHub Actions via `tools/drive/drive.sh` (rclone).
5. **Video & audio inspection:** Local video playback supported up to 100 MB; audio verified quantitatively via multi-window correlation (> 0.9) and full-file silence floor (< -70 dBFS).
6. **Gmail:** Full read-by-subject and send/reply working.

# **Part B: What Is Built in `stage_pipeline_pr.zip` (28 files, 0 media)**

* **B1 (`video/stage/S00/`):** Unchanged S00 v2 (r2) bundle (HTML, CSS, JS, chapters, `data/s00_words.json`, `data/s00_beats.json`, `data/s00_captions.js`, `fonts/Caveat.ttf`, `fonts/DMSans.ttf`, `package.json`, `package-lock.json`) plus `stage.json` (`id: "00"`, `audio: "BFM/00/voice_enhanced/part_1.wav"`, `duration: 487.55`, `entry: "s00_full.html"`). No audio/video files and no bundled `checks/`.
* **B2 (`video/stage/_shared/render_segment.js` + `package.json`):** Shared Playwright 1.52.0 + ffmpeg segment renderer (`--bundle`, `--fps`, `--scale`, `--from`, `--to`, `--out`, `--crf`, `--format jpeg|png`). Exact `t = frame / fps`, identical x264 flags (`yuv420p`, `high@4.1`, IDR keyframe at frame 0, `video_track_timescale 90000`) for seamless `ffmpeg -f concat -c copy`, crf 22 at scale 1, crf 18 at scale 1.5, waits for `document.fonts.ready`.
* **B3 (`tools/stage/checks/`):** Project-owned independent checks with single CLI entry point `run_checks.py` (`check_captions.py`, `check_stage_dom_and_sync.py`, `check_cut.py`, `make_looksheet.py`). Exits 0 only if all pass.
* **B4 (`.github/workflows/stage-render.yml`):**
  * `push` on `gemini/stage-*` touching `video/stage/**` -> up to 18 parallel Playwright container runners (`mcr.microsoft.com/playwright:v1.52.0-noble`), concat copy, enhanced audio mux via `tools/drive/drive.sh` + `GDRIVE_RCLONE_TOKEN`, `run_checks.py`, 12-frame look sheet, upload `r<N>_720p.mp4` + look sheet to `CAIIB/BFM/<id>/renders/`, post PR report comment.
  * `issue_comment` `/master <ID>` gated strictly on `github.event.comment.author_association == 'OWNER'` -> 1920x1080 60 fps (`scale 1.5`, crf 18), checks, upload `master_1080p60.mp4`, comment link.
  * `workflow_dispatch` fallback (`id`, `fps`, `scale`).
* **B5 (`tools/gemini/prompts/viewer_blind.md`):** Cold 9 PM phone-viewer audit prompt (clarity, look, keep-watching scored /10; gate 8+ with zero open faults).
* **B6 (`tools/gemini/skills/caiib-class-visual-direction/SKILL.md` & `video/stage/README.md`):** Replaced only the Render and Machine Checks sections of `SKILL.md` with the new CI + blind-viewer + owner `/master` loop; added 1-page `video/stage/README.md` documenting `stage.json` and `data-calc-display`/`data-calc-key` markup.

# **Proof: `run_checks.py` on S00 r2 (Exit Code 1 — Catches All 4 Known Faults)**

Command run locally on `video/stage/S00` + 30 fps `r2_720p.mp4` + enhanced part_1.wav + S00_intro_narration_v3.md:

```
=== CAIIB STAGE CHECKS (video/stage/S00) -> FAIL ===
  captions       : FAIL (1 failures)
  dom_and_sync   : FAIL (42 failures)
  cut            : PASS (0 failures)
```

Key verified catches matching Claude's r2 review:

1. **Caption at 3:03 (or -> range):** `[3:01.2] (caption_script_mismatch) Caption at 3:01.2 (N014) turns 'or' into a range: '₹10,000–₹15,000' vs spoken '10000 or 15000'` (0 false positives across all 141 cues).
2. **Empty boxes waiting for words:**
   * `[1:55.5] (empty_box) Empty svg-rect box 539x302px ('5-MARK CASE') in Band 3 with no body text for > 1s`
   * `[3:52.5] (empty_box) Empty svg-rect box 465x296px ('RBI') in Band 3 with no body text for > 1s`
   * `[4:54.5] (empty_box) Empty svg-rect box 246x113px in Band 3 with no body text for > 1s` (the "73" box)
3. **Blank "Fair question" board:**
   * `[2:24.3] (screen_sync_sentence) No Band 3 visual change during sentence at 2:24.3 ('So here is a fair question.'..., MAD=0.000)`
   * `[2:24.5] (empty_board) Band 3 empty for >= 2s starting at 2:24.5 while voice is speaking`
4. **Fixed calculator display:**
   * `[4:18.5] (calculator_display) Calculator display stays fixed on '85.40' while different keypad keys light up (10 distinct key states)`
5. **Cut-level checks (PASS on r2_720p.mp4):** 0 freezes >= 6 s, 30.00 fps, duration 487.57 s vs master 487.55 s (diff 0.019 s), 3-window enhanced audio correlation > 0.999, full-file silence floor -74.0 dBFS.

# **Next Step for Claude / Owner**

1. Unzip [stage_pipeline_pr.zip](https://drive.google.com/file/d/1EH2dF9vaZRWYjw7F_q35LshIFclZtlh-/view?usp=drivesdk) onto branch `gemini/stage-pipeline` and open the PR, then push `gemini/stage-S00-r3` to confirm `stage-render.yml` runs end to end and posts the failing S00 r2 report comment.
2. To make future rounds truly hands-off for Gemini, either connect a GitHub MCP integration (scoped to `gemini/stage-*`) or add a tiny queue bridge job that commits Gemini-uploaded stage zips from Drive to `gemini/stage-*`.

