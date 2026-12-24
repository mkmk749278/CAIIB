# JAIIB: status

Work order: PLAYBOOK §4c (eight steps). No script before its module's question bank and fact sheet are closed.
Folders: `research/jaiib/<paper>/`, later `course/jaiib/<paper>/`; Drive `CAIIB/JAIIB/<PAPER>/`. Papers: `ieifs`, `ppb`, `afm`, `rbwm`.

| Step | IE & IFS | PPB | AFM | RBWM |
|---|---|---|---|---|
| 1 Official syllabus (units / sub-topics) | 45 / 380 done | 55 / 417 done | 35 / 291 done | 30 / 278 done |
| 2a Video list (recall + previous-year classes) | 141 | 148 | 155 | 148 |
| 2b Captions (Drive `JAIIB/<PAPER>/_downloads/captions`; about one video a minute) | queued 4th | arriving since 11:27 AM IST, 24 Dec; `tasks/make_captions.py PPB <next batch no> <work dir>` sends the new ones to Gemini; PPB's fetch is finished: 146 of 148 videos (MRma1aLPKfA, 5 h 23 min, and UVVSHh5kw90 have no captions on YouTube). By 3:30 PM IST, 24 Dec all batches 1-26 and the 4-paper video are read: 4,457 rows, no wrong time mark; batch 27 in too: 4,484 rows in all. Joining to the bank since 3:42 PM IST: jobs JAIIB_PPB_NEW_1-14 (`make_new.py PPB <out> 340`; never rerun it before the join: the sent row numbers are in Drive `JAIIB/PPB/_new/sent`), sent and collected with `round.py`, then `join_new.py`. **BANK CLOSED 6:00 PM IST, 24 Dec: 2,245 different questions, each with an answer (7 recalls unclear)**; `answers.csv`, `facts_all.csv` 2,117 facts (proof round in: 117 not yet confirmed by machine, 6 of them asked and marked LOOK AGAIN). 52 repeats joined. Class plan drafted: `ppb/course_plan.csv`, 67 classes (A 24, B 26, C 11, D 6); plan jobs with `make_plan.py` (story and rules in `ppb/tasks_plan_extra.md`), examiner's pattern in (`ppb/recalls/pattern.md`); **all plans in (7:55 PM IST): every fact and past question stands in one class; accepted in `ppb/plans/A_status.md` ... `D_status.md`, 18 splits more in B, C, D: 95 classes + revision classes.** 87 facts still `web` (machine could not open the page): prove before the class that uses them locks. **First script A01 r1 sent 6:57 PM IST** (`make_script.py`, rules in `tasks/SCRIPT_RULES.md`); r1 came back 7:25 PM, mended (`course/jaiib/ppb/A/A01/script_class.md` c1, all 16 past questions), two fresh listeners: 7 and 7.5 clarity, 8 flow, 9 exam; their faults fixed (c2), second round: flow 6 (second half jumped), so it was rebuilt (c3), third round 9/9/9/9 and 8/8/9/9: **A01 LOCKED 8:45 PM IST**. A01b, A02, A03, A03b, A04, A04b r1 came back complete but read like a textbook: second pass `make_liven.py` (with `tasks/BEFORE_AFTER.md`) sent 8:50 PM, answers go to `.cache/jaiib/scripts_in/<class>_r2`, then `take_script.py`, `listen.py`; second passes of A01b, A02, A03, A03b, A04 are in and with two listeners each (9:25 PM); A05, A06, A07 second pass sent; first drafts out: A05b, A06b, A09, A09b, A10 (A08 needs steps 1, 2, 4: `make_script.py` takes only one range) | queued 3rd | all 147 videos that could be fetched are in Drive (5 PM IST, 24 Dec); **all 29 batches read: 4,665 rows, 0 broken, no wrong mark**; **joined 8:15 PM IST, nothing lost: 1,919 different questions**; **BANK CLOSED 9:20 PM IST: 1,794 different questions, each with an answer (9 recalls unclear)**; facts 1,691, 195 of them not yet confirmed: `JAIIB_PROOF_9-11`, `CURRENT_9` out, `JAIIB_RBWM_PATTERN` out; class plan drafted: `rbwm/course_plan.csv`, 50 classes, story in `rbwm/tasks_plan_extra.md` (Bhadra Bank, Davanagere); when the pattern is in: `rbwm/recalls/pattern.md`, then `make_plan.py RBWM` |
| 2c Papers and web pages (rows, raw; all collected 2026-12-24) | 3,339 | 3,014 | 2,682 | 2,048 |
| 2c2 One clean list, no raw row lost (machine count) | 1,356 lines, every raw row counted | 1,169 questions (`ppb/recalls/bank.csv`); captions still to join | 1,346 lines, every raw row counted | 1,055 questions, every raw row counted |
| 2d Question bank closed | no | no | no | no |
| 4 Fact rows (quotes checked by machine; AFM sums worked out again) | 1,644 rows (`ieifs/facts/facts_all.csv`): 828 quotes found, 255 not confirmed yet, 561 textbook ideas | 1,935 rows (`ppb/facts/facts_all.csv`): 1,425 quotes found, 151 not confirmed yet, 359 textbook ideas | 1,229 rows (`afm/facts/facts_all.csv`): 363 quotes found, 30 not confirmed yet, 836 textbook ideas | 1,470 rows (`rbwm/facts/facts_all.csv`): 876 quotes found, 101 not confirmed yet, 493 textbook ideas |
| 4b Today's answer for every past question (web list; `<paper>/recalls/answers.csv`) | done: 1,199 questions | done: 1,087 | done: 1,227 | done: 979 |
| 4c Is each fact still today's rule? (2026-12-24) | done: column `today` in facts_all.csv (SAME / PROVED / CHANGED / REPLACED; COMING = date and new figure; LOOK AGAIN = official text still to open); answers that a change touched are corrected | same | same | same |

