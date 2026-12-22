# C11 · "Four Ways to Size the Limit: Turnover, MPBF, Cash Budget, and Drawing Power" · CLASS EDITION (r1, with cue sheet)

- Status: **c1 (23 Dec 2026)** · Gemini 2 draft following ABM_SCRIPT_RULES.md + model_script_A02.md + story_C.md + C_status.md + gemini_ABM_PLAN_C_r1_part2.md §C11

- Plan: gemini_ABM_PLAN_C_r1_part2.md §C11 + gemini_ABM_DEPTH_C_r1.md §C3.4 + C_status.md + bank.csv C3.4 (62 rows across 10 cycles). Course order: C10 → C11 → C12.

- Syllabus: C3.4 (Assessment of Working Capital — Nayak Committee Turnover Method for MSEs up to ₹5 crore and digital-turnover bank-policy enhancement; Tandon Committee MPBF Methods I, II, and III and Chore Committee adoption of Method II with 1.33:1 Current Ratio; Drawing Power from paid stock less margin plus eligible debtors less margin, and operative limit as lower of Sanctioned Limit and DP; Cash Budget Method for seasonal industries).

- Facts & Proof: from_gemini_ABM_SCRIPT_C11_r1_part2.md, rows cited as [F1]–[F10]. Live RBI sources opened today on rbi.org.in: RBI (Commercial Banks – Credit Facilities) Directions, 2025 (id=13156, para 449), RBI Master Direction – Lending to MSME Sector (id=11060, updated 9 Feb 2026, para 6.1), and RBI MSME FAQs (Id=966, Q.7). Sums: all 10 worked numerical sets (32 arithmetic checks) verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Assessment of Working Capital (RBI MSME Master Direction id=11060 updated Feb 2026 · RBI Credit Facilities Directions 2025 id=13156 · Tandon / Chore / Nayak Frameworks) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings.md.

- Story: Bhima Bank, Kolhapur branch (illustrative), picking up directly from C10's sixty-day cash cycle for Sarang Pumps Private Limited (Shiroli industrial area, run by Mr. Mohite and his daughter Tejal). Branch Manager Vaishali, new Credit Officer Omkar, and Field Officer Faizan size working capital limits across four real desks: a small Shiroli foundry supplier under the Nayak Turnover Method, Sarang Pumps under Tandon Methods I and II plus monthly Drawing Power, and Panchganga Sugar Mills under the Cash Budget Method. Case study near the end uses fresh faces at Purna Bank's Akola branch: Branch Manager Archana, Credit Officer Prasad, and borrower Vidarbha Agro Tools Private Limited run by Mr. Deshmukh. All names and situations illustrative.

- Confusion points (spoon-fed): (a) Nayak Committee 25% is total working capital need, split into 20% bank finance and 5% borrower margin — the bank does not finance 25% (N016–N020); (b) Tandon Method I takes 25% of Working Capital Gap as minimum NWC, whereas Tandon Method II takes 25% of Total Current Assets — shown on the exact same figures (N038–N049); (c) Drawing Power always subtracts unpaid Sundry Creditors from Total Stock first to get Paid Stock before applying stock margin, and removes overdue debtors beyond the allowed age before applying debtor margin (N062–N072); (d) When Drawing Power exceeds the Sanctioned Limit, the operative drawing limit is capped at the lower of the two (N073–N081); (e) Cash Budget "75% of peak deficit" is class talk / bank policy only, placed on a card and never called an RBI rule (N086–N091).

- Memory hooks (4, all original to this lesson): (1) "Twenty-five is the whole pot; twenty from the bank, five from the owner" (N018); (2) "Method One taxes the gap; Method Two taxes every current rupee" (N047); (3) "Unpaid stock belongs to the supplier; overdue bills belong to the doubt pile" (N066); (4) "Limit is the ceiling, Drawing Power is the floor; the account stops at whichever sits lower" (N074).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (RBI, MSME, MSE, MPBF, NWC, WCG, TCA, OCL, DP, IBA); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits). Indian rupee phrasing throughout ("forty-five lakh rupees"). "per cent" in two words throughout.

- Not in this video: IT and software working capital norms, Loan System for Delivery of Bank Credit, and CMA forms in detail (taught next class, C12).

- Length: ~4,110 spoken words, 118 lines, ~31 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C11_r1_part2.md) accompanies this script with the script_check.py PASS output, verified Facts table with live RBI quotes, full bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Nayak 25 = 20 + 5 Pot · Tandon Method I vs Method II Side-by-Side Ledger · Drawing Power Funnel (Paid Stock + Eligible Debtors vs Sanctioned Limit) · Seasonal Cash Budget Peak-Deficit Bar Chart.

## Warm-up

N001 · At Bhima Bank's Kolhapur branch, the morning bell has barely rung when Tejal from Sarang Pumps sets two folders on Omkar's desk and asks a blunt question: last time we found our operating cycle needs cash for sixty days, so how much bank limit will you actually sanction?

> 1 S: title card "Four Ways to Size the Limit" · subtitle "CAIIB Advanced Bank Management · Module C · May / June 2027"

N002 · That was our exact homework question from the previous class: once a branch knows how much working capital a business needs, how do banks work out the Maximum Permissible Bank Finance, MPBF for short, using the Turnover, Tandon, and Cash Budget methods?

> 1 C: "C10 Homework: Operating cycle tells you total need → C11 methods tell you how much the bank will fund"

