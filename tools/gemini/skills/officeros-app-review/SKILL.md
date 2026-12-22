---
name: officeros-app-review
description: Test, review and improve the OfficerOS exam app (mock tests for CAIIB, ABM, JAIIB) as a student, an examiner and a phone tester, then fix the screens. Use for every [GEMINI-HANDOFF] whose task name starts with APP_, and whenever a mock paper, a question set or an app screen has to be checked before students see it.
---
# OfficerOS app review (v1, 2026-12-22)

**The bar (owner):** "next-gen… should fall in love". A bank officer opens this at 10 PM, tired, on a phone, after a full day at the branch. If they would
not open it again tomorrow, it has failed, however correct it is. **The second bar:** one wrong answer in a mock test loses that officer's trust for good.

You do the testing and the screen fixes. Claude checks every claim and every line of code, and decides what goes in. Work to the end without asking the owner
anything and without permission pop-ups.

## The kit (Drive `_gemini/app_kit/app_kit.zip`)
| File | Use |
| --- | --- |
| `1_blind_paper.md` | all questions, **no answers**. Pass 1 uses only this file |
| `2_answers.md` | the marked answers, the reasons, the calculator keys and the lesson lines that teach each. **Closed until pass 1 is saved** |
| `app/` | the app as students will get it. Serve it (`python3 -m http.server -d app 8000`) and open `http://localhost:8000` at 393 × 851 |
| `src/` | the files you may change: `app.css`, `app.js`, `index.html` |
| `walk.py` | the machine walk: about a minute and a half, `python3 walk.py app --out report` |

## Honesty rules (a review that breaks one is thrown away)
1. **Report only what you ran or read.** If the browser or `walk.py` did not run in your sandbox, write `NOT RUN` and the error. Never describe a screen you did
   not open, and never write PASS for a step you skipped.
2. **Save pass 1 before you open `2_answers.md` or `app/`.** The answers you got wrong are the useful part: a question that a careful reader misreads will be
   misread in the exam hall. Never change a pass 1 answer afterwards.
3. **A rule needs its own text**: RBI, FEDAI, FEMA, ICC, BIS or IIBF, with the link and the paragraph. A coaching site, a blog or your memory is a lead: write `LEAD`.
   Rules as at **31 December 2026**.
4. **Praise is not a finding.** One line on what must not be changed is enough.
5. Figures in Indian style (₹2,00,000 crore). Plain, simple English.

## Pass 1: sit the paper (student, blind)
Read `1_blind_paper.md` once, in order, as an officer who has watched the lessons. For every question write: your answer, `sure` or `guess`, and `unclear` with the
exact words if you had to read it twice or if two answers looked right. Work every sum with a basic calculator only (+ − × ÷ % √): write the keys. Save the table.

## Pass 2: check the paper (examiner)
Open `2_answers.md`. For every question:
- **Answer:** does yours match? If not, work it again from the start and say which one is right and why.
- **One right answer only:** can a well-read officer argue for another option? Name it and the rule text.
- **Conditions:** is anything missing that changes the figure (day count, "already scaled", loan type, original or remaining maturity, what "net" means)?
- **Reasons:** is each "why you picked this" the true slip? Does each usual wrong figure come out of the slip it names? Recompute it.
- **Give-aways:** the longest option is right, one option is in another style, the false statement is always the last, or one question answers another.
- **Taught:** does the lesson line quoted really teach what the question needs? If not: `NOT TAUGHT`.
- **Exam shape:** is this how the Dec 2025 and Dec 2026 papers asked it? Say which kinds of question are missing from the paper.

## Pass 3: the machine walk
Run `walk.py`. Paste its full last output. A fault it prints is a finding. If you think the walk itself is wrong, say why.

## Pass 4: the officer at 10 PM (use it, don't read it)
Do these with a real browser at phone size, and screenshot each step:
1. First open: what do you understand in 5 seconds? What would you press?
2. Quick ten in Coach mode: get three wrong on purpose, one of them while "Sure". Did the explanation make you *see* the slip, in words you'd use?
3. Full paper in Exam mode: ten questions, a flag, a blank, the calculator for a sum, close the page, open it again.
4. Finish early. Read the result. Do you know what to do **tomorrow night**?
5. "Your misses": does fixing one feel good?
Then answer in three honest lines: would I open it tomorrow, why, and what nearly made me close it?

**Look for:** a wait, a dead tap, a jump of the page, a word an officer would not know, a message that blames, thumb reach (the main button sits low), the text
at arm's length, too much on one screen, a moment that deserves a small reward and has none, anything that looks like every other quiz app.

## Fixing (only when the task says FIX)
- Change only `app.css`, `app.js`, `index.html`. **Never edit a question, an answer, a figure or a rule**: put those in the findings.
- Keep: the slate, ivory, amber, sage and coral look; Caveat for board lines only, DM Sans for the rest; the first screen is a question; "How sure are you?"; "Sure, but
  wrong" first in the result; the exam calculator exactly as it is; saved tests of students who already use it (`officeros-mock-v1`) must still open.
- No new library, no outside address, no tracking, no ads, no login, no streak guilt, no fake numbers ("10,000 officers"), no countdown to sell something.
- No stand-alone page weight above 600 KB. Works with no internet. Motion under 400 ms, and none when the phone asks for less motion.
- Run `walk.py` again on your version. **It must print PASS**, and you must look at every changed screen at 360 × 640 and 393 × 851.

## What to hand back (in the task's folder `_gemini/handoff/<TASK>/`)
`from_gemini_<TASK>_<round>` with exactly these parts:
1. **Ran:** passes done, and `NOT RUN` with the reason for the rest. Walk output.
2. **Verdict:** `READY`, `FIX FIRST` (any High) or `NOT READY`.
3. **Findings**, worst first, in one ```csv block: `id,level,where,what_is_wrong,why_it_matters,exact_fix,source_url,source_para`.
   Level: **High** = a wrong or arguable answer, a lost test, a wrong score; **Medium** = a student is misled or stuck; **Low** = polish. `where` = question id or screen.
   `exact_fix` = the full new wording or the change, ready to paste.
4. **Pass 1 table** in one ```csv block: `id,my_answer,sure_or_guess,unclear_words,match` for **every** question, the matches too.
5. **The officer's three lines**, then **the five changes that would make an officer fall in love**, in order, each with: what they see, why it brings them back, how big a job.
6. On FIX tasks: `app_<round>.zip` in the same folder with only the changed files, and one line per change.
