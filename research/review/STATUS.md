# Whole-subject review as a student

| Subject | Student (words of all classes in order) | Repeated lines mended | Exam from the classes only | Changed classes heard again |
|---|---|---|---|---|
| BFM | A (15 waits), B, C, D answered (`research/review/bfm/`) | B, C and D mended 28 Dec 2026; A good as it is (every class 8 or more; only faults mended) | jobs `EXAM_BFM_…` (43 parts, 2,379 questions) written | B and D with Gemini 1, C with Gemini 2: `STUDENT2_BFM_…` |
| RBWM, PPB, AFM | waits | openers varied 28 Dec 2026 (see below) | | |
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

## RBWM, PPB, AFM, 28 Dec 2026: the same frame in every class
Counted over all classes: RBWM asked "let us check three things from memory" and said "And the last one" in 107 of 107 classes, and opened its quiz with five stock sentences; PPB opened its quiz with "Five from the paper" in 93 and "five short ones, as the paper asks them" in 25 of 147; AFM said "Now let us test you" in 56 and "the way the paper asks them" in 43 of 105.
All varied (`research/review/vary.py`, 535 lines, only the opening words; no question, figure or answer touched): about 40 quiz openers and 26 recall openers, none more than three or four times in a subject, never in neighbouring classes. IE & IFS, ABM, ABFM, BRBL have no such frame in most classes. These three may be recorded now as far as this fault goes; the student's review of each subject still follows.