N003 · The short answer is that banks never fund a business's entire working capital out of depositor money; every method splits the need between the borrower's own long-term stake and the bank's credit limit, and then checks the monthly stock statement before letting a single rupee leave the counter.

> 1 N: "Rule behind every method: Borrower brings margin (NWC) + Bank funds the balance"

N004 · Pull your chair up to Omkar's desk in Kolhapur and keep your basic calculator beside your notebook. Today we turn a borrower's sales plan, balance sheet, and monthly stock sheet into an exact rupee limit you can defend before any sanctioning committee.

> 1 C: "Allowed exam calculator: + − × ÷ % √ · 12 digits · no brackets · no x²"

N005 · By the time we wrap up, you will compute working capital limits under the Nayak Turnover method, compare Tandon Method One and Method Two on the same balance sheet, calculate monthly Drawing Power without tripping over unpaid creditors, and spot the peak deficit month in a seasonal Cash Budget.

> 1 M: "Four Tools Today: 1. Nayak Turnover (MSE) → 2. Tandon MPBF I & II → 3. Drawing Power → 4. Cash Budget"

N006 · Branch Manager Vaishali walks over with three files from the Shiroli industrial area and says that one size never fits every borrower: a small foundry, a mid-sized pump maker, and a seasonal sugar mill each need a different yardstick.

> 1 S: Vaishali, Omkar, and Faizan at Bhima Bank Kolhapur with three borrower files

## Chapter 1 · The Turnover Method for Small Units

N007 · Vaishali hands Omkar the thinnest file first: Kolhapur Foundry Works, a small casting supplier to Sarang Pumps that wants a fresh Cash Credit limit.

> 1 S: thin file labelled "Kolhapur Foundry Works (MSE)" on Omkar's desk

N008 · Omkar asks why they should not build a full balance-sheet working capital gap sheet for this tiny workshop. Vaishali explains that a small workshop rarely keeps detailed monthly stock-holding schedules, so asking for corporate-grade projections only delays credit.

> 1 N: "Why Turnover Method exists: fast, transparent assessment for small units without heavy balance-sheet paperwork"

N009 · Under the Reserve Bank of India, RBI for short, guidelines for Micro and Small Enterprises, MSE for short, banks follow the Nayak Committee Turnover Method for fund-based working capital limits up to five crore rupees from the banking system.

> 1 C: "RBI MSME Master Direction (id=11060, para 6.1) & RBI MSME FAQs (Q.7): Nayak Committee Turnover Method for MSE limits up to ₹5 crore"

N010 · The logic behind the Nayak Committee numbers is remarkably simple: it assumes a typical small unit turns its working capital around four times a year, which means roughly ninety days of sales sit tied up in stock and receivables at any time.

> 1 N: "Operating assumption: 90-day cycle = 4 turns per year = 25% of annual sales tied up as working capital"

N011 · One fourth of a year is twenty-five per cent. So the Nayak method sets the unit's total working capital requirement at twenty-five per cent of its projected annual turnover.

> 1 C: "Total Working Capital Need = 25% of Projected Annual Turnover"

N012 · Now comes the split between the borrower and the bank. The borrower must bring at least five per cent of projected annual turnover from long-term sources as Net Working Capital, NWC for short, and the bank provides a minimum of twenty per cent of projected annual turnover.

> 1 C: "Nayak Split: 25% Total WC = 20% Bank Finance (minimum) + 5% Borrower Margin (NWC)"

N013 · Let us pause and test that split on Kolhapur Foundry Works. The proprietor submits a projected annual turnover of four hundred lakh rupees, which is four crore rupees, backed by last year's sales and confirmed pump-casting orders.

> 1 B: "Teacher Sum 1A · Kolhapur Foundry Works · Projected Turnover = ₹400 lakh"

N014 · First, find the total working capital need: multiply four hundred by twenty-five per cent. Four hundred times twenty-five per cent gives one hundred lakh rupees.

> 1 B: "Total WC (25%) = 400 × 25% = ₹100 lakh"

N015 · Second, find the minimum bank finance: multiply four hundred by twenty per cent. Four hundred times twenty per cent gives eighty lakh rupees.

> 1 B: "Bank Finance (20%) = 400 × 20% = ₹80 lakh"

N016 · Third, find the borrower's required margin: multiply four hundred by five per cent, which gives twenty lakh rupees. Check the sum: eighty plus twenty equals one hundred lakh rupees.

> 1 B: "Borrower Margin (5%) = 400 × 5% = ₹20 lakh · Check: 80 + 20 = 100"

N017 · Watch out for a classic exam slip right here. Many candidates see twenty-five per cent in the Nayak formula and accidentally sanction twenty-five per cent of turnover as the bank loan.

> 1 G: "Common mistake: sanctioning 25% as bank loan instead of 20%"

N018 · Keep this one-line hook in your head: twenty-five is the whole pot; twenty from the bank, five from the owner.

> 1 C: "Hook 1: 25% is the whole pot — 20% Bank + 5% Owner"

N019 · What if the small unit's owner already brings more than five per cent as actual Net Working Capital, say twenty-six lakh rupees? In practice, if actual margin is higher than the minimum five per cent, the bank checks its policy and does not force extra borrowing beyond genuine need, while if actual margin is below five per cent, the owner must bring in the shortfall.

