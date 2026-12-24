# BRBL_SWEEP_PM r1: read the law section by section, find what we do not teach

Asked {now}. Your first eight sweeps were accepted: 616 new facts, nearly every quote exact. Now the last Acts of the paper: go through the law itself: the Prevention of Money Laundering Act 2002.

Units: B1 of CAIIB BRBL (`mkmk749278/CAIIB` → `research/brbl/syllabus_official.md`).

Input, Drive `_gemini/handoff/BRBL_RESEARCH/sweep/` (every file is small enough to open whole):
- Law: `law_pmla_1.txt` (last words: " relevant for the proceedings before the Appellate Tribunal."); `law_pmla_2.txt` (last words: "nt of offences. 13. Criminal misconduct by a public servant."); `law_pmla_3.txt` (last words: "f section 2 of the Prevention of Money-laundering Act, 2002.").
- Our facts: `facts_PM_1.csv` (89 rows, B1.1f9 to B1.13f3).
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
