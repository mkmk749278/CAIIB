# C01 · "Integrated treasury: what it is, why it pays, and the world it trades in" · CLASS EDITION (script c4, with cue sheet)
* Status: **c4 locked (2026-12-13, batch 6)**: strict Gemini listen-and-adjust 7/7 → 9/9 (`gemini_edits_batch6.md`), every edit checked; content review `course/bfm/_batches/review_batch6.md` 0 H / 0 M / 1 L (no change: N052 rounding keeps N053's profit). Previous version kept as `script_class_c3.md`. Earlier: **c3 locked**, 2026-12-06: re-review `review_c2.md` ADOPT WITH FIXES (0 H, 1 M, 5 L), all applied (fact-sheet summary, F33, cues, header; "overseas gold borrowing" dropped from the N080a card, not confirmed in 5(a)); no further round. **c2**, 2026-12-06: independent review `review_c1.md` ADOPT WITH FIXES (2 H, 4 M, 9 L); every High and Medium fixed and Lows 7–15 applied (CRR daily minimum back to 90 % from 1 Dec 2026; overseas borrowing "whichever is higher" + trap "50 % ✗"; trims). Re-review c2 pending before lock. c1 Gemini draft, 2026-11-24.
- **pq6 (2026-12-14) LOCKED: past-question pass, batch 6** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq6.md` 1 H / 5 M / 9 L fixed).
* Plan: course/bfm/C/plans_C.md §C01 (v4 split: C01 = C1.1, C1.2, C1.3, C2.1 market features & FC surplus, C2.4 overseas borrowing ceiling, plus A1.4 integrated treasury scope; C1.4 & rest of A1.4 in C01b; all 16 v3 depth additions covered). Course order v4: Module B → C01 → C01b → C02.
* Syllabus: C1.1 (The concept; functions of integrated treasury), C1.2 (The process of globalisation), C1.3 (Evolving role of treasury as profit centre), C2.1 (Products of foreign exchange markets — features, FC surplus, nostro), C2.4 (Domestic and global markets — overseas borrowing ceiling).
* Facts: C01_fact_sheet, rows cited as [F1]–[F36]. Sums: C01_numericals (verified two independent ways in Python Decimal). Practice: C01_practice. Map nodes: C01_map_nodes.
* Rule version (opening card): "FEMA 1999 ss. 2, 5, 6 · FEM (Current Account Transactions) Rules, 2000 · RBI MD – Risk Management & Inter-Bank Dealings (updated 3 Dec 2026) · RBI Commercial Banks – Investment Portfolio Directions, 2025 (updated 1 Oct 2026), ALM Directions, 2025 & CRR/SLR Directions, 2025 (updated 27 Nov 2026) · Short Sale Directions, 2018 · Rupee IRD Directions, 2025 & Credit Derivatives Directions, 2026 · RBI TCCFM Press Release (4 Nov 2026) · FEDAI Rules 10th Ed. (20 Aug 2026) · BIS Triennial Survey (Apr 2025) · as at 31 December 2026".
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

N001 · [warmly] Hello everyone, and welcome to the trading floor. Today we begin treasury management, starting with why three desks became one.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Integrated Treasury: What, Why, and the World"

N002 · Two questions from earlier lessons to start.
> 1 S: warm-up desk icon + 8-function calculator icon

N003 · From liquidity risk in our previous module: which function inside a bank controls the stock of H-Q-L-A, High-Quality Liquid Assets?
> 1 S: recall card "Who controls the HQLA stock?" · H: 3 s

N004 · The treasury's liquidity function, so liquid assets can be sold at once in stress.
> 1 N: "Treasurer controls HQLA stock ✓" [F4]

N005 · Now reach further back to international banking: what determines the forward premium or discount between two currencies?
> 1 S: recall card "What drives forward premium/discount?" · H: 3 s

N006 · The interest-rate differential between the two currencies drives the forward premium or discount, not market volatility.
> 1 N: "Forward points = interest-rate differential ✓" [F18]

N007 · Treasury products appear almost every exam cycle, so today is one picture and one worked arbitrage sum.
> 1 C: Importance Map badge "6/7 cycles · 27/100 marks in Module C"


## Opening

N009 · It is nine a.m. at Kaveri Commercial Bank's Mumbai treasury. Money-market, forex, and bond dealers sit at one desk.
> 1 S: Mumbai treasury floor (illustrative); three desks merged into one long trading desk [F1]

N010 · Earlier, Indian banks kept those three desks in separate rooms. Why did banks merge them under one roof?
> 1 S: split screen "Separate Rooms" vs "One Integrated Desk" · H: 3 s

N011 · Some think it saves rent; others, that one market's shock spills into the others. Let us check.
> 1 C: two-choice card "A: Save rent · B: Markets spill into each other"


## Chapter 1 · From separate desks to one integrated treasury

N012 · First, what is an integrated treasury? It unites domestic money-market, foreign-exchange, and securities desks into one coordinated unit.
> 1 S: three desks snapping together into one hub · 2 N: "Integrated Treasury = Money Market + Forex + Securities" [F1]

N012a · Exam books group treasury products into four markets: the forex market, the money market, the securities market with S-L-R and non-S-L-R bonds, and the global market with A-D-R, G-D-R, E-C-B and trade credit.
> 1 C: "Four markets: Forex · Money · Securities (SLR / non-SLR) · Global (ADR · GDR · ECB · trade credit)"

N012b · Inside forex, keep the four value dates ready: cash settles the same day, tom the next working day, spot on the second working day, and forward anywhere beyond spot.
> 1 C: "Value dates: Cash T+0 · Tom T+1 · Spot T+2 · Forward > spot"

N014 · The real reason for integration is spillover: a shift in rupee liquidity immediately moves forex swaps and bond yields.
> 1 N: "Spillover across markets → switch surpluses & deficits" [F1, F2]

N015 · Seven drivers: cross-currency cash management, arbitrage, capital inflows, corporate hedging, risk management, technology, and reserves.
> 1 C: "7 Drivers" card (cash across currencies · arbitrage · FDI/FPI/ECB · corporate hedging · risk · technology · reserves) [F2]

N015a · Put together, these give an integrated treasury its advantages: one view of liquidity and A-L-M, desks that feed each other, lower running cost, and tighter risk and statutory control.
> 1 C: "Advantages: one liquidity / ALM view · desks feed each other · lower cost · tighter risk + statutory control"

N015b · Now the negative-wording trap. Dealing in high-leverage products just to earn a higher return on capital is NOT an advantage of an integrated treasury; integration exists for prudent balance-sheet and client management within limits.
> 1 T: "High-leverage products for higher RoC = an advantage ✗"

N015c · That exact "which is NOT an advantage" question came up in December twenty twenty-three.
> 1 N: "Past exam: Dec 2023 · 'NOT an advantage'"

N016 · Treasury only parks spare cash left over by branches? Let us break that belief.
> 1 C: misconception card "Only parks spare cash?" · H: 3 s

N017 · Under current R-B-I rules, integrated treasury runs five active functions across the whole balance sheet.
> 1 B: strike "Only parks spare cash" · 2 N: "5 Core Functions" [F3–F7]

N018 · Function one is statutory reserves: maintaining C-R-R at three percent of N-D-T-L — Net Demand and Time Liabilities — earning zero interest from R-B-I.
> 1 N: "1. Reserves: CRR 3.0% NDTL (0% interest)" [F3]

N019 · Watch the dates. From mid-October twenty twenty-six the daily minimum was ninety-nine percent of required C-R-R.
> 1 C: card "Daily CRR minimum: 90 % → 99 % (fortnight from 16 Oct 2026, RBI/2026-27/290) → 90 % again (fortnight from 1 Dec 2026, RBI/2026-27/310) ✓" [F3]

N019a · From the first of December twenty twenty-six, R-B-I put it back to ninety percent. So today: ninety.
> 1 B: circle "90 % today" [F3]

N020 · Alongside C-R-R, treasury maintains S-L-R at eighteen percent of N-D-T-L in cash, bullion, or unencumbered approved government securities.
> 1 N: "SLR 18% NDTL (cash / gold / approved G-secs)" [F3]

N020a · Alongside the reserves, treasury files the regulatory returns to R-B-I on time: reserve compliance, forex positions and liquidity.
> 1 N: "+ regulatory returns to RBI: reserves · forex positions · liquidity"

N021 · Function two is global liquidity, Asset-Liability Management or A-L-M, and transfer pricing: the treasury head sits on the Asset-Liability Committee, A-L-C-O, and prices internal funds.
> 1 N: "2. Liquidity, ALM & internal transfer pricing (ALCO)" [F4]

N022 · Function three is merchant and advisory service: quoting customer hedges and, in most banks, confirming foreign-currency funds before branches sanction a loan.
> 1 N: "3. Merchant hedging & FC-loan funding clearance" [F5]

N023 · Why must treasury clear a foreign-currency loan first? Because treasury verifies both availability and cost of foreign-currency funds.
> 1 C: "FC loan check: availability + cost of FC funds" [F5]

N024 · Function four is investment and trading across Held to Maturity or H-T-M, Available for Sale or A-F-S, and Fair Value Through Profit and Loss, F-V-T-P-L, including the daily-valued Held for Trading, H-F-T, book.
> 1 N: "4. Investments (HTM / AFS / FVTPL-HFT) & FX trading" [F6]

N025 · Function five is risk management: hedging the bank's own balance-sheet interest-rate and currency risks with permitted derivatives.
> 1 N: "5. Balance-sheet risk management (IRS, swaps, FRAs)" [F7]

N025a · Keep one boundary sharp. Arranging insurance for physical cash in transit is a branch administration job, NOT a function of an integrated treasury.
> 1 T: "Insurance for cash in transit = treasury function ✗ (branch admin)"

N025b · The examiner rarely asks you to list the five functions. He asks which one is NOT a function, and slips in a branch job like cash-in-transit insurance. That form appeared again and again in December twenty twenty-three, and treasury operations came back as a full case study in December twenty twenty-five.
> 1 N: "Past exam: Dec 2023 'NOT a function' · Dec 2025 treasury case study"

N026 · Exams love mixing up the three roles and the three books, so keep them in separate columns.
> 1 S: two-column comparison board "3 Roles" vs "3 Books" [F8, F9]

N027 · The three roles are liquidity management, proprietary trading, and risk management.
> 1 N: "Roles: Liquidity · Proprietary · Risk" [F8]

N028 · Three books: the A-L-M book for reserves and liquid assets, the merchant book for clients, and the trading book, say G-secs held for price gains.
> 1 N: "Books: ALM (reserves/HQLA) · Merchant (clients) · Trading (HFT/FX)" · M: add nodes "Integration" & "Functions" [F9]

N029 · Roles and books, tested. Question one: which book holds a corporate exporter's forward hedge?
> 1 C: Pause Check Q1 "Exporter's forward hedge → which book?" · H: 3 s

N030 · The merchant book, because it serves an external customer rather than balance-sheet reserves or proprietary bets.
> 1 N: "Q1: Merchant book ✓" [F9]

N031 · Question two, a twist: what is the daily minimum C-R-R today?
> 1 C: Pause Check Q2 "Daily minimum CRR today?" · H: 3 s

N032 · Ninety percent of required C-R-R. The ninety-nine percent rule ran only from mid-October to the end of November twenty twenty-six.
> 1 N: "Q2: 90 % daily minimum ✓ (99 % only 16 Oct – 30 Nov 2026)" [F3]

N033 · The picture to keep: integrated treasury bridges branches and markets across three roles and three books.
> 1 G: "Bridge · 3 Roles · 3 Books"


## Chapter 2 · Treasury as a profit centre and covered interest arbitrage

N034 · Now where the money comes from. Before a branch sanctions a foreign-currency loan, what two things must treasury confirm?
> 1 S: recall card "FC loan clearance = ?" · H: 3 s

N035 · Availability and cost of foreign-currency funds. Good. Now let us see why treasury became a profit centre.
> 1 N: "Availability + cost of FC funds ✓" [F5]

N036 · Before the nineteen-nineties reforms, treasury was a cost centre focused mainly on statutory reserves and idle cash.
> 1 S: timeline "Pre-1990s Cost Centre → Post-1990s Profit Centre" [F13]

N037 · Market-determined exchange rates and interest-rate liberalisation turned treasury into a major profit engine for four clear reasons.
> 1 N: "Profit Centre: 4 Drivers" [F13, F14]

N038 · First, low credit risk, because counterparties are sovereigns, regulated banks, and central clearing houses.
> 1 N: "1. Low credit risk (sovereigns / banks / CCIL)" [F14]

N039 · Second, high leverage via money markets and swaps; third, low cost with few dealers and no branches; fourth, huge volume over thin margins.
> 1 N: "2. Leverage · 3. Low operating cost (no branches) · 4. Volume over thin margins" [F14]

N039a · One caution on that word leverage. It explains how treasury earns on thin margins; it is not a reason to integrate, and chasing return through high-leverage products is never listed as an advantage.
> 1 N: "Leverage explains thin-margin earnings, not a reason to integrate"

N041 · Treasury income comes from four sources: merchant spread, money-market deployment, investment coupons and dividends, and trading or arbitrage gains.
> 1 S: four income bars "Merchant · Money Market · Investments · Trading/Arbitrage" [F15]

N042 · Watch two classic traps here. First, are strategic stakes in a bank's subsidiaries held for short-term trading profit?
> 1 C: Trap Card 1 "Subsidiary stakes → HFT trading?" · H: 3 s

N043 · No. Under R-B-I's twenty twenty-five directions, subsidiary, associate, and joint-venture stakes sit separately at cost and cannot enter H-F-T.
> 1 N: "Subsidiaries/JVs = sui generis at cost (NOT HFT) ✓" [F16]

N044 · Second trap: many officers think a bank's equity desk can short-sell listed shares when markets fall. Can it?
> 1 C: Trap Card 2 "Can Indian banks short-sell equities?" · H: 3 s

N045 · No. R-B-I prohibits short positions except in permitted derivatives and Central Government dated securities; equity short-selling is barred.
> 1 B: box "No equity short-selling (only G-secs & permitted derivatives)" [F10, F11]

N046 · Note one more update: R-B-I discontinued the Investment Fluctuation Reserve from eighteen May twenty twenty-six.
> 1 C: update card "IFR discontinued w.e.f. 18 May 2026" [F12] · H: 3 s

N047 · Now pick up your calculator for covered interest arbitrage, our one worked sum in this class.
> 1 S: calculator board "Covered Interest Arbitrage (illustrative)" [F17]

N048 · Kaveri Bank borrows one million U-S dollars for six months at four percent per annum; spot is eighty-four rupees.
> 1 N: "Borrow USD 1,000,000 · 6m @ 4% p.a. · Spot ₹84.0000" [F17]

N049 · It invests the rupees for six months at seven percent per annum, and buys six-month forward dollars at eighty-four eighty.
> 1 N: "Invest INR @ 7% p.a. (6m) · 6m Fwd ₹84.8000" [F17]

N049a · Convert at spot first: one million times eighty-four gives eight crore forty lakh rupees.
> 1 S: keys "1000000 × 84 = 84,000,000" [F17]

N050 · Step one, dollar repayment: halve four percent to two percent. Key one million times one point zero two equals one million twenty thousand dollars.
> 1 N: "1000000 × 1.02 = USD 1,020,000" [F17]

N051 · Step two, rupee maturity: eight crore forty lakh times one point zero three five equals eight crore sixty-nine lakh forty thousand.
> 1 N: "84,000,000 × 1.035 = ₹8,69,40,000" [F17]

N052 · Step three, convert back at eighty-four eighty: divide that rupee maturity by eighty-four point eight, giving one million twenty-five thousand two hundred thirty-five dollars.
> 1 N: "86940000 ÷ 84.8 = USD 1,025,235.85" [F17]

N053 · Subtract one million twenty thousand owed: net arbitrage profit is five thousand two hundred thirty-five dollars, or four lakh forty-four thousand rupees.
> 1 B: box "Profit = USD 5,235.85 (₹4,44,000)" [F17]

N054 · The commonest mistake is forgetting to halve the annual rates for six months; always match rate to tenor first.
> 1 C: error card "Trap: using 4% & 7% instead of 2% & 3.5%"

N055 · Now test parity: eighty-four times one point zero three five, divided by one point zero two, gives eighty-five point two three five three.
> 1 N: "Parity Fwd = 84 × 1.035 ÷ 1.02 = ₹85.2353" · H: 5 s [F18]

N056 · Dividing rupee maturity by eighty-five point two three five three leaves zero profit. That is why arbitrage vanishes between freely convertible currencies.
> 1 N: "At parity: profit = USD 0.00 ✓" [F18]

N057 · Your turn. Borrow five lakh dollars for six months at five percent; spot eighty-five; rupee deposit eight percent; forward eighty-six. Find rupee profit.
> 1 C: "Your Turn: USD 500k · 6m · USD 5% · INR 8% · Spot ₹85 · Fwd ₹86" · H: 15 s [F17, F18]

N058 · Repayment costs four crore forty lakh seventy-five thousand; rupee maturity is four crore forty-two lakh. Your net profit is one lakh twenty-five thousand rupees.
> 1 N: "₹4,42,00,000 − ₹4,40,75,000 = ₹1,25,000 (USD 1,453.49) ✓" [F17, F18]

N058a · For short tenors like seven or fourteen days, the exam asks the same arbitrage as a yearly percentage, on a three-hundred-sixty-five-day year. Forward premium per cent is forward minus spot, divided by spot, times three hundred sixty-five over the days, times one hundred. Add the foreign deposit rate, then subtract the rupee rate.
> 1 C: "Annualised gain = (F − S) ÷ S × 365 ÷ days × 100 + foreign rate − rupee rate"

N058b · Two traps here. A three-hundred-sixty-day year shifts the answer by a few basis points. And since June twenty twenty-three, some numericals come with no options: you type the figure, so the rounding must be right.
> 1 T: "360-day year ✗ · typed answers since Jun 2023: round to 2 decimals"

N058c · Let us work one the way the July twenty twenty-four paper set it, as a treasury case. Kaveri Commercial Bank's Mumbai treasury has ten crore rupees spare for fourteen days. It can lend rupees here at six point zero zero per cent a year, or buy dollars spot, place them abroad for fourteen days at four point two zero per cent, and sell the dollars fourteen days forward. Interbank spot is eighty-three point four eight, eighty-three point five zero; fourteen-day forward is eighty-three point six two, eighty-three point six five.
> 1 C: "Case · Kaveri Commercial Bank · ₹10 cr · 14 days · INR 6.00% · USD 4.20% · Spot 83.48/83.50 · 14d fwd 83.62/83.65"

N058d · Step one: which spot rate does the bank pay for its dollars, which forward rate does it get when it sells them, and what is the forward premium in rupees?
> 1 N: "Step 1: buy spot at? sell forward at? premium?" · H: 8 s

N058e · Buying spot, it pays the higher rate, eighty-three point five zero. Selling forward, it gets the lower rate, eighty-three point six two. The premium is zero point one two rupees.
> 1 N: "Buy spot 83.50 · sell fwd 83.62 · premium ₹0.12"

N058f · Step two: turn that premium into a yearly percentage, to two decimals.
> 1 N: "Step 2: premium % p.a.?" · H: 12 s

N058g · Key zero point one two, divide by eighty-three point five, times three six five, divide by fourteen, times one hundred, equals: three point seven four six eight. That rounds to three point seven five per cent a year.
> 1 N: "0.12 ÷ 83.5 × 365 ÷ 14 × 100 = 3.7468 → 3.75%"

N058h · Step three: what does the covered dollar route earn in all, and how much better is it than lending rupees here?
> 1 N: "Step 3: covered yield? gain over INR?" · H: 8 s

N058i · Three point seven four six eight plus four point two equals seven point nine four six eight, about seven point nine five per cent. Minus six gives one point nine four six eight: a gain of one point nine five per cent a year. A three-hundred-sixty-day year would have given one point nine zero, a wrong option the examiner loves.
> 1 N: "3.7468 + 4.20 = 7.9468 · − 6.00 = 1.9468 → 1.95% (360-day ✗ 1.90)"

N058j · Step four: which of the three books holds this deal, and is it arbitrage or speculation?
> 1 N: "Step 4: which book? arbitrage or speculation?" · H: 6 s

N058k · The trading book, because it is the bank's own deal, not a customer hedge or a reserve holding. And it is arbitrage, because both legs are locked on day one, leaving no open currency risk.
> 1 N: "Trading book · covered arbitrage (both legs locked)"

N059 · Write this down: arbitrage locks matched legs with near-zero market risk; speculation takes an unhedged open position carrying full market risk.
> 1 S: 4-way sorting card "Arbitrage · Merchant · Trading · Speculation" · B: underline "near-zero market risk" [F19]

N060 · Merchant business earns a client spread, trading takes short-term managed positions, and R-B-I caps overnight open forex positions at twenty-five percent of total capital.
> 1 N: "NOOPL ≤ 25% total capital · AGL ≤ 6× capital" · M: add node "Profit centre" [F19, F20]

N061 · Name the motive. Question one: a dealer buys dollars overnight hoping the rupee falls tomorrow. Arbitrage or speculation?
> 1 C: Pause Check Q1 "Unhedged overnight USD long → ?" · H: 3 s

N062 · Speculation, because it is an unhedged directional bet carrying full market risk.
> 1 N: "Q1: Speculation ✓" [F19]

N063 · Question two: can a commercial bank short-sell a Central Government dated bond, or a listed company's equity share?
> 1 C: Pause Check Q2 "Short-sell G-sec or equity?" · H: 3 s

N064 · Only the Central Government dated security within R-B-I limits; short-selling equities is prohibited.
> 1 N: "Q2: Central G-sec only (equities barred) ✓" [F10, F11]

N065 · Where profit really comes from: volume, spread, and matched arbitrage, never from equity short sales or subsidiary stakes.
> 1 G: "Volume · Spread · Arbitrage (No equity shorts)"


## Chapter 3 · Globalisation and the treasury

N066 · The wider world next. But why does covered interest arbitrage disappear between two freely convertible currencies?
> 1 S: recall card "Why does arbitrage vanish?" · H: 3 s

N067 · Because swap points quickly adjust to match the exact interest-rate differential, bringing profit to zero.
> 1 N: "Swap points = rate gap → zero arbitrage ✓" [F18]

N068 · Now step outside India: globalisation links our economy to the world through freer cross-border flows.
> 1 S: world map with arrows linking Mumbai to London, New York, Singapore, Tokyo [F21]

N068a · Globalisation makes four cross-border movements easier: direct and indirect investment, transfer of wealth, free flow of capital, and exchange of technology and human resources.
> 1 C: "Globalisation eases: investment · wealth transfer · capital flow · technology + people"

N069 · Globalisation means R-B-I stepped back and deregulated everything? That is a favourite exam trap.
> 1 C: misconception card "Globalisation = Deregulation?" · H: 3 s

N070 · Globalisation is not deregulation. R-B-I, S-E-B-I, I-R-D-A-I, and FAY-ma rules actively regulate every market and cross-border flow.
> 1 B: strike "Deregulation" · 2 N: "Globalisation ≠ Deregulation ✓" [F21]

N070a · So what is the condition that helps globalisation? Minimum regulatory intervention: fewer barriers to crossing borders, while the regulators keep watch. Fewer rules, not no rules.
> 1 C: "Helped by minimum regulatory intervention: fewer rules, not no rules"

N070b · Both points came up in July twenty twenty-four: a list of the four movements where every item was right, and a question on the condition that helps globalisation.
> 1 N: "Past exam: Jul 2024 · four movements (all correct) · the helping condition"

N071 · Thirty-second refresher: capital-account deals change cross-border assets or liabilities; current-account deals cover trade, services, interest and travel.
> 1 S: two-bucket card "Capital Account (alters assets/liabilities) vs Current Account (trade/services/income)" [F22]

N072 · India has current-account convertibility, but only partial capital-account convertibility: capital flows are barred unless expressly permitted under FAY-ma schedules.
> 1 N: "Current = convertible · Capital = PARTIAL convertibility" [F23]

N073 · Sort these routes carefully: F-D-I, F-P-I, E-C-B, A-D-R, G-D-R, F-C-C-B, and cross-border mergers are all capital-account routes.
> 1 N: "Capital routes: FDI · FPI · ECB · ADR/GDR/FCCB · M&A" [F24]

N074 · Now the trap: our Bengaluru client remits four hundred thousand dollars for royalty and technical fees. Capital account or current account?
> 1 C: trap card "Royalty & technical fees → Capital or Current?" · H: 3 s

N075 · Current account. Royalties, technical collaboration fees, and consultancy sit in the Current Account Transactions Rules, not the capital account.
> 1 B: box "Royalty & technical fees = Current Account ✓" [F25]

N076 · Globalisation reshaped Indian treasuries in three concrete ways. First, domestic yields and the rupee move with global rates and volatile portfolio flows.
> 1 N: "Impact 1: Global rate/FX linkage + FPI flow volatility" [F26]

N077 · Second, new infrastructure arrived: C-C-I-L for guaranteed central clearing, and depositories for demat securities.
> 1 N: "Impact 2: CCIL (guaranteed CCP) · Depositories · SEBI · IRDAI" [F27]

N079 · Third, the product basket widened: rupee interest-rate derivatives, interest-rate futures, credit default swaps, and total return swaps on corporate bonds.
> 1 N: "Impact 3: Rupee IRDs · IRFs · CDS · TRS (2025–26 MDs)" [F29]

N080 · One global limit: a bank's overseas foreign-currency borrowing is capped at one hundred percent of unimpaired Tier One, or ten million dollars, whichever is higher.
> 1 B: box "Overseas FC Borrowing ≤ max(100% Tier I, USD 10m)" [F30]

N080a · Older books say fifty percent of Tier One. Today fifty percent is not the cap; it is where extra conditions start.
> 1 C: trap card "cap = 50 % of Tier I ✗ · cap = 100 % of unimpaired Tier I or USD 10 m, whichever higher ✓ · 50 % = where extra conditions start · inside the cap: Nostro ODs not adjusted within 5 days" [F30, F31] · book check S5

N081 · Above fifty percent of Tier One, banks need a Board policy, twelve percent C-R-A-R — Capital to Risk-weighted Assets Ratio — and three-year maturity; export-credit loans sit outside.
> 1 N: ">50% Tier I: Board policy + 12% CRAR + 3-yr min · Export credit excluded" · M: add node "Globalisation" [F31, F32]

N082 · Flows, tested. Question one: are overseas technical collaboration fees a capital-account or current-account flow?
> 1 C: Pause Check Q1 "Technical collaboration fees → ?" · H: 3 s

N083 · Current-account flow under the Current Account Transactions Rules.
> 1 N: "Q1: Current account ✓" [F25]

N084 · Question two: does overseas borrowing raised specifically for export credit count inside the one hundred percent Tier One ceiling?
> 1 C: Pause Check Q2 "Export-credit overseas borrowing inside 100% Tier I cap?" · H: 3 s

N085 · No. Export-credit borrowing stays outside, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier Two capital.
> 1 N: "Q2: Outside the 100% ceiling ✓" [F32]

N086 · So our desk is linked to global flows under partial convertibility and active regulation, never deregulation.
> 1 G: "Partial Convertibility · Active Regulation · 100% Tier I Cap"


## Chapter 4 · The forex market the treasury trades in

N087 · Now the bank's own borrowing. What minimum C-R-A-R must a bank hold to borrow overseas beyond fifty percent of Tier One capital?
> 1 S: recall card ">50% Tier I overseas borrowing → min CRAR?" · H: 3 s

N088 · Twelve percent C-R-A-R, alongside a Board policy and three-year minimum maturity.
> 1 N: "12.0% CRAR + Board policy + 3-yr min ✓" [F31]

N089 · Six features define the forex market: global, virtual with no physical floor, screen-based, twenty-four-hour, two-way quotes, and narrow spreads.
> 1 C: "6 Forex Market Features" card (Global · Virtual OTC · Screen-based · 24-Hour · Two-way quotes · Narrow spread = liquidity) [F33]

N090 · A narrow bid-ask spread signals deep liquidity.
> 1 N: "BIS Apr 2025: $9.6 trillion/day · USD on 89.2% of trades" [F33]

N091 · Onshore rupee hours are nine to five, though banks may deal beyond them within position limits. The rupee is partly convertible, yet deeply liquid.
> 1 N: "Onshore 9 a.m.–5 p.m. IST · Beyond-hours dealing allowed" [F34]

N093 · Dollars in a bank's New York Nostro earn good interest overnight, surely?
> 1 C: misconception card "Nostro balance earns automatic interest?" · H: 3 s

N094 · Usually not. A Nostro is a current account, and typically earns little or nothing unless the bank arranges a sweep or placement.
> 1 B: box "Nostro: usually little or no interest unless sweep / placement (practice, not an RBI rule)" [F36]

N095 · Where may treasury place foreign-currency surplus? Overnight placements, or overseas money-market and sovereign debt under one year rated A-A-minus or A-a-three.
> 1 N: "FC Surplus: Overnight · Overseas MM/Sovereign <1 yr rated ≥ AA- / Aa3" [F36]

N096 · Unused F-C-N-R-B funds may go into overseas fixed income matching the deposit maturity.
> 1 N: "FCNR(B) → matching LT debt · Nostro → permitted FC loans" · M: add node "Forex market" [F36]

N097 · One on deployment: what is the minimum international rating for overseas money-market instruments under R-B-I's active Master Direction?
> 1 C: Pause Check Q1 "Min rating for <1 yr overseas MM/sovereign debt?" · H: 3 s

N098 · At least A-A-minus by S-and-P or Fitch, or A-a-three by Moody's, with residual maturity under one year.
> 1 N: "Q1: ≥ AA(-) (S&P/Fitch) or Aa3 (Moody's), <1 yr ✓" [F36]

N101 · The market's character in a line: virtual, round-the-clock, and liquid, and idle Nostro dollars typically earn little until deployed.
> 1 G: "Virtual · 24-Hour · Sweep Idle Nostro"

N101a · Before the recap, a past-exam round in our own words: negative wording, statements, a mini-case, and two typed answers.
> 1 C: "Past-exam round"

N101b · Question one: which of these is NOT a function of an integrated treasury? A, maintaining C-R-R and S-L-R. B, managing liquidity and internal transfer pricing. C, arranging insurance for cash in transit at branches. D, hedging the balance sheet's interest-rate risk with permitted derivatives.
> 1 C: "Q1 · NOT a treasury function? A reserves · B liquidity / FTP · C cash-in-transit insurance · D IRR hedging" · H: 6 s

N101c · C. Cash-in-transit insurance is a branch job, not a treasury function.
> 1 N: "Q1 → C"

N101d · Question two: which is NOT an advantage of an integrated treasury? A, one view of liquidity and A-L-M. B, desks that feed each other. C, dealing in high-leverage products for a higher return on capital. D, shared systems and stronger risk control.
> 1 C: "Q2 · NOT an advantage? A ALM view · B desk synergy · C high-leverage for RoC · D shared systems" · H: 6 s

N101e · C. Integration is for coordinated liquidity, hedging and prudent arbitrage, not for chasing return through leverage.
> 1 N: "Q2 → C"

N101f · Question three: three statements on globalisation. One, it eases investment, wealth transfer, capital flow, and the exchange of technology and people. Two, it is helped by minimum regulatory intervention. Three, it means R-B-I and FAY-ma stop regulating capital flows. Which are correct?
> 1 C: "Q3 · globalisation: 1 four movements · 2 minimum intervention · 3 no regulation" · H: 8 s

N101g · One and two only. India still has only partial capital-account convertibility, under active rules.
> 1 N: "Q3 → 1 and 2 only"

N101h · Question four, no options, type the answer to two decimals. A bank can lend rupees here for seven days at four per cent a year, or buy dollars spot at eighty point zero zero, place them abroad for seven days at one point five zero per cent, and sell them seven days forward at eighty point zero seven. What is the yearly arbitrage gain on a three-hundred-sixty-five-day year?
> 1 C: "Q4 · typed · INR 4% · spot 80.00 · fwd 80.07 · USD 1.50% · 7 days" · H: 15 s

N101i · Two point zero six per cent. The premium, zero point zero seven over eighty, times three sixty-five over seven, times one hundred, is four point five six two five. Add one point five: six point zero six two five. Take away four: two point zero six.
> 1 N: "0.07 ÷ 80 × 365 ÷ 7 × 100 = 4.5625 · + 1.50 − 4.00 = 2.06%"

N101j · Question five, a mini-case. On Monday the forex desk buys dollars for settlement on Wednesday; the global desk arranges an E-C-B; and the securities desk buys Government securities for its S-L-R. Name the value date for the dollar deal, and the markets for the other two.
> 1 C: "Q5 · Mon → Wed dollar deal · ECB · G-secs for SLR: value date + markets?" · H: 8 s

N101k · Spot, in the forex market. The E-C-B is the global market. The Government securities are S-L-R securities, in the securities market.
> 1 N: "Spot (Forex) · Global · Securities (G-secs, SLR)"

N101l · Question six, no options. A bank's unimpaired Tier One capital is eight hundred crore rupees. Up to what amount, in crore, can it borrow foreign currency abroad for non-export purposes before the extra conditions start?
> 1 C: "Q6 · typed · Tier 1 ₹800 cr · borrow up to? before extra conditions" · H: 10 s

N101m · Four hundred crore. Fifty per cent of Tier One is where the Board policy, twelve per cent C-R-A-R and three-year maturity begin; the ceiling itself is the full eight hundred crore.
> 1 N: "50% = ₹400 cr · ceiling 100% = ₹800 cr"


## Close

N102 · Quick mixed check across today's traps: a bank remits royalty abroad and short-sells a listed stock. Which one breaks R-B-I rules?
> 1 C: Mixed Check "Royalty remittance vs Short-selling listed equity" · H: 4 s

N103 · The short sale. Royalty is a current-account remittance; short sales are allowed only in Central Government securities and permitted derivatives.
> 1 N: "Equity short sale = BARRED · Royalty = Current Account ✓" [F10, F11, F25]

N104 · Five branches went up today. Say each one before the recap.
> 1 S: Mind Map C with 5 blank branches around "The Desk" · H: 5 s

N105 · Integration, functions, profit centre, globalisation, and forex market.
> 1 M: reveal full 5-branch map · 2 C: "Scope: C1.1–C1.3, C2.1 features/surplus, C2.4 ceiling"

N106 · Homework: borrow two lakh dollars at four percent for six months, spot eighty-four, rupee rate seven percent, forward eighty-five; find profit and sketch the map.
> 1 C: Homework card "USD 200k · 6m · 4% USD / 7% INR · Spot ₹84 · Fwd ₹85 (check: ₹48,000)"

N107 · Three desks sit together because markets spill over. Next class: a dealer books a large trade and his own manager confirms it. What goes wrong?
> 1 S: preview card "Next class: Front, Mid & Back Office Segregation"

N108 · Desk closed for today. Stretch, switch off, and I will meet you in the next class.
> 0 S: end card
