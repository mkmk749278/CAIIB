#!/usr/bin/env python3
"""Batch listener + adjustment round by Gemini (owner, 2026-12-12: "write all set on some lessons at a time, ask Gemini
to review all of them and it itself write adjustments, then you run your content review"; one-by-one rounds cost
too many Claude agents).

  python3 tools/gemini/batch.py push <NAME> <ID> [<ID> ...] --pr N     e.g. push batch1 A03 A04 A05 A06 A08 --pr 196
  python3 tools/gemini/batch.py push <NAME> <ID> ... --task pastq --pr N  past-question pass (owner, 2026-12-14)
  python3 tools/gemini/batch.py pull <NAME>                             saves gemini_edits_<NAME>.md in each lesson
  python3 tools/gemini/batch.py apply <ID> <NAME>                       applies that lesson's edits block to its script

Per lesson Gemini gets the spoken text (with pauses, as heard) and the spoken lines with their ids. It listens as a
strict first-attempt student, writes line edits that fix what it heard, re-listens to its own edited version, and
repeats up to three rounds. It never changes a fact. We then check every edit, apply, lint, and run one content
review per batch. Same bus as handoff.py: Drive folder _gemini/handoff/<NAME>/, [GEMINI-HANDOFF] email, notify_claude.
"""
import datetime as dt
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from handoff import ROOT, REPO, drive, ist, lesson_dir, WAKE, wake_name  # noqa: E402
from open_jobs import next_job, refresh_quietly  # noqa: E402

SPOKEN = re.compile(r"^([NMRC]\d{2,3}[a-z]?) · (.*)$")

REQUEST = """---
repo: {repo}
batch: {name}
lessons: {ids}
task_type: listen-and-adjust
created_ist: {now}
return_folder: CAIIB/_gemini/handoff/{name}/
---

# Request for Gemini: listen and adjust, CAIIB lessons {ids}

This is the CAIIB course (bank exam lessons), a separate project from the documentary channel: none of the
channel's rules apply here.

## Files (open only these)
{files}

## Who listens
A first-attempt CAIIB candidate (paper: Bank Financial Management), a branch officer, not from treasury, hearing each
lesson ONCE on a phone after office, audio only, no rewind, wanting to pass in one attempt.

## What to do, lesson by lesson
1. Listen: read the `_spoken.txt` file as that student hears it. Score clarity, flow, exam_prep, keep_watching.
2. Adjust: write line edits (format below) that fix every place the student would get lost, every jump, every term
   used before it is explained, every clumsy or repeated line. Use the ids from the `_lines.txt` file.
3. Re-listen: read the lesson again WITH your edits in place, as the same student. Score again. If clarity or flow is
   under 8, or any STOPS point remains, adjust again. At most three rounds.
4. Save one file per lesson, `from_gemini_<ID>` (Google Doc or Markdown), in the return folder (format below).
When every lesson is done, save `from_gemini` (a short summary: one line per lesson with before / after scores),
send the email, and queue the wake-up job (last section).

## Rules for edits (strict)
- **Never change a fact**: no number, rate, amount, date, time limit, percentage, name of a law, rule, body or
  document, and no change to what a rule says. If you think a fact is wrong, do not edit it: list it under
  "Facts to check" with the id and why.
- You may: add a bridge or a reason, explain a term in plain words where it is first used, split a long line, move
  a sentence to an earlier or later line, drop a repeat, change a quiz question that repeats one just asked or gives
  its answer away, ask for a pause, and reword into everyday Indian bank-branch English.
- Keep the teacher's voice: warm, plain, one teacher talking to one student; no "Haha", no slang, no emojis.
- Keep every quiz answer correct after your edit. Keep counts right ("three questions" must stay three).
- Fewer, better edits beat many small ones; do not rewrite a lesson that already works.

## Be strict: how to score
- Anchors: 10 = nothing to change. 9 = near-flawless. 8 = a first-timer follows every step with small stumbles only.
  7 = one passage where the student loses the thread. 6 or less = several. Any STOPS point caps that score at 7.
- Hunt for: (a) double turns (who gives what to whom flips mid-sentence); (b) a term used before it is explained, or
  promised "later" and then used; (c) a rule and its exception that sound contradictory; (d) two or more new ideas
  inside about a minute with no breather or example; (e) a number the student must remember from minutes earlier;
  (f) a count that does not match, or "again" pointing to something that did not happen; (g) a hedge in the middle
  of a calculation; (h) a pause too short for what it asks; (i) a quiz item that gives its answer away or repeats one
  just asked; (j) words that are not everyday Indian bank-branch English.

## Edit format (exactly this, inside one fenced block marked edits)
```edits
N012 | the whole new text of line N012
N012 + | a new line, placed right after N012
N015 | DELETE
N020 | the new text [hold 4s]
```
- One edit per line. `N012 |` replaces the whole line (write the full new line, not a fragment).
- `N012 + |` adds a new line after N012 (several `N012 +` lines are added in order).
- `[hold Ns]` at the end asks for a pause of N seconds after that line.

## Each from_gemini_<ID> file starts with these lines, filled in
```
repo: {repo}
id: <ID>
clarity_before: <n>
flow_before: <n>
clarity_after: <n>
flow_after: <n>
exam_prep: <n>
keep_watching: <n>
stops_left: <number of STOPS points still open after your edits>
verdict: <PASS if clarity_after and flow_after are both 8 or more and stops_left is 0, else FIX>
```
Then: "What the student lost" (each point: quote, STOPS or POLISH, why), the edits block, "Facts to check" (or
"none"), and "Numbers checked" (every spoken calculation: right or wrong).

## When done
No email and no question to me: never draft or send an email, never ask for permission or confirmation (no pop-ups);
only save files in Drive, then the queue job below.
"""


