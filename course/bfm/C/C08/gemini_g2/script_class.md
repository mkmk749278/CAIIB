C08 · "Locking the price: derivatives, forwards, futures and IRFs" · CLASS EDITION (script g2, with cue sheet)
* Status: g2 (Gemini, after 4 review rounds, 2026-12-08), gate not met (content ADOPT, examiner 12/12; blind listeners L1 7/6/7 and L2 6.5/5.5/7 in r3, polished in r4).
* Plan: course/bfm/C/plans_C.md §C08.
* Syllabus: C6.1 (derivatives and the treasury), C6.2 (OTC and exchange-traded products), C6.3 (forwards, futures, IRF), C5.4 (hedging with forwards and IRFs), C2.1 (forex forward and swap recall).
* Facts: C08_fact_sheet.md (rows cited as [F1]–[F30]).
* Rule version (opening card): "RBI Act, 1934 (s. 45U(a)) · SC(R)A, 1956 (s. 2(ac)) · RBI MD – Market-makers in OTC Derivatives, 2021 (Updated 21 Feb 2025) · RBI MD – Risk Management and Inter-Bank Dealings (Updated 3 Dec 2026) & A.P. (DIR) Circular No. 25 (10 Oct 2026) · RBI Commercial Banks – Undertaking of Financial Services Directions, 2025 (para 64, Updated 5 Oct 2026) · RBI MD – Rupee Interest Rate Derivatives, 2025 (eff. 1 Mar 2026; Updated 22 Sep 2026) · RBI Forward Contracts in Government Securities Directions, 2025 (eff. 2 May 2025; Updated 22 Sep 2026) · NSE Clearing IRF Margins (Updated 9 Mar 2026) · as at 31 December 2026".
* Greeting / goodbye: greeting "Ready to begin, everyone? Last class promised derivatives, and today South Bank steps onto that desk."; goodbye "Forwards, futures and bond hedges are all on your page now. Rest the calculator for tonight; next time, we swap the risk."
* Story: South Bank, Chennai (illustrative). Forex dealer Imran meets textile exporter Kaveri Cottons (illustrative), expecting USD 50,000 in 60 days, while an importer client fears the opposite move; two junior officers disagree on whether a future is just a forward with another name. Down the hall, G-sec dealer Meera holds ₹10 crore face value of 10-year government bonds and fears rising yields, while Mid-Office officer Farhan audits today's deals at day's end. All names, rates, prices, and amounts are illustrative.
* Story question: "How can South Bank lock a price in advance — privately at the desk or on a stock exchange — and when prices move, who pays how much?"
* Confusion points: (1) derivatives hedge market risk only, not operational or legal risk, and RBI is neither market-maker nor user (N024–N039); (2) OTC vs exchange, daily cash mark-to-market resetting to prior day's settlement price, and both legs of a hedge (N043–N074); (3) currency futures cash settlement direction, lot size of USD 1,000, T+1 vs T+2, and basis/convergence (N078–N094); (4) shorting — not buying — IRF to hedge a bond book against rising yields, plus OTC Bond Forwards (N096–N117); (5) USD 5 million no-proof cap (two separate buckets, not old USD 100 million), no rebooking, and bank membership min capital incl. CCB (not old 10% CRAR) (N121–N126).
* Holds: questions 5 s; sums 15 s; audit 10 s; recall 15 s (said: "pause me if you need longer").
* Not in this video: FRAs, Interest Rate Swaps, OIS/MIBOR, currency swap types, and swaps in ALM (next class); options, premiums, moneyness, and Greeks (later in this module); FERR 20% calculation, NDDC/related-party bars, LEI/UTI, novation, ISDA precedence, and FIMMDA/FEDAI/FBIL institutional roles (dedicated regulatory class later in this module); forward rate arithmetic and swap points (earlier in the forex module).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold.

---

## Warm-up

N001 · [warmly] Ready to begin, everyone? Last class promised derivatives, and today South Bank steps onto that desk.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Derivatives 1: Forwards, Futures and IRFs"

N002 · First, twenty seconds to close last class's bond homework. South Bank's Held-to-Maturity book opened at eight thousand crore, with three hundred crore sold.
> 1 S: recall card "Opening HTM ₹8,000 cr · already sold ₹300 cr"

N003 · Without RBI's approval, a bank may sell at most five per cent of that opening book in a year — four hundred crore.
> 1 S: keys "8000 × 5 % = 400" · 2 N: "Yearly HTM cap = 5 % = ₹400 crore"

N004 · Three hundred crore is already used, so one hundred crore remains.
> 1 S: keys "400 − 300 = 100" · 2 N: "Remaining room = ₹100 crore ✓"

N005 · Selling bonds is only one way to handle rate risk. Today we meet the second way: derivatives.
> 1 B: underline "derivatives"

N006 · Derivatives appeared in four recent exam cycles, with eight questions in one full paper.
> 1 C: badge "Derivatives: 4/7 cycles · 8 questions in Dec 2025 paper"

N007 · Meet three people at South Bank, Chennai. Imran is the forex dealer exporters call to fix a dollar rate.
> 1 S: South Bank floor · name plate "Imran · Forex dealer · illustrative"

N008 · Today textile exporter Kaveri Cottons expects fifty thousand US dollars in sixty days and fears the dollar will fall.
> 1 S: client slip "Kaveri Cottons · USD 50,000 in 60 days · illustrative"

N009 · Across the desk, South Bank also has an importer needing dollars who fears the dollar will rise. We will see both sides today.
> 1 S: exporter & importer facing South Bank on a see-saw

N010 · Down the hall, Meera is the government-bond dealer. She holds ten crore of face value in ten-year bonds and fears rates will rise.
> 1 S: name plate "Meera · G-sec dealer" · screen "10-year G-secs · ₹10 cr face value · illustrative"

N011 · And Farhan, who watches risk independently from the Mid-Office, between dealers and accounts, will audit today's deals at the end.
> 1 S: name plate "Farhan · Mid-Office risk officer · illustrative"

