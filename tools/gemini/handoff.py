#!/usr/bin/env python3
"""Hands-free Gemini review loop for CAIIB (owner, 2026-12-12: "how Gemini and Claude talk without manual effort
through Termux in Be-Practical-with-Kishore; implement that here"). Same bus as that repo (its PLAYBOOK §11.1, §13.3):

  1. push: the spoken-text file and a self-contained request go to Drive CAIIB/_gemini/handoff/<ID>/.
  2. The session sends the printed [GEMINI-HANDOFF] email with the Gmail connector to the owner's own Gmail
     (the address is never written in git). Gemini's Gmail monitor wakes on it.
  3. Gemini reviews, saves from_gemini.md in the same folder, emails [GEMINI-RESULT], and saves one notify_claude job
     in Drive Studio-Queue/pending/. The owner's Termux studio worker comments "@claude [GEMINI-RESULT] ..." on the
     PR named in the job; the session, subscribed to that PR, wakes.
  4. pull: the newest from_gemini newer than the request -> the lesson folder (gemini_listener_<ver>.md).
  Backup bell: one send_later check-in about 15 min after the push, then pull (exit 4 = no reply yet).

  python3 tools/gemini/handoff.py push <ID> <version> --pr N     e.g. push A00 c13 --pr 195
  python3 tools/gemini/handoff.py pull <ID> <version>
  python3 tools/gemini/handoff.py status <ID>
  python3 tools/gemini/handoff.py visuals <ID> <round> --pr N    visuals fix round (2026-12-13): Gemini reads the pack +
      fix list in _gemini/visuals/, saves _inbox/gemini/<ID>/<ID>_visuals, wakes Claude; Claude renders on the runners,
      checks, and sends the next round: the owner only watches the cut that passes.
  python3 tools/gemini/handoff.py task <NAME> <version> --file request.md --pr N   any other job (2026-12-13: the
      recalled-questions hunt): the request file is sent as is, plus the wake-up step; Gemini answers with from_gemini*
      in _gemini/handoff/<NAME>/; `pull <NAME> <version>` saves it to research/bfm/inbox/gemini_<NAME>_<version>.md.

Gemini does the work; Claude gates, checks facts and decides what is kept (owner, 2026-12-15; was "reviewer only", 2026-12-08).
"""
import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from open_jobs import next_job, refresh_quietly

ROOT = Path(__file__).resolve().parents[2]
DRIVE = ROOT / "tools/drive/drive.sh"
REPO = "CAIIB"


def wake_name(name):
    """The phone worker takes small letters, digits and hyphens only; an underscore made every ABM wake-up fail (2026-12-22)."""
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')


def ist():
    return (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=5, minutes=30)).strftime("%Y-%m-%d %H:%M IST")


def drive(*args, capture=True):
    r = subprocess.run([str(DRIVE), *args], capture_output=capture, text=True)
    if r.returncode:
        sys.exit(f"drive.sh {' '.join(args)} failed:\n{r.stderr}")
    return r.stdout


def lesson_dir(lid):
    hits = [p for p in (ROOT / "course/bfm").glob("*/*") if p.is_dir() and p.name == lid]
    if not hits:  # older folder names: A01 lives in A/A1
        m = re.match(r"([A-D])0?(\d+)([a-z]?)$", lid)
        if m:
            hits = [p for p in (ROOT / "course/bfm").glob(f"{m[1]}/{m[1]}{int(m[2])}{m[3]}") if p.is_dir()]
    if not hits:
        sys.exit(f"no lesson folder for {lid}")
    return hits[0]