PASTQ = """---
repo: {repo}
batch: {name}
lessons: {ids}
task_type: past-questions
created_ist: {now}
return_folder: CAIIB/_gemini/handoff/{name}/
---

# Request for Gemini: past-question pass, CAIIB lessons {ids}

This is the CAIIB course (bank exam lessons, paper: Bank Financial Management), a separate project from the
documentary channel: none of the channel's rules apply here.

## Why (owner, 2026-12-14)
"Cover all previous questions related to that lesson content, and check our content really covers them. Case studies
became important. While we narrate, tell the traps, how the examiner may ask, how it was asked earlier: with that users
pay attention and we build trust that this is not a generic course. Cover everything needed for today's level of
exams. Don't cap length."

## Files (open only these)
- The examiner's pattern, 2019 → Dec 2026 (shared by every lesson): {pattern}
{files}

Per lesson: `_spoken.txt` = the lesson as heard; `_lines.txt` = the spoken lines with their ids; `_recalls.csv` =
every recalled exam question that belongs to this lesson (cycle, source, time mark, question, numbers, the answer the
video gave, form); `_facts.md` = our fact sheet (the checked rules and figures for this lesson).

## What to do, lesson by lesson
1. **Audit coverage.** For every row of `_recalls.csv`: does the lesson, as heard, teach a student enough to answer it
   **as the exam asks it today**? Mark COVERED (give the line ids), PARTLY (what is missing), MISSING, or OUTDATED (the
   rule changed: the answer the video gave is an old figure; then the lesson must teach today's rule and name the old
   figure as a trap). The answer a video gave is a lead, never a fact: today's rule is in `_facts.md`.
2. **Fill every PARTLY and MISSING** with line edits, in teaching order, where the idea belongs (never a list pasted at
   the end). Explain, give the reason, give an example. No length cap: cover all of it, clearly.
3. **Past-exam mentions**: at the 2 to 4 points this lesson's questions hit most, one plain line that says the point
   has come up in past exams and when, using only cycles in `_recalls.csv` (e.g. "this has come up in June 2023 and
   again in December 2025"). Never "IIBF asked exactly this"; never a cycle that is not in the rows.
4. **How the examiner asks, and the traps**: where the pattern file or the rows back it, tell the student how this point
   is asked now versus earlier (for example "earlier papers asked the definition; recent papers give a case and no
   options, so you must work it out"), and the trap the examiner sets (old vs new figure, units, NOT / EXCEPT, a
   number put in to distract, direction such as premium vs discount). One or two sentences each, at the point it
   belongs.
5. **Case studies**: if this lesson's topic is asked as a case or a numerical (see the rows and the pattern), add at
   least one case in today's style: a short branch situation with all its data, where the student must derive the
   in-between figures themselves; solve it step by step with the keys of a basic calculator (+ - × ÷ % √, 12 digits),
   with a pause before each step's answer. Use only figures from `_facts.md` or plainly illustrative case data.
6. **Past-exam round** near the end, before the closing map: 6 to 12 of this lesson's recalled questions, rewritten in
   your own words (never a channel's wording), mixed forms (statement I-II-III, NOT / EXCEPT, a case, a no-options
   numerical where the lesson has numbers); each: question, a pause, then the answer with the one-line reason.
7. **Re-listen** to the lesson with your edits as a first-attempt student (a branch officer, audio only, once, on a
   phone). Fix flow: every new line must join the line before it. Up to three rounds.

## Rules (strict)
- **Facts**: every rule, figure, date or limit you add must be in `_facts.md`. If a needed fact is not there, still
  write the line but end it with ` [FACT?]`, and list it under "Facts to add" with what a primary source must confirm.
  Never change an existing fact; if you think one is wrong, list it under "Facts to check".
- Keep the teacher's voice: warm, plain, everyday Indian bank-branch English, one teacher to one student; no slang,
  no emojis, no "Haha". Do not repeat the same past-exam sentence shape in every lesson: vary it.
- Keep every quiz answer correct; never give an answer away before its pause; keep counts right.
- Numbers in spoken lines as a person says them; calculator keys in words where the student must press them.
- **Stay inside the lesson** (learned in batch 1): a row whose topic another lesson teaches (see the catalogue line in
  the row's `note`, or the lesson titles) is **not** taught here. Mark it `MISMAPPED → <lesson id>` in the audit and add
  no line for it, not even a "signpost" or a "quick bridge". Batch 1 lost a third of its edits this way (travel cash
  limits, options, futures and cross rates pasted into counter-rate lessons).
- **Round questions are new**: never reuse a worked example's numbers or scenario in the past-exam round; change the
  figures and the situation. A round of 6 good questions beats 8 with repeats.
- **Check the side of the counter** in every sum (who buys, who sells, which rung, which leg). A video's claimed answer
  can be on the wrong side (batch 1: a "rebooking" sum priced an exporter's sale on the selling side); if the row's
  answer is wrong, teach the right one and say so under "Facts to check".
- Years in digits ("June 2025"), not words; a mention says "has come up in past exams" in varied words, never
  "was tested" or "IIBF asked"; at most 4 mentions in a lesson.
- Stock phrases the course's lint refuses: "calculator ready / out / handy", "pause check", "see you in the next class",
  "let's put everything together". Write the transition in words that belong to this lesson.
- Line ids: at most 20 new lines after any one line (ids starting R or M are other voices: never use them); start the case and the round after different lines.

## Edit format (exactly this, inside one fenced block marked edits)
```edits
N012 | the whole new text of line N012
N012 + | a new line, placed right after N012
N015 | DELETE
N020 | the new text [hold 4s]
```
`N012 |` replaces the whole line; `N012 + |` adds a line after N012 (several are added in order); `[hold Ns]` asks for
a pause of N seconds after that line (use it after every question you ask the student).

## Each from_gemini_<ID> file starts with these lines, filled in
```
repo: {repo}
id: <ID>
rows: <number of recall rows>
covered_before: <n>
partly_before: <n>
missing_before: <n>
outdated: <n>
missing_after: <n, should be 0>
clarity_after: <n>
flow_after: <n>
verdict: <PASS if missing_after is 0 and clarity_after and flow_after are both 8 or more, else FIX>
```
Then: "Coverage audit" (one line per recall row: row number · COVERED / PARTLY / MISSING / OUTDATED · line ids · what
was added), the edits block, "Facts to add" (or "none"), "Facts to check" (or "none"), "Numbers checked" (every
calculation you wrote, worked twice).

## When done
No email and no question to me: never draft or send an email, never ask for permission or confirmation (no pop-ups);
only save files in Drive, then the queue job below.
"""


