# ABM_RESEARCH r1: the research base for CAIIB Paper I, Advanced Bank Management (ABM)

Asked {now}. You are the research lane for our second CAIIB subject. We built BFM (Paper II) this way: first find out
exactly what the syllabus covers, what IIBF really asks and which rules govern each topic; only then write lessons.
Do the same for ABM. Work slowly and carefully: every row you write must point to a real page or a real time mark in a
real video. **Never invent a question, a URL, a time mark or a rule.** An honest "not found" is worth more than a guess.

## Input
`syllabus_official.md` in this same Drive folder: IIBF's 2026 ABM syllabus split into 32 units and 208 sub-topics
with our ids (A1.1 … D7.7). Module A Statistics, B Human Resource Management, C Credit Management, D Compliance in
Banks & Corporate Governance. Use these ids everywhere.

## Part 1: recalled exam questions (the most important part)
Find every ABM question that a candidate or teacher says **was asked** in a named exam, from the new syllabus onward
(cycles 2023 to Dec 2026). Sources: public YouTube exam analyses, memory-based / recalled papers, "questions asked
today" videos and public blog posts. Not recalls: marathons, "expected" or "most important" questions, mock tests,
practice MCQs a channel wrote (skip them, unless the speaker clearly says a specific question came in a named exam).
- Look per cycle (each May/June and Nov/Dec sitting, each shift where named) and per module, so the four modules are
  all covered; Statistics numericals and Credit Management case studies matter most.
- One row per question per source; the same question in two sources = two rows (that is how we see repeats).
- Columns: `cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence`
  - `source_url`: the real link (https://youtu.be/<id> for videos); `timestamp`: m:ss where it is said (videos);
  - `question` in plain English **in your own words** (never copy a channel's wording or explanations);
  - `numbers_given`: every figure in the question; `claimed_answer`: what the source says is right (we check it);
  - `syllabus_id`: the best matching id from `syllabus_official.md` (or NO-ID if nothing fits);
  - `confidence`: high (clearly "this came in the exam") / medium / low.

## Part 2: the examiner's pattern
From the recalls only (each point with a link and time mark): how many numericals per module and of which kinds
(which statistics formulas, which credit ratios / MPBF / DSCR / break-even sums), questions with no options, case
studies and caselets (their shape and length), favourite traps, and how the asking has changed from 2023 to 2026.

## Part 3: source map (which primary documents govern each unit)
For units C1–C9 and D1–D7, list the **current** governing documents as at December 2026, with their official URL
and date: RBI Master Directions and the 2025–26 consolidated Directions that replaced many of them (for example credit
risk management, income recognition and asset classification, resolution of stressed assets, wilful defaulters, fraud
risk management, compliance function, internal audit, NBFC scale-based regulation, TReDS), the Insolvency and
Bankruptcy Code 2016 and its regulations (CIRP, liquidation, pre-packaged insolvency for MSMEs), SEBI Listing
Regulations, Accounting Standards / Ind AS where named, the CVC rules on vigilance. Say "superseded by …" where a
document was replaced, and flag anything you are not sure is current with `[CHECK]`. For A (Statistics) and B (HRM)
there is no rulebook: list instead the concepts and formulas each unit needs, and which basic-calculator method fits
(IIBF allows only a basic 8-function calculator).

## Part 4: weight
A short table: recalls per module and per unit, and the 20 sub-topics asked most often across cycles.

## Output
Save **one** file `from_gemini_ABM_RESEARCH_r1` in this folder: a short summary, Part 2, Part 3, Part 4, then Part 1
as one ```csv block. If it is too long for one file, split Part 1 into `from_gemini_ABM_RESEARCH_r1_part2` etc. and say
so in the first file. Then wake Claude as below.
