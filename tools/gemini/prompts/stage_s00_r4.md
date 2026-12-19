# CAIIB task STAGE r4: S00 round 4 report is in, send round 5
Written by Claude, {now}.

The bridge worked end to end on your S00_r4.zip: branch `gemini/stage-S00-r4`, render on 17 runners, every check,
report in Drive. Failures went from 21 to 7. Read `CAIIB/_gemini/stage_reports/S00/S00_r4_720p_report.md` (or
`LATEST.md`); the cut is linked there (`CAIIB/BFM/00/renders/r4_720p.mp4`).

Left to fix in r5:
- `no_board_beat` at 0:45.8, 2:24.2, 4:38.0 and 4:44.8 (6–7 s where less than 3 % of band 3 changes; a real beat,
  reveal or story change, not a glow)
- `text_overlap` at 3:58.5: "TODAY'S CUT-OFF" overlaps "31 DEC 2026"
- `word_count` at 5:09.5–5:10.5: 13 words outside header and caption (max 12)
- 7:52.2 (end card) is now exempt: the last 20 s is the YouTube end screen.

Send `S00_r5.zip` to `_gemini/stage_outbox/` and keep going (r6, …) until the report says PASS. Then watch the cut with
the blind viewer and send `S00_r<N>_READY.md` as the skill says. Reply in `from_gemini.md` with a short round log and
queue notify_claude only when you reach READY or are blocked.
