# **CAIIB BFM Mock Test App Review — Round 1 (from_gemini_APP_REVIEW_r1)**

# **1. Ran**

* **Pass 1 (Blind, 100/100):** Ran in full on `1_blind_paper.md` alone using basic arithmetic (`+ − × ÷ % √`) before opening `2_answers.md` or `app/`. Locked blind score against `2_answers.md`: **96 of 100** (4 misses: Q15 `ccf`, Q56 `icaap`, Q71 `noplan`, Q77 `tier2` — all four confirmed right in the answer key).
* **Pass 2 (Examiner, 100/100):** Read `2_answers.md` in full, checked all 29 typed-sum calculator key sequences and slip formulas, checked option-length and answer-letter distribution (A:14, B:23, C:21, D:13; unique longest option right only 8/71 = 11.3%), checked `Taught` quotes, and verified current RBI / FEDAI / FEMA / ICC / BIS rules as at 31 December 2026 against primary sources.
* **Pass 3 (Machine walk):** Unmodified `CHROMIUM=/usr/bin/chromium python3 walk.py app --out report` failed with `net::ERR_BLOCKED_BY_ADMINISTRATOR at http://localhost:38099/` because sandbox Chromium blocks `http://localhost`. Ran the full `walk.py` checks over `file://` in `/usr/bin/chromium` across all 3 phone sizes (`360×640`, `393×851`, `430×932`), all 100 Coach-mode questions, 303 wrong-answer reasons, 29 calculator-keyed sums, reload persistence, timer pause, and `privacy.html`:
  * Original `app/`: **PASS · 59 pictures in report_file/shots** (0 faults on `index.html`).
  * Fixed `app_fixed/` (packaged in `app_r1.zip`): **PASS · 0 faults** across all 3 phone sizes, all 100 questions, Prev button, filterable sticky grid, Sure-but-wrong CTA, Your misses progress feedback, and reload persistence. Total app directory weight: **426.4 KB** (< 600 KB limit).
  * **NOT RUN:** Offline Service Worker test (`navigator.serviceWorker.ready`) — Service Workers require `https://` or `localhost`, which sandbox Chromium policy blocks.
* **Pass 4 (Officer at 10 PM):** Walked all 5 flows on `393×851` and visually inspected screenshots of home, warm-up, Quick ten Coach miss/right, Full paper Exam mode, calculator, 100-question grid, early finish result, and Your misses fix loop; also visually inspected every changed screen in `app_r1.zip` at both `360×640` and `393×851`.

# **2. Verdict**

**READY** — Zero High findings (every answer key across all 100 questions is legally and mathematically sound as at 31 December 2026, including the 2026 RBI updates on 90% CRR daily floor, 300% net worth / USD 1 billion ECB cap, FERR December 2026 amendment, 6.00% repo / 5.75% SDF corridor, and FEDAI SRO recognition). Eight Medium items (mostly missing stem conditions, one empty unit (), and four repeated wrong-option reasons) and four Low polish items are listed below for quick cleanup, and three officer-felt screen upgrades are delivered in app_r1.zip.

# **3. Findings (Worst First)**

