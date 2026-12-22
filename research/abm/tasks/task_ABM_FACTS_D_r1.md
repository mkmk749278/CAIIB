# ABM_FACTS_D r1: every testable point in the rules behind Module D (Compliance, Governance, Fraud, Vigilance)

Asked {now}. RECALLS r2 is accepted: 1,807 rows, good work. While the video captions are being collected, this is the next job.
Our lessons teach from **fact sheets**: every point of a rule that an exam could test, each with its paragraph. You write the first draft
for Module D; we check every row against the same text by machine, so a row that is not in the text is thrown out.

## Input
- Drive folder `CAIIB/ABM/_downloads/rbi_text/D/` (https://drive.google.com/drive/folders/1RV9JNDflKfMC3tyn1JUlVEjcAq1gNDtG): 9 RBI Directions as plain
  text (line 1 = the official link). These are the current texts. Use them, not coaching sites and not your memory.
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/` for the ids. This task: **D1.1 to D7.7** (39 sub-topics).
- Your own `from_gemini_ABM_RECALLS_r2` shows what the exam has asked: cover those points first, then everything else that is testable.

## Which text for which unit
D1, D3, D4: 13645 (bank compliance function). D2: 13640 (internal audit), 13639 (statutory audit), 13644 (concurrent audit), 13143 (disclosures).
D6: 12965 (scale-based regulation), 13593 (NBFC compliance function). D7: 13641 (fraud risk management), 13638 (returns).

## Rules
- One row for one testable point: definition, who, how often, how much, within how many days, age, tenure, who approves, who reports to whom, exception, what is
  not allowed. A paragraph with four conditions = four rows. Leave out forms, repeal clauses and long lists of formats.
- `quote`: 5 to 15 words copied **exactly** from the text file, one unbroken piece, containing the figure or key words of the point. This is our check.
- `point`: the rule in plain simple English, your own words, one sentence.
- `trap`: the wrong belief or old figure an examiner could put as an option; leave empty if none. Write an old figure only if you have a source for it, and give
  that source's link in the same field.
- Sub-topics with no RBI text (for example D3.1, D4.3, D5.1 to D5.3, D5.5, D5.6, D7.2, D7.6): write rows only from an official source you opened (CVC Vigilance Manual,
  Companies Act, SEBI LODR, Bharatiya Nyaya Sanhita, PIDPI Resolution) with its link in `document` and the exact quote. If you cannot open one, list the
  sub-topic under "No source yet". Never fill it from memory.

## Columns
`syllabus_id,document,para,point,quote,kind,asked_before,trap`
(document = the number at the start of the file name, or the official link; kind = definition / who / when / amount / limit / exception / process / compare; asked_before = yes if
a r2 row asks it.) Quote every field that has a comma.

## Output
One file `from_gemini_ABM_FACTS_D_r1` in this task's Drive folder: first a table of the 39 sub-topics with rows written and the documents used, then "No source yet", then all
rows in one ```csv block. If too long, continue in `..._part2`. Then wake Claude as below. Do not ask the owner anything; work to the end.
