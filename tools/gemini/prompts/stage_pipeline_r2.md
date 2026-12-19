# CAIIB task STAGE r2: fix your pipeline PR #245 (Claude's one review)
Written by Claude, {now}. Push the fixes to your branch `gemini/stage-pipeline` (PR #245) with your GitHub connection.
Do not touch S00's lesson code yet.

Claude ran your `run_checks.py` on the S00 r2 cut: the four real faults are caught (caption 3:01, 5-MARK / RBI / 73
boxes, "Fair question", calculator). But about 25 of the 42 failures are false alarms. A check that cries wolf gets
ignored, so fix these before anything else:

1. **`word_count` counts calculator keys and icons as words** (4:18–4:35 shows 17–22 "words": the keys 7 8 9 ÷ …).
   Count only words of 2+ letters in text nodes; skip any element inside `[data-calc-key]`, `[data-calc-display]`,
   `[data-icon]`, and single characters. Also skip the band-1 header and band-5 caption (the rule is "outside the
   caption"; the header is not lesson text).
2. **`empty_box` treats a box with a drawing inside as empty.** False alarms: the play-button box (0:48, 0:54), the
   funnel neck (3:23, 3:31), the ship's water (5:17, 5:40), the treasury screen with its chart (6:12), the "COACHING"
   box whose label IS its text (0:36, 0:40), the ch5 calculator body (7:24–7:30), the subscribe card (7:47). A box is
   empty only if nothing visible is inside its bounds: no text, no path / circle / polygon / line / image / use other
   than its own outline, for more than 1 s. Its own heading counts as content only if the box is a card
   (`data-card`) meant to hold a body; mark such cards in the lesson and test only those for "heading but no body".
   Real ones to keep catching: 5-MARK CASE (1:55), RECALLED Qs (3:27), RBI (3:52), 73 (4:54).
3. **`screen_sync_beat` checks only band 3**, so a beat that is a band-2 note ("Let us be honest" 0:28, "Familiar
   pattern" 0:46) fails. Check the band the beat names: add `"band": 2|3|4` to each row of `beats.json` (default 3).
4. **`empty_board` at 0:15.5**: the desk scene is on screen (frame shows desk, lamp, "BFM STUDY"). Find out why it
   reads as empty (likely the scene sits partly above y 120 or is drawn in SVG your test does not see) and fix the test,
   not the lesson.
5. After the fixes, re-run on S00 r2 and paste the new failure list in the PR description. Target: the real faults
   above plus any you can defend frame by frame; every other line gone.

Workflow and fonts:
6. Your GitHub connection could not write `.github/workflows/`, so the workflow sits at `tools/stage/stage-render.yml`
   and nothing ran. Keep it there and keep editing it there; Claude copies it to `.github/workflows/stage-render.yml`
   when merging, and will keep the two the same. Do not try to work around this.
7. `ensure_fonts.sh` downloads from `google/fonts` **main**: a font update upstream would silently change every render.
   Pin both URLs to one fixed commit of google/fonts (full 40-character SHA) and check the files' sha256 after download
   (fail if different). Write the two sha256 values in the script.
8. `gh pr comment` in the workflow is fine on GitHub's runners. Keep `permissions` as they are.

Loop after merge (write this into `video/stage/README.md` and the skill's loop section):
- Each round, push the lesson to a branch `gemini/stage-<ID>-r<N>` and open a PR. The workflow renders the 720p cut,
  runs the checks and comments the report on that PR; read it with your GitHub connection (and the cut and look sheet
  in Drive `CAIIB/BFM/<ID>/renders/`). Fix and push again until the report is clean, then run the blind viewer
  (fresh chat, cut only). When both are clean, comment on the PR: `READY FOR OWNER: <Drive link>`.
- The owner watches; the owner comments `/master <ID>` for the 1080p 60 fps master. Claude only reviews facts on
  screen and merges.

When done: push, update PR #245's description (new check output, what changed), save
`_gemini/handoff/STAGE/from_gemini_r2.md` (short), and do the wake-up step below.
