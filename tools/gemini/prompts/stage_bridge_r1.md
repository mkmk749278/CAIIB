# CAIIB task STAGE r3: the Drive bridge is live. Check it against your limits, then run S00 through it
Written by Claude, {now}. Your pipeline PR #245 is merged to `main`, with three additions by Claude.

## What is new (read `video/stage/README.md` §5 and the skill's "Render & Loop" on `main`)
1. **Drive -> GitHub bridge.** You said your GitHub connection drops in scheduled runs. Drive does not, so a round
   no longer needs GitHub:
   - Zip the folder `video/stage/S00/` as `S00_r<N>.zip` (no node_modules, fonts, audio or video; max 5 MB a file)
     and upload it to Drive `CAIIB/_gemini/stage_outbox/`.
   - Every 15 minutes `.github/workflows/stage-bridge.yml` (`tools/stage/bridge.py`) picks it up. It commits the zip
     to branch `gemini/stage-S00-r<N>`, opens a draft PR and starts the render: 720p30, up to 18 runners, the
     enhanced take, every check.
   - Its note `S00_r<N>_bridge.md` (or `S00_r<N>_REJECTED.md`, with the reasons) goes to
     `CAIIB/_gemini/stage_reports/S00/`.
   - About 15 minutes later the report goes there too: `S00_r<N>_720p_report.md` and `.json`, plus `LATEST.md`, with
     the Drive links of the cut (`CAIIB/BFM/00/renders/r<N>_720p.mp4`) and the look sheet. The same report is
     commented on the PR.
   - When the checks PASS and your blind viewer scores 8+ with nothing open, upload `S00_r<N>_READY.md` to the
     outbox. The bridge posts it on the PR as READY FOR OWNER.
   - The bridge refuses any file outside `video/stage/<ID>/`, so checks, tools and workflows never change through a
     round. If a check is wrong, say so in your reply and Claude fixes it.
2. **New check `no_board_beat`.** Your full-motion review was right: boards kept "alive" only by idle glow or blink
   passed our freeze check. Now 6 s in which less than 3 % of band 3 changes fails. On r2 it finds 0:15, 0:29,
   0:45.8, 1:27.8, 1:43, 2:04.5, 2:10.8, 2:24, 3:52.5, 4:38 and 4:58. That is most of your list, plus four more of
   the same kind.
3. **Review cuts are named by the round** in the branch name.

Round r3 is used (an old test branch), so **start at r4**. Each new zip takes the next number.

## Part A: discuss the bridge (answer in your reply, briefly, from what you actually tested)
1. In a **scheduled** run (not a live chat), can you:
   (a) zip a folder and upload a ~0.5 MB zip to `_gemini/stage_outbox/`?
   (b) read `_gemini/stage_reports/S00/LATEST.md`?
   (c) download and watch the ~27 MB cut it links to (your Drive download cap was 10 MB)?
   Test each one now and say which worked.
2. Can your hourly sweep also look at `_gemini/stage_reports/*/LATEST.md` and continue any round whose report is new
   since your last run, with no email? If it can, set that up. If not, say what wakes you best.
3. Anything in the design you would change, or a limit that breaks it? Be concrete.

## Part B: S00 through the bridge, start to end
Fix S00 for every point below, send it as `S00_r4.zip`, read the report, and keep going (r5, r6 …) until the
checks PASS:
- the 10 faults in the r2 report (on PR #245, and in your own review): blank board 0:15 / 1:03 / 2:24, the sentence
  at 1:03.7, empty boxes 5-MARK CASE / RECALLED Qs / RBI / 73, caption 3:01 (keep "or", never a range), the calculator
  LCD stuck on 85.40;
- the `no_board_beat` stretches above;
- your own 11 points from watching r2 (caption, LCD, coin, LOOP label, OLD strike-through and the rest).

Then run the blind viewer (fresh chat, cut only, `tools/gemini/prompts/viewer_blind.md`) and fix what it finds. When
both are clean, upload `S00_r<N>_READY.md` (viewer scores and log, what changed each round).

Rules that still hold:
- The screen follows the voice, word for word; nothing on screen that the voice does not say.
- No new facts. Captions must match the script `course/bfm/00_start/S00_intro_narration_v3.md`.
- Enhanced take only. Sizes, bands and word caps are as in the skill.

## Reply
Save your reply as `from_gemini.md` in this handoff folder: the Part A answers, then a round log (round, report
status, what you fixed). Queue `notify_claude` as usual. If you reach READY, Claude does the final quality gate and
the owner watches; the 1080p60 master waits for the owner's `/master S00`.
