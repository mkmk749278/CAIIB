---
repo: CAIIB
id: A00
version: c13
task_type: listener-review
created_ist: 2026-12-12 20:21 IST
return_path: CAIIB/_gemini/handoff/A00/from_gemini.md
---

# Request for Gemini: listener review, CAIIB lesson A00 (c13)

This is the CAIIB course (bank exam lessons), a separate project from the documentary channel: none of the
channel's rules apply here, and nothing from this request goes into the channel's work.

## File to open (only this one)
- Spoken text: https://drive.google.com/file/d/1wTy_13ybvxUcbXD0UPu0BLPUucJQzZyD/view

## What to do
1. Open ONLY the spoken-text file above. Do not open the script, cue sheet, repository, earlier reviews or the web,
   and do not use memory of earlier versions of this lesson. The file begins with a prompt addressed to you as a
   first-attempt student: answer it in full, as that student.
2. Score out of 10: clarity, flow, exam_prep, keep_watching.
3. Quote every jump between topics, every term used before it is explained, every clumsy or confusing line and every
   repeat that tires the ear, each with a concrete fix, and mark each point STOPS (a student would lose the thread)
   or POLISH.
4. End with the five most important fixes, in order.

## How to answer (exactly this, every time)
Save a Markdown file or Google Doc named `from_gemini` at the return_path above (Drive folder
CAIIB/_gemini/handoff/A00/, the same folder as this request). Start it with these lines, filled in:

```
repo: CAIIB
id: A00
version: c13
task_type: listener-review
completed_ist: <YYYY-MM-DD HH:MM IST>
clarity: <n>
flow: <n>
exam_prep: <n>
keep_watching: <n>
verdict: <PASS if clarity and flow are both 8 or more, else FIX>
```
Then send a short email with the subject `[GEMINI-RESULT] CAIIB A00 listener-review` (the from_gemini link in the
body). If something stops you (the file will not open, the prompt is unclear), use `verdict: QUESTION` and ask in
short numbered questions instead.

## When you are done: wake Claude (every time)
After saving from_gemini and sending the [GEMINI-RESULT] email, save one file in Drive Studio-Queue/pending/ named
<YYYYMMDD_HHMM>_a00_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "CAIIB", "slug": "a00", "task_type": "listener-review", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini>", "summary": "<one plain line>", "issue": 192}
```
