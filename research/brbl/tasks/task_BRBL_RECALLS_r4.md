# BRBL_RECALLS r4: more papers

Asked {now}. Same job, rules and columns as before, on every file in Drive `CAIIB/BRBL/_downloads/web_recalls_4/`:
- `download-oliveboard-in-pdf-CAIIB-BRBL-Memory-Based-Questions-pdf.txt`
- `www-bankersadda-com-caiib-brbl-exam-analysis-2023-24-june-.txt`

`...2023-24-june` is the exam of 24 June 2023, all three shifts, which we do not have yet; where the page says a count ("SARFAESI Act 12-13 questions"), put the count in `numbers_given`. `...BRBL-Memory-Based-Questions-pdf` has full questions with answers but no exam date.

- A question from a paper called "memory based" that gives no exam date: cycle `unknown`, and `confidence` starts with `low: undated set`. State the point asked **in your own short words** (these sets are other people's text; we need what is asked, not their wording), keep all figures in `numbers_given`.
- Check each printed answer against the law or formula. If it is wrong, keep it and add "answer looks wrong: ..." with the right one.
- One row for every question or line, read to the last page.

Output: audit table, then all rows in one ```csv block with the header
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(put a field in quotes when it holds a comma). Split when long.
