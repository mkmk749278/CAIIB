# ABM_RECALLS r7: previous-year-question videos, part 2 (29 captions)

Asked {now}. r6 is accepted: 407 rows, every file read to its end. This is the same job on the next 29 **previous-year-question (PYQ) classes**.
Keep `cycle` as `Jun 2026`, `Dec 2025`, `Nov-Dec 2024`; write `unknown` when nobody names the exam. **Do not take the cycle from the video title unless the title says the paper
is from that exam** ("PYP June 2025" is; "for CAIIB Dec 2026" is only the exam the class prepares for). Put options, formulas and case figures in `numbers_given`.

## Input
- Drive folder `CAIIB/ABM/_downloads/recall_captions_txt_5/` (https://drive.google.com/drive/folders/1DCSg23wqqB3Kze0C53ftSOEyIk9_ao4T): 29 text files, one per YouTube video, auto-captions (Hindi in Devanagari
  with English banking words, some English), a `[m:ss]` time mark every ~30 s. Line 1 of each file = video id, link, channel, title. `_index.txt` lists them all.
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/` for the ids A1.1 to D7.7.
- Many titles say "Case Study + PYQ": take the questions the teacher calls previous-year, recalled or memory-based, and leave the channel's own practice questions out. Read each one **to its last line**, file by file, and write its rows before you open the next.

## Which questions count
- **Take** every question the teacher solves or reads as a previous-year, memory-based or recalled question, sums and case studies above all.
- **Skip** theory lectures, "expected" questions the channel wrote itself, strategy talk and adverts, and other papers (BFM, ABFM, BRBL, JAIIB).
- Start `confidence` with `named exam;` when the speaker or the title names the exam, or `channel says PYQ;` when it is only called a previous question. Then high / medium / low
  as before. We trust the two kinds differently, so never mix them up.

## Rules
- One row for one recalled question, short ones too. Two questions in one sentence = two rows. The same question in two videos = two rows (that shows repeats);
  the same question said twice in one video = one row.
- Every row needs the `[m:ss]` mark where it is said. We open the caption at that mark and check, so never guess a mark.
- Auto-captions mishear words and numbers. Write what the speaker clearly means; if a figure is doubtful write it and add "caption unclear" in `confidence`.
- Never invent a question, a figure or an answer. No answer said = "not given". Plain English, your own words, never the channel's sentences.
- Papers before June 2023 follow the old syllabus: keep them, and add "old syllabus;" in `confidence`.

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
source_url = https://youtu.be/<id>; source_type = youtube; confidence = high (a clear question) / medium (topic with some detail) / low (topic name only). Quote every
field that has a comma.

## Output
`from_gemini_ABM_RECALLS_r7` in this task's Drive folder: first a table with one line for **each of the 29 files** (id, what kind of video, last time mark read, rows
written, reason if 0), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` and say so in the first file. Then wake Claude as below. Do not
ask the owner anything; work to the end. The remaining previous-year-question videos follow as r8 after this one is checked; do not start them yourself.
