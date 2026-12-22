# Voice check, 21 Dec 2026: A12 to A16b

Takes: A12 from `BFM/A12/b1–b3` (the newer b3), A13–A16b from `BFM/<ID>/voice/b1, b2` (A13 part 2 added by the owner
later the same day) → `voice/part_N.mp3`. Enhanced on Kaggle (`caiib-a12-a15-enh`, `caiib-a15b-a16b-enh`,
`caiib-a13-enh`), words with `kaggle_words.py --ends` on raw and enhanced takes.

**Raw vs script:** complete for all seven lessons (flagged spans are numbers spoken in words, or whisper skips).

**Enhanced vs raw:** candidate spots cut to 8 s clips and re-heard on medium.en. Real enhancer swaps:
- A12 p1 "Hamburg" → "Hanbal", "repays" → "rebays", "bills" → "pills", "date" → "day"; p2 "stop" → "stock";
  **p2 4:22–4:42 the enhancer dropped the spoken figures "interest 2,88,422 rupees, net credit 1 crore 66,77,578"**
  (a whole number line lost: the worst slip so far).
- A13 "bank lends" → "bank lens" (p1 8:44, p2 8:55).
- A14 "line" → "lie" / "lying", "factoring" → "factory", "EEFC" → "EEHC", "spot" → "stock", "track" → "trap".
- A15 "jobs" → "germs"; one garbled span (p1 5:11).
- A15b "ECIB" → "ECIV", "SIDBI" → "SINBI", "pair" → "bear"; one garbled span (p1 3:50).
- A16 p2 "nil" → "nay", "South Bank's" → "southpans", "tax laws" → "tax-loss"; the closing map (7:56–8:20) partly
  lost.
- A16b: none.

All 27 windows re-enhanced from the raw take with `--denoise_only` (jobs `caiib-fix-a12a13-1221`,
`caiib-fix-a14a16-1221`), spliced with `tools/voice/splice_fix.py` (lengths unchanged), every window re-heard against
the raw take: all right, A12's figures back. First enhances kept in `BFM/<ID>/voice_enhanced/_unspliced/`.

**Stage audio** (takes end with the OfficerOS line; word times from the raw takes, which have no swaps and the same
length): A12 129 lines, 46 holds, 26.31 min; A13 137 / 45 / 23.20; A14 132 / 44 / 21.64; A15 134 / 38 / 23.74;
A15b 136 / 44 / 23.95; A16 128 / 43 / 22.07; A16b 124 / 41 / 21.21 → `BFM/<ID>/stage/master.wav`, `words.json`.

**Lesson:** the enhancer can drop a whole spoken number line, not only swap a consonant; the raw-vs-enhanced word
check catches it. Word times for stage audio can come from the raw take.

## A17, A18, A19 (same evening)

Takes `BFM/<ID>/voice/b1, b2` → `voice/part_N.mp3`; enhanced on Kaggle (`caiib-a17-a19-enh`), words with
`kaggle_words.py --ends` on raw and enhanced takes.

**Raw vs script:** complete except **A18 part 2, which stopped at "That wraps up residency and NRI loans."**: the
closing three sentences (breather, OfficerOS line) were missing. The owner generated them as one short clip starting
with that sentence (`voice/part_3.mp3`); enhanced on its own (`caiib-a18-tail-enh`), level-matched and joined after
"masala bonds." (cut at the pause, 0.12 s gap); its word times come from a local whisper pass, offset onto the take.

**Enhanced vs raw:** 52 suspect spots, clip-checked on large-v3 (`caiib-clips-a17a19-1221`; `kaggle_clips.py` ids now
carry their folder, since every lesson names its takes `part_N`). Real swaps:
- A17 "tax form trap" → "tax bomb trap"; "current account" → "torrent account"; "Does an RFC" → "Doesn't RFC";
  homework "FCNR B" → "FCNR lead", "NRI" → "NRP".
- A18 "N R" / "R N O R" → "R&R" / "R&OR" (p1), "RNOR" → "are in OR" (p2); "end uses" → "end-users".
- A19 "Godavari" → "Bodhavari".

All 8 windows re-enhanced with `--denoise_only` (`caiib-fix-a17a19-1221-enh`), heard again, spliced with
`splice_fix.py`; first enhances in `voice_enhanced/_unspliced/`.

**Stage audio:** A17 132 lines, 40 holds, 24.30 min; A18 122 / 41 / 24.32; A19 108 / 29 / 23.83 →
`BFM/<ID>/stage/master.wav`, `words.json`.

**Lesson:** check the end of every take against the script's last line: a take can stop a few sentences short.
