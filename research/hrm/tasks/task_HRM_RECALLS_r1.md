# HRM_RECALLS r1: every recalled question on 9 web pages

Asked {now}. We start the CAIIB elective Human Resource Management (HRM). A student who follows our classes must be able to answer **every question of the earlier exams**, so this job is **complete extraction**, nothing else.

## Input
- Drive folder `CAIIB/HRM/_downloads/web_recalls/`: 9 text files, one page each. Line 1 is the link. Ignore menus, adverts, "related articles" and comments.
- `research/hrm/syllabus_official.md` in the GitHub repository `mkmk749278/CAIIB` (a copy lies in this request's folder in Drive): IIBF's syllabus with our ids (25 units, 175 sub-topics; modules A to E, ids A1.1 to E25.10).
Read each file **to its last line** and write its rows before you open the next.

## Rules
- One row for **every** recalled item, short ones too ("question on Johari window", "strike notice"). If one line names three topics, write three rows. Never merge, summarise or drop. The same question on two pages = two rows (that shows repeats).
- A memory-based paper with numbered questions and options: one row for each question; put the options in `numbers_given`. Case studies: one row per question of the case, and repeat the case facts it needs in `question`.
- Not recalls: practice MCQs, "previous year paper quiz" questions written by the site, "important" questions, syllabus lists, weightage tables, adverts. If a file has only those, say so in the audit table and write no rows, but list its topics in one line.
- Never invent a question, a number or an answer. No answer on the page = "not given". Your own plain English, never the page's sentences.
- Some pages mix papers (Rural Banking, IT & Digital Banking, Central Banking, Risk): take only HRM.
- A garbled name ("Err Theory", "Indication Theory", "CS 8"): keep it as printed and write in the same field what you think is meant, marked "probably".
- `confidence`: high (a clear question) / medium (topic with some detail) / low (topic name only). Start it with "old syllabus" for papers before June 2023.

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
cycle month first: `Dec 2026`, `Jun 2026`, `Dec 2025`; source_type = blog; timestamp empty. Ids only from the syllabus list. Quote any field that has a comma.

## Output
First a table with one line per input file (recalled items on the page, rows written, reason if they differ), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` and say so in the first file.
42 YouTube caption files with recalls follow as separate jobs when they have been collected; do not start them yourself. Do not ask the owner anything; work to the end.
