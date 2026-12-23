# JAIIB_PPB_ANSWERS_{K} r1: today's right answer for every past question (lines {A} to {B})

A student who followed our classes must answer **every** past question. This job finds, for each line of our question list, the right answer as the rules stand on **31 December 2026**, and shows where our fact sheet still has a hole.

## Input (Drive `CAIIB/JAIIB/PPB/_answers/`, read only)
- `questions_{K}.csv`: {N} lines, `qid,syllabus_id,form,question,numbers,cycles,times,answers_seen`. `answers_seen` comes from coaching sites: **some are wrong or old**.
- `facts_all.csv`: our fact rows, `fid,syllabus_id,document,section,point,quote,kind,trap,check`. Rows with check = web are not yet confirmed by us.
- Official texts: `CAIIB/BRBL/_law/`, `CAIIB/JAIIB/PPB/_downloads/rbi_text/`, `CAIIB/ABM/_downloads/rbi_text/`. Else the official site.

## For every line
1. `answer`: the right answer today, short and complete, in plain words. A sum: every step, with the figures; if the recall gives no figures, solve one typical example of your own and write "example".
2. A line "Topic only: ...": write the **three to six points IIBF can ask** on it, each as "question = answer", separated by " ;; ". Use other lines of the list to see how it is asked.
3. `fids`: the fact rows that prove the answer. Look for the best rows in all syllabus ids, not only the same one.
4. `state`:
   - COVERED: the fact rows prove the whole answer.
   - PARTLY / GAP: something is not in the fact rows. Then **add the missing facts in Part 2** from the primary text and put their new ids (N{K}-1, N{K}-2 ...) in `fids`.
   - CHANGED: the rule has changed since the exam: today's answer first, then "Old: ..." with the year.
   - UNCLEAR: the recall is too broken to know what was asked. Say the most likely question. Use it only when you must.
5. `site_answer`: right / wrong / old / none. If wrong, say in a few words why.
6. `same_as`: the qid of an earlier line that asks exactly the same thing, else empty.
Never answer from memory when a rule, an amount, a date or a section is asked: find the fact row or the text. Textbook ideas (networks, ethics) may rest on kind = concept rows.

## Output
Part 1: count per state, then ```csv: `qid,state,answer,fids,site_answer,same_as` (every qid once, same order; fields with a comma in double quotes).
Part 2: the new facts as ```csv: `syllabus_id,document,section,point,quote,kind,trap`, with the new id N{K}-1 ... written at the start of `point` in square brackets. `quote` = 5 to 30 words copied exactly from the text you opened; every figure of the point stands in the quote. We check each quote by machine: an earlier round had one invented quote and we found it.
Too long: `..._part2`, `..._part3`, headers repeated; say in part 1 how many parts there are. Work in blocks of 25 lines.