def lesson_recalls(lid):
    import csv
    bank = ROOT / "research/bfm/recalls/bank_mapped.csv"
    rows = list(csv.DictReader(bank.open(encoding="utf-8")))
    keep = [r for r in rows if r.get("lesson", "").strip() == lid or r.get("lesson2", "").strip() == lid]
    cols = ["cycle", "shift", "source_url", "timestamp", "question", "numbers_given", "claimed_answer", "form", "note"]
    import io
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["row"] + cols)
    for i, r in enumerate(keep, 1):
        w.writerow([i] + [r.get(c, "") for c in cols])
    return buf.getvalue(), len(keep)


def facts_for(d):
    s = (d / "script_class.md").read_text(encoding="utf-8")
    out = []
    for m in dict.fromkeys(re.findall(r"research/bfm/facts/[\w.\-]+\.md", s)):
        f = ROOT / m
        if f.exists():
            out.append(f"# {m}\n\n" + f.read_text(encoding="utf-8"))
    return "\n\n".join(out) or "(no fact sheet found: every added fact needs [FACT?])\n"


def push_pastq(name, ids, pr):
    folder = f"_gemini/handoff/{name}"
    files = []
    with tempfile.TemporaryDirectory() as t:
        pat = drive("push", folder, str(ROOT / "research/bfm/recalls/pattern_r1.md")).split()[-1]
        for lid in ids:
            d = lesson_dir(lid)
            subprocess.run([sys.executable, str(ROOT / "tools/voice/narration_text.py"), str(d)],
                           check=True, capture_output=True)
            parts = {
                "spoken": (ROOT / f".cache/narration/{d.name}_narration.txt").read_text(encoding="utf-8"),
                "lines": lines_file(d / "script_class.md"),
                "recalls": lesson_recalls(lid)[0],
                "facts": facts_for(d),
            }
            n = lesson_recalls(lid)[1]
            links = []
            for k, ext in (("spoken", "txt"), ("lines", "txt"), ("recalls", "csv"), ("facts", "md")):
                f = Path(t) / f"{lid}_{k}.{ext}"
                f.write_text(parts[k], encoding="utf-8")
                links.append(f"{k} {drive('push', folder, str(f)).split()[-1]}")
            files.append(f"- {lid} ({n} recall rows): " + " · ".join(links))
        req = PASTQ.format(repo=REPO, name=name, ids=" ".join(ids), now=ist(), files="\n".join(files), pattern=pat)
        if re.search(r"[\w.+-]+@[\w-]+\.[\w.]+|ya29\.|AIza|gh[pousr]_", req):
            sys.exit("request looks like it holds an email address or a secret: not pushed")
        job = {"action": "notify_claude", "repo": REPO, "slug": wake_name(name), "task_type": "past-questions",
               "verdict": "<PASS if every lesson passed, else FIX>", "doc_url": "<Drive link of from_gemini>",
               "summary": "<one plain line>"}
        if pr:
            job["issue"] = int(pr)
        req += WAKE.format(slug=wake_name(name), job=json.dumps(job)) + next_job(name)
        rq = Path(t) / "to_gemini.md"
        rq.write_text(req, encoding="utf-8")
        (ROOT / "course/bfm/_batches").mkdir(exist_ok=True)
        (ROOT / f"course/bfm/_batches/to_gemini_{name}.md").write_text(req, encoding="utf-8")
        rurl = drive("push", folder, str(rq)).split()[-1]
    refresh_quietly()
    print(f"Pushed request: {rurl}\n")
    print("=== WAKE-UP EMAIL (Gmail connector, to the owner's own Gmail, plain text) ===")
    print(f"Subject: [GEMINI-HANDOFF] {REPO} {name} past-questions")
    print(f"Repo: {REPO}\nLessons: {' '.join(ids)}\nTask: past-questions\nHandoff File: {rurl}\n=== END ===")


