C08 · "Locking the price: derivatives, forwards, futures and IRFs" · CLASS EDITION (script g1, with cue sheet)
* Status: g1 (Gemini draft, 2026-12-08), not reviewed.
* Plan: course/bfm/C/plans_C.md §C08.
* Syllabus: C6.1 (derivatives and the treasury), C6.2 (OTC and exchange-traded products), C6.3 (forwards, futures, IRF), C5.4 (hedging with forwards and IRFs), C2.1 (forex forward and swap recall).
* Facts: C08_fact_sheet.md (rows cited as [F1]–[F30]).
* Rule version (opening card): "RBI Act, 1934 (s. 45U(a)) · SC(R)A, 1956 (s. 2(ac)) · RBI MD – Market-makers in OTC Derivatives, 2021 (Updated 21 Feb 2025) · RBI MD – Risk Management and Inter-Bank Dealings (Updated 3 Dec 2026) & A.P. (DIR) Circular No. 25 (10 Oct 2026) · RBI Commercial Banks – Undertaking of Financial Services Directions, 2025 (para 64, Updated 5 Oct 2026) · RBI MD – Rupee Interest Rate Derivatives, 2025 (eff. 1 Mar 2026; Updated 22 Sep 2026) · RBI Forward Contracts in Government Securities Directions, 2025 (eff. 2 May 2025; Updated 22 Sep 2026) · NSE Clearing IRF Margins (Updated 9 Mar 2026) · as at 31 December 2026".
* Greeting / goodbye: greeting "Ready to begin, everyone? Last class promised derivatives, and today South Bank steps onto that desk."; goodbye "Forwards, futures and bond hedges are all on your page now. Close the notebook, take a breather, and next time we swap the risk."
* Story: South Bank, Chennai (illustrative). At ten o'clock, exporter Kaveri Cottons (illustrative) expects USD 50,000 in 60 days and fears a weaker dollar; forex dealer Imran helps them compare a private OTC forward with an exchange currency future. Down the hall, G-sec dealer Meera holds ₹10 crore of 10-year government bonds and fears rising yields, while Mid-Office officer Farhan reviews the rules and runs an end-of-day audit. All names, rates, prices, and amounts are illustrative.
* Story question: "How can South Bank lock a price in advance — privately at the desk or on a stock exchange — and when prices move, who pays how much?"
* Confusion points: (1) derivatives hedge market risk only, not operational or legal risk, and RBI is neither market-maker nor user (N022–N035); (2) OTC vs exchange and daily cash mark-to-market resetting to the prior day's settlement price (N039–N066); (3) currency futures cash settlement direction and lot size of USD 1,000 (N072–N091); (4) shorting — not buying — IRF to hedge a bond book against rising yields (N095–N116); (5) USD 5 million no-proof cap (not old USD 100 million), no rebooking, and bank membership min capital incl. CCB (not old 10% CRAR) (N120–N135).
* Holds: questions 5 s; sums 15 s; audit 10 s; recall 15 s (said: "pause me if you need longer").
* Not in this video: FRAs, Interest Rate Swaps, OIS/MIBOR, currency swap types, and swaps in ALM (next class); options, premiums, moneyness, and Greeks (later in this module); FERR 20% calculation, NDDC/related-party bars, LEI/UTI, novation, ISDA precedence, and FIMMDA/FEDAI/FBIL institutional roles (dedicated regulatory class later in this module); forward rate arithmetic and swap points (earlier in the forex module).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold.

---

## Warm-up

N001 · [warmly] Ready to begin, everyone? Last class promised derivatives, and today South Bank steps onto that desk.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Derivatives 1: Forwards, Futures and IRFs"

N002 · First, last class's homework. South Bank's opening Held-to-Maturity book was eight thousand crore, and it already sold three hundred crore this year.
> 1 S: recall card "Opening HTM ₹8,000 cr · already sold ₹300 cr"

N003 · Without RBI's approval, a bank may sell at most five per cent of that opening book in a year.
> 1 N: "Yearly HTM cap without RBI approval = 5 %"

N004 · Five per cent of eight thousand crore is four hundred crore. Three hundred crore is already gone, so one hundred crore remains.
> 1 S: keys "8000 × 5 % = 400 · 400 − 300 = 100" · 2 N: "Remaining room = ₹100 crore ✓"

N005 · Now to today. Derivatives came up in four recent exam cycles, and carried eight questions in one recent full paper.
> 1 C: badge "Derivatives: 4/7 cycles · 8 questions in Dec 2025 paper"

