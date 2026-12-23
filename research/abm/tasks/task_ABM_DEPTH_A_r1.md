# Depth check of Module A (Statistics): what the public classes teach that our plans lack

This is the last of three. The others (B with D, and C) worked well: same form, same care. We learn **what** is taught, never how: every word of ours stays our own.

## Read
- Captions as text, Drive `CAIIB/ABM/_downloads/class_captions_txt/`:
  - `xxuTsZg6OHs`, `ipg9hdb1-zo`, `BlH4ACNXTnI`, and the Module A part of `9QOfPz-Zg7M` (up to 460:09)
- Our side, Drive `CAIIB/_gemini/abm_inputs/` (https://drive.google.com/drive/folders/1XcWO9O6hdGVwnU_MbPqqFd6xjFySqsoq): `gemini_ABM_PLAN_A_r1.md`, `_part2`, `_part3`, `A_status.md` (it wins);
  `gemini_ABM_FACTS_AB_r1.md`, `AB_status.md`; `syllabus_official.md`; `coverage.csv`; `bank.csv`.

Read each caption file **to its last line**, one file at a time, and write its points before you open the next.

**One thing more for this module, in Part 2:** the *kinds of sums* the classes solve that our plans do not have (for example a missing frequency, a corrected mean after a wrong entry, an even number of years in a trend). For each kind: which lesson, how many rows of `bank.csv` ask it, and our own problem with new numbers, solved in two ways on a basic calculator.

## Part 1: the depth table (one block per sub-topic, A1.1 to A9.2)
One row per testable sub-point a class teaches: `sub_topic | sub-point (your own words, one line) | classes that cover it (id [m:ss]) | our plan has it: yes / partly / no | lesson it belongs to`.
- "yes" only when the plan or its fact rows name that point. Do not say yes because the topic is there.
- If no class covers a sub-topic, write "not covered by any class".

## Part 2: what to add
Only the rows marked no or partly, sorted by lesson: the point, how many classes cover it, how many rows of `bank.csv` ask it (0 is fine, write 0), and which open textbook would settle it.
Drop a point that is outside the official syllabus and say so.

## Part 3: what the classes say that is wrong or old
The statement (your words), id and mark, and the current rule **with its official source and paragraph**. If you cannot open a source, write "not checked". Never correct a class from memory. Look hard at formulas (n or n − 1, which standard error), z values, class limits, and every worked sum: recompute it. For a formula the source is an open textbook (OpenStax, NCERT, NIST) that you open.

## Part 4: past questions heard in these classes
Only where the teacher says it was asked, a previous-year or a recalled question. A ```csv block with the columns of the RECALLS tasks:
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(`Jun 2026` / `Dec 2025` / `unknown`; source_url https://youtu.be/<id>; confidence starts with `named exam;` or `channel says PYQ;`, then high / medium / low; quote fields with a comma.) No previous questions in a file = say so.

## Rules
- Every row has a real `[m:ss]` mark: we open the caption there and check. Never guess a mark.
- Captions mishear numbers: write "caption unclear" when in doubt.
- Your own plain English. Never a teacher's sentence, example or memory trick.

## Output
`from_gemini_ABM_DEPTH_A_r1` in this task's Drive folder. First a table with one line per caption file (id, module part from mark to mark, last mark read, points found, past questions found). If long, continue in `_part2`, `_part3` and say so in the first file. Work to the end without asking the owner, then wake Claude.
