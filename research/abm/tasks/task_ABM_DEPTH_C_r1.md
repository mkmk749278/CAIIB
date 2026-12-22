# ABM DEPTH C r1: which points do the classes teach that our Module C plans lack?

The plans for Module C (Credit Management) are accepted. Before scripts, one check: listen to what several teachers cover and find our gaps.
**This is a checklist of topics, never a source of facts and never wording to reuse.**

## Read
- Class captions: Drive `CAIIB/ABM/_downloads/class_captions_txt/` (https://drive.google.com/drive/folders/14YAkgnFQJVch2dE4iGFzPtcW32InB3JW). Line 1 = id, link, channel, title; a `[m:ss]` mark every ~30 s. Hindi in Devanagari with English banking words.
  - `JWFFVLJPzdU`, `78auN3mflmw`, and the Module C part of `5bzILQ7MhRs` (C and D together, almost 9 hours: find where D begins, say the time mark)
- Our side, Drive `CAIIB/_gemini/abm_inputs/` (https://drive.google.com/drive/folders/1XcWO9O6hdGVwnU_MbPqqFd6xjFySqsoq): `gemini_ABM_PLAN_C_r1.md`, `_part2`, `_part3`, `gemini_ABM_PLAN_C_r2.md` (r2 replaces C04, C07, C15, C20, C27, C28, C29) and `C_status.md` (it wins);
  the fact files `gemini_ABM_FACTS_C1_r1.md`, `_C2_r1.md`, `_C9_r1.md`, `_C9_r2.md` with their status files; `syllabus_official.md`; `coverage.csv`; `bank.csv`.

Read each caption file **to its last line**, one file at a time, and write its points before you open the next.

## Part 1: the depth table (one block per sub-topic, C1.1 to C9.7)
One row per testable sub-point a class teaches: `sub_topic | sub-point (your own words, one line) | classes that cover it (id [m:ss]) | our plan has it: yes / partly / no | lesson it belongs to`.
- "yes" only when the plan or its fact rows name that point. Do not say yes because the topic is there.
- If no class covers a sub-topic, write "not covered by any class".

## Part 2: what to add
Only the rows marked no or partly, sorted by lesson: the point, how many classes cover it, how many rows of `bank.csv` ask it (0 is fine, write 0), and which official source would settle it (an Act, an RBI Direction, SEBI, CVC, or for a management idea its original author and book).
Drop a point that is outside the official syllabus and say so.

## Part 3: what the classes say that is wrong or old
The statement (your words), id and mark, and the current rule **with its official source and paragraph**. If you cannot open a source, write "not checked". Never correct a class from memory. Look hard at the insolvency law (changed on 26 May 2026), exposure limits, acquisition finance, co-lending, project finance, TReDS and sale to an ARC.

## Part 4: past questions heard in these classes
Only where the teacher says it was asked, a previous-year or a recalled question. A ```csv block with the columns of the RECALLS tasks:
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(`Jun 2026` / `Dec 2025` / `unknown`; source_url https://youtu.be/<id>; confidence starts with `named exam;` or `channel says PYQ;`, then high / medium / low; quote fields with a comma.) No previous questions in a file = say so.

## Rules
- Every row has a real `[m:ss]` mark: we open the caption there and check. Never guess a mark.
- Captions mishear numbers: write "caption unclear" when in doubt.
- Your own plain English. Never a teacher's sentence, example or memory trick.

## Output
`from_gemini_ABM_DEPTH_C_r1` in this task's Drive folder. First a table with one line per caption file (id, module part from mark to mark, last mark read, points found, past questions found). If long, continue in `_part2`, `_part3` and say so in the first file. Work to the end without asking the owner, then wake Claude.