> 1 N: "If actual NWC < 5% of turnover → borrower must bring shortfall · If actual NWC > 5% → bank funds genuine balance"

N020 · Now check what happens when a small borrower receives a share of its sales through digital payments like Unified Payments Interface or bank transfers instead of cash.

> 1 S: Faizan showing Kolhapur Foundry Works' GST and digital bank receipts to Omkar

N021 · While RBI's live Master Direction on Micro, Small and Medium Enterprises sets the twenty per cent Nayak floor up to five crore rupees, the Indian Banks' Association, IBA for short, and individual bank MSME policies go a step further to reward digital receipts.

> 1 C: "Digital Turnover Enhancement (IBA advisory / Bank MSME Policies — not in RBI Master Direction 11060): up to 30% bank finance on digital portion of projected turnover"

N022 · Under that IBA and bank-policy enhancement, on the digital portion of projected annual turnover, banks may assess working capital limits up to thirty per cent instead of twenty per cent, because digital credits leave a clean, verifiable cash trail in the borrower's bank account.

> 1 N: "Why higher limit for digital sales? Bank statements verify real sales flow directly, lowering diversion risk"

N023 · Let us see the difference on Kolhapur Foundry Works' same four hundred lakh rupees of projected sales. Suppose two hundred fifty lakh rupees are non-digital sales and one hundred fifty lakh rupees are digital sales.

> 1 B: "Teacher Sum 1B · Total ₹400L = ₹250L Non-Digital + ₹150L Digital"

N024 · On the non-digital portion of two hundred fifty lakh rupees, take twenty per cent: two hundred fifty times twenty per cent gives fifty lakh rupees.

> 1 B: "Non-Digital Bank Limit = 250 × 20% = ₹50 lakh"

N025 · On the digital portion of one hundred fifty lakh rupees, take thirty per cent: one hundred fifty times thirty per cent gives forty-five lakh rupees.

> 1 B: "Digital Bank Limit = 150 × 30% = ₹45 lakh"

N026 · Add the two pieces together: fifty plus forty-five gives ninety-five lakh rupees, which is fifteen lakh rupees more than the plain eighty lakh rupees limit.

> 1 B: "Total Bank Limit = 50 + 45 = ₹95 lakh (+₹15 lakh for digital sales)"

N027 · Notice why that distinction matters in the exam hall: know the twenty per cent and five per cent Nayak split up to five crore rupees under RBI guidelines, and also know the thirty per cent digital-portion bank-policy figure when a question specifically asks about digital mode turnover.

> 1 C: "Exam clarity: Standard Nayak = 25% WC (20% Bank + 5% Margin) up to ₹5 Cr · Digital portion (IBA / bank policy) = up to 30% Bank"

N028 · Your turn at the calculator. A small valve maker in Kolhapur projects annual sales of three hundred lakh rupees, all non-digital, and asks for a Cash Credit limit under the Nayak method. Work out the total working capital need, the minimum bank finance, and the borrower's margin.

> 1 C: "Learner Sum 1 · Projected Turnover = ₹300 lakh (non-digital) · Find Total WC (25%), Bank Finance (20%), Margin (5%)" · H: 10 s

N029 · Let us check your keys: three hundred times twenty-five per cent gives seventy-five lakh rupees of total working capital need.

> 1 B: "300 × 25% = ₹75 lakh (Total WC)"

N030 · Three hundred times twenty per cent gives sixty lakh rupees of minimum bank finance, and three hundred times five per cent gives fifteen lakh rupees of borrower margin. Check: sixty plus fifteen equals seventy-five lakh rupees.

> 1 B: "Bank = 300 × 20% = ₹60 lakh · Margin = 300 × 5% = ₹15 lakh · Check: 60 + 15 = 75"

## Chapter 2 · Tandon Committee MPBF Methods One, Two, and Three

N031 · Vaishali now pushes Sarang Pumps' thick balance-sheet file across the desk. Sarang Pumps projects twenty crore rupees of annual sales and needs a working capital limit well above five crore rupees, or wants a proper balance-sheet appraisal rather than a flat turnover percentage.

> 1 S: Sarang Pumps balance-sheet folder open beside Omkar's calculator

N032 · Why did the Tandon Committee design a balance-sheet method in the first place? Because back in the nineteen seventies, large companies used to borrow short-term bank money to fund almost all their current assets, leaving banks exposed whenever sales slowed down.

> 1 N: "Why Tandon Committee (1974–75)? To stop over-reliance on bank credit and enforce long-term owner stake (NWC)"

N033 · Every Tandon calculation starts with one single subtraction: Total Current Assets, TCA for short, minus Other Current Liabilities, OCL for short.

> 1 C: "Step 1: Working Capital Gap (WCG) = Total Current Assets (TCA) − Other Current Liabilities (OCL)"

N034 · Be careful what goes into Other Current Liabilities. It includes trade creditors, unpaid wages, tax provisions, and short-term liabilities other than bank working capital borrowing. Never subtract the bank's own Cash Credit limit inside OCL, because bank finance is the very number we are trying to find.

> 1 G: "OCL = Current Liabilities EXCLUDING bank working capital borrowing"

N035 · The result of TCA minus OCL is called the Working Capital Gap, WCG for short. It is the exact pile of current assets left unfunded after suppliers and other non-bank short-term creditors have played their part.

> 1 N: "WCG = Current Assets still needing funding from either Owner (NWC) or Bank (MPBF)"

