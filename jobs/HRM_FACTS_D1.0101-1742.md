# HRM_FACTS_D1 r1: every testable fact of Module D, first half (D15, D16)

Asked 2027-01-01 17:42 IST. CAIIB elective Human Resource Management. The exam of May and June 2027 follows the rules in force on **31 December 2026**. Our classes will teach only what stands in this sheet, so a hole here is a lost mark for a student. Research only: write no lessons.

## Input
- `syllabus_official.md` in this request's folder in Drive (also `research/hrm/syllabus_official.md` on GitHub): our ids. This task: Module D, first half (D15, D16). Industrial relations: the four Labour Codes, wages, social security, working conditions, trade unions and their history in banks, collective bargaining, bipartite settlements (the latest is the 12th, 8 March 2024, and the joint note: read IBA's own text). Law texts in Drive `CAIIB/HRM/_downloads/law/`: `ir_code_2020`, `ir_amend_2026`, `ir_rules_2026`, `wages_act` (Code on Wages 2019), `wages_rules_2026`, `ss_code_2020`, `osh_code_2020`, `pib_nov2025`. **Go through the Industrial Relations Code section by section**, then the Code on Wages, then of the other two Codes the parts a bank employer meets (EPF, ESI, gratuity, maternity benefit, hours, leave, welfare, crèche, women at night).


## Part 1: source map
One row for every sub-topic of the units above, none left out: `syllabus_id,document,sections,link,second_link,opened` (opened = yes / no).

## Part 2: the facts
One row for one point. Definition, author and year, each stage of a model, who decides, how many, how many days, exception, penalty, advantage and limit, difference from a neighbour. A section with four conditions = four rows. At least 6 rows for a small sub-topic, far more for a big one; no padding and no repeats.
Columns: `syllabus_id,document,section,point,quote,kind,trap`
- `quote` = 5 to 15 words copied **exactly** from the page or text you opened, in one unbroken piece, with the key word or figure in it. We check every quote by machine.
- `document` = the Act or the page title, and the link if it is a web page. `section` = section, clause, paragraph or page.
- `kind` = definition / author / stages / who / when / amount / limit / exception / process / penalty / compare / history.
- `trap` = the near-identical name, the old rule, or the wrong order that an examiner can put as an option.

## Part 3: look-alikes and old against new
First a table of pairs that students mix up (A | B | the one difference). Then every point where a book of 2023 would now be wrong: old | new | since when | source.

## Rules
Only a text or page that you opened. If nothing opens for a sub-topic, list it under "No source yet"; never fill it from memory. Plain simple English in `point`. Quote every field that has a comma. Part 2 in ```csv blocks with the header in each. When long, continue in `..._part2`, `..._part3` and say so in the first file. Do not ask the owner anything; work to the end.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
