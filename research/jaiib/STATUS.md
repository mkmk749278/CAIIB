# JAIIB: status

Work order: PLAYBOOK §4c (eight steps). No script before its module's question bank and fact sheet are closed.
Folders: `research/jaiib/<paper>/`, later `course/jaiib/<paper>/`; Drive `CAIIB/JAIIB/<PAPER>/`. Papers: `ieifs`, `ppb`, `afm`, `rbwm`.

| Step | IE & IFS | PPB | AFM | RBWM |
|---|---|---|---|---|
| 1 Official syllabus (units / sub-topics) | 45 / 380 done | 55 / 417 done | 35 / 291 done | 30 / 278 done |
| 2a Video list (recall + previous-year classes) | 141 | 148 | 155 | 148 |
| 2b Captions fetched (Drive `JAIIB/<PAPER>/_downloads/captions`) | 0 | queued first | 0 | 0 |
| 2c Papers and web pages (rows, raw; all collected 2026-12-24) | 3,339 | 3,014 | 2,682 | 2,048 |
| 2c2 One clean list, no raw row lost (machine count) | 1,356 lines, every raw row counted | 1,169 questions (`ppb/recalls/bank.csv`); captions still to join | 1,346 lines, every raw row counted | 1,055 questions, every raw row counted |
| 2d Question bank closed | no | no | no | no |
| 4 Fact rows (quotes checked by machine) | 1,427 rows (`ieifs/facts/facts_all.csv`): 498 quotes found, 389 not confirmed yet, 540 textbook ideas | 1,935 rows (`ppb/facts/facts_all.csv`): 1,361 quotes found, 215 not confirmed yet, 359 textbook ideas | 1,116 rows (`afm/facts/facts_all.csv`): 272 quotes found, 74 not confirmed yet, 770 textbook ideas; sums worked out again by machine (`tasks/check_sums.py`: 782 steps right, 0 wrong; 21 steps it could not read; the method itself still to be read) | 1,470 rows (`rbwm/facts/facts_all.csv`): 846 quotes found, 131 not confirmed yet, 493 textbook ideas |
| 4b Today's answer for every past question | `JAIIB_IEIFS_ANSWERS_1`-`9` with Gemini | done for the web list: 1,087 questions (`ppb/recalls/answers.csv`) | 1-7 of 9 back and counted, sums worked out again; `JAIIB_AFM_ANSWERS_8`, `9` with Gemini | done for the web list: 979 questions (`rbwm/recalls/answers.csv`) |