N006 · It is ten o'clock at South Bank, Chennai. Two people have the same worry, on two different desks.
> 1 S: South Bank trading floor · wall clock "10:00 AM" · illustrative"

N007 · A textile exporter, Kaveri Cottons, expects fifty thousand US dollars in sixty days, and fears the dollar will fall before then.
> 1 S: Imran's forex desk · client slip "Kaveri Cottons · USD 50,000 in 60 days · illustrative"

N008 · Down the hall, Meera holds ten crore of government bonds, and fears interest rates will jump next month and pull her bond prices down.
> 1 S: Meera's bond desk · screen "10-year G-secs · ₹10 crore · illustrative"

N009 · So here is today's question. How can they lock a price in advance, privately at the desk or on a stock exchange?
> 1 C: question card "1. Private desk or stock exchange?"

N010 · And once the market moves, which side pays, and how much? By the close, you will work out both.
> 1 C: question card adds "2. When prices move, who pays how much?" · 2 M: branch root "Derivatives"

## Chapter 1 · What a derivative is, and who sits at the table

N011 · Start with Kaveri Cottons at Imran's desk. They want a contract today that fixes the rupee rate for dollars arriving in sixty days.
> 1 S: chapter title "1 · What a derivative is" · 2 S: Imran and Kaveri Cottons across the desk

N012 · That contract is a derivative. A derivative is a financial contract settled on a future date whose value comes from something else.
> 1 C: card "Derivative = future-settled contract · value comes from an underlying" [F1, F2]

N013 · That something else is called the underlying. Here, the underlying is the US dollar to rupee exchange rate.
> 1 N: "Underlying = the rate, price or index it tracks" [F1]

N014 · A derivative has no stand-alone value of its own. If the underlying does not exist, the contract means nothing.
> 1 B: underline "no stand-alone value" [F2]

N015 · An underlying need not be money or bonds. It can be a share, a price index, a credit rating, or even wheat or cotton.
> 1 C: card "Underlyings: interest rates · FX rates · bonds · shares · indices · commodities" [F1, F2]

N016 · Two Indian laws define derivatives for the exam: Section forty-five U, clause a, of the RBI Act, nineteen thirty-four.
> 1 C: card "RBI Act, 1934 s. 45U(a)" [F1]

N017 · And Section two, clause a-c, of the Securities Contracts Regulation Act, nineteen fifty-six.
> 1 C: card adds "SC(R)A, 1956 s. 2(ac)" [F2]

N018 · Why does a bank treasury use derivatives at all? There are three distinct purposes.
> 1 S: three numbered boxes on the notebook page [F4]

N019 · One: hedging and Asset Liability Management — protecting the bank's own loans, deposits and bonds against rate or currency swings.
> 1 N: "1. Hedging / ALM (own balance sheet)" [F4]

N020 · Two: customer service — offering hedges to clients like Kaveri Cottons so they can lock their export earnings.
> 1 N: "2. Customer service (hedges for clients)" [F4]

N021 · Three: proprietary trading and market-making — quoting buy and sell prices to the market and taking positions for profit within board limits.
> 1 N: "3. Proprietary trading & market-making" [F4]

N022 · Wait. Could South Bank use a derivative to protect itself if a dealer types the wrong amount, or if a contract fails in court?
> 1 S: dealer mistyping a ticket · legal file with a red cross

N023 · No. Derivatives hedge only market risk — moves in interest rates, exchange rates or asset prices.
> 1 C: trap card "'Derivatives hedge operational / legal risk' ✗ · Market risk only ✓" [F5]

N024 · Operational risk is handled by internal controls and office separation, and legal risk by standard master agreements.
> 1 N: "Operational → internal controls · Legal → standard agreements (e.g. ISDA)" [F5]

N025 · Now look at who sits across the table. RBI divides all participants into two camps: market-makers and users.
> 1 S: table split into two sides "Market-makers" vs "Users" [F6]

N026 · A market-maker quotes prices to users and other market-makers, and does not need an underlying risk of its own. South Bank is a market-maker.
> 1 N: "Market-maker = quotes prices · no underlying risk needed" [F6]

N027 · For rupee interest-rate derivatives, eligible market-makers are Scheduled Banks, Standalone Primary Dealers, Upper-Layer Non-Banking Financial Companies, and five All-India Financial Institutions.
> 1 C: card "Rupee IRD market-makers: Scheduled Banks · SPDs · NBFC-UL · 5 AIFIs (EXIM, NABARD, NHB, SIDBI, NaBFID)" [F7]

