# The three CAIIB electives: HRM, then Rural Banking, then IT & Digital Banking

**Decision (owner, 1 Jan 2027: "yes, go with these three and start HRM now. And update everything to docs").** One elective at a time, HRM finished fully before Rural Banking starts; the ABM work and JAIIB go on beside it. Central Banking and Risk Management wait; Risk first if students ask.
Why these three: together they were about nine in ten of the electives chosen in 2024-25 (HRM 48 %, Rural 24 %, IT 19 %; a coaching site naming IIBF's annual report, not checked there). HRM is the easiest to pass for most: no sums to speak of, ideas and cases. CAIIB needs one elective; the others can be taken later, each for a certificate.

**Method:** the eight steps of PLAYBOOK §4c, in that order. Past questions are complete before the plan is made; no script before the bank and the facts are closed; two different Geminis at 8+ before a lock.

| Step (HRM) | State, 1 Jan 2027 |
|---|---|
| 1 Official syllabus with ids | done: `syllabus_official.md`, 25 units, 175 sub-topics, modules A to E (`research/rural/`: 20 / 150; `research/itdb/`: 20 / 118, both ready too) |
| 2 Past questions | started: 9 web pages in Drive `HRM/_downloads/web_recalls/` (job `HRM_RECALLS r1`); 52 videos in `recalls/videos.tsv` (42 exam reviews and memory-based, June 2022 to December 2026; 10 classes only as a checklist of depth), captions by the phone into Drive `HRM/_downloads/captions/` |
| 3 Examiner's pattern | after step 2 |
| 4 Fact sheets, quotes checked | after step 2 |
| 5 Class plan | after steps 2 to 4 (`course_plan.csv`) |
| 6 Scripts | |
| 7 Two listeners, 8+ | |
| 8 Lock, voice page | |

## Known from the web pages already
- Exam of 27 Dec 2026, both shifts: VUCA and BANI, Goleman's leadership styles, Blake and Mouton (country club), check-off, works committee, explicit knowledge, Delphi method, Shannon and Weaver, moment of truth, types of competencies, even old Indian texts (Charaka Samhita). Many are one name = one idea: the classes need every named model, person and short form.
- Case questions: one site says 35 to 40 in December 2024, another 6 to 7 in December 2025. The captions must settle it.
- Coaching pages are leads only: names get garbled there ("Err Theory", "Indication Theory").

## To read in the law itself (law-heavy unit D15 to D19: section by section, as for BRBL)
- The four Labour Codes (Wages 2019; Industrial Relations, Social Security, and Occupational Safety 2020): what is in force on 31 Dec 2026, from which date, and the rules. The old Acts stay as traps.
- POSH Act 2013 as it stands, bank disciplinary rules and settlements, vigilance (CVC), RBI fraud directions.

## Tools
Ids may now run from A to F in the research, voice and quiz tools. When the first HRM classes are locked: add `hrm` to `PAID` in `app/stream/worker.js`, `SUB` in `tools/app/catalog.py`, `MORE` in `tools/voice/auto.py`, `ROW` / `PATH` / `NAME` in `tools/app/quiz_auto.py` and `quiz_job.py`, `EXAM` in `student_review.py`, `build_script.py`, `abm_listen_task.py`, `relock.py`, and the list pattern in `.github/workflows/caiib-listen.yml`. The shop needs nothing new: ABM + ABFM + BRBL + one elective = `subjects_4`.
