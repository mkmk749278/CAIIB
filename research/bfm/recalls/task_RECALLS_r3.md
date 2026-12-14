# RECALLS r3: the second set, 61 more caption files (older cycles 2020–2024 and per-module recalls)

## Input
Drive folder `CAIIB/BFM/_downloads/recall_captions_txt_2/` (https://drive.google.com/drive/folders/1gy899OInqlr0K6yYkabXi1ROQrPOqyFX):
61 text files (none of them repeats a file from r2), one per YouTube video, auto-captions (mostly Hindi in Devanagari, some English), with a `[m:ss]` time
mark every ~30 s. The first line of each file gives the video id, link, channel and title. `captions_index.csv` lists them.

## Which videos count
- **Recalls** = what a teacher or candidate says *was asked* in a named exam: exam analyses, memory-based papers,
  "previous year paper solved", "recalled questions". Extract these.
- **Not recalls** = marathons, "expected paper", "most important questions", strategy talks, practice MCQs written by
  the channel. Skip them, unless the speaker clearly says a specific question came in a named exam (then take that
  one question, with its time mark).
- Skip ABFM / ABM videos (other papers).

## What to write (one row per recalled question)
Same columns as RECALLS r1:
`cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,module_guess,confidence`
- `source_url` = https://youtu.be/<id>; `source_type` = youtube; `timestamp` = the `[m:ss]` mark where it is said.
- `question` in plain English, in your own words (never copy a channel's wording or answer explanations).
- `numbers_given`: every figure the speaker says was in the question (rates, amounts, dates, days).
- `claimed_answer`: what the speaker says is right (we check it against primary sources ourselves).
- `module_guess` A / B / C / D; `confidence` high (clearly "this came in the exam") / medium / low.
- One row per question per source; the same question from two videos = two rows (that is how we see repeats).

## Then
- A short summary: rows per cycle and module, and the 20 topics recalled most often across cycles.
- **Module A, chapter "exchange rates and forex business"** (value dates cash / tom / spot / forward with holidays,
  direct and indirect quotes, bid / ask, interbank rate + margin, merchant rates, cross rates, what counts as foreign
  exchange under FEMA, factors that move the rate, PPP, exchange-rate regimes, LERMS / 1993, FBIL reference rate):
  list every row on these with cycle and time mark separately.
- Save as `_inbox/gemini/RECALLS/gemini_RECALLS_r3.md` (summary, then one ```csv block), then wake Claude as the
  request says. Never invent a row: every row must point to a time mark in a file you read.

## Also for r3
- Cycles here go back to 2020; write the cycle as YYYY-MM where the video names it (e.g. 2023-06, 2023-12, 2022-12).
  Old-syllabus papers (before the 2023 syllabus) are still useful: mark them in `confidence` notes as "old syllabus".
- Concept classes and module summaries (IIBF's own topic videos, "important points", "summary") are **not** recalls:
  skip them unless the speaker says a question came in a named exam.
