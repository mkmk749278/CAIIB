# ABFM_RECALLS r2: five more pages of recalled questions

Asked {now}. r1 is very good: 1,294 rows with an honest audit. Same job, same rules and columns as r1, on the five new files in Drive `CAIIB/ABFM/_downloads/web_recalls_2/` (exams of Dec 2023, Jul 2024, Dec 2024, Jun 2025, Dec 2026).

One row for every recalled line, also short ones ("2 questions from green finance") and Hindi-English ones (write them in plain English). Take the exam date from the page title. Case studies: one row for each question. A same question that you already had in r1 gets its row again (that shows repeats). Never invent an answer.

Output: the audit table (one line per file), then all rows in one ```csv block with the header
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
