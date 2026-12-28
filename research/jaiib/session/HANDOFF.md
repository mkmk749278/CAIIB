# JAIIB handoff (26 Dec 2026, 11:10 PM IST)

Read this first, then `research/jaiib/STATUS.md` (long history), `tasks/SCRIPT_RULES.md`, `tasks/BEFORE_AFTER.md`, PLAYBOOK §4c. The truth about a class is the Status line of its `script_class.md`.

**28 Dec, 10:53 AM IST, counting slip:** "BLOCKED ACCOUNT" and "ASBA" text made `grep LOCKED` count IE & IFS D08 and AFM A25b as locked. Both were still drafts (D08 7 / 7 in round 2). Mended, round 3 on GitHub.
Count only by the Status line (`^- Status: .{0,12}LOCKED`); fin.sh, st.sh, news.sh, multi.py, jaiib_voice.sh and build.py now do. The live IE & IFS voice page still holds the old D08: update it after the lock.

## Where we are
- **PPB: all 147 locked (27 Dec, 9:00 AM IST).** All past questions read, nothing missing. Voice page (private): https://claude.ai/artifact/1N72bP3gUoF5EuGi2cbiud (rebuild: PLAYBOOK §9, "voice page"). Next: the owner records into Drive `JAIIB/PPB/<ID>/voice/part_N.mp3`.
- **RBWM: all 107 locked (27 Dec, 10:20 AM IST).** All past questions read, nothing missing. Voice page (private): https://claude.ai/artifact/75XCyKSHtRMehdzk4LmZwf (slug 31386c21-f5f5-4898-9d9a-922eb49df412; `build.py <state.json> rbwm`). Next: the owner records into Drive `JAIIB/RBWM/<ID>/voice/part_N.mp3`.
- **IE & IFS: all 104 locked (28 Dec, 9:03 AM IST).** Every past question read, nothing missing. Voice page (private): https://claude.ai/artifact/QEY5SmWCBqQDBS3dhmoaz4 (slug bc260284-e894-4db5-a218-b64254f4cc81; `tools/voice/jaiib_voice.sh ieifs`, then `build.py <state.json> ieifs`; new pages need `declare_capabilities {"artifact": {}}` for the ticks). Next: the owner records into Drive `JAIIB/IEIFS/<ID>/voice/part_N.mp3`.
- The eight classes with an old first listen were heard a third time on 27 Dec: six held, B08 and B09c did not, were mended and passed both Geminis again. A third listen is worth it where the first one stands under 0.95.
- **28 Dec, 12:16 PM IST: IE & IFS 104 of 104 LOCKED (D08 last, round 6: 8.5 and 9), so all four JAIIB papers are locked, 463 classes. Netting moved from D08 to D09. Voice pages: only Voice studio (PLAYBOOK §9).**
- **28 Dec, 12:53 PM IST: IE & IFS 104 of 104 locked, AFM 105 of 105 (`col.sh` now needs more than two minutes: run it in the background and wait for the end).** Past-question jobs AFM Y03, IEIFS Y07 and X51 were read by Claude against the final words (nothing missing after five short lines) and closed; from X57 to X60 the classes D17, D30, D31 and D33 are read and locked, the other classes of those jobs still wait for a Gemini. **The X and Y jobs lived only in the GitHub list (open chats of Gemini 1 and 2), so nobody did them when the chats were closed.** Now a class whose two listens have passed gets its own job in Drive, `JAIIB_<PAPER>_COVER_Z<class>` (`cover.py make`, copy as `to_gemini.md`), which the pool gives out before listens; `col.sh` brings the answer into `.cache/cov_in`.
- **IE & IFS and AFM: scripts run (27 Dec, 3:55 PM IST).** Work folder: Drive `JAIIB/_session/ie_work.tgz` (unpack in `.cache/jaiib`; row numbers belong to it: never run `make_new.py` again for either paper).
  - **IE & IFS written and with the listeners:** A01–A23, B01–B11, B16–B19, C07–C13 (short source `research/jaiib/ieifs/src/<ID>.txt`, copy to `.cache/script_ie/`). Plans still out: B12–B15, C01–C06, D27–D39. Next to write: C14–C23, D01–D26, then the rest when their plans come.
  - **Method:** Claude writes the class from facts, questions and plan. Helpers in `research/jaiib/session/tools/` (copy to `.cache/`): `pack.sh C14` (everything for a class) → write `.cache/script_ie/C14.txt` → `holds.py C14` → `put.sh C14 r1` (build, checks, two listens) → `greet.py C14`; `col.sh` (what is new, scores); `p2.py A20_r1a` (a listener's OLD/NEW list), `ap.py A20_r1a:1,2,4` (puts the chosen ones in), `refresh.py A20` (rebuilds and gives open requests the new words).
  - **Lock:** two different Geminis at 8+ on every score, then `cover.py read IEIFS <folder> <class>` with zero open (jobs `JAIIB_IEIFS_COVER_A1`… are out), then `lock.py`. Good on listens already: A02, A12, A13, A18.
  - **Style learned from the listeners:** say every scheme's and term's exam name aloud once in full; percentage points; bridge every jump; nothing in a quiz that was not taught; no "nobody must", "the net", "recalls"; a quiz question says exactly what it asks.
  - **AFM:** 98 classes; plans in for A14–A17, A21–A26b, B01–B18, D01–D21; out: A01–A13b, A18–A20, C01–C28. No AFM script yet.
  Older notes:
  IE & IFS: every caption row joined (bank 2,283 questions); answers round: 9 of 12 jobs checked and written (`close_bank2.py`), out: `ANSWERS_14`, `_20`, `_21`, `PATTERN_IEIFS`. **Class list ready: 103 classes** (`research/jaiib/ieifs/split.py` writes `course_plan.csv` and `plan_split.csv`; run it again after new questions or facts). Story and rules: `ieifs/tasks_plan_extra.md` (Tawa Bank, Itarsi; Mythili, Deshraj, Anusuya).
  Next: last three answers → `split.py` → `make_proof.py` for the new facts marked web → pattern to Drive `JAIIB/IEIFS/_plan/pattern.md` → `make_plan.py IEIFS <out> <ranges>` (18 jobs) → scripts.
  AFM: 14 of 15 joining jobs written (bank 2,341 questions, 1,051 new); out: `JAIIB_AFM_NEW_11` (write it alone, then `make_answers2.py AFM <out> 21`), `ANSWERS_11` to `_20`. Then `make_pattern.py AFM`, class list, plans. Answers saved as Google Docs carry hidden characters: `.cache/normnew.py <PAPER>` before `join_new.py`. Official texts for `check_answers.py`: Drive `BRBL/_law`, `ABM/_downloads/rbi_text`, `JAIIB/PPB/_downloads/rbi_text`.
  Raw caption rows stay in Drive, never in git or a GitHub job. **Keep the queue filled (owner, 27 Dec: "All gemini are doing nothing at all"): when a round is out, look again after 20 to 25 minutes and have the next jobs ready.**

- **A session without the Drive key** (Claude's "Default" environment; the key is in "Full") can still run this loop: `restore.sh` fails at its first line, so run its `cp` and `touch` lines by hand, then `gh_pull.sh`. **Never run `go.sh` / `lists.py` there before the older answers are back:** about 26 RBWM answers were only in Drive, and the tool then offers those classes again and writes new words into files that were already read. Naming such a job in `GEMINI1.md` makes `auto.py` copy the answer from Drive into git.

## Start in a new session
1. The old session is `session_014NUgNkEk7ShstN25YNWbcg`. Two sessions must not work on this at once: delete its scheduled tasks "JAIIB: continue the work" and "JAIIB: hourly restart if the work has stopped" first (`list_triggers`), then make your own.
2. Branch from fresh `origin/main`. `bash research/jaiib/session/restore.sh` puts the working folder `.cache/jaiib` back (tools and class sources from here, older answers and question packs from Drive `JAIIB/_session/jaiib_work.json`).
3. In `.cache/jaiib/pr.sh` put your own branch name and session link. It saves the tools here (`save.sh`), commits, opens the PR and merges it.

## The loop, every 15 to 20 minutes
1. `bash .cache/jaiib/rbwm/go.sh` and `timeout 90 bash .cache/jaiib/newdrive.sh` side by side, then `go.sh` again: it shows PPB scores, "one listen from locking" and "ready:".
2. `rbwm/ans.sh` shows new RBWM reports with numbered edits. `rbwm/apr.py C07_r2a:1,3` applies the good ones. Leave out edits that give an answer away, change a fact, or flatten the story.
3. `rbwm/mk.sh CLASS…` builds and checks; `rbwm/sim.py CLASS` compares the heard words with today's; `rbwm/lk.sh CLASS <past questions> r1a r2b` locks (counts in `ppb_ready.txt`; put `SHARED=1` in front for the classes in its SYLLABUS-POINT COUNTS line). PPB: `tasks/build_class.py`, `tasks/lock.py`.
4. Any score under 8 on today's words: mend every place the listener names, then a new round name (`P=RBWM bash tasks/queue_listen.sh CLASS r3 2`). Never put new words under a name that was already read.
5. `close_stale.py`, `status.py`, `rstat.py`, then `pr.sh "title" "body"`.

## Rules that stay
- Lock only with two **different** Geminis, all four scores 8 or more, each naming faults, on nearly today's words (similarity 0.95 or more), and every past question answered.
- The owner never pastes anything ("Make it seamlessly automatic"). `.github/workflows/jaiib-auto.yml` moves waiting listens to Drive and collects the answers; if it has ended: `gh api -X POST repos/mkmk749278/caiib/actions/workflows/jaiib-auto.yml/dispatches -f ref=main`.
- **Drive is the automatic road.** Tested 26 Dec: a Gemini woken by email has no GitHub connection (Gemini 1 and 5 both said so), so GitHub works only in a chat the owner writes in.
- Never delete a file that another account made in Drive: ask again under `_T2` (auto.py does it).
- This session owns `research/jaiib/**`, `course/jaiib/**` and `jaiib-auto.yml`. ABFM, BRBL, ABM, BFM, the app, CLAUDE.md, PLAYBOOK and `tools/gemini/pool.py` belong to the CAIIB session.

## To prove again at the year-end rule check
NPS gazette, PMEGP, DAY-NRLM, SEBI informant reward, A05 N020a, A13 N038a, 50 partners (Rule 10), Official Languages Rule 5, FCRA, number of rating agencies (details in STATUS.md).

## State, 27 Dec 2026, 9:30 PM IST (IE & IFS and AFM)
- **AFM: every class script is written (105 of 105).** IE & IFS: all 104 written. PPB 147 and RBWM 107 are locked. What remains for both papers: two listens by different Geminis (8 or more), past-question coverage with zero open, lock.
- `.cache` is lost with the container. Copies of the helpers are in `research/jaiib/session/tools/`; env `P=AFM` or `P=IEIFS` chooses the paper.
- One round: `gh_in.sh` and `col.sh` (collect) → `st.sh > .cache/st.out` → `need.py` (who needs a next round) → `fx.sh <PAPER> <class_rN a or b>` (read the fixes) → `ap.py <class_rN>:all` or `:1,3` (use them) → `put.sh <class> x dry` (must PASS) → `snd.sh <PAPER> <how many> <class>:rN` → `lanes.py go <open cover jobs, without JAIIB_>` → PR.
- Coverage: `mkq.py <classes>` → `cover.py make <PAPER> JAIIB_<PAPER>_COVER_Xnn <classes>` → answers in `.cache/cov_in` → `cr.py <PAPER> <classes>` → `ins.py <dir>` for missing lines → `autolock.py` with `GO=1`. Second rounds are Ynn with `ONLY=<file of question ids>`.
- **Never** run `put.sh` on a locked class (it removes the lock). **Never** run `research/jaiib/afm/split.py`.
- Facts to re-check at the fact freeze: CSR profit test (Corporate Laws (Amendment) Bill 2026 would raise Rs 5 crore to 10 crore; not found passed), HRA cities at 50 per cent.