N012 · So here is today's question. How can they lock a price in advance, privately at the desk or on a stock exchange?
> 1 C: question card "1. Private desk or stock exchange?"

N013 · And when prices move, which side pays, and how much? By the close, you will work out both.
> 1 C: question card adds "2. When prices move, who pays how much?" · 2 M: branch root "Derivatives"

## Chapter 1 · What a derivative is, and who sits at the table

N014 · Picture a wedding caterer who signs a fixed menu price six months before a wedding.
> 1 S: chapter title "1 · What a derivative is" · 2 S: signed wedding menu card

N015 · That signed menu card has no stand-alone value by itself. Its value comes entirely from what food prices do by wedding day.
> 1 C: card "Derivative = future-settled contract · no stand-alone value" [F1, F2]

N016 · A derivative works the same way: a financial contract settled on a future date whose value comes from something else, called the underlying.
> 1 N: "Underlying = the rate, price or index it tracks" [F1]

N017 · For Kaveri Cottons, the underlying is the US dollar to rupee rate. Elsewhere it can be interest rates, bonds, shares, credit ratings, or cotton.
> 1 C: card "Underlyings: interest rates · FX rates · bonds · shares · indices · commodities" [F1, F2]

N018 · Indian law defines a derivative in two Acts: Section forty-five U, sub-clause a, of the RBI Act, nineteen thirty-four.

N018 · Because big money rides on derivatives, Indian law defines them in two Acts: Section forty-five U, sub-clause a, of the RBI Act, nineteen thirty-four.

N019 · And Section two, sub-clause a-c, of the Securities Contracts Regulation Act, nineteen fifty-six.
> 1 C: card adds "SC(R)A, 1956 s. 2(ac)" [F2]

N020 · Across derivative markets, people play three roles: hedgers like Kaveri Cottons cutting risk, speculators betting, and arbitrageurs capturing price gaps between two markets.
> 1 C: card "3 market roles: Hedgers (cut risk) · Speculators (bet) · Arbitrageurs (price gaps between markets)" [F3]
> 1 C: card "3 market roles: Hedgers (cut risk) · Speculators (bet) · Arbitrageurs (gaps between markets)" [F3]

N021 · Inside South Bank's treasury, derivatives serve three specific purposes. One: hedging and Asset Liability Management for the bank's own balance sheet.
> 1 S: three numbered boxes · 2 N: "1. Hedging / ALM (own balance sheet)" [F4]

N022 · Two: customer service, offering hedges to clients like Kaveri Cottons.
> 1 N: "2. Customer service (hedges for clients)" [F4]

N023 · Three: trading for the bank's own profit and quoting buy and sell prices to the market, within limits.
> 1 N: "3. Proprietary trading & market-making (within limits)" [F4]

N024 · All three uses deal with price and rate moves. Could South Bank use a derivative if a dealer mistypes a figure, or loses in court?
> 1 S: mistyped figure · legal file with red cross

N025 · No. Derivatives hedge market risk only — moves in interest rates, exchange rates or asset prices.
> 1 C: trap card "'Derivatives hedge operational / legal risk' ✗ · Market risk only ✓" [F5]

N026 · Operational mistakes need internal controls, and legal risk needs standard signed legal agreements.
> 1 N: "Operational → internal controls · Legal → standard agreements (e.g. ISDA)" [F5]

N027 · Next, who sits across the table? Think of a bazaar: shopkeepers who quote prices, and customers who come to deal.
> 1 S: table split "Market-makers (quote prices)" vs "Users (deal)" [F6]

N028 · RBI calls the shopkeepers market-makers. A market-maker quotes buy and sell prices and needs no underlying risk of its own.
> 1 N: "Market-maker = quotes prices · no underlying risk needed" [F6]

N029 · For rupee interest-rate derivatives, eligible market-makers are Scheduled Banks, Standalone Primary Dealers, top-tier Upper-Layer Non-Banking Financial Companies, and five All-India Financial Institutions.

N029 · For rupee interest-rate deals, market-makers are Scheduled Banks, Standalone Primary Dealers, top-tier Upper-Layer Non-Banking Financial Companies, and five All-India Financial Institutions.
> 1 C: card "Rupee IRD market-makers: Scheduled Banks · SPDs · NBFC-UL · 5 AIFIs (EXIM, NABARD, NHB, SIDBI, NaBFID)" [F7]

N030 · All five financial institutions are in your notes. For forex deals, only Authorised Dealer Category-One banks and Category-Three Standalone Primary Dealers quote prices.
> 1 C: card "FX market-makers: AD Cat-I banks · AD Cat-III SPDs" [F7]

N031 · What about the Reserve Bank of India? RBI is the referee, the regulator — neither a market-maker nor a user.
> 1 C: trap card "'RBI is a market-maker / user' ✗ · RBI is the regulator (neither) ✓" [F7]

N032 · Everyone else is a user, sorted into two buckets: retail and non-retail.

N033 · Everyone else is a user, sorted into two buckets: retail and non-retail.
> 1 S: two user buckets "Retail" · "Non-retail" [F8]

N033 · Regulated financial institutions, non-resident entities, and Indian companies with five hundred crore net worth OR one thousand crore turnover are non-retail.

N034 · Regulated financial institutions, non-resident entities, and Indian companies with five hundred crore net worth OR one thousand crore turnover are non-retail.
> 1 C: card "Non-retail corporate: net worth ≥ ₹500 cr OR turnover ≥ ₹1,000 cr (latest audited)" [F8]

N034 · Cross even one of those two lines, and a company is non-retail. Smaller firms like Kaveri Cottons are retail users.

N035 · Cross even one of those two lines, and a company is non-retail. Smaller firms like Kaveri Cottons are retail users.
> 1 N: "Cross either bar → non-retail · All others = retail" [F8]

N035 · A big company may opt down to retail for tighter protection, or a smaller firm may opt up if the bank trusts its risk controls.

