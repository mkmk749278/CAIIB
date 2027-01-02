# HRM_GAPS_E2 r1: can our facts answer these 183 past questions?

Asked {now}. Human Resource Management, sub-topics E20.1 to E25.9. The owner's rule: after our classes a learner must be able to answer **every** question asked in past exams. In an earlier test our facts could not fully answer these 183 questions (`missing_before` says why). New points were added since. You are the second examiner: test again from zero, and do not trust the first verdict. If the gap is still there, write the missing point so that the next learner can answer it. A bare topic is YES when the facts give definition, parts, numbers, exceptions and one example; do not ask for a longer case story. Be a strict examiner, not a friend.

## Input (Drive `_gemini/handoff/HRM_GAPS_E2/`)
- Questions: `questions_1.csv` (183 rows, E20.1-1 to E25.9-10). `printed_answers` are what the teacher or candidate said: often wrong, sometimes misheard.
- Our facts for these sub-topics: `facts_1.csv` (308 rows, E20.1f1 to E23.4f2), `facts_2.csv` (186 rows, E23.4f3 to E25.9f6). Each has a `fid`; `trap` and `other` hold old rules and common mistakes.
- Library of source texts: `CAIIB/HRM/_downloads/law/`. Sub-topic names: `syllabus_official.md` in this folder.

## For every one of the 183 rows
1. Read the question and think. Answer it **from the facts**, and name the `fid`(s) that give the answer.
2. Verdict:
   - `YES` = the facts fully answer it. For a bare topic ("question on ..."): they would answer any fair question on that topic: definition, numbers, conditions, exceptions, a case.
   - `PARTLY` = something an examiner could ask is missing: say exactly what.
   - `NO` = not in the facts.
   - `GARBLED` = nobody could answer it (no figures, no topic): say why.
3. Sum: solve it fully with the numbers given, and again another way. If the printed answer is wrong, say so. Figures missing = say which method and formula answer it, and give the `fid` of the formula.
4. A rule that changed: answer by today's rule, and give the old figure too. All four Labour Codes are in force since 21 November 2025 (the Industrial Disputes, Trade Unions, Standing Orders, Payment of Bonus, Gratuity, Maternity Benefit and Wages Acts are replaced), the central Rules came on 8 May 2026.
5. For each `PARTLY` and `NO`: write the missing point as a new fact row, in plain words, with a true quote from a source you **opened** (official text, the author's own page or a university text first). No quote from memory. If you could not open one, write `not opened` in the quote field.
6. A question that belongs to another sub-topic: give the right id.

**Never fill answers by key word or by pattern.** In an earlier job "Risk-Adjusted Discount Rate (RADR)" got the answer for ADR certificates that way. I read a random sample of rows, and one such answer sends the whole job back. Work in batches of about 40 rows, and read each batch again before you save it.

## Output
1. Summary: counts of YES, PARTLY, NO, GARBLED; printed answers found wrong; the weakest sub-topics.
2. Table: `qid,verdict,answer,fids,missing,right_id,printed_answer_ok`
3. Table of new facts: `syllabus_id,point,kind,source,quote,other_version,trap`

Both as ```csv blocks (a field with a comma goes in quotes; several fids are separated by a space). Split into `..._part2` and so on; check that every part is saved and that all 183 rows are there. This folder is one job: do only this one. Do not ask the owner anything; work to the end.
