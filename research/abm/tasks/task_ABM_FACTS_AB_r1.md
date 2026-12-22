# ABM FACTS AB r1: sources for Statistics (A1 to A9) and Human Resources (B1 to B7)

These modules have no RBI text, so every definition, formula and theory needs an open, reliable source. No coaching site, no copied book.

## Input
- `syllabus_official.md` in Drive `_gemini/handoff/ABM_RESEARCH/`: 56 sub-topics of Module A, 47 of Module B.
- Question bank `bank.csv` in this task's Drive folder: 3,929 recalled questions, sorted by sub-topic. Use it to see **what** is asked (leads, never a source).

## Sources to use
- Statistics: NIST/SEMATECH e-Handbook (itl.nist.gov), OpenStax *Introductory Business Statistics* and *Principles of Finance*, NCERT statistics books (ncert.nic.in), university pages (.edu, .ac.in), eGyanKosh.
- HR: OpenStax *Organizational Behavior* and *Principles of Management*, eGyanKosh, the first author's own paper or book page (Maslow 1943, Herzberg, Vroom 1964, Udai Pareek and T. V. Rao on HRD), official Indian rules where a topic has them
  (POSH Act 2013, Labour Codes in force today, RBI's Directions on pay of bank chiefs and staff, RBI on mandatory leave).

## Write
1. **Module A, one row per formula or definition**: `syllabus_id,name,formula,when_used,source_url,quote,common_mistake`. State the exact version: population or sample, n or n − 1, grouped or raw data, how the median class and quartile class are found, z values
   (1.645, 1.96, 2.58), the finite population multiplier, seasonal index steps, the simplex steps.
2. **Module A sums**: for each of the 25 sub-topics with the most numerical questions in the bank, one worked sum **with our own new numbers**, every step, answer to 4 decimals, solved a second time another way. The exam calculator is basic: + − × ÷ % √ only.
3. **Module B, one row per point**: `syllabus_id,point,who_said_it,year,source_url,quote,compare_with,trap`. Order of steps and names matter (levels of Maslow, hygiene against motivator, 3 Cs of talent management, four windows of Johari, kinds of appraisal, leadership and
   conflict styles). Where the bank shows a question our source cannot answer, list the question.
4. **Bank answers that are wrong or doubtful**: row's question, the claimed answer, the right one, source or working. This list is worth more than anything else here: aim to check every numerical row of Module A that gives its numbers.

## Rules
`quote` = 5 to 15 words copied exactly from the page. If a page will not open, use another; never write a source you did not open. No source = list it under "No source yet".
If long, split: Module A first as `from_gemini_ABM_FACTS_AB_r1`, then `..._part2` for Module B.
