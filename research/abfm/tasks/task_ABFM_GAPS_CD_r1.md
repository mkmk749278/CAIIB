# ABFM_GAPS_CD r1: close every gap of Modules C and D

Asked {now}. The proof round was excellent: honest verdicts, wrong printed answers caught, real gaps named. Now we close them. Target: **zero misses**.

## Input (Drive `_gemini/handoff/ABFM_RESEARCH/`)
- `gaps_v1.csv`: your part is the **202 rows** whose qid starts with C or D (verdict PARTLY or NO, and 31 questions that never reached Drive because the last part of an answer was missing: answer these from the beginning).
- `facts_v2.csv`: all facts, now with the new ones you wrote in the proof round. Law library: `CAIIB/ABFM/_law/`.

## Do this for each row
1. Look in `facts_v2.csv` first: perhaps the new facts already close it. Then verdict `YES` with the `fid`s.
2. If not: write the missing facts, **deep enough for any question on that point**, not only this one: the whole list, the whole rule with its conditions, the formula with a sum. Then verdict `YES` with "new".
3. Only if no reliable source exists: `NO` with what you tried.

Mind these: Give the real Indian figures with today's rule and the old one: angel fund investor (old ₹2 crore net tangible assets and ₹25 lakh, now accredited investors under SEBI 2025), PNCPS limits and call after five years, SISFS, SBI as D-SIB, Masala bonds. Also Google AI Hub, RankBrain, Kubeflow, FP-Growth, Hadoop (NameNode, DataNode, YARN), business analyst terms: these come from the course book, so the exam asks them.

A `quote` is **5 to 15 words copied exactly**. In the last round about 15 quotes were long sentences put together from several places; the machine check then fails.
Think about each question; never fill by key word.

## Output
1. Counts. 2. Table `qid,verdict,answer,fids,missing,right_id,printed_answer_ok` for all 202 rows. 3. New facts: `syllabus_id,point,kind,source,quote,other_version,trap`.
```csv blocks, fields with a comma in quotes. Split into parts; before you finish, open the folder and **check that every part is there**.