REQUEST = """---
repo: {repo}
id: {lid}
version: {ver}
task_type: listener-review
created_ist: {now}
return_path: CAIIB/_gemini/handoff/{lid}/from_gemini.md
---

# Request for Gemini: listener review, CAIIB lesson {lid} ({ver})

This is the CAIIB course (bank exam lessons), a separate project from the documentary channel: none of the
channel's rules apply here, and nothing from this request goes into the channel's work.

## File to open (only this one)
- Spoken text: {spoken_url}

## What to do
1. Open ONLY the spoken-text file above. Do not open the script, cue sheet, repository, earlier reviews or the web,
   and do not use memory of earlier versions of this lesson. The file begins with a prompt addressed to you as a
   first-attempt student: answer it in full, as that student.
2. Score out of 10: clarity, flow, exam_prep, keep_watching.
3. Quote every jump between topics, every term used before it is explained, every clumsy or confusing line and every
   repeat that tires the ear, each with a concrete fix, and mark each point STOPS (a student would lose the thread)
   or POLISH.
4. End with the five most important fixes, in order.

## Be strict: how to score (owner, 2026-12-12)
A blind second reviewer scored a lesson you passed at 9 / 9 two points lower on flow, and it was right: a passage
was hard to follow by ear. Your praise is not useful to us; your faults are. Score as a tired student who hears it
once and cannot rewind.
- **Anchors.** 10 = nothing to change. 9 = near-flawless, only wording polish. 8 = a first-timer follows every step
  with small stumbles only. 7 = one passage where the student loses the thread. 6 or less = several.
- **Any STOPS point caps that score at 7.** A STOPS point is any place a first-time listener would get lost, misled or
  have to guess. When in doubt between STOPS and POLISH, call it STOPS.
- **Hunt for these, passage by passage**, and report every one you find:
  a. double turns: a sentence where who gives what to whom flips mid-sentence (e.g. a customer's action described,
     then labelled from the bank's side in the same breath);
  b. a term or idea used before it is explained, or used when the lesson said it comes later;
  c. a rule and its exception that sound like they contradict each other;
  d. two or more new ideas inside about a minute with no breather or example between them;
  e. a number the student must remember from minutes earlier, or figures never said together in one place;
  f. a count that does not match what was heard (five rungs, four rates, three steps…), or a word like "again" or
     "as before" that points to something that did not happen;
  g. a hedge or exception dropped into the middle of a calculation;
  h. a pause too short for what it asks (key presses, working a multiplier, a long multiplication);
  i. a quiz item that gives its answer away, repeats one just asked, or tests what was said seconds ago;
  j. words that do not sound like everyday Indian bank-branch English.
- Check every spoken number and calculation and say whether each is right.
- PASS only if clarity and flow are both 8 or more AND there is no STOPS point.

## How to answer (exactly this, every time)
Save a Markdown file or Google Doc named `from_gemini` at the return_path above (Drive folder
CAIIB/_gemini/handoff/{lid}/, the same folder as this request). Start it with these lines, filled in:

```
repo: {repo}
id: {lid}
version: {ver}
task_type: listener-review
completed_ist: <YYYY-MM-DD HH:MM IST>
clarity: <n>
flow: <n>
exam_prep: <n>
keep_watching: <n>
verdict: <PASS if clarity and flow are both 8 or more and no STOPS point, else FIX>
```
Do not send any email. If something stops you (the file will not open, the prompt is unclear), use `verdict: QUESTION` and ask in
short numbered questions instead.
"""

# Listening, batch and research answers are read straight from Drive (2026-12-23: 176 notices for finished work had
# filled the phone's queue, one every 5 minutes). Only visuals rounds still wake through the phone (WAKE_PHONE).
WAKE = """
## When you are done
Work without asking me anything and without any step that needs my tap: never draft or send an email, never ask
for permission or confirmation (owner, 2026-12-21: no pop-ups). Only save files in Drive. Saving from_gemini in this
folder is the finish: Claude looks there itself. Do not save anything in Drive Studio-Queue/.
"""

WAKE_PHONE = """
## When you are done: wake Claude (every time)
Work without asking me anything and without any step that needs my tap: never draft or send an email, never ask
for permission or confirmation (owner, 2026-12-21: no pop-ups). Only save files in Drive. After saving from_gemini,
save one file in Drive Studio-Queue/pending/ named
<YYYYMMDD_HHMM>_{slug}_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{job}
```
"""


