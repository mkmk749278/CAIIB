# C15 · "Seven Years Ahead: Term Loans, Deferred Payment Guarantees, and Loan Appraisal vs. Project Appraisal" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 3 draft following ABM_SCRIPT_RULES_v2.md (including Pace rules) + model_script_A02.md + model_script_B05.md + story_C.md + gemini_ABM_PLAN_C_r2.md §C15 + C_status.md + C1_status.md + gemini_ABM_DEPTH_C_r1.md + opened RBI Master Circular on Guarantees and Co-acceptances (12820) and RBI Project Finance Directions, 2025 (12873).

- Plan: gemini_ABM_PLAN_C_r2.md §C15 + C_status.md correction ("cash accruals = net profit + depreciation; term-loan interest is added only in the DSCR numerator in C16"). Course order: C14 → C15 → C16.

- Syllabus: C4.1 (Important Points about Term Loans — purpose, cash accruals = PAT + depreciation, moratorium/repayment holiday and interest servicing, equal-principal / EMI / ballooning-step-up repayment, margin, primary security, ALM risk), C4.2 (Deferred Payment Guarantees — non-fund financial guarantee for capital goods on supplier credit, outlay of funds difference vs. term loan, instalment-by-instalment calculation and reducing liability, why appraised like a term loan), C4.3 (Difference between Term Loan Appraisal and Project Appraisal — standalone existing unit vs. greenfield/major expansion four-pillar feasibility).

- Facts & Proof: from_gemini_ABM_SCRIPT_C15_r1_part2.md, rows cited as [F1]–[F10]. Sums: all 6 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Term Loans, DPGs & Project vs. Loan Appraisal (RBI Master Circular on Guarantees & Co-acceptances, 1 Apr 2025 · RBI Project Finance Directions, 2025) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_c.md.

- Story: Bhima Bank, Kolhapur branch (illustrative). Vaishali (Branch Manager, "she"), Omkar (Credit Officer, "he"), and Faizan (Field Officer, "he") review two requests from Sarang Pumps Private Limited (Mr. Mohite and Tejal — annual sales ₹20 crore, PAT ₹150 lakh, depreciation ₹80 lakh): an ₹80 lakh seven-year term loan for a new shed and a ₹100 lakh German machine bought on three-year supplier credit backed by a Deferred Payment Guarantee. On the same morning, a brand-new firm, Varna Paper Mills, walks in seeking ₹40 crore to build a greenfield paper mill. Case study near the end uses fresh faces at Panchganga Bank, Sangli: Shrikant (Senior Credit Manager) and Roshni (Credit Analyst). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Term loans are repaid from future cash accruals (Net Profit + Depreciation), never from selling the financed machine (N008–N014); (b) Cash accruals = Net Profit + Depreciation only — interest is added back only in DSCR next class (N011–N014, N070–N071); (c) Moratorium defers principal repayment, never gifts away interest (N017–N022); (d) A Deferred Payment Guarantee (DPG) differs from a term loan in initial outlay of funds, yet is appraised identically to a term loan because it finances fixed assets over years (N031–N038); (e) Term Loan Appraisal (existing unit, standalone asset) vs. Project Appraisal (greenfield/major expansion, four pillars — technical, commercial/market, managerial, financial) (N049–N062).

- Memory hooks (4, all original to this lesson): (1) "The machine earns the money; you never sell the machine to pay the loan" (N010); (2) "Moratorium pauses principal, never pauses interest" (N019); (3) "No cash leaves today, full cash leaves on default" (N036); (4) "Existing firm buying one asset: Loan Appraisal; brand-new mill from scratch: four-pillar Project Appraisal" (N062).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, DPG, PAT, EMI, ALM, DSCR, NPV, IRR); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Length: 2,513 spoken words, 88 lines, ~23 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C15_r1_part2.md) accompanies this script with the script_check.py PASS output, verified Facts table, bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Seven-Year Term Loan Cash Accruals · DPG Reducing-Liability Staircase · Loan Appraisal vs. Four-Pillar Project Appraisal.

## Warm-up

N001 · Morning sun hits the Shiroli road outside Bhima Bank's Kolhapur branch, and welcome to our class on long-term credit.

> S Bhima Bank, Kolhapur branch · C Edition card: "CAIIB ABM · Module C · Term Loans, DPGs & Loan vs. Project Appraisal (RBI Guarantees Master Circular 12820 · Project Finance Directions 12873)"

