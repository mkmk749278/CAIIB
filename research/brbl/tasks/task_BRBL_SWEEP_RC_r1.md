# BRBL_SWEEP_RC r1: read the law section by section, find what we do not teach

Asked {now}. Your new questions showed that some units still miss whole sections of the Acts. More questions would find them only by luck. So now go through the law itself: the Recovery of Debts and Bankruptcy Act 1993 and the Consumer Protection Act 2019.

Units: C11, C12, C13, C14, C15, C19 of CAIIB BRBL (`mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`).

Input, Drive `_gemini/handoff/BRBL_RESEARCH/sweep/` (every file is small enough to open whole):
- Law: `law_rdb_1.txt` (last words: "eaning of section 21 of the Indian Penal Code (45 of 1860).]"); `law_rdb_2.txt` (last words: "one or taken under the corresponding provisions of this Act."); `law_consumer_1.txt` (last words: "made by any of the parties within thirty days of such order."); `law_consumer_2.txt` (last words: "ct, 1897 ( 10 of 1897 ) with regard to the effect of repeal.").
- Our facts: `facts_RC_1.csv` (231 rows, C11.1f7 to C19.11f4).
Say for each file that you saw its last words or last row. The law texts may lag the newest amendment: where you know of a later change, open the amending Act or India Code and use the rule in force on 31 December 2026.

Do, for **every section in these files that belongs to the units above** (skip the others and say which you skipped):
1. List what an examiner could ask in it: who, how many, how much, how many days, which exception, which authority, which consequence, and every proviso and explanation.
2. Compare with our facts. A point that a fact already states is COVERED: name the fid. A point no fact states is MISSING: write it.
3. Do not pad: no section titles as facts, no repeats in other words, nothing outside the units. Weigh each missing point: `H` (figure, time limit, exception, authority: he loves these), `M`, or `L`.

Output (this file goes into a public repository: no exam questions in it):
- A table: section | our fids | missing points (number) | skipped and why.
- ```csv `syllabus_id,point,source,quote,other,trap,weight` with every missing point. `source` = Act and section; `quote` = 5 to 15 exact words from the file, in one unbroken piece, or `source needed`. Fields with a comma in quotes. Put the later rule in `point` and the old one in `trap`.
- A list `fid | what looks wrong | section`.
Split into parts if long and check that every part is saved.
