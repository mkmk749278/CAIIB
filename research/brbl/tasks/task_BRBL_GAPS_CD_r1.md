# BRBL_GAPS_CD r1: close every gap of Modules C and D

Asked {now}. The proof round was excellent: honest verdicts, wrong printed answers caught, real gaps named. Now we close them. Target: **zero misses**.

## Input (Drive `_gemini/handoff/BRBL_RESEARCH/`)
- `gaps_v1.csv`: your part is the **105 rows** whose qid starts with C or D (verdict PARTLY or NO, and 35 questions that never reached Drive because the last part of an answer was missing: answer these from the beginning).
- `facts_v2.csv`: all facts, now with the new ones you wrote in the proof round. Law library: `CAIIB/BRBL/_law/`.

## Do this for each row
1. Look in `facts_v2.csv` first: perhaps the new facts already close it. Then verdict `YES` with the `fid`s.
2. If not: write the missing facts, **deep enough for any question on that point**, not only this one: the whole list, the whole rule with its conditions, the formula with a sum. Then verdict `YES` with "new".
3. Only if no reliable source exists: `NO` with what you tried.

Mind these: **Income tax** is asked every cycle: write full rows for both regimes for tax year 2026-27 under the Income-tax Act 2025 (slabs, senior and super senior, standard deduction, rebate, cess, who need not file) with **three worked sums** of a pensioner of 62 or 63, solved twice; TDS on interest and cash; appeal steps. Then the RB-IOS 2026 appellate authority, SARFAESI s. 13(7) order of payment, DRAT chairperson age today, adjournments by the DRT, directors (woman, independent, resident, small shareholders), RTI appointments.

A `quote` is **5 to 15 words copied exactly**. In the last round about 15 quotes were long sentences put together from several places; the machine check then fails.
Think about each question; never fill by key word.

## Output
1. Counts. 2. Table `qid,verdict,answer,fids,missing,right_id,printed_answer_ok` for all 105 rows. 3. New facts: `syllabus_id,point,kind,source,quote,other_version,trap`.
```csv blocks, fields with a comma in quotes. Split into parts; before you finish, open the folder and **check that every part is there**.
