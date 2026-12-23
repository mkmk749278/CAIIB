# JAIIB: status

Work order: PLAYBOOK §4c (eight steps). No script before its module's question bank and fact sheet are closed.
Folders: `research/jaiib/<paper>/`, later `course/jaiib/<paper>/`; Drive `CAIIB/JAIIB/<PAPER>/`. Papers: `ieifs`, `ppb`, `afm`, `rbwm`.

| Step | IE & IFS | PPB | AFM | RBWM |
|---|---|---|---|---|
| 1 Official syllabus (units / sub-topics) | 45 / 380 done | 55 / 417 done | 35 / 291 done | 30 / 278 done |
| 2a Video list (recall + previous-year classes) | 141 | 148 | 155 | 148 |
| 2b Captions fetched (Drive `JAIIB/<PAPER>/_downloads/captions`) | 0 | queued first | 0 | 0 |
| 2c Papers and web pages (rows, raw; all collected 2026-12-24) | 3,339 | 3,014 | 2,682 | 2,048 |
| 2c2 One clean list, no raw row lost (machine count) | cut, not sent (`JAIIB_IEIFS_BANK_*`) | 1,169 questions (`ppb/recalls/bank.csv`); captions still to join | cut, not sent (`JAIIB_AFM_BANK_*`) | jobs 1, 2 with Gemini, rest to send |
| 2d Question bank closed | no | no | no | no |
| 4 Fact rows (quotes checked by machine) | no | all modules: 1,687 rows (`ppb/facts/facts_all.csv`) | no | no |
| 4b Today's answer for every past question, gaps filled | no | with Gemini (`JAIIB_PPB_ANSWERS_1`-`8`) | no | no |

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

## PPB facts, state (2026-12-24, 3:05 AM IST)
`tasks/check_sources.py` looks for every quote in the official text (Acts in Drive `BRBL/_law`, RBI texts in Drive `ABM/_downloads/rbi_text` and `JAIIB/PPB/_downloads/rbi_text`, fetched from rbi.org.in).
Column `check`: **ok** = quote stands in the text; **web** = we could not open the page ourselves yet: do not teach before it is checked; **concept** / **no quote** = textbook idea without a law, check for sense.
One invented quote was found (Internal Ombudsman "30 days") and dropped. Next: the ANSWERS round fills what the past questions need; then the rows whose figure is not in the quote.
Order of tools for the next paper: `collect.py` → `make_bank.py` → `check_bank.py` → `make_sources.py` → `check_sources.py` → `make_answers.py` (`make_sources.py` holds the unit groups and leads per paper).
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
