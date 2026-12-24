# BRBL_PROOF_D4 r1: can our facts answer these 164 past questions?

Asked {now}. CAIIB BRBL (Banking Regulations and Business Laws), sub-topics D1.1 to D28.1. The owner's rule: after our classes a learner must be able to answer **every** question asked in past exams. These 164 questions are new: they come from exam reviews on YouTube. Before we plan any class we test our facts. Be a strict examiner, not a friend.

## Input (Drive `_gemini/handoff/BRBL_PROOF_D4/`)
- Questions: `questions_1.csv` (164 rows, D1.1-11 to D28.1-3). `printed_answers` are what the teacher or candidate said: often wrong, sometimes misheard.
- Our facts for these sub-topics: `facts_1.csv` (264 rows, D1.1f1 to D6.4f18), `facts_2.csv` (261 rows, D6.4f19 to D15.1f8), `facts_3.csv` (240 rows, D15.1f10 to D21.1f6), `facts_4.csv` (224 rows, D21.1f7 to D23.5f2), `facts_5.csv` (252 rows, D23.5f3 to D26.3f17), `facts_6.csv` (132 rows, D26.3f18 to D28.1f7). Each has a `fid`; `trap` and `other` hold old rules and common mistakes.
- Library of source texts: `CAIIB/BRBL/_law/`. Sub-topic names: `research/brbl/syllabus_official.md` in the GitHub repository `mkmk749278/CAIIB`.

## For every one of the 164 rows
1. Read the question and think. Answer it **from the facts**, and name the `fid`(s) that give the answer.
2. Verdict:
   - `YES` = the facts fully answer it. For a bare topic ("question on ..."): they would answer any fair question on that topic: definition, numbers, conditions, exceptions, a case.
   - `PARTLY` = something an examiner could ask is missing: say exactly what.
   - `NO` = not in the facts.
   - `GARBLED` = nobody could answer it (no figures, no topic): say why.
3. Sum: solve it fully with the numbers given, and again another way. If the printed answer is wrong, say so. Figures missing = say which method and formula answer it, and give the `fid` of the formula.
4. A rule that changed: answer by today's rule, and give the old figure too. In 2026 these changed: Insolvency Code (26 May), MSME Development Act, Bankers' Books Evidence Act, Income-tax Act 2025 (from 1 April).
5. For each `PARTLY` and `NO`: write the missing point as a new fact row, in plain words, with a true quote from a source you **opened** (official text or textbook author's own page first). No quote from memory. If you could not open one, write `not opened` in the quote field.
6. A question that belongs to another sub-topic: give the right id.

**Never fill answers by key word or by pattern.** In an earlier job "Risk-Adjusted Discount Rate (RADR)" got the answer for ADR certificates that way. I read a random sample of rows, and one such answer sends the whole job back. Work in batches of about 40 rows, and read each batch again before you save it.

## Output
1. Summary: counts of YES, PARTLY, NO, GARBLED; printed answers found wrong; the weakest sub-topics.
2. Table: `qid,verdict,answer,fids,missing,right_id,printed_answer_ok`
3. Table of new facts: `syllabus_id,point,kind,source,quote,other_version,trap`

Both as ```csv blocks (a field with a comma goes in quotes; several fids are separated by a space). Split into `..._part2` and so on; check that every part is saved and that all 164 rows are there. This folder is one job: do only this one. Do not ask the owner anything; work to the end.
