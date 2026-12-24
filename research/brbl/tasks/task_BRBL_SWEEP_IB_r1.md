# BRBL_SWEEP_IB r1: read the law section by section, find what we do not teach

Asked {now}. Your first eight sweeps were accepted: 616 new facts, nearly every quote exact. Now the last Acts of the paper: go through the law itself: the Insolvency and Bankruptcy Code 2016 (as far as the unit needs it: definitions, institutions, corporate insolvency, liquidation, individuals, offences).

Units: C16 of CAIIB BRBL (`mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`).

Input, Drive `_gemini/handoff/BRBL_RESEARCH/sweep/` (every file is small enough to open whole):
- Law: `law_ibc_1.txt` (last words: "itors shall be conducted in such manner as may be specified."); `law_ibc_2.txt` (last words: "olution process in such form and manner as may be specified."); `law_ibc_3.txt` (last words: " where such change has an impact on the fresh start process."); `law_ibc_4.txt` (last words: "tion he would have been in, if that thing had not been done."); `law_ibc_5.txt` (last words: "r the Debt Recovery Appellate Tribunal, as the case may be.]"); `law_ibc_6.txt` (last words: " may be after it is issued, before each House of Parliament.").
- Our facts: `facts_IB_1.csv` (93 rows, C16.1f12 to C16.17f4).
Say for each file that you saw its last words or last row. The law texts may lag the newest amendment: where you know of a later change, open the amending Act or India Code and use the rule in force on 31 December 2026 (for example the Banking Laws (Amendment) Act 2025, the Jan Vishwas Acts of 2023 and 2026, the IBC amendments, the new criminal codes since 1 July 2024). A Bill that is not passed yet is not the rule: put it in a separate last list.

Do, for **every section in these files that belongs to the units above** (skip the others and say which you skipped):
1. List what an examiner could ask in it: who, how many, how much, how many days, which exception, which authority, which consequence, and every proviso and explanation.
2. Compare with our facts. A point that a fact already states is COVERED: name the fid. A point no fact states is MISSING: write it.
3. Do not pad: no section titles as facts, no repeats in other words, nothing outside the units. Weigh each missing point: `H` (figure, time limit, exception, authority: he loves these), `M`, or `L`.

Output (this file goes into a public repository: no exam questions in it):
- A table: section | our fids | missing points (number) | skipped and why.
- ```csv `syllabus_id,point,source,quote,other,trap,weight` with every missing point. `source` = Act and section; `quote` = 5 to 15 exact words from the file, in one unbroken piece, or `source needed`. Fields with a comma in quotes. Put the later rule in `point` and the old one in `trap`.
- A list `fid | what looks wrong | section`. Quote the section text there too, so that we can correct it at once.
Split into parts if long and check that every part is saved.