N036 · Now watch how Tandon Method One and Tandon Method Two divide that single Working Capital Gap differently. We will run both methods on Sarang Pumps' identical projected numbers so you can see every rupee move.

> 1 S: two parallel columns drawn on Omkar's notepad — Method I on the left, Method II on the right

N037 · From Sarang Pumps' cleaned banker figures, projected Total Current Assets stand at four hundred lakh rupees, and Other Current Liabilities excluding bank borrowing stand at one hundred twenty lakh rupees.

> 1 B: "Teacher Sum 2 · Sarang Pumps · TCA = ₹400 lakh · OCL = ₹120 lakh"

N038 · Step one is identical for both methods: subtract one hundred twenty from four hundred. Four hundred minus one hundred twenty gives a Working Capital Gap of two hundred eighty lakh rupees.

> 1 B: "WCG = 400 − 120 = ₹280 lakh"

N039 · Now look at Tandon Method One on the left column. Under Method One, the borrower must bring at least twenty-five per cent of the Working Capital Gap from long-term funds as Net Working Capital, and the bank funds the remaining seventy-five per cent of the gap.

> 1 C: "Tandon Method I: Min NWC = 25% of WCG → MPBF = 75% of WCG (Min Current Ratio ≈ 1.17:1)"

N040 · Press the keys for Sarang Pumps under Method One: two hundred eighty times twenty-five per cent gives seventy lakh rupees of minimum Net Working Capital.

> 1 B: "Method I Min NWC = 280 × 25% = ₹70 lakh"

N041 · Subtract seventy from two hundred eighty: two hundred eighty minus seventy gives a Maximum Permissible Bank Finance of two hundred ten lakh rupees. Quick double-check: two hundred eighty times seventy-five per cent also gives two hundred ten lakh rupees.

> 1 B: "Method I MPBF = 280 − 70 = ₹210 lakh · Check: 280 × 0.75 = 210"

N042 · Check the resulting Current Ratio under Method One: Total Current Assets are four hundred lakh rupees, and total current liabilities are OCL of one hundred twenty plus bank finance of two hundred ten, which equals three hundred thirty lakh rupees. Four hundred divided by three hundred thirty gives one point two one, safely above Method One's floor of one point one seven.

> 1 B: "Method I Current Ratio = 400 ÷ (120 + 210) = 400 ÷ 330 = 1.21 : 1 (≥ 1.17)"

N043 · Now shift your eyes to Tandon Method Two on the right column, using the very same four hundred lakh rupees of Total Current Assets and one hundred twenty lakh rupees of OCL.

> 1 B: "Same data for Method II: TCA = ₹400 lakh · OCL = ₹120 lakh · WCG = ₹280 lakh"

N044 · Under Tandon Method Two, the Chore Committee's standard rule for larger corporate borrowers, the borrower must bring at least twenty-five per cent of Total Current Assets from long-term funds, not twenty-five per cent of the gap.

> 1 C: "Tandon Method II (Chore Committee standard): Min NWC = 25% of TCA → MPBF = WCG − 25% of TCA (Min Current Ratio = 1.33:1)"

N045 · Press the keys for Sarang Pumps under Method Two: take twenty-five per cent of four hundred lakh rupees. Four hundred times twenty-five per cent gives one hundred lakh rupees of minimum Net Working Capital.

> 1 B: "Method II Min NWC = 400 × 25% = ₹100 lakh"

N046 · Now subtract that one hundred lakh rupees from the Working Capital Gap of two hundred eighty lakh rupees: two hundred eighty minus one hundred gives a Maximum Permissible Bank Finance of one hundred eighty lakh rupees. Shortcut check: seventy-five per cent of four hundred is three hundred, minus one hundred twenty OCL also gives one hundred eighty lakh rupees.

> 1 B: "Method II MPBF = 280 − 100 = ₹180 lakh · Check: (0.75 × 400) − 120 = 300 − 120 = 180"

N047 · Compare the two answers side by side: Method One gave two hundred ten lakh rupees, while Method Two gave one hundred eighty lakh rupees — thirty lakh rupees less. Keep this hook sharp: Method One taxes the gap; Method Two taxes every current rupee.

> 1 C: "Hook 2: Method I = 25% of WCG (₹70L → MPBF ₹210L) · Method II = 25% of TCA (₹100L → MPBF ₹180L)"

N048 · And check the Current Ratio under Method Two: Total Current Assets are four hundred lakh rupees, divided by OCL of one hundred twenty plus MPBF of one hundred eighty, which is three hundred lakh rupees. Four hundred divided by three hundred equals one point three three — the famous one point three three benchmark every banker knows.

> 1 B: "Method II Current Ratio = 400 ÷ (120 + 180) = 400 ÷ 300 = 1.33 : 1"

N049 · One quick reality check before we leave Sarang Pumps' balance sheet: suppose Tejal's actual Net Working Capital is only eighty lakh rupees, while Method Two asks for one hundred lakh rupees. Then Sarang Pumps has a Net Working Capital shortfall of twenty lakh rupees that the promoters must bring in from long-term funds.

> 1 N: "Shortfall rule: Required NWC ₹100L − Actual NWC ₹80L = ₹20L shortfall to be infused by promoters"

