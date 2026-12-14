# MAP r1: put every recalled question under the lesson that must teach it

## Input
- `bank.csv` (2,639 recalled questions, 12 columns: cycle … confidence, round): https://drive.google.com/file/d/1wZvMW_4P1jXYU82mOA3V9jloqqAzxRpS/view
- `lessons_catalog.md` (every BFM lesson id, its title and the syllabus sub-topics it teaches): https://drive.google.com/file/d/1csDFLc5LPjVfC5_mqFIcjGxfOCeGPbMI/view

## What to do
For **every row** of bank.csv decide which lesson must teach the answer, using the catalogue (title + sub-topics).
Add four columns at the end and return the whole CSV (all 2,639 rows, same order, nothing dropped or merged):
- `lesson`: the one lesson id that owns it (e.g. A04, C06, D03b is not an id: only ids in the catalogue).
- `lesson2`: a second lesson if the question truly spans two (else empty).
- `form`: the question form: fact / definition / statement (which is correct / incorrect, I-II-III) / match / case /
  numerical-with-options / numerical-no-options / assertion / other. Use what the row says; "case" if it is a case study.
- `note`: empty, or **NO-LESSON** with a short reason if no lesson in the catalogue covers it (a syllabus gap), or
  **OUTDATED** if the question tests a rule that has clearly changed (e.g. a withdrawn method) so we teach it as a trap.
Rows with a vague question ("question on NPA") still get a lesson.

## Save
Save `gemini_MAP_r1.csv` (plain CSV, not a Google Doc, so the columns survive) and a short `gemini_MAP_r1_summary.md`
(rows per lesson, the NO-LESSON list, the OUTDATED list) in `_inbox/gemini/RECALLS/`, then wake Claude as the request says.