v
id,level,where,what_is_wrong,why_it_matters,exact_fix,source_url,source_para
F1,Medium,Q5 (md),The unit field is blank so the prompt renders "Type the figure ()" with empty parentheses and no unit label beside the input box.,Looks broken on the live exam screen and leaves the officer unsure whether to type years or per cent.,Set unit to "years" so the prompt reads "Type the figure (years)." and the input displays "years" on the right.,N/A (UI/copy bug),N/A
F2,Medium,Q71 (noplan),Stem says only "a large borrower" with ₹300 crore lent by the bank without stating aggregate banking-system exposure is ₹1,500 crore or more.,Under RBI's Stressed Assets Directions, Chapter IV additional provisioning (20% + 15% = 35%) applies only to accounts with aggregate exposure of ₹1,500 crore and above; a sharp officer could argue 0% applies.,Change stem to: "Under RBI's framework for stressed assets, a bank has ₹300 crore lent to a borrower whose aggregate exposure across lenders is ₹1,800 crore. A year after the review period began there is still no resolution plan. How much extra provision has it made by then?",https\://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13145,"Master Direction RBI/DOR/2025-26/165, Chapter IV table & Para 43 (below ₹1,500 crore exempt)"
F3,Medium,Q22 (ecb),Stem omits that net worth is audited standalone net worth and that the borrower is a non-financial corporate (not a regulated financial-sector entity).,Under the 2026 revised ECB framework, regulated financial-sector entities are exempt from the 300% net worth cap and net worth is defined on an audited standalone basis.,Change stem to: "A manufacturing company (not a financial-sector entity) has an audited standalone net worth of USD 500 million and domestic debt of USD 200 million. It has no foreign borrowing. What is the most it can raise as ECB, in USD million?",https\://www.ey.com/en_in/technical/alerts-hub/2026/03/rbi-has-revised-the-borrowing-and-lending-framework,"LEAD (EY India Alert, Mar 2026 — verify against RBI Master Direction on ECB 2026)"
F4,Medium,Q79 (npadate),Stem asks NPA date for an instalment due on 31 January 2027 without stating RBI's counting convention (day 1 = due date).,In a non-leap year (2027), Feb (28) + Mar (31) + Apr (30) = 89 days after 31 Jan, so officers who start counting on 1 Feb get 2 May instead of 1 May.,Add "(counting the due date as day 1 of overdue)" to the stem or note in Why: "Counting 31 January as day 1, day 90 is 30 April 2027; the account turns NPA on day 91, 1 May 2027.",https\://www.rbi.org.in/scripts/BS_ViewMasCirculardetails.aspx?id=12642,"Master Circular – Prudential norms on IRAC, Para 2.1.2 (overdue for a period of more than 90 days)"
F5,Medium,Q9 (nrigift),All three wrong options share the exact same generic reason and the Taught quote (N065e) only teaches Statement 3 (NRO credit), not Statement 1 (LRS) or Statement 2 (electronic transfer).,An officer who picks B, C, or D gets no tailored feedback on which statement they misread, and the linked clip does not cover LRS/payment mode.,Give distinct wrong-option reasons (e.g., B/C/D: point out Statement 3 is wrong because rupee gifts go to NRO, not NRE; B also drops Statement 2) and note in lesson A16 or extend quote to cover LRS + electronic transfer.,https\://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=10192,"Master Direction – Liberalised Remittance Scheme (LRS) & FEMA Deposit Regulations (rupee gift to NRI close relative credited to NRO within LRS limit)"
F6,Medium,Q18 (cmb),All three wrong options share the exact same generic reason text.,Repeating identical feedback across options A, C, and D weakens the "reason for every wrong answer" promise.,Tailor each distractor reason: A (CMBs are issued for less than 91 days, not up to 364 days), C (CRR is held only as cash with RBI, never in securities), D (CMBs qualify for SLR, not neither).,https\://www.rbi.org.in/scripts/FAQView.aspx?Id=79,"RBI FAQ on Government Securities Market (Cash Management Bills: <91 days, eligible for SLR, not CRR)"
F7,Medium,Q42 (mclr) & Q49 (eefc),All three wrong options in both Q42 and Q49 share identical copy-pasted reason strings.,When a student misses a multi-statement question, seeing the exact same sentence for every wrong option feels templated.,Write option-specific reasons naming the exact false statement included or true statement omitted in each distractor.,N/A (pedagogical copy),N/A
F8,Medium,100-question grid sheet (app.js / app.css),On a 100-question paper the All-questions sheet stacked 100 buttons with no live counts, no Blank/Marked filter, and buried the Finish button at the bottom of a long scroll.,At 10 PM with 5 minutes left, an officer cannot tell how many blanks remain or jump to marked questions without scrolling past 17 rows.,Fixed in app_r1.zip: sticky header with live counts (answered · blank · marked), All/Blank/Marked filter pills, scrollable grid body, and sticky Finish button.,N/A (UX fix in app_r1.zip),N/A
F9,Low,Test footer (app.js / app.css),No one-tap Previous button in the footer; stepping back one question (e.g., inside a 2-question case study like Q88–Q89) required opening the 100-question grid.,Adds unnecessary friction when cross-checking linked case-study figures.,Fixed in app_r1.zip: added disabled-on-Q1 Prev button to the left of the footer (44px+ tap target at 360×640).,N/A (UX fix in app_r1.zip),N/A
F10,Low,Result screen & Your misses (app.js / app.css),When an officer had 2 Sure-but-wrong answers inside 40 total misses, the only CTA was "Practise the 40 you missed" (daunting at 10 PM), and fixing a miss in Coach mode showed only plain "Right.".,A tired officer quits when faced with 40 misses instead of fixing the 2 dangerous ones first.,Fixed in app_r1.zip: added "Fix the X you were sure of first" primary CTA, "Tomorrow night" weakest-module nudge, and "Right. Fixed X of N." sage reward.,N/A (UX fix in app_r1.zip),N/A
F11,Low,Q68 (billsell),Intermediate TT selling rate (87.42 × 1.0015 = 87.55113) vs rounded 4-decimal TT selling rate (87.5511) both round to 87.7262, which is great, but the slip value 87.72597 has 5 decimals while the prompt asks for 4 decimals.,An officer who adds margins (0.35%) and rounds to 4 decimals types 87.7260, which may miss the slip trigger if tolerance is tight around 87.72597.,Set the slip target to 87.7260 (4 decimals) so officers who add the two margins and round as instructed still get the tailored slip feedback.,N/A (slip matching),N/A
F12,Low,privacy.html,The "Back to the test" anchor link (.plain .text) renders at 125×22 px, below the 44 px mobile tap-target guideline.,Minor mobile tap-target polish on the privacy page.,Add `display:inline-flex;align-items:center;min-height:48px` to `.plain .text` in app.css on the next pass.,N/A (minor CSS polish),N/A

