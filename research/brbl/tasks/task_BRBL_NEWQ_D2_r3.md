# BRBL_NEWQ_D2 r3: could our learner answer a question nobody has seen yet?

Asked {now}. Third round. In the second round our facts decided 95 of 171 questions. Since then you read the Acts section by section and we added every missing point. Now set **new** questions, different from both earlier rounds (`questions_D2.csv` and `questions2_D2.csv`; read them first, repeat no idea), and see whether the gaps are closed. Our facts now answer every past question we have. But the exam draws from a large bank and few questions repeat. So test the facts with **new** questions. Be the examiner on his cleverest day, then be the strict marker.

Scope: Module D, units D15 to D28 of CAIIB BRBL: every sub-topic of the official syllabus, also those never asked so far.

Input:
- Syllabus: `mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`.
- Drive `_gemini/handoff/BRBL_RESEARCH/newq/`: `facts3_D2_1.csv` (243 rows, D15.1f9 to D21.1f24), `facts3_D2_2.csv` (243 rows, D21.1f25 to D23.6f41), `facts3_D2_3.csv` (255 rows, D23.6f42 to D27.5f10), `facts3_D2_4.csv` (99 rows, D27.5f11 to D28.7f3), and `examiner_pattern.md` (how he asks). Confirm the rows you saw of each file.
- Primary texts: Drive `CAIIB/BRBL/_law/`.

Do:
1. For **every** sub-topic write 2 new questions (3 to 4 for a sub-topic that returned in 5 or more cycles). Use the forms he uses now: a short bank or company situation with statements 1-2-3-4, NOT, order, match, a sum with a hidden step, a case, a typed answer. Not a copy or a light rewording of a recalled question. Do not look at the facts while you write: write from the syllabus and the primary text, so that the test is honest.
2. Then answer each one **only from our facts**. Is every option and every number decided by a fact? If something is missing, that is a gap.
Make the wrong options as tempting as the examiner does: the old rule, the neighbouring limit, the right rule for another kind of bank. Vary the letter of the right answer. If two sub-topics are still weak, set two more questions on each.
3. For each gap write the missing fact from the primary text, rule version up to 31 December 2026, with 5 to 15 exact words copied from it. If you cannot open a source, write `source needed`. Never invent a quote. **Check that it is the rule in force on 31 December 2026**, in the newest Direction on the subject: last time two exact quotes came from replaced rules. Give notification numbers only from the document itself (one was wrong last time).
4. Also report any fact that looks wrong or out of date while you use it.

Output, in two places:
- **Questions**: save to Drive `_gemini/handoff/BRBL_RESEARCH/newq/questions3_D2.csv`: `syllabus_id,form,question,options,answer,why,fids`. Do not put the questions in the answer file: the answer file goes into a public repository.
- **Answer file**: counts per unit (questions, decided by facts, gaps); then ```csv `syllabus_id,point,source,quote,other,trap` with the missing facts (fields with a comma in quotes); then a list `fid | what looks wrong | source`. Split into parts if long and check that every part is saved.