N036 · Non-retail users may opt down to retail, and retail users may opt up if the market-maker trusts their risk controls.
> 1 N: "Opt-down / opt-up rules apply" [F8]

N036 · Why does that bucket matter? Resident retail users may enter rupee interest-rate or rupee forex derivatives only to hedge a real exposure.

N037 · Why does that bucket matter? Resident retail users may enter rupee interest-rate or rupee forex derivatives only to hedge a real exposure.
> 1 N: "Resident retail = hedging only" [F9]

N037 · Non-retail users have no purpose limit in rupee interest-rate derivatives, though any rupee forex deal involving real currency delivery needs an exposure for everyone.

N038 · Non-retail users may enter rupee interest-rate derivatives even without an exposure, though rupee forex deals involving actual delivery need an underlying exposure for everyone.
> 1 N: "Non-retail Rupee IRD = no purpose limit · Deliverable INR FX = hedge for all" [F9] · 2 M: node "purposes"

N038 · Before Imran quotes a rate, check yourself. A company has four hundred crore net worth and twelve hundred crore turnover. Retail or non-retail?

N039 · Before Imran quotes a rate, check yourself. A company has four hundred crore net worth and twelve hundred crore turnover. Retail or non-retail?
> 1 S: check card "Net worth ₹400 cr · Turnover ₹1,200 cr → retail or non-retail?" · H: 5 s

N039 · Non-retail. The rule is OR, so crossing one thousand crore in turnover is enough.

N040 · Non-retail. The rule is OR, so crossing one thousand crore in turnover is enough.
> 1 N: "Non-retail (meets ₹1,000 cr turnover) ✓" [F8]

N040 · Kaveri Cottons is a retail user with a real export receivable. Two junior officers on Imran's desk now disagree on where to hedge it.

N041 · Kaveri Cottons is a retail user with a real export receivable. Two junior officers on Imran's desk now disagree on where to hedge it.
> 1 S: two junior officers disagreeing at Imran's desk

N041 · One says a stock exchange future is just a private bank forward with another name.

N042 · One says a stock exchange future is just a private bank forward with another name.
> 1 N: "Officer A: 'Future = forward with another name'"

N042 · The other says daily cash settlement changes everything. Let's see who is right.

N043 · The other says daily cash settlement changes everything. Let's see who is right.
> 1 N: "Officer B: 'Daily cash settlement changes everything'"

## Chapter 2 · Private desk or stock exchange: over the counter, clearing, and daily mark-to-market

N043 · Derivatives trade in two arenas: over the counter, or O-T-C, and recognised stock exchanges.
> 1 S: chapter title "2 · OTC vs exchange" · 2 S: see-saw split — left "OTC (face to face)", right "Exchange (CCP in middle)"

N044 · Any derivative traded outside a recognised stock exchange is O-T-C.

N045 · Any derivative traded outside a recognised stock exchange is O-T-C.
> 1 C: card "OTC = off-exchange" [F10]

N045 · Even a deal on an Electronic Trading Platform, an online screen, stays O-T-C because no stock exchange clearing house stands in the middle.

N046 · Even a deal on an Electronic Trading Platform, an online screen, stays O-T-C because no stock exchange clearing house stands in the middle.
> 1 C: card adds "expressly includes Electronic Trading Platforms (ETPs)" [F10]

N046 · Think of O-T-C like a custom-tailored shirt. Imran can write Kaveri Cottons a deal for exactly fifty thousand dollars, maturing in exactly sixty days.

N047 · Think of O-T-C like a custom-tailored shirt. Imran can write Kaveri Cottons a deal for exactly fifty thousand dollars, maturing in exactly sixty days.
> 1 S: left see-saw "OTC: custom amount · custom date" [F11]

N047 · The catch is bilateral counterparty risk, meaning both sides depend directly on each other to pay. If one defaults, the other loses.

N048 · The catch is bilateral counterparty risk, meaning both sides depend directly on each other to pay. If one defaults, the other loses.
> 1 N: "OTC: bilateral counterparty risk · lower price visibility · usually no daily cash margin" [F11]

N048 · The bank's quoted rate also carries its own price markup, and most O-T-C deals end in real delivery to hedge a real exposure.

N049 · The bank's quoted rate also carries its own price markup, and most O-T-C deals end in real delivery to hedge a real exposure.
> 1 N: "OTC: bank margin/markup in quote · mostly delivery & hedging" [F11]

N049 · An exchange contract is a ready-made shirt: fixed lot sizes, fixed expiry dates, transparent screen prices, and easy exit any day by an opposite trade.

N050 · An exchange contract is a ready-made shirt: fixed lot sizes, fixed expiry dates, transparent screen prices, and easy exit any day by an opposite trade.
> 1 S: right see-saw "Exchange: standard lots · fixed expiry · screen prices · easy exit" [F11]

N050 · Right in the middle stands the clearing corporation, called a central counterparty, or C-C-P.

N051 · Right in the middle stands the clearing corporation, called a central counterparty, or C-C-P.
> 1 S: clearing house icon placed on the pivot of the right see-saw [F11]

N051 · It becomes buyer to every seller and seller to every buyer, wiping out bilateral counterparty risk.

N052 · It becomes buyer to every seller and seller to every buyer, wiping out bilateral counterparty risk.
> 1 N: "CCP = buyer to every seller, seller to every buyer ✓" [F11]

N052 · Exchange deals mostly settle in cash, and most players there are traders rather than hedgers.

N053 · Exchange deals mostly settle in cash, and most players there are traders rather than hedgers.
> 1 N: "Exchange: mostly cash-settled · mostly trading" [F11]

N053 · How does the clearing house stay safe? First, it collects upfront security deposits: an initial margin, plus an extra cushion for extreme days.

N054 · How does the clearing house stay safe? First, it collects upfront security deposits: an initial margin, plus an extra cushion for extreme days.
> 1 C: card "Upfront: Initial Margin (99 % VaR / 6 sigma) + Extreme Loss Margin" [F12]

