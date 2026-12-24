# BRBL_PLAN_C12 r1: class plans for CAIIB BRBL (Banking Regulations and Business Laws), C28 to C31

Every past question is now answered by our numbered facts. Next come the class plans. In our last subject the scripts were written first and checked against the past questions afterwards: points were squeezed in late, the flow broke, and 95 classes had to be repaired twice. So this time **the plan decides where every fact and every past question lives before one spoken word is written.** Write plans, not scripts.

## Input (Drive `_gemini/handoff/BRBL_PLAN_C12/`): one small pack for each class
- **C28 When the claim is too old** (C20.1 C20.2 C20.3 C20.4): `C28_facts.csv` (50 rows, last C20.4f9), `C28_questions.csv` (19 rows, last C20.4-7)
- **C29 Three years, twelve years, thirty years: the table of limitation** (C20.5): `C29_facts.csv` (30 rows, last C20.5f30), `C29_questions.csv` (28 rows, last C20.5-28)
- **C30 Tax at the bank's counter** (C21.1): `C30_facts.csv` (40 rows, last C21.1f7), `C30_questions.csv` (30 rows, last C21.1-34)
- **C31 Commodity tax and GST for the banker** (C21.2 C21.3): `C31_facts.csv` (20 rows, last C21.3f14), `C31_questions.csv` (0 rows)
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

No coaching provider's words. No new rule, figure or date that is not in the facts: if one is needed, write `[FACT?]`. Save in parts of two or three classes: `from_gemini_BRBL_PLAN_C12_r1_part1.md`, `_part2.md` …, each part complete in itself, and check at the end that every part is saved.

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
