# C10 · "How Many Days the Money Is Away: Working Capital, the Operating Cycle, and the Liquidity Cushion" · CLASS EDITION (r2, with cue sheet)

- Status: **c2 (23 Dec 2026)** · Gemini 3 rewrite for the ear following ABM_SCRIPT_RULES_v2.md (including Pace rules) + model_script_A02.md + model_script_B05.md + story_C.md + plan_c_part1.md §C10 + C_status.md + opened ICAI BoS Working Capital text.

- Plan: gemini_ABM_PLAN_C_r1.md §C10 + C10 r2 rewrite brief (single spine: money leaves Mr. Mohite's pocket and comes back — how many days, and what does each day cost?; Sarang Pumps exact story_C.md days 20/10/16/41 − 27 = 60 days, ₹1,650L cost, 6 cycles = ₹275L; 15 days faster dealers = 45 days, 8 cycles = ₹206.25L, ₹68.75L saved; NWC ₹80L recalled from C07 + long-term origin + 20% ratio; Faizan permanent/seasonal scene; calm 2-line 1.33 bridge; 1 learner cycle sum; fresh Wardha 5-question case). Course order: C09 → C10 → C11.

- Syllabus: C3.1 (Concept of Working Capital — Gross vs. Net WC, Permanent vs. Seasonal WC), C3.2 (Operating / Working Capital Cycle — RM + WIP + FG + Debtors − Creditors, cycles per year on 360/365 basis, rupee working capital requirement), C3.3 (Liquidity & Net Working Capital — long-term cushion, NWC ratio, 1.33:1 yardstick, dead-stock distortion).

- Facts & Proof: from_gemini_ABM_SCRIPT_C10_r2_part2.md, rows cited as [F1]–[F5]. Sums: all 6 numerical problems verified by two independent methods in Python with basic 8-function exam calculator key presses (+ − × ÷ % √, no brackets, no x²).

- Rule / Edition note (opening card): "CAIIB Advanced Bank Management · Module C · Working Capital, Operating Cycle & Liquidity Cushion (ICAI BoS Financial Management — Working Capital · RBI Tandon/Chore Framework) · May / June 2027".

- Greeting / goodbye: fresh pair not in greetings_c.md.

- Story: Bhima Bank, Kolhapur branch (illustrative). Vaishali (Branch Manager, "she"), Omkar (Credit Officer, "he"), and Faizan (Field Officer, "he") sit with Mr. Mohite and Tejal from Sarang Pumps Private Limited (annual sales ₹20 crore, cash operating cost ₹1,650 lakh, CA ₹400 lakh, CL ₹320 lakh, NWC ₹80 lakh) to trace how many days cash stays away from the till and what saving fifteen dealer days is worth. Learner practices on a Sangli mill (110 gross, 73 net, 5 cycles, ₹100 lakh). Case study uses fresh faces at Wardha Commercial Bank, Wardha: Nandkishore (Branch Manager), Sunanda (Credit Officer), and Abhijit (Relationship Officer). All names and situations illustrative.

- Confusion points (spoon-fed): (a) Creditors period is SUBTRACTED from Gross Operating Cycle, never added (N014–N017); (b) Gross WC = Total Current Assets vs. Net WC = CA − CL = Long-Term Sources − Long-Term Uses (N038–N044); (c) Longer operating cycle is not automatically bad across different industries — compare against industry peers (N058–N059); (d) A 2:1 Current Ratio can hide a cash crisis if stock is dead and slow-moving (N060–N061).

- Memory hooks (4, all original to this lesson): (1) "Suppliers buy you time, so subtract their days" (N016); (2) "Fewer days away means fewer rupees borrowed" (N030); (3) "Permanent floor needs long-term money; seasonal peak takes bank credit" (N048); (4) "Twenty-five per cent long-term cushion gives the one point three three yardstick" (N050).

- Holds: single-item checks 5 s; two-part checks 7 s; sums with basic calculator key presses 10 s; closing recall 8 s.

- Say it right: short forms written plain in spoken text (NWC, MPBF); every short form expanded on first spoken use. Years and numbers written in words in every spoken line (zero spoken digits).

- Length: 1,930 spoken words, 72 lines, ~18 min with holds.

- Note: Part 2 (from_gemini_ABM_SCRIPT_C10_r2_part2.md) accompanies this script with the script_check.py PASS output, verified Facts table, bank.csv coverage table, double-checked sums, Blind Listening Pass log, and Uncertainties.

- Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Sarang Pumps 60-Day Cash Loop · Tejal's 15-Day Savings Card · NWC Long-Term Cushion · Wardha Five-Question Review Board.

## Warm-up

N001 · Settle beside Vaishali and Omkar in Kolhapur as Mr. Mohite lays his factory diary on the table, and welcome to our first class on working capital.

> S Bhima Bank, Kolhapur · C Edition card: "CAIIB ABM · Module C · Working Capital, Operating Cycle & Liquidity Cushion (ICAI BoS Working Capital · Tandon/Chore Framework)"

N002 · Last class ended with one plain question: once you trust a borrower's balance sheet, how does money actually flow day to day through raw material, production, stock, and debtors?

> N C09 homework · H: 5 s

N003 · Money leaves the owner's pocket to buy raw material, travels through the factory and the warehouse to buyers on credit, and finally comes back as collected cash.

> G Answer: "Cash → Raw Material → WIP → Finished Goods → Debtors → Cash"

N004 · Today we stay with one single thread from start to finish: how many days is Mr. Mohite's money away from his pocket, and what does each of those days cost in rupees?

> M Lesson spine: "How many days is the money away, and what does each day cost?"

## 1 · Counting the Days: Sarang Pumps' Operating Cycle

N005 · Mr. Mohite explains his pump shop in plain language: first he buys iron castings and copper wire, which sit in his store room before reaching the workbench.

> S Mr. Mohite tracing the shop floor cycle

N006 · For Sarang Pumps, raw material sits in the store for twenty days.

> C Stage 1 — Raw Material holding = 20 days

N007 · Next, the castings move onto the shop floor as work in progress, where assembling and testing each farm pump takes ten days.

> C Stage 2 — Work in Progress (WIP) = 10 days

N008 · Once built, finished pumps wait in the dispatch shed for sixteen days before trucks carry them out.

> C Stage 3 — Finished Goods = 16 days (Total stock = 20 + 10 + 16 = 46 days, as in C08)

N009 · Add those three inventory stages: twenty plus ten plus sixteen equals forty-six days in stock, matching what we saw in our ratio class.

> B Total inventory holding = 46 days

N010 · Then the pumps reach farm-equipment dealers, who do not pay cash at the gate; Sarang Pumps waits another forty-one days to collect from its dealers.

> C Stage 4 — Debtors collection = 41 days (as in C08)

N011 · Add forty-six days of stock and forty-one days of dealers: eighty-seven days pass from the day raw iron arrives to the day cash comes back from dealers.

> C Gross Operating Cycle = 20 + 10 + 16 + 41 = 87 days

N012 · That full eighty-seven-day stretch is called the Gross Operating Cycle.

> G Gross Operating Cycle = RM + WIP + FG + Debtors

N013 · Wait, says Tejal, stepping in with her supplier ledger: we do not pay our iron and wire suppliers on day one either—they give us twenty-seven days of credit.

> S Tejal holding up supplier bills (27 days)

N014 · Omkar reaches for his calculator and starts to add twenty-seven to eighty-seven. Careful here: should Omkar add supplier credit days or subtract them?

> H: 5 s

N015 · Subtract them. Because suppliers wait twenty-seven days for payment, Mr. Mohite's own cash is not tied up during those twenty-seven days.

> B Subtract Creditors (27 days) from Gross Cycle (87 days)

N016 · Keep that plain rule in mind: suppliers buy you time, so subtract their days.

> N Hook: "Suppliers buy you time, so subtract their days"

N017 · Subtract twenty-seven from eighty-seven on your calculator: sixty days. That sixty-day gap is Sarang Pumps' Net Operating Cycle, also called its cash conversion cycle.

> C Net Operating Cycle = 87 − 27 = 60 days

## 2 · Turning Days into Rupees — and What One Day Costs

N018 · Now Vaishali asks the real banking question: if Mr. Mohite's money is away for sixty days at a time, how many lakhs of working capital does Sarang Pumps actually need to keep running?

> S Vaishali pointing to Sarang Pumps' yearly operating costs

N019 · Start with the company's yearly cash operating cost from its profit and loss account: one thousand four hundred lakh rupees of cost of goods sold plus two hundred fifty lakh rupees of operating expenses, giving one thousand six hundred fifty lakh rupees a year.

> C Yearly cash operating cost = ₹1,400L + ₹250L = ₹1,650 lakh

N020 · Next, ask how many sixty-day loops fit inside one banking year. When a question uses a three hundred sixty day year, divide three hundred sixty by sixty on your calculator.

> C Cycles per year = 360 ÷ 60 = 6 cycles

N021 · Three hundred sixty divided by sixty equals six full cycles a year.

> B 6 operating cycles per year

N022 · Because the same rupee rotates six times a year, Sarang Pumps does not need the whole one thousand six hundred fifty lakh rupees upfront—it only needs one-sixth of it.

> G Reason: "Same rupee turns 6 times → need only 1/6 of yearly cost"

N023 · Type one thousand six hundred fifty, divide by six, press equals: two hundred seventy-five lakh rupees.

> C Working Capital needed = 1,650 ÷ 6 = ₹275 lakh (Check: 1,650 × 60 ÷ 360 = ₹275L)

N024 · That two hundred seventy-five lakh rupees is the working capital needed to bridge sixty days of cash away from the till.

> B 60-day cycle → ₹275 lakh working capital

N025 · Tejal looks closely at the board and asks: what if I follow up harder with our dealers and bring collections down by fifteen days?

> S Tejal leaning forward over the 41-day debtors line

N026 · Let us work out Tejal's idea on your basic calculator right now. Subtract fifteen days from sixty days: the new Net Operating Cycle drops to forty-five days.

> C New Net Cycle = 60 − 15 = 45 days

N027 · Divide three hundred sixty by forty-five: Sarang Pumps now completes eight cycles a year instead of six.

> C New cycles = 360 ÷ 45 = 8 cycles/year

N028 · Divide one thousand six hundred fifty lakh rupees by eight: two hundred six point two five lakh rupees.

> C New Working Capital = 1,650 ÷ 8 = ₹206.25 lakh

N029 · Subtract two hundred six point two five from two hundred seventy-five: sixty-eight point seven five lakh rupees freed up in cash.

> C Savings = 275 − 206.25 = ₹68.75 lakh freed (Check: 1,650 × 15 ÷ 360 = ₹68.75L)

N030 · Tejal smiles immediately: chasing dealers fifteen days faster saves almost sixty-nine lakh rupees without paying a single rupee of extra bank interest. Fewer days away means fewer rupees borrowed.

> N Hook: "Fewer days away means fewer rupees borrowed"

N031 · Now it is your turn to work one full cycle from days to rupees on a three hundred sixty-five day year.

> S Learner exercise: Sangli textile mill

N032 · A spinning mill in Sangli holds raw material for forty days, work in progress for fifteen days, and finished yarn for twenty days.

> C Sangli Mill: RM 40d · WIP 15d · FG 20d

N033 · It gives buyers thirty-five days of credit, receives thirty-seven days of credit from suppliers, and has an annual cash operating cost of five hundred lakh rupees.

> C Sangli Mill: Debtors 35d · Creditors 37d · Annual cost ₹500L (365-day year)

N034 · Find its Gross Operating Cycle, its Net Operating Cycle, the number of cycles in a three hundred sixty-five day year, and the working capital required in rupees.

> H: 10 s

N035 · Let us check step by step. Add forty plus fifteen plus twenty plus thirty-five: Gross Operating Cycle is one hundred ten days.

> C Gross Cycle = 40 + 15 + 20 + 35 = 110 days

N036 · Subtract thirty-seven supplier days from one hundred ten: Net Operating Cycle is seventy-three days.

> C Net Cycle = 110 − 37 = 73 days

N037 · Divide three hundred sixty-five by seventy-three: exactly five cycles a year. Divide five hundred lakh rupees by five: the Sangli mill needs one hundred lakh rupees of working capital.

> C Cycles = 365 ÷ 73 = 5 · Working Capital = 500 ÷ 5 = ₹100 lakh

## 3 · Gross vs. Net Working Capital, Seasons, and the One Point Three Three Yardstick

N038 · Now Vaishali turns back to Sarang Pumps' balance sheet to clarify two terms every credit officer uses daily: Gross Working Capital and Net Working Capital.

> M Gross Working Capital vs. Net Working Capital

N039 · Gross Working Capital is simply total Current Assets—for Sarang Pumps, four hundred lakh rupees sitting in stock, good debtors, and cash.

> C Gross WC = Total Current Assets = ₹400 lakh

N040 · You already calculated Sarang Pumps' Net Working Capital, NWC for short, in an earlier class: Current Assets are four hundred lakh rupees and Current Liabilities are three hundred twenty lakh rupees. What is its Net Working Capital?

> C Recall from C07: CA ₹400L − CL ₹320L · H: 5 s

N041 · Eighty lakh rupees—four hundred minus three hundred twenty.

> G Recalled: NWC = ₹80 lakh

N042 · Here is the new insight for today: where does that eighty lakh rupees actually come from? It is the long-term money left over after the owner pays for fixed assets and other long-term uses.

> C Board Check: Long-Term Sources ₹970L − Long-Term Uses ₹890L = ₹80L = NWC

N043 · The long-term arithmetic sits on the board, and it lands on the very same eighty lakh rupees—proving that Net Working Capital is the borrower's own long-term cushion inside current assets.

> B NWC = Owner's long-term margin inside Current Assets

N044 · Divide that eighty lakh rupees of Net Working Capital by four hundred lakh rupees of Current Assets and multiply by one hundred: twenty per cent. That is Sarang Pumps' Net Working Capital ratio.

> C NWC Ratio = (80 ÷ 400) × 100 = 20%

N045 · Just then, field officer Faizan walks in from his factory visit at Shiroli and remarks that Sarang Pumps' yard is twice as packed before the monsoon sowing season as it is in quiet winter months.

> S Faizan arriving from Shiroli visit

N046 · Vaishali nods: that split gives us two layers of working capital—Permanent Working Capital, the minimum floor of stock and debtors always needed even in the slowest month, and Seasonal or Temporary Working Capital, the extra bulge during peak months.

> C Permanent WC (always needed floor) vs. Seasonal / Temporary WC (peak-season bulge)

N047 · Quick check from Faizan's visit: should a borrower fund its permanent core working capital with short-term bank overdrafts, or with long-term funds?

> H: 5 s

N048 · With long-term funds, because that permanent floor never leaves the business; short-term bank credit is meant for the seasonal bulge that comes back down once the harvest passes.

> N Hook: "Permanent floor needs long-term money; seasonal peak takes bank credit"

N049 · Now look at how that long-term cushion connects to the Current Ratio you will use in our next class. When long-term funds cover twenty-five per cent of current assets, short-term liabilities cover the remaining seventy-five per cent.

> C Bridge to C11: 25% NWC + 75% CL = 100% CA

N050 · Divide one hundred by seventy-five on your calculator and you get one point three three—a practical banking yardstick for comfortable liquidity, not a rigid law.

> N Hook: "Twenty-five per cent long-term cushion gives the one point three three yardstick"

## 4 · Five-Question Case Study: Wardha Commercial Bank, Wardha

N051 · Let us travel east to Wardha Commercial Bank in Wardha, where Branch Manager Nandkishore, Credit Officer Sunanda, and Relationship Officer Abhijit are reviewing three borrower files.

> S Wardha Commercial Bank, Wardha · Nandkishore, Sunanda, and Abhijit at review desk

N052 · File One is Vidarbha Cotton Yarns. Its raw material sits for twenty-five days, work in progress takes ten days, finished yarn waits fifteen days, buyers take seventy days to pay, and suppliers give thirty days of credit.

> C File 1 — Vidarbha Cotton Yarns: RM 25d · WIP 10d · FG 15d · Debtors 70d · Creditors 30d

N053 · Its annual cash operating cost is seven hundred twenty lakh rupees on a three hundred sixty day year, giving a Gross Cycle of one hundred twenty days, a Net Cycle of ninety days, four cycles a year, and one hundred eighty lakh rupees of working capital needed.

> C Board Summary: Gross 120d · Net 90d · 4 cycles · WC = ₹180 lakh (720 ÷ 4)

N054 · Question one: looking at Vidarbha Cotton Yarns' five stages, which single stage should Abhijit push the borrower to tighten first, and why?

> C Case Q1: Which stage to attack first? · H: 7 s

N055 · Debtors at seventy days. Collecting from buyers takes more than half the entire gross cycle, so tightening buyer collections frees the largest amount of cash without starving the factory of raw cotton.

> G Q1 Answer: Debtors (70 days) — largest cash drain, reducible without hurting production

N056 · Question two: suppose raw-cotton suppliers suddenly cut credit from thirty days down to fifteen days, while everything else stays unchanged. How much extra working capital will Vidarbha Cotton Yarns need?

> C Case Q2: Suppliers cut credit 30d → 15d · Find EXTRA working capital · H: 10 s

N057 · With fifteen fewer supplier days, the Net Operating Cycle jumps from ninety days to one hundred five days. Multiply seven hundred twenty by one hundred five and divide by three hundred sixty: new working capital is two hundred ten lakh rupees. Subtract the old one hundred eighty lakh rupees: thirty lakh rupees of extra working capital.

> G Q2 Answer: ₹30 lakh extra (120 − 15 = 105d → 720 × 105 ÷ 360 = ₹210L; 210 − 180 = ₹30L)

N058 · Question three: Abhijit notices that a local dairy turns its cash in five days, while a gold jeweller and a coastal shipyard take several months. Does a longer operating cycle always mean a badly run business?

> C Case Q3: Does a longer cycle always mean a bad business? · H: 5 s

N059 · No. The nature of the trade sets the normal cycle—a jeweller or a shipyard naturally holds high-value work for months—so a banker always compares a borrower's cycle against peers in the same industry.

> G Q3 Answer: No — industry nature sets the normal cycle; compare with same-industry peers

N060 · Question four: File Two is a cotton trader showing Current Assets of two hundred lakh rupees and Current Liabilities of one hundred lakh rupees—a clean two-to-one Current Ratio—yet its cheques keep bouncing because one hundred forty lakh rupees of its stock has not moved for two years. Why is that two-to-one ratio misleading?

> C Case Q4: CA ₹200L, CL ₹100L (CR 2:1) but ₹140L dead stock · H: 7 s

N061 · Because dead, unsold stock inflates Current Assets on paper without turning into cash. Strip out that one hundred forty lakh rupees of dead stock and only sixty lakh rupees of real current assets remain against one hundred lakh rupees of short-term dues.

> G Q4 Answer: Dead stock inflates CA on paper; real CA is only ₹60L vs ₹100L CL

N062 · Question five: File Three has Current Assets of two hundred fifty lakh rupees and Current Liabilities of one hundred fifty lakh rupees. If Nandkishore wants the Current Ratio not to dip below one point two five to one, what is the maximum additional short-term borrowing allowed, assuming Current Assets stay at two hundred fifty lakh rupees?

> C Case Q5: CA ₹250L, CL ₹150L · Min CR 1.25:1 · Max additional short-term borrowing · H: 10 s

N063 · Divide two hundred fifty by one point two five on your calculator: maximum allowed Current Liabilities is two hundred lakh rupees. Subtract existing Current Liabilities of one hundred fifty lakh rupees: at most fifty lakh rupees of additional short-term borrowing.

> G Q5 Answer: ₹50 lakh extra (250 ÷ 1.25 = ₹200L max CL; 200 − 150 = ₹50L)

## Closing Recall

N064 · Before we close Mr. Mohite's diary, recall three essentials from memory without looking at your notes.

> S Quiet recall check

N065 · First: in the Net Operating Cycle, do you add or subtract the creditors payment period, and why?

> H: 8 s

N066 · Subtract it, because supplier credit funds those days so the borrower's own cash is not tied up.

> G Recall 1: Subtract creditors — suppliers buy you time

N067 · Second: besides Current Assets minus Current Liabilities, what is the long-term meaning of Net Working Capital?

> H: 8 s

N068 · Long-term sources minus long-term uses—the owner's own long-term cushion sitting inside current assets.

> G Recall 2: Long-term sources − long-term uses (owner's cushion in CA)

N069 · Third: what happens to a borrower's working capital requirement in rupees when its operating cycle becomes shorter?

> H: 8 s

N070 · It falls, because the same rupee completes more cycles in a year.

> G Recall 3: Shorter cycle → more cycles/year → lower working capital needed

N071 · Carry this question into our next class: once you know how much working capital a business needs, how do banks calculate the exact Maximum Permissible Bank Finance, MPBF for short, using the Tandon, Nayak, and Cash Budget methods?

> C Next-class homework (Plan C10): "Once you know how much working capital a business needs, how do banks calculate the exact Maximum Permissible Bank Finance (MPBF) using Tandon, Nayak, and Cash Budget methods?"

N072 · Tejal tucks her new dealer-collection tracker into Sarang Pumps' folder as the Kolhapur branch shutters come down, and next time we turn this working-capital gap into a sanctioned bank limit.

> S Kolhapur branch closing lights; end card
