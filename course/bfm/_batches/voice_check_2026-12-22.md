# Voice takes A19b, A19c, A20, A21, A22: enhance and word check (2026-12-22)

With these five, every Module A lesson is voiced, enhanced and checked. Final takes: Drive `BFM/<ID>/voice_enhanced/part_N.wav`;
first enhances in `voice_enhanced/_unspliced/`; stage audio and word times in `BFM/<ID>/stage/`.

| ID | lines | minutes | words the enhancer changed, now repaired |
|---|---|---|---|
| A19b | 144 | 24.94 | trap→track, PMLA→VMLA, cap→gap; one stray "Close." (0.8 s) cut from part 2 |
| A19c | 130 | 22.17 | Pune→Kune, delay→DA, worked sum→warp sum |
| A20 | 132 | 21.88 | Gandhinagar→Gandhinavar (twice), worked sum, corpus→corvus, pooling→cooling, nostro |
| A21 | 136 | 22.82 | leave→lead, GIFT→Gip, surrendered→satisfied, clearing→tiering |
| A22 | 135 | 24.37 | forex dealing→forexting, LC terms |

Method: 125 suspect spots heard with a second model; 24 windows cleaned again with `--denoise_only`; 19 spliced in with
`splice_fix.py`; all heard again and right. Four other spots Gemini listed ("FP is" for FPIs, SEVI, IVC) are in the raw
recording or sound right: left as they are. Whisper's "Thank you" / "Thanks for watching" in a silence is its own
invention, not a fault in the take.

Close pauses to listen to in the first cut: A19c N081, N096o; A20 N047; A21 N103.

**No Kaggle needed for repairs.** Kaggle answered 429 all evening, so Resemble Enhance was installed in the session itself
(Python 3.11, torch 2.1.1 CPU, a uv venv under `.cache/re`): `resemble-enhance <in> <out> --device cpu --denoise_only`
cleans 24 clips of 12 seconds in under two minutes. Full takes still go to a Kaggle GPU; short repairs run here.