N028 · For foreign-exchange derivatives, Authorised Dealer Category-One banks and Category-Three Standalone Primary Dealers act as market-makers.
> 1 C: card "FX market-makers: AD Cat-I banks · AD Cat-III SPDs" [F7]

N029 · What about the Reserve Bank of India itself? RBI is the regulator — neither a market-maker nor a user.
> 1 C: trap card "'RBI is a market-maker / user' ✗ · RBI is the regulator (neither) ✓" [F7]

N030 · Everyone who is not a market-maker is a user. And market-makers sort every user into two buckets: retail and non-retail.
> 1 S: two user buckets "Retail" · "Non-retail" [F8]

N031 · Non-retail users are regulated financial institutions, non-resident entities, and Indian companies with at least five hundred crore net worth or one thousand crore turnover.
> 1 C: card "Non-retail corporate: net worth ≥ ₹500 cr OR turnover ≥ ₹1,000 cr (latest audited)" [F8]

N032 · Every other user — including smaller exporters like Kaveri Cottons — is a retail user.
> 1 N: "All others = retail users (opt-down / opt-up rules on screen)" [F8]

N033 · Why does that label matter? Resident retail users may enter rupee interest-rate or rupee forex derivatives only for hedging a real exposure.
> 1 N: "Resident retail = hedging only · Deliverable INR FX = hedging for all users" [F9] · 2 M: node "purposes"

N034 · Before Imran quotes Kaveri Cottons a rate, two quick checks for you. First: can a bank use a derivative to hedge legal risk?
> 1 S: check card "Can derivatives hedge legal risk?" · H: 5 s

N035 · No. Derivatives hedge market risk only; legal risk is managed through standard documentation.
> 1 N: "No — market risk only ✓" [F5]

N036 · Second: a company has audited net worth of four hundred crore and turnover of twelve hundred crore. Is it retail or non-retail?
> 1 S: check card "Net worth ₹400 cr · Turnover ₹1,200 cr → retail or non-retail?" · H: 5 s

N037 · Non-retail. The rule is five hundred crore net worth OR one thousand crore turnover, and it crosses the turnover bar.
> 1 N: "Non-retail (meets ₹1,000 cr turnover) ✓" [F8]

N038 · Kaveri Cottons is a retail user with a genuine export receivable. Now Imran asks: deal privately with South Bank, or go to an exchange?

## Chapter 2 · Private desk or stock exchange: O-T-C, clearing, and daily mark-to-market

N039 · That brings us to the two arenas where derivatives trade: Over-the-Counter, or O-T-C, and recognised stock exchanges.
> 1 S: chapter title "2 · OTC vs exchange" · 2 S: see-saw split — left "OTC (face to face)", right "Exchange (CCP in middle)"

N040 · An O-T-C derivative is any derivative not traded on a recognised stock exchange, and that includes deals done on Electronic Trading Platforms.
> 1 C: card "OTC = off-exchange (expressly includes Electronic Trading Platforms, ETPs)" [F10]

N041 · Think of O-T-C like a custom-tailored shirt. Imran can write Kaveri Cottons a contract for exactly fifty thousand dollars, maturing in exactly sixty days.
> 1 S: left see-saw "OTC: custom amount · custom date" [F11]

N042 · The catch is bilateral — two-sided — counterparty risk. Both sides face each other directly, so if one fails to pay, the other loses.
> 1 N: "OTC: bilateral counterparty risk · lower price visibility · usually no daily cash margin" [F11]

N043 · An exchange-traded derivative is like a ready-made shirt. Every contract has fixed lot sizes, fixed expiry dates, and transparent screen prices.
> 1 S: right see-saw "Exchange: standard lots · fixed expiry · screen prices · easy exit" [F11]

N044 · Best of all, a central counterparty — called a C-C-P, the exchange's clearing corporation — steps right into the middle.
> 1 S: clearing house icon placed on the pivot of the right see-saw [F11]

N045 · Every trade is split so the clearing house becomes buyer to every seller, and seller to every buyer. Bilateral counterparty risk disappears.
> 1 N: "CCP = buyer to every seller, seller to every buyer ✓" [F11]

N046 · How does the clearing house protect itself from default? With two shields: upfront margin and daily mark-to-market.
> 1 S: daily M2M ticker appears below the right see-saw [F12]