def push(lid, ver, pr):
    spoken = ROOT / f".cache/narration/{lid}_narration.txt"
    if not spoken.exists():
        sys.exit(f"no {spoken}: run tools/voice/narration_text.py {lid} --prompt first")
    folder = f"_gemini/handoff/{lid}"
    with tempfile.TemporaryDirectory() as t:
        sp = Path(t) / f"{lid}_{ver}_spoken.txt"
        sp.write_text(spoken.read_text(encoding="utf-8"), encoding="utf-8")
        out = drive("push", folder, str(sp))
        url = out.split()[-1]
        req = REQUEST.format(repo=REPO, lid=lid, ver=ver, now=ist(), spoken_url=url)
        if re.search(r"[\w.+-]+@[\w-]+\.[\w.]+|ya29\.|AIza|gh[pousr]_", req):
            sys.exit("request looks like it holds an email address or a secret: not pushed")
        slug = wake_name(lid)
        job = {"action": "notify_claude", "repo": REPO, "slug": slug, "task_type": "listener-review",
               "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>"}
        if pr:
            job["issue"] = int(pr)
        req += WAKE.format(slug=slug, job=json.dumps(job)) + next_job(lid)
        rq = Path(t) / "to_gemini.md"
        rq.write_text(req, encoding="utf-8")
        local = lesson_dir(lid) / f"to_gemini_{ver}.md"
        local.write_text(req, encoding="utf-8")
        rurl = drive("push", folder, str(rq)).split()[-1]
    print(f"Pushed request: {rurl}\nSpoken text:    {url}\nLocal copy:     {local.relative_to(ROOT)}\n")
    print("=== WAKE-UP EMAIL (Gmail connector, to the owner's own Gmail, plain text) ===")
    print(f"Subject: [GEMINI-HANDOFF] {REPO} {lid} {ver} listener-review")  # version in the subject: Gmail threads same-subject mails and Gemini wakes only on a new thread
    print(f"Repo: {REPO}\nLesson: {lid} ({ver})\nTask: listener-review\nHandoff File: {rurl}\n=== END ===")
    if pr:
        print(f"\nThen: subscribe_pr_activity on PR #{pr}, and one send_later check-in about 15 min from now.")


VISUALS = """# [GEMINI-HANDOFF] {repo} {lid} {ver} visuals-fix · from Claude, {now}

You and Claude work this loop together without the owner in between (owner, 2026-12-13: "make seamless connection
between both of you"). Do the whole task on your own, start to end; where you must choose, pick the safest option.

## Task
Open Drive folder CAIIB/_gemini/visuals/. Read VISUALS_START_HERE.md and do the **fix round** for lesson {lid}:
start from `{lid}_current_code.txt`. `{lid}_fixlist.md` first asks you to **watch the latest cut as an audience** (link
inside) and fix everything a viewer would notice, then gives the machine checks Claude ran on that cut and Claude's own
quality points. Fix all of it in the code yourself, run the rulebook self-check, and save the whole file as before:
CAIIB/_inbox/gemini/{lid}/{lid}_visuals (plus a short `{lid}_visuals_report`: beats added per chapter, anything you
could not do). If your sandbox can run code, check your file compiles before saving.

Claude then pulls it, runs the gate, renders the next cut on GitHub's runners, runs the same checks and either sends
you the next fix list the same way or sends the cut to the owner.
"""


