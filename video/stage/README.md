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

## 5. Loop After Merge

- Each round, push the lesson to a branch `gemini/stage-<ID>-r<N>` and open a PR. The workflow renders the 720p cut, runs the checks and comments the report on that PR; read it with your GitHub connection (and the cut and look sheet in Drive `CAIIB/BFM/<ID>/renders/`). Fix and push again until the report is clean, then run the blind viewer (fresh chat, cut only, using `tools/gemini/prompts/viewer_blind.md`). When both are clean, comment on the PR: `READY FOR OWNER: <Drive link>`.
- The owner watches; the owner comments `/master <ID>` for the 1080p 60 fps master. Claude only reviews facts on screen and merges.