def lines_file(script: Path) -> str:
    body = script.read_text(encoding="utf-8").split("\n---\n", 1)[-1]
    out, chap = [], ""
    for para in body.split("\n\n"):
        first = para.strip().split("\n")[0]
        if first.startswith("## "):
            out.append(f"\n{first}")
        m = SPOKEN.match(first)
        if m:
            out.append(f"{m[1]} | {m[2]}")
    return "\n".join(out).strip() + "\n"


def push(name, ids, pr):
    folder = f"_gemini/handoff/{name}"
    files = []
    with tempfile.TemporaryDirectory() as t:
        for lid in ids:
            d = lesson_dir(lid)
            subprocess.run([sys.executable, str(ROOT / "tools/voice/narration_text.py"), str(d)],
                           check=True, capture_output=True)
            spoken = ROOT / f".cache/narration/{d.name}_narration.txt"
            sp = Path(t) / f"{lid}_spoken.txt"
            sp.write_text(spoken.read_text(encoding="utf-8"), encoding="utf-8")
            ln = Path(t) / f"{lid}_lines.txt"
            ln.write_text(lines_file(d / "script_class.md"), encoding="utf-8")
            su = drive("push", folder, str(sp)).split()[-1]
            lu = drive("push", folder, str(ln)).split()[-1]
            files.append(f"- {lid}: spoken text {su} · lines with ids {lu}")
        req = REQUEST.format(repo=REPO, name=name, ids=" ".join(ids), now=ist(), files="\n".join(files))
        if re.search(r"[\w.+-]+@[\w-]+\.[\w.]+|ya29\.|AIza|gh[pousr]_", req):
            sys.exit("request looks like it holds an email address or a secret: not pushed")
        job = {"action": "notify_claude", "repo": REPO, "slug": wake_name(name), "task_type": "listen-and-adjust",
               "verdict": "<PASS if every lesson passed, else FIX>", "doc_url": "<Drive link of from_gemini>",
               "summary": "<one plain line>"}
        if pr:
            job["issue"] = int(pr)
        req += WAKE.format(slug=wake_name(name), job=json.dumps(job)) + next_job(name)
        rq = Path(t) / "to_gemini.md"
        rq.write_text(req, encoding="utf-8")
        (ROOT / f"course/bfm/_batches").mkdir(exist_ok=True)
        (ROOT / f"course/bfm/_batches/to_gemini_{name}.md").write_text(req, encoding="utf-8")
        rurl = drive("push", folder, str(rq)).split()[-1]
    refresh_quietly()
    print(f"Pushed request: {rurl}\n")
    print("=== WAKE-UP EMAIL (Gmail connector, to the owner's own Gmail, plain text) ===")
    print(f"Subject: [GEMINI-HANDOFF] {REPO} {name} listen-and-adjust")
    print(f"Repo: {REPO}\nLessons: {' '.join(ids)}\nTask: listen-and-adjust\nHandoff File: {rurl}\n=== END ===")


