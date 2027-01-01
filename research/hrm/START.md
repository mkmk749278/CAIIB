# The three CAIIB electives: HRM, then Rural Banking, then IT & Digital Banking

**Decision (owner, 1 Jan 2027: "yes, go with these three and start HRM now. And update everything to docs").** One elective at a time, HRM finished fully before Rural Banking starts; the ABM work and JAIIB go on beside it. Central Banking and Risk Management wait; Risk first if students ask.
Why these three: together they were about nine in ten of the electives chosen in 2024-25 (HRM 48 %, Rural 24 %, IT 19 %; a coaching site naming IIBF's annual report, not checked there). HRM is the easiest to pass for most: no sums to speak of, ideas and cases. CAIIB needs one elective; the others can be taken later, each for a certificate.

**Method:** the eight steps of PLAYBOOK §4c, in that order. Past questions are complete before the plan is made; no script before the bank and the facts are closed; two different Geminis at 8+ before a lock.

| Step (HRM) | State, 1 Jan 2027 |
|---|---|
| 1 Official syllabus with ids | done: `syllabus_official.md`, 25 units, 175 sub-topics, modules A to E (`research/rural/`: 20 / 150; `research/itdb/`: 20 / 118, both ready too) |
| 2 Past questions | started: 9 web pages in Drive `HRM/_downloads/web_recalls/` (job `HRM_RECALLS r1`); 52 videos in `recalls/videos.tsv` (42 exam reviews and memory-based, June 2022 to December 2026; 10 classes only as a checklist of depth), captions by the phone into Drive `HRM/_downloads/captions/` (running since 5:08 PM IST; the Rural and IT lists follow into `RURAL/` and `ITDB/`) |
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

## The law, already collected (Drive `HRM/_downloads/law/`, text files, 1 Jan 2027)
Read section by section for D15 to D19, as for BRBL.
- **All four Labour Codes are in force since 21 Nov 2025**; the Central Rules came on 8 May 2026 (so both are inside the 31 Dec 2026 cut-off; the syllabus names only the Industrial Relations Code 2020). Texts: Industrial Relations Code 2020, its Rules 2026 (G.S.R. 342(E), from the Labour Ministry), Social Security Code 2020, Occupational Safety Code 2020, Wages Rules 2026.
- Wages Code 2019: only the **Bill as introduced** opened from here. Get the Act before quoting. The Wages Rules were renamed "Wages (Central) Rules, 2026" by a corrigendum of 15 Jul 2026 (lead from a law firm, not seen).
- **Industrial Relations Code (Amendment) Act 2026** (No. 1 of 2026, assent 16 Feb 2026, deemed in force 21 Nov 2025): the Trade Unions Act 1926, Standing Orders Act 1946 and Industrial Disputes Act 1947 stand repealed by s. 104 itself; old tribunals work on until the new ones do.
- Seen in the Code, all traps against old notes: strike notice under s. 62 is now for **every** industrial establishment (no strike within 60 days of notice, nor within 14 days of giving it); one union with 51 % = sole negotiating union, otherwise a negotiating council with seats for each 20 %; recognition for 3 years, by agreement up to 5. The single-union share (30 % in the Rules, from a law firm's note) is still to be read.
- POSH Act 2013: a CAG circular with the handbook is there, the Act itself is still to fetch. Complaint within 3 months, 3 more for cause; the change to one year is a proposal only. New: SHe-Box, and the Companies (Accounts) Second Amendment Rules 2025 (figures in the Board's report).
- Still to fetch: bank disciplinary rules and the settlements, CVC vigilance manual, RBI fraud directions 2026, ILO or Ministry pages for history.

## Use what ABM already has
ABM Module B is HR too: 20 locked classes (B01 to B16, with B06b, B07b, B08b, B10b) on HRM and HRD, learning, attitudes, talent and succession, personality, teams, diversity and POSH, motivation, job design, roles, pay, appraisal, conflict, HR systems, knowledge. Its checked facts (`research/abm/inbox/gemini_ABM_FACTS_AB_*`, `research/abm/facts/AB_status.md`) and its past questions are the first source for HRM A to C and D17. But HRM students may not have bought ABM, so each HRM class must stand alone: new words, new stories, never a copied script.

## Tools
Ids may now run from A to F in the research, voice and quiz tools. When the first HRM classes are locked: add `hrm` to `PAID` in `app/stream/worker.js`, `SUB` in `tools/app/catalog.py`, `MORE` in `tools/voice/auto.py`, `ROW` / `PATH` / `NAME` in `tools/app/quiz_auto.py` and `quiz_job.py`, `EXAM` in `student_review.py`, `build_script.py`, `abm_listen_task.py`, `relock.py`, and the list pattern in `.github/workflows/caiib-listen.yml`. The shop needs nothing new: ABM + ABFM + BRBL + one elective = `subjects_4`.
