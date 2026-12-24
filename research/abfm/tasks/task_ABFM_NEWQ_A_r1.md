# ABFM_NEWQ_A r1: could our learner answer a question nobody has seen yet?

Asked {now}. Our facts now answer every past question we have. But the exam draws from a large bank and few questions repeat. So test the facts with **new** questions. Be the examiner on his cleverest day, then be the strict marker.

Scope: Module A of CAIIB ABFM: every sub-topic of the official syllabus, also those never asked so far.

Input:
- Syllabus: `mkmk749278/CAIIB` → `research/abfm/syllabus_official.md`.
- Drive `_gemini/handoff/ABFM_RESEARCH/newq/`: `facts_A_1.csv` (233 rows, A1.1f1 to A3.5f12), `facts_A_2.csv` (206 rows, A3.5f13 to A4.12f5), `facts_A_3.csv` (175 rows, A4.12f6 to A6.8f10), `facts_A_4.csv` (21 rows, A6.8f11 to A6.9f8), and `examiner_pattern.md` (how he asks). Confirm the rows you saw of each file.
- Primary texts: Drive `CAIIB/ABFM/_law/`.

Do:
1. For **every** sub-topic write 2 new questions (3 to 4 for a sub-topic that returned in 5 or more cycles). Use the forms he uses now: a short bank or company situation with statements 1-2-3-4, NOT, order, match, a sum with a hidden step, a case, a typed answer. Not a copy or a light rewording of a recalled question. Do not look at the facts while you write: write from the syllabus and the primary text, so that the test is honest.
2. Then answer each one **only from our facts**. Is every option and every number decided by a fact? If something is missing, that is a gap.
3. For each gap write the missing fact from the primary text, rule version up to 31 December 2026, with 5 to 15 exact words copied from it. If you cannot open a source, write `source needed`. Never invent a quote.
4. Also report any fact that looks wrong or out of date while you use it.

Output, in two places:
- **Questions**: save to Drive `_gemini/handoff/ABFM_RESEARCH/newq/questions_A.csv`: `syllabus_id,form,question,options,answer,why,fids`. Do not put the questions in the answer file: the answer file goes into a public repository.
- **Answer file**: counts per unit (questions, decided by facts, gaps); then ```csv `syllabus_id,point,source,quote,other,trap` with the missing facts (fields with a comma in quotes); then a list `fid | what looks wrong | source`. Split into parts if long and check that every part is saved.
