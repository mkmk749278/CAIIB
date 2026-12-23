# ABM_FACTS_C2 r1: every testable point in the rules behind Module C, part 2 (credit monitoring, credit risk, stressed assets, insolvency code)

Asked {now}. ABM_FACTS_C1 r1 is accepted: all 143 rows from the RBI texts matched word for word. One slip to avoid: a row said "25 per cent from own funds" where the text says "the remaining amount":
**write only figures that the text itself prints**, and give the exact paragraph (that rule was 170J, not 170I).

## Input
- Drive folder `CAIIB/ABM/_downloads/rbi_text/C/`: RBI Directions as plain text (line 1 = the official link). For this task use these **nine**: 13146 (income recognition, NPA, provisioning), 13145 (resolution of stressed assets),
  13144 (wilful defaulters), 13153 (credit risk management), 13154 (credit information), 13150 (securitisation), 13151 (transfer of loans), 13152 (concentration risk), 13552 (credit derivatives).
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/`. This task: **C6.1, C6.2, C7.1–C7.9, C8.1–C8.7, C9.1–C9.7** (25 sub-topics).
- Your own recall answers r2, r3, r4 show what the exam has asked. Most asked here: **C8.1 (NPAs) by far**, then C7.1, C7.3, C9.3, C8.4, C9.7, C9.5, C9.6. Do those first.

## Which text for which unit
C6.2 and C7.1–C7.6, C7.8: 13153, 13152. C7.7: 13552. C7.9: 13154. C8.1: 13146 (dates, 90 days, agricultural seasons, sub-standard / doubtful / loss, provision rates, cash credit, upgradation, SMA). C8.2 and C8.3: 13144, 13152, 13145.
C8.4–C8.6: 13145, 13146. C8.7: 13151, 13150.
C9 has no RBI text: use the Insolvency and Bankruptcy Code 2016 **as amended up to today**, from indiacode.nic.in, ibbi.gov.in or egazette.gov.in, and the IBBI regulations. An amendment was made in 2026: say for each row whether the amended or the
older wording is in force today, with the date and link. Time limits, default amounts, who can apply, committee voting shares, moratorium, order of payment in liquidation (section 53), and the pre-pack rules for MSMEs are the points the exam asks.

## Rules
- One row for one testable point: definition, who, how much, what share, within how many days, tenure, who approves, exception, what is not allowed. A paragraph with four conditions = four rows. Leave out forms, repeal clauses and formats.
- `quote`: 5 to 15 words copied **exactly** from the text, one unbroken piece, containing the figure or key words of the point.
- `point`: the rule in plain simple English, your own words, one sentence.
- `trap`: the wrong belief or old figure an examiner could put as an option. Write an old figure only with its source link in the same field.
- If no official text covers a sub-topic, list it under "No source yet". Never fill it from memory.
- Current text only. If a recalled answer differs from the text, write the current rule as the point and the recalled answer in `trap` with "recalled:".

## Columns
`syllabus_id,document,para,point,quote,kind,asked_before,trap`
(document = the number at the start of the file name, or the official link; kind = definition / who / when / amount / limit / exception / process / compare; asked_before = yes if a recall row asks it.) Quote every field that has a comma.

## Output
One file `from_gemini_ABM_FACTS_C2_r1` in this task's Drive folder: a table of the 25 sub-topics with rows written and documents used, then "No source yet", then `Formulas` (provision, exposure and loss sums; mark "no rule text" where so), then all rows in one ```csv block.
If too long, continue in `..._part2`, `..._part3`. Then wake Claude as below. Do not ask the owner anything and never stop for a permission; work to the end.
