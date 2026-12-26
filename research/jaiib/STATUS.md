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

## Where the scripts stand (25 Dec 2026, 9:58 AM IST; session on the owner's main account, branch `claude/jaiib-ppb-2`)
- **GitHub lanes (owner's idea, 26 Dec 2026):** listening jobs go to Gemini 1 and 2 as files in `tasks/github_test/` (job lists `GEMINI1.md`, `GEMINI2.md`; answers on the branches `gemini/listen-1`, `-2`); about one answer a minute against four or five an hour through Drive. Tools `gh_give.sh`, `gh_pull.sh`. The owner pastes one line into the chat (the GitHub connection is not there when a Gemini wakes by itself). Past-question lists stay in Drive: this repo is public.
- **Drive lane paused (owner, 26 Dec 2026, 1:45 PM IST: "Pause handoff through drive for sometime instead we do fully test GitHub side"):** no new JAIIB request goes to Drive; the unanswered ones lie in Drive `_gemini/paused_jaiib/` and stand as `wait` in `tasks/queue/queue.tsv`. To start again: `.cache/jaiib/loop.sh` (or `round.py queue.tsv 25`). RBWM plans, IE & IFS and AFM captions hold recalled questions, so they cannot go into this public repo: they wait for a private place or for Drive.
- **PPB LOCKED (129): A01, A01b, A02, A03, A03b, A04, A04b, A05, A05b, A06, A06b, A07, A07b, A08, A08b, A09, A09b, A10, A10b, A11, A11b, A12, A12b, A13, A13b, A14, A14b, A15, A15b, A16, A16b, A17b, A18, A18b, A19, A19b, A19c, A20, A20b, A21b, A22, A22b, A23, A23b, A24, A24b, A24c, AR, B01, B01b, B02, B02b, B02c, B03, B03b, B03c, B04, B04b, B05, B05b, B06, B06b, B07, B07b, B08b, B09, B09b, B09c, B09d, B10, B10b, B11, B11b, B12, B12b, B12c, B13, B13b, B14, B14b, B15, B15b, B16, B16b, B16c, B17, B17b, B18, B18b, B20, B20b, B21, B21c, B22, B22b, B22c, B23, B23b, B24, B24b, B25, B26, B26b, BR, C01, C01b, C02b, C03b, C04, C04b, C04c, C05, C05c, C06, C07, C07b, C08, C08b, C10, C11b, D01, D01b, D02, D03, D03b, D04, D05, D06, DR.** A21, B07, B08, B12, B16b, B17b: one 7 for clarity, reworked, second listens asked. **Year-end proof:** PMEGP (B24b): approved to 31 Mar 2026; ministry still paid margin money in Oct 2026 (PIB PRID 2329819), continuation for the next five years not yet approved; DAY-NRLM subvention for 2026-27 (B25 says 4.5 % in 2025, RBI notification 12806): no newer circular found; look again at both at the 31 Dec freeze. A16: 9s by Gemini 2 on the reworked text; the older 7s do not count, so one more listen is needed (r1b open).
- **Locks taken back on 25 Dec (A02, A04b, A06b) are locked again with a second listener.** A05, A07b and A16b got their second listener the same day. `tasks/listeners.py PPB <class>` shows who listened; `lock.py` now refuses a class with one listener. Since 11:33 AM the shared pool itself gives a class only to a Gemini that has not heard it.
- **Written live by Claude, with the listeners:** A05 (order of three lines mended after r3, r4 open), A07, A07b, A08, A08b, A09, A09b, A10, A10b, A11, A11b, A12, A12b, A13, A13b, A14, A14b, A15, A15b, A16, A16b, A17, A17b, A18, A18b, A19, A19b, A19c, A20, A20b, A21, A21b, A22, A22b, A23, A23b, A24, A24b, A24c (first listens asked or waiting). **Module A is written in full except the revision class AR.**
- **How (much faster than Gemini drafts, and better: first listens 9 to 9.5):** `make_script.py PPB <class> r1 1-20 <class> --dry` makes the folder with facts and questions; `show_class.py <class>` prints them; Claude writes `spoken || card || hold` lines; `build_class.py <class> <file>` makes script_class.md; `script_check.py`, `template_lines.py`; `queue_listen.sh <class> r1` puts two blind listens in the queue; `round.py <queue.tsv> 11` sends and collects. No first draft and no LIVEN job from Gemini any more.
- **Splits made on 25 Dec** (too many ideas for one class): A07b, A10b, A13b, A14b, A15, A15b, A16b, A17b, A18b, A19b, A19c, A20b, A21b, A22b, A23b, A24c (`course_plan.csv`, `plans/A_status.md`).
- **Queue:** `tasks/queue/queue.tsv` is a copy of the working file (`.cache/jaiib/queue.tsv`); state `open` = the request is in Drive. A new session copies it back and looks in Drive before it sends anything.
- **Next to write in PPB: nothing.** All classes and the four revision classes (AR, BR, CR, DR) are written (25 Dec 2026, 7:05 PM IST) and queued for two different listeners. Next: read answers, mend, lock; `tasks/order_queue.py` puts the classes that need one more listener first. Then the other three papers: RBWM (plans open), IE&IFS and AFM (captions, then banks, then plans).
- **Before a lock, by hand:** every past question of `questions.csv` against the final words (these classes have no Gemini part 2, so `lock_check.py` cannot do it), `script_check.py`, two fresh listens at 8 or more, `lock.py`.
- **Every past question of the PPB bank is accounted for (25 Dec):** 2,379 rows, 134 of them second wordings kept in the `also` / `extra` columns of `answers.csv`; `tasks/spare_check.py` finds the spoken line for each one of units A1 to B8. Branch taken over by another bank (0152): proof is RBI Commercial Banks Interest Rate on Deposits Directions 2025, para 7(9) (the fact rows named there are wrong).
- **SEBI informant reward (D04):** Rs 10 crore, second amendment of 5 Aug 2021 (reg. 7D, "one crore" replaced by "ten crores"; text read in the notified copy, look at SEBI's consolidated text at the freeze).
- **Rule changed in 2026:** DRT Presiding Officer 5 years or age 70, Tribunal Reforms Act 2026 s. 17(1)(a) (ministry corrigendum 10 Oct 2026 read; B12c); the fact sheet row N17-7 is out of date.
- **Proofs open:** A13 N038a, employee of a ship-manning agency: from the past-question key; RBI (FED MD 14/2015-16 para 3.6) speaks only of the agency. A05 N020a, a minor with a guardian not "either or survivor": from past-question keys and bank practice, no RBI line seen. A06, 50 partners: the text of Rule 10 agrees on Indian Kanoon and IBC Laws, official copy not seen. A09b, Official Languages Rule 5: official text not seen. A13b, FCRA: PIB note of 22 Jul 2026 read; the Amendment **Bill** 2026 was not law in what we found; Amendment **Rules** of 22 Jun 2026 are taught (purpose and State on the certificate). Look at both again at the freeze (31 Dec), also the 25 % during suspension (Rule 14) and the nine months for FC-4.
- **RBWM:** pattern in (`rbwm/recalls/pattern.md`), proofs 9 to 11 and CURRENT_9 merged. Class plans: A01 to A05, B01 to B17 and C05 to C07 are in and complete (`rbwm/plans/`, open rows decided in `CHECKS.md`); B18 to B22, C01 to C04, D01 to D16 with Gemini.
- **IE & IFS:** caption batches 9 to 17 are in and checked (0 broken rows); 18 to 21 with Gemini, 22 to 24 waiting. Then `make_new.py`.
- **AFM:** all 155 captions are in Drive; batches 1 to 5 were done before, 6 to 28 (117 videos) are made and wait at the end of the queue (request files: Drive `JAIIB/AFM/_bank/caption_requests`; 13 and 22 are split in parts).

## Wanted in shared files
- `tools/gemini/handoff.py pull`: saves only the newest `from_gemini*` part of a split answer and falls back to `research/bfm/inbox`.

**Phone:** `tools/phone/status.sh`. The PPB captions folder also holds some 460 videos of ABM, ABFM and BRBL (the phone saved what it had): `make_captions.py` takes only the ids in our `videos.tsv`.

## Sources
Public pages of pw.live, bankersadda, adda247, oliveboard, careerpower, edutap, ambitiousbaba, learningsessions, one page at a time (no refusals on 2026-12-23).
Guidely's papers need a login: left out. All raw text is in Drive, never in git.
Request files: `tasks/make.py`; pull with `tools/gemini/handoff.py pull JAIIB_<PAPER>_PAPERS r1`.
**Shared pool (`tools/gemini/pool.py`):** write to the CAIIB session directly, `session_014NUgNhbYB7hf52woThm4NK`.
**Drive sharing:** the owner said "No need" (25 Dec, about 2 PM IST) to turning off "editors can share" on the CAIIB folder. Leave it, do not ask again.
**No stop point (owner, 25 Dec 2026, in the JAIIB session: "Remove the pause and carry on"). The pause of 25 Dec 12:30 PM IST is lifted.**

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
