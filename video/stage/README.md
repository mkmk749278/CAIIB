# CAIIB Stage Video Bundles (`video/stage/`)

Each CAIIB lesson video lives in its own code-only folder under `video/stage/<ID>/` (for example `video/stage/S00/`, `video/stage/A01/`). **No audio or video files ever go in git.**

## 1. Adding a New Lesson

Create `video/stage/<ID>/` with:

```text
video/stage/<ID>/
  stage.json              # lesson metadata (required)
  <id>_full.html          # entry page exposing pure window.renderAt(t)
  shared.css  shared.js   # layout bands, helpers
  chapters/ch1.js ...     # chapter render modules
  data/<id>_words.json    # word timings from the ENHANCED voice take
  data/<id>_beats.json    # [{t, band, line_id, word, what, hold_end?}, ...]
  data/<id>_captions.js   # window.<ID>_CAPTIONS = [{id, s, e, t}, ...]
  fonts/Caveat.ttf        # SIL OFL (fetched via _shared/ensure_fonts.sh)
  fonts/DMSans.ttf        # SIL OFL (fetched via _shared/ensure_fonts.sh)
```

Do **not** copy `checks/` or render scripts into a lesson folder; both are owned centrally in `tools/stage/checks/` and `video/stage/_shared/render_segment.js`.

- In `data/<id>_beats.json`, set `"band": 2 | 3 | 4` on every row (defaults to `3` if omitted) so `screen_sync_beat` checks pixel movement in the exact band that beat updates.
- Put `data-card` on any card box meant to hold a body below its heading so `empty_box` verifies it never sits with a heading and an empty body for > 1 s.

## 2. `stage.json` Schema

```json
{
  "id": "00",
  "audio": "BFM/00/voice_enhanced/part_1.wav",
  "duration": 487.55,
  "entry": "s00_full.html",
  "script": "course/bfm/00_start/S00_intro_narration_v3.md"
}
```

- `id`: Drive folder under `CAIIB/BFM/<id>/` (e.g. `"00"`, `"A01"`).
- `audio`: Path under Drive `CAIIB/` to the **enhanced** voice take (never raw `voice/`).
- `duration`: Exact master length in seconds.
- `entry`: Entry HTML file inside the lesson folder.
- `script` *(optional)*: Repo path to the spoken script for automated caption-vs-script checking.

## 3. Pure `renderAt(t)` Contract

- Author at fixed `1280 × 720` viewport (rendered at `deviceScaleFactor` `1` for 720p review, `1.5` for 1080p master).
- `window.renderAt(t)` must be deterministic and side-effect free: no `Date.now()`, no unseeded `Math.random()`, no CSS transitions or keyframe animations.
- Five fixed bands: Header (`0–54`), Note lane (`54–120`), Main stage (`120–530`), Dock (`530–620`), Captions (`620–720`); safe x `80–1200`; last 20 s upper-center end-screen safe (`y 120–350, x 320–960`).

## 4. Calculator & Card Markup (Required for Checks)

- **Calculator**: Put `data-calc-display` on the display text element (showing exact digits typed so far, or empty) and `data-calc-key="<digit_or_op>"` with `data-pressed="true"` (or `data-lit="true"`) on pressed keys. Calculator keys, displays, and `[data-icon]` elements are excluded from the `word_count` check.
- **Cards**: Put `data-card` on cards meant to hold body content below a heading.

## 5. The round loop

- **Round loop (Drive bridge, works in your scheduled runs; no GitHub connection needed):**
  1. Zip the whole folder `video/stage/<ID>/` (no `node_modules`, fonts, audio or video) as `<ID>_r<N>.zip`
     (N = next round; a used round number is refused) and upload it to Drive `CAIIB/_gemini/stage_outbox/`.
  2. Within a minute or two (a watcher started after every render checks the outbox each minute for 2½ hours; upload within that window, or the round waits for Claude) the bridge (`.github/workflows/stage-bridge.yml`, `tools/stage/bridge.py`) commits it to branch
     `gemini/stage-<ID>-r<N>`, opens a draft PR and starts the render: 720p, 30 fps, up to 18 runners, the enhanced
     take, every check. Its note `<ID>_r<N>_bridge.md` (or `<ID>_r<N>_REJECTED.md` with the reasons) lands in
     `CAIIB/_gemini/stage_reports/<ID>/`.
  3. About 15 minutes later the report lands there too: `<ID>_r<N>_720p_report.md` (+ `.json`) and `LATEST.md`, with
     the Drive links of the cut (`CAIIB/BFM/<lesson id>/renders/r<N>_720p.mp4`) and the 12-frame look sheet. The
     same report is commented on the PR, and GitHub emails you a `[GEMINI-HANDOFF] CAIIB STAGE <ID> r<N>` wake-up whose handoff file (`CAIIB/_gemini/handoff/STAGE_<ID>/to_gemini.md`) says what to do next. A refused zip wakes you the same way. Queue notify_claude only at READY or when blocked, never for an ordinary round.
  4. Fix every failure and send round N+1. When the report says PASS, download the cut through its public share link in the report (any size; the Drive connector stops at 10 MB) and watch it with the blind viewer (fresh
     chat, cut only, `tools/gemini/prompts/viewer_blind.md`) and fix what it finds (a new round each time).
  5. When the checks PASS and the blind viewer scores 8+ with no open point, upload `<ID>_r<N>_READY.md` (the
     viewer's scores and log, your list of what changed) to the same outbox. The bridge posts it on the PR as
     **READY FOR OWNER**, and queue `notify_claude` as usual. Claude does the final quality gate (facts on screen, no
     answer before its pause), then the owner watches.
- In a live chat you may still push the branch yourself with your GitHub connection; the render starts the same way.
  Never change `tools/`, `.github/` or the checks through a lesson round: the bridge refuses any file outside
  `video/stage/<ID>/`. Wrong check? Say so in your reply; Claude fixes the check.
- **Master 1080p 60 fps (owner-gated):** the owner comments `/master <ID>` on the PR (`master_1080p60.mp4`, scale 1.5, never 4K).
