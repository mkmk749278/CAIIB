# BRBL_SWEEP_RIP r1: read the law section by section, find what we do not teach

Asked {now}. Your new questions showed that some units still miss whole sections of the Acts. More questions would find them only by luck. So now go through the law itself: the Right to Information Act 2005, the Information Technology Act 2000 and the Prevention of Corruption Act 1988.

Units: D25, D26, D27, D28 of CAIIB BRBL (`mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`).

Input, Drive `_gemini/handoff/BRBL_RESEARCH/sweep/` (every file is small enough to open whole):
- Law: `law_rti.txt` (last words: "[Inserted by Notification No. G.S.R. 442 (E) dated 9.6.2011]"); `law_it_1.txt` (last words: "d to it in section 25 of the Indian Penal Code (45 of 1860)."); `law_it_2.txt` (last words: "ne House, before that House. 91. *** 92. *** 93. *** 94. ***"); `law_pc.txt` (last words: " as if the said sections had been repealed by a Central Act.").
- Our facts: `facts_RIP_1.csv` (139 rows, D25.1f5 to D28.7f3).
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