N054 · That extra cushion is called the extreme loss margin.

N055 · That extra cushion is called the extreme loss margin.
> 1 N: "Extreme loss margin = extra cushion for very bad days" [F12]

N055 · Second, every evening it runs mark-to-market: it revalues every open contract at that day's closing price and settles the day's gain or loss in cash.

N056 · Second, every evening it runs mark-to-market: it revalues every open contract at that day's closing price and settles the day's gain or loss in cash.
> 1 S: daily M2M ticker below the right see-saw · 2 C: card "Daily M2M = daily gain/loss settled in cash on T+1" [F12]

N056 · That cash moves the next business day, called T plus one, where T is the trade day.

N057 · That cash moves the next business day, called T plus one, where T is the trade day.
> 1 B: underline "cash on T+1" [F12]

N057 · That is why the second officer was right. A future is not just a forward with another name.

N058 · That is why the second officer was right. A future is not just a forward with another name.
> 1 C: trap card "'Future = forward with another name' ✗ · Daily cash M2M changes cash flow ✓" [F12]

N058 · Daily cash settlement stops unpaid losses from piling up, though you must keep cash ready for margin calls.

N059 · Daily cash settlement stops unpaid losses from piling up, though you must keep cash ready for margin calls.
> 1 N: "Benefit: no loss pile-up · Trade-off: funding liquidity for margin calls" [F12]

N059 · Suppose Kaveri Cottons tests the exchange option first on its fifty thousand dollars. On the exchange, contracts trade in fixed bundles called lots.

N060 · Suppose Kaveri Cottons tests the exchange option first on its fifty thousand dollars. On the exchange, contracts trade in fixed bundles called lots.
> 1 S: sum card "1 USD-INR lot = USD 1,000" [F22]

N060 · One US dollar–rupee lot is one thousand dollars, so fifty thousand dollars equals fifty lots.

N061 · One US dollar–rupee lot is one thousand dollars, so fifty thousand dollars equals fifty lots.
> 1 S: keys "50000 ÷ 1000 = 50" · 2 N: "USD 50,000 = 50 lots" [F22]

N061 · Kaveri Cottons sells fifty lots at eighty-four point five zero. Selling a futures contract is called going short: you lock in that selling rate.

N062 · Kaveri Cottons sells fifty lots at eighty-four point five zero. Selling a futures contract is called going short: you lock in that selling rate.
> 1 N: "Short 50 lots (USD 50,000) @ ₹84.5000 · illustrative" [F22, F23]

N062 · If the dollar falls below eighty-four point five zero, your locked selling rate is higher, so the future gains. If it rises, the future loses.

N063 · If the dollar falls below eighty-four point five zero, your locked selling rate is higher, so the future gains. If it rises, the future loses.
> 1 N: "Short payoff = (Entry − Settlement) × Notional" [F23]

N063 · Day one closes at eighty-four point two zero. The dollar fell by zero point three zero, so the seller gains.

N064 · Day one closes at eighty-four point two zero. The dollar fell by zero point three zero, so the seller gains.
> 1 S: keys "84.5000 − 84.2000 = +0.3000" [F12, F23]

N064 · Multiply zero point three zero by fifty thousand dollars: Kaveri Cottons receives fifteen thousand rupees in cash on T plus one.

N065 · Multiply zero point three zero by fifty thousand dollars: Kaveri Cottons receives fifteen thousand rupees in cash on T plus one.
> 1 S: keys "0.3000 × 50000 = 15000" · 2 N: "Day 1 M2M = +₹15,000.00 (credited T+1)" [F12, F23]

N065 · Day two jumps to eighty-four point six five. Always measure day two from yesterday's eighty-four point two zero, never the original price.

N066 · Day two jumps to eighty-four point six five. Always measure day two from yesterday's eighty-four point two zero, never the original price.
> 1 S: ticker "Day 1 DSP ₹84.2000 → Day 2 DSP ₹84.6500" · 2 B: circle "₹84.2000" [F12]

N066 · The rate rose by zero point four five from yesterday, so the seller pays.

N067 · The rate rose by zero point four five from yesterday, so the seller pays.
> 1 S: keys "84.2000 − 84.6500 = −0.4500" [F12, F23]

N067 · Multiply zero point four five by fifty thousand dollars: a debit of twenty-two thousand five hundred rupees on T plus one.

N068 · Multiply zero point four five by fifty thousand dollars: a debit of twenty-two thousand five hundred rupees on T plus one.
> 1 S: keys "0.4500 × 50000 = 22500" · 2 N: "Day 2 M2M = −₹22,500.00 (debited T+1)" [F12, F23]

N068 · Combine both days: plus fifteen thousand minus twenty-two thousand five hundred.

N069 · Combine both days: plus fifteen thousand minus twenty-two thousand five hundred.
> 1 S: keys "15000 − 22500 = −7500" [F12, F23]

N069 · That leaves a net futures loss of seven thousand five hundred rupees.

N070 · That leaves a net futures loss of seven thousand five hundred rupees.
> 1 N: "Cumulative net M2M = −₹7,500.00" [F12, F23]

N070 · Did Kaveri Cottons' hedge fail? No. Eighty-four point six five minus eighty-four point five zero is zero point one five.

N071 · Did Kaveri Cottons' hedge fail? No. Eighty-four point six five minus eighty-four point five zero is zero point one five.
> 1 S: keys "84.6500 − 84.5000 = +0.1500" [F12, F23]

N071 · Multiply zero point one five by fifty thousand dollars: on paper, its export dollars are now worth seven thousand five hundred rupees more.

N072 · Multiply zero point one five by fifty thousand dollars: on paper, its export dollars are now worth seven thousand five hundred rupees more.
> 1 S: keys "0.1500 × 50000 = 7500" · 2 N: "Receivable gain = +₹7,500.00" [F12, F23]

N072 · Futures loss and export gain cancel out, keeping Kaveri Cottons locked at eighty-four point five zero.

