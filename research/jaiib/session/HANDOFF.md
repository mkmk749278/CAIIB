# JAIIB handoff (26 Dec 2026, 11:10 PM IST)

Read this first, then `research/jaiib/STATUS.md` (long history), `tasks/SCRIPT_RULES.md`, `tasks/BEFORE_AFTER.md`, PLAYBOOK §4c. The truth about a class is the Status line of its `script_class.md`.

## Where we are
- **PPB: all 147 locked (27 Dec, 9:00 AM IST).** All past questions read, nothing missing. Voice page (private): https://claude.ai/artifact/1N72bP3gUoF5EuGi2cbiud (rebuild: PLAYBOOK §9, "voice page"). Next: the owner records into Drive `JAIIB/PPB/<ID>/voice/part_N.mp3`.
- **RBWM: all 107 locked (27 Dec, 10:20 AM IST).** All past questions read, nothing missing. Voice page (private): https://claude.ai/artifact/75XCyKSHtRMehdzk4LmZwf (slug 31386c21-f5f5-4898-9d9a-922eb49df412; `build.py <state.json> rbwm`). Next: the owner records into Drive `JAIIB/RBWM/<ID>/voice/part_N.mp3`.
- The eight classes with an old first listen were heard a third time on 27 Dec: six held, B08 and B09c did not, were mended and passed both Geminis again. A third listen is worth it where the first one stands under 0.95.
- **IE & IFS and AFM: no scripts yet.** IE & IFS: all 24 caption batches in and checked (6,243 rows, 0 wrong time marks); 27 Dec, 11:35 AM IST: 16 joining jobs `JAIIB_IEIFS_NEW_1` to `_16` sent (work folder in Drive `JAIIB/_session/new_ieifs.tgz` + `IEIFS_CAPTIONS_NUM.csv`; row numbers belong to that file, never run `make_new.py IEIFS` again). Then `join_new.py`, answers for the new questions, `close_bank`, plans, scripts.
  AFM: 24 of 28 caption batches in (4,678 rows so far); out: 8, 9, 22d, 28. When in: merge the lettered parts (13a/b, 22a to d) into one folder, `check_captions.py`, `make_new.py AFM`. All of this holds recalled questions: Drive only, never git or a GitHub job.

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
