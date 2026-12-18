# Voice takes 00 (S00 v3) and A00–A07: enhance and word check (2026-12-18)

Owner voiced 24 parts on 2026-12-18 (ElevenLabs, from the voice pages rebuilt that day; syllabus from
`00_start/S00_voice_page_v3.html`). Drive: originals as dropped `BFM/<ID>/b1…b4` and `BFM/00/syllabus`; copies
`BFM/<ID>/voice/part_N.mp3`; final enhanced takes `BFM/<ID>/voice_enhanced/part_N.wav` (44.1 kHz mono, same length as
the raw take to the sample); the 13 takes that were repaired keep their first enhance in `voice_enhanced/_unspliced/`.
Yesterday's syllabus b1/b2 are not used (owner). The old A00c takes moved to `A00/voice_enhanced/_old_A00c_2026-12-13/`.

| ID | parts | minutes | repaired spans |
|---|---|---|---|
| 00 | 1 | 8.1 | – |
| A00 | 4 | 39.3 | p2 6:07 deal→day; p3 8:47 freely→free |
| A01 | 3 | 21.4 | p1 6:10–6:34 rung→run (denoise-only); p2 8:58 TT rung→run (denoise-only) |
| A02 | 3 | 25.5 | p1 9:24 gross→dross |
| A03 | 2 | 21.4 | p1 0:32 rung→run (denoise-only); p2 1:29 watch→whats, 2:33–2:56 desk→test (denoise-only), 7:37 cheque |
| A04 | 3 | 24.4 | p1 6:11 rate→ray, 8:20 right/quote→rife/court; p3 0:01 side→sign, 1:25 deal→"b" |
| A05 | 3 | 25.2 | p1 8:47 wants→was |
| A06 | 3 | 23.0 | p1 6:46 line→lying; p2 3:35 rollover |
| A07 | 2 | 18.7 | p1 1:19 "at" dropped, 2:03 Chennai→"chenle", 8:39 baton→backing |

Method (tools in `tools/voice/`):
1. Raw vs script: `kaggle_words.py` (faster-whisper medium.en on a Kaggle T4) → `check_words.py --text`. 11 spans
   flagged; every one re-heard in context: all spoken (the full-take transcript drops words). Raw takes complete.
2. Enhance: `kaggle_enhance.py` job on all 24 (Resemble Enhance, default settings), ~2 h on one T4.
3. Enhanced vs raw: `check_words.py --enh --norm` (numbers and formatting folded) → 301 suspect spots →
   `kaggle_clips.py` (same 9 s of raw and enhanced, large-v3) → 125 differ → scored against the script → 58 windows
   re-enhanced at `--tau 0 --lambd 0` and `--tau 0.1`; all four versions transcribed with large-v3; 42 windows were
   fine already, 16 took a repair (15 real word swaps, listed above). "rung" broke at every setting: `--denoise_only`
   kept it (and "desk"), as with A00's "simply skipped" (PLAYBOOK §5f).
4. `splice_fix.py`: cut at the quietest 40 ms near each window edge (−45 to −62 dB below the take's average; one at
   −30 dB, A07 p1 2:03.8, between sentences), level-matched, 15 ms crossfades, length unchanged; every spliced span
   re-heard in context.

For the owner's ear: A01 p1 6:10–6:34 and A03 p1 0:32 ("rung" sounds like "run" even in the raw take to the checker);
the denoise-only spans have the raw take's bandwidth (no 12–22 kHz restoration): listen that the joins are not heard.
