# BRBL_GAPS_AB r1: close every gap of Modules A and B

Asked {now}. The proof round was excellent: honest verdicts, wrong printed answers caught, real gaps named. Now we close them. Target: **zero misses**.

## Input (Drive `_gemini/handoff/BRBL_RESEARCH/`)
- `gaps_v1.csv`: your part is the **124 rows** whose qid starts with A or B (verdict PARTLY or NO).
- `facts_v2.csv`: all facts, now with the new ones you wrote in the proof round. Law library: `CAIIB/BRBL/_law/`.

## Do this for each row
1. Look in `facts_v2.csv` first: perhaps the new facts already close it. Then verdict `YES` with the `fid`s.
2. If not: write the missing facts, **deep enough for any question on that point**, not only this one: the whole list, the whole rule with its conditions, the formula with a sum. Then verdict `YES` with "new".
3. Only if no reliable source exists: `NO` with what you tried.

Mind these: **Dividend**: the 2005 circular is replaced: RBI's Dividend Directions of 2026 for commercial banks are in force; give today's rule first and the old matrix as the old figure. Capital under s. 11 of the BR Act needs a worked sum for each kind of bank. Also RBI Act s. 4 and preamble, s. 45-I(c), LAB, WOS of foreign banks, NI Act ss. 8, 9, 17, 22, PMLA s. 12AA, PSS Act definitions, FEMA current account rules, TPA ss. 48 and 78.

A `quote` is **5 to 15 words copied exactly**. In the last round about 15 quotes were long sentences put together from several places; the machine check then fails.
Think about each question; never fill by key word.

## Output
1. Counts. 2. Table `qid,verdict,answer,fids,missing,right_id,printed_answer_ok` for all 124 rows. 3. New facts: `syllabus_id,point,kind,source,quote,other_version,trap`.
```csv blocks, fields with a comma in quotes. Split into parts; before you finish, open the folder and **check that every part is there**.
