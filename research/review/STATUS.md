# Whole-subject review as a student

| Subject | Student (words of all classes in order) | Repeated lines mended | Exam from the classes only | Changed classes heard again |
|---|---|---|---|---|
| BFM | A 1–6, B 1–10, C 1–8 answered (`research/review/bfm/`); A 7–15, B 11–12, D wait | B (all but B03) and C mended 28 Dec 2026; A good as it is (every class 8 or more); D waits | | B with Gemini 1, C with Gemini 2: `STUDENT2_BFM_…` |
| RBWM, PPB, AFM, IE & IFS, ABM, ABFM, BRBL | waits | | | |

Module A videos are public: a changed class A goes into the app, and to YouTube later (owner, 28 Dec).

## BFM, 28 Dec 2026
- **What the student found, B and C:** facts and sums right; the voice sounded scripted: the same closer in nearly every class ("hold it in one line", "keep this chant"), the same eleven pause sentences, "Tally your score", "Say each before I say it", "on OfficerOS" at every goodbye, and the house with doors, shelves, weather and walls. All gone from B and C. 336 lines rewritten in all.
- **Our own mistake, found by Gemini 1:** the craft pass of 18 Dec (commit b17307ad) swapped "hit pause …" by machine and left nine garbled lines in Module C and wiped three questions (A12 N064d, B09b N105c, B10 N108i). All restored from the text before it. A12 is public: there the question is missing in the voice, but it stands on the card.
- **May/June 2027 paper:** B06, B07, B07b, B10 now say which rules that paper follows (31 Dec 2026) and that the April 2027 rules are "issued, coming".
- **Maps:** full closing maps written for B11b, B12, B13, B13b, B14, B14b, C04, C04b, C06. Module B map: 1 risk types, 2 managing risk, 3 the rulebook, 4 capital sums, 5 market risk, 6 credit risk, 7 operational risk, 8 liquidity; statistics is a tool box at the corner.
- **Recorded parts stay valid:** B03 (all), B04 part 1 (N001 to N049), B04b part 3 (N083 to N091): no spoken word changed.
- **B01 and B02 are public:** their scripts are now ahead of the videos; a new take goes to the app first (owner, 28 Dec).
- Tools: `student_edits.py <s> <module>` lists the review's edits, `student_apply.py` puts them in (numbers guarded), `student_review.py <s> --round 2 --mods B,C` writes the second hearing.
