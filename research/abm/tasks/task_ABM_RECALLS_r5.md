# ABM_RECALLS r5: every recalled question in the last 42 exam-recall captions

Asked {now}. r4 is accepted: 1,301 rows, no faults. ABM_FACTS_C2 r1 is accepted too: all 172 rows from the RBI texts match word for word. Same recall job, next files.
**Many of these videos are about older papers (2020 to 2022).** Take their questions all the same: sums on time series, simulation, correlation, bond price and working capital are still in the syllabus. Mark them "old syllabus" as below.
Keep these the same way every time: `cycle` as `Jun 2026`, `Dec 2025`, `Nov-Dec 2024` (month first, never `2026-Jun`); ids from the syllabus list, or
`OLD_SYLLABUS` for a topic that left the paper. When the teacher gives options, a formula or the case figures, put them in `numbers_given`: those rows help us most.

## Input
- Drive folder `CAIIB/ABM/_downloads/recall_captions_txt_3/` (https://drive.google.com/drive/folders/1-ne17lofveNJtUfUpkDXFkTC7MP_FHvB): 42 text files, one per YouTube video, auto-captions (mostly Hindi in Devanagari, with
  English banking words; some English), a `[m:ss]` time mark every ~30 s. Line 1 of each file = video id, link, channel, title. `_index.txt` lists all 42.
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/` for the ids A1.1 to D7.7.
- Read each file **to its last line**. Work file by file and write its rows before you open the next, so nothing is lost in a long run.

## Which videos count
- **Recalls** = what a teacher or candidate says *was asked* in a named exam: exam analyses, memory-based papers, recollected questions. Take every one.
- **Not recalls** = marathons, "expected" or "most important" questions, strategy talk, practice MCQs written by the channel, adverts. Skip them, unless the
  speaker clearly says that one question came in a named exam: then take that question.
- Other papers (BFM, ABFM, BRBL, JAIIB): skip that part.

## Rules
- One row for one recalled question, short ones too. Two questions in one sentence = two rows. The same question in two videos = two rows (that shows repeats);
  the same question said twice in one video = one row.
- Every row needs the `[m:ss]` mark where it is said. We open the caption at that mark and check, so never guess a mark.
- Auto-captions mishear words and numbers. Write what the speaker clearly means; if a figure is doubtful write it and add "caption unclear" in `confidence`.
- Never invent a question, a figure or an answer. No answer said = "not given". Plain English, your own words, never the channel's sentences.
- Papers before June 2023 follow the old syllabus: keep them, and start `confidence` with "old syllabus".

## Columns
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
source_url = https://youtu.be/<id>; source_type = youtube; confidence = high (a clear question) / medium (topic with some detail) / low (topic name only). Quote every
field that has a comma.

## Output
`from_gemini_ABM_RECALLS_r5` in this task's Drive folder: first a table with one line for **each of the 42 files** (id, what kind of video, last time mark read, rows
written, reason if 0), then all rows in one ```csv block. If too long, continue in `..._part2`, `..._part3` and say so in the first file. Then wake Claude as below. Do not
ask the owner anything; work to the end. The previous-year-question classes follow as r6 after this one is checked; do not start them yourself.
