# BRBL_RECALLS r3: one new file

Asked {now}. Same job, rules and columns as before, on the one new file in Drive `CAIIB/BRBL/_downloads/web_recalls_3/`. It is the exam of 10 December 2023.

One row for every recalled question or line, read to the last line. Never invent an answer; "not given" when the page has none. If a printed answer is wrong under the law or the formula, keep it in `claimed_answer` and add "answer looks wrong: ..." in `confidence`.

Output: audit table, then all rows in one ```csv block with the header
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
