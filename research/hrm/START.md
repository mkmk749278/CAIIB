# The three CAIIB electives: HRM, then Rural Banking, then IT & Digital Banking

**Decision (owner, 1 Jan 2027: "yes, go with these three and start HRM now. And update everything to docs").** One elective at a time, HRM finished fully before Rural Banking starts; the ABM work and JAIIB go on beside it. Central Banking and Risk Management wait; Risk first if students ask.
Why these three: together they were about nine in ten of the electives chosen in 2024-25 (HRM 48 %, Rural 24 %, IT 19 %; a coaching site naming IIBF's annual report, not checked there). HRM is the easiest to pass for most: no sums to speak of, ideas and cases. CAIIB needs one elective; the others can be taken later, each for a certificate.

**Method:** the eight steps of PLAYBOOK §4c, in that order. Past questions are complete before the plan is made; no script before the bank and the facts are closed; two different Geminis at 8+ before a lock.

| Step (HRM) | State, 1 Jan 2027 |
|---|---|
| 1 Official syllabus with ids | done: `syllabus_official.md`, 25 units, 175 sub-topics, modules A to E (`research/rural/`: 20 / 150; `research/itdb/`: 20 / 118, both ready too) |
| 2 Past questions | all sent, 1 Jan 2027: `HRM_RECALLS r1` = 9 web pages; `HRM_RECALLS_2` to `_7` = all 42 exam-review videos (texts in Drive `HRM/_downloads/recall_captions_txt_1` to `_6`, made by `tools/research/caption_batches.py`). Then `check_recalls.py`, `bank.py hrm`. **In and checked, 1 Jan, 8 PM:** `_3` (217 rows), `_5` (216 rows, half from December 2026): no fault; files `recalls/recalls_captions_3.csv`, `_5.csv`. Job number n = caption folder `_n-1` |
| 3 Examiner's pattern | after step 2 |
| 4 Fact sheets, quotes checked | asked 1 Jan 2027, 5:55 PM IST: `HRM_FACTS_A`, `_B`, `_C`, `_D1` (D15, D16), `_D2` (D17 to D19), `_E`. Check: `check_law.py <law folder> <answer>` for D, page by page for the rest |
| 4a Facts that are in | **A, 1 Jan 2027, 8 PM:** 193 facts, 145 quotes found again word for word; the other 48 stand nearly all on pages that refuse our machine (ASQ, an RBI speech, PIB): read those again before the script uses one |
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
- Code on Wages 2019 (No. 29 of 2019): the Act itself, from the Labour Ministry (`wages_act`), since 1 Jan 2027. The Wages Rules were renamed "Wages (Central) Rules, 2026" by a corrigendum of 15 Jul 2026 (lead from a law firm, not seen).
- **Industrial Relations Code (Amendment) Act 2026** (No. 1 of 2026, assent 16 Feb 2026, deemed in force 21 Nov 2025): the Trade Unions Act 1926, Standing Orders Act 1946 and Industrial Disputes Act 1947 stand repealed by s. 104 itself; old tribunals work on until the new ones do.
- Seen in the Code, all traps against old notes: strike notice under s. 62 is now for **every** industrial establishment (no strike within 60 days of notice, nor within 14 days of giving it); one union with 51 % = sole negotiating union, otherwise a negotiating council with seats for each 20 %; recognition for 3 years, by agreement up to 5. **If there is only one registered union, 30 % of the workers is enough** (IR (Central) Rules 2026, the rule on s. 14(2); read 1 Jan 2027): the trap is 51 %.
- POSH Act 2013 as on 1 Aug 2026 from India Code (`posh_act`). Complaint within 3 months, 3 more for cause; the change to one year is a proposal only. New: SHe-Box, and the Companies (Accounts) Second Amendment Rules 2025 (figures in the Board's report).
- Discipline: settlement of 10 Apr 2002 for workmen (`settle_2002`: gross and minor misconduct, clauses 5 to 8) and the CVC Vigilance Manual, updated 2021 (`cvc_manual_2021`; CVC has since changed para 8.1, the vigilance angle in public sector banks: read it on cvc.gov.in).
- Still to fetch: POSH Rules 2013, one bank's Officer Employees' (Discipline and Appeal) Regulations 1976, RBI's fraud directions 2026 (our copy for BFM / BRBL may do), history of unions from ILO or Ministry pages.

## Use what ABM already has
ABM Module B is HR too: 20 locked classes (B01 to B16, with B06b, B07b, B08b, B10b) on HRM and HRD, learning, attitudes, talent and succession, personality, teams, diversity and POSH, motivation, job design, roles, pay, appraisal, conflict, HR systems, knowledge. Its checked facts (`research/abm/inbox/gemini_ABM_FACTS_AB_*`, `research/abm/facts/AB_status.md`) and its past questions are the first source for HRM A to C and D17. But HRM students may not have bought ABM, so each HRM class must stand alone: new words, new stories, never a copied script.

## Tools
Ids may now run from A to F in the research, voice and quiz tools. When the first HRM classes are locked: add `hrm` to `PAID` in `app/stream/worker.js`, `SUB` in `tools/app/catalog.py`, `MORE` in `tools/voice/auto.py`, `ROW` / `PATH` / `NAME` in `tools/app/quiz_auto.py` and `quiz_job.py`, `EXAM` in `student_review.py`, `build_script.py`, `abm_listen_task.py`, `relock.py`, and the list pattern in `.github/workflows/caiib-listen.yml`. The shop needs nothing new: ABM + ABFM + BRBL + one elective = `subjects_4`.

**1 Jan 2027, 9:15 PM IST:** recalls 6 (211 rows, 7 repeats) and 7 (132 rows, no faults) are in `recalls/`; still with Gemini: recalls 2 and 4 (r1, the 9 web pages, came 1 Jan, 11:47 PM: 499 rows, nothing invented, no line of the pages missed; `recalls/recalls_web.csv`). Facts B, C, D1, D2, E are in `inbox/`, NOT accepted yet: quotes found on their pages so far B 30 of 78, C 64 of 223, D2 17 of 134; most of the rest stand on eGyanKosh PDFs that our machine cannot open. D1 and E came as plain tables without a CSV block: read them with another reader. Next: look up the open quotes by another road (the phone, or a second Gemini), then bank, pattern, plan.

**2 Jan 2027, 1:45 AM IST:** recalls 2 is in (244 rows, no faults). Recalls 4 got no answer in four tries (430 KB was too much for one run); asked again in two halves, `HRM_RECALLS_4A` (2 videos) and `_4B` (5 videos). **Check those against `recall_captions_txt_3A` and `_3B`.**

**2 Jan 2027, 2:45 AM IST, the fact sheets read again** (`tools/research/web_quotes.py <sheet>`: law texts first, then the pages themselves): 829 facts, **428 quotes confirmed word for word** (A 135 of 193, B 19 of 78, C 64 of 223, D1 83 of 94, D2 60 of 134, E 67 of 107; every quote named as law stands in our copies). The 401 open ones (`open_quotes.json`, mostly eGyanKosh, RBI and ministry PDFs that refuse our machine) went to a second reader as `HRM_QUOTES_1` to `_5`, key = sheet + number. Take an open fact into a script only after that answer says FOUND or CLOSE, or after another good source is named. Weak sources to replace: scribd, factohr, hyring, hrminfostore, allinonebanking (D1).

**2 Jan 2027, 7:15 AM IST:** recalls 4A is in (43 rows from 2 videos, June 2025 and June 2026, no faults; `recalls/recalls_captions_4a.csv`). Only 4B (5 videos) is still out; then the bank.

**2 Jan 2027, 8:00 AM IST, more law texts** (Drive `HRM/_downloads/law/`):
- `posh_rules_2013.txt`: POSH Rules 2013, G.S.R. 769(E), 9 Dec 2013, Gazette copy from the Delhi High Court site (scan: the first half is Hindi and unreadable, the English half is good). Seen: who may complain when she cannot (rule 6), six copies of the complaint (rule 7), Rs 200 a day for the outside member (rule 3).
- `da_canara_2026.txt`: Canara Bank Officer Employees' (Discipline and Appeal) Regulations 1976, the bank's own copy with changes to January 2026. Regulation 4: minor penalties (a) to (e), major (f) to (j); removal does not bar future employment, dismissal ordinarily does; 15 days to answer a minor charge (reg. 8). Banks' texts differ a little: teach what is common, name the bank for the rest.
- Weak sources of D1 replaced: vacancy reporting does not apply to a non-government establishment with fewer than 20 employees = **s. 140(1)(f)** of the Social Security Code 2020. Apprentices: rule 7B as changed in 2019 (G.S.R. 686(E), 25 Sep 2019): 4 or more workers may engage, **30 or more must**, 2.5 to 15 % of strength. The older 6 / 40 and 2.5 to 10 % still stand in many copies (trap). The 2019 words were read on a law site, and the rules changed again on 3 Sep 2025 (stipend and more): read the gazette before a figure goes into a script.
- Still weak: founding dates of AIBOC and BEFI, the 9th Joint Note, leave encashment of 255 days, five-day banking. Still to fetch: RBI's fraud directions 2026, the CVC change to para 8.1 (cvc.gov.in does not answer our machine).

**2 Jan 2027, 8:30 AM IST: the bank is closed.** 4B came (141 rows, 5 videos, no faults). `bank.py hrm`: 1,703 recalls, **993 different questions** (A 240, B 187, C 144, D 199, E 223), 239 of them from more than one source; most asked: explicit knowledge, Green HRM (13 sources each), 360-degree appraisal, VUCA, CSR (12 each). 829 facts in `facts_all.csv`; 18 sub-topics, 17 of them in Module E or D15.1, still without a fact.
The five quote answers (`inbox/gemini_HRM_QUOTES_1..5`): 401 facts looked up on their pages by a second Gemini; 8 facts were wrong or old and are mended in `fact_fixes.csv` (grievance stages, Dwivedi's line, BRSR since SEBI's circular of 28 Mar 2025, s. 11A of the old Act now IR Code s. 50). "NOT FOUND" mostly means the right source was not linked, not that the fact is wrong.
Sent: nine proof jobs `HRM_PROOF_A2` to `E3` (every question answered from our facts; gaps come back as new facts). Then `check_proof.py hrm`, close the gaps, the examiner's pattern, the class plan. To read ourselves before a script: the SEBI circular of 28 Mar 2025 and the apprenticeship gazette of 3 Sep 2025.

**2 Jan 2027, 11:45 AM IST: the nine proof answers are in (993 of 993 questions).** Our facts answer fully 264, partly 315, not at all 388; 26 are garbled. 271 new facts came with them (`inbox/gemini_HRM_PROOF_*`, not accepted yet). `check_proof.py` now ignores the invisible marks that Google Docs puts before a table.
Sent: 44 jobs `HRM_FACTS_GAP_<unit>` (17 for the sub-topics with three facts or fewer, 27 for the others where questions stayed open). They are public work, so they also stand on the chat pages of all five Geminis. Then: merge the facts (quotes checked), ask the open questions again with `proof_jobs.py --again`, close the rest by hand, the examiner's pattern, the class plan.

**2 Jan 2027, 4:50 PM IST: all 44 gap answers are in; `facts_all.csv` has 2,645 facts** (920 of the 1,571 new ones confirmed word for word by machine). Three answers covered other sub-topics than asked (`GAP_D`, `_E21`, `_E22`): asked again as `HRM_FACTS_GAP_D_4`, `_E21_3`, `_E22_3` (D15.1, E21.4, E21.5, E22.3, E22.6 still have no fact). The 674 open quotes went to a second reader as `HRM_QUOTES_6` to `_13`, key = fid. Open questions of A, B, C asked again with the new facts: `HRM_GAPS_A2`, `_B2`, `_C2`; **D2 and E2 only after the three answers above** (`proof_jobs.py hrm "Human Resource Management" 160 --again`, send D and E). To check before use: "7 active unions in UFBU as of August 2026" (D16.2). Then: pattern, class plan.

**2 Jan 2027, 7:05 PM IST: modules A, B, C are all but closed.** The second proof test answers 535 of their 571 questions fully (18 partly, 18 garbled, none "no"). Of 678 open quotes a second reader found 666 on their pages. `tools/research/facts_add.py hrm <answers>` joined 143 new facts: `facts_all.csv` has 2,788, every sub-topic has facts. Sent: `HRM_GAPS_D3`, `_E3`, `_E4` (281 open questions of D and E). Then: the examiner's pattern, the class plan.

**2 Jan 2027, 9:50 PM IST:** HRM_GAPS D3 and E4 are in (17 facts added, all marked "not opened": read the section in the law or the source before any script uses them; D15.1f16, D16.2f57, E24.4f5 and E25.3f14 first). Past questions of D: 1 NO, 10 PARTLY left in the first count, each now with its fact. Still with Gemini: HRM_GAPS_E3.
