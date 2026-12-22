# ABM DEPTH BD r1: which points do the classes teach that our Module B and Module D plans lack?

The plans for Module B (HR) and Module D (Compliance) are accepted. Before scripts, one check: listen to what several teachers cover and find our gaps.
**This is a checklist of topics, never a source of facts and never wording to reuse.**

## Read
- Class captions: Drive `CAIIB/ABM/_downloads/class_captions_txt/` (https://drive.google.com/drive/folders/14YAkgnFQJVch2dE4iGFzPtcW32InB3JW). Line 1 = id, link, channel, title; a `[m:ss]` mark every ~30 s. Hindi in Devanagari with English banking words.
  - Module B: `y1OZSyTdLb4`, `8whX0SfkUjQ`, and the Module B part of `9QOfPz-Zg7M` (A and B together, 11 hours: find where B begins, say the time mark)
  - Module D: `aFmmb9YGUm0`, `zbPXb9c4_LM`, `7pEaLiGKi5Y`, and the Module D part of `5bzILQ7MhRs` (C and D together, almost 9 hours: find where D begins, say the time mark)
- Our side, Drive `CAIIB/_gemini/abm_inputs/` (https://drive.google.com/drive/folders/1XcWO9O6hdGVwnU_MbPqqFd6xjFySqsoq): `gemini_ABM_PLAN_B_r1.md`, `_part2`, `B_status.md`; `gemini_ABM_PLAN_D_r1.md`, `_part2`, `D_status.md` (the status files win);
  the fact files `gemini_ABM_FACTS_AB_*`, `gemini_ABM_FACTS_D_r1.md`; `syllabus_official.md`; `coverage.csv`; `bank.csv`.

Read each caption file **to its last line**, one file at a time, and write its points before you open the next.

## Part 1: the depth table (one block per sub-topic, B1.1 to B7.9, then D1.1 to D7.7)
One row per testable sub-point a class teaches: `sub_topic | sub-point (your own words, one line) | classes that cover it (id [m:ss]) | our plan has it: yes / partly / no | lesson it belongs to`.
- "yes" only when the plan or its fact rows name that point. Do not say yes because the topic is there.
- If no class covers a sub-topic, write "not covered by any class".

## Part 2: what to add
Only the rows marked no or partly, sorted by lesson: the point, how many classes cover it, how many rows of `bank.csv` ask it (0 is fine, write 0), and which official source would settle it (an Act, an RBI Direction, SEBI, CVC, or for a management idea its original author and book).
Drop a point that is outside the official syllabus and say so.

## Part 3: what the classes say that is wrong or old
The statement (your words), id and mark, and the current rule **with its official source and paragraph**. If you cannot open a source, write "not checked". Never correct a class from memory.

## Part 4: past questions heard in these classes
Only where the teacher says it was asked, a previous-year or a recalled question. A ```csv block with the columns of the RECALLS tasks:
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
(`Jun 2026` / `Dec 2025` / `unknown`; source_url https://youtu.be/<id>; confidence starts with `named exam;` or `channel says PYQ;`, then high / medium / low; quote fields with a comma.) No previous questions in a file = say so.

## Rules
- Every row has a real `[m:ss]` mark: we open the caption there and check. Never guess a mark.
- Captions mishear numbers: write "caption unclear" when in doubt.
- Your own plain English. Never a teacher's sentence, example or memory trick.

## Output
`from_gemini_ABM_DEPTH_BD_r1` in this task's Drive folder. First a table with one line per caption file (id, module part from mark to mark, last mark read, points found, past questions found). If long, continue in `_part2`, `_part3` and say so in the first file. Work to the end without asking the owner, then wake Claude.