N073 · Futures loss and export gain cancel out, keeping Kaveri Cottons locked at eighty-four point five zero.
> 1 C: card "Futures −₹7,500 · Receivable +₹7,500 · Locked = ₹84.5000 (illustrative)" [F12, F23] · 2 M: node "OTC vs exchange"

N073 · Check yourself on mark-to-market. If the dollar rises tomorrow, does an exporter who shorted futures pay cash or receive cash?

N074 · Check yourself before we move on. If Imran closes a deal on an online bank-to-bank screen, is that O-T-C or exchange-traded?
> 1 S: check card "Dollar rises tomorrow: short exporter pays or receives cash?" · H: 5 s

N074 · Pays cash — a short position loses when the rate rises.

N075 · O-T-C. Without a recognised stock exchange clearing house in the middle, even an electronic screen deal stays O-T-C.
> 1 N: "Pays cash ✓ (short loses when rate ↑)" [F12, F23]

N075 · With daily cash flow clear, Imran lays an O-T-C forward and an exchange future side by side to see how each finishes at expiry.

## Chapter 3 · Forwards and futures: how each contract settles

N076 · Normally, a spot forex deal settles in two business days. A foreign exchange forward pushes that single O-T-C exchange further out at a locked rate.
> 1 S: chapter title "3 · Forwards and futures" · 2 C: card "FX Forward = OTC · > 2 business days · binding on both sides" [F17]

N077 · Both sides are bound; neither can walk away. Unlike a foreign exchange swap pairing near and far legs, a forward is one exchange.

N078 · Neither side can walk away. Unlike a foreign exchange swap, which pairs near and far opposite legs, a forward is one single exchange.
> 1 C: card "FX Swap (recall) = near leg + far leg · Forward = 1 single exchange" [F17, F18] · 2 M: node "forwards"

N078 · A currency future is the exchange-traded twin: binding on both sides, where every one-rupee move gives the same rupee gain or loss, called linear.

N079 · A currency future is the exchange-traded twin: binding on both sides, where every one-rupee move gives the exact same rupee gain or loss, called linear.
> 1 C: card "FX Future = exchange-traded · binding · linear symmetric payoff" [F19]

N079 · Before we test an importer's payoff, note India's standard specs. Currency futures launched on the National Stock Exchange on twenty-nine August two thousand eight.

N080 · Before we run a futures payoff, note the standard Indian specs. Currency futures launched on the National Stock Exchange on twenty-nine August two thousand eight.
> 1 C: card "Currency futures launch: NSE 29 Aug 2008 (BSE 1 Oct 2008 · MCX-SX 7 Oct 2008)" [F20]

N080 · Exchanges list currency futures and options up to twelve months on seven pairs: four against the rupee and three cross-currency pairs, all in your notes.

N081 · Recognised exchanges list currency futures and options up to twelve months on seven pairs: four against the rupee and three cross-currency pairs.
> 1 C: card "7 pairs (≤ 12 months): USD/EUR/GBP/JPY-INR + EUR-USD, GBP-USD, USD-JPY" [F21]

N081 · One dollar–rupee lot is one thousand dollars, and the smallest price step, the tick size, is zero point zero zero two five rupees.
> 1 C: card "USD-INR future: 1 lot = USD 1,000 · tick = ₹0.0025 (0.25 paise)" [F22]

N082 · Unlike an O-T-C forward where actual dollars move, Indian currency futures settle in rupees — no physical dollars are delivered.
> 1 N: "Cash-settled in INR · no physical USD delivery" [F22]

N083 · Trading stops two working days before the month's last business day, settled at the official daily F-B-I-L Reference Rate from Financial Benchmarks India Private Limited.

N085 · Keep the expiry calendar separate from the cash clock. Trading stops two working days before the month's last business day, at the F-B-I-L Reference Rate.
> 1 C: card "Last trading day: 2 working days before month-end ('last Wednesday' ✗ old) · FBIL Reference Rate" [F22, F23]

N084 · Keep the cash clock clean: daily mark-to-market moves on T plus one, while final expiry settlement happens on T plus two.

N086 · F-B-I-L is Financial Benchmarks India Private Limited. Daily mark-to-market cash moves on T plus one, while final expiry settlement happens on T plus two.
> 1 B: box "Daily M2M = T+1 · Final expiry settlement = T+2" [F12, F22]

N085 · Because futures are priced for a future date, there is usually a small gap between today's spot rate and the futures rate, called the basis.

N087 · Because futures are priced for a future date, there is usually a small gap between today's spot rate and the futures rate, called the basis.
> 1 C: card "Basis = spot price − futures price" [F23]

N086 · By expiry day the two prices meet — called convergence — so the basis drops to zero.

N088 · By expiry day the two prices meet — called convergence — so the basis drops to zero.
> 1 N: "Convergence: futures → spot at expiry · basis → 0" [F23]

N087 · Keep a calculator ready for South Bank's importer client, Deccan Tools. It buys twenty lots of dollar–rupee futures at eighty-four point four zero.

N089 · Now let's look at South Bank's importer client, Deccan Tools. It buys twenty lots of dollar–rupee futures at eighty-four point four zero.
> 1 S: sum card "Deccan Tools · Long 20 lots USD-INR @ ₹84.4000 · illustrative" [F22, F23]

N088 · Buying a future is called going long. On the last trading day, the F-B-I-L Reference Rate is eighty-five point one five.

N090 · Buying a future is called going long. On the last trading day, the F-B-I-L Reference Rate is eighty-five point one five.
> 1 N: "20 lots × USD 1,000 = USD 20,000 · FBIL ₹85.1500" [F22]

N089 · Does Deccan Tools receive rupees or pay rupees, and how much? Pause me if you need longer.

N091 · Does Deccan Tools receive rupees or pay rupees, and how much? Pause me if you need longer.
> 1 S: check card "Long 20 lots @ ₹84.4000 · FBIL ₹85.1500 → receive or pay? how many ₹?" · H: 15 s

N090 · It receives fifteen thousand rupees. A buyer gains when the dollar rises.