**First paper: PPB**: most sub-topics (417), 3,014 raw recalled rows, and it shares lending, KYC and digital topics with RBWM.
**Exam:** next cycle expected May 2027, so rules as at 31 Dec 2026 (dates for 2027 not yet on IIBF's page, 2026-12-23).
Past cycles on this syllabus: May and Oct/Nov of 2023, 2024, 2025, 2026 (Nov 2026: 1, 22, 28, 29 Nov).
**Syllabus splits** come from the bold headings and commas of IIBF's PDF (`build_syllabus.py`), checked word for word: a few ids are single words
("Power", "Rail"), read them with their unit's name.

## Wanted in shared files
- `tools/gemini/handoff.py pull`: saves only the newest `from_gemini*` part of a split answer and falls back to `research/bfm/inbox`.

**Phone:** the caption jobs stand still since 12:06 AM IST, 24 Dec (ABFM job at 382 files; even the small notify jobs wait): the phone worker is off or asleep.

## Sources
Public pages of pw.live, bankersadda, adda247, oliveboard, careerpower, edutap, ambitiousbaba, learningsessions, one page at a time (no refusals on 2026-12-23).
Guidely's papers need a login: left out. All raw text is in Drive, never in git.
Request files: `tasks/make.py`; pull with `tools/gemini/handoff.py pull JAIIB_<PAPER>_PAPERS r1`.
**Stop point (owner, 2026-12-23): JAIIB pauses Fri 25 Dec 12:30 PM IST; everything merged by 12:00 PM.**

## Rules for the facts (2026-12-24)
- **An exact quote does not prove a current rule** (found by the CAIIB session: gold auction floor, loan spread). Before a script uses an RBI figure, open the newest Direction and its amendment notes.
- Income-tax: the whole Act of 2025 as printed is in Drive `JAIIB/_law/income_tax_act_2025_full.txt` (without the Finance Act 2026). `JAIIB_TAXPROOF` came back (121 rows: 93 proved or corrected with a quote found in the Act, the rest stand in the Finance Act 2026, the Rules or FCRA and stay unconfirmed); merged with `tasks/apply_proof.py`.

## PPB facts, state (2026-12-24, 4:20 AM IST)
`tasks/check_sources.py` looks for every quote in the official text (Acts in Drive `BRBL/_law`, RBI texts in Drive `ABM/_downloads/rbi_text` and `JAIIB/PPB/_downloads/rbi_text`, fetched from rbi.org.in).
Column `check`: **ok** = quote stands in the text; **web** = we could not open the page ourselves yet: do not teach before it is checked; **concept** / **no quote** = textbook idea without a law, check for sense.
One invented quote was found (Internal Ombudsman "30 days") and dropped. ANSWERS round done (2026-12-24): 636 past questions were already answered by our facts, 414 needed more (248 facts added), 34 have a changed rule (today's answer + the old one), 3 cannot be read.
**83 answers rest only on facts we have not confirmed**: open those texts first (`fetch_rbi.py`, `fetch_web.py`), before the plan. Then the rows whose figure is not in the quote.
When PPB's captions come: extract, `make_bank.py` on the new rows only, answers for the new questions, then close the bank, examiner's pattern, class plan.
Order of tools for the next paper: `collect.py` → `make_bank.py` → `check_bank.py` → `make_sources.py` → `check_sources.py` → `make_answers.py` → `check_answers.py` → `close_bank.py` (`make_sources.py` holds the unit groups and leads per paper).
`ppb/recalls/bank_other.csv`: 58 recalls that belong to other papers or cannot be read; look at them again when those papers' lists are made.

## Gemini answers checked (2026-12-24, 12:30 AM IST)
| Paper | PAPERS r1 | PAGES r1 | Rows so far | Modules A / B / C / D |
|---|---|---|---|---|
| IE & IFS | 1,782 | 1,191 | 2,973 | 606 / 591 / 635 / 1,026 |
| PPB | 1,864 | 990 | 2,854 | 970 / 845 / 555 / 152 (332 rows without an id) |
| AFM | 1,363 | 1,003 | 2,366 | PAPERS only: 492 / 259 / 348 / 235 |
| RBWM | 1,057 | 792 | 1,849 | 145 / 883 / 183 / 598 |

Rows are raw: repeats across sites are still in, many are topic names only. No broken lines; the rows that share few words with their page only spell out
short forms or use Gemini's own words (looked at 2026-12-24). Files that gave no rows are link pages, practice questions, or a page that says itself it is not confirmed.
**The sites' answers are leads only**: some keys are wrong (NIM formula, "sub-standard = D1, 25 %").
Oliveboard's "PPB May 2023" paper is really AFM: it is in `JAIIB_AFM_LATE`.
Third set `JAIIB_<PAPER>_LATE` r1 (done: IE & IFS 366, PPB 160, AFM 316, RBWM 199 rows) (Drive `web_recalls/late`): Ambitious Baba's 2023 papers and the papers Physics Wallah links openly (2024, 2025). Files behind a login are left out.

Collect with `python3 research/jaiib/tasks/collect.py <PAPER> <PAPERS|PAGES> <folder with the input files>` (joins all parts; `handoff.py pull` keeps only the last one).
Fact-source requests: `tasks/make_sources.py` (template beside it); each quote is then checked by machine against the text before it enters a fact sheet.
Raw rows stay in Drive `JAIIB/<PAPER>/research/`: some follow the sites' own wording, and this repo is public. Git gets our own-worded bank only.
