# Voice check, 25 Dec 2026: AR and B01

Raw takes (AR 3 parts, 24 min; B01 4 parts, 40 min): complete against the script, nothing to record again. Enhanced with Resemble on Kaggle, then
every word compared with the raw take (whisper large-v3 on both). The enhancer had changed 16 words; all repaired from the raw take and heard again.

| Take | Word | Enhancer said | Repair |
|---|---|---|---|
| AR 1, 3:31 and 5:30 | sum | son | denoise only |
| AR 1, 9:09 | traveller's | Travius | tau 0 |
| AR 1, 9:15 | NRE | NRA | denoise only |
| AR 2, 2:58 | IDPMS | LDPMS | denoise only |
| AR 2, 6:35 | IT services | ID services | tau 0 |
| B01 1, 4:43 | risk doors | risk goes | tau 0 |
| B01 2, 3:30 | rate door | rate though | denoise only |
| B01 2, 5:38 | dates | days | tau 0 |
| B01 3, 3:44 | COP | cock | tau 0 |
| B01 3, 5:58 | Gap | Dap | tau 0 |
| B01 3, 6:55 | HTM | HDM | tau 0 |
| B01 3, 8:26 | FVTPL | FVDPL | denoise only |
| B01 4, 0:03 | credit risk capital class | creditless capital tasks | tau 0 |
| B01 4, 3:31 | trap | track | tau 0 |
| B01 4, 6:49 | credit door | credit though | denoise only |

- Final takes: Drive `BFM/<ID>/voice_enhanced/part_N.wav`; the first enhanced versions in `_unspliced/`. Stage audio in `BFM/<ID>/stage/`: AR 28:34 with 30 pauses,
  B01 45:00 with 69 pauses.
- **Bug found:** `script_holds` missed every pause when a blank line stands between a spoken line and its cue (AR, BR, CR, DR , 89 ABM classes, 6 of ABFM and 6 of BRBL). Fixed; no published class was hit.
  Always compare the number of holds that `stage_audio.py` prints with the number of `H:` in the script.
- **Kaggle:** after a "too many requests" answer leave it completely quiet for an hour, then ask once and save the reply to a file. Asking every few minutes kept the block alive all morning.
