# BRBL_PLAN_A4 r1: class plans for CAIIB BRBL (Banking Regulations and Business Laws), A14 to A18

Every past question is now answered by our numbered facts. Next come the class plans. In our last subject the scripts were written first and checked against the past questions afterwards: points were squeezed in late, the flow broke, and 95 classes had to be repaired twice. So this time **the plan decides where every fact and every past question lives before one spoken word is written.** Write plans, not scripts.

## Input (Drive `_gemini/handoff/BRBL_PLAN_A4/`): one small pack for each class
- **A14 The first balance sheet: accounts, audit, special audit** (A4.1 A4.2 A4.5): `A14_facts.csv` (36 rows, last A4.5f3), `A14_questions.csv` (64 rows, last A6.7-4)
- **A15 Returns, records and the inspector** (A4.3 A4.4 A4.6 A4.7): `A15_facts.csv` (47 rows, last A4.7f4), `A15_questions.csv` (31 rows, last A4.7-1)
- **A16 When a bank is taken over, and when two become one** (A4.8 A4.9): `A16_facts.csv` (43 rows, last A4.9f21), `A16_questions.csv` (9 rows, last A4.9-6)
- **A17 When a bank closes: moratorium and winding up** (A4.10): `A17_facts.csv` (55 rows, last A4.10f55), `A17_questions.csv` (10 rows, last A4.10-10)
- **A18 What it costs to break the law: penalties** (A4.11): `A18_facts.csv` (21 rows, last A4.11f20), `A18_questions.csv` (8 rows, last A4.11-8)
- `facts`: `fid`, sub-topic, point, other version, trap. `questions`: `qid`, question, how many times recalled, which exam cycles, our proven answer and the facts behind it.
- How the examiner asks today: `CAIIB/_gemini/handoff/BRBL_PATTERN/` (answer r1), if you can open it. How our classes sound: GitHub `mkmk749278/CAIIB`, `course/spec/lesson_spec.md`.
First say, for each file, how many rows you see and the last id. If a count differs from the list above, stop and say so.

## Learners
Bank officers, tired, on a phone at night, not from this subject, first attempt. After our classes they must be able to answer **every** past question, and new ones built on the same facts.

## For each class, in order
1. **Goal**, one line. **Opening**: the scene of **the one story of this module** (`story.md`, read it first) that carries this class. No second story; the case at the end has other people.
2. **Steps**: 5 to 9 steps. Each step grows out of the one before it (say the link in one line: "she has the target; now who does it?"). A list the examiner asks for in order is taught as a story in that order, with a memory hook of our own.
3. **Depth**: asked often = taught slowly with an example; asked once = one clear line; never asked but in the syllabus = one line or a card. Say which for each step.
4. **Confusions**, 3 to 5: the two things officers mix up, and the one-line test that separates them. Take them from the `trap` column and from the questions.
5. **Mind map**: centre, branches, leaves (max 4 words a leaf). It must hold the whole class.
6. **Sums**, where the topic has them: our own numbers, worked twice, on a basic calculator (+ − × ÷ % √).
7. **Case**: one 5-mark case in today's style with 3 to 5 questions, and **5 past-exam style questions** on points the case does not touch. Our own words.
8. **Homework**: one question; the next class answers it inside its opening story.

## The table that we check by machine (most important)
One ```csv for each class: `lesson,step,fids,qids` (ids separated by a space). Rules:
- every `fid` and every `qid` of the pack stands in the table exactly once as taught; a question goes to the step whose facts answer it;
- a fact or question that belongs to another class: a row with step `MOVE` and the target lesson in front, e.g. `A04,MOVE,A1.7f12,A1.7-31`;
- a fact that only repeats another one: step `SAME`;
- a question whose proven answer you think is wrong, or that the facts do not really answer: step `CHECK`, and one line below the table that says why.
Do not write ranges ("f1 to f9") and do not leave any out. We run a script on these tables: a missing id sends the whole job back.

At the end: does any class need something taught later? Is a class too full or too thin? Say it in two lines each; we decide.

No coaching provider's words. No new rule, figure or date that is not in the facts: if one is needed, write `[FACT?]`. Save in parts of two or three classes: `from_gemini_BRBL_PLAN_A4_r1_part1.md`, `_part2.md` …, each part complete in itself, and check at the end that every part is saved.
