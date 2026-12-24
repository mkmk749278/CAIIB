# BRBL_PLAN_A5 r1: class plans for CAIIB BRBL (Banking Regulations and Business Laws), A19 to A23

Every past question is now answered by our numbered facts. Next come the class plans. In our last subject the scripts were written first and checked against the past questions afterwards: points were squeezed in late, the flow broke, and 95 classes had to be repaired twice. So this time **the plan decides where every fact and every past question lives before one spoken word is written.** Write plans, not scripts.

## Input (Drive `_gemini/handoff/BRBL_PLAN_A5/`): one small pack for each class
- **A19 State Bank of India** (A5.1): `A19_facts.csv` (49 rows, last A5.1f49), `A19_questions.csv` (0 rows)
- **A20 Regional Rural Banks** (A5.2): `A20_facts.csv` (47 rows, last A5.2f47), `A20_questions.csv` (19 rows, last A5.2-19)
- **A21 Public sector banks, the law for them, and selling the Government's shares** (A5.3 A5.4 A5.5): `A21_facts.csv` (50 rows, last A5.5f14), `A21_questions.csv` (7 rows, last A5.5-1)
- **A22 Co-operative banks and private sector banks** (A5.6 A5.7): `A22_facts.csv` (22 rows, last A5.7f5), `A22_questions.csv` (8 rows, last A5.6-8)
- **A23 Payments banks, small finance banks, local area banks** (A5.8 A5.9): `A23_facts.csv` (28 rows, last A5.9f4), `A23_questions.csv` (70 rows, last A5.9-25)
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

No coaching provider's words. No new rule, figure or date that is not in the facts: if one is needed, write `[FACT?]`. Save in parts of two or three classes: `from_gemini_BRBL_PLAN_A5_r1_part1.md`, `_part2.md` …, each part complete in itself, and check at the end that every part is saved.