N050 · And what if the borrower is cash-rich and already holds actual Net Working Capital of one hundred ten lakh rupees, which is higher than the required one hundred lakh rupees? Then you always deduct the higher of required NWC or actual NWC from the Working Capital Gap: two hundred eighty minus one hundred ten leaves one hundred seventy lakh rupees of MPBF.

> 1 C: "Actual NWC > Min NWC rule: MPBF = WCG − Higher of (Min NWC, Actual NWC) · Here 280 − 110 = ₹170 lakh"

N051 · One last conceptual line on Tandon Method Three, which shows up in multiple-choice questions: under Method Three, the borrower had to fund one hundred per cent of Core Current Assets — the permanent minimum stock a factory can never drop below — plus twenty-five per cent of the remaining current assets. RBI never implemented Method Three because it was too harsh on Indian industry.

> 1 C: "Tandon Method III (MCQ fact): 100% of Core Current Assets + 25% of remaining CA → never implemented by RBI"

N052 · Let us check your calculator speed on Tandon Method One and Method Two side by side. A Kolhapur casting unit projects Total Current Assets of two hundred lakh rupees and Other Current Liabilities of sixty lakh rupees. Find the Working Capital Gap, MPBF under Method One, and MPBF under Method Two.

> 1 C: "Learner Sum 2 · TCA = ₹200L · OCL = ₹60L · Find WCG, Method I MPBF, Method II MPBF, and Method II Current Ratio" · H: 10 s

N053 · Walk through the keys step by step. First, two hundred minus sixty gives a Working Capital Gap of one hundred forty lakh rupees.

> 1 B: "WCG = 200 − 60 = ₹140 lakh"

N054 · Under Method One, twenty-five per cent of one hundred forty is thirty-five lakh rupees, so one hundred forty minus thirty-five gives an MPBF of one hundred five lakh rupees.

> 1 B: "Method I: Min NWC = 140 × 25% = ₹35L → MPBF = 140 − 35 = ₹105 lakh"

N055 · Under Method Two, twenty-five per cent of Total Current Assets of two hundred is fifty lakh rupees, so one hundred forty minus fifty gives an MPBF of ninety lakh rupees.

> 1 B: "Method II: Min NWC = 200 × 25% = ₹50L → MPBF = 140 − 50 = ₹90 lakh"

N056 · Check the resulting Current Ratio under Method Two: two hundred divided by sixty plus ninety, which is one hundred fifty, gives one point three three.

> 1 B: "Method II CR = 200 ÷ (60 + 90) = 200 ÷ 150 = 1.33 : 1"

## Chapter 3 · Drawing Power and the Operative Limit

N057 · Fast forward two weeks at Bhima Bank Kolhapur. The sanctioning committee approves a Cash Credit limit of one hundred fifty lakh rupees for Sarang Pumps. Omkar asks Vaishali if Tejal can immediately withdraw the full one hundred fifty lakh rupees tomorrow morning.

> 1 S: sanctioned Cash Credit limit letter "₹150 lakh" on Omkar's desk

N058 · Vaishali shakes her head and calls in Field Officer Faizan, who has just returned from the Shiroli factory godown with Sarang Pumps' monthly stock and book-debt statement.

> 1 S: Faizan handing over the signed monthly Stock & Receivables Statement

N059 · Why can a borrower not draw the full sanctioned limit blindly every month? Because a Cash Credit limit is a revolving ceiling set once a year, whereas the actual security sitting in the godown — stock and receivables — rises and falls every single month.

> 1 N: "Sanctioned Limit = annual ceiling · Drawing Power (DP) = monthly value of eligible security after margin"

N060 · So every month, the credit officer calculates Drawing Power, DP for short, from two pools: paid stock and eligible debtors.

> 1 C: "Drawing Power = Paid Stock × (1 − Stock Margin) + Eligible Debtors × (1 − Debtor Margin)"

N061 · Why do we say paid stock and not total stock? Imagine Sarang Pumps has one hundred forty lakh rupees of raw materials and finished pumps in its godown, but still owes suppliers forty lakh rupees for part of that very stock.

> 1 S: godown stack split into ₹100L paid stock (green) and ₹40L unpaid supplier stock (red)

N062 · If the bank lent against that unpaid forty lakh rupees of stock, the bank would be lending against goods already financed by trade creditors — double financing on the same iron and copper.

> 1 N: "Never finance unpaid stock: Paid Stock = Total Stock − Sundry Creditors"

N063 · The same caution applies to debtors. Suppose Sarang Pumps reports total book debts of one hundred ten lakh rupees, but Faizan's ageing sheet shows thirty lakh rupees of bills that are older than ninety days — past the allowed cover period in the sanction letter.

> 1 N: "Eligible Debtors = Total Debtors − Overdue Debtors beyond allowed age (e.g., > 90 days)"

N064 · Bills sitting unpaid past ninety days may be disputed or turning bad, so the bank strips them out before applying the debtor margin.

> 1 G: "Remove unpaid creditors from stock; remove overdue bills from debtors BEFORE applying margins"

N065 · Remember this hook for every Drawing Power table: unpaid stock belongs to the supplier; overdue bills belong to the doubt pile.

> 1 C: "Hook 3: Unpaid stock → supplier's · Overdue debtors → doubt pile · Remove both FIRST"

N066 · Let us calculate Sarang Pumps' exact Drawing Power on your calculator. Total stock is one hundred forty lakh rupees, sundry creditors are forty lakh rupees, and the stock margin is twenty-five per cent.

