# BRBL_CLASH_C r1: find what is wrong in our own facts (Module C)

Asked {now}. Our facts now answer the past questions. But a wrong fact in a class is worse than a missing one. Yesterday two of our facts said opposite things: one gave the old ₹20 lakh cash-TDS rule for people who file no return as today's law, the other said rightly that the new Act has no such rule. Be the checker who gets paid for each error found. Other Geminis wrote many of these rows: do not trust them.

## Input (Drive `_gemini/handoff/BRBL_RESEARCH/fact_parts/`), small files so that you can see every row
- `facts_C1.csv` (159 rows, C1.1f4 to C5.10f4)
- `facts_C2.csv` (164 rows, C6.1f8 to C12.8f4)
- `facts_C3.csv` (175 rows, C13.1f1 to C16.17f4)
- `facts_C4.csv` (172 rows, C17.1f1 to C21.3f14)
Library of source texts: `CAIIB/BRBL/_law/`. If you cannot see the last row of a file, say so.

## Read every row (670) and look for
1. **CLASH**: two facts that do not agree (limit, date, section, who decides, formula, sign).
2. **OLD**: a rule given as today's that has been replaced. Date to work from: rules in force on 31 December 2026.
3. **MORE THAN THE QUOTE**: the point says something its quote and source do not support.
4. **WRONG**: law, definition or arithmetic wrong. Do every sum again.
5. **WEAK SOURCE**: a coaching site, blog or bank page for a rule that has a primary text. Give the primary text.
6. **SAME**: two rows that say the same thing.

For 1 to 4 open the source and prove it with a quote of 5 to 15 exact words. Do not report style. Do not invent errors to have something to say: an honest "none" is a good answer.

## Output
1. Rows read per file, counts per kind.
2. ```csv table: `kind,fid,clash_with,what_is_wrong,correct_point,source,quote,sure` (sure = high / medium / low; a field with a comma in quotes).
Split long answers into parts and check that every part is saved.
