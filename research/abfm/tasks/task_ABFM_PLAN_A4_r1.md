# ABFM_PLAN_A4 r1: class plans for CAIIB ABFM (Advanced Business and Financial Management), A17 to A21

Every past question is now answered by our numbered facts. Next come the class plans. In our last subject the scripts were written first and checked against the past questions afterwards: points were squeezed in late, the flow broke, and 95 classes had to be repaired twice. So this time **the plan decides where every fact and every past question lives before one spoken word is written.** Write plans, not scripts.

## Input (Drive `_gemini/handoff/ABFM_PLAN_A4/`): one small pack for each class
- **A17 Leadership** (A5.4): `A17_facts.csv` (29 rows, last A5.4f19), `A17_questions.csv` (24 rows, last A5.6-4)
- **A18 Motivation: needs and factors, and the process theories (two classes: split where the ideas divide)** (A5.5): `A18_facts.csv` (52 rows, last A5.5f28), `A18_questions.csv` (88 rows, last D4.6-1)
- **A20 Controlling: basics, types, the control process, planning and control** (A6.1 A6.2 A6.3 A6.4 A6.5 A6.6 A6.7): `A20_facts.csv` (55 rows, last A6.7f7), `A20_questions.csv` (26 rows, last A6.8-24)
- **A21 Control techniques and information technology** (A6.8 A6.9): `A21_facts.csv` (43 rows, last A6.9f9), `A21_questions.csv` (28 rows, last C3.2-9)
- `facts`: `fid`, sub-topic, point, other version, trap. `questions`: `qid`, question, how many times recalled, which exam cycles, our proven answer and the facts behind it.
- How the examiner asks today: `CAIIB/_gemini/handoff/ABFM_PATTERN/` (answer r1), if you can open it. How our classes sound: GitHub `mkmk749278/CAIIB`, `course/spec/lesson_spec.md`.
First say, for each file, how many rows you see and the last id. If a count differs from the list above, stop and say so.

## Learners
Bank officers, tired, on a phone at night, not from this subject, first attempt. After our classes they must be able to answer **every** past question, and new ones built on the same facts.

## For each class, in order
1. **Goal**, one line. **Opening**: one real situation in an Indian bank that can carry the whole class, different in every class, no real person or branch.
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

No coaching provider's words. No new rule, figure or date that is not in the facts: if one is needed, write `[FACT?]`. Save in parts of two or three classes: `from_gemini_ABFM_PLAN_A4_r1_part1.md`, `_part2.md` …, each part complete in itself, and check at the end that every part is saved.
