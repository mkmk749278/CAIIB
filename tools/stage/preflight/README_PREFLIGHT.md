# CAIIB stage preflight: run the project's own checks BEFORE you zip a round

These are the same caption, DOM and sync checks GitHub runs after a render (`tools/stage/checks/`), in their
no-video mode. They take under a minute and need no render. **Never upload `<ID>_r<N>.zip` until this exits 0.**

## Setup (once per sandbox)
```
unzip -o stage_kit.zip -d kit
pip install numpy pillow websockets playwright
python3 -m playwright install chromium     # the checks find ~/.cache/ms-playwright/chromium-*/chrome-linux/chrome
```
If chromium cannot be installed, say so in your reply (do not guess a pass); the GitHub render still checks it.

## Every round
Put your bundle at `kit/video/stage/<ID>/` (next to `kit/video/stage/_shared/`), with `data/<ID>_words.json`
as the renderer uses it, then:
```
cd kit
python3 tools/stage/checks/run_checks.py --bundle video/stage/<ID> --skip-cut --out preflight.json
```
Then `python3 tools/stage/checks/screen_numbers.py <ID>`: it lists every figure on the board that the voice does not say there; correct each wrong one.
Fix every failure and run again until it prints PASS. Copy `preflight.json` into `video/stage/<ID>/` so it travels
in the zip, then zip and upload.

**`new_on_board` (new, 1 Jan 2027):** it lists every stretch of 14 s or more in which nothing new comes on the board, from the times in your chapter files. Times in `beats` do not count: they show nothing.
Ten or more of them and the round comes back without a render. In each stretch put up what the voice says then: the next line of the sum, the example on its own row, the meaning beside the name.

## What only the render can check
Duration, fps, audio match and noise floor, `still_board` and `no_board_beat` (picture unchanged for too long while
the voice runs). Prevent the last two yourself. Chalkboard look: nothing on the board stays the same for 5 s or more while the
voice runs. Clean look (`"look": "room"`): a picture may stand for up to 14 s; when the voice names something new, show it. Never add
movement only to pass: no stripes, tints or sweeps behind a card.

**Run your code through the whole class once before you zip**: call `renderAt(t)` for every 0.3 s from 0 to the end. One undefined name
stops the render (B01 r2: `t2 is not defined`).

**Never fill a still board with bare words.** ABM_A02 r2 had 117 cards such as "Gives", "Farooq", "End class drawer": words picked out of the sentence. The check `bare_words` now sends such a round back before any render. Every line on the board must be understood without the voice.

**The mean sign x̄:** DM Sans has no bar over a letter, it lands beside the x. In the function that escapes text, replace x + U+0304 by `x<tspan dx="-0.53em" dy="-0.07em">¯</tspan><tspan dx="0.13em" dy="0.07em">next letter</tspan>`. **A box of sum lines must end above the line below it** (y 600): make the rows lower when there are four or more. **A see-saw with equal sides stands level** (`tiltDeg ?? 11`, never `||`: 0 is a tilt too). All three were wrong in ABM_A03 r3 and no check saw them.

**Load the font and keep words inside their cards**: naming "DM Sans" is not enough, an `@font-face` must point to `fonts/DMSans.ttf`
(put there by the renderer). Every text line stays at least 12 px inside its card; shorten the words, never let them run over the edge.

The kit is rebuilt in Drive `CAIIB/_gemini/stage_kit/stage_kit.zip` whenever the checks change on GitHub, so always
download it fresh at the start of a run.
