---
repo: CAIIB
batch: batch4
lessons: A16b A17 A18 A19 A19b
task_type: listen-and-adjust
created_ist: 2026-12-12 23:13 IST
return_folder: CAIIB/_gemini/handoff/batch4/
---

# Request for Gemini: listen and adjust, CAIIB lessons A16b A17 A18 A19 A19b

This is the CAIIB course (bank exam lessons), a separate project from the documentary channel: none of the
channel's rules apply here.

## Files (open only these)
- A16b: spoken text https://drive.google.com/file/d/1u2ryrswgOZGt3mxom8XZjdosaZZDUB2L/view · lines with ids https://drive.google.com/file/d/1G1dFSBdO0WTWFskb8sdP1Unjw5jnnKYx/view
- A17: spoken text https://drive.google.com/file/d/13TgGDfJai1W9Mnjj18gKK9DWynsuMdw5/view · lines with ids https://drive.google.com/file/d/1B6ImyqnShagJvElN_Tfap_vYcLp9CJOU/view
- A18: spoken text https://drive.google.com/file/d/1OhOshdF1j-Y_vXgR7WdPzBJHt9ch4Juu/view · lines with ids https://drive.google.com/file/d/1ZEY42RCEtw7QTlFbqsfdsSXBLqST_Cjs/view
- A19: spoken text https://drive.google.com/file/d/1n7ssTqy3YY8SMBIDjgSXSTG1CGF_EFIt/view · lines with ids https://drive.google.com/file/d/1N9pSRtKKvixaMWPqm5FaVieuB-mdMcZ-/view
- A19b: spoken text https://drive.google.com/file/d/183cuV91VldAqmh8xtji_sGdkdGlhftA-/view · lines with ids https://drive.google.com/file/d/17hLk-BDI74DhFtNt97-LW_JLYeY5lueZ/view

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
repo: CAIIB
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

## Email when done
Subject `[GEMINI-RESULT] CAIIB batch4 listen-and-adjust`, body: one line per lesson with before / after scores and
the from_gemini link.

## When you are done: wake Claude (every time)
After saving from_gemini and sending the [GEMINI-RESULT] email, save one file in Drive Studio-Queue/pending/ named
<YYYYMMDD_HHMM>_batch4_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "CAIIB", "slug": "batch4", "task_type": "listen-and-adjust", "verdict": "<PASS if every lesson passed, else FIX>", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>", "issue": 198}
```