def visuals(lid, ver, pr):
    slug = wake_name(lid)
    req = VISUALS.format(repo=REPO, lid=lid, ver=ver, now=ist())
    job = {"action": "notify_claude", "repo": REPO, "slug": slug, "task_type": "visuals-fix",
           "verdict": "DONE", "doc_url": "<Drive link of " + lid + "_visuals>", "summary": "<one plain line>"}
    if pr:
        job["issue"] = int(pr)
    req += WAKE_PHONE.replace("After saving from_gemini,",
                        "After saving " + lid + "_visuals,").format(slug=slug, job=json.dumps(job)) + next_job(lid)
    folder = f"_gemini/handoff/{lid}"
    with tempfile.TemporaryDirectory() as t:
        rq = Path(t) / "to_gemini.md"
        rq.write_text(req, encoding="utf-8")
        rurl = drive("push", folder, str(rq)).split()[-1]
    print(f"Pushed request: {rurl}\n")
    print("=== WAKE-UP EMAIL (Gmail connector, to the owner's own Gmail, plain text) ===")
    print(f"Subject: [GEMINI-HANDOFF] {REPO} {lid} {ver} visuals-fix")
    print(f"Repo: {REPO}\nLesson: {lid} ({ver})\nTask: visuals-fix\nHandoff File: {rurl}\n=== END ===")