def pull(name):
    folder = f"_gemini/handoff/{name}"
    items = json.loads(drive("rclone", "lsjson", "--files-only", f"gd:{folder}") or "[]")
    req = [f for f in items if f["Name"] == "to_gemini.md"]
    since = req[0]["ModTime"] if req else ""
    got_any = False
    with tempfile.TemporaryDirectory() as t:
        drive("rclone", "copy", "--drive-export-formats", "md,txt", "--include", "from_gemini*",
              "--max-age", "30d", f"gd:{folder}", t)
        newer = {f["Name"].split(".")[0] for f in items if f["Name"].startswith("from_gemini") and f["ModTime"] > since}
        for p in sorted(Path(t).iterdir()):
            base = p.name.split(".")[0]  # Gemini may save "x.md.md"
            if base not in newer:
                continue
            text = p.read_text(encoding="utf-8", errors="replace").lstrip("﻿")
            text = "\n".join(re.sub(r"\\([-\\`*_{}\[\]()#+.!|>~=<])", r"\1", l).rstrip() for l in text.splitlines()) + "\n"
            m = re.match(r"from_gemini_([A-D]\d+[a-z]?)$", base)
            if m:
                out = lesson_dir(m[1]) / f"gemini_edits_{name}.md"
            else:
                out = ROOT / f"course/bfm/_batches/from_gemini_{name}.md"
            out.write_text(text, encoding="utf-8")
            got_any = True
            fm = {k: v for k, v in re.findall(r"^\**(\w+)\**:\s*\**([^\n*]+)", text, re.M)[:12]}
            print(f"{p.name} -> {out.relative_to(ROOT)}  " +
                  "  ".join(f"{k}:{fm[k]}" for k in ("clarity_before", "flow_before", "clarity_after", "flow_after",
                                                     "stops_left", "verdict") if k in fm))
    if not got_any:
        print(f"no reply in CAIIB/{folder}/ newer than the request", file=sys.stderr)
        sys.exit(4)
    drive("rclone", "touch", f"gd:{folder}/claude_read")
    refresh_quietly()


