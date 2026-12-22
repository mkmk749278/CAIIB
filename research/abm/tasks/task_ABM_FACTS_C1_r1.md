# ABM_FACTS_C1 r1: every testable point in the rules behind Module C, part 1 (credit basics, working capital, term loans, documents)

Asked {now}. RECALLS r4 is accepted: 1,301 rows from 45 videos, every quote found. This is the next job; more captions come after it.
Same job as ABM_FACTS_D r1 (207 of your rows there matched the RBI text word for word: keep that standard). We check every row against the text by machine.

## Input
- Drive folder `CAIIB/ABM/_downloads/rbi_text/C/`: RBI Directions as plain text (line 1 = the official link). For this task use **six**: 13156 (credit facilities), 12799 (priority sector),
  12889 (non-fund based), 12873 (project finance), 12888 (co-lending), 12848 (digital lending). The other nine are for part 2: leave them.
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/`. This task: **C1.1–C1.7, C2.1–C2.15, C3.1–C3.10, C4.1–C4.5, C5.1–C5.8** (45 sub-topics).
- Your own recall answers r2, r3, r4 show what the exam has asked. Most asked in this part: C1.7 (priority sector), C3.9 (guarantees, letters of credit), C3.4 (working capital methods), C4.4 (project appraisal), C3.3 and C2.13 (ratios). Do those first.

## Which text for which unit
C1.7: 12799, 13156, 12848, 12888. C3.4, C3.5, C3.6, C3.7, C3.10: 13156. C3.9 and C4.2: 12889. C4.5: 12873. C5.2, C5.6: 13156, 12889, 12888. C5.5: 12848.
13156 is long: read it chapter by chapter, and search it for working capital, bills, loan system, guarantee, consortium, MSME, housing, gold, shares.

## Rules
- One row for one testable point: definition, who, how much, what share, within how many days, tenure, who approves, exception, what is not allowed. A paragraph with four conditions = four rows. Leave out forms, repeal clauses and formats.
- `quote`: 5 to 15 words copied **exactly** from the text file, one unbroken piece, containing the figure or key words of the point.
- `point`: the rule in plain simple English, your own words, one sentence.
- `trap`: the wrong belief or old figure an examiner could put as an option. Write an old figure only with its source link in the same field.
- Accounting and appraisal topics with no RBI text (C2.1–C2.15, C3.1–C3.3, C4.1, C4.3, C4.4, C5.1, C5.3, C5.4): write rows only from an official page you opened (Ind AS or AS text on mca.gov.in, Companies Act,
  Indian Contract Act, SARFAESI Act, TReDS guidelines on rbi.org.in), with the link in `document` and the exact quote. Formulas for ratios are standard: list them once in a separate table `Formulas` (name, formula, which recalled row asks it), marked "no rule text".
  If you cannot open a source, list the sub-topic under "No source yet". Never fill it from memory.
- Current text only. If a recalled answer differs from the text, write the current rule as the point and the recalled answer in `trap` with "recalled:".

## Columns
`syllabus_id,document,para,point,quote,kind,asked_before,trap`
(document = the number at the start of the file name, or the official link; kind = definition / who / when / amount / limit / exception / process / compare; asked_before = yes if a recall row asks it.) Quote every field that has a comma.

## Output
One file `from_gemini_ABM_FACTS_C1_r1` in this task's Drive folder: a table of the 45 sub-topics with rows written and documents used, then "No source yet", then `Formulas`, then all rows in one ```csv block.
If too long, continue in `..._part2`, `..._part3`. Then wake Claude as below. Do not ask the owner anything and never stop for a permission; work to the end.
