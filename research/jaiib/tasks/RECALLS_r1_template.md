# JAIIB_{P}_RECALLS r1: every recalled question on {N} web pages and papers

We start the JAIIB paper **{NAME}** ({P}). A student who follows our classes must be able to answer **every question of the earlier exams**, so this job is **complete extraction**, nothing else.

## Input (all in Drive `CAIIB/JAIIB/{P}/_downloads/web_recalls/`)
- {N} text files, one page or paper each. Line 1 is the link. Ignore menus, adverts, "related articles", FAQs about the exam and comments.
- `syllabus_official.md` in the same folder: IIBF's syllabus with our ids ({S} sub-topics).
Read each file **to its last line** and write its rows before you open the next.

## Rules
- One row for **every** recalled item, short ones too ("GDP deflator", "section 131 of the NI Act"). If one line names three questions, write three rows. Never merge, summarise or drop. The same question on two pages = two rows (that shows repeats).
- A **memory-based or previous-year paper** with numbered questions and options: one row for each question. Put the options and figures in `numbers_given`. Case studies: one row per question of the case, and repeat the case facts it needs in `question`.
- Not recalls: practice MCQs, "important questions", syllabus lists, weightage tables, adverts. If a file has only those, say so in the audit table and write no rows, but list its topics in one line.
- Never invent a question, a number or an answer. No answer on the page = "not given". Your own plain English, never the page's sentences.
- Some pages mix the four JAIIB papers: take only {P}.
- Cycle and shift as the page's own heading says; two dates that disagree (page address, heading) = write both in `exam_date`. Unknown = "unknown".
- `syllabus_id`: the id whose words fit best; nothing fits = "NONE".
- `confidence`: high (a clear question) / medium (topic with some detail) / low (topic name only). Start it with "old syllabus" for papers before May 2023.

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
cycle = YYYY-05 or YYYY-11 (May–June sittings are -05, October–November sittings -11); source_type = blog or pdf; timestamp empty. Quote any field that has a comma.

## Output
First a table with one line per input file (recalled items on the page, rows written, reason if they differ), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` and say so in the first file.
YouTube caption files follow as r2 when they have been collected; do not start them yourself.