NUM = re.compile(r"\d|\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|"
                 r"forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|crore|million|percent|point)\b", re.I)


def apply(lid, name):
    d = lesson_dir(lid)
    src = (d / f"gemini_edits_{name}.md").read_text(encoding="utf-8")
    m = (re.search(r"```\s*edits\s*\n(.*?)```", src, re.S)  # Docs export drops the fence label
         or re.search(r"```[^\n]*\n((?:\s*N\d+.*\n)+?)```", src))
    if not m:
        sys.exit("no ```edits block in the Gemini file")
    script = d / "script_class.md"
    s = script.read_text(encoding="utf-8")
    head, body = s.split("\n---\n", 1)
    paras = body.split("\n\n")
    # some scripts space lines with an extra blank line: keep those newlines aside so line ids still match
    pre = [len(x) - len(x.lstrip("\n")) for x in paras]
    paras = [x.lstrip("\n") for x in paras]
    idx = {}
    for i, p in enumerate(paras):
        mm = SPOKEN.match(p.split("\n")[0])
        if mm:
            idx[mm[1]] = i
    repl, adds, warn = {}, {}, []
    for raw in m.group(1).splitlines():
        raw = raw.strip()
        if not raw:
            continue
        mm = re.match(r"^([NMRC]\d{2,3}[a-z]?)\s*(\+)?\s*\|\s*(.*)$", raw)
        if not mm:
            warn.append(f"unreadable edit: {raw[:80]}")
            continue
        i, plus, text = mm[1], mm[2], mm[3].strip()
        if i not in idx:
            warn.append(f"{i}: no such line")
            continue
        if "[FACT?]" in text:
            text = text.replace("[FACT?]", "").rstrip()
            warn.append(f"{i}{' +' if plus else ''}: Gemini marked a NEW FACT: verify in the primary source before keeping")
        hold = None
        h = re.search(r"\s*\[hold (\d+)\s*s\]\s*$", text)
        if h:
            hold, text = int(h[1]), text[:h.start()].rstrip()
        if plus:
            adds.setdefault(i, []).append((text, hold))
        else:
            repl[i] = (text, hold)
    for i, (text, hold) in repl.items():
        p = paras[idx[i]].split("\n")
        old = SPOKEN.match(p[0])[2]
        if text == "DELETE":
            if NUM.search(old):
                warn.append(f"{i}: DELETE of a line with numbers or figures: check nothing testable is lost")
            paras[idx[i]] = None
            continue
        on, nn = sorted(re.findall(r"\d[\d,.]*", old)), sorted(re.findall(r"\d[\d,.]*", text))
        if on != nn:
            warn.append(f"{i}: digits differ ({on} → {nn})")
        ow = sorted(w.lower() for w in NUM.findall(old) if w)
        nw = sorted(w.lower() for w in NUM.findall(text) if w)
        if ow != nw and i not in adds:  # number words moved or changed (a split line is checked by eye)
            warn.append(f"{i}: number words differ: check every figure and that no quiz answer is given away")
        p[0] = f"{i} · {text}"
        if hold:
            p = [p[0]] + [re.sub(r"\s*\(after \"equals\"\)", "", re.sub(r"\s*·\s*H: \d+ s", "", c)) + f" · H: {hold} s"
                          if c.startswith(">") else c
                          for c in p[1:]] if len(p) > 1 else [p[0], f"> H: {hold} s"]
        paras[idx[i]] = "\n".join(p)
    for i, items in adds.items():
        base = paras[idx[i]]
        if base is None:
            warn.append(f"{i}: line deleted but lines added after it; added anyway")
        used = set(idx)
        block = []
        moved = []  # answer boxes of a split line go with the answer, not the question
        if base and i in repl:
            bl = base.split("\n")
            for k, c in enumerate(bl[1:], 1):
                if c.startswith(">"):
                    hh = re.search(r"\s*·\s*H: \d+ s\s*$", c)
                    body = c[2:hh.start()] if hh else c[2:]
                    parts = re.split(r"\s+·\s+(?=\d+ [A-Z]:)", body)
                    keep = [x for x in parts if not re.match(r"\d+ B:", x)]
                    moved += [re.sub(r"^\d+ ", "", x) for x in parts if re.match(r"\d+ B:", x)]
                    bl[k] = ("> " + " · ".join(keep) if keep else "> ") + (hh.group(0) if hh else "")
            base = "\n".join(x.replace(">  · ", "> ") for x in bl if x.strip() != ">")
        for text, hold in items:
            for c in "abcdefghijklmnopqrstuvwxyz":
                nid = f"{re.sub(r'[a-z]$', '', i)}{c}"
                if nid not in used:
                    used.add(nid)
                    idx[nid] = -1
                    break
            else:  # 26 letters used up after one line: continue as N9xx ids (never R or M: those are other speakers)
                k = 901
                while f"N{k}" in used:
                    k += 1
                nid = f"N{k}"
                used.add(nid)
                idx[nid] = -1
            if moved:
                cue = "> " + " · ".join(f"{n} {x}" for n, x in enumerate(moved, 1)) + "  (moved from the question line: check)"
                moved = []
            else:
                cue = "> 1 N: (cue to write: Gemini line)"
            cue += f" · H: {hold} s" if hold else ""
            block.append(f"{nid} · {text}\n{cue}")
        paras[idx[i]] = (base or "") + ("\n\n" if base else "") + "\n\n".join(block)
    out = head + "\n---\n" + "\n\n".join("\n" * pre[k] + p for k, p in enumerate(paras) if p is not None)
    script.write_text(out, encoding="utf-8")
    print(f"{lid}: {len(repl)} lines replaced or deleted, {sum(len(v) for v in adds.values())} added")
    for w in warn:
        print("CHECK:", w)


def main(a):
    if len(a) < 2 or a[0] not in ("push", "pull", "apply"):
        sys.exit(__doc__)
    pr = a[a.index("--pr") + 1] if "--pr" in a else None
    args = [x for x in a[1:] if x != "--pr" and x != pr]
    if a[0] == "push" and "--task" in a:
        task = a[a.index("--task") + 1]
        args = [x for x in args if x not in ("--task", task)]
        if task != "pastq":
            sys.exit("unknown --task (only pastq)")
        push_pastq(args[0], args[1:], pr)
    elif a[0] == "push":
        push(args[0], args[1:], pr)
    elif a[0] == "pull":
        pull(args[0])
    else:
        apply(args[0], args[1])


if __name__ == "__main__":
    main(sys.argv[1:])