def task(name, ver, pr, file):
    # One folder holds one open request: a second round under the same name overwrites it (2026-12-24: six of seven
    # ABFM recall batches were lost that way). Parallel batches need their own names: ABFM_RECALLS_5, _6 ...
    items = json.loads(drive("rclone", "lsjson", "--files-only", f"gd:_gemini/handoff/{name}") or "[]") if name + "/" in \
        drive("rclone", "lsf", "--dirs-only", "gd:_gemini/handoff").split("\n") else []
    req = max((f["ModTime"] for f in items if f["Name"] == "to_gemini.md"), default="")
    # HANDOFF_REPLACE=1: put a better text in place of the same waiting request (never one that a Gemini holds)
    if req and not os.environ.get("HANDOFF_REPLACE") and not any(f["ModTime"] > req for f in items if f["Name"].startswith("from_gemini")):
        sys.exit(f"{name} already has a request without an answer: pushing {ver} would overwrite it. Use another name.")
    slug = wake_name(name)
    req = Path(file).read_text(encoding="utf-8").replace("{now}", ist())
    job = {"action": "notify_claude", "repo": REPO, "slug": slug, "task_type": "research",
           "verdict": "DONE", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>"}
    if pr:
        job["issue"] = int(pr)
    req += WAKE.format(slug=slug, job=json.dumps(job)) + next_job(name)
    with tempfile.TemporaryDirectory() as t:
        rq = Path(t) / "to_gemini.md"
        rq.write_text(req, encoding="utf-8")
        rurl = drive("push", f"_gemini/handoff/{name}", str(rq)).split()[-1]
    print(f"Pushed request: {rurl}\n")
    print("=== WAKE-UP EMAIL (Gmail connector, to the owner's own Gmail, plain text) ===")
    tag = "ABM-HANDOFF" if name.startswith("ABM_") else "GEMINI-HANDOFF"  # ABM wakes only its own chat (owner, 2026-12-21)
    print(f"Subject: [{tag}] {REPO} {name} {ver} research")
    print(f"Repo: {REPO}\nTask: {name} ({ver}) research\nHandoff File: {rurl}\n=== END ===")


def pull(lid, ver):
    folder = f"_gemini/handoff/{lid}"
    items = json.loads(drive("rclone", "lsjson", "--files-only", f"gd:{folder}") or "[]")
    req = [f for f in items if f["Name"] == "to_gemini.md"]
    since = req[0]["ModTime"] if req else ""
    cands = sorted((f for f in items if re.match(r"from_gemini", f["Name"], re.I) and f["ModTime"] > since),
                   key=lambda f: f["ModTime"])
    if not cands:
        print(f"no reply in CAIIB/{folder}/ newer than the request ({since or 'no request'}); "
              "also search Gmail for [GEMINI-RESULT]", file=sys.stderr)
        sys.exit(4)
    # A long answer comes as several files ("..._part2"); keep them all (2026-12-23: only the newest was fetched before).
    part = lambda f: (re.search(r"_part(\d+)", f["Name"], re.I) or [None, "1"])[1]
    here = [f for f in cands if re.search(rf"_{re.escape(ver)}(?![0-9])", f["Name"])] \
        or [f for f in cands if re.match(r"from_gemini(_part\d+)?(\.|$)", f["Name"], re.I)] or cands[-1:]  # no round in the names: every part (2026-12-24)
    files = {part(f): f for f in here}  # the newest of each part
    f = files.get("1") or files[min(files, key=int)]
    texts = {}
    with tempfile.TemporaryDirectory() as t:
        for n, x in files.items():
            sub = Path(t) / n
            sub.mkdir()
            drive("rclone", "copy", "--drive-export-formats", "md,txt", "--include", f"{Path(x['Path']).stem}*",
                  "--max-age", "30d", f"gd:{folder}", str(sub))
            got = sorted(sub.iterdir(), key=lambda q: (len(q.name), q.name))
            if not got:
                sys.exit(f"could not download {x['Path']}")
            tx = got[0].read_text(encoding="utf-8", errors="replace").lstrip("\ufeff")
            if x["Name"].endswith(".docx") or x.get("Size", 0) < 0 or x["Name"] == "from_gemini":  # Google Doc export
                tx = "\n".join(re.sub(r"\\([-\\`*_{}\[\]()#+.!|>~=<:&])", r"\1", l).rstrip() for l in tx.splitlines()) + "\n"
            texts[n] = tx
    text = texts.get("1") or texts[min(texts, key=int)]
    try:
        out = lesson_dir(lid) / f"gemini_listener_{ver}.md"
    except SystemExit:  # a research task, not a lesson
        subj = lid.split("_")[0].lower()  # ABM_RECALLS -> research/abm/inbox (a second subject, 2026-12-21)
        box = ROOT / f"research/{subj}/inbox"
        out = (box if box.is_dir() else ROOT / "research/bfm/inbox") / f"gemini_{lid}_{ver}.md"
    if "1" not in texts:
        print(f"WARNING: only part(s) {', '.join(sorted(texts))} are there; the first part is missing", file=sys.stderr)
    for n, tx in sorted(texts.items()):
        (out if n == "1" else out.with_name(f"{out.stem}_part{n}.md")).write_text(tx, encoding="utf-8")
    if len(texts) > 1:
        print(f"{len(texts)} parts saved: {', '.join(sorted(texts))}")
    fm = {}
    for line in text.splitlines()[:25]:
        m = re.match(r"^[\s*•-]*\**(\w+)\**:\**\s*(.+?)\s*$", line)
        if m and m[1] in ("clarity", "flow", "exam_prep", "keep_watching", "verdict", "version") and m[1] not in fm:
            fm[m[1]] = m[2].strip("* ")
    print(f"{f['Name']} ({f['ModTime']}) -> {out.relative_to(ROOT)}")
    print("  ".join(f"{k}: {v}" for k, v in fm.items()))
    drive("rclone", "touch", f"gd:{folder}/claude_read")  # open_jobs.py lists the answers without this mark
    if fm.get("version") and fm["version"] != ver:
        print(f"WARNING: the reply is for version {fm['version']}, not {ver}", file=sys.stderr)


def main(a):
    if len(a) < 2 or a[0] not in ("push", "pull", "status", "visuals", "task"):
        sys.exit(__doc__)
    if a[0] == "status":
        print(drive("rclone", "lsf", "--format", "tsp", f"gd:_gemini/handoff/{a[1]}"))
        return
    lid, ver = a[1], (a[2] if len(a) > 2 and not a[2].startswith("--") else sys.exit("give the version, e.g. c13"))
    pr = a[a.index("--pr") + 1] if "--pr" in a else None
    if pr and not pr.isdigit():
        sys.exit(f"bad PR number {pr}")
    if a[0] == "visuals":
        visuals(lid, ver, pr)
    elif a[0] == "task":
        task(lid, ver, pr, a[a.index("--file") + 1])
    else:
        push(lid, ver, pr) if a[0] == "push" else pull(lid, ver)
    refresh_quietly()


if __name__ == "__main__":
    main(sys.argv[1:])