> 1 B: "Teacher Sum 3 · Stock = ₹140L · Creditors = ₹40L · Stock Margin = 25%"

N067 · Step one: subtract creditors from stock. One hundred forty minus forty gives paid stock of one hundred lakh rupees.

> 1 B: "Paid Stock = 140 − 40 = ₹100 lakh"

N068 · Step two: deduct the twenty-five per cent stock margin, which leaves seventy-five per cent as the advance value. One hundred times zero point seven five gives seventy-five lakh rupees.

> 1 B: "Advance value of Paid Stock = 100 × 0.75 = ₹75 lakh"

N069 · Step three: turn to debtors. Total debtors are one hundred ten lakh rupees, overdue bills beyond ninety days are thirty lakh rupees, and the debtor margin is forty per cent. Subtract thirty from one hundred ten to get eligible debtors of eighty lakh rupees.

> 1 B: "Eligible Debtors = 110 − 30 = ₹80 lakh · Debtor Margin = 40%"

N070 · Step four: deduct the forty per cent debtor margin, leaving sixty per cent as the advance value. Eighty times zero point six zero gives forty-eight lakh rupees.

> 1 B: "Advance value of Eligible Debtors = 80 × 0.60 = ₹48 lakh"

N071 · Step five: add the two advance values together. Seventy-five plus forty-eight gives a total Drawing Power of one hundred twenty-three lakh rupees.

> 1 B: "Total Drawing Power = 75 + 48 = ₹123 lakh"

N072 · Now comes the final gate that trips up rushed candidates. Sarang Pumps has a sanctioned Cash Credit limit of one hundred fifty lakh rupees, and this month's Drawing Power is one hundred twenty-three lakh rupees. How much can Tejal actually draw?

> 1 C: "Sanctioned Limit = ₹150L vs Drawing Power = ₹123L → Operative Limit = ?" · H: 5 s

N073 · One hundred twenty-three lakh rupees — the lower of the two. And what if next month business booms, stock rises, and Drawing Power climbs to one hundred sixty-five lakh rupees? Still the lower of the two: Tejal stops at the sanctioned limit of one hundred fifty lakh rupees.

> 1 B: "Operative Limit = LOWER of Sanctioned Limit and Drawing Power"

N074 · Hold this fourth hook steady at the counter: limit is the ceiling, Drawing Power is the floor; the account stops at whichever sits lower.

> 1 C: "Hook 4: Limit is the ceiling, DP is the floor — account stops at whichever sits lower"

N075 · Your turn on Drawing Power, with a twist at the end. A Kolhapur fastener maker has a sanctioned limit of ninety lakh rupees. Its monthly statement shows stock of one hundred lakh rupees, sundry creditors of twenty lakh rupees with a twenty-five per cent stock margin, and total debtors of seventy lakh rupees of which ten lakh rupees are older than ninety days, with a forty per cent debtor margin. Find the Drawing Power and the operative limit.

> 1 C: "Learner Sum 3 · Limit ₹90L · Stock ₹100L (Cred ₹20L, 25% margin) · Debtors ₹70L (>90d ₹10L, 40% margin) · Find DP & Operative Limit" · H: 10 s

N076 · Let us check each step. First, paid stock is one hundred minus twenty, which is eighty lakh rupees.

> 1 B: "Paid Stock = 100 − 20 = ₹80 lakh"

N077 · Second, eighty times zero point seven five gives sixty lakh rupees of advance value on stock.

> 1 B: "Stock Advance Value = 80 × 0.75 = ₹60 lakh"

N078 · Third, eligible debtors are seventy minus ten, which is sixty lakh rupees. Multiply sixty by zero point six zero to get thirty-six lakh rupees of advance value on debtors.

> 1 B: "Eligible Debtors = 70 − 10 = ₹60L → 60 × 0.60 = ₹36 lakh"

N079 · Fourth, add sixty plus thirty-six to get a Drawing Power of ninety-six lakh rupees.

> 1 B: "Total DP = 60 + 36 = ₹96 lakh"

N080 · Finally, compare Drawing Power of ninety-six lakh rupees with the sanctioned limit of ninety lakh rupees. Because the operative limit is always the lower of the two, the borrower can draw only ninety lakh rupees, not ninety-six lakh rupees.

> 1 B: "Operative Limit = lower of ₹90L and ₹96L = ₹90 lakh"

## Chapter 4 · The Cash Budget Method for Seasonal Businesses

N081 · Vaishali now opens the third and final file on Omkar's desk: Panchganga Sugar Mills, right outside Kolhapur.

> 1 S: file labelled "Panchganga Sugar Mills — Seasonal Cash Budget"

N082 · Omkar looks puzzled and asks why they cannot just use Tandon Method Two on the mill's March balance sheet. Vaishali smiles and asks what a sugar mill's godown looks like in December versus August.

> 1 N: "Why balance-sheet methods fail seasonal units: stock & cash swings hugely month by month"

N083 · A sugar mill crushes cane for four or five peak months, pays farmers upfront, piles up sugar bags, and then sells that sugar slowly over the rest of the year. A single March balance sheet snapshot either hides the December peak or overstates the August trough.

> 1 C: "Cash Budget Method used for: Sugar, Tea, Cotton/Agro-processing, Construction, Contracting, Software/IT"

N084 · That is why banks use the Cash Budget Method for seasonal industries like sugar and tea, as well as construction, contracting, and project-driven software firms. Instead of a static balance sheet, the borrower submits a month-by-month statement of projected cash receipts and cash payments.

