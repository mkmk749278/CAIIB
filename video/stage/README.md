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
  data/<id>_beats.json    # [{t, line_id, word, what, hold_end?}, ...]
  data/<id>_captions.js   # window.<ID>_CAPTIONS = [{id, s, e, t}, ...]
  fonts/Caveat.ttf        # SIL OFL (auto-fetched in CI if omitted)
  fonts/DMSans.ttf        # SIL OFL (auto-fetched in CI if omitted)
```

Do **not** copy `checks/` or render scripts into a lesson folder; both are owned centrally in `tools/stage/checks/` and `video/stage/_shared/render_segment.js`.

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

## 4. Calculator Markup (Required for Checks)

Whenever a lesson shows a 12-digit calculator, mark the display and keys so `tools/stage/checks/run_checks.py` can verify the display matches the keys pressed:

- Put `data-calc-display` on the display text element (showing the exact digits typed so far, or empty).
- Put `data-calc-key="<digit_or_op>"` on each keypad key and set `data-pressed="true"` (or `data-lit="true"`) on keys pressed up to time `t`.

## 5. Workflow Loop

1. Push changes under `video/stage/<ID>/**` to a branch named `gemini/stage-*` with an open PR.
2. GitHub Actions (`stage-render.yml`) runs code checks, renders 720p 30 fps across up to 18 parallel segments, lays the enhanced audio from Drive, runs full cut checks, uploads `CAIIB/BFM/<id>/renders/r<N>_720p.mp4` + 12-frame look sheet, and posts the report comment on the PR.
3. Fix every CI failure and every point from a blind viewer pass (`tools/gemini/prompts/viewer_blind.md`).
4. Once CI is clean and the blind viewer scores 8+ with zero open points, the owner reviews the cut and comments `/master <ID>` on the PR to trigger the 1920 × 1080 60 fps master (`master_1080p60.mp4`).
