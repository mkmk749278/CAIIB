JAIIB_RBWM_PLAN_D13_D16 r1 — Part 1 (Classes D13 and D14)
File Counts Verified
* D13_facts.csv: 8 rows, last ID N7-13 (matches pack)
* D13_questions.csv: 66 rows, last ID RBWM-1862 (matches pack)
* D14_facts.csv: 3 rows, last ID F5-133 (matches pack)
* D14_questions.csv: 19 rows, last ID RBWM-1876 (matches pack)


________________


Class D13: Time value of money
1. Goal and Opening
* Goal: Master buyer-disclosure rules (HIP, RERA 2016, CFPB) and every Time Value of Money calculation—Rules of 72/115/144, Compound FV & PV, Effective Annual Rate (EAR), Ordinary Annuity, and Annuity Due—on a basic four-function calculator.
* Opening: A young hospital nurse walks into Bhadra Bank, Davanagere, with ₹3 lakh to invest for a flat booking in three years. She compares a builder's promise, an 8% quarterly-compounded FD, and a mutual fund, while Chethan excitedly pulls out his physics notebook and gets tangled in exponents. Rahmath slides a plain 4-function calculator across the counter: "A rupee today is worth more than a rupee tomorrow—master four calculator keystrokes today and you can solve sixty-six exam questions."
2. Steps (6 steps)
* Step 1 — Home-Buyer Transparency: UK HIP, India RERA 2016 & US CFPB (F5-122, F5-123, F5-124, N16-14)
   * Link: Before calculating her flat budget, Poornima checks whether the builder has shared legal project disclosures.
   * Depth: Asked once (RBWM-1827) / syllabus background — taught briskly in one clean block so TVM numericals get maximum time. UK Home Information Pack (HIP) (Housing Act 2004, suspended 2010): upfront seller pack. India RERA 2016: promoters must share sanctioned plans, layout, completion schedule at booking/allotment and update quarterly bookings, approvals, and progress on the public RERA web page. US CFPB (established under Dodd-Frank Act 2010): regulates mortgage brokers and enforces federal consumer financial laws in the US.
* Step 2 — Simple Interest vs. Compound Interest & Rules of 72, 115, 144 (N7-13)
   * Link: Now Rahmath shows the nurse the fastest mental check in banking—how quickly compound interest doubles, triples, or quadruples money.
   * Depth: Asked very often — taught slowly with mental-math drills. Simple Interest SI = (P × R × T) / 100. Compound growth thumb rules (power of compounding): Rule of 72 = years to double (2x = 72/r, most accurate around 6%–10%), Rule of 115 = years to triple (3x = 115/r), Rule of 144 = years to quadruple (4x = 144/r). Doubling-chain trick: if money doubles in 6 years, it reaches 8x (2^3) in 3 × 6 = 18 years. Compare ROI [(Final − Initial)/Initial] × 100 on property vs. mutual fund.
* Step 3 — Future Value (FV) & Present Value (PV) of a Lump Sum (F5-125)
   * Link: "Thumb rules are for rough checks," says Chethan; "what if the exam wants the exact rupee?" Rahmath teaches the × = = and ÷ = = calculator trick.
   * Depth: Asked very often — taught slowly with worked sums. FV = P(1 + r)^n (or P(1 + r/m)^(m×n) for sub-annual compounding). PV = FV / (1 + r)^n (discounting future cash flows back to today; links to NPV = PV of inflows − initial outlay, and Terminal Value). Solving for n when P, FV, r are given ((1+r)^n = FV/P).
* Step 4 — Compounding Frequency & Effective Annual Rate (EAR) (F5-127)
   * Link: The nurse asks why 8% compounded quarterly pays more than 8% compounded annually; Rahmath introduces EAR.
   * Depth: Asked very often — taught slowly. Annual (m=1), semi-annual (m=2), quarterly (m=4), monthly (m=12 — compounds most frequently among the four), continuous compounding (e^r − 1, limiting case). EAR = (1 + i/m)^m − 1. Always compare options (e.g., 8% quarterly FD vs. mutual fund, or 4% per month credit-card APR = 60.10% EAR!) using EAR or exact FV.
* Step 5 — Ordinary Annuity (End-of-Period Payments) (F5-126)
   * Link: "What if I don't have ₹3 lakh today, and instead save ₹10,000 at the end of every year?" asks the nurse.
   * Depth: Asked very often — taught slowly. Annuity = equal periodic cash flows at regular intervals. Ordinary Annuity = payments at the END of each period (e.g., loan EMIs, end-of-year deposits). FV = A × [((1 + r)^n − 1) / r]. PV of Ordinary Annuity (from F5-127): PV = A × [(1 − (1 + r)^−n) / r].
* Step 6 — Annuity Due (Beginning-of-Period Payments) (F5-127 + F5-126)
   * Link: Chethan asks what changes if the nurse deposits on Day 1 of every year instead of Year-End.
   * Depth: Asked very often — taught side-by-side with Ordinary Annuity. Annuity Due = payments at the BEGINNING of each period (e.g., rent, insurance premiums, beginning-of-year retirement SIPs). Earns one extra period of compounding, so Annuity Due = Ordinary Annuity × (1 + r) (always higher FV and PV than Ordinary Annuity for the same A, r, n).