N002 · Last class left one sharp question on the desk: working capital finances day-to-day inventory and receivables, so what changes when a borrower asks for a seven-year loan to build an entire factory?

> N C14 homework · H: 5 s

N003 · The whole source of repayment changes: instead of cash coming back in sixty days when stock is sold, the bank waits for years of future operating profits and depreciation to pay the loan back.

> G Answer: "Repaid over years from future cash accruals, not stock turnover"

N004 · Today, Mr. Mohite and his daughter Tejal from Sarang Pumps Private Limited bring two requests to Vaishali and Omkar: a seven-year loan for a new workshop shed, and a guarantee for one German machine bought on supplier credit.

> S Mr. Mohite and Tejal at Vaishali's desk; Omkar taking notes

N005 · Half an hour later, a brand-new company called Varna Paper Mills walks in asking for forty crore rupees to build a greenfield paper mill from bare land.

> S Second file: Varna Paper Mills (₹40 cr greenfield mill)

N006 · Omkar pulls out one standard loan checklist for all three proposals, and Vaishali stops him gently: do all three really use the same yardstick?

> M Core question: "New shed · German machine on DPG · Greenfield paper mill — same checklist?" · H: 5 s

## 1 · What Changes When Money Comes Back Over Seven Years

N007 · Start with Sarang Pumps' first request: an eighty lakh rupee term loan repayable over seven years to build a new pump-testing shed.

> S File 1: Sarang Pumps ₹80 lakh term loan (7 years)

N008 · Omkar asks a natural beginner's question: if the shed and machines are worth more than eighty lakh rupees, can the bank relax because it can always sell them if trouble hits?

> S Omkar pointing at asset valuation

N009 · Vaishali shakes her head. A term loan funds fixed assets—land, buildings, or machinery—that stay bolted to the factory floor to produce goods year after year.

> C Term Loan Purpose: Acquisition/expansion of fixed assets (Medium-term 3–5 yrs; Long-term >5 yrs)

N010 · Careful here: the machine is never sold to repay the loan. The machine earns the money; you never sell the machine to pay the loan.

> N Hook: "The machine earns the money; you never sell the machine to pay the loan"

N011 · So what actually repays a term loan? Future cash accruals generated by the business.

> G Source of repayment: Future Cash Accruals

N012 · In plain words, cash accruals equal net profit after tax, PAT for short, plus depreciation.

> C Formula: Cash Accruals = Net Profit (PAT) + Depreciation

N013 · Why add depreciation back to net profit? Because depreciation is an accounting expense that lowered profit on paper, yet zero cash actually left the company's bank account.

> B Depreciation = non-cash charge added back to PAT

N014 · One clean reminder for your notebook: cash accruals are strictly net profit plus depreciation—we add term-loan interest back only in the Debt Service Coverage Ratio next class.

> C Caution Card: Cash Accruals = PAT + Depreciation ONLY (Interest added back only in DSCR numerator in next class)

N015 · Let us check Sarang Pumps' own accounts from our Kolhapur file: net profit after tax is one hundred fifty lakh rupees, and depreciation is eighty lakh rupees. What are its annual cash accruals?

> C Sarang Pumps: PAT ₹150 lakh · Depreciation ₹80 lakh · H: 7 s

N016 · Add one hundred fifty and eighty: Sarang Pumps generates two hundred thirty lakh rupees of annual cash accruals to support its business and debt.

> C Calc: 150 + 80 = ₹230 lakh cash accruals

N017 · Now Tejal asks a practical question: building the new shed will take twelve months before a single extra pump rolls out, so can Sarang Pumps start repaying the loan after one year?

> S Tejal asking for 12-month waiting time

N018 · That waiting time before principal repayment begins is called a moratorium, or repayment holiday, covering construction and initial stabilisation.

> C Moratorium (Repayment Holiday) = waiting period before principal instalments begin

N019 · Careful here on a common exam mistake: a moratorium is not a gift of the interest. Moratorium pauses principal, never pauses interest.

> N Hook: "Moratorium pauses principal, never pauses interest"

N020 · Unless interest is separately funded under a special sanction, the borrower must still pay interest every month or quarter during the moratorium period.

> B Principal deferred · Interest serviced as and when due

N021 · Let us test that on Sarang Pumps' eighty lakh rupee shed loan at twelve per cent per annum simple interest during its one-year moratorium. How much interest is due in that year, and how much per month?

> C Desk Sum: ₹80 lakh × 12% p.a. during 1-year moratorium · H: 10 s