> 1 N: "Monthly Cash Budget: Cash Inflows (Receipts) vs Cash Outflows (Payments) → Monthly Surplus or Deficit"

N085 · In months where cash payments exceed cash receipts, there is a cash deficit — the borrower needs bank support. In months where receipts exceed payments, there is a cash surplus — the borrower pays the Cash Credit account back down.

> 1 B: "Deficit = Payments − Receipts (when Payments > Receipts) · Surplus = Receipts − Payments"

N086 · The highest monthly cash deficit across the entire year — the peak deficit month — reveals the maximum working capital gap the business will face, and the bank sizes the working capital limit from that peak deficit after applying its Board-approved margin policy.

> 1 C: "Peak Monthly Deficit sets peak WC need · Note (class talk, not an RBI rule): some courses quote 75% bank finance / 25% margin on peak deficit per bank policy"

N087 · Let us read Panchganga Sugar Mills' three-month crushing-season cash budget on the board. In November, receipts are forty lakh rupees and payments are ninety lakh rupees, leaving a deficit of fifty lakh rupees.

> 1 B: "Teacher Sum 4 · Panchganga Sugar Mills · Nov: Receipts ₹40L, Payments ₹90L → Deficit ₹50L"

N088 · In December, cane arrivals peak: receipts are fifty-five lakh rupees and payments jump to one hundred thirty-five lakh rupees. Subtract fifty-five from one hundred thirty-five to get a deficit of eighty lakh rupees.

> 1 B: "Dec: Receipts ₹55L, Payments ₹135L → Deficit ₹80L (PEAK)"

N089 · In January, sugar dispatches pick up: receipts are one hundred ten lakh rupees and payments are ninety-five lakh rupees, creating a cash surplus of fifteen lakh rupees that flows back to reduce the bank balance.

> 1 B: "Jan: Receipts ₹110L, Payments ₹95L → Surplus ₹15L"

N090 · Across these three months, December is the peak deficit month, with a peak cash deficit of eighty lakh rupees. That eighty lakh rupees peak deficit — not the November figure and not a three-month average — anchors the bank's working capital limit assessment.

> 1 G: "Peak month = December · Peak cash deficit = ₹80 lakh"

N091 · Try one quick Cash Budget check yourself. A tea-processing unit submits its spring cash budget: in April, receipts are thirty lakh rupees and payments are seventy-five lakh rupees; in May, receipts are forty-five lakh rupees and payments are one hundred ten lakh rupees; in June, receipts are ninety lakh rupees and payments are eighty lakh rupees. Which month sets the peak working capital need, and what is the peak cash deficit?

> 1 C: "Learner Sum 4 · Apr (30 / 75) · May (45 / 110) · Jun (90 / 80) · Find peak month & peak deficit" · H: 10 s

N092 · Check each month: April has a deficit of seventy-five minus thirty, which is forty-five lakh rupees.

> 1 B: "April deficit = 75 − 30 = ₹45 lakh"

N093 · May has a deficit of one hundred ten minus forty-five, which is sixty-five lakh rupees. June turns positive with a surplus of ninety minus eighty, or ten lakh rupees.

> 1 B: "May deficit = 110 − 45 = ₹65 lakh (PEAK) · June surplus = 90 − 80 = ₹10 lakh"

N094 · So May is the peak month, and the peak cash deficit is sixty-five lakh rupees.

> 1 B: "Answer: May · Peak Cash Deficit = ₹65 lakh"

## Chapter 5 · Fresh Five-Question Case Study

N095 · Now step away from Kolhapur and walk into a completely fresh branch for a five-question exam-style case study: Purna Bank's Akola branch.

> 1 S: Purna Bank, Akola branch — Branch Manager Archana and Credit Officer Prasad reviewing a file

N096 · Branch Manager Archana hands Credit Officer Prasad the renewal file of Vidarbha Agro Tools Private Limited, run by Mr. Deshmukh. Keep your basic calculator beside you — we will solve all five questions one by one.

> 1 C: "Case: Vidarbha Agro Tools Pvt. Ltd. (Purna Bank, Akola) · TCA ₹300L · OCL ₹80L · Existing NWC ₹60L"

N097 · Here are Mr. Deshmukh's projected balance-sheet figures: Total Current Assets are three hundred lakh rupees, Other Current Liabilities excluding bank borrowing are eighty lakh rupees, and Existing Net Working Capital is sixty lakh rupees.

> 1 B: "Balance Sheet Data: TCA = ₹300L · OCL = ₹80L · Existing NWC = ₹60L"

N098 · Question one: what is the Working Capital Gap for Vidarbha Agro Tools?

> 1 C: "Q1: Find Working Capital Gap (WCG = TCA − OCL)" · H: 7 s

N099 · Subtract eighty from three hundred: three hundred minus eighty equals two hundred twenty lakh rupees.

> 1 B: "Q1 Answer: WCG = 300 − 80 = ₹220 lakh"

N100 · Question two: compute the Maximum Permissible Bank Finance under Tandon Method One.

> 1 C: "Q2: Find MPBF under Tandon Method I (75% of WCG)" · H: 10 s

N101 · Twenty-five per cent of two hundred twenty is fifty-five lakh rupees. Subtract fifty-five from two hundred twenty, or multiply two hundred twenty by zero point seven five: you get one hundred sixty-five lakh rupees.