N047 · Margin is a security deposit paid upfront — an initial margin plus an extreme loss margin — held before a single rupee moves.
> 1 C: card "Upfront: Initial Margin (99 % VaR / 6 sigma) + Extreme Loss Margin" [F12]

N048 · Mark-to-market means revaluing every open contract at each day's closing settlement price, and settling that day's gain or loss in cash.
> 1 C: card "Daily M2M = daily gain/loss settled in cash on T+1" [F12]

N049 · That cash moves the very next business day, which markets call T plus one.
> 1 B: underline "cash on T+1" [F12]

N050 · People sometimes say a currency future is just an O-T-C forward with a different name. Daily cash mark-to-market proves why that is false.
> 1 C: trap card "'Future = forward with another name' ✗ · Daily cash M2M changes cash flow ✓" [F12]

N051 · Daily mark-to-market stops unpaid losses from piling up, though you must keep cash ready for margin calls if the rate moves against you.
> 1 N: "Benefit: no loss pile-up · Cost: funding liquidity for margin calls" [F12]

N052 · Let's watch daily mark-to-market on Kaveri Cottons' fifty thousand dollars. On the exchange, contracts trade in fixed bundles called lots.
> 1 S: sum card "1 USD-INR lot = USD 1,000" [F22]

N053 · One US dollar–rupee futures lot is one thousand dollars. So fifty thousand dollars equals fifty lots.
> 1 S: keys "50000 ÷ 1000 = 50" · 2 N: "USD 50,000 = 50 lots" [F22]

N054 · Kaveri Cottons sells — goes short — fifty lots at eighty-four point five zero, agreeing to sell dollars at that rate.
> 1 N: "Short 50 lots (USD 50,000) @ ₹84.5000 · illustrative" [F22, F23]

N055 · Remember from last week's desk: a seller gains when the rate falls, and loses when the rate rises.
> 1 N: "Short payoff = (Entry − Settlement) × Notional" [F23]

N056 · On day one, the daily settlement price closes at eighty-four point two zero. The dollar fell by zero point three zero rupees.
> 1 S: keys "84.5000 − 84.2000 = +0.3000" [F12, F23]

N057 · Multiply zero point three zero by fifty thousand dollars. Kaveri Cottons earns fifteen thousand rupees, credited in cash on T plus one.
> 1 S: keys "0.3000 × 50000 = 15000" · 2 N: "Day 1 M2M = +₹15,000.00 (credited T+1)" [F12, F23]

N058 · Now day two. The settlement price jumps to eighty-four point six five. Watch the starting point carefully.
> 1 S: ticker "Day 1 DSP ₹84.2000 → Day 2 DSP ₹84.6500"

N059 · Day two is measured from day one's eighty-four point two zero, not the original eighty-four point five zero.
> 1 B: circle "₹84.2000" [F12]

N060 · Eighty-four point two zero minus eighty-four point six five is minus zero point four five rupees per dollar.
> 1 S: keys "84.2000 − 84.6500 = −0.4500" [F12, F23]

N061 · Multiply zero point four five by fifty thousand dollars. Kaveri Cottons faces a debit of twenty-two thousand five hundred rupees on day two.
> 1 S: keys "0.4500 × 50000 = 22500" · 2 N: "Day 2 M2M = −₹22,500.00 (debited T+1)" [F12, F23]

N062 · Over the two days together, plus fifteen thousand minus twenty-two thousand five hundred equals a net loss of seven thousand five hundred rupees.
> 1 S: keys "15000 − 22500 = −7500" · 2 N: "Cumulative net M2M = −₹7,500.00" [F12, F23]

N063 · The commonest slip is taking day two from eighty-four point five zero and getting seven thousand five hundred for day two alone.
> 1 C: trap card "Day 2 from original ₹84.50 ✗ · Always reset from prior day's DSP ✓" [F12] · 2 M: node "OTC vs exchange"

N064 · Quick check before Imran compares the contracts. If Kaveri Cottons wants an exact odd date of sixty days, which arena fits — O-T-C or exchange?
> 1 S: check card "Exact 60-day custom maturity: OTC or exchange?" · H: 5 s

N065 · O-T-C. Exchanges offer only standard monthly expiries; O-T-C lets the bank tailor both date and amount.
> 1 N: "OTC ✓ (custom date and amount)" [F11]

N066 · Now that Kaveri Cottons understands daily cash settlement, Imran lays an O-T-C forward and an exchange future side by side to see how each ends.

## Chapter 3 · Forwards and futures: how each contract settles

