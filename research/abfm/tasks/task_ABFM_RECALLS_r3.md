# ABFM_RECALLS r3: two new files

Asked {now}. Same job, rules and columns as before, on the two new files in Drive `CAIIB/ABFM/_downloads/web_recalls_3/`. `caiib-abfm-memory-based-paper-pdf-18th-june-2023.txt` is the printed paper of the first exam on the new syllabus, about 28,000 characters: take **every** numbered question with its options' figures and the printed answer. The other is 13 Dec 2025.

One row for every recalled question or line, read to the last line. Never invent an answer; "not given" when the page has none. If a printed answer is wrong under the law or the formula, keep it in `claimed_answer` and add "answer looks wrong: ..." in `confidence`.

Output: audit table, then all rows in one ```csv block with the header
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
