# JAIIB handoff (26 Dec 2026, 11:10 PM IST)

Read this first, then `research/jaiib/STATUS.md` (long history), `tasks/SCRIPT_RULES.md`, `tasks/BEFORE_AFTER.md`, PLAYBOOK §4c. The truth about a class is the Status line of its `script_class.md`.

## Where we are
- **PPB: 143 of 147 locked.** Left: B01c (listens r6a, r6b), B04c (r5a, r5b), C09b (r6a, r6b; Gemini 3 passed r5a at 8 / 8 / 9 / 9 on nearly the same words), D04b (r5a passed at 8 / 8 / 9 / 9; needs r5b). All past questions read, nothing missing.
- **RBWM: every class is written, every past question read, 54 of 107 locked (27 Dec, 12:10 AM IST).** 22 more need one good listen, the rest two; `go.sh` prints the list. Reworked today and at round r3: B06c, B07, B15b, B15c, B17, B21.
- **Mended 26 Dec, 11:15 PM IST:** C01b and D01b, new listens r4a and r4b (r3a of D01b and r3b of C01b were already out with the old words: they do not count).
- **B19b and C02** passed twice, but the first listener heard a text that is now only 0.94 and 0.92 like today's: one more listen each, no rework.
- Eight locked classes (B03, B06, B08, B09b, B09c, B18, B18c, C02b) were locked by the rule, and got the last light edits of the listeners afterwards, so their first listen now stands at 0.93 to 0.94. A third listen is good to have when the Geminis are free, not needed before recording.
- **IE & IFS and AFM: no scripts yet.** Waiting for reading jobs: IE & IFS caption batches 22 and 24, AFM batches 6 to 28 (Drive `_gemini/paused_jaiib/`, state `wait` in `tasks/queue/queue.tsv`). They hold recalled questions, so they go through Drive only. They stay parked until the listening is done. Then: `make_new.py`, close the bank, plans, scripts.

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