N067 · A foreign exchange forward is an O-T-C contract obligating both sides to exchange two currencies more than two business days later at an agreed rate.
> 1 S: chapter title "3 · Forwards and futures" · 2 C: card "FX Forward = OTC · > 2 business days · binding on both sides" [F17]

N068 · Notice the key word: obligation. Neither side can walk away if the market moves against them.
> 1 B: underline "binding on both sides" [F17]

N069 · And recall a foreign exchange swap from the forex module: it pairs a near-date currency exchange with a reverse forward exchange on a later date.
> 1 C: card "FX Swap (recall) = near leg (e.g. spot) + far leg (reverse forward)" [F18] · 2 M: node "forwards"

N070 · A foreign exchange future is the exchange-traded twin. Both sides are still bound, and every rupee move creates an equal, linear gain or loss.
> 1 C: card "FX Future = exchange-traded · binding · linear symmetric payoff" [F19]

N071 · Write down this date, because the exam loves it: currency futures began in India on the National Stock Exchange on twenty-nine August two thousand eight.
> 1 C: card "Currency futures launch: NSE 29 Aug 2008 (BSE 1 Oct 2008 · MCX-SX 7 Oct 2008)" [F20]

N072 · Recognised Indian exchanges may list currency futures and options up to twelve months on seven pairs: four rupee pairs and three pairs without the rupee.
> 1 C: card "7 pairs (up to 12 months): USD/EUR/GBP/JPY-INR + EUR-USD, GBP-USD, USD-JPY" [F21]

N073 · For US dollar–rupee futures, one lot is one thousand dollars.
> 1 C: card "USD-INR future: 1 lot = USD 1,000" [F22]

N074 · The tick size — the smallest allowed price step — is zero point zero zero two five rupees, or a quarter of a paisa.
> 1 C: card adds "tick = ₹0.0025 (0.25 paise)" [F22]

N075 · Unlike an O-T-C forward where actual dollars change hands, Indian currency futures are cash-settled in rupees — no physical dollars are delivered.
> 1 N: "Cash-settled in INR · no physical USD delivery" [F22]

N076 · The last trading day is two working days before month-end.
> 1 C: card "Last trading day: 2 working days before month-end" [F22, F23]

N077 · On that day, final settlement uses the F-B-I-L Reference Rate, published by Financial Benchmarks India Private Limited, with cash settled on T plus two.
> 1 C: card adds "Final price = FBIL Reference Rate · cash on T+2" [F22]

N078 · And as expiry arrives, the futures price moves right onto the spot price — a pull called convergence.
> 1 N: "Convergence: futures price → spot price at expiry" [F23]

N079 · Now your turn on the calculator. Another South Bank client, Deccan Tools, is an importer who needs dollars later.
> 1 S: sum card "Deccan Tools · Long 20 lots USD-INR @ ₹84.4000 · illustrative" [F22, F23]

N080 · It buys — goes long — twenty lots of US dollar–rupee futures at eighty-four point four zero.
> 1 N: "20 lots × USD 1,000 = USD 20,000" [F22]

N081 · On the last trading day, the F-B-I-L Reference Rate is eighty-five point one five.
> 1 N: "FBIL Reference Rate = ₹85.1500" [F22]

N082 · Does the importer receive rupees or pay rupees, and how much? Pause me if you need longer.
> 1 S: check card "Long 20 lots @ ₹84.4000 · FBIL ₹85.1500 → gain or loss? how many ₹?" · H: 15 s

N083 · It receives fifteen thousand rupees. A buyer of dollar futures gains when the dollar rises.
> 1 N: "Buyer gains when USD ↑ ✓" [F23]

N084 · Eighty-five point one five minus eighty-four point four zero is zero point seven five. Times twenty thousand dollars equals fifteen thousand rupees.
> 1 S: keys "85.1500 − 84.4000 = 0.7500 · 0.7500 × 20000 = 15000" · 2 N: "+₹15,000.00 received in INR ✓" [F22, F23]

N085 · Watch the classic slip: multiplying zero point seven five by twenty lots instead of twenty thousand dollars gives fifteen rupees — way too small.
> 1 C: trap card "0.75 × 20 = ₹15 ✗ · Always multiply by lot size (USD 1,000) ✓" [F22] · 2 M: node "futures"

N086 · Quick check on Indian currency futures. When a dollar–rupee future expires, are physical dollars delivered or is the difference settled in rupees?
> 1 S: check card "USD-INR future expiry: physical USD or cash INR?" · H: 5 s

