# Voice takes A08 and A09: enhance, word check, stage audio (2026-12-20)

Owner's takes dropped as `BFM/<ID>/voice/b1…b3` (MP3), copied to `voice/part_N.mp3`; A08 2 parts (20.3 min), A09 3 parts
(22.2 min), matching the voice pages. Same method as `voice_check_2026-12-18.md`.

1. Raw vs script (`kaggle_words.py` medium.en → `check_words.py --text`): complete. Flagged spans re-heard: A08 p2 6:49
   ("fraud the bank knows of…") and A09 p2 3:12 ("calendar came up in June 2025") are spoken (full-take transcript
   dropped them); CIF / CIP spelled vs read; the closing OfficerOS lines are not in the takes (they come from the
   OfficerOS lines take).
2. Enhance: `kaggle_enhance.py from-drive` (Resemble, default), ~15 min each.
3. Enhanced vs raw: `check_words.py --enh --norm` → 117 spots → `kaggle_clips.py` (large-v3) → 48 differ → re-heard
   with medium.en on 30 s windows: two real swaps, both A08 part 2: 2:00 "dates" → "days", 9:47 and 9:55 "stop payment"
   → "stock payment". A09's flagged spots (39/38, LC's, "LC says no") were transcriber noise.
4. Re-enhanced windows 114–124 s and 582–600 s at `--tau 0 --lambd 0` (still "stock") and `--tau 0.1` (both right);
   `splice_fix.py` spliced 115.45–123.72 and 582.18–599.43 s (gain 1.16), length unchanged, re-heard right. First enhance
   kept in `BFM/A08/voice_enhanced/_unspliced/part_2.wav`.
5. Stage audio: `kaggle_words.py --ends` on the final takes → `stage_audio.py` (A08 134 lines, 40 holds, 23.24 min;
   A09 132 lines, 44 holds, 25.54 min) → closing OfficerOS line appended after 0.7 s (A08 N070a, A09 N102a; the line
   stage_audio squeezed into the end was removed first). **A09's closing clip had been cut 0.6 s early** ("Officer O-",
   the last line of the OfficerOS take): re-cut to the take's end (`BFM/A09/voice_enhanced/officeros.wav` replaced).
   Drive `BFM/<ID>/stage/master.wav`, `words.json` (+ `_pre_os` copies). A08 23.31 min, A09 25.62 min.

## A10 (2026-12-20, evening)

Takes `BFM/A10/b1`, `b2` → `voice/part_N.mp3` (2 parts, 18.5 min). Raw vs script: complete (every flagged span is a
number spoken in words, or "Mei" heard as "May"). Enhanced vs raw: 76 spots → 19 clip pairs (large-v3) → re-heard on
medium.en: two real swaps, both part 1: 5:00 "UCP 600" → "UCB 600", 5:43 "shuts" → "shucks". `--tau 0.1` kept both;
**`--denoise_only`** got both right (the second word slip that needed it, after A08's "rung"). Spliced 290.71–358.87 s
(gain 1.08), length unchanged, re-heard right. First enhance kept in `BFM/A10/voice_enhanced/_unspliced/part_1.wav`.
Stage audio: A10 already ends with "See you at the next OfficerOS class." in the take (narration from A10 on carries
the channel line), so no clip is appended. 110 lines, 36 holds, 21.19 min → `BFM/A10/stage/master.wav`, `words.json`.

## A11 and A11b (2026-12-20, night)

Takes `BFM/<ID>/voice/b1…` → `voice/part_N.mp3` (A11 2 parts, 20.9 min; A11b 3 parts, 21.5 min). Raw vs script: complete
(flagged spans are numbers in words and spelled F-O-B / C-I-F). Enhanced vs raw (`kaggle_words.py --ends` on both, clip
pairs large-v3, then medium.en on CPU): real swaps
- A11 part 2 0:24 "customs-linked port" → "Tustin's linked port";
- A11b part 1 8:30 "two traps" → "two tracks"; part 2 4:46, 9:49 "packing credit" → "backing credit"; part 2 7:37 and
  7:40 "TT selling" → "DD selling" (a fact slip, the reason this check exists).
All re-enhanced with `--denoise_only` straight away (it fixed every one; `--tau 0.1` had failed twice before on such
P/B and T/D swaps), spliced (A11 p2 17.2–33.2 s; A11b p1 498.3–514.7, p2 277.1–297.0, 446.8–469.6, 531.9–550.6,
581.3–599.8 s), lengths unchanged, re-heard right. First enhances kept in `voice_enhanced/_unspliced/`.
Stage audio (the takes end with the OfficerOS line, nothing appended): A11 129 lines, 42 holds, 23.91 min; A11b 122
lines, 39 holds, 25.11 min → `BFM/<ID>/stage/master.wav`, `words.json`.
**Lesson:** the enhancer's swaps cluster on stop consonants (P/B, T/D, C/T); go straight to `--denoise_only` for them.
