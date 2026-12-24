# ABFM_CLASH_A r1: find what is wrong in our own facts (Module A)

Asked {now}. Our facts now answer the past questions. But a wrong fact in a class is worse than a missing one. Yesterday two of our facts said opposite things: one gave the old ₹20 lakh cash-TDS rule for people who file no return as today's law, the other said rightly that the new Act has no such rule. Be the checker who gets paid for each error found. Other Geminis wrote many of these rows: do not trust them.

## Input (Drive `_gemini/handoff/ABFM_RESEARCH/fact_parts/`), small files so that you can see every row
- `facts_A1.csv` (192 rows, A1.1f1 to A2.8f14)
- `facts_A2.csv` (142 rows, A3.1f1 to A3.13f13)
- `facts_A3.csv` (136 rows, A4.1f1 to A4.13f10)
- `facts_A4.csv` (169 rows, A5.1f1 to A6.9f2)
- `facts_A5.csv` (6 rows, A6.9f3 to A6.9f8)
Library of source texts: `CAIIB/ABFM/_law/`. If you cannot see the last row of a file, say so.

## Read every row (645) and look for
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