N087 · Cash-settled in rupees, using the F-B-I-L Reference Rate.
> 1 N: "Cash-settled in INR at FBIL Reference Rate ✓" [F22]

N088 · Imran's forex desk is sorted. At half past two, we walk down the hall to Meera's bond desk, where interest rates are the worry.

## Chapter 4 · Protecting Meera's bond book: Interest Rate Futures

N089 · Meera holds ten crore of ten-year government bonds, and she worries interest rates will rise next month.
> 1 S: chapter title "4 · Interest Rate Futures" · 2 S: wall clock "2:30 PM" · Meera's desk

N090 · Remember the bond see-saw: when yields rise, existing bond prices fall. So a rate jump will hurt Meera's book.
> 1 S: see-saw "Yield ↑ → Bond price ↓" [F30]

N091 · On the exchange, her tool is an Interest Rate Future, or I-R-F: a standardised contract on a reference, or notional, bond or rate.
> 1 C: card "IRF = exchange-traded future on notional G-sec or money-market rate" [F26]

N092 · Interest Rate Futures also include Money Market Futures, such as ninety-one-day Treasury Bill futures and Mumbai Interbank Offered Rate, or MIBOR, futures.
> 1 N: "IRFs include Money Market Futures (91-day T-Bill, MIBOR)" [F26]

N093 · Two dates to keep clean. India first launched Interest Rate Futures in June two thousand three.
> 1 C: card "IRF milestones: Jun 2003 (first launch)" [F27]

N094 · And the cash-settled ten-year government-bond future launched in January two thousand fourteen, followed by six-year and thirteen-year futures in June two thousand fifteen.
> 1 C: card adds "Jan 2014 (cash-settled 10-yr G-Sec) · Jun 2015 (6-yr & 13-yr)" [F27]

N095 · Each I-R-F lot has a notional face value of two lakh rupees, which is two thousand units of one hundred rupees each.
> 1 C: card "IRF lot = ₹2,00,000 face value (2,000 units of ₹100) · Initial & ELM margins on screen" [F28]

N096 · Now the question that trips up half the exam hall. Meera owns ten crore of bonds and fears yields will rise.
> 1 S: Meera's screen "Holds ₹10 cr G-secs · fears yield ↑"

N097 · To hedge her bonds, should Meera buy Interest Rate Futures, or sell — go short — Interest Rate Futures?
> 1 S: two buttons "Buy (Long) IRF" · "Sell (Short) IRF" · H: 5 s

N098 · She must sell — go short — Interest Rate Futures.
> 1 B: box "Sell (Short) IRF ✓" [F30]

N099 · Here is why. When yields rise, bond prices fall, so her bonds lose money. She needs a hedge that gains when bond prices fall.
> 1 N: "Yield ↑ → Bond price ↓ → Bond book loses · Short IRF gains ✓" [F30]

N100 · A short position gains when prices fall.
> 1 N: "Short gains when price ↓" [F30]

N101 · If Meera bought Interest Rate Futures instead, both her bonds and her futures would lose together — doubling her pain.
> 1 C: trap card "'Buy IRF to hedge a bond book' ✗ · Short IRF to hedge against rising yields ✓" [F30]

N102 · Let's check Meera's numbers. Her ten-crore bond book trades at one hundred and one point five zero per hundred rupees of face value.
> 1 S: sum card "Book ₹10 cr @ ₹101.50 · 1 IRF lot = ₹2,00,000 (2,000 units)" [F28, F30]

N103 · First, how many I-R-F lots match ten crore? Divide ten crore by two lakh per lot: five hundred lots.
> 1 S: keys "100000000 ÷ 200000 = 500" · 2 N: "500 lots = ₹10 crore" [F28]

N104 · Meera shorts five hundred lots at one hundred and one point five zero.
> 1 N: "Short 500 lots @ ₹101.50 · illustrative" [F30]

N105 · Yields rise, and both her bonds and the I-R-F fall to one hundred point two five — a drop of one point two five.
> 1 S: keys "101.50 − 100.25 = 1.25" · 2 N: "Drop = ₹1.25 per ₹100" [F30]

N106 · On ten crore of bonds, divide ten crore by one hundred and multiply by one point two five.
> 1 S: keys "100000000 ÷ 100 × 1.25 = 1250000" · 2 N: "Bond-book loss = −₹12,50,000.00" [F30]

