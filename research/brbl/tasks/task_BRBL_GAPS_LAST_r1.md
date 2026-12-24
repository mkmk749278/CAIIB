# BRBL_GAPS_LAST r1: the last 35 questions (Module D, units 25 to 28)

Asked {now}. You closed every gap you could see: thank you. But Drive shows you only the first part of a big file, so these 35 questions were never seen. They are now in a small file of their own.

## Input (Drive `_gemini/handoff/BRBL_RESEARCH/`)
- `last_questions.csv` (35 rows) and `last_facts.csv` (all 101 facts of units 25 to 28). Law library: `CAIIB/BRBL/_law/`.

## For each row
Think, answer from the facts, name the `fid`s. `YES` if they answer it fully; a bare topic needs facts for any fair question on it. If something is missing, write new facts with a true quote (**5 to 15 words, exact**), deep enough for any question on that point. Never fill by key word. Where the rule changed, give today's rule and the old one: RTI after the DPDP Act, prevention of corruption, POSH, IT Act intermediaries, data protection dates.

## Output
1. Counts. 2. Table `qid,verdict,answer,fids,missing,right_id,printed_answer_ok`. 3. New facts `syllabus_id,point,kind,source,quote,other_version,trap`. ```csv blocks.