N092 · It receives fifteen thousand rupees. A buyer gains when the dollar rises.
> 1 N: "Buyer gains when USD ↑ ✓" [F23]

N091 · Subtract the entry rate from the settlement rate: eighty-five point one five minus eighty-four point four zero equals zero point seven five.

N093 · Subtract the entry rate from the settlement rate: eighty-five point one five minus eighty-four point four zero equals zero point seven five.
> 1 S: keys "85.1500 − 84.4000 = 0.7500" [F22, F23]

N092 · Multiply zero point seven five by twenty thousand dollars: fifteen thousand rupees, offsetting the extra fifteen thousand rupees on its import bill.

N094 · Multiply zero point seven five by twenty thousand dollars: fifteen thousand rupees, offsetting the extra fifteen thousand rupees on its import bill.
> 1 S: keys "0.7500 × 20000 = 15000" · 2 N: "+₹15,000.00 received in INR (offsets +₹15,000 import cost) ✓" [F22, F23]

N093 · Never multiply zero point seven five by twenty lots — that gives fifteen rupees, a thousand times too small. Always multiply by total dollars.

N095 · Never multiply zero point seven five by twenty lots — that gives fifteen rupees, a thousand times too small. Always multiply by total dollars.
> 1 C: trap card "0.75 × 20 = ₹15 ✗ · Always multiply by lot size (USD 1,000) ✓" [F22]

N094 · And if you exit before expiry, whatever basis is still left plus fixed thousand-dollar lots keep a futures hedge slightly imperfect.

N096 · And if you exit before expiry, whatever basis is still left plus fixed thousand-dollar lots keep a futures hedge slightly imperfect.
> 1 N: "Early exit basis + lot rounding → futures hedge never exact" [F22, F23] · 2 M: node "futures"

N095 · Imran's forex hedges are clear. Next, we move from currency rates to interest rates, where Meera wants to protect her ten-crore bond book.

## Chapter 4 · Protecting Meera's bond book: Interest Rate Futures and Bond Forwards

N096 · Remember the bond see-saw: when market yields rise, existing bond prices fall. So a rate jump hurts Meera's ten-year government bonds.
> 1 S: chapter title "4 · Interest Rate Futures & Bond Forwards" · 2 S: see-saw "Yield ↑ → Bond price ↓" [F30]

N097 · On the exchange, her tool is an Interest Rate Future, or I-R-F, built on a standard benchmark bond called a notional bond.

N099 · On the stock exchange, her tool is an Interest Rate Future, or I-R-F, built around a standard reference bond template called a notional bond.
> 1 C: card "IRF = exchange-traded future on notional G-sec or money-market rate" [F26]

N098 · Meera uses that bond future for long-term bonds. For short-term rates, exchanges also list Money Market Futures on ninety-one-day Treasury Bills and overnight interbank benchmarks.

N100 · Meera uses that bond future for long-term bonds. For short-term rates, exchanges also list Money Market Futures on ninety-one-day Treasury Bills and overnight interbank benchmarks.
> 1 N: "Short-term: Money Market Futures (91-day T-Bill, MIBOR)" [F26]

N099 · Keep three launch dates clean: India started I-R-Fs in June two thousand three, and cash-settled ten-year bond futures in January two thousand fourteen.

N101 · Keep three launch milestones clean: India first launched I-R-Fs in June two thousand three, and cash-settled ten-year bond futures in January two thousand fourteen.
> 1 C: card "IRF milestones: Jun 2003 (first launch) · Jan 2014 (cash-settled 10-yr G-Sec)" [F27]

N100 · Six-year and thirteen-year cash-settled bond futures followed in June two thousand fifteen.

N102 · Six-year and thirteen-year cash-settled bond futures followed in June two thousand fifteen.
> 1 C: card adds "Jun 2015 (6-yr & 13-yr)" [F27]

N101 · Each I-R-F lot has a face value of two lakh rupees — two thousand units of one hundred rupees each.

N103 · Each I-R-F lot has a face value of two lakh rupees — two thousand units of one hundred rupees each.
> 1 C: card "IRF lot = ₹2,00,000 face value (2,000 units of ₹100) · Initial & ELM margins on screen" [F28]

N102 · Now the question that trips most people up. Meera owns ten crore of bonds and fears yields will rise.

N104 · Now the question that trips most people up. Meera owns ten crore of bonds and fears yields will rise.
> 1 S: Meera's screen "Holds ₹10 cr face value G-secs · fears yield ↑"

N103 · To hedge her bonds, should she buy I-R-Fs, or short them?

N105 · To hedge her bonds, should she buy I-R-Fs, or short them?
> 1 S: two buttons "Buy (Long) IRF" · "Short (Sell) IRF" · H: 5 s

N104 · Short them. When yields rise, bond prices fall, so her bonds lose money.

N106 · Short them. When yields rise, bond prices fall, so her bonds lose money.
> 1 B: box "Short (Sell) IRF ✓" [F30]

N105 · She needs a hedge that gains when bond prices fall, and a short position gains when prices fall. Buying I-R-Fs would double her loss.

N107 · She needs a hedge that gains when bond prices fall, and a short position gains when prices fall. Buying I-R-Fs would double her loss.
> 1 C: trap card "'Buy IRF to hedge a bond book' ✗ · Short IRF to hedge against rising yields ✓" [F30]

N106 · Now let's work Meera's numbers cleanly. Ten crore of face value divided by two lakh per lot equals five hundred lots.

N108 · Now let's work Meera's numbers cleanly. Ten crore of face value divided by two lakh per lot equals five hundred lots.
> 1 S: keys "100000000 ÷ 200000 = 500" · 2 N: "500 lots = ₹10 crore face value" [F28]

N107 · Her bonds trade at one hundred and one point five zero per hundred rupees, so she shorts five hundred lots at that price.

N109 · Her bonds trade at one hundred and one point five zero per hundred rupees, so she shorts five hundred lots at that price.
> 1 S: sum card "Short 500 lots @ ₹101.50 · illustrative" [F30]