N107 · Her bond book loses twelve lakh fifty thousand rupees.
> 1 B: underline "−₹12,50,000.00" [F30]

N108 · Now check her short I-R-F: one point two five, times two thousand units, times five hundred lots.
> 1 S: keys "1.25 × 2000 × 500 = 1250000" · 2 N: "Short IRF gain = +₹12,50,000.00" [F28, F30]

N109 · The short I-R-F earns twelve lakh fifty thousand rupees. Minus twelve lakh fifty thousand plus twelve lakh fifty thousand equals zero — a clean offset.
> 1 N: "Net hedged result = ₹0.00 ✓ (illustrative)" [F30] · 2 M: node "IRF"

N110 · Quick check for Meera's desk. What is the face value of one standard Interest Rate Future lot in India?
> 1 S: check card "1 IRF lot = face value ?" · H: 5 s

N111 · Two lakh rupees — two thousand units of one hundred rupees each.
> 1 N: "₹2,00,000 (2,000 units) ✓" [F28]

N112 · Both Kaveri Cottons and Meera now have their hedges locked in, and you can calculate both payoffs.

## Exam cards

N113 · Our story is done. Now five quick exam cards, each linked to someone we met today.
> 1 S: chapter title "Exam cards" · five cards fan out on the page

N114 · Your exam follows the rules in force on thirty-one December twenty twenty-six.
> 1 C: rule-date card "Rules in force on 31 December 2026"

N115 · Card one: Kaveri Cottons' exchange limits. Exchanges can hedge contracted forex exposures too, and banks may offset exchange trades against O-T-C within open position limits.
> 1 C: exam card 1 "Exchange hedging & 10 Oct 2026 rules" [F13]

N116 · Effective ten October twenty twenty-six, the cap for hedging without proving underlying documents dropped to five million US dollars.
> 1 C: card "No-proof cap (10 Oct 2026): USD 5 million (each facility separately)" [F15]

N117 · That five million cap applies separately across all Authorised Dealers in O-T-C, and separately across all recognised stock exchanges combined.
> 1 N: "USD 5 m across all ADs (OTC) · separate USD 5 m across all exchanges (ETCD)" [F15]

N118 · A valid underlying exposure must still exist.
> 1 B: underline "valid exposure must exist" [F15]

N119 · Watch the trap: the old cap was one hundred million dollars, and a November twenty twenty-six bulletin misprinted it. The rule is five million.
> 1 C: trap card "'USD 100 million no-proof cap' ✗ (old) · USD 5 million ✓ (10 Oct 2026)" [F15]

N120 · Also from ten October twenty twenty-six: once a rupee forex derivative is cancelled, it cannot be rebooked, though rolling over on maturity is still allowed.
> 1 C: card "No rebooking of cancelled INR FX derivatives · rollover on maturity allowed · records kept ≥ 2 yrs" [F16]

N121 · Card two: can South Bank join the currency exchange as a trading or clearing member? An Authorised Dealer Category-One bank needs four things.
> 1 C: exam card 2 "Bank membership of currency derivatives segment (4 norms)" [F14]

N122 · One: net worth of at least five hundred crore rupees. Two: minimum prescribed capital including the Capital Conservation Buffer.
> 1 N: "1. Net worth ≥ ₹500 cr · 2. Min prescribed capital incl. CCB" [F14]

N123 · The old ten per cent Capital to Risk-weighted Assets Ratio, or C-R-A-R, wording is replaced by minimum prescribed capital including the buffer.
> 1 C: trap card "'10 % CRAR' ✗ (old wording) · Min prescribed capital incl. CCB ✓" [F14]

N124 · Three: Net Non-Performing Assets of three per cent or less. Four: net profit in each of the preceding three financial years.
> 1 N: "3. Net NPA ≤ 3 % · 4. Net profit in preceding 3 financial years" [F14]

N125 · Miss even one norm and the bank is not barred — it may still participate as a client.
> 1 N: "Fails any norm → may participate as client" [F14]

N126 · Member banks must keep their own positions and client positions strictly separate.
> 1 N: "Prop & client positions kept strictly separate" [F14]

N127 · Card three: Meera's private alternative — O-T-C Bond Forwards. Effective two May twenty twenty-five, RBI permitted O-T-C forwards on dated government securities.
> 1 C: exam card 3 "OTC Bond Forwards (eff. 2 May 2025)" [F24]

