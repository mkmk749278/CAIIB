# HRM_RECALLS_5 r1: every recalled question in 8 video captions

Asked {now}. A recall job for the CAIIB elective Human Resource Management (HRM). Our students must be able to answer every question asked before, so complete extraction is all that counts here.

## Input
- Drive folder `CAIIB/HRM/_downloads/recall_captions_txt_4/`: 14 text files from 8 YouTube videos (a long video is cut into `_part1of3` ... files; read them in order). Auto-captions, mostly Hindi in Devanagari with English banking words, a `[m:ss]` time mark every ~30 s. Line 1 of each file = video id, link, channel, title. `_index.txt` lists all files with the first and last time mark of each.
- `research/hrm/syllabus_official.md` in the GitHub repository `mkmk749278/CAIIB` (a copy lies in this request's folder in Drive) for the ids A1.1 to E25.10.
- Read each file **to its last time mark**. Work file by file and write its rows before you open the next, so nothing is lost in a long run.

## Which videos count
- **Recalls** = what a teacher or candidate says *was asked* in a named exam: exam analyses, memory-based papers, recollected or previous-year questions. Take every one.
- **Not recalls** = marathons, "expected" or "most important" questions, strategy talk, practice questions written by the channel, adverts. Skip them, unless the speaker clearly says that one question came in a named exam: then take that question.
- Other papers (ABM, BFM, ABFM, BRBL, JAIIB, the other electives): skip that part.

## Rules
- A case study: one row for each of its questions, and repeat the case facts that the question needs.
- A garbled name ("Err Theory", "CS 8"): keep it as heard and add what you think is meant, marked "probably".
- One row for one recalled question, short ones too. Two questions in one sentence = two rows. The same question in two videos = two rows (that shows repeats); said twice in one video = one row.
- Every row needs the `[m:ss]` mark where it is said. We open the caption at that mark and check, so never guess a mark.
- Auto-captions mishear words and numbers. Write what the speaker clearly means; if a figure is doubtful write it and add "caption unclear" in `confidence`.
- When the teacher gives options, a formula or the case figures, put them in `numbers_given`.
- If the teacher's answer is wrong by the law (the four Labour Codes replaced the Industrial Disputes Act, Trade Unions Act, Wages Acts, Gratuity Act, EPF Act and others on 21 November 2025, so a question from an earlier exam may have the old answer: that is not wrong, add "old law"), keep it and add "answer looks wrong: ..." with the right one.
- Never invent a question, a figure or an answer. No answer said = "not given". Plain English, your own words, never the channel's sentences.
- `cycle` always month first: `Jun 2026`, `Dec 2025`, `Jul 2024`. Ids only from the syllabus list.

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
source_url = https://youtu.be/<id>; source_type = youtube; confidence = high (a clear question) / medium (topic with some detail) / low (topic name only). Quote every field that has a comma.

## Output
First a table with one line for **each of the 14 files** (file, what kind of video, last time mark read, rows written, reason if 0), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` (each with its own ```csv block and header) and say so in the first file. The other folders are separate jobs: do only this one. Do not ask the owner anything; work to the end.
