# Whole-subject review as a student

| Subject | Student (words of all classes in order) | Repeated lines mended | Exam from the classes only | Changed classes heard again |
|---|---|---|---|---|
| BFM | all four modules answered (`research/review/bfm/`) | A faults only; B, C, D mended twice, 28 Dec 2026 | 2,379 questions, nearly all answered 28 Dec: about 1,970 sure; the open ones looked up across the whole course: one gap (TCS history, A16 N053, filled) | B 8.0–9.0, C 7.0–8.0, D 8.0–9.0: all points mended 28 Dec |
| PPB | 27 of 27 answers read | all four modules mended 28 Dec 2026: ready to record | | |
| RBWM, AFM | RBWM A and B_1 to B_7 read, the rest waits | openers varied 28 Dec 2026 (see below) | | |
| IE & IFS, ABM, ABFM, BRBL | waits | | | |

Module A videos are public: a changed class A goes into the app, and to YouTube later (owner, 28 Dec).

## BFM, 28 Dec 2026
- **What the student found, B and C:** facts and sums right; the voice sounded scripted: the same closer in nearly every class ("hold it in one line", "keep this chant"), the same eleven pause sentences, "Tally your score", "Say each before I say it", "on OfficerOS" at every goodbye, and the house with doors, shelves, weather and walls. All gone from B and C. 336 lines rewritten in all.
- **Our own mistake, found by Gemini 1:** the craft pass of 18 Dec (commit b17307ad) swapped "hit pause …" by machine and left nine garbled lines in Module C and wiped three questions (A12 N064d, B09b N105c, B10 N108i). All restored from the text before it. A12 is public: there the question is missing in the voice, but it stands on the card.
- **May/June 2027 paper:** B06, B07, B07b, B10 now say which rules that paper follows (31 Dec 2026) and that the April 2027 rules are "issued, coming".
- **Maps:** full closing maps written for B11b, B12, B13, B13b, B14, B14b, C04, C04b, C06. Module B map: 1 risk types, 2 managing risk, 3 the rulebook, 4 capital sums, 5 market risk, 6 credit risk, 7 operational risk, 8 liquidity; statistics is a tool box at the corner.
- **Recorded parts stay valid:** B03 (all), B04 part 1 (N001 to N049), B04b part 3 (N083 to N091): no spoken word changed.
- **B01 and B02 are public:** their scripts are now ahead of the videos; a new take goes to the app first (owner, 28 Dec).
- Tools: `student_edits.py <s> <module>` lists the review's edits, `student_apply.py` puts them in (numbers guarded), `student_review.py <s> --round 2 --mods B,C` writes the second hearing.
- **Module D (28 Dec):** satisfaction 8.5, no sum wrong. The closing slogans ("hold … in one line", 23 of them), the recital of past exam months and the OfficerOS goodbyes are gone. D01 to D04 and DR say that a May / June 2027 paper follows the rules of 31 Dec 2026 (expected credit loss starts later). New things stood in the revision class DR (priority-sector amounts, RIDF, interest coverage, going concern, ERP, escrow, M1 to M3): they are now taught in D07, D01 and C04. RAPM is named in D07 before the quiz asks it. Map nodes in D06b, D07, D07b.
- **Module A, faults only:** A11b N071f asks its question again (lost on 18 Dec too), A15b N020 speaks the cover bands, A16 N032 the emigration rule and A16b N072 the thousand-dollar cash rule before the case asks them. The style edits of the review are in `research/review/bfm/STUDENT_BFM_A_*.md`: use them only when a class is recorded again.
- **Exam:** `student_exam.py bfm` writes the jobs, `student_exam.py bfm --read` sets the answers against the recalled key (`.cache/exam_key_bfm.json`, rebuilt by the first command). A recalled key is a lead, not proof.

- **Second hearing (28 Dec, 1:15 to 2:15 PM IST):** about 330 lines of B, C and D mended (`STUDENT2_BFM_*.md`). Real faults closed: B01 N121 left a question without its answer; B02 PCA now says "risk threshold"; B05 "pre-specified trigger"; B09 / B10 one Board committee, who approves which limit; homework in B13b, B14, B14b is asked, then answered; C05 / C07b G-secs sit in RBI's SGL account, not demat; C07 names the three DvP models before it tests them; C08b question five; C09b Imran, not Meera, is the forex dealer; FBIL is "Private Limited" everywhere; D02 why day 90 counts; D04 a new second sum.
- **Checked, left as it was:** C02 N076a, CP default "full repayment or six months, whichever is **earlier**": word for word RBI's Commercial Paper Directions of 3 Jan 2024 (NotificationUser Id 12592). A line now says so.
- **Recorded parts keep their old words:** B03 (all), B04 part 1, B04b part 3.
- **Module A:** A22 N043 (the seller never pays the insurance premium on TReDS), A09 N046a and N047 (three jobs of a bill of lading; its date and the on-board date) for the next version.
- **Exam:** a class pair is judged alone, so most HALF / NOT TAUGHT answers name a topic of another class (forwards in A05, UCP days in A09, LRS in A16). Look only for topics that no class teaches.

## RBWM, PPB, AFM, 28 Dec 2026: the same frame in every class
Counted over all classes: RBWM asked "let us check three things from memory" and said "And the last one" in 107 of 107 classes, and opened its quiz with five stock sentences; PPB opened its quiz with "Five from the paper" in 93 and "five short ones, as the paper asks them" in 25 of 147; AFM said "Now let us test you" in 56 and "the way the paper asks them" in 43 of 105.
All varied (`research/review/vary.py`, 535 lines, only the opening words; no question, figure or answer touched): about 40 quiz openers and 26 recall openers, none more than three or four times in a subject, never in neighbouring classes. IE & IFS, ABM, ABFM, BRBL have no such frame in most classes. These three may be recorded now as far as this fault goes; the student's review of each subject still follows.

- **"Truncated mind map" in STUDENT_PPB_A and STUDENT_RBWM_A answers is not a fault of the scripts:** the job file cut each map after 420 characters (`student_review.py`, mended 28 Dec 2026). Never apply those "restore the map" fixes.

- **PPB A, PPB B01 to B09c, RBWM A and B mended (28 Dec 2026, afternoon).** Student scores 7 to 9, no sum wrong. PPB A 211 lines, PPB B 23, RBWM A 42, RBWM B 57; "Now some practice" taken out of 135 classes; "has come up again and again in past exams" cut to a few places. The review's own rewrites were mostly flat summaries: Claude wrote the lines, keeping every figure.
  Facts put right: PPB A03b N032 the Forged Notes Vigilance Cell is ours, not RBI's; A13b N024a personal gift from abroad up to Rs 1 lakh (FCR Rules, rule 6A as amended 2019); A18 N013 a late NEFT credit also earns repo + 2 %; A12b N034 10 % / 24 % is right (Schedule III, 12 June 2026; the reviewer remembered 5 % / 10 %); RBWM B08b N046 Rs 5,000 a day for late papers; B06b Venkatesh is no longer refused twice; the homework of B05c, B06 and B06b now fits the next class.
- **PPB B10 to BR, C and D mended (28 Dec 2026, evening): PPB is finished.** 34 lines in B10 to B17b, 64 in B18 to BR, 42 in C, 17 in D. The closing summary of a class now names the terms the exam uses (switch, router, recycler, C-A-C-P, D-L-T-C), which before stood only on the card. Practice parts no longer travel to a new town in every class. B24 N066 asked for "how many participants" (five may join, three trade): question and answer now say which.
