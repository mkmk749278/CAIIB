# ABFM_RECALLS r1: every recalled question on 27 web pages and papers

Asked {now}. We start CAIIB Paper III, Advanced Business & Financial Management (ABFM). A student who follows our classes must be able to answer **every question of the earlier exams**, so this job is **complete extraction**, nothing else.

## Input
- Drive folder `CAIIB/ABFM/_downloads/web_recalls/`: 27 text files, one page or paper each. Line 1 is the link. Ignore menus, adverts, "related articles" and comments.
- `syllabus_official.md` in Drive `_gemini/handoff/ABFM_RESEARCH/`: IIBF's syllabus with our ids (226 sub-topics).
Read each file **to its last line** and write its rows before you open the next.

## Rules
- One row for **every** recalled item, short ones too ("question on H model", "section 45 of the NI Act"). If one line names three questions, write three rows. Never merge, summarise or drop. The same question on two pages = two rows (that shows repeats).
- A **memory-based paper** with numbered questions and options: one row for each question. Put the options' figures in `numbers_given`. Case studies: one row per question of the case, and repeat the case facts it needs in `question`.
- Not recalls: practice MCQs, "important / most repetitive questions", syllabus lists, weightage tables, adverts. If a file has only those, say so in the audit table and write no rows, but list its topics in one line.
- Never invent a question, a number or an answer. No answer on the page = "not given". Your own plain English, never the page's sentences.
- A page that mixes papers (ABM, BFM): take only ABFM.
- `confidence`: high (a clear question) / medium (topic with some detail) / low (topic name only). Start it with "old syllabus" for papers before June 2023.

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
cycle = YYYY-06 or YYYY-12; source_type = blog or pdf; timestamp empty. Quote any field that has a comma.

## Output
First a table with one line per input file (recalled items on the page, rows written, reason if they differ), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` and say so in the first file.
About 126 YouTube caption files follow as r2 when they have been collected; do not start them yourself.