3. Depth Summary
* Slow with examples: Steps 2, 3, 4, 5, 6 (65 of the 66 questions are TVM concepts and numericals!).
* Brisk one-card coverage: Step 1 (HIP, RERA, CFPB — only 1 past question RBWM-1827).
4. Confusions (5 pairs)
1. Ordinary Annuity vs. Annuity Due — Test: End of period = Ordinary Annuity; Beginning of period = Annuity Due (Ordinary × (1 + r), always higher FV).
2. Rule of 72 vs. 115 vs. 144 — Test: 72 = double (2x), 115 = triple (3x), 144 = quadruple (4x).
3. Nominal Rate (APR) vs. Effective Annual Rate (EAR) — Test: 4% per month looks like 48% APR, but (1.04)^12 − 1 = 60.10% EAR.
4. FV vs. PV calculator direction — Test: Moving forward to future -> multiply by (1+r)^n; bringing back to today -> divide by (1+r)^n.
5. Compounding sub-periods (r/m and m×n) — Test: For 8% p.a. quarterly over 3 years, NEVER use r = 8%, n = 3; divide rate by 4 (2%) and multiply years by 4 (12 quarters).
5. Mind Map
* Centre: Time Value of Money
   * Thumb Rules
      * Rule of 72 -> 2x
      * Rule of 115 -> 3x
      * Rule of 144 -> 4x
      * SI = PRT / 100
   * Lump Sum & EAR
      * FV = P(1+r)^n
      * PV = FV / (1+r)^n
      * EAR = (1+i/m)^m − 1
      * Quarterly: r/4, 4n
   * Annuities
      * Ordinary: end of period
      * Due: start × (1+r)
      * FV = A[((1+r)^n−1)/r]
      * PV = A[(1−(1+r)^−n)/r]
   * Buyer Disclosures
      * UK: HIP (2004/2010)
      * India: RERA 2016
      * US: CFPB (mortgage brokers)
6. Sums
* Sum 1 — Compound FV & PV on a Basic Calculator: Find (a) FV of ₹1,00,000 at 8% p.a. for 3 years, and (b) PV of ₹1,33,100 due in 3 years at 10% p.a.
   * Slow: (a) 1.08 × = = (1.259712) × 100000 = ₹1,25,971.20. (b) 1.10 × = = (1.331); 133100 ÷ 1.331 = ₹1,00,000.
   * Fast: Count = presses carefully (n − 1 presses of = after × on most basic calculators). (Examiner trap: pressing = one time too many.)
* Sum 2 — Quarterly EAR (8% p.a. quarterly):
   * Slow: r/m = 8% ÷ 4 = 2% = 0.02. 1.02 × = = = (1.082432). Subtract 1 = 0.082432 = 8.24%.
* Sum 3 — Ordinary Annuity vs. Annuity Due (₹10,000/yr, 10%, 3 years):
   * Slow: (1.10)^3 = 1.331; 1.331 − 1 = 0.331; 0.331 ÷ 0.10 = 3.31; 3.31 × 10000 = ₹33,100 (Ordinary Annuity). Annuity Due = 33,100 × 1.10 = ₹36,410.
7. Case (5 marks) & 5 Past-Exam Style Questions
* 5-Mark Case: Kavitha at Hemavathi Bank in Hassan is advising a retired teacher who has ₹2,00,000 to invest for 3 years at 8% p.a. compounded quarterly, and also plans to save ₹10,000 at the beginning of each year for 5 years at 5% p.a.
   1. Using the Rule of 72, in how many years will an investment at 12% p.a. approximately double? (6 years)
   2. What is the quarterly rate and total number of compounding periods for the 3-year 8% quarterly FD? (2% per quarter; 12 quarters)
   3. What is the Effective Annual Rate (EAR) of 8% p.a. compounded quarterly? (8.24%)
   4. Is depositing ₹10,000 at the beginning of each year an Ordinary Annuity or an Annuity Due? (Annuity Due)
   5. By what factor does an Annuity Due's Future Value exceed an Ordinary Annuity's Future Value at 5% p.a.? (By (1 + 0.05) = 1.05, i.e., 5% higher)
* 5 Past-Exam Style Questions:
   1. Who regulates mortgage brokers in the United States? (Consumer Financial Protection Bureau — CFPB)
   2. Using the Rule of 115 at 11.5% p.a., in approximately how many years will ₹5 lakh triple? (10 years)
   3. What is the Present Value of ₹1,21,000 receivable after 2 years discounted at 10% p.a.? (₹1,00,000)
   4. Calculate the Effective Annual Rate (EAR) when interest is charged at 4% per month. (60.10% — (1.04)^12 − 1)
   5. If an amount doubles every 6 years under compound interest, in how many years will it grow to 8 times its value? (18 years — 3 doublings)
