# Timed practice in our Android app: a proposal (1 Jan 2027, nothing built)

Written by the bank jobs session. The app belongs to the other session: nothing in `app/` or `tools/app/` was touched. What stands in the app today was read in `Tests.kt` on 1 Jan 2027.

## Why the CAIIB test does not fit
| | CAIIB test in the app today | First exam of a bank |
|---|---|---|
| Clock | one for the paper | one for each part, 20 minutes; the part shuts, minutes cannot be carried over |
| Wrong answer | nothing lost; the app says "answer every one" | a quarter of the mark; leaving a question is a skill |
| Questions | single | many in sets: one table or one puzzle, four or five questions |
| Result | right out of 100 | right, wrong, left, **seconds**, marks after the quarter |
| Options | four | five |

## Four pieces, smallest first
1. **Three tries (after a class).** Three questions, each with its own seconds from the plan (15 to 50). When the time is over the question is not taken away; it turns grey and says "over the time". Then the fast way in two lines.
2. **Ten in six minutes (one kind).** Ten questions of one class. The result names two things only: how many right, and how many seconds over. The button "leave it" is as large as the options, and a question left at the right moment is praised.
3. **One room (20 minutes).** One part of the first exam with its own clock, sets of questions, and a list to jump in. On a phone the table or the clues stay on top, folded to one line by a tap, and the questions slide below. A puzzle needs paper: the app says so at the start.
4. **The first exam (three rooms, 60 minutes).** As in the official table, each room shuts by itself.

## After every test
- Marks as the exam counts them: right minus a quarter of wrong; beside it the line "without your guesses: …", so the student sees whether guessing paid.
- Each lost question gets one of four names by a tap: did not know, slip, too slow, should have left it (class S03). The next day's ten come from that list.
- **The same test again without a clock**, one tap. Marks with and without the clock side by side: the gap is speed, the rest is knowledge.
- No rank, no "safe score", no promise of a cut-off.

## What the app would need
- In the question data: five options, `set` (the common text or clues), `seconds`, and for a test `rooms` (name, minutes, questions) and `penalty` (0.25). Our files in Drive `BANKJOBS/questions/*.json` already have `set`, `seconds`, `work` and a reason for most wrong options.
- The sentence "There is no negative marking" must hang on the test, not on the app.
- Saving seconds for each answer.
- Each first-exam part: IBPS clerk 30 / 35 / 35 questions, officer 30 / 35 / 35 with reasoning worth 40 marks and maths 30, SBI officer 40 / 30 / 30, rural banks 40 / 40 without English and with other times. So rooms come from data, never from code.

## Order
Pieces 1 and 2 first, with M01 and R01, when a pilot video is approved; 3 when about 20 classes of a part are ready; 4 when all three parts are. Free, like the classes, until the owner decides otherwise.
**To decide later (owner):** own tab for bank jobs or a second app? Recommended: one app, and the student chooses at the first start; the CAIIB screens stay clean.