N128 · Treasury Bills are expressly excluded, and only non-retail users may enter them — with short forwards allowed only when covered by bonds held for hedging.
> 1 C: trap card "'Includes T-Bills / retail users' ✗ · Dated G-secs only · non-retail only ✓" [F24]

N129 · Physical settlement runs through C-C-I-L, the Clearing Corporation of India Limited, or another RBI-approved clearer; cash settlement is also allowed.
> 1 N: "Physical via CCIL (or approved clearer) · or cash-settled" [F25]

N130 · Government bonds held to cover a short bond forward still qualify for S-L-R, the Statutory Liquidity Ratio.
> 1 N: "Cover G-secs remain SLR-eligible ✓" [F25]

N131 · Card four: Foreign Portfolio Investors in Interest Rate Futures. Under RBI's twenty twenty-five Rupee Interest Rate Derivatives Directions, they may hedge on exchanges.
> 1 C: exam card 4 "FPI cap in IRF (Rupee IRD MD 2025, eff. 1 Mar 2026)" [F29]

N132 · Those directions took effect on one March twenty twenty-six. All Foreign Portfolio Investors combined face a net long cap of five thousand crore rupees.
> 1 N: "Aggregate FPI net long cap across all IRFs = ₹5,000 crore" [F29]

N133 · And an investor's gross short Interest Rate Future position cannot exceed its combined long government-bond and Interest Rate Future holdings.
> 1 N: "FPI gross short IRF ≤ consolidated long G-sec + IRF" [F29]

N134 · Card five: the three textbook players across all derivative markets. Hedgers cut risk, speculators bet on price moves, and arbitrageurs capture price gaps between markets.
> 1 C: exam card 5 "3 market roles: Hedgers (cut risk) · Speculators (bet) · Arbitrageurs (price gaps)" [F3]

## Close

N135 · Let's test the whole day with Farhan's evening audit. Three things landed on his desk at South Bank.
> 1 S: Farhan's audit file "South Bank · 5:00 PM · illustrative"

N136 · One: an exporter wants to cancel a rupee dollar forward and rebook it tomorrow.
> 1 S: audit list "1. Cancel & rebook INR FX forward"

N137 · Two: a bank that posted a loss two years ago applies to become a clearing member on the currency exchange.
> 1 S: audit list adds "2. Bank with loss 2 yrs ago applies for clearing membership"

N138 · Three: Meera proposes buying Interest Rate Futures to hedge her bonds against rising yields. How many should Farhan stop?
> 1 S: audit list adds "3. Buy IRF to hedge bonds against rising yields" · H: 10 s

N139 · All three. Rebooking cancelled rupee forex derivatives is banned, membership needs three straight profitable years, and a bond hedge must short Interest Rate Futures.
> 1 N: "All 3 stopped ✓" [F14, F16, F30]

N140 · Now say three things to yourself: the three treasury uses, how exchanges differ from O-T-C, and how Meera hedges her bonds.
> 1 S: Mind Map C branch "Derivatives" with 5 blank twigs

N141 · Pause me if you need longer.
> 1 S: blank twigs stay on screen · H: 15 s

N142 · Here is how I would say it. Treasuries use derivatives for hedging, customer service and trading, for market risk only.
> 1 M: twigs light "purposes"

N143 · O-T-C is customised with bilateral risk, while exchanges standardise contracts through a clearing house with daily cash mark-to-market.
> 1 M: twigs light "OTC vs exchange · forwards · futures"

N144 · Currency futures settle in rupees at the F-B-I-L rate, and a bond book is hedged against rising yields by shorting Interest Rate Futures.
> 1 M: twigs light "IRF"

N145 · For homework, one mark-to-market sum. A trader sells twenty lots of US dollar–rupee futures at eighty-four point eight zero.
> 1 C: homework card "Short 20 lots USD-INR @ ₹84.8000"

N146 · The next day, the settlement price closes at eighty-four point nine five. Is that a credit or a debit, and for how many rupees?
> 1 C: homework card adds "Next day DSP ₹84.9500 · Credit or debit? How many ₹?"

N147 · Next class opens with the answer.
> 1 N: "Answer opens next class"

N148 · And a question to carry with you. Today we locked one future rate or bond price.
> 1 S: preview card "Next class: trading a stream of interest payments"

N149 · What if a bank wants to trade an entire stream of floating interest payments for fixed ones?
> 1 S: two crossing arrows appear on preview card

N150 · [warmly] Forwards, futures and bond hedges are all on your page now. Close the notebook, take a breather, and next time we swap the risk.
> 1 S: full branch glows; fade out
