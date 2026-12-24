# BRBL_PROOF_A r1: can our facts answer every past question of Module A?

Asked {now}. The owner's rule: after our classes a learner must be able to answer **every** question asked in past exams. Before we plan any class we test our facts. Be a strict examiner, not a friend.

## Input (Drive `_gemini/handoff/BRBL_RESEARCH/`)
- `bank_v1.csv`: distinct recalled questions. Your part: the **220 rows** whose `syllabus_id` starts with A. `printed_answers` are coaching sites' answers: often wrong.
- `facts_v1.csv`: all our checked points, each with a `fid`. Library of source texts: `CAIIB/BRBL/_law/`.

## For every one of the 220 rows
1. Read the question and think. Answer it **from the facts**, and name the `fid`(s) that give the answer.
2. Verdict: `YES` = the facts fully answer it, or, for a bare topic ("question on ..."), they would answer any fair question on that topic: definition, numbers, conditions, exceptions, a case. `PARTLY` = something an examiner could ask is missing: say what. `NO` = not there. `GARBLED` = nobody could answer it: say why.
3. Sum: solve it fully with the numbers given, and again another way. If the printed answer is wrong, say so.
4. Law or rule that changed: answer by today's rule, and give the old figure too.
5. For each `PARTLY` and `NO`: write the missing point(s) as new fact rows, with a true quote from an opened source.
6. If a question belongs to another sub-topic, give the right id.

**Never fill answers by key word or by pattern.** In an earlier job "Risk-Adjusted Discount Rate (RADR)" got the answer for ADR certificates that way. I will read a random sample of rows, and one such answer sends the whole job back. Work in batches of about 40 rows and read each batch again before you save it.

## Output
1. Summary: counts of YES, PARTLY, NO, GARBLED; printed answers found wrong; the weakest sub-topics.
2. Table: `qid,verdict,answer,fids,missing,right_id,printed_answer_ok`
3. Table of new facts: `syllabus_id,point,kind,source,quote,other_version,trap`
Both as ```csv blocks (a field with a comma goes in quotes). Split into `..._part2` and so on; check that every part is saved.