**First paper: PPB**: most sub-topics (417), 3,014 raw recalled rows, and it shares lending, KYC and digital topics with RBWM.
**Exam:** next cycle expected May 2027, so rules as at 31 Dec 2026 (dates for 2027 not yet on IIBF's page, 2026-12-23).
Past cycles on this syllabus: May and Oct/Nov of 2023, 2024, 2025, 2026 (Nov 2026: 1, 22, 28, 29 Nov).
**Syllabus splits** come from the bold headings and commas of IIBF's PDF (`build_syllabus.py`), checked word for word: a few ids are single words
("Power", "Rail"), read them with their unit's name.

## Where the scripts stand (25 Dec 2026, 12:01 AM IST)
- PPB LOCKED: A01, A01b, A02, A03b, A04. A03: one of two final listens in (9 / 9 / 9.5 / 9); lock when r2b is 8+.
- Rewritten live by Claude (c2), first two listens asked: A04b, A05, A06. How: `tasks/clean_cues.py`, then a line file for `tasks/edit_lines.py`, then `tasks/own_pass.sh` (checks, withdraws Gemini's second-pass job, queues the listeners). Then `take_fixes.py`, second listens, `lock.py`.
- Drafts that still need the live rewrite (asked from Gemini, slow; Claude does the next one by hand if no answer): A05b, A06b, A07, A08, A08b, A09, A09b, A10. First drafts asked: A11; waiting: A11b, A12, A12b, A13. Then A14 to A24b, B, C, D.
- To lock a class: `tasks/lock_check.py` (every past question against the final words), `script_check.py`, two fresh listeners at 8+, `tasks/lock.py` (status line and greetings row).
- Open proof: A06, 50 partners (Companies (Miscellaneous) Rules 2014, Rule 10): official text not seen yet.
- IE & IFS captions: all videos are down from the phone. Batches 1 to 8, 11, 13, 14 in and checked (3,292 rows, no wrong marks); 9, 10, 12, 15, 16, 17 with Gemini; 18 to 24 waiting.
- AFM captions: the phone is still fetching.
- RBWM: bank closed; pattern and proof 9 to 11 open; then the class plans.

## Wanted in shared files
- `tools/gemini/handoff.py pull`: saves only the newest `from_gemini*` part of a split answer and falls back to `research/bfm/inbox`.

**Phone:** `tools/phone/status.sh`. The PPB captions folder also holds some 460 videos of ABM, ABFM and BRBL (the phone saved what it had): `make_captions.py` takes only the ids in our `videos.tsv`.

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
