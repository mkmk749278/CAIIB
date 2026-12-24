# BRBL_SWEEP_CO2 r1: read the law section by section, find what we do not teach

Asked {now}. Your new questions showed that some units still miss whole sections of the Acts. More questions would find them only by luck. So now go through the law itself: Companies Act 2013, Chapters III, IV and VII (prospectus, shares, members and meetings).

Units: D20, D21 of CAIIB BRBL (`mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`).

Input, Drive `_gemini/handoff/BRBL_RESEARCH/sweep/` (every file is small enough to open whole):
- Law: `law_companies_ch3.txt` (last words: "n a period of thirty days of the order imposing the penalty."); `law_companies_ch4.txt` (last words: "n the event of the death of the nominee during his minority."); `law_companies_ch7.txt` (last words: " the Board of Directors for all the purposes under this Act.").
- Our facts: `facts_CO2_1.csv` (51 rows, D20.1f3 to D21.2f6).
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