8. Homework
* Chethan asks Rahmath: "Now that I can discount an annuity to its Present Value, how does the bank flip that exact same formula upside down to calculate a borrower's monthly home-loan EMI—and what happens in Month 1 vs. Month 60?" (Answered in D14's opening.)
Machine-Checked Mapping Table (D13)
lesson,step,fids,qids
D13,1,F5-122 F5-123 F5-124 N16-14,RBWM-1827
D13,2,N7-13,RBWM-0935 RBWM-0936 RBWM-0937 RBWM-0947 RBWM-0948 RBWM-0949 RBWM-0950 RBWM-0961 RBWM-0962 RBWM-0963 RBWM-0964 RBWM-0965 RBWM-0966 RBWM-1828 RBWM-1829 RBWM-1830 RBWM-1831 RBWM-1833 RBWM-1835
D13,3,F5-125,RBWM-0940 RBWM-0941 RBWM-0942 RBWM-0943 RBWM-0944 RBWM-0945 RBWM-0955 RBWM-0956 RBWM-0958 RBWM-0959 RBWM-0967 RBWM-1834 RBWM-1836 RBWM-1837 RBWM-1838 RBWM-1841 RBWM-1842 RBWM-1843 RBWM-1844 RBWM-1845 RBWM-1851
D13,4,F5-127,RBWM-0946 RBWM-0951 RBWM-0954 RBWM-0960 RBWM-1839 RBWM-1840 RBWM-1846 RBWM-1847 RBWM-1848 RBWM-1849 RBWM-1850 RBWM-1862
D13,5,F5-126,RBWM-0952 RBWM-0957 RBWM-1852 RBWM-1853 RBWM-1858 RBWM-1859 RBWM-1861
D13,6,,RBWM-0953 RBWM-1854 RBWM-1855 RBWM-1856 RBWM-1857 RBWM-1860

________________


Class D14: EMI and the amortisation table
1. Goal and Opening
* Goal: Compute monthly EMIs, split any EMI into interest and principal components in an amortisation table, back-calculate loan principal from a given EMI, find outstanding balance mid-loan, and apply RBI's floating-rate reset rules.
* Opening: A young Davanagere couple applies for a ₹30 lakh home loan at Bhadra Bank; Poornima sanctions ₹25 lakh at 12% p.a. for 20 years (240 months). Chethan accidentally calculates the EMI on the ₹30 lakh applied figure—and the couple asks why almost the entire first EMI goes to interest while principal barely shrinks. Rahmath draws a 3-column amortisation table: "Always use the sanctioned amount, convert the rate to monthly, and watch how interest shrinks every single month."
2. Steps (5 steps)
* Step 1 — What EMI & Pre-EMI Mean (F5-131)
   * Link: Rahmath defines Equated Periodic/Monthly Instalment and distinguishes it from Pre-EMI interest on under-construction flats.
   * Depth: Asked often — taught clearly. EMI / EPI = fixed periodic repayment of principal + interest that fully amortises a loan over its tenure; early EMIs are interest-heavy, later EMIs are principal-heavy. Pre-EMI interest = monthly simple interest paid only on the partially disbursed portion during construction before full EMI starts.
* Step 2 — The Standard EMI Formula & Monthly Conversion (F5-133)
   * Link: Now Rahmath shows Chethan the exact EMI formula and the two fatal exam traps (applied vs. sanctioned amount; annual vs. monthly r and n).
   * Depth: Asked very often — taught slowly with 4-function calculator steps. EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1], where P = sanctioned principal, r = annual rate ÷ 12, n = total monthly instalments (months). Total amount paid = EMI × n; total interest = (EMI × n) − P.
* Step 3 — Building the Amortisation Table (Month 1 Interest & Principal Split) (F5-131 + F5-133)
   * Link: The couple wants to see where their very first rupee goes; Rahmath fills in Row 1 of the amortisation schedule.
   * Depth: Asked very often — taught slowly with exact numbers. Month 1 interest = Opening Principal × (annual rate ÷ 12). Month 1 principal repaid = EMI − Month 1 interest. Closing balance = Opening Principal − Month 1 principal repaid.
* Step 4 — Reverse EMI (Finding Principal P) & Mid-Loan Outstanding Balance (F5-133)
   * Link: "What if the borrower tells us 'I can pay ₹8,106.80 per month' and asks how much loan she qualifies for—or wants to close the loan after 5 years?" Chethan asks.
   * Depth: Asked often — taught slowly. Reverse EMI (PV of Ordinary Annuity): P = EMI × [(1 + r)^n − 1] / [r × (1 + r)^n]. Mid-loan outstanding balance after k months: Balance_k = P × [(1 + r)^n − (1 + r)^k] / [(1 + r)^n − 1].
* Step 5 — Floating-Rate Reset Rules & Negative Amortisation (F5-132)
   * Link: Finally, Poornima asks what happens if the 12% floating home-loan rate jumps to 14% after 5 years.
   * Depth: Asked often — taught clearly. On floating-rate personal/housing loans, at rate reset banks MUST give the borrower a choice of EMI increase, tenor elongation, or both, and must ensure tenor elongation NEVER causes negative amortisation (where monthly interest exceeds the EMI and principal grows). Recompute new EMI using P_new = remaining outstanding balance, r_new = new rate / 12, n_rem = remaining months.
