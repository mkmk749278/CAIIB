# C01 · "Integrated treasury: what it is, why it pays, and the world it trades in" · CLASS EDITION (script c4, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_C1.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (2026-12-13, batch 6)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch6.md`), every edit checked; content review `course/bfm/_batches/review_batch6.md` 0 H / 0 M / 1 L (no change: N052 rounding keeps N053's profit). Previous version kept as `script_class_c3.md`. Earlier: **c3 locked**, 2026-12-06: re-review `review_c2.md` ADOPT WITH FIXES (0 H, 1 M, 5 L), all applied (fact-sheet summary, F33, cues, header; "overseas gold borrowing" dropped from the N080a card, not confirmed in 5(a)); no further round. **c2**, 2026-12-06: independent review `review_c1.md` ADOPT WITH FIXES (2 H, 4 M, 9 L); every High and Medium fixed and Lows 7–15 applied (CRR daily minimum back to 90 % from 1 Dec 2026; overseas borrowing "whichever is higher" + trap "50 % ✗"; trims). Re-review c2 pending before lock. c1 Gemini draft, 2026-11-24.
- **pq6 (2026-12-14) LOCKED: past-question pass, batch 6** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq6.md` 1 H / 5 M / 9 L fixed).
* Plan: course/bfm/C/plans_C.md §C01 (v4 split: C01 = C1.1, C1.2, C1.3, C2.1 market features & FC surplus, C2.4 overseas borrowing ceiling, plus A1.4 integrated treasury scope; C1.4 & rest of A1.4 in C01b; all 16 v3 depth additions covered). Course order v4: Module B → C01 → C01b → C02.
* Syllabus: C1.1 (The concept; functions of integrated treasury), C1.2 (The process of globalisation), C1.3 (Evolving role of treasury as profit centre), C2.1 (Products of foreign exchange markets — features, FC surplus, nostro), C2.4 (Domestic and global markets — overseas borrowing ceiling).
* Facts: C01_fact_sheet, rows cited as [F1]–[F36]. Sums: C01_numericals (verified two independent ways in Python Decimal). Practice: C01_practice. Map nodes: C01_map_nodes.
* Rule version (opening card): "FEMA 1999 ss. 2, 5, 6 · FEM (Current Account Transactions) Rules, 2000 · RBI MD – Risk Management & Inter-Bank Dealings (updated 3 Dec 2026) · RBI Commercial Banks – Investment Portfolio Directions, 2025 (updated 1 Oct 2026), ALM Directions, 2025 & CRR/SLR Directions, 2025 (updated 27 Nov 2026) · Secondary Market Transactions in Government Securities Directions, 2026 (21 Dec 2026) · Rupee IRD Directions, 2025 & Credit Derivatives Directions, 2026 · RBI TCCFM Press Release (4 Nov 2026) · FEDAI Rules 10th Ed. (20 Aug 2026) · BIS Triennial Survey (Apr 2025) · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md and A19c): greeting "Hello everyone, and welcome to the trading floor. Today we begin treasury management, starting with why three desks became one."; goodbye "Desk closed for today. Stretch, switch off, and I will meet you in the next class."
* Story: 9:00 a.m. at the Mumbai treasury of Kaveri Commercial Bank (illustrative), where the money-market dealer, the forex dealer, and the bond dealer sit at one integrated desk. A Bengaluru manufacturing client also approaches the desk for a USD 400,000 royalty remittance and a foreign-currency loan. All bank names, amounts, and rates are illustrative.
* Holds: recall and check questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "C-R-R", "S-L-R", "N-D-T-L", "A-L-M", "A-L-C-O", "H-Q-L-A", "H-T-M", "A-F-S", "F-V-T-P-L", "H-F-T", "I-F-R", "FEMA" as "FAY-ma", "F-D-I", "F-P-I", "E-C-B", "A-D-R", "G-D-R", "F-C-C-B", "C-C-I-L", "S-E-B-I", "I-R-D-A-I", "I-R-F", "C-D-S", "T-R-S", "T-C-C-F-M", "N-O-O-P-L", "A-G-L", "F-E-D-A-I", "B-I-S", "Nostro" as "NOSS-tro"; "AA-minus" for AA(-), "A-a-three" for Aa3; "eighty-four eighty" for ₹84.8000.
* Not in this video: treasury organisation (department vs specialised branch), front/mid/back office segregation, dealer limits (daylight vs overnight, NOP-INR cap), forex dealing risks, and RBI Alert List (next class); money-market instruments and LAF (later in this module); full CRR/SLR computation and payment systems (later in this module); bond duration and derivative pricing (later in this module).
* Length (c2): 1,884 spoken words + 86 s holds ≈ 14.9 min (re-review c2).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: the integrated treasury desk seen from above (three desks joined into one), bridging the bank's branches (deposits and loans) to domestic and global markets.
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 16 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · Nine a.m. at Kaveri Commercial Bank's Mumbai treasury. A sudden rupee liquidity crunch hits the overnight call market, and within minutes the dollar-rupee forward premium jumps and government bond yields climb.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Integrated Treasury: What, Why, and the World"

N002 · Earlier, Indian banks kept money-market, forex, and bond dealers in three separate rooms. Why did banks knock down those walls and seat all three desks together?
> 1 S: warm-up desk icon + 8-function calculator icon · H: 4 s

N003 · Because a shock in one market spills straight into the other two. Before we unpack that integrated desk, two quick warm-ups from our earlier modules: which function inside a bank controls the stock of High-Quality Liquid Assets, or HQLA?
> 1 S: recall card "Who controls the HQLA stock?" · H: 4 s

N004 · The treasury's liquidity function, so liquid assets can be sold at once in stress.
> 1 N: "Treasurer controls HQLA stock ✓" [F4]

N005 · And reaching back to international banking: what drives the forward premium or discount between two currencies?
> 1 S: recall card "What drives forward premium/discount?" · H: 4 s

N006 · The interest-rate differential between the two currencies, not market volatility. Keep that fact handy, because we will use it in two worked arbitrage sums shortly.
> 1 N: "Forward points = interest-rate differential ✓" [F18]

N007 · Treasury products show up in nearly every exam cycle, so tonight we build one clear picture across five parts: integration, functions, profit centre, globalisation, and the forex market.
> 1 C: Importance Map badge "6/7 cycles · 27/100 marks in Module C"


## Opening

N011 · If you guessed that merging three rooms was mainly to save office rent, look again. Lower running cost is a nice side benefit, but market spillover is the real driver.
> 1 C: two-choice card "A: Save rent · B: Markets spill into each other"


## Chapter 1 · From separate desks to one integrated treasury

N012 · Start with the clean definition: an integrated treasury unites a bank's domestic money-market, foreign-exchange, and securities desks into one coordinated unit.
> 1 S: three desks snapping together into one hub · 2 N: "Integrated Treasury = Money Market + Forex + Securities" [F1]

N012a · Exam books group treasury products into four markets. Three are familiar: the forex market, the money market, and the securities market covering Statutory Liquidity Ratio or SLR bonds alongside non-SLR corporate bonds.
> 1 C: "Four markets: Forex · Money · Securities (SLR / non-SLR) · Global (ADR · GDR · ECB · trade credit)"

N012c · The fourth is the global market: American and Global Depository Receipts, known as ADR and GDR, plus External Commercial Borrowings or ECB, and overseas trade credit.
> 1 N: "The fourth is the global"

N012b · Inside the forex market, keep the four settlement value dates sharp: cash settles the same day, tom settles the next working day, spot settles on the second working day, and forward settles anywhere beyond spot.
> 1 C: "Value dates: Cash T+0 · Tom T+1 · Spot T+2 · Forward > spot"

N014 · That spillover links all four markets in real time: a shift in rupee liquidity immediately moves forex swaps and bond yields.
> 1 N: "Spillover across markets → switch surpluses & deficits" [F1, F2]

N015 · Seven drivers pushed banks to integrate: cross-currency cash management, arbitrage, capital inflows, corporate hedging, risk management, technology, and reserve management.
> 1 C: "7 Drivers" card (cash across currencies · arbitrage · FDI/FPI/ECB · corporate hedging · risk · technology · reserves) [F2]

N015a · Put together, those drivers give an integrated treasury its real advantages: one unified view of liquidity and Asset-Liability Management or ALM, desks that feed each other, lower running cost, and tighter risk and statutory control.
> 1 C: "Advantages: one liquidity / ALM view · desks feed each other · lower cost · tighter risk + statutory control"

N015b · Now watch the negative-wording exam trap. Dealing in high-leverage products just to chase a higher return on capital is not an advantage of an integrated treasury; integration exists for prudent balance-sheet and client management within limits.
> 1 T: "High-leverage products for higher RoC = an advantage ✗"

N015c · That exact question asking which item is not an advantage appeared in December twenty twenty-three.
> 1 N: "Past exam: Dec 2023 · 'NOT an advantage'"

N016 · At a branch, people often assume treasury only parks spare cash left over at the end of the day. Does an integrated treasury stop at parking spare cash?
> 1 C: misconception card "Only parks spare cash?" · H: 3 s

N017 · Not at all. Under current RBI rules, an integrated treasury runs five active functions across the whole balance sheet.
> 1 B: strike "Only parks spare cash" · 2 N: "5 Core Functions" [F3–F7]

N018 · Function one is statutory reserves: maintaining the Cash Reserve Ratio, or CRR, at three percent of Net Demand and Time Liabilities, or NDTL, which earns zero interest from RBI.
> 1 N: "1. Reserves: CRR 3.0% NDTL (0% interest)" [F3]

N019 · Watch the daily minimum CRR dates closely. From mid-October twenty twenty-six, RBI raised the daily minimum to ninety-nine percent of required CRR.
> 1 C: card "Daily CRR minimum: 90 % → 99 % (fortnight from 16 Oct 2026, RBI/2026-27/290) → 90 % again (fortnight from 1 Dec 2026, RBI/2026-27/310) ✓" [F3]

N019a · From the first of December twenty twenty-six, RBI put it back to ninety percent. So today, the daily minimum is ninety percent.
> 1 B: circle "90 % today" [F3]

N020 · Alongside CRR, treasury maintains the Statutory Liquidity Ratio, or SLR, at eighteen percent of NDTL in cash, gold bullion, or unencumbered approved government securities.
> 1 N: "SLR 18% NDTL (cash / gold / approved G-secs)" [F3]

N020a · With those reserves, treasury also files regulatory returns to RBI on time covering reserve compliance, forex positions, and liquidity.
> 1 N: "+ regulatory returns to RBI: reserves · forex positions · liquidity"

N020b · Two of these returns have names that you should know. Form A goes to RBI every fortnight and is about the CRR. Form eight goes every month and is about the SLR. Both go online, on RBI's portal CIMS, with the digital signatures of two officers.
> 1 C: "Form A: fortnightly, CRR · Form VIII: monthly, SLR · CIMS portal · two digital signatures" [CRR-SLR Directions para 38]

N020c · Older books still speak of a provisional and a final Form A. Since December twenty twenty-five there is only one.
> 1 N: "Provisional + final Form A ✗ · one single Form A ✓"

N021 · Function two is global liquidity, Asset-Liability Management or ALM, and internal transfer pricing: the treasury head sits on the Asset-Liability Committee, or ALCO, and sets the internal price of funds between branches and head office.
> 1 N: "2. Liquidity, ALM & internal transfer pricing (ALCO)" [F4]

N022 · Function three is merchant and advisory service: quoting customer hedges and, in most banks, clearing foreign-currency funding before a branch sanctions a foreign-currency loan.
> 1 N: "3. Merchant hedging & FC-loan funding clearance" [F5]

N023 · Why must treasury clear a foreign-currency loan before the branch signs off?
> 1 C: "FC loan check: availability + cost of FC funds" [F5] · H: 4 s

N023a · Because treasury has to verify both the availability and the cost of foreign-currency funds before the bank commits to the borrower.
> 1 N: "Because treasury has to verify"

N024 · Function four is investment and trading across RBI's three portfolio buckets: Held to Maturity or HTM, for bonds the bank holds to collect their contractual cash flows, and Available for Sale or AFS, for bonds held to collect cash flows and also to sell.
> 1 N: "4. Investments (HTM / AFS / FVTPL-HFT) & FX trading" [F6]

N024a · The third bucket is Fair Value Through Profit and Loss, or FVTPL, which includes the daily-valued Held for Trading, or HFT, book.
> 1 N: "The third bucket is Fair"

N025 · Function five is risk management: hedging the bank's own balance-sheet interest-rate and currency risks using permitted derivatives.
> 1 N: "5. Balance-sheet risk management (IRS, swaps, FRAs)" [F7]

N025a · Keep one boundary sharp on the board. Arranging insurance for physical cash in transit is a branch administration job, not a function of an integrated treasury.
> 1 T: "Insurance for cash in transit = treasury function ✗ (branch admin)"

N025b · Examiners rarely ask you to recite all five functions; instead, they ask which item is not a function and slip in a branch job like cash-in-transit insurance. That format showed up repeatedly in December twenty twenty-three, and treasury operations returned as a full case study in December twenty twenty-five.
> 1 N: "Past exam: Dec 2023 'NOT a function' · Dec 2025 treasury case study"

N026 · Papers also love mixing up the three roles and the three books of treasury, so put them in two separate columns.
> 1 S: two-column comparison board "3 Roles" vs "3 Books" [F8, F9]

N027 · The three roles are liquidity management, proprietary trading, and risk management.
> 1 N: "Roles: Liquidity · Proprietary · Risk" [F8]

N028 · And the three books: the ALM book for reserves and liquid assets, the merchant book for client deals, and the trading book for the bank's own positions, such as Government Securities or G-secs held for price gains.
> 1 N: "Books: ALM (reserves/HQLA) · Merchant (clients) · Trading (HFT/FX)" · M: add nodes "Integration" & "Functions" [F9]

N028a · Say that split back quietly: three roles are liquidity, trading, and risk; three books are ALM for reserves, merchant for clients, and trading for the bank's own bets; and branch admin jobs like cash-in-transit insurance stay outside the treasury door.
> 1 N: "Say that split back quietly"

N029 · Test that split right away. First, which book holds a corporate exporter's forward hedge?
> 1 C: Pause Check Q1 "Exporter's forward hedge → which book?" · H: 4 s

N030 · The merchant book, because it serves an external customer rather than balance-sheet reserves or proprietary bets. If you said trading book, remember the trading book is only for the bank's own risk positions.
> 1 N: "Q1: Merchant book ✓" [F9]

N031 · Second check, watch the calendar: what is the daily minimum CRR today?
> 1 C: Pause Check Q2 "Daily minimum CRR today?" · H: 4 s

N032 · Ninety percent of required CRR. If ninety-nine percent popped into your head, remember that higher floor ran only from mid-October to the end of November twenty twenty-six.
> 1 N: "Q2: 90 % daily minimum ✓ (99 % only 16 Oct – 30 Nov 2026)" [F3]

N033 · So integrated treasury bridges branches and markets across those three roles and three books.
> 1 G: "Bridge · 3 Roles · 3 Books"


## Chapter 2 · Treasury as a profit centre and covered interest arbitrage

N034 · Now for the profit side of the desk. Before we trace how treasury earns, suppose a branch wants to sanction a foreign-currency loan: what two things must treasury confirm first?
> 1 S: recall card "FC loan clearance = ?" · H: 4 s

N035 · Availability and cost of foreign-currency funds. Good. Now look at how treasury shifted from a cost centre to a profit centre.
> 1 N: "Availability + cost of FC funds ✓" [F5]

N036 · Before the nineteen-nineties reforms, treasury was a cost centre focused mainly on statutory reserves and idle cash.
> 1 S: timeline "Pre-1990s Cost Centre → Post-1990s Profit Centre" [F13]

N037 · Market-determined exchange rates and interest-rate liberalisation turned treasury into a major profit engine for four clear reasons.
> 1 N: "Profit Centre: 4 Drivers" [F13, F14]

N038 · First, low credit risk, because counterparties are sovereigns, regulated banks, and central clearing houses.
> 1 N: "1. Low credit risk (sovereigns / banks / CCIL)" [F14]

N039 · Second, high leverage via money markets and swaps; third, low cost with few dealers and no branches; fourth, huge volume over thin margins.
> 1 N: "2. Leverage · 3. Low operating cost (no branches) · 4. Volume over thin margins" [F14]

N039a · Hold one caution on that word leverage. Leverage explains how a lean treasury earns on thin spreads, yet chasing return through high-leverage products is never an advantage of integration.
> 1 N: "Leverage explains thin-margin earnings, not a reason to integrate"

N041 · Treasury income comes from four sources: merchant spread, money-market deployment, investment coupons and dividends, and trading or arbitrage gains.
> 1 S: four income bars "Merchant · Money Market · Investments · Trading/Arbitrage" [F15]

N042 · Watch two classic exam traps on treasury income. First, are strategic stakes in a bank's own subsidiaries held for short-term trading profit?
> 1 C: Trap Card 1 "Subsidiary stakes → HFT trading?" · H: 4 s

N043 · No. Under RBI's twenty twenty-five directions, subsidiary, associate, and joint-venture stakes sit separately at cost and cannot enter the HFT trading book.
> 1 N: "Subsidiaries/JVs = sui generis at cost (NOT HFT) ✓" [F16]

N044 · Second trap: suppose stock prices are sliding. Can a commercial bank's equity desk short-sell listed shares to profit from the fall?
> 1 C: Trap Card 2 "Can Indian banks short-sell equities?" · H: 4 s

N045 · No. RBI prohibits short positions except in permitted derivatives and Central Government dated securities; equity short-selling is barred.
> 1 B: box "No equity short-selling (only G-secs & permitted derivatives)" [F10, F11]

N046 · Note one more current update: RBI discontinued the Investment Fluctuation Reserve, a dedicated buffer banks used to hold against bond price falls, from the eighteenth of May twenty twenty-six.
> 1 C: update card "IFR discontinued w.e.f. 18 May 2026" [F12] · H: 3 s

N047 · Now let us walk through covered interest arbitrage: borrowing one currency, converting and investing in another, and locking the exit exchange rate forward on day one so there is no open currency gamble.
> 1 S: calculator board "Covered Interest Arbitrage (illustrative)" [F17]

N048 · Here is our Kaveri Bank deal. The desk borrows one million US dollars for six months at four percent per annum; interbank spot is eighty-four rupees per dollar.
> 1 N: "Borrow USD 1,000,000 · 6m @ 4% p.a. · Spot ₹84.0000" [F17]

N049 · It converts those dollars to rupees, invests the rupees for six months at seven percent per annum, and locks in a six-month forward purchase of dollars at eighty-four point eight zero rupees.
> 1 N: "Invest INR @ 7% p.a. (6m) · 6m Fwd ₹84.8000" [F17]

N049a · Convert at spot first: one million dollars times eighty-four rupees gives eight crore forty lakh rupees.
> 1 S: keys "1000000 × 84 = 84,000,000" [F17]

N050 · Step one, dollar repayment after six months: halve the four percent annual rate to two percent. On your calculator, key one million times one point zero two, giving one million twenty thousand dollars to repay.
> 1 N: "1000000 × 1.02 = USD 1,020,000" [F17]

N051 · Step two, rupee maturity after six months: halve seven percent to three point five percent. Key eight crore forty lakh times one point zero three five, giving eight crore sixty-nine lakh forty thousand rupees.
> 1 N: "84,000,000 × 1.035 = ₹8,69,40,000" [F17]

N052 · Step three, buy dollars back at the locked forward rate of eighty-four point eight zero: divide eight crore sixty-nine lakh forty thousand by eighty-four point eight zero, giving one million twenty-five thousand two hundred and thirty-five dollars.
> 1 N: "86940000 ÷ 84.8 = USD 1,025,235.85" [F17]

N053 · Subtract the one million twenty thousand dollars owed: net arbitrage profit is five thousand two hundred and thirty-five dollars, or four lakh forty-four thousand rupees.
> 1 B: box "Profit = USD 5,235.85 (₹4,44,000)" [F17]

N054 · The commonest slip in this sum is forgetting to halve the annual interest rates for a six-month tenor; always match the rate to the tenor before you press multiply.
> 1 C: error card "Trap: using 4% & 7% instead of 2% & 3.5%"

N055 · Now check the interest-rate parity rate: parity simply means the forward rate adjusts by the ratio of the two interest returns so neither currency wins. Multiply spot eighty-four by one point zero three five, then divide by one point zero two, giving eighty-five point two three five three rupees per dollar.
> 1 N: "Parity Fwd = 84 × 1.035 ÷ 1.02 = ₹85.2353" · H: 5 s [F18]

N056 · If the six-month forward stood at eighty-five point two three five three, dividing our rupee maturity by that rate would leave exactly one million twenty thousand dollars and zero profit. That is why free arbitrage vanishes between freely convertible currencies.
> 1 N: "At parity: profit = USD 0.00 ✓" [F18]

N057 · Your turn on the numbers, and feel free to pause the video while you key this in. Borrow five lakh dollars for six months at five percent per annum; spot is eighty-five rupees; rupee deposit pays eight percent per annum; six-month forward is eighty-six rupees. What is the net rupee profit?
> 1 C: "Your Turn: USD 500k · 6m · USD 5% · INR 8% · Spot ₹85 · Fwd ₹86" [F17, F18] · H: 15 s

N058 · Check your rupee leg first. At spot eighty-five, five lakh dollars give four crore twenty-five lakh rupees; halve eight percent to four percent, so rupee maturity is four crore forty-two lakh rupees.
> 1 N: "₹4,42,00,000 − ₹4,40,75,000 = ₹1,25,000 (USD 1,453.49) ✓" [F17, F18]

N058l · Now check your dollar repayment: halve five percent to two point five percent, giving five lakh twelve thousand five hundred dollars, which at forward eighty-six costs four crore forty lakh seventy-five thousand rupees. Subtracting leaves a net profit of one lakh twenty-five thousand rupees.
> 1 N: "Now check your dollar repayment"

N058a · On short tenors like seven or fourteen days, we turn the small rupee forward premium into an annualised percentage on a three hundred and sixty-five day year, so we can compare it directly against domestic deposit rates.
> 1 C: "Annualised gain = (F − S) ÷ S × 365 ÷ days × 100 + foreign rate − rupee rate"

N058m · The formula is forward minus spot, divided by spot, times three hundred and sixty-five over the number of days, times one hundred; then add the foreign deposit rate and subtract the domestic rupee rate.
> 1 N: "The formula is forward minus"

N058b · Watch two traps here. Using a three hundred and sixty day year shifts the answer by several basis points. And since June twenty twenty-three, some numericals have no options at all: you type the figure directly, so your rounding to two decimal places must be exact.
> 1 T: "360-day year ✗ · typed answers since Jun 2023: round to 2 decimals"

N058c · Let us work one the way the July twenty twenty-four paper framed it as a treasury case. Kaveri Commercial Bank's Mumbai treasury has ten crore rupees spare for fourteen days. It can lend rupees domestically at six point zero zero percent a year, or buy dollars spot, place them abroad for fourteen days at four point two zero percent, and sell them fourteen days forward.
> 1 C: "Case · Kaveri Commercial Bank · ₹10 cr · 14 days · INR 6.00% · USD 4.20% · Spot 83.48/83.50 · 14d fwd 83.62/83.65"

N058n · Here are the two-way interbank quotes on the screen: spot is eighty-three point four eight, eighty-three point five zero; and fourteen-day forward is eighty-three point six two, eighty-three point six five.
> 1 N: "Here are the two-way interbank"

N058d · Step one: when Kaveri Bank buys dollars spot in the interbank market, which side does it pay, which side does it receive when selling forward, and what is the forward premium in rupees?
> 1 N: "Step 1: buy spot at? sell forward at? premium?" · H: 6 s

N058e · Remember how the quoting bank works: it buys low and sells high, so when we initiate the deal, we pay the higher offer and receive the lower bid. Buying dollars spot, Kaveri Bank pays eighty-three point five zero; selling forward, it receives eighty-three point six two, giving a forward premium of zero point one two rupees.
> 1 N: "Buy spot 83.50 · sell fwd 83.62 · premium ₹0.12"

N058f · Step two: turn that zero point one two rupee premium into an annualised percentage on a three hundred and sixty-five day year, rounded to two decimal places. Stop the video if you want a few more seconds.
> 1 N: "Step 2: premium % p.a.?" · H: 12 s

N058g · Key zero point one two, divide by eighty-three point five zero, times three hundred and sixty-five, divide by fourteen, times one hundred, equals three point seven four six eight. That rounds to three point seven five percent a year.
> 1 N: "0.12 ÷ 83.5 × 365 ÷ 14 × 100 = 3.7468 → 3.75%"

N058h · Step three: add the four point two zero percent foreign deposit rate, and compare the total against lending rupees at six point zero zero percent. What is the net annualised gain?
> 1 N: "Step 3: covered yield? gain over INR?" · H: 8 s

N058i · Three point seven four six eight plus four point two zero equals seven point nine four six eight, or seven point nine five percent. Subtract six point zero zero and you get one point nine four six eight, a gain of one point nine five percent a year. Notice that a three hundred and sixty day year would have given one point nine zero percent, a favourite wrong option.
> 1 N: "3.7468 + 4.20 = 7.9468 · − 6.00 = 1.9468 → 1.95% (360-day ✗ 1.90)"

N058j · Step four: which of the three books holds this fourteen-day deal, and is it arbitrage or speculation?
> 1 N: "Step 4: which book? arbitrage or speculation?" · H: 5 s

N058k · The trading book, because it is the bank's own deal rather than a customer hedge or a statutory reserve holding. And it is arbitrage, because both legs are locked on day one with no open currency risk.
> 1 N: "Trading book · covered arbitrage (both legs locked)"

N059 · Keep the contrast clean: arbitrage locks matched legs with near-zero market risk, whereas speculation takes an unhedged open position carrying full market risk.
> 1 S: 4-way sorting card "Arbitrage · Merchant · Trading · Speculation" · B: underline "near-zero market risk" [F19]

N059a · Tie the whole profit chapter together in one breath: match the rate to the tenor first, count three hundred and sixty-five days on short deals, and lock both legs for arbitrage.
> 1 N: "Tie the whole profit chapter"

N060 · Merchant business earns a client spread, trading takes short-term managed positions, and RBI caps a bank's net overnight open position limit in forex at twenty-five percent of total capital.
> 1 N: "NOOPL ≤ 25% total capital · AGL ≤ 6× capital" · M: add node "Profit centre" [F19, F20]

N061 · Check the motive. First, a dealer buys dollars overnight hoping the rupee weakens tomorrow. Arbitrage or speculation?
> 1 C: Pause Check Q1 "Unhedged overnight USD long → ?" · H: 4 s

N062 · Speculation, because it is an unhedged directional bet carrying full market risk.
> 1 N: "Q1: Speculation ✓" [F19]

N063 · Second, can a commercial bank short-sell a Central Government dated bond, or a listed company's equity share?
> 1 C: Pause Check Q2 "Short-sell G-sec or equity?" · H: 4 s

N064 · Only the Central Government dated security within RBI limits; short-selling listed equities is prohibited.
> 1 N: "Q2: Central G-sec only (equities barred) ✓" [F10, F11]

N065 · So treasury profit comes from volume, spread, and matched arbitrage, never from equity short sales or trading subsidiary stakes.
> 1 G: "Volume · Spread · Arbitrage (No equity shorts)"


## Chapter 3 · Globalisation and the treasury

N066 · Step outside India now. Think back to that parity sum for a second: why does covered interest arbitrage disappear between two freely convertible currencies?
> 1 S: recall card "Why does arbitrage vanish?" · H: 4 s

N067 · Because forward swap points, the gap between spot and forward rates, quickly adjust to match the exact interest-rate differential, bringing free profit down to zero.
> 1 N: "Swap points = rate gap → zero arbitrage ✓" [F18]

N068 · Globalisation links our economy to the world through freer cross-border flows.
> 1 S: world map with arrows linking Mumbai to London, New York, Singapore, Tokyo [F21]

N068a · Globalisation makes four cross-border movements easier: direct and indirect investment, transfer of wealth, free flow of capital, and exchange of technology and human resources.
> 1 C: "Globalisation eases: investment · wealth transfer · capital flow · technology + people"

N069 · One frequent misconception: does globalisation mean RBI stepped back and deregulated every market?
> 1 C: misconception card "Globalisation = Deregulation?" · H: 4 s

N070 · No. Globalisation is not deregulation. RBI, the Securities and Exchange Board of India or SEBI, the Insurance Regulatory and Development Authority of India or IRDAI, and Foreign Exchange Management Act or FEMA rules actively regulate markets and cross-border flows.
> 1 B: strike "Deregulation" · 2 N: "Globalisation ≠ Deregulation ✓" [F21]

N070a · The condition that helps globalisation is minimum regulatory intervention: fewer barriers to crossing borders, while regulators keep active watch. Fewer barriers, never zero rules.
> 1 C: "Helped by minimum regulatory intervention: fewer rules, not no rules"

N070b · Both points appeared in July twenty twenty-four: a question listing all four cross-border movements where every item was correct, and a question on the condition that helps globalisation.
> 1 N: "Past exam: Jul 2024 · four movements (all correct) · the helping condition"

N071 · Thirty-second refresher: capital-account deals change cross-border assets or liabilities; current-account deals cover trade, services, interest and travel.
> 1 S: two-bucket card "Capital Account (alters assets/liabilities) vs Current Account (trade/services/income)" [F22]

N072 · India has current-account convertibility, but only partial capital-account convertibility: capital flows are barred unless expressly permitted under FEMA schedules.
> 1 N: "Current = convertible · Capital = PARTIAL convertibility" [F23]

N073 · Sort the capital-account routes in two clean groups. First, Foreign Direct Investment or FDI, Foreign Portfolio Investment or FPI, and External Commercial Borrowings or ECB.
> 1 N: "Capital routes: FDI · FPI · ECB · ADR/GDR/FCCB · M&A" [F24]

N073a · Second, depository receipts like ADR and GDR, Foreign Currency Convertible Bonds or FCCB, and cross-border mergers are all capital-account routes as well.
> 1 N: "Second depository receipts like ADR"

N074 · Now test the trap: Kaveri Bank's Bengaluru client remits four lakh dollars abroad for royalty and technical collaboration fees. Capital account or current account?
> 1 C: trap card "Royalty & technical fees → Capital or Current?" · H: 4 s

N075 · Current account. If you picked capital account because it sounds like buying technology, remember royalties, technical collaboration fees, and consultancy all sit in the Current Account Transactions Rules.
> 1 B: box "Royalty & technical fees = Current Account ✓" [F25]

N076 · Globalisation reshaped Indian treasuries in three concrete ways. First, domestic yields and the rupee move with global rates and volatile portfolio flows.
> 1 N: "Impact 1: Global rate/FX linkage + FPI flow volatility" [F26]

N077 · Second, new market infrastructure arrived: the Clearing Corporation of India Limited, or CCIL, for guaranteed central clearing, and depositories for demat securities.
> 1 N: "Impact 2: CCIL (guaranteed CCP) · Depositories · SEBI · IRDAI" [F27]

N079 · Third, the product basket widened: rupee interest-rate derivatives, interest-rate futures, credit default swaps, contracts that insure against a borrower's default, and total return swaps, which pass on both interest and price moves on corporate bonds.
> 1 N: "Impact 3: Rupee IRDs · IRFs · CDS · TRS (2025–26 MDs)" [F29]

N080 · Now note one key global borrowing limit: a bank's overseas foreign-currency borrowing is capped at one hundred percent of its unimpaired Tier one capital, or ten million US dollars, whichever is higher.
> 1 B: box "Overseas FC Borrowing ≤ max(100% Tier I, USD 10m)" [F30]

N080a · Older textbooks still print fifty percent of Tier one as the ceiling. Today fifty percent is not the cap; it is the line where extra conditions begin.
> 1 C: trap card "cap = 50 % of Tier I ✗ · cap = 100 % of unimpaired Tier I or USD 10 m, whichever higher ✓ · 50 % = where extra conditions start · inside the cap: Nostro ODs not adjusted within 5 days" [F30, F31] · book check S5

N081 · Above fifty percent of Tier one capital, a bank needs a Board-approved policy, a twelve percent Capital to Risk-weighted Assets Ratio or CRAR, and a minimum three-year maturity; export-credit borrowings stay outside this cap.
> 1 N: ">50% Tier I: Board policy + 12% CRAR + 3-yr min · Export credit excluded" · M: add node "Globalisation" [F31, F32]

N081a · Carry this across into your exam sheet: minimum intervention is not deregulation, royalties sit on the current account, overseas borrowing caps at one hundred percent of Tier one or ten million dollars, and extra rules begin past fifty percent.
> 1 N: "Carry this across into your"

N082 · Two quick checks on cross-border flows. First, does an Indian company raising an ECB or completing a cross-border merger sit on the capital account or the current account?
> 1 C: Pause Check Q1 "Technical collaboration fees → ?" · H: 4 s

N083 · Capital account, because it changes cross-border assets or liabilities, unlike royalties and technical collaboration fees which stay on the current account.
> 1 N: "Q1: Current account ✓" [F25]

N084 · Second, does overseas borrowing raised specifically for export credit count inside the one hundred percent Tier one ceiling?
> 1 C: Pause Check Q2 "Export-credit overseas borrowing inside 100% Tier I cap?" · H: 4 s

N085 · No. Export-credit borrowing sits outside the cap, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier two capital.
> 1 N: "Q2: Outside the 100% ceiling ✓" [F32]

N086 · So our desk is linked to global flows under partial convertibility and active regulation, never deregulation.
> 1 G: "Partial Convertibility · Active Regulation · 100% Tier I Cap"


## Chapter 4 · The forex market the treasury trades in

N087 · Final leg of the class: the forex market itself. One number to carry across from overseas borrowing: what minimum CRAR does a bank need once it borrows past fifty percent of Tier one capital?
> 1 S: recall card ">50% Tier I overseas borrowing → min CRAR?" · H: 4 s

N088 · Twelve percent CRAR, alongside a Board policy and a three-year minimum maturity.
> 1 N: "12.0% CRAR + Board policy + 3-yr min ✓" [F31]

N089 · Six features define the forex market: global, virtual with no physical floor, screen-based, twenty-four-hour, two-way quotes, and narrow spreads.
> 1 C: "6 Forex Market Features" card (Global · Virtual OTC · Screen-based · 24-Hour · Two-way quotes · Narrow spread = liquidity) [F33]

N090 · A narrow bid-ask spread signals deep liquidity.
> 1 N: "BIS Apr 2025: $9.6 trillion/day · USD on 89.2% of trades" [F33]

N091 · Onshore rupee trading hours run from nine a.m. to five p.m., though banks may deal beyond those hours within position limits. The rupee is partly convertible, yet deeply liquid.
> 1 N: "Onshore 9 a.m.–5 p.m. IST · Beyond-hours dealing allowed" [F34]

N093 · Now picture Kaveri Bank's Nostro account, which is our bank's own dollar account held with a correspondent bank in New York. Do idle dollars sitting there overnight earn good interest automatically?
> 1 C: misconception card "Nostro balance earns automatic interest?" · H: 4 s

N094 · Usually not. A Nostro is a current account, so it typically earns little or nothing unless treasury arranges an overnight sweep or placement.
> 1 B: box "Nostro: usually little or no interest unless sweep / placement (practice, not an RBI rule)" [F36]

N095 · Treasury may deploy foreign-currency surplus in overnight placements, or in overseas money-market instruments and sovereign debt with residual maturity, meaning remaining time to maturity, under one year rated at least double A minus or double A three.
> 1 N: "FC Surplus: Overnight · Overseas MM/Sovereign <1 yr rated ≥ AA- / Aa3" [F36]

N096 · And unused Foreign Currency Non-Resident Bank, or FCNR B, deposits may be invested in overseas fixed-income instruments matching the deposit maturity.
> 1 N: "FCNR(B) → matching LT debt · Nostro → permitted FC loans" · M: add node "Forex market" [F36]

N097 · Check that credit-rating floor: what is the minimum international rating for overseas money-market instruments under RBI's active Master Direction?
> 1 C: Pause Check Q1 "Min rating for <1 yr overseas MM/sovereign debt?" · H: 4 s

N098 · At least double A minus by S and P or Fitch, or double A three by Moody's, with residual maturity under one year.
> 1 N: "Q1: ≥ AA(-) (S&P/Fitch) or Aa3 (Moody's), <1 yr ✓" [F36]

N101 · Picture the forex desk in one line: virtual, round-the-clock, and liquid, where an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
> 1 G: "Virtual · 24-Hour · Sweep Idle Nostro"

N101a · Before we wrap up, let us run a six-question past-exam round in fresh words: negative wording, statements, a mini-case, and two typed numericals.
> 1 C: "Past-exam round"

N101b · Question one, pick the item that is not a function of an integrated treasury: A, maintaining CRR and SLR; B, managing liquidity and internal transfer pricing; C, arranging insurance for cash in transit at branches; or D, hedging the balance sheet's interest-rate risk with permitted derivatives. Which option is it?
> 1 C: "Q1 · NOT a treasury function? A reserves · B liquidity / FTP · C cash-in-transit insurance · D IRR hedging" · H: 5 s

N101c · Option C. Cash-in-transit insurance is a branch administration job, not a treasury function.
> 1 N: "Q1 → C"

N101d · Question two, pick the item that is not an advantage of an integrated treasury: A, one view of liquidity and ALM; B, desks that feed each other; C, dealing in high-leverage products for a higher return on capital; or D, shared systems and stronger risk control. Which option is it?
> 1 C: "Q2 · NOT an advantage? A ALM view · B desk synergy · C high-leverage for RoC · D shared systems" · H: 5 s

N101e · Option C. Integration is for coordinated liquidity, hedging, and prudent arbitrage, never for chasing return through leverage.
> 1 N: "Q2 → C"

N101f · Question three, three statements on globalisation. One, it eases investment, wealth transfer, capital flow, and the exchange of technology and people. Two, it is helped by minimum regulatory intervention. Three, it means RBI and FEMA stop regulating capital flows. Which statements are correct?
> 1 C: "Q3 · globalisation: 1 four movements · 2 minimum intervention · 3 no regulation" · H: 6 s

N101g · One and two only. India still has partial capital-account convertibility under active RBI and FEMA rules.
> 1 N: "Q3 → 1 and 2 only"

N101h · Question four, no options, type the answer to two decimal places, and pause the video if you want extra time. A bank can lend rupees domestically for seven days at four percent a year, or buy dollars spot at eighty point zero zero, place them abroad for seven days at one point five zero percent, and sell them seven days forward at eighty point zero seven. What is the yearly arbitrage gain on a three hundred and sixty-five day year?
> 1 C: "Q4 · typed · INR 4% · spot 80.00 · fwd 80.07 · USD 1.50% · 7 days" · H: 15 s

N101i · Two point zero six percent. The forward premium, zero point zero seven divided by eighty, times three hundred and sixty-five over seven, times one hundred, is four point five six two five percent. Add one point five zero percent to get six point zero six two five percent, then subtract four percent for two point zero six percent.
> 1 N: "0.07 ÷ 80 × 365 ÷ 7 × 100 = 4.5625 · + 1.50 − 4.00 = 2.06%"

N101j · Question five, a mini-case. On Monday the forex desk buys dollars for settlement on Wednesday; the global desk arranges an ECB; and the securities desk buys Government securities for its SLR. Name the value date for the dollar deal, and the markets for the other two.
> 1 C: "Q5 · Mon → Wed dollar deal · ECB · G-secs for SLR: value date + markets?" · H: 8 s

N101k · Spot, in the forex market. The ECB sits in the global market. And the Government securities are SLR securities in the securities market.
> 1 N: "Spot (Forex) · Global · Securities (G-secs, SLR)"

N101l · Question six, no options. A bank's unimpaired Tier one capital is eight hundred crore rupees. Up to what amount, in crore, can it borrow foreign currency abroad for non-export purposes before the extra conditions start?
> 1 C: "Q6 · typed · Tier 1 ₹800 cr · borrow up to? before extra conditions" · H: 8 s

N101m · Four hundred crore rupees. Fifty percent of Tier one is where the Board policy, twelve percent CRAR, and three-year maturity begin; the ceiling itself is the full eight hundred crore.
> 1 N: "50% = ₹400 cr · ceiling 100% = ₹800 cr"


## Close

N102 · Final mixed check across tonight's traps: a bank remits royalty abroad and short-sells a listed stock. Which one breaks RBI rules?
> 1 C: Mixed Check "Royalty remittance vs Short-selling listed equity" · H: 4 s

N103 · The short sale. Royalty is a current-account remittance under FEMA rules; short sales are permitted only in Central Government dated securities and permitted derivatives.
> 1 N: "Equity short sale = BARRED · Royalty = Current Account ✓" [F10, F11, F25]

N104 · Five parts went on the board tonight. Say each one out loud before we close.
> 1 S: Mind Map C with 5 blank branches around "The Desk" · H: 6 s

N105 · Integration, functions, profit centre, globalisation, and the forex market.
> 1 M: reveal full 5-branch map · 2 C: "Scope: C1.1–C1.3, C2.1 features/surplus, C2.4 ceiling"

N105a · Four short lines to carry out of the room. Three roles and three books run treasury, with branch admin like cash-in-transit insurance outside the door.
> 1 N: "Four short lines to carry"

N105b · Match the rate to the tenor, count three hundred and sixty-five days on short deals, and remember equity short sales and trading subsidiary stakes are barred.
> 1 N: "Match the rate to the"

N105c · Globalisation means minimum intervention rather than deregulation, with fifty percent of Tier one triggering extra overseas borrowing rules.
> 1 N: "Globalisation means minimum intervention rather"

N105d · And an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
> 1 N: "And an idle Nostro earns"

N106 · Before our next session, try one short sum on paper: borrow two lakh dollars at four percent per annum for six months, spot eighty-four rupees, rupee rate seven percent per annum, six-month forward eighty-five rupees, and find the net rupee profit.
> 1 C: Homework card "USD 200k · 6m · 4% USD / 7% INR · Spot ₹84 · Fwd ₹85 (check: ₹48,000)"

N107 · We opened at nine a.m. with three desks sitting together because markets spill over. Next class, a dealer books a large trade and his own manager confirms it. What goes wrong when the same desk checks its own deal?
> 1 S: preview card "Next class: Front, Mid & Back Office Segregation" · H: 3 s

N108 · Desk closed for tonight. Stretch, switch off, and we will pick up treasury controls in the next OfficerOS session.
> 0 S: end card
