# C07 · Part 2 — Proof, Checker Output, Figure Counts, Double-Checked Sums, Bank Coverage & Blind Listening Pass (r2)

- Lesson: **CAIIB Advanced Bank Management · Module C · Lesson C07** (*"From the Past Year to the Next One: Projected Statements, Purpose of Analysis, and Rearranging for CMA"*)

- Revision: **r2 (23 Dec 2026)** · Gemini 1 ear-first rewrite accompanying from_gemini_ABM_SCRIPT_C07_r2.md

## 1. script_check.py Output (Verbatim)

$ python3 downloads/script_check_latest.py artifacts/file_generation/ttl=63d/intermediate/from_gemini_ABM_SCRIPT_C07_r2.md

105 lines, 2688 spoken words, average 26 a line, 0 lines over 60 words

PASS



- Zero lines over 60 words.

- Zero digits in spoken voice text.

- Zero exclamation marks, bold tags, or banned phrases.

- Zero A–D options read aloud.

- Zero spoken lines with 4 or more quantitative figures (every spoken line carries at most 3 figures; full multi-figure tables sit on the board).

- Fresh greeting/goodbye pair verified absent from greetings.md.

## 2. Verified Official Sources & Facts Table

| **ID** | **Fact / Rule Used in C07 r2**                                                                                                                                                                                                                                                                                                                    | **Script Lines**                       | **Source (Opened?)**                                                                                                                                                                                                                                                          | **Verbatim Quote / Basis**                                                                                                                                                                                                                                                  |
|--------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [F1] | Term-loan instalments falling due within 12 months are classified under Current Liabilities as *Current maturities of long-term debt* under Schedule III to the Companies Act, 2013.                                                                                                                                                              | N050, N053–N054, N061, N066–N067, N100 | **MCA Notification G.S.R. 404(E) dated 6 April 2016** (Ind AS Compliant Schedule III to the Companies Act, 2013) — https://live.icai.org/bos/vcc-2nd-batch-recorded-lectures/pdf/4.%20Ind%20AS%20Compliant%20Sch%20III%20notification%20for%20companies.pdf (**opened: yes**) | General Instructions for Preparation of Balance Sheet, Note 3(c): "the liability is due to be settled within twelve months after the reporting period;"; Note 6(F)(II)(a) under Current Liabilities → Other Financial Liabilities: "Current maturities of long-term debt;". |
| [F2] | Moving debtors overdue beyond 6 months and dead/non-moving stock (> 1 year) out of Current Assets into Non-Current Assets is usual Indian banking CMA credit appraisal practice, not a statutory rule of the Companies Act.                                                                                                                      | N055–N062, N064–N065, N100–N101        | **Usual Indian banking CMA appraisal practice** (explicitly labelled as banking practice, not statute, in voice and cards)                                                                                                                                                    | Spoken text states explicitly at N062 and N101 that shifting overdue debtors and dead stock out of Current Assets is usual Indian banking practice for CMA appraisal, not a rule of the Companies Act.                                                                      |
| [F3] | Deducting intangible and fictitious assets (goodwill, preliminary expenses) from Book Net Worth to obtain Tangible Net Worth (TNW) for credit appraisal.                                                                                                                                                                                          | N057–N058, N068–N069                   | **Usual Indian banking CMA appraisal practice** (recalled from C05; Section 2(57) not cited by section number in voice)                                                                                                                                                       | Standard bank credit appraisal definition: TNW = Paid-up Capital + Free Reserves − Intangible/Fictitious Assets (Goodwill + Preliminary Expenses).                                                                                                                          |
| [F4] | Sarang Pumps Private Limited baseline accounts (₹ lakh): Capital 500, Free Reserves 300 (Book NW 800), Term Loan 400 (80 due <12m), CL 240, Net Fixed Assets 790, Goodwill 120, Preliminary Expenses 30, CA 500 (Stock 220 incl. 40 dead >1 yr; Debtors 260 incl. 60 overdue 9m; Cash 20); actual holding days: stock 46 days, debtors 41 days. | N004–N008, N015–N030, N050–N073        | **Course Story Bible** (story_C.md, Module C canonical baseline — **opened: yes**)                                                                                                                                                                                            | All Sarang Pumps figures match story_C.md exactly (fixing r1's ₹500L term-loan drift back to ₹400L with ₹80L due within 12 months).                                                                                                                                         |

## 3. Count of Figures in Each Chapter Outside Sums

Counts below list every **quantitative data figure** spoken aloud in each chapter **excluding** the four worked numerical sum blocks (Teacher Sensitivity Sum N032–N043, Learner Sensitivity Sum N044–N048, Ballari Case Q2 N084–N089, Ballari Case Q3 N090–N092). Structural/conversational words (*"two halves"*, *"one plain question"*, *"two smart people"*, *"four items"*, *"three moves"*, *"Schedule Three"*, *"two thousand thirteen"*, *"five sharp questions"*, *"question one"*, *"three-question recall"*) are excluded from data-figure counts and noted separately for full transparency.

| **Chapter**                                            | **Lines**                                | **Spoken Quantitative Figures Outside Sums** | **Exact Figures Spoken Outside Sums (with Line IDs)**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **Max Figures in Any Single Line (All Lines)** |
|--------------------------------------------------------|------------------------------------------|----------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|
| **1. Warm-up**                                         | N001–N008 (8 lines)                      | **3**                                        | N005: forty-five percent, sixty days, twenty days (3)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 3                                              |
| **2. Why a Bank Reads Differently**                    | N009–N014 (6 lines)                      | **0**                                        | None (pure conceptual lens contrast)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 0                                              |
| **3. Testing the Projection Guess by Guess**           | N015–N030 (16 lines)                     | **11**                                       | N015: forty-five percent (1); N019: fifteen [percent], twenty percent (2); N020: sixty days, twenty days (2); N022: forty-six days, forty-one days, twenty days (3); N023: three weeks, twenty days (2); N027: six weeks (1)                                                                                                                                                                                                                                                                                                              | 3                                              |
| **4. Testing "What If": Sensitivity Analysis**         | N031–N049 (19 lines; sums are N032–N048) | **0**                                        | None outside sums (N031 and N049 contain zero figures)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 3 (inside sums)                                |
| **5. Rearranging the Balance Sheet for the CMA Forms** | N050–N073 (24 lines)                     | **22**                                       | N053: twelve months (1); N055: six months (1); N060: twelve months (1); N061: twelve-month (1); N064: five hundred lakh, sixty lakh, forty lakh (3); N065: one hundred lakh, four hundred lakh (2); N066: four-hundred-lakh, eighty lakh, twelve months (3); N067: three hundred twenty lakh, two hundred forty lakh, three hundred twenty lakh (3); N068: eight hundred lakh (1); N069: one hundred twenty lakh, thirty lakh, six hundred fifty lakh (3); N071: two hundred sixty lakh, eighty lakh (2); N072: one hundred eighty lakh (1) | 3                                              |
| **6. Case Study: Tungabhadra Grameen Bank, Ballari**   | N074–N096 (23 lines; sums are N084–N092) | **17**                                       | N077: eight percent, seventy-five days, sixty-five days (3); N078: forty percent, one thousand four hundred forty lakh, thirty days (3); N079: one thousand lakh, two hundred ninety lakh, one hundred fifty lakh (3); N082: forty percent, five times, eight percent (3); N083: seventy-five days, thirty days, sixty-five-day (3); N094: eight percent, seventy-five days (2)                                                                                                                                                             | 3 (all lines, incl. sums)                      |
| **7. Closing Recall & Homework**                       | N097–N105 (9 lines)                      | **4**                                        | N100: twelve months, six months (2); N101: twelve-month (1); N102: ten percent (1)                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 2                                              |
| **TOTAL**                                              | **105 lines**                            | **57**                                       | **Zero lines with 4+ figures anywhere in the script**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | **3 max**                                      |

## 4. All Sums Worked Twice (Basic 8-Function Exam Calculator: + − × ÷ % √)

### Sum 1 — Teacher Sensitivity Sum (Sales −10%, Variable Costs −10%, Fixed Costs Unchanged) (N032–N043)

- **Given**: Base Sales = ₹1,000L, Base Variable Costs = ₹700L, Fixed Costs = ₹200L, Base Profit = ₹100L.

- **Method 1 (Full P&L Rebuild)**:

  - New Sales: 1000 − 10 % = 900 (or 1000 × 10 % = 100, 1000 − 100 = 900)

  - New Variable Costs: 700 × 10 % = 70, 700 − 70 = 630

  - Fixed Costs: 200 (unchanged)

  - Stressed Profit: 900 − 630 − 200 = ₹70L

  - Profit Drop %: 100 − 70 = 30, 30 ÷ 100 × 100 = 30%

- **Method 2 (Contribution Shortcut)**:

  - Base Contribution: 1000 − 700 = ₹300L

  - 10% Contribution Loss: 300 × 10 % = ₹30L

  - Stressed Profit: 100 − 30 = ₹70L

- **Match**: ₹70L = ₹70L (**PASS**).

### Sum 2 — Learner Sensitivity Sum (Variable Costs +5%, Sales & Fixed Costs Unchanged) (N044–N048)

- **Given**: Base Sales = ₹1,000L, Base Variable Costs = ₹700L, Fixed Costs = ₹200L, Base Profit = ₹100L.

- **Method 1 (Full P&L Rebuild)**:

  - Extra Variable Cost: 700 × 5 % = ₹35L

  - New Variable Costs: 700 + 35 = ₹735L

  - Stressed Profit: 1000 − 735 − 200 = ₹65L

  - Profit Drop %: 100 − 65 = 35, 35 ÷ 100 × 100 = 35%

- **Method 2 (Direct Profit Deduction)**:

  - Extra Cost = 700 × 5 % = ₹35L

  - Stressed Profit = 100 − 35 = ₹65L

- **Match**: ₹65L = ₹65L (**PASS**).

### Sum 3 — Sarang Pumps CMA Rearrangement Before & After (N063–N072)

- **Given (story_C.md)**: Reported CA ₹500L (Stock ₹220L incl. ₹40L dead >1 yr; Debtors ₹260L incl. ₹60L overdue 9m; Cash ₹20L); Reported Term Loan ₹400L (₹80L due <12m); Reported CL ₹240L; Book NW ₹800L (Capital ₹500L + Free Reserves ₹300L); Goodwill ₹120L; Preliminary Expenses ₹30L.

- **Method 1 (Line-by-Line Adjustment)**:

  - Adjusted CA: 500 − 60 − 40 = ₹400L (Stock 180 + Debtors 200 + Cash 20 = 400; ₹100L moved to NCA)

  - Adjusted Long-Term Loan: 400 − 80 = ₹320L

  - Adjusted CL: 240 + 80 = ₹320L

  - Tangible Net Worth (TNW): 800 − 120 − 30 = ₹650L

  - Reported NWC: 500 − 240 = ₹260L

  - Adjusted NWC: 400 − 320 = ₹80L

  - NWC Drop: 260 − 80 = ₹180L

- **Method 2 (Impact Reconciliation)**:

  - CA reduced by 60 + 40 = ₹100L; CL increased by ₹80L

  - Total NWC impact: 100 + 80 = ₹180L reduction → 260 − 180 = ₹80L

  - TNW check: 500 + 300 − 150 = ₹650L

- **Match**: CA ₹400L, TL ₹320L, CL ₹320L, TNW ₹650L, NWC ₹80L, Drop ₹180L (**PASS**).

### Sum 4 — Ballari Case Q2: Extra Rupees Stuck in Debtors (N084–N089)

- **Given**: Projected Sales = ₹1,440L, 360-day year, Projected Debtors = 30 days, Actual Historical Debtors = 75 days.

- **Method 1 (Per-Day Sales × Extra Days)**:

  - Sales per day: 1440 ÷ 360 = ₹4L/day

  - Extra waiting days: 75 − 30 = 45 days

  - Extra rupees stuck: 45 × 4 = ₹180L

- **Method 2 (Difference of Two Debtor Balances)**:

  - Debtors at 75 days: 1440 × 75 ÷ 360 = ₹300L

  - Debtors at 30 days: 1440 × 30 ÷ 360 = ₹120L

  - Extra rupees stuck: 300 − 120 = ₹180L

- **Match**: ₹180L = ₹180L (**PASS**).

### Sum 5 — Ballari Case Q3: Raw-Grain Cost Stress (+6% Variable Costs) (N090–N092)

- **Given**: Projected Sales = ₹1,440L, Base Variable Costs = ₹1,000L, Fixed Costs = ₹290L, Base Profit = ₹150L.

- **Method 1 (Direct Profit Deduction)**:

  - Extra Grain Cost: 1000 × 6 % = ₹60L

  - Stressed Profit: 150 − 60 = ₹90L

- **Method 2 (Full P&L Rebuild)**:

  - New Variable Costs: 1000 + 60 = ₹1,060L

  - Stressed Profit: 1440 − 1060 − 290 = ₹90L

  - Profit Drop %: 60 ÷ 150 × 100 = 40%

- **Match**: ₹90L = ₹90L (**PASS**).

## 5. bank.csv C2.10–C2.12 Coverage Audit

All 10 rows tagged lesson = C07 in bank.csv were audited:

| **#** | **syllabus_id** | **Question Summary in bank.csv**                     | **Status in C07 r2**      | **Routing / Reason**                                                                                                                   |
|--------|-----------------|------------------------------------------------------|---------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| 1      | C2.10           | Case study-based question on Break-Even Point (BEP)  | Out of scope (mis-tagged) | Break-Even Point belongs in later Module C cost-volume-profit / term-loan appraisal lessons (noted in C07 header "Not in this video"). |
| 2      | C2.10           | Break-Even Point (BEP) in units and rupees           | Out of scope (mis-tagged) | Same as above — not C07 projected statements / CMA rearrangement.                                                                      |
| 3      | C2.10           | Calculate Break-Even Point (BEP) in terms of amount  | Out of scope (mis-tagged) | Same as above.                                                                                                                         |
| 4      | C2.10           | Numerical on BEP / P/V ratio (old syllabus)          | Out of scope (mis-tagged) | Same as above.                                                                                                                         |
| 5      | C2.10           | Question on marginal costing (old syllabus)          | Out of scope (mis-tagged) | Contribution concept touched naturally in sensitivity analysis (N034, N043); full marginal costing belongs in BEP lesson.              |
| 6      | C2.10           | BEP / Margin of Safety (actual sales − BEP sales)    | Out of scope (mis-tagged) | Belongs in BEP lesson.                                                                                                                 |
| 7      | C2.10           | Target profit numerical (target net profit ₹2 lakh)  | Out of scope (mis-tagged) | Belongs in BEP lesson.                                                                                                                 |
| 8      | C2.10           | Benefits/uses of Break-Even Point (BEP)              | Out of scope (mis-tagged) | Belongs in BEP lesson.                                                                                                                 |
| 9      | C2.10           | Define/describe Internal Rate of Return (IRR)        | Out of scope (mis-tagged) | Belongs in capital budgeting / project appraisal (Module C later).                                                                     |
| 10     | C2.12           | Partial Credit Enhancement (PCE) for corporate bonds | Out of scope (mis-tagged) | Belongs in corporate bonds / credit enhancement (not CMA Balance Sheet rearrangement).                                                 |

## 6. Blind Listening Pass

Read all 105 spoken lines aloud start to finish without looking at the visual cues:

1.  **Spine & Flow**: Sarang Pumps' sunny projection (+45% sales, 60d → 20d stock, ₹0 fresh owner capital) introduced at N005–N006 drives the entire first half naturally through Tejal's answers, Vaishali's checks, and Omkar's margin point. Tejal sounds like a real, competent factory accounts person (bringing confirmed municipal orders and honestly conceding foundry lead times), never a cartoon villain.

2.  **No Repetition of Owner vs Banker Lens**: Delivered cleanly in one crisp 6-line scene (N009–N014) with Memory Hook 1 (*"Owners read for the ceiling; bankers read for the floor"*), then never re-lectured.

3.  **Ear Lightness & Figure Pacing**: Splitting the Sarang Pumps CMA shifts (N064–N072) and Ballari sums (N084–N092) eliminated every 4-figure line. Average spoken line length is 26 words, max is under 60 words, so a tired bank officer listening after branch hours never has to juggle four numbers at once.

4.  **C05 Recall vs New Content**: The 3 moves already taught in C05 are tested in a crisp 1-minute learner recall (N052–N058) rather than re-taught from scratch, leaving clear focus for the new 4th move (dead stock > 1 year, N059–N062) and the crucial statutory-vs-banking-practice boundary (N061–N062, N100–N101).

5.  **Case Purity**: Tungabhadra Grameen Bank, Ballari (N074–N096) stays 100% focused on projection scrutiny, hidden debtors cash gap (₹180L), cost stress (₹90L), promoter conditions, and sanction discipline — with zero redundant rearrangement sum.

6.  **Clean Transitions & Holds**: Every question ends with ? and has an explicit H: Ns hold in its cue (6–8 s for concept recalls, 12–15 s for calculator sums).

## 7. Uncertainties / Notes

- **Section 2(57) of the Companies Act, 2013**: Official MCA/ICAI PDFs for Section 2(57) were inaccessible via google:browse during this run, so Section 2(57) is intentionally not cited by section number in the spoken script; TNW is taught accurately as standard Indian banking credit appraisal practice (consistent with C05).

- **CMA Form Numbering**: Per to_gemini.md, the script refers to *"the CMA forms"* without reciting Form I–VI numbers.
