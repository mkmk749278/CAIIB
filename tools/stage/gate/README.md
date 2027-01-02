# Gate helpers
Copy them to `.cache/` first: `mkdir -p .cache/rc && cp tools/stage/gate/* .cache/` (they call each other there).

1. `bash .cache/gate1.sh C31 r1 > .cache/gC31.txt`: brings an ABM round, mends, checks; pictures in `.cache/sh_C31.png`. One at a time, over a minute.
2. `python3 .cache/fill.py ABM_C31 <report.md in the newest .cache/ro_…> 17`: every still stretch with the words said there.
3. Hand edits: a small script on a kept copy of the chapters; patterns `mend_a11.py`, `mend_b01.py`, `mend_b02.py` (`S` a list, `C` a card with timed lines, `cue` answer lines). A card shows its last three lines: a fourth pushes the first one out.
4. `python3 tools/stage/round_check.py ABM_C31 --dry > .cache/rc/C31.txt`, then `mv round_out .cache/ro_x`. A big single card with four lines is reported as `empty_box`: false alarm.
5. Look: `node .cache/at.js <folder> ABM_C31@106 …` (`NODE_PATH=$(npm root -g) CHROME_BIN=/opt/pw-browsers/chromium`).
6. `bash tools/ship.sh "title"` must print "even with main"; then the master (`stage-render`, fps 60, scale 1.5, pr) and `DONE.md` to Drive `_gemini/stage_reports/ABM_C31/`.
7. Master finished: `bash .cache/look.sh ABM/C31`, tick `enh` and `vid` in the voice studio, job `app-video` with `abm/C31`, then `to_store.py`, `captions.py --push`, `android_content.js`, ship. "no captions": copy Drive `ABM/C31/stage/words.json` to `video/stage/ABM_C31/data/abm_c31_words.json`.

`askboards.py ABM_D15 …` writes the boards requests (`rclone copy .cache/askb gd:_gemini/handoff`); `runs.py` shows renders; `count.py` the open jobs; `pushnotes.sh` sends finished notes.