> 1 B: "Q2 Answer: Method I MPBF = 220 − 55 = ₹165 lakh"

N102 · Question three: compute the Maximum Permissible Bank Finance under Tandon Method Two, and check whether Mr. Deshmukh has a Net Working Capital shortfall.

> 1 C: "Q3: Find MPBF under Tandon Method II (WCG − 25% of TCA) & check NWC shortfall vs Existing ₹60L" · H: 10 s

N103 · Under Method Two, minimum Net Working Capital is twenty-five per cent of Total Current Assets: three hundred times twenty-five per cent equals seventy-five lakh rupees.

> 1 B: "Method II Min NWC = 300 × 25% = ₹75 lakh"

N104 · Subtract seventy-five from the Working Capital Gap of two hundred twenty: two hundred twenty minus seventy-five gives an MPBF of one hundred forty-five lakh rupees. And because existing NWC is only sixty lakh rupees against the required seventy-five lakh rupees, Mr. Deshmukh must bring in fifteen lakh rupees of additional long-term funds.

> 1 B: "Q3 Answer: Method II MPBF = 220 − 75 = ₹145 lakh · NWC Shortfall = 75 − 60 = ₹15 lakh"

N105 · Now Prasad opens Mr. Deshmukh's latest monthly stock statement against a sanctioned Cash Credit limit of one hundred forty lakh rupees. Total stock is one hundred sixty lakh rupees with sundry creditors of forty lakh rupees and a twenty-five per cent stock margin. Total debtors are ninety-five lakh rupees, of which fifteen lakh rupees are older than ninety days, with a forty per cent debtor margin.

> 1 C: "Monthly Statement: Limit ₹140L · Stock ₹160L (Cred ₹40L, 25% margin) · Debtors ₹95L (>90d ₹15L, 40% margin)"

N106 · Question four: calculate the monthly Drawing Power for Vidarbha Agro Tools.

> 1 C: "Q4: Calculate Drawing Power" · H: 10 s

N107 · Paid stock is one hundred sixty minus forty, which is one hundred twenty lakh rupees. Multiply one hundred twenty by zero point seven five to get ninety lakh rupees.

> 1 B: "Paid Stock = 160 − 40 = ₹120L → 120 × 0.75 = ₹90 lakh"

N108 · Eligible debtors are ninety-five minus fifteen, which is eighty lakh rupees. Multiply eighty by zero point six zero to get forty-eight lakh rupees. Add ninety plus forty-eight: Drawing Power is one hundred thirty-eight lakh rupees.

> 1 B: "Q4 Answer: Eligible Debtors = 95 − 15 = ₹80L → 80 × 0.60 = ₹48L · Total DP = 90 + 48 = ₹138 lakh"

N109 · Question five: what is the operative drawing limit in Vidarbha Agro Tools' Cash Credit account this month?

> 1 C: "Q5: Sanctioned Limit ₹140L vs Drawing Power ₹138L → Operative Limit?" · H: 5 s

N110 · Always pick the lower of the two: between one hundred forty lakh rupees and one hundred thirty-eight lakh rupees, the operative limit is one hundred thirty-eight lakh rupees.

> 1 B: "Q5 Answer: Operative Limit = lower of ₹140L and ₹138L = ₹138 lakh"

## Chapter 6 · Quick Exam Checks and Wrap-Up

N111 · Before we close the Kolhapur ledger, let us run three rapid-fire exam checks. First: which committee recommended making Tandon Method Two the standard lending method for larger working capital borrowers, with a minimum Current Ratio of one point three three?

> 1 C: "Quick Check 1: Which committee standardised Tandon Method II (1.33:1 CR)?" · H: 5 s

N112 · The Chore Committee — remember Tandon designed the three methods, and Chore pushed Method Two into regular banking practice.

> 1 B: "Answer: Chore Committee"

N113 · Second rapid check: a sugar mill and a tea garden both approach your branch for working capital limits. Which assessment method fits them best?

> 1 C: "Quick Check 2: Best assessment method for sugar and tea units?" · H: 5 s

N114 · The Cash Budget Method, because their cash inflows and outflows swing sharply across seasons.

> 1 B: "Answer: Cash Budget Method"

N115 · Third rapid check: under the Nayak Committee Turnover Method for Micro and Small Enterprises up to five crore rupees, what are the three percentages of projected annual turnover for total working capital, bank finance, and borrower margin?

> 1 C: "Quick Check 3: Nayak Committee three percentages (Total WC / Bank / Margin)?" · H: 7 s

N116 · Twenty-five per cent total working capital, twenty per cent minimum bank finance, and five per cent borrower margin.

> 1 B: "Answer: 25% Total WC · 20% Bank · 5% Borrower Margin"

N117 · Here is your homework puzzle before we meet again: what if the borrower is an information technology or software firm with zero raw material and zero factory stock — how do banks finance its working capital? We will answer that right at the start of our next class.

> 1 C: "Homework for C12: How do banks finance an IT/software firm with zero raw material and zero factory stock?" · H: 8 s

N118 · Tuck those four hooks beside your calculator before you close your notebook, and I will meet you back at Bhima Bank Kolhapur when a software founder walks in with laptops instead of a godown.

> 1 S: Kolhapur desk closing card — "C11 Complete · Next: C12 (IT/Software WC, Loan System & Delivery)"