N108 · Yields rise, and both her bonds and the I-R-F drop to one hundred point two five, down one point two five per hundred.

N110 · Yields rise, and both her bonds and the I-R-F drop to one hundred point two five, down one point two five per hundred.
> 1 S: keys "101.50 − 100.25 = 1.25" · 2 N: "Drop = ₹1.25 per ₹100 (= 1.25 %)" [F30]

N109 · One point two five per hundred equals one point two five per cent. On ten crore, her bond book loses twelve lakh fifty thousand rupees.

N111 · Because bonds are quoted per hundred rupees, divide ten crore by one hundred: ten lakh units.
> 1 S: keys "100000000 × 1.25 % = 1250000" · 2 N: "Bond-book loss = −₹12,50,000.00" [F30]

N110 · On her short I-R-Fs, one point two five times two thousand units is two thousand five hundred rupees per lot.

N113 · Now her short I-R-Fs: one point two five times two thousand units is two thousand five hundred rupees per lot.
> 1 S: keys "1.25 × 2000 = 2500" [F28, F30]

N111 · Multiply two thousand five hundred by five hundred lots: twelve lakh fifty thousand rupees gained. Bond loss and futures gain cancel to zero.

N114 · Multiply two thousand five hundred by five hundred lots: twelve lakh fifty thousand rupees gained. Bond loss and futures gain cancel to zero.
> 1 S: keys "2500 × 500 = 1250000" · 2 N: "Short IRF gain = +₹12,50,000.00 · Net = ₹0.00 ✓" [F28, F30] · 2 M: node "IRF"

N112 · What if Meera prefers a private O-T-C deal for her bonds instead of the exchange?

N115 · What if Meera wants to hedge her bonds privately instead of on an exchange?
> 1 S: OTC Bond Forward card opens beside Meera's desk

N113 · Since two May twenty twenty-five, RBI allows O-T-C Bond Forwards on dated government securities, expressly excluding Treasury Bills.

N116 · Since two May twenty twenty-five, RBI allows O-T-C Bond Forwards on dated government securities, expressly excluding Treasury Bills.
> 1 C: card "OTC Bond Forwards (eff. 2 May 2025): dated G-secs only (no T-Bills)" [F24]

N114 · Regular Scheduled Commercial Banks — excluding small specialist and rural banks noted on screen — and Standalone Primary Dealers make prices, for non-retail users only.

N117 · Regular Scheduled Commercial Banks — excluding small specialist and rural banks listed on screen — and Standalone Primary Dealers make prices, for non-retail users only.
> 1 N: "Makers: SCBs (excl. SFB/PB/LAB/RRB) & SPDs · Users: non-retail only" [F24]

N115 · A user may sell forward only to hedge, and only if it already holds the bonds.

N118 · A user may sell forward only to hedge, and only if it already holds the bonds.
> 1 C: trap card "'Includes T-Bills / retail users' ✗ · Non-retail · covered short only ✓" [F24]

N116 · Physical settlement runs through C-C-I-L, the Clearing Corporation of India Limited, or another RBI-approved clearer; cash settlement is also allowed.

N119 · Physical settlement runs through C-C-I-L, the Clearing Corporation of India Limited, or another RBI-approved clearer; cash settlement is also allowed.
> 1 N: "Physical via CCIL (or approved clearer) · or cash-settled" [F25]

N117 · And bonds held to cover a short forward still count toward S-L-R, the Statutory Liquidity Ratio, and repo, so bank liquidity is not blocked.

N120 · And the bonds held to cover a short forward still count toward S-L-R, the Statutory Liquidity Ratio, and repo borrowing.
> 1 N: "Cover G-secs remain SLR & repo eligible ✓" [F25]

N118 · Both Kaveri Cottons and Meera now have their hedges locked in, and you can work out both payoffs.

## Exam cards

N119 · Our story is done. Now three quick exam cards — each answering one RBI rule for these desks.
> 1 S: chapter title "Exam cards" · three cards fan out on the page

N120 · Your exam follows the rules in force on thirty-one December twenty twenty-six.

N123 · Your exam follows the rules in force on thirty-one December twenty twenty-six.
> 1 C: rule-date card "Rules in force on 31 December 2026"

N121 · Card one is about Kaveri Cottons' paperwork. From ten October twenty twenty-six, you can hedge up to five million US dollars without submitting underlying documents.

N124 · Card one: Kaveri Cottons asks about export paperwork. From ten October twenty twenty-six, the no-document hedging cap is five million US dollars.
> 1 C: exam card 1 "No-proof cap (10 Oct 2026): USD 5 m across ADs + separate USD 5 m across exchanges" [F15]

N122 · That gives two separate five-million buckets — across all banks and across all exchanges — if real exposure exists. Ignore older one-hundred-million notes.

N125 · That gives two separate five-million buckets — across all banks and across all exchanges — if real exposure exists. Ignore old one-hundred-million notes.
> 1 C: trap card "'USD 100 million' ✗ (old) · USD 5 m ✓ (2 separate buckets)" [F15]

N123 · Also, cancelled rupee forex deals cannot be rebooked, though maturity rollover is allowed, and banks may offset exchange trades against O-T-C within open position limits.

N126 · Cancelled rupee forex deals cannot be rebooked, though maturity rollover is allowed; banks may offset exchange trades against O-T-C within open position limits.
> 1 N: "No rebooking · rollover OK · undertaking + 2-yr records · ETCD offset within NOPL" [F13, F16]

N124 · Card two: if South Bank wants to trade directly as a currency exchange clearing member, an Authorised Dealer Category-One bank needs four things.

N127 · Card two: South Bank wants to join the currency exchange as a trading and clearing member instead of going as a client.
> 1 C: exam card 2 "Bank membership of currency derivatives segment (4 norms)" [F14]

N125 · Five hundred crore net worth, Net Non-Performing Assets up to three per cent, three straight profitable years, and minimum capital including the Capital Conservation Buffer.