N022 · On your basic calculator, type eighty, multiply by twelve, press per cent: that is nine point six zero lakh rupees for the year. Divide by twelve: zero point eight zero lakh rupees, or eighty thousand rupees every month, even while no principal is repaid.

> C Calc: 80 × 12 % = ₹9.60 lakh/yr · 9.60 ÷ 12 = ₹0.80 lakh (₹80,000)/month

N023 · Once the moratorium ends, how can the principal be repaid? Banks match the repayment schedule to the borrower's cash flow.

> M Three Term Loan Repayment Schedules

N024 · The simplest method is equal principal instalments plus interest on the reducing balance, or Equated Monthly Instalments, EMI for short, where every monthly payment is identical.

> C Schedule 1 & 2: Equal principal + reducing interest · EMI / EQI

N025 · When a new project ramps up slowly, banks often use step-up or ballooning instalments—smaller principal payments in early years and larger payments once full production kicks in.

> C Schedule 3: Step-up / Ballooning instalments (lower early, higher later)

N026 · Alongside repayment, the bank takes a margin—the promoter's own contribution—and primary security over the fixed assets, such as a mortgage on the shed and hypothecation of machinery.

> C Margin (promoter's contribution) · Primary security (mortgage of shed + hypothecation of machinery) · Reference Card: RBI Project Finance Directions 2025 Para 13(c) — total tenor including moratorium ≤ 85% of project's economic life.

N027 · Finally, Vaishali reminds Omkar about the bank's own balance sheet: when a bank funds a seven-year term loan using one-year customer deposits, it faces Asset-Liability Mismatch, ALM for short, so long-term pricing and liquidity must be managed carefully.

> C Bank-side risk: Asset-Liability Mismatch (ALM) & interest-rate risk

## 2 · Deferred Payment Guarantees, Instalment by Instalment

N028 · Now Vaishali opens Sarang Pumps' second request. Mr. Mohite wants to import one precision testing machine from Germany costing one hundred lakh rupees.

> S File 2: German machine ₹100 lakh on supplier credit

N029 · Instead of paying all one hundred lakh rupees upfront, the German supplier agrees to take ten per cent down payment today and collect the remaining ninety lakh rupees over three annual instalments—provided Bhima Bank guarantees every instalment.

> M Supplier credit: 10% down + 90% in 3 annual instalments

N030 · That bank promise is called a Deferred Payment Guarantee, DPG for short.

> C Deferred Payment Guarantee (DPG) = non-fund-based financial guarantee securing deferred capital-goods instalments

N031 · Let us pause and ask the single most tested question on this topic: what is the main difference between a direct term loan and a Deferred Payment Guarantee?

> H: 5 s

N032 · Outlay of funds. In a term loan, the bank pays cash out on day one; in a Deferred Payment Guarantee, no cash leaves the bank on day one—it is a non-fund-based contingent liability.

> G Main difference: Outlay of funds (Term Loan = immediate cash out; DPG = non-fund-based initially)

N033 · Omkar looks relieved and says that since no cash leaves today, he can clear it quickly like a routine performance guarantee.

> S Omkar reaching for the short BG stamp

N034 · Vaishali stops his hand. Why does the Reserve Bank of India, RBI for short, require a bank to appraise a Deferred Payment Guarantee with the same rigour as a Term Loan?

> G Reason first: "Why appraise a DPG like a Term Loan?" · H: 5 s

N035 · Because both finance fixed assets over several years, and under RBI's Master Circular on Guarantees and Co-acceptances, if the buyer misses a single instalment, the bank must honour the guarantee immediately without delay or demur.

> C RBI Master Circular 12820 (Paras 2.1.4, 2.5.1, 2.5.7): Same credit appraisal diligence as fund-based Term Loan; immediate payment on invocation

N036 · The moment the buyer defaults, a non-fund guarantee turns into a funded cash outlay. No cash leaves today, full cash leaves on default.

> N Hook: "No cash leaves today, full cash leaves on default"

N037 · Therefore, before issuing a Deferred Payment Guarantee, Bhima Bank must check cash accruals, promoter margin, fixed-asset security, exposure ceilings, and ALM—just like a Term Loan.

> B Full Term Loan appraisal mandatory for every DPG

N038 · Also notice a neat structural feature: unlike a revolving cash-credit limit, the bank's liability under a Deferred Payment Guarantee shrinks step by step as each instalment is paid on time.

> C Reducing liability: shrinks with every paid instalment (normally ≤ 10 yrs per RBI 12820 Para 2.1.3)

N039 · Let us work out Sarang Pumps' German machine instalment by instalment on your basic calculator.

> S Desk whiteboard: ₹100 lakh German machine DPG

N040 · Total machine cost is one hundred lakh rupees. Sarang Pumps pays ten per cent down payment upfront, which is ten lakh rupees, leaving ninety lakh rupees as deferred principal.

> C Cost ₹100L − Down payment 10% (₹10L) = ₹90L deferred principal

N041 · That ninety lakh rupees is payable in three equal annual principal instalments—ninety divided by three is thirty lakh rupees of principal each year—plus ten per cent per annum simple interest on the reducing balance.

> C Principal per year = 90 ÷ 3 = ₹30L · Interest = 10% p.a. simple on reducing balance

N042 · Let us compute Year One together. Outstanding principal at the start of Year One is ninety lakh rupees. Type ninety, multiply by ten, press per cent: Year One interest is nine lakh rupees.

> C Year 1 Interest: 90 × 10 % = ₹9L

N043 · Add thirty lakh rupees of principal and nine lakh rupees of interest: Year One total instalment is thirty-nine lakh rupees, and the remaining principal drops from ninety to sixty lakh rupees.

> C Year 1 Total = 30 + 9 = ₹39L · Remaining principal = ₹60L

N044 · Now you compute Year Two and Year Three, plus the bank's total initial DPG liability covering both principal and interest.

> H: 10 s

N045 · In Year Two, interest is ten per cent of sixty lakh rupees, which is six lakh rupees; add thirty lakh rupees principal to get thirty-six lakh rupees, leaving thirty lakh rupees outstanding.

> C Year 2: 60 × 10 % = ₹6L int + ₹30L prin = ₹36L · Remaining = ₹30L

N046 · In Year Three, interest is ten per cent of thirty lakh rupees, which is three lakh rupees; add thirty lakh rupees principal to get thirty-three lakh rupees, bringing the balance to zero.

> C Year 3: 30 × 10 % = ₹3L int + ₹30L prin = ₹33L · Remaining = ₹0

N047 · Add all three guaranteed instalments: thirty-nine plus thirty-six plus thirty-three equals one hundred eight lakh rupees of total initial DPG liability.

> C Total Initial DPG Liability = 39 + 36 + 33 = ₹108L (Check: ₹90L principal + ₹18L interest = ₹108L)

N048 · Double-check it a second way: total principal is ninety lakh rupees, total interest is nine plus six plus three which is eighteen lakh rupees, and ninety plus eighteen equals one hundred eight lakh rupees.

> G Two-way check confirmed: ₹108 lakh

## 3 · Term Loan Appraisal vs. Project Appraisal Side by Side

N049 · Now Vaishali places Sarang Pumps' folder beside the thick proposal from Varna Paper Mills, which wants forty crore rupees to build a brand-new greenfield paper mill from bare land.

> S Side-by-side folders: Sarang Pumps (existing) vs. Varna Paper Mills (greenfield)

N050 · Both want long-term money, yet bankers use two distinct names for what happens next: Term Loan Appraisal on the left, and Project Appraisal on the right.

> M Two distinct scopes: Term Loan Appraisal vs. Project Appraisal

N051 · Let us name and understand Term Loan Appraisal first. It is used when an existing, running business—like Sarang Pumps—buys an individual fixed asset, such as one shed, one machine, or a delivery van.

> C Term Loan Appraisal = existing operating unit buying a standalone asset

N052 · Why is Term Loan Appraisal narrower in scope? Because the business already exists: its product sells in the market, its factory runs, and its audited balance sheets already prove what the management can do.

> G Reason: Business & market are already proven

N053 · So in Term Loan Appraisal, the banker focuses mainly on the existing firm's historical financials, cash accruals, existing debt level, repayment capacity, and security for the new asset.

> B Focus: Past financials · Cash accruals · Existing leverage · Collateral

N054 · Now look at Varna Paper Mills on the right. There is no existing mill, no past sales ledger, and no proven cash flow—only blueprints and projections.

> S Varna Paper Mills: bare land and blueprints

N055 · Under RBI's Project Finance Directions, twenty twenty-five, a project finance exposure is one where at least fifty-one per cent of repayment must come from the future cash flows of the new project itself.

> C RBI Project Finance Directions 2025 Para 9(m): Project finance = at least 51% repayment from project's own future cash flows

N056 · That is why a greenfield project or a major expansion demands a full Project Appraisal—a three hundred sixty degree feasibility study built on four formal pillars.

> M Four Formal Pillars of Project Appraisal

N057 · Pillar one is Technical Feasibility: does the chosen technology work, is the location right, and are land, power, water, raw materials, and the construction timeline realistic?

> C Pillar 1 — Technical Feasibility: technology, location, utilities, raw materials, schedule · H: 5 s

N058 · Pillar two is Commercial or Market Viability: will customers actually buy the paper at the projected price, what is the demand-supply gap, and how does the project handle break-even and sensitivity shocks?

> C Pillar 2 — Commercial / Market Viability: demand, pricing, competition, break-even, sensitivity · H: 5 s

N059 · Pillar three is Managerial Competence: do the promoters have the integrity, experience, and execution team needed to build and run a forty crore rupee mill?

> C Pillar 3 — Managerial Competence: promoter track record, integrity, execution team · H: 5 s

N060 · Pillar four is Financial and Economic Viability: what is the total Cost of Project, how is it funded between debt and equity, and do ratios like Debt Service Coverage Ratio, Net Present Value, and Internal Rate of Return pass the test?

> C Pillar 4 — Financial & Economic Viability: Cost of Project, Means of Finance, DER, DSCR, NPV, IRR (taught in C16) · H: 5 s

N061 · Notice how examiners test those four pillars: break-even and sensitivity analysis belong to commercial and financial viability, not technical feasibility.

> B Exam caution: Break-even & sensitivity = commercial/financial, not technical

N062 · Hold the contrast in one clean line: existing firm buying one asset means Term Loan Appraisal; brand-new mill from scratch means four-pillar Project Appraisal.

> N Hook: "Existing firm buying one asset: Loan Appraisal; brand-new mill from scratch: four-pillar Project Appraisal"

N063 · Put another way: every Project Appraisal ends in a Term Loan, but not every Term Loan needs a full greenfield Project Appraisal.

> G Summary rule: Every Project Appraisal → Term Loan; not every Term Loan → Project Appraisal

N064 · Quick desk check before our case study: an established bakery with ten years of audited profits wants a twenty-five lakh rupee term loan to buy one new oven. Does it need a full four-pillar greenfield Project Appraisal or a standalone Term Loan Appraisal?

> H: 5 s

N065 · A standalone Term Loan Appraisal, because the bakery's market, technology, and management are already proven—the bank focuses on its cash accruals, leverage, and security.

> G Answer: Standalone Term Loan Appraisal

## 4 · Five-Question Case Study: Panchganga Bank, Sangli

N066 · Let us move forty kilometres east to Panchganga Bank in Sangli, where Senior Credit Manager Shrikant and Credit Analyst Roshni are reviewing two files before lunch.

> S Panchganga Bank, Sangli · Shrikant and Roshni at credit desk

N067 · File One is Koyna Auto Parts, a profitable ten-year-old manufacturer with net profit after tax of fifty-five lakh rupees, depreciation of twenty-five lakh rupees, and existing term-loan interest of twelve lakh rupees.

> C Case File 1 — Koyna Auto Parts: PAT ₹55L · Depreciation ₹25L · Existing TL interest ₹12L

N068 · Koyna Auto Parts wants a Deferred Payment Guarantee to import a two hundred lakh rupee robotic welder on supplier credit: fifteen per cent down payment, with the balance in four equal half-yearly principal instalments and eight per cent per annum simple interest—four per cent per half-year—on the reducing balance.

> C DPG Request: ₹200L welder · 15% down · 4 equal half-yearly principal instalments · 8% p.a. (4% per half-year) simple interest

N069 · File Two is Greenleaf Paper Mills, a brand-new company seeking forty crore rupees of total project funding at a three-to-one debt-to-equity ratio to build a greenfield paper plant.

> C Case File 2 — Greenleaf Paper Mills: ₹40 cr greenfield project · Debt-to-Equity 3:1

N070 · Question one: what are Koyna Auto Parts' annual cash accruals?

> C Case Q1: Compute Koyna Auto Parts' cash accruals · H: 7 s

N071 · Add net profit after tax of fifty-five lakh rupees and depreciation of twenty-five lakh rupees: cash accruals equal eighty lakh rupees. Do not add the twelve lakh rupees of interest—interest enters only in the Debt Service Coverage Ratio next class.

> G Q1 Answer: ₹80 lakh (55 + 25 = 80; ignore ₹12L interest here)

N072 · Question two: on Koyna Auto Parts' two hundred lakh rupee robotic welder with fifteen per cent down payment, what is the deferred principal covered by the DPG, and how much is each of the four half-yearly principal instalments?

> C Case Q2: Deferred principal & each half-yearly principal instalment · H: 10 s

N073 · Type two hundred, multiply by fifteen, press per cent: the down payment is thirty lakh rupees. Subtract thirty from two hundred: deferred principal is one hundred seventy lakh rupees. Divide one hundred seventy by four: each half-yearly principal instalment is forty-two point five zero lakh rupees.

> G Q2 Answer: Deferred principal = ₹170L · Each half-yearly principal = ₹42.50L (170 ÷ 4)

N074 · Question three: what is the total first half-yearly DPG instalment—principal plus four per cent half-yearly interest on the full one hundred seventy lakh rupees?

> C Case Q3: First half-yearly DPG instalment (principal + 4% interest) · H: 10 s

N075 · Type one hundred seventy, multiply by four, press per cent: first half-year interest is six point eight zero lakh rupees. Add forty-two point five zero lakh rupees of principal: the first guaranteed instalment is forty-nine point three zero lakh rupees.

> G Q3 Answer: ₹49.30 lakh (170 × 4 % = ₹6.80L int + ₹42.50L prin)

N076 · Question four: what is the main difference between this DPG and a direct Term Loan, and why must Shrikant appraise it like a Term Loan?

> C Case Q4: Main difference vs. Term Loan & why Term Loan appraisal applies · H: 7 s

N077 · The main difference is outlay of funds—no cash leaves Panchganga Bank on day one. Yet Shrikant must appraise it like a Term Loan because it finances fixed assets over years and devolves into an immediate cash payout if Koyna Auto Parts defaults.

> G Q4 Answer: Outlay of funds; finances fixed assets over years and turns funded on default

N078 · Question five: which of the two borrowers needs a full four-pillar Project Appraisal rather than a Term Loan Appraisal, and in Greenleaf Paper Mills' forty crore rupee project at a three-to-one debt-to-equity ratio, what is the debt and equity split?

> C Case Q5: Project Appraisal vs. Loan Appraisal & 3:1 D:E split on ₹40 cr · H: 10 s

N079 · Greenleaf Paper Mills needs a full four-pillar Project Appraisal because it is a brand-new greenfield factory, whereas Koyna Auto Parts needs a standalone Term Loan Appraisal. With three parts debt and one part equity—four parts total—divide forty crore rupees by four to get ten crore rupees of equity, and multiply by three to get thirty crore rupees of debt.

> G Q5 Answer: Greenleaf = Project Appraisal · Debt = ₹30 cr, Equity = ₹10 cr (30 + 10 = 40; 30 ÷ 10 = 3:1)

## Closing Recall

N080 · Close your notebook for one minute and answer three sharp checks from memory.

> S Quiet recall check

N081 · First: what two items make up cash accruals, and is a financed machine ever sold to repay a term loan?

> H: 8 s

N082 · Net profit after tax plus depreciation—and never, a term loan is repaid from future cash accruals, not from selling the machine.

> G Recall 1: PAT + Depreciation · Repaid from cash accruals, never asset resale

N083 · Second: during a term loan moratorium period, what is deferred and what normally still has to be paid?

> H: 8 s

N084 · Principal repayment is deferred; interest normally still has to be paid as it falls due.

> G Recall 2: Principal deferred · Interest still serviced

N085 · Third: what is the main difference between a Term Loan and a Deferred Payment Guarantee, and what happens to the bank's DPG liability as instalments are paid?

> H: 8 s

N086 · Outlay of funds on day one—and the bank's DPG liability reduces progressively with every instalment paid on schedule.

> G Recall 3: Outlay of funds · Liability reduces with each paid instalment

N087 · Carry this question into our next class: when you do run a full Project Appraisal for that greenfield factory, how do you calculate Cost of Project, Break-Even Point, Debt Service Coverage Ratio, Net Present Value, Internal Rate of Return, and Sensitivity Analysis on the exam calculator?

> C Next-class homework (Plan C15): "When you do run a full Project Appraisal for that greenfield factory, how do you calculate Cost of Project, Break-Even Point, DSCR, NPV, IRR, and Sensitivity Analysis on the exam calculator?"

N088 · Fold away Sarang Pumps' shed and German machine files at our Kolhapur desk, keep your basic calculator within reach, and next time we put that greenfield paper mill through every single project-appraisal number.

> S Kolhapur branch closing lights; end card
