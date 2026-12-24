# ABFM_RECALLS r4: more papers

Asked {now}. Same job, rules and columns as before, on every file in Drive `CAIIB/ABFM/_downloads/web_recalls_4/`:
- `-advanced-business-and-financial-management-recollected-questions-18-june-2023-.txt`
- `-uploads-multisite-2025-05-18020857-CAIIB-ABFM-Previous-Year-Question-Paper-pdf.txt`
- `download-oliveboard-in-pdf-CAIIB-ABFM-Memory-Based-Questions-pdf.txt`

`...Previous-Year-Question-Paper` is printed in two columns: follow the headings to give each line its exam (July 2024 and December 2024, with shift). `...ABFM-Memory-Based-Questions-pdf` has full questions with answers but no exam date.

- A question from a paper called "memory based" that gives no exam date: cycle `unknown`, and `confidence` starts with `low: undated set`. State the point asked **in your own short words** (these sets are other people's text; we need what is asked, not their wording), keep all figures in `numbers_given`.
- Check each printed answer against the law or formula. If it is wrong, keep it and add "answer looks wrong: ..." with the right one.
- One row for every question or line, read to the last page.

Output: audit table, then all rows in one ```csv block with the header
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(put a field in quotes when it holds a comma). Split when long.
