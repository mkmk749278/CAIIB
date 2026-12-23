# JAIIB: status

Work order: PLAYBOOK §4c (eight steps). No script before its module's question bank and fact sheet are closed.
Folders: `research/jaiib/<paper>/`, later `course/jaiib/<paper>/`; Drive `CAIIB/JAIIB/<PAPER>/`. Papers: `ieifs`, `ppb`, `afm`, `rbwm`.

| Step | IE & IFS | PPB | AFM | RBWM |
|---|---|---|---|---|
| 1 Official syllabus (units / sub-topics) | 45 / 380 done | 55 / 417 done | 35 / 291 done | 30 / 278 done |
| 2a Video list (recall + previous-year classes) | 141 | 148 | 155 | 148 |
| 2b Captions fetched (Drive `JAIIB/<PAPER>/_downloads/captions`) | 0 | queued first | 0 | 0 |
| 2c Papers with Gemini (`JAIIB_<PAPER>_PAPERS` r1, Drive `JAIIB/<PAPER>/_downloads/web_recalls/papers`) | 10 files | 12 files | 8 files | 9 files |
| 2c Web pages with Gemini (`JAIIB_<PAPER>_PAGES` r1, same place, `pages`) | 34 | 37 | 33 | 29 |
| 2d Question bank closed | no | no | no | no |

**Exam:** next cycle expected May 2027, so rules as at 31 Dec 2026 (dates for 2027 not yet on IIBF's page, 2026-12-23).
Past cycles on this syllabus: May and Oct/Nov of 2023, 2024, 2025, 2026 (Nov 2026: 1, 22, 28, 29 Nov).
**Syllabus splits** come from the bold headings and commas of IIBF's PDF (`build_syllabus.py`), checked word for word: a few ids are single words
("Power", "Rail"), read them with their unit's name.

## Wanted in shared files
- `tools/gemini/handoff.py pull`: saves only the newest `from_gemini*` part of a split answer and falls back to `research/bfm/inbox`.

## Sources
Public pages of pw.live, bankersadda, adda247, oliveboard, careerpower, edutap, ambitiousbaba, learningsessions, one page at a time (no refusals on 2026-12-23).
Guidely's papers need a login: left out. All raw text is in Drive, never in git.
Request files: `tasks/make.py`; pull with `tools/gemini/handoff.py pull JAIIB_<PAPER>_PAPERS r1`.
**Stop point (owner, 2026-12-23): JAIIB pauses Fri 25 Dec 12:30 PM IST; everything merged by 12:00 PM.**

## Gemini answers checked
| Job | Rows | Check |
|---|---|---|
| RBWM_PAPERS r1 | 1,057 (2023-05 272, 2023-11 264, 2024-05 180, 2024-11 208, 2026-05 133) | 0 broken, 4 rows loosely worded, 1 practice-only file rightly skipped; answers are leads only (NIM formula and "D1 25 %" keys are wrong) |

Collect with `python3 research/jaiib/tasks/collect.py <PAPER> <PAPERS|PAGES> <folder with the input files>` (joins all parts; `handoff.py pull` keeps only the last one).
Raw rows stay in Drive `JAIIB/<PAPER>/research/`: some follow the sites' own wording, and this repo is public. Git gets our own-worded bank only.
