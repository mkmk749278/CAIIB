# ABM_RECALLS r2: every recalled question on the 22 web pages

Asked {now}. Your r1 rows were checked: the figures are right, but many questions on the same pages were left out (the 30 Nov 2025 page
lists about 27 recalled items; r1 had 10), and four pages were missed. This task is **complete extraction**, nothing else.

## Input
- Drive folder `CAIIB/ABM/_downloads/web_recalls/` (https://drive.google.com/drive/folders/1GdvVpiAHPx38vvvPzXXhNPN3uwLcEZB6): 22 text
  files, one per page. Line 1 is the page's link. Ignore menus, adverts, "related articles" and comments boxes.
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/` for the ids A1.1 to D7.7.

## Rules
- One row for **every** recalled item, short ones too ("Qus on Johari window", "DSCR calculation"). If one line names three questions, write three rows. Do not
  merge, summarise or drop. The same question on two pages = two rows.
- Not recalls: practice MCQs, "important questions", syllabus lists, weightage tables, coaching adverts. On previous-year / practice quiz pages take only
  what the page says was asked in a named exam; if nothing qualifies, say so.
- Papers before June 2023 follow the old syllabus: keep them, and add "old syllabus" at the start of `confidence`.
- Never invent a question, a number or an answer. If the page gives no answer write "not given". Use your own plain English, never the page's sentences.
- `confidence`: high (a clear question) / medium (topic with some detail) / low (topic name only).

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(source_type = blog; timestamp empty). Quote any field that has a comma.

## Output
One file `from_gemini_ABM_RECALLS_r2` in this task's Drive folder: first a table with one line per input file (recalled items on the page, rows written,
reason if they differ), then all rows in one ```csv block. If too long, continue in `..._part2` and say so in the first file. Then wake Claude as below.
A second, much larger set (about 200 YouTube caption files) follows when it has been collected; do not start it yourself.