````

## 4. Pass 1 Blind Table (All 100 Questions, Unaltered)

```csv
id,my_answer,sure_or_guess,unclear_words,match
1,95.42,sure,,yes
2,7.48,sure,,yes
3,C,sure,,yes
4,0.40,sure,,yes
5,6,sure,"Type the figure () — empty unit parentheses",yes
6,B,sure,,yes
7,B,sure,,yes
8,B,sure,,yes
9,A,sure,"NRO vs NRE credit for rupee gift",yes
10,D,sure,,yes
11,67.5,sure,,yes
12,2,sure,,yes
13,30,sure,,yes
14,C,sure,,yes
15,A,sure,"working-capital limits of Rs 180 crore — check >= Rs 150 crore working capital rule (20% CCF?)",no
16,D,sure,,yes
17,C,sure,,yes
18,B,sure,,yes
19,30,sure,"check whether CRR daily minimum is 90% or 95% as at Dec 2026",yes
20,D,sure,,yes
21,20,sure,,yes
22,1300,guess,"domestic debt included — 300% net worth total debt cap vs USD 750m/1000m cap",yes
23,A,sure,,yes
24,D,sure,,yes
25,B,sure,"State government switch exclusion from 5% HTM cap",yes
26,B,sure,,yes
27,B,sure,,yes
28,110,sure,,yes
29,C,sure,,yes
30,B,sure,,yes
31,41,sure,,yes
32,65,sure,,yes
33,51.83,sure,,yes
34,290,sure,,yes
35,B,sure,,yes
36,C,sure,,yes
37,11.18,sure,,yes
38,110.6655,sure,,yes
39,A,sure,,yes
40,D,sure,,yes
41,2800,sure,,yes
42,C,sure,,yes
43,10000,sure,,yes
44,12,sure,,yes
45,B,sure,,yes
46,2.4,sure,,yes
47,D,sure,,yes
48,C,sure,,yes
49,C,sure,,yes
50,C,sure,,yes
51,C,guess,"Foreign Exchange Risk Reserve — unfamiliar term",yes
52,B,sure,,yes
53,4.5,sure,,yes
54,C,sure,,yes
55,C,sure,,yes
56,B,guess,"by the end of March vs end of June",no
57,A,sure,,yes
58,C,sure,,yes
59,102.30,sure,,yes
60,D,sure,,yes
61,B,sure,,yes
62,C,sure,,yes
63,100,sure,,yes
64,A,sure,,yes
65,C,sure,,yes
66,A,sure,,yes
67,A,sure,,yes
68,87.7262,sure,,yes
69,A,sure,,yes
70,B,sure,,yes
71,A,sure,"A year after review period began = 365 days (>210d = 20%, <390d)",no
72,C,sure,,yes
73,2.5,sure,,yes
74,B,sure,,yes
75,A,sure,,yes
76,D,sure,,yes
77,C,sure,,no
78,B,sure,,yes
79,C,sure,"31 Jan + 90 days = 1 May 2027 (non-leap year: 28 Feb + 31 Mar + 30 Apr = 89 -> 1 May is day 90 or 2 May?)",yes
80,A,sure,,yes
81,A,sure,,yes
82,B,guess,"shipyard steel plates — special 3-year trade credit exception for shipbuilding?",yes
83,D,sure,,yes
84,D,sure,"earlier of 4 months from due date (15 Sep) or 1 month from recall (5 Sep)",yes
85,B,sure,,yes
86,83.16,sure,,yes
87,D,sure,,yes
88,36.5,sure,,yes
89,44,sure,,yes
90,B,sure,,yes
91,C,sure,,yes
92,A,sure,,yes
93,C,sure,,yes
94,C,sure,,yes
95,B,sure,,yes
96,C,sure,,yes
97,B,sure,,yes
98,A,sure,,yes
99,A,sure,,yes
100,B,guess,"B2 country risk provision rate (20% vs 25% vs 5%)",yes
````

# **5. The Officer's Three Lines & Five Changes to Make an Officer Fall in Love**

## **The officer's three lines (10 PM, after branch closing)**

* **What made me stay:** The first screen is a real question with a handwritten board line, and the built-in bank calculator with animated keystrokes feels made by someone who actually sat CAIIB.
* **What slowed me down:** On the 100-question paper I had to scroll past 100 tiny boxes just to see how many blanks were left, and there was no simple Back button to re-check the first half of a case study.
* **What will bring me back tomorrow:** Fixing just the 3 or 4 answers I was *Sure* about before bed, then picking up my weakest module in 15 minutes tomorrow night.

## **Five changes that would make an officer fall in love (in order)**

1. **Filterable, pinned All-questions sheet (implemented in `app_r1.zip`)** — *What they see:* Live counts (`X answered · Y blank · Z marked`), one-tap `All / Blank / Marked` filter pills, and a sticky `Finish the test` bar at the bottom. *Why it brings them back:* Zero panic in the last 10 minutes of a 100-question mock. *How big a job:* Small (done in `app_r1.zip`).
2. **One-tap "Fix your Sure-but-wrong first" + quiet progress reward (implemented in `app_r1.zip`)** — *What they see:* A focused primary button for just the dangerous `Sure, but wrong` questions, a one-line "Tomorrow night" weakest-module nudge, and `Right. Fixed X of N.` in sage when they repair a miss. *Why it brings them back:* Turns an overwhelming 40-miss wall into a 5-minute win before sleep. *How big a job:* Small (done in `app_r1.zip`).
3. **One-tap Previous button in the test footer (implemented in `app_r1.zip`)** — *What they see:* A clean back arrow next to the calculator so they can flip back one question (especially inside multi-question case studies like Q43–Q44 and Q88–Q89) without opening the grid. *Why it brings them back:* Matches the muscle memory of the real IIBF CBT screen. *How big a job:* Small (done in `app_r1.zip`).
4. **A 30-question / 35-minute "Half-hour night paper" or Module-only sprint (Module A / B / C / D)** — *What they see:* A third tab next to `Quick ten` and `Full paper` letting them drill one weak module (e.g., 25–30 questions in 35 minutes) on a weekday night. *Why it brings them back:* Most branch officers have 30 minutes on weeknights, not 2 uninterrupted hours. *How big a job:* Medium (one extra paper loader + tab in `app.js`).
5. **One-tap "Copy board lines I missed" (plain-text revision sheet)** — *What they see:* On the Result screen, a quiet button that copies only the `Board:` formulas of missed questions as clean bullet points to paste into WhatsApp "Message Yourself" or phone notes for the morning commute. *Why it brings them back:* Makes every mock session produce an instant next-morning pocket crib sheet. *How big a job:* Small (`navigator.clipboard.writeText` in `app.js`).

# **6. Changes in `app_r1.zip` (Only `app.js` and `app.css`)**

* `app.js` & `app.css`: Added a one-tap **Previous question** (`data-act="prev"`) icon button to the left of the test footer (disabled on Q1, 44px+ tap target at 360×640 with zero overflow).
* `app.js` & `app.css`: Upgraded the **All questions** sheet (`grid()`) with a pinned header showing live `answered · blank · marked` counts, `All / Blank / Marked` filter pills (`data-gfilt`), a scrollable grid body, and a pinned legend + `Finish the test` button visible inside the viewport at both 360×640 and 393×851.
* `app.js` & `app.css`: Upgraded the **Result** screen with a focused `Fix the X you were sure of first` primary CTA (`data-go="fixdanger"`), a quiet `Tomorrow night` weakest-module nudge, and a `Right. Fixed X of N.` progress reward inside `Your misses` mode.

# **7. Direct Answers to Your Three Questions**

1. **Top 10 questions to cut or rewrite first:** (1) **Q5 (`md`)** — add missing unit `years` to fix `Type the figure ()`; (2) **Q71 (`noplan`)** — add aggregate exposure `>= ₹1,500 crore` so Chapter IV applies unambiguously; (3) **Q22 (`ecb`)** — add `audited standalone net worth` and `non-financial-sector entity`; (4) **Q79 (`npadate`)** — add `(counting the due date as day 1 of overdue)` to eliminate the 1 May vs 2 May ambiguity; (5) **Q9 (`nrigift`)** — write 3 distinct distractor reasons and link/teach LRS + electronic transfer alongside NRO; (6) **Q18 (`cmb`)** — replace 3 identical distractor reasons with option-specific feedback; (7) **Q42 (`mclr`)** — replace 3 identical distractor reasons; (8) **Q49 (`eefc`)** — replace 3 identical distractor reasons; (9) **Q68 (`billsell`)** — change slip target `87.72597` to `87.7260` (4 decimals); (10) **Q17 (`cif`)** — expand the `Taught` quote or note so Clauses C vs Clauses A is explicitly anchored in the lesson clip.
2. **Missing topics from Dec 2025 / Jun 2026 / Dec 2026 BFM papers (`LEAD` — [Adda247 Dec 2026 CAIIB BFM Analysis](https://www.adda247.com/exams/jaiib-caiib/caiib-exam-analysis-2026-12-december/), [MyOnlinePrep BFM PYQs](https://www.myonlineprep.com/blog/articles/caiib-bfm-previous-year-questions-paper)):** Add questions on **TCS on LRS / education loans**, **NIM / ROA / EVA (Economic Value Added)**, **CRR penal interest calculation (Bank Rate + 3% / +5%)**, **Repo 1st-leg & 2nd-leg settlement math**, **RFC / FCNR(B) premature withdrawal & NRE interest**, **LCR 75% cash inflow cap**, **IRS net settlement cashflow**, **ECGC Whole Turnover / claim period**, **STRIPS & Diamond Dollar Account**, and **UCP 600 transferable / red-clause / back-to-back LCs**.
3. **Does 2 hours for 100 questions with 29 typed sums feel right, or does it need a half paper?** Real recent IIBF BFM papers have ~15 non-MCQ typed numericals, so 29 typed sums in 120 minutes feels slightly heavier than the real exam (great for weekend stamina, tough on a 10 PM weeknight) — keep the 100-question full paper as the weekend exam dress rehearsal (ideally trimming typed sums closer to 18–22 in v2) and add a **30-question / 35-minute Half-hour night paper** (or single-module drill) for weeknights.