3. Depth Summary
* Slow with examples: Steps 2, 3, 4, 5 (every single question in D14 tests EMI formula, Month-1 interest/principal split, reverse P, mid-loan balance, or rate-reset EMI).
* Clear standard coverage: Step 1.
4. Confusions (4 pairs)
1. Applied amount vs. Sanctioned amount — Test: Always use sanctioned principal P in the EMI formula, never the higher applied amount (classic case-study trap).
2. Annual rate/years vs. Monthly r and n — Test: Divide annual rate by 12 (12% -> 0.01/month) and multiply years by 12 (5 yrs -> 60 months).
3. EMI vs. Pre-EMI — Test: EMI repays principal + interest after full disbursement; Pre-EMI pays ONLY simple interest on the disbursed tranche during construction.
4. Negative amortisation on floating-rate hike — Test: Tenor elongation is forbidden if monthly interest exceeds the EMI (loan balance would grow instead of shrinking).
5. Mind Map
* Centre: EMI & Amortisation
   * Core Formula
      * P = sanctioned amount
      * r = annual ÷ 12
      * n = total months
      * Pr(1+r)^n / [(1+r)^n−1]
   * Amortisation Split
      * Int1 = P × r
      * Prin1 = EMI − Int1
      * Total paid = EMI × n
   * Reverse & Balance
      * P from given EMI
      * Balance after k months
   * Floating Reset (RBI)
      * Choice: EMI / tenor / both
      * No negative amortisation
      * Pre-EMI = interest only
6. Sums
* Sum 1 — Standard Monthly EMI & Month-1 Split (P = ₹1,00,000, 12% p.a., 12 months):
   * Slow on basic calculator: r = 12% ÷ 12 = 1% = 0.01, n = 12. Compute (1.01)^12 = 1.126825. Numerator = 100000 × 0.01 × 1.126825 = 1126.825. Denominator = 1.126825 − 1 = 0.126825. EMI = 1126.825 ÷ 0.126825 = ₹8,884.88.
   * Month-1 split: Interest = 100000 × 0.01 = ₹1,000. Principal = 8884.88 − 1000 = ₹7,884.88.
   * Fast check: Notice EMI is always slightly more than P/n (8,333) + half of Month-1 interest (500) ≈ ₹8,833–₹8,885! (Examiner trap: leaving r = 0.12 instead of 0.01.)
* Sum 2 — Reverse EMI (Finding P when EMI = ₹8,884.88, r = 0.01, n = 12, (1.01)^12 = 1.126825):
   * Slow: P = 8884.88 × 0.126825 ÷ (0.01 × 1.126825) = ₹1,00,000.
7. Case (5 marks) & 5 Past-Exam Style Questions
* 5-Mark Case: At Kaveri Bank in Mandya, Deepak applies for a ₹15 lakh car loan; the bank sanctions ₹12 lakh at 12% p.a. (1% per month) repayable in 12 monthly EMIs (given (1.01)^12 = 1.126825).
   1. Which principal amount must be used to compute Deepak's EMI? (₹12,00,000 — sanctioned amount, not applied ₹15 lakh)
   2. Calculate Deepak's monthly EMI. (₹1,06,618.55 — [12,00,000 × 0.01 × 1.126825] ÷ 0.126825)
   3. What is the interest component in Deepak's first EMI? (₹12,000 — 12,00,000 × 0.01)
   4. What is the principal component in Deepak's first EMI? (₹94,618.55 — 1,06,618.55 − 12,000)
   5. What total amount will Deepak pay over the 12 months? (₹12,79,422.60 — EMI × 12)
* 5 Past-Exam Style Questions:
   1. In the standard EMI formula [P × r × (1+r)^n] / [(1+r)^n − 1], what does n represent? (Total number of monthly instalments / tenure in months)
   2. What is Pre-EMI interest in a housing loan? (Monthly simple interest paid only on the partially disbursed portion before full disbursement)
   3. On a floating-rate housing loan rate reset, what choices must banks offer borrowers under RBI rules? (EMI increase, tenor elongation, or a combination of both — without causing negative amortisation)
   4. In an amortisation schedule, how do the interest and principal portions of each fixed EMI change over time? (Interest decreases each month as balance falls, while principal repayment increases)
   5. A loan has monthly EMI ₹8,106.80 at 1% per month for 50 months ((1.01)^50 = 1.644632). Which formula gives the loan principal P? (P = EMI × [(1+r)^n − 1] / [r × (1+r)^n] -> ≈ ₹3,17,758)
