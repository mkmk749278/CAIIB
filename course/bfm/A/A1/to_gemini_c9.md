---
repo: CAIIB
id: A01
version: c9
task_type: listener-review
created_ist: 2026-12-12 21:46 IST
return_path: CAIIB/_gemini/handoff/A01/from_gemini.md
---

# Request for Gemini: listener review, CAIIB lesson A01 (c9)

This is the CAIIB course (bank exam lessons), a separate project from the documentary channel: none of the
channel's rules apply here, and nothing from this request goes into the channel's work.

## File to open (only this one)
- Spoken text: https://drive.google.com/file/d/1yAQw6T2RLKFwFHitZ_XvJ7pYLKxHwwqz/view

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
CAIIB/_gemini/handoff/A01/, the same folder as this request). Start it with these lines, filled in:

```
repo: CAIIB
id: A01
version: c9
task_type: listener-review
completed_ist: <YYYY-MM-DD HH:MM IST>
clarity: <n>
flow: <n>
exam_prep: <n>
keep_watching: <n>
verdict: <PASS if clarity and flow are both 8 or more and no STOPS point, else FIX>
```
Then send a short email with the subject `[GEMINI-RESULT] CAIIB A01 c9 listener-review` (the from_gemini link in the
body). If something stops you (the file will not open, the prompt is unclear), use `verdict: QUESTION` and ask in
short numbered questions instead.

## When you are done: wake Claude (every time)
After saving from_gemini and sending the [GEMINI-RESULT] email, save one file in Drive Studio-Queue/pending/ named
<YYYYMMDD_HHMM>_a01_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "CAIIB", "slug": "a01", "task_type": "listener-review", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>", "issue": 193}
```
