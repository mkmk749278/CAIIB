# ABFM_FACTS_C r1: every testable point of ABFM Module C

Asked {now}. CAIIB Paper III. Two aims together: a class must teach the syllabus in full, and a learner must be able to answer **every question asked in past exams**. Facts and working only: write no lesson.

## Input (Drive `CAIIB/`)
- `_gemini/handoff/ABFM_RESEARCH/syllabus_official.md`: the sub-topics of Module C.
- `_gemini/handoff/ABFM_RESEARCH/recalls_web.csv`: 1,542 recalled questions, sorted by our id in `syllabus_id`. They show **what** is asked. They are leads, never a source, and many carry a wrong or no answer.
- `ABFM/_law/`: `openstax_principles-management.txt`, `openstax_principles-finance.txt` (open textbooks), `companies_act_2013.txt`, `income_tax_act_2025_part.txt`. Search these first: we check every quote against them by machine.
- Where they lack the topic: eGyanKosh, NCERT, NPTEL and university pages, the first author's own paper, Damodaran's pages at NYU. No coaching site, no copied book.

## Write
1. **Points table**: `syllabus_id,point,kind,source,quote,other_version,trap`. One row for one point; every sub-topic needs its rows. Kinds: definition, list (all items in order), who and year, formula, when to use, compare, limit, exception. `quote` = 5 to 15 exact words from the source; `source` = the library file name or the URL you opened.
For every valuation model: exact formula, inputs, when it fails, the other form some books use, and one worked sum **with our own new numbers**, every step, solved a second way on a basic calculator (+ − × ÷ % √). C5.1, C3.2, C2.4, C3.3 and C2.1 are asked most: give at least four kinds of sum or case for each. For mergers give the law too: section of the Companies Act 2013, SEBI, Competition Act and Income-tax Act 2025 with today's figures.
2. **Recalled questions answered**: every row of the CSV with a Module C id: `row_question,right_answer,why_or_working,source,claimed_answer_ok`. For a bare topic name ("question on MBO"), write the two most likely exam questions on it and their answers. Say which rows are too garbled to answer. If a question belongs to another sub-topic, give the right id.
3. **Gaps**: sub-topics where you found no open source, honestly listed.

## Rules
Never write a quote you did not read. Plain English. If two books differ, give both and say which one the recalled questions follow. Split long answers: `from_gemini_ABFM_FACTS_C_r1`, `..._part2`, `..._part3`.
