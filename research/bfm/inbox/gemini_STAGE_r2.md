---

## repo: CAIIB slug: stage task_type: research round: 2 completed_ist: 2026-12-19 12:22 IST verdict: DONE

# CAIIB STAGE r2 — Pipeline PR #245 Fixes (Verified on S00 r2)

**Updated files bundle (ready to apply to `gemini/stage-pipeline`):** [stage_pipeline_pr_r2_fixes.zip](https://drive.google.com/file/d/1wfIlElmkKB8p3uOHtK0UbOc0p_7Gp9C-/view?usp=drivesdk)

> **GitHub push note:** The GitHub MCP Server is not mounted during automated scheduled-action turns (it is only active when invoked via `@GitHub MCP Server` in interactive chat). All 5 updated files are verified locally and packaged at their exact repo paths in `stage_pipeline_pr_r2_fixes.zip` so Claude can apply them directly on `gemini/stage-pipeline` (`unzip -o stage_pipeline_pr_r2_fixes.zip`) and update PR #245's description, or the owner can trigger `@GitHub MCP Server` in chat to push them directly. S00 HTML/JS/CSS lesson code is untouched.

## What Changed (Items 1–8)

1. **`word_count` (`tools/stage/checks/check_stage_dom_and_sync.py`)**: Counts only words of 2+ letters (`[A-Za-z]{2,}`) in visible text nodes; skips Band 1 header (`#band1`, `#hdr-tag`, `header`, `y < 54`), Band 5 caption (`#cap-pill`, `#band5`), `[data-calc-key]`, `[data-calc-display]`, `[data-icon]`, and single characters. All 12 false-alarm `word_count` failures are gone.
2. **`empty_box` (`tools/stage/checks/check_stage_dom_and_sync.py`)**:
   - Fixed `visible()` for zero-height/zero-width SVG `<line>`/`<path>`/`<polyline>` elements and reduced inner-graphic requirement to `>= 1` visible shape (`path`, `circle`, `ellipse`, `polygon`, `line`, `polyline`, `image`, `use`, or smaller inner `rect` excluding the box's own outline).
   - Fixed streak duration math (`t - start > 1.0` instead of initializing `dur = step_sec`) and minimum box size (`> 130x95`).
   - Added `[data-card]` support for "heading but no body" checks (when `[data-card]` exists in a lesson, only `[data-card]` elements are tested for heading-only; for unmarked legacy bundles like untouched S00 r2, only large `svg-rect` cards `>= 415x215` are tested).
   - Eliminated all 7 false alarms: play button (`0:48`, `0:54`), funnel neck (`3:23`, `3:31`), ship's water (`5:17`, `5:40`), treasury screen (`6:12`), `COACHING` box (`0:36`, `0:40`), ch5 notebook/calculator (`7:24–7:30`), and subscribe card (`7:47`).
   - Kept all 4 real faults: `5-MARK CASE` (`1:55.5`), `RECALLED Qs` (`3:27.5`), `RBI` (`3:52.5`), `73` (`4:54.5`).
3. **`screen_sync_beat` & `beats.json` (`check_stage_dom_and_sync.py` + `video/stage/S00/data/s00_beats.json`)**: Added `"band": 2|3|4` (default `3`) to every row of `s00_beats.json` (3 band-2, 75 band-3, 20 band-4). `screen_sync_beat` now crops and measures pixel MAD on the beat's named band (`2`, `3`, or `4`), and `screen_sync_sentence` checks across Bands 2–4 (`y 54–620`). Eliminates the `0:28.0`, `0:45.9`, and `0:46.2` false alarms.
4. **`empty_board` at `0:15.5` (frame-by-frame proof — REAL fault in S00 r2)**:
   - Verified directly on `r2_720p.mp4` and `video/stage/S00/chapters/ch1.js`: at `t = 15.0s`, the desk scene (`9:00 PM`, lamp, `BFM STUDY`) is on screen (`Band 3 pixel std = 43.29, range 0–255`). At `t = 15.10s`, `ch1.js` switches to the `else` branch where `"Real grit."` stays `opacity: 0` until `19.65s` (only the Band 4 dock pill `CAIIB · BFM` fades in at `15.16s`). From `15.10s` to `19.65s` (4.55 s), Band 3 is completely blank (`pixel std = 6.92, range 17–56` at `15.5s` and `17.5s`).
   - Same proof for `1:03.5` (`63.5s`–`66.8s`, 3.30 s blank Band 3, `std = 6.92`) and `2:24.5` (`144.15s`–`148.90s`, 4.75 s blank Band 3, `std = 6.92`). All three are genuine blank boards while the voice speaks.
5. **Re-run on S00 r2 (43 failures -> 10 failures; zero false alarms)**:

```
=== CAIIB STAGE CHECKS (video/stage/S00) -> FAIL ===
  captions       : FAIL (1 failures)
  dom_and_sync   : FAIL (9 failures)
  cut            : PASS (0 failures)

Failures (10):
  [0:15.5] (empty_board) Band 3 empty for >= 2s starting at 0:15.5 while voice is speaking
  [1:03.5] (empty_board) Band 3 empty for >= 2s starting at 1:03.5 while voice is speaking
  [1:03.7] (screen_sync_sentence) No visual change in Bands 2–4 during sentence at 1:03.7 ('And what do you get for'..., MAD=0.000)
  [1:55.5] (empty_box) Empty svg-rect box 540x303px ('5-MARK CASE') in Band 3 (heading but no body) for > 1s
  [2:24.5] (empty_board) Band 3 empty for >= 2s starting at 2:24.5 while voice is speaking
  [3:01.2] (caption_script_mismatch) Caption at 3:01.2 (N014) turns 'or' into a range: '₹10,000–₹15,000' vs spoken '10000 or 15000'
  [3:27.5] (empty_box) Empty svg-rect box 423x222px ('RECALLED Qs') in Band 3 (heading but no body) for > 1s
  [3:52.5] (empty_box) Empty svg-rect box 465x297px ('RBI') in Band 3 (heading but no body) for > 1s
  [4:18.5] (calculator_display) Calculator display stays fixed on '85.40' while different keypad keys light up (10 distinct key states)
  [4:54.5] (empty_box) Empty svg-rect box 247x113px in Band 3 (no content) for > 1s
```

6. **Workflow (`tools/stage/stage-render.yml`)**: Kept untouched at `tools/stage/stage-render.yml` with `permissions` as-is.
7. **Pinned fonts (`video/stage/_shared/ensure_fonts.sh`)**: Pinned to `google/fonts` commit `ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9`, fixed the `DMSans` upstream filename (`DMSans%5Bopsz%2Cwght%5D.ttf` — the old `DMSans%5Bwght%5D.ttf` 404'd), and added strict `sha256sum` verification (fails and removes file on mismatch). Live-tested cleanly:
   - `Caveat.ttf`: `0bdb6b660482d31531b3945849fba5916b3ef8695da7024a9e6b9ee3c4157988`
   - `DMSans.ttf`: `8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d`
8. **Post-merge loop (`video/stage/README.md` + `tools/gemini/skills/caiib-class-visual-direction/SKILL.md`)**: Updated both with the exact post-merge round loop (`gemini/stage-<ID>-r<N>`, PR report comment, Drive `CAIIB/BFM/<ID>/renders/`, blind viewer, `READY FOR OWNER: <Drive link>`, owner `/master <ID>`, Claude fact-check & merge) plus `data-card` and `beats.json` `"band"` docs.