N128 · An Authorised Dealer Category-One bank needs five hundred crore net worth, Net Non-Performing Assets up to three per cent, and three straight profitable years.
> 1 N: "1. Net worth ≥ ₹500 cr · 2. Min capital incl. CCB · 3. Net NPA ≤ 3 % · 4. Profit 3 FYs" [F14]

N126 · That replaces the old ten per cent wording. Miss any norm and it joins as a client, while members keep own and client deals separate.

N129 · Fourth: minimum capital including the Capital Conservation Buffer, not old ten per cent capital ratio. Miss one: client only; members separate own and client deals.
> 1 C: trap card "'10 % CRAR' ✗ (old wording) · Min prescribed capital incl. CCB ✓ · Fails any → client · prop/client separate" [F14]

N127 · Card three: Foreign Portfolio Investors can also hedge alongside Meera in I-R-Fs under RBI's twenty twenty-five Directions, effective one March twenty twenty-six.

N130 · Card three: who else trades alongside Meera? Under RBI's twenty twenty-five Directions, effective one March twenty twenty-six, Foreign Portfolio Investors may hedge in I-R-Fs.
> 1 C: exam card 3 "FPI cap in IRF (Rupee IRD MD 2025, eff. 1 Mar 2026)" [F29]

N128 · Together, all Foreign Portfolio Investors cannot hold net long I-R-F positions above five thousand crore rupees.

N131 · All Foreign Portfolio Investors combined cannot hold net long I-R-F positions above five thousand crore rupees.
> 1 N: "Aggregate FPI net long cap across all IRFs = ₹5,000 crore" [F29]

N129 · And no single Foreign Portfolio Investor may short more I-R-Fs than the government bonds and long I-R-Fs it already owns.

N132 · And no single investor may short more I-R-Fs than the government bonds and long I-R-Fs it already holds.
> 1 N: "FPI gross short IRF ≤ consolidated long G-sec + IRF" [F29]

N130 · Let's test the whole day with Farhan's evening audit. Three requests landed on his Mid-Office desk.

## Close

> 1 S: Farhan's audit file "South Bank · Mid-Office audit · illustrative"

N131 · One: an exporter wants to cancel a rupee dollar forward and rebook it tomorrow.
> 1 S: audit list "1. Cancel & rebook INR FX forward"

N132 · Two: South Bank's small sister bank, which posted a loss two years ago, asks to become a clearing member on the currency exchange.

N135 · Two: South Bank's small sister bank, which posted a loss two years ago, asks to become a clearing member on the currency exchange.
> 1 S: audit list adds "2. Sister bank (loss 2 yrs ago) applies for clearing membership"

N133 · Three: a new trainee dealer proposes buying I-R-Fs to hedge the bank's bonds against rising yields. How many should Farhan stop?

N136 · Three: a new trainee dealer proposes buying I-R-Fs to hedge the bank's bonds against rising yields. How many should Farhan stop?
> 1 S: audit list adds "3. Trainee proposes buying IRF to hedge bonds" · H: 10 s

N134 · All three. Rebooking cancelled rupee forex derivatives is banned, membership needs three straight profitable years, and a bond hedge must short I-R-Fs.

N137 · All three. Rebooking cancelled rupee forex derivatives is banned, membership needs three straight profitable years, and a bond hedge must short I-R-Fs.
> 1 N: "All 3 stopped ✓" [F14, F16, F30]

N135 · Now say three things to yourself: what derivatives hedge, how exchanges differ from O-T-C, and how Meera hedges her bonds. Pause if you need longer.

N138 · Now say three things to yourself: what derivatives hedge, how exchanges differ from O-T-C, and how Meera hedges her bonds. Pause if you need longer.
> 1 S: Mind Map C branch "Derivatives" with 5 blank twigs · H: 15 s

N136 · Here is how I would say it. One: derivatives hedge market risk only, across hedging, customer service and trading.

N139 · Here is how I would say it. One: derivatives hedge market risk only, across hedging, customer service and trading.
> 1 M: twigs light "purposes"

N137 · Two: O-T-C is customised with bilateral risk, while exchanges standardise through a clearing house with daily mark-to-market and rupee settlement at the F-B-I-L rate.

N140 · Two: O-T-C is customised with bilateral risk, while exchanges standardise through a clearing house with daily mark-to-market and rupee settlement at the F-B-I-L rate.
> 1 M: twigs light "OTC vs exchange · forwards · futures"

N138 · Three: when yields rise, a bank hedges its bond book by shorting Interest Rate Futures.

N141 · Three: when yields rise, a bank hedges its bond book by shorting Interest Rate Futures.
> 1 M: twigs light "IRF"

N139 · For homework, one mark-to-market sum. A trader shorts twenty lots of US dollar–rupee futures at eighty-four point eight zero.

N142 · For homework, one mark-to-market sum. A trader shorts twenty lots of US dollar–rupee futures at eighty-four point eight zero.
> 1 C: homework card "Short 20 lots USD-INR @ ₹84.8000"

N140 · The next day, the settlement price closes at eighty-four point nine five. Is that a credit or a debit, and for how many rupees?

N143 · The next day, the settlement price closes at eighty-four point nine five. Is that a credit or a debit, and for how many rupees?
> 1 C: homework card adds "Next day DSP ₹84.9500 · Credit or debit? How many ₹?"

N141 · Next class opens with the answer.

N144 · Next class opens with the answer.
> 1 N: "Answer opens next class"

N142 · Today we locked single currency rates and bond prices. What if a bank wants to trade an entire stream of floating interest for fixed?

N145 · Today we locked single future rates and bond prices. Next time, we see how a bank swaps an entire stream of floating interest for fixed.
> 1 S: preview card "Next class: trading a stream of interest payments"

N143 · [warmly] Forwards, futures and bond hedges are all on your page now. Rest the calculator for tonight; next time, we swap the risk.
> 1 S: full branch glows; fade out