8. Homework
* Poornima asks Chethan: "We calculated the home-loan EMI—now before we sanction a housing loan, how does an independent valuer put a fair rupee value on the land and building, how does a building depreciate, and how do we build a sinking fund to replace it?" (Answered in D15's opening.)
Machine-Checked Mapping Table (D14)
lesson,step,fids,qids
D14,1,F5-131,RBWM-0973 RBWM-0976
D14,2,F5-133,RBWM-0970 RBWM-0971 RBWM-0972 RBWM-0975 RBWM-1865 RBWM-1866 RBWM-1867 RBWM-1868 RBWM-1870 RBWM-1873 RBWM-1874
D14,3,,RBWM-1871 RBWM-1872
D14,4,,RBWM-0974 RBWM-1869 RBWM-1875
D14,5,F5-132,RBWM-1876

﻿JAIIB_RBWM_PLAN_D13_D16 r1 — Part 2 (Classes D15 and D16)
File Counts Verified
* D15_facts.csv: 14 rows, last ID F5-145 (matches pack)
* D15_questions.csv: 44 rows, last ID RBWM-1904 (matches pack)
* D16_facts.csv: 7 rows, last ID N19-9 (matches pack)
* D16_questions.csv: 19 rows, last ID RBWM-1919 (matches pack)


________________


Class D15: Valuing a house; sinking fund
1. Goal and Opening
* Goal: Apply RBI property-valuation norms, compare the three property valuation methods (including Belting Method, FSI, and Gross Rental Yield), calculate SLM vs. WDV building depreciation, and compute annual Sinking Fund instalments.
* Opening: A local factory owner pledges a deep commercial plot with a narrow road front and a 15-year-old RCC building for a loan at Bhadra Bank, Davanagere. Chethan wants to multiply the front road rate by the entire plot area and use one local broker's estimate. Rahmath pulls out the approved valuers register: "Independent valuers only—two reports if ₹50 crore or above—land doesn't depreciate, deep plots use the Belting Method, buildings depreciate every year, and smart owners keep a Sinking Fund to rebuild them."
2. Steps (6 steps)
* Step 1 — Independent Valuers, ₹50 Crore Rule & Market Price of Land (F5-134, F5-135, F5-136, F5-137)
   * Link: Rahmath starts by explaining who is allowed to value mortgaged property and what base price land must carry.
   * Depth: Asked regularly — taught clearly. Professionally qualified independent valuers with no direct/indirect interest in the property; banks maintain an approved list of valuers considering Section 34AB (Rule 8A) of Wealth Tax Act. Minimum TWO independent valuation reports required for properties valued at ₹50 crore or above. Land accepted as collateral must be valued at current market price only.
* Step 2 — Three Valuation Methods, Gross Rental Yield, FSI & Agricultural Land (F5-138, F5-139)
   * Link: Next, Poornima shows the three ways valuers price a house, a rental shop, or farmland.
   * Depth: Asked very often — taught slowly. Three standard methods: (1) Cost / Land-and-Building Method (market value of land + depreciated building cost; freehold land does NOT depreciate), (2) Market / Sales Comparison Approach (recent comparable sales — most common for agricultural land alongside Income Capitalisation), (3) Income Approach / DCF (present value of future cash flows — most robust for going-concern enterprises and income-producing properties). Gross Rental Yield = (Annual Gross Rent ÷ Total Property Cost/Value) × 100. FSI / FAR (Floor Space Index) = Total Covered Built-up Area ÷ Total Plot Area.
* Step 3 — Belting Method of Land Valuation (N7-14)
   * Link: Chethan asks how to value the factory owner's deep plot with a narrow road frontage.
   * Depth: Asked often — taught slowly with a visual belt sketch. Belting Method is used specifically for large plots with narrow frontage and greater depth: splits plot into parallel belts (Belt 1 front strip = 100% rate, Belt 2 ≈ 67% / two-thirds, Belt 3 ≈ 50% / half). Considers frontage, depth, accessibility, road width—NOT future town-planning proposals.
* Step 4 — Building Physical Life, Economic Life & Residual Life (F5-140, F5-141, F5-142)
   * Link: Moving from the land to the 15-year-old RCC building on it, Rahmath checks how many safe years are left.
   * Depth: Asked regularly — taught clearly. Physical life = structurally safe duration (typically 60–80 years for RCC framed structures, 40–60 years for brick load-bearing). Residual (remaining) life = total economic life minus present age; must comfortably exceed the loan tenure. Under RBI/NHB Reverse Mortgage guidelines, minimum residual life of the residential property is at least 20 years.
* Step 5 — Building Depreciation: SLM vs. WDV (N7-15)
   * Link: "If the building loses value every year, how do we calculate that drop?" asks Chethan.
   * Depth: Asked very often — taught slowly with worked sums for both methods.
      * Straight Line Method (SLM): Constant annual depreciation = (Original Cost − Salvage Value) ÷ Useful Life. Book value can reach zero (when salvage = 0).
      * Written Down Value (WDV): Percentage applied to reducing opening book value each year; both annual depreciation and book value fall every year, never reaching zero. Formula after n years: WDV = C × (1 − r)^n.
* Step 6 — Sinking Fund Concept & Annual Instalment Formula (F5-143, F5-144, F5-145)
   * Link: Finally, Poornima asks: "When that building reaches the end of its useful life, where does the money to rebuild it come from?"
   * Depth: Asked very often — taught slowly with worked calculator sums. Sinking Fund = periodic sum invested at compound interest to recover original capital / replace a building at the end of n years (or redeem municipal bonds). Formula (reverse of Ordinary Annuity FV): I = S × r / [(1 + r)^n − 1], where Sinking Fund Factor (SFF) = r / [(1 + r)^n − 1]. Without a sinking fund, the owner lacks capital to rebuild at end of life.
3. Depth Summary
* Slow with examples: Steps 2, 3, 5, 6 (SLM/WDV numericals, Sinking Fund formula & SFF, Belting Method, valuation approaches & rental yield make up >90% of the 44 questions).
* Clear standard coverage: Steps 1 and 4.
4. Confusions (5 pairs)
1. SLM vs. WDV depreciation — Test: Constant annual rupee amount on (Cost − Salvage), can reach zero = SLM; shrinking annual amount on reducing opening book value C(1−r)^n, never zero = WDV.
2. Freehold land vs. Building depreciation — Test: Buildings depreciate over useful life; freehold land is a non-depreciating asset valued at current market price.
3. Belting Method suitability — Test: Used for large plots with narrow frontage and great depth (front belt = 100%, back belts lower); NOT for small rectangular plots, and excludes future town-planning proposals.
4. Sinking Fund vs. EMI formula — Test: Sinking Fund accumulates a future replacement sum S: I = S × r / [(1+r)^n − 1] (no (1+r)^n in numerator); EMI repays a present loan P: multiplies numerator by (1+r)^n.
5. Two valuation reports threshold — Test: Mandatory minimum TWO independent valuation reports when property value is ₹50 crore or above.
5. Mind Map
* Centre: Property Valuation & Sinking Fund
   * Valuers & Approaches
      * Independent, approved list
      * ≥₹50 cr -> 2 reports
      * Cost, Market, Income/DCF
      * Rental Yield & FSI
   * Land & Building Life
      * Land: market price, no dep
      * Belting: narrow front, deep
      * RCC life: 60–80 yrs
      * Reverse mortgage: ≥20 yrs
   * Depreciation
      * SLM: (Cost − Salvage) / n
      * SLM: constant, can hit 0
      * WDV: C × (1 − r)^n
      * WDV: falls each year
   * Sinking Fund
      * Rebuild at end of life
      * SFF = r / [(1+r)^n − 1]
      * I = S × SFF
6. Sums
* Sum 1 — SLM & WDV Depreciation: (a) Building cost ₹20,00,000, salvage ₹4,00,000, life 20 yrs -> SLM annual depreciation. (b) Machine cost ₹1,00,000, WDV 10% p.a. -> book value after 3 years.
   * Slow on basic calculator: (a) 2000000 − 400000 = 1600000; 1600000 ÷ 20 = ₹80,000/yr. (b) 0.90 × = = (0.729) × 100000 = ₹72,900.
* Sum 2 — Sinking Fund Annual Instalment (S = ₹5,00,000, r = 8%, n = 5 yrs):
   * Slow: 1.08 × = = = = (1.469328). Denominator = 1.469328 − 1 = 0.469328. Numerator = 500000 × 0.08 = 40000. I = 40000 ÷ 0.469328 = ₹85,228.24.
   * Fast check: Notice I (₹85,228) is LESS than S/n (₹1,00,000) because compound interest does part of the work! (Examiner trap: adding (1+r)^n to the numerator like EMI.)
* Sum 3 — Gross Rental Yield: Plot ₹45L + construction ₹35L = ₹80L; rent ₹48,000/month.
   * Slow: Annual rent = 48000 × 12 = ₹5,76,000. Yield = 576000 ÷ 8000000 × 100 = 7.2%.
7. Case (5 marks) & 5 Past-Exam Style Questions
* 5-Mark Case: At Cauvery Bank in Tumakuru, a borrower offers a commercial building (plot ₹45 lakh + construction ₹35 lakh = ₹80 lakh) fetching ₹48,000 monthly rent, and separately wants to build a ₹5,00,000 Sinking Fund in 5 years at 6% p.a. ((1.06)^5 = 1.338226).
   1. What is the property's Gross Rental Yield? (7.2% — ₹5,76,000 ÷ ₹80,00,000 × 100)
   2. If the building portion (₹35 lakh, salvage ₹5 lakh, useful life 15 years) is depreciated under SLM, what is the annual depreciation? (₹2,00,000/year — (35L − 5L) ÷ 15)
   3. Does the ₹45 lakh freehold plot also depreciate alongside the building? (No — freehold land is a non-depreciating asset)
   4. Calculate the annual Sinking Fund deposit needed to accumulate ₹5,00,000 in 5 years at 6% p.a. (₹88,698.20 — 5,00,000 × 0.06 ÷ 0.338226)
   5. If the property were instead valued at ₹55 crore, how many independent valuation reports would the bank need? (Minimum two independent valuation reports)
* 5 Past-Exam Style Questions:
   1. For which type of land plot is the Belting Method of valuation mainly used? (Large plot with narrow frontage and greater depth)
   2. Between SLM and WDV, which depreciation method can reduce an asset's book value to zero? (Straight Line Method — SLM)
   3. Which valuation method is most robust for determining the enterprise value of a going-concern business? (Discounted Cash Flow / Income Approach)
   4. What is the minimum residual life required for a residential property mortgaged under a Reverse Mortgage Loan? (At least 20 years)
   5. What is the formula for Sinking Fund Factor (SFF)? (r / [(1 + r)^n − 1])
8. Homework
* Chethan asks Poornima: "We know a Reverse Mortgage house needs at least 20 years of residual life—now a retired couple in Davanagere owns a debt-free house worth ₹40 lakh and wants monthly income without selling or paying EMIs. How does a Reverse Mortgage Loan actually work?" (Answered in D16's opening.)
Machine-Checked Mapping Table (D15)
lesson,step,fids,qids
D15,1,F5-134 F5-135 F5-136 F5-137,RBWM-0979
D15,2,F5-138 F5-139,RBWM-0978 RBWM-1877 RBWM-1878 RBWM-1879 RBWM-1880 RBWM-1885 RBWM-1886 RBWM-1887 RBWM-1888
D15,3,N7-14,RBWM-0977 RBWM-1881 RBWM-1883 RBWM-1884
D15,4,F5-140 F5-141 F5-142,RBWM-0986
D15,5,N7-15,RBWM-0980 RBWM-0981 RBWM-0982 RBWM-0983 RBWM-0984 RBWM-0985 RBWM-0987 RBWM-0988 RBWM-1131 RBWM-1132 RBWM-1133 RBWM-1134 RBWM-1135 RBWM-1136 RBWM-1889 RBWM-1890 RBWM-1891 RBWM-1892 RBWM-1893 RBWM-1894 RBWM-1895
D15,6,F5-143 F5-144 F5-145,RBWM-0989 RBWM-0990 RBWM-0991 RBWM-1899 RBWM-1900 RBWM-1901 RBWM-1903 RBWM-1904

________________


Class D16: Reverse mortgage
1. Goal and Opening
* Goal: Understand how Reverse Mortgage Loans (RML) help senior citizens monetise home equity without lifetime repayment, master NHB eligibility/tenure/payout/medical lump-sum caps, tax exemption rules, and compute periodic RML instalments.
* Opening: A retired couple in Davanagere—husband aged 66, wife aged 57—sit across from Poornima at Bhadra Bank. They own their self-occupied house worth ₹40 lakh debt-free, have modest pension income, and refuse to sell their home. Chethan worries, "How can we lend to them if they can't pay an EMI—and she's only 57!" Poornima smiles: "In a Reverse Mortgage, the bank pays THEM every month, her age of 57 qualifies as a co-borrower spouse, and they never pay a single EMI in their lifetime."
2. Steps (5 steps)
* Step 1 — Purpose, Origin (NHB 2007) & Authorised Lenders (F5-146, N7-16, N16-15)
   * Link: Poornima explains why NHB launched RML in 2007 and who is allowed to offer it.
   * Depth: Asked very often — taught slowly. Reverse Mortgage Loan (RML) introduced by National Housing Bank (NHB) in 2007 so senior citizens (60+ years) can convert home equity into regular income (monthly/quarterly/annual) without selling or vacating their home. Offered by Primary Lending Institutions (PLIs): Scheduled Banks and Housing Finance Companies (HFCs) registered with NHB/RBI.
* Step 2 — Eligibility: Age (60 / 55), Property Type & Residual Life (N19-8, N16-15, linking D15 F5-142)
   * Link: Chethan checks whether the 57-year-old wife and their 25-year-old house meet every NHB rule.
   * Depth: Asked very often — taught slowly with the exact spouse-age trap. Borrower must be 60+ years; in a joint couple application, at least one spouse must be >60 and the co-borrower spouse ≥55 years (NOT both 55, and NOT both required to be 60+!). Property must be self-acquired, self-occupied residential property (commercial property ineligible) with at least 20 years residual life (from D15 F5-142).
* Step 3 — Tenure, Monthly Cap, Medical Lump-Sum Cap & Payout Formula (N19-9, F5-146, linking D15 F5-144)
   * Link: Rahmath pulls out her calculator to show how much the bank pays every month—and when a lump sum is allowed.
   * Depth: Asked very often — taught slowly with the worked formula. Maximum tenure: 20 years (note: old RBI FAQ cited 15 years before NHB extended it to 20 years). Maximum monthly payment: ₹50,000 (NHB guideline; overall loan cap commonly up to ₹1 crore per lender policy). Lump-sum payout: permitted ONLY for medical treatment of borrower/spouse/dependents, capped at lower of 50% of eligible loan amount OR ₹15 lakh. Periodic RML Instalment formula (exact Sinking Fund formula from D15!): Instalment = [Property Value × LTV × i] / [(1 + i)^n − 1].
* Step 4 — Repayment Trigger, Legal Heirs & Non-Recourse Protection (F5-147)
   * Link: "When does the bank ever get its money back—and what if the loan grows larger than the house?" Chethan asks.
   * Depth: Asked very often — taught slowly. No principal or interest repayment during lifetime while residing in the home. Loan becomes due ONLY when the last surviving borrower dies, sells the home, or permanently moves out. Legal heirs get the first option to repay and keep the house; otherwise the bank sells the house, keeps its dues, and returns any surplus to heirs. Non-recourse: if sale proceeds fall short, neither borrower nor heirs owe the deficit.
* Step 5 — Income-Tax Exemption (F5-148)
   * Link: Finally, the retired husband asks if mortgaging the house or receiving monthly RML payouts triggers capital gains or income tax.
   * Depth: Asked regularly — taught clearly. Under Section 70 of the Income-tax Act, 2025 (old Section 47(xvi) of 1961 Act), mortgaging a capital asset under a notified Reverse Mortgage scheme is NOT a transfer (zero capital gains tax), and periodic RML receipts are exempt from income tax (they are loan receipts, not income).
3. Depth Summary
* Slow with examples: Steps 1, 2, 3, 4 (age 60/55, 20-year tenure & residual life, ₹50,000 monthly cap, 50%/₹15L medical lump-sum cap, non-recourse repayment, RML instalment formula).
* Clear standard coverage: Step 5.
4. Confusions (4 pairs)
1. Spouse age rule in joint RML — Test: One spouse must be 60+ and the co-borrower spouse at least 55 (FALSE to say both must be 60+, and FALSE to say both can be 55).
2. Overall loan cap vs. Lump-sum medical cap — Test: Medical lump sum is capped at the lower of 50% of eligible loan OR ₹15 lakh (only for medical treatment); overall loan cap follows lender policy (commonly ₹1 crore).
3. Old 15-year vs. Current 20-year maximum tenure — Test: NHB extended maximum RML payout period to 20 years (and property residual life must also be at least 20 years).
4. RML periodic payouts vs. Taxable pension income — Test: RML payouts are loan disbursements, NOT taxable income, and mortgaging under RML is NOT a taxable transfer (Sec 70, old 47(xvi)).
5. Mind Map
* Centre: Reverse Mortgage Loan (RML)
   * Origin & Lenders
      * NHB launched 2007
      * PLIs: Banks & HFCs
   * Eligibility
      * Age 60+ (spouse ≥55)
      * Self-occupied residential
      * Residual life ≥20 yrs
   * Caps & Formula
      * Max tenure: 20 yrs
      * Max monthly: ₹50,000
      * Medical lump: 50% / ₹15L
      * Formula = Sinking Fund
   * Repayment & Tax
      * No lifetime EMIs
      * Due on death/sale/move
      * Non-recourse to heirs
      * Tax-free (Sec 70)
6. Sums
* Sum 1 — Periodic RML Instalment: Property value ₹40,00,000, LTV 60%, interest 12% p.a. (1% per month), tenure 15 years (180 months; given (1.01)^180 = 5.9958). Find monthly RML payout.
   * Slow on basic calculator: Eligible target loan S = 40,00,000 × 60 % = ₹24,00,000. Monthly i = 12% ÷ 12 = 0.01. Denominator = 5.9958 − 1 = 4.9958. Monthly payout = 24,00,000 × 0.01 ÷ 4.9958 = 24,000 ÷ 4.9958 = ₹4,804.04/month.
   * Fast check: Remember RML payout uses the exact Sinking Fund formula S × i / [(1+i)^n − 1] because the monthly payouts compound forward to equal Property Value × LTV at end of tenure! (Examiner trap: applying the regular loan EMI formula instead.)
7. Case (5 marks) & 5 Past-Exam Style Questions
* 5-Mark Case: At Sahyadri Bank in Udupi, Narayanan (age 65) and his wife Meera (age 56) apply for a Reverse Mortgage Loan on their self-acquired, self-occupied house valued at ₹50 lakh (residual life 25 years). The bank approves 60% LTV (eligible loan ₹30 lakh), and Narayanan asks for a lump sum to fund Meera's heart surgery.
   1. Are Narayanan (65) and Meera (56) eligible to apply jointly for an RML? (Yes — one spouse is 60+ and co-borrower spouse is ≥55)
   2. Does their house meet the minimum residual-life requirement? (Yes — 25 years exceeds the 20-year minimum)
   3. What is the maximum lump-sum medical payout Narayanan can draw against the ₹30 lakh eligible loan? (₹15 lakh — lower of 50% of ₹30 lakh = ₹15 lakh and the ₹15 lakh cap)
   4. When will the RML become due for repayment? (Only when the last surviving borrower dies, sells the house, or permanently moves out)
   5. Are the periodic monthly RML receipts taxable as income in Narayanan's hands? (No — exempt from income tax; mortgage is not a taxable transfer u/s 70)
* 5 Past-Exam Style Questions:
   1. In which year did the National Housing Bank (NHB) introduce the Reverse Mortgage Loan scheme in India? (2007)
   2. Which Primary Lending Institutions (PLIs) are authorised to offer RMLs in India? (Scheduled Banks and Housing Finance Companies registered with NHB/RBI)
   3. What are the maximum monthly payment and maximum payout tenure under NHB RML guidelines? (₹50,000 per month and 20 years)
   4. What is the formula for calculating the periodic instalment under a Reverse Mortgage Loan? ([Property Value × LTV × i] / [(1 + i)^n − 1])
   5. If the property sale proceeds after the last surviving borrower's death are less than the accumulated RML dues, must the legal heirs pay the shortfall? (No — RML is non-recourse)
8. Homework
* Poornima closes Module D's final ledger and asks Chethan: "Look back at the whole Davanagere branch journey—from a nurse's first SIP to a retired couple's Reverse Mortgage. Which single rule connects every product we sold without cheating anybody?" (Course wrap-up reflection.)
Machine-Checked Mapping Table (D16)
lesson,step,fids,qids
D16,1,F5-146 N7-16 N16-15,RBWM-0995 RBWM-0996 RBWM-0999 RBWM-1908 RBWM-1913 RBWM-1915 RBWM-1918 RBWM-1919
D16,2,N19-8,RBWM-0994 RBWM-1907 RBWM-1910 RBWM-1916 RBWM-1917
D16,3,N19-9,RBWM-0992 RBWM-0993 RBWM-1906 RBWM-1909 RBWM-1912
D16,4,F5-147,RBWM-0997
D16,5,F5-148,

________________


Class Balance & Sequencing Notes (D13–D16)
* Needs something taught later? None; D13 -> D14 -> D15 -> D16 forms a tight mathematical progression (TVM/Annuities -> EMI/Amortisation -> Valuation/Depreciation/Sinking Fund -> Reverse Mortgage using D15's 20-year residual life F5-142 and Sinking Fund formula F5-144).
* Too full or too thin? D13 has 66 questions (mostly repeated FV/PV/Rule-of-72/Annuity drills) from only 8 facts — fast, high-yield calculator drills will keep it crisp. D14 (3 facts, 19 questions) and D16 (7 facts, 19 questions) are clean, focused single-topic classes; D15 (14 facts, 44 questions) is rich but well-paced across valuation, depreciation, and sinking fund.