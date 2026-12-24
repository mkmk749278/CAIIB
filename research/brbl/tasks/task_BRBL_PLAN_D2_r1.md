# BRBL_PLAN_D2 r1: class plans for CAIIB BRBL (Banking Regulations and Business Laws), D03 to D05

Every past question is now answered by our numbered facts. Next come the class plans. In our last subject the scripts were written first and checked against the past questions afterwards: points were squeezed in late, the flow broke, and 95 classes had to be repaired twice. So this time **the plan decides where every fact and every past question lives before one spoken word is written.** Write plans, not scripts.

## Input (Drive `_gemini/handoff/BRBL_PLAN_D2/`): one small pack for each class
- **D03 "I will make good your loss": indemnity** (D2.1 D2.2 D2.3): `D03_facts.csv` (18 rows, last D2.3f4), `D03_questions.csv` (42 rows, last D2.3-9)
- **D04 "If he does not pay, I will": guarantee** (D3.1 D3.2 D3.3 D3.4 D3.5): `D04_facts.csv` (23 rows, last D3.5f3), `D04_questions.csv` (42 rows, last D3.5-3)
- **D05 What sets a guarantor free, and what does not** (D3.6 D3.7 D3.8 D3.9 D3.10 D3.11 D3.12 D3.13 D3.14 D3.15 D3.16): `D05_facts.csv` (42 rows, last D3.16f3), `D05_questions.csv` (9 rows, last D3.16-1)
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

No coaching provider's words. No new rule, figure or date that is not in the facts: if one is needed, write `[FACT?]`. Save in parts of two or three classes: `from_gemini_BRBL_PLAN_D2_r1_part1.md`, `_part2.md` …, each part complete in itself, and check at the end that every part is saved.

## Learned from the plans of Modules A and B: check these before you save
- **One set of numbers.** The story's company keeps the figures of `story.md` in every class. A figure you add goes into a list "NUMBERS WE ADDED" at the end, with the class, so that the next class can use it.
- **A case must be lawful.** If a company in your case does something, the Act must allow it, or the case must say that this is the mistake.
- A class with more than 35 facts or two different stories: say where you would split it (steps 1-4 / 5-8).
- No time of day in an opening or a homework ("tonight", "last night", "tomorrow"): people watch at all hours. A decision that the story takes in a later class is only "suppose" before that.
- When a recalled key is wrong: our own answer, worked twice, and the slip behind the wrong key as a trap.
- New company, town and people in every case. Used too often already: Narmada, Godavari, Vindhya, Kaveri, Deccan, Sahyadri, Tapti, Meenakshi, Raghav, Priya, Ramesh, Periyar, Siliguri, Meera, Deepak, Nandini, Prakash, Hemavathi, Tungabhadra.
- **A check is never the example just taught** with a question mark: a new small case. No matching of four with four aloud. The 5-mark case has its own troubles, not the scenes of the story again.
- Definitions: spread them over the steps, each where the story needs the word. A step that is only a row of definitions is a fault.
- **Every one of the ids in the CSV files stands once in your table.** Count before you save: rows in the file against ids in the table.
