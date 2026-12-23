# ABM PLAN B r1: a one-page plan for every lesson of Module B (Human Resource Management, lessons B01 to B16)

The facts are ready. Now plan the lessons, so that the scripts can be written one by one. **Write plans, not scripts.**

## Read first (Drive `CAIIB/_gemini/abm_inputs/`)
- `course_plan.md` (lessons, sub-topics, how often asked), `coverage.csv`, `syllabus_official.md`
- `bank.csv` (3,929 questions; take the rows of this module; route by content where the tag looks wrong)
- `gemini_ABM_PATTERN_r1.md` (how the examiner asks today)
- the facts: gemini_ABM_FACTS_AB_r1_part2.md, gemini_ABM_FACTS_AB_r2.md, AB_status.md. **The status file wins** where it corrects a fact.
- `plans_A.md`: Module A of our BFM course, only for the form of a plan
- GitHub `course/spec/lesson_spec.md` (branch main): how a lesson works

## For each lesson, in course order
1. **Goal**: what the officer can do after it (one line).
2. **Opening**: a real branch situation in an Indian bank, two lines, different in every lesson.
3. **Teaches, in order**: each sub-topic id and each testable point under it. Every fact row of the module lands in exactly one lesson; list what a lesson only recalls from an earlier one.
4. **Confusions** (3 to 5): the wrong belief, and the one-line test that breaks it.
5. **Picture**: the one drawing the lesson is built on.
6. **Sums** (where the topic has them): kinds of sum with our own new numbers, the answer worked twice, on the basic exam calculator (+ − × ÷ % √).
7. **How it is asked**: the 5 to 10 bank questions that matter most, re-worded by you, never copied; mark which come without options and which come as a case. A claim "asked in past exams" needs a bank row (give its question and source).
8. **Case**: one case study in today's style, where the topic allows it.
9. **Check before the script**: facts that still have no opened source.
10. **Homework**: one question; the next lesson's warm-up answers it.

At the end:
- **Order**: does any lesson need something taught later? Say which and propose the change. Split only where topics do not belong together, never for length.
- **Coverage table**: `sub-topic,lesson,number of fact rows,number of bank questions served`. No sub-topic may be missing.
- **Bank questions no lesson answers**: list them.

Plain, simple English for officers who are not from this subject. No coaching provider's wording, no real person's or branch's name. A long answer may be saved in parts (`from_gemini_ABM_PLAN_B_r1.md`, `…_part2.md`).
