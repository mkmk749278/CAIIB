# C08 · "Derivatives 1: OTC vs exchange, forwards, futures, and IRFs" · CLASS EDITION (script c3, with cue sheet)
* Status: **c3.1 (2026-12-08): warm-up N002–N003 now answer C07b's homework (HTM 5 % sales sum; owner chose a homework on C07b's own topic). Course order v5: C07 → C07b → C08.** **c2** (2026-12-07): review c1 fixes applied (USD 5 m covers OTC and exchanges alike; warm-up answers C07 homework; South Bank story with Farhan and Meera; hedge logic and the opening question answered; book comparison rows, basis, lot rounding, IRF 2009 relaunch; numbers and initialisms spoken; C08b hand-over). Re-review c2 ADOPT WITH FIXES (0 H · 1 M · 8 L), all fixed: **c3 LOCKED** (2026-12-07).
* Plan: course/bfm/C/plans_C.md §C08 (v3 depth pass; all 6 depth/C additions + 1 depth/A addition covered). Course order v4: C07 → C08 → C08b.
* Syllabus: C6.1 (derivatives and the treasury), C6.2 (OTC and exchange-traded products), C6.3 (forwards, futures, IRF), C5.4 (hedging with forwards and IRFs), C2.1 (forex forward and swap recall).
* Facts: `research/bfm/facts/C6.1-C6.3_C08.md`, rows cited as [F1]–[F30]. Sums: `numericals.md` (solved twice on the basic calculator). Practice: `practice.md`. Map nodes: `map_nodes.md`.
* Rule version (opening card): "RBI Act, 1934 (s. 45U) · SC(R)A, 1956 (s. 2(ac)) · RBI MD – Rupee Interest Rate Derivatives, 2025 (eff. 1 Mar 2026; updated 22 Sep 2026) · RBI MD – Risk Management and Inter-Bank Dealings (updated 3 Dec 2026) incl. A.P. (DIR) 25 (10 Oct 2026) · RBI MD – Market-makers in OTC Derivatives, 2021 (updated 21 Feb 2025) · RBI (Commercial Banks – Undertaking of Financial Services) Directions, 2025, para 64 (updated 5 Oct 2026) · RBI (Forward Contracts in Government Securities) Directions, 2025 (eff. 2 May 2025; updated 22 Sep 2026) · as at 31 December 2026".
* Greeting / goodbye (c2, checked unused in greetings.md): greeting "Okay, everyone, let's get going. Last class ended on a promise: today the bank starts using derivatives."; goodbye "Both sides of the see-saw now sit on your map. Well done for staying the course; next class, we swap the risk."
* Story: South Bank, Chennai (illustrative; continues from C04b–C07): Farhan (Mid-Office) and Meera (G-sec dealer) disagree about futures; a textile exporter's USD 50,000 receivable; Meera hedges her G-sec book with IRF.
* Holds: questions 3–5 s; one-step sums 8 s; "your turn" numerical 15 s; blank mind map 5 s.
* Say it right: "O-T-C"; "I-R-F"; "F-B-I-L"; "C-C-I-L"; "N-P-A"; "S-L-R"; "R-B-I"; "N-S-E"; "G-secs"; "B-P-V"; "dollar-rupee" for USD-INR; "a quarter of a paisa" for ₹0.0025.
* Not in this video: FRAs, Interest Rate Swaps, OIS/MIBOR, currency swap types, and swaps in ALM (next class); options and premiums (later in this module); FERR 20% sum, NDDC/related-party bars, LEI/UTI, novation, and ISDA precedence (dedicated regulatory class later in this module); forward rate arithmetic (covered in Module A); the derivative rulebook: suitability, FERR, PV01 cap removal (C09b).
* Length (c3): 96 spoken lines, 1,767 spoken words ÷ 140 wpm + 95 s holds ≈ 14.20 min (read aloud with letter strings ≈ 14.8 min); 0 lines > 25 words.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: two counterparties on a see-saw (left = OTC face-to-face; right = Exchange with a clearing house in the middle and a daily M2M ticker underneath).
* Sameness pass (2026-12-07, owner: "sameness is the main problem"): 14 template lines reworded in this lesson's own words (lesson_spec "Natural, not a template"); no fact, number or line id changed.

---

## Warm-up

N001 · [warmly] Okay, everyone, let's get going. Last class ended on a promise: today the bank starts using derivatives.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Derivatives 1: OTC vs Exchange, Forwards, Futures & IRFs"

N002 · Homework first: opening H-T-M of eight thousand crore, three hundred crore already sold. How much more without RBI's approval?
> 1 C: card "Homework: opening HTM ₹8,000 cr · sold ₹300 cr → more?" · H: 8 s

N003 · One hundred crore. Five per cent of eight thousand is four hundred, less the three hundred already sold.
> 1 N: "8000 × 5 % = 400 · 400 − 300 = ₹100 crore ✓" [C07 fact sheet F29]

N004 · One more recall from earlier in this module: when market interest rates rise, which way do existing bond prices move?
> 1 S: recall card "Earlier recall: Rates up → Bond price ?" · H: 3 s

N005 · Bond prices fall. Keep that see-saw in mind; today we use it to protect a bond book.
> 1 N: "Rates ↑ → Bond price ↓ (see-saw) ✓"

N006 · Derivatives showed up in four of the last seven cycles, and eight questions in one December twenty twenty-five paper.
> 1 C: card "C-DERIV: 4 of 7 recalled cycles · 8 Qs in the Dec 2025 memory-based paper (FP1 Q11, 12, 89, 90, 92, 93, 96, 97)"

N007 · By the end, you'll tell O-T-C from exchange deals, settle a future, and hedge a bond book on your calculator.
> 1 S: stable picture — OTC face-to-face see-saw (left) vs Exchange CCP see-saw + daily M2M ticker (right)

## Opening

N008 · Picture a textile exporter expecting fifty thousand US dollars in sixty days, illustrative, worried the rupee will strengthen.
> 1 S: branch desk card "Exporter receivable: USD 50,000 in 60 days (illustrative)"

N009 · Across the desk sits South Bank, Chennai, worried about the opposite move. Both want to lock today's rate. How?
> 1 S: exporter and bank on opposite ends of the see-saw

N010 · Two South Bank officers disagree. Farhan says a currency future is just a bank forward with an exchange label.
> 1 C: card "Farhan: same contract, new label" vs "Meera: clearing house + daily cash = different"

N011 · Meera says the clearing house and the daily cash settlement make it a different animal. Who is right?
> 1 G: "Who is right?" · H: 3 s

## Chapter 1 · What a derivative is, three purposes, and market-makers vs users

N013 · A derivative is a contract settled at a future date whose value comes entirely from an underlying rate, price, or index.
> 1 N: "Derivative = value from underlying; settled at future date [F1]" · B: underline "underlying" · N: "underlyings: rates, FX, bonds, credit, commodities, indices, weather · players: hedgers, speculators, arbitrageurs [F2, F3]"

N014 · No underlying, no value. The R-B-I Act defines it this way, in section forty-five U.
> 1 N: "RBI Act s. 45U(a): value derived from an underlying (rate, FX, credit, security price) · SC(R)A s. 2(ac) [F1, F2]"

N017 · So why does a bank treasury use derivatives? Three reasons.
> 1 M: Derivatives → Purposes [F4]

N018 · First, hedging its own balance sheet and A-L-M mismatches. Second, customer service for clients. Third, proprietary trading and market-making.
> 1 N: "3 Treasury uses: (1) Hedging/ALM (2) Customer service (3) Trading/Market-making [F4]"

N019 · Can derivatives hedge any bank risk, even operational errors or legal enforceability? Pause and check.
> 1 C: Misconception check "Can derivatives hedge operational or legal risk?" · H: 3 s

N020 · No. Derivatives manage market risks like interest-rate and currency risk. Legal risk needs standard agreements; operational risk needs internal controls.
> 1 C: Trap card "Wrong: hedges all risks | Right: market risk only [F5]"

N021 · R-B-I rules split every participant into two camps: a market-maker or a user. What is the key difference?
> 1 S: two columns "Market-Maker" vs "User" · H: 3 s

N022 · A market-maker quotes prices to users and other market-makers, and need not hold any underlying risk of its own.
> 1 N: "Market-maker: quotes prices; no underlying needed [F6]"

N023 · In rupee rate derivatives, any scheduled bank, standalone primary dealers, upper-layer N-B-F-Cs and five development institutions can be market-makers.
> 1 N: "IRD Market-makers: Scheduled Banks, SPDs, NBFC-UL, EXIM/NABARD/NHB/SIDBI/NaBFID [F7]"

N024 · In forex, the authorised dealer banks, and standalone primary dealers authorised for forex, make markets. And R-B-I itself?
> 1 G: "What about RBI?" · H: 3 s

N025 · Neither. R-B-I is the regulator, in neither list. Everyone who isn't a market-maker is a user.
> 1 C: card "RBI = regulator, not in either list [F7]"

N026 · Users are retail or non-retail. A resident company is non-retail with five hundred crore net worth, or one thousand crore turnover.
> 1 N: "Non-retail user: ₹500 cr net worth OR ₹1,000 cr turnover (plus FIs, insurers, MFs, non-resident entities) [F8]"

N027 · Quick check. One: is R-B-I a market-maker, a user, or neither?
> 1 C: Pause Check 1 (Q1) · H: 3 s

N028 · Two, a mixed case: four hundred crore net worth, but twelve hundred crore turnover. Retail or non-retail?
> 1 C: Pause Check 1 (Q2 twist) · H: 4 s

N029 · Neither: R-B-I regulates. And non-retail, because either test is enough, and turnover crosses one thousand crore.
> 1 C: card "Answers: RBI = neither ✓ · non-retail (₹1,200 cr ≥ ₹1,000 cr turnover) ✓ [F7, F8]"

N030 · Derivatives hedge market risk only, and R-B-I is never a market-maker.
> 1 B: box "Market risk only · RBI = regulator"

## Chapter 2 · OTC vs exchange-traded, daily M2M, membership, and the USD 5 million rule

N031 · Next chapter, starting with recall: what net worth or turnover makes a resident corporate a non-retail user?
> 1 S: recall card "Ch 1 recall: Non-retail corporate threshold?" · H: 3 s

N032 · Five hundred crore net worth or one thousand crore turnover. Now, back to Farhan and Meera.
> 1 N: "₹500 cr net worth OR ₹1,000 cr turnover ✓ [F8]"

N033 · Every derivative trades in one of two places: over the counter, O-T-C, or on an exchange.
> 1 M: Derivatives → OTC vs exchange [F10, F11]

N034 · Careful: a deal on an electronic trading platform is still O-T-C. Only exchange trades aren't.
> 1 C: card "OTC = everything off-exchange, INCLUDING ETPs (FX MD 1(i)(32)) [F10]"

N035 · On the O-T-C side, two parties deal face to face: any amount, any date, and the bank's price includes its margin.
> 1 S: highlight left side of see-saw (OTC: bespoke, bilateral counterparty risk) [F11]

N036 · Each side carries the other's default risk, prices are less visible, and most deals end in delivery, usually to hedge a real exposure.
> 1 C: card "OTC: customised · bank quote + margin · counterparty risk present · security at the bank's discretion · mostly delivery · mostly hedging [F11]"

N037 · On the exchange side, a clearing corporation stands in the middle as central counterparty, so counterparty risk for you disappears.
> 1 S: highlight right side of see-saw (Exchange: CCP in middle, standardised) [F11]

N038 · Lots, ticks and expiries are standard, prices are on screen, most deals settle in cash, and most players use them for trading.
> 1 C: card "Exchange: standard lot / tick / expiry · screen price · CCP guarantee · mostly cash-settled · mostly trading · exit by an opposite trade · big market-maker banks lay off residual positions here [F11]"

N039 · How does the clearing house stay safe? Margin upfront, and every day's gain or loss paid in cash the next day.
> 1 N: "Exchange safety: Initial Margin + ELM + Daily M2M in cash (T+1) [F12]" · B: underline "Daily M2M"

N041 · Back to our exporter. She sells fifty lots of dollar-rupee futures at eighty-four fifty. One lot is one thousand dollars.
> 1 N: "Short 50 lots x USD 1,000 = USD 50,000 @ ₹84.5000 [F22]" · S: "Sum 1 (worked): exporter daily M2M (illustrative)" [F12, F22, F23]

N042 · Day one settles at eighty-four twenty. Eighty-four point five minus eighty-four point two: zero point three.
> 1 N: "Day 1 DSP = ₹84.2000 · Seller gain/USD: 84.5000 − 84.2000 = +0.3000"

N043 · Times fifty thousand: fifteen thousand rupees, credited in cash the next day.
> 1 N: "0.3000 x 50,000 = +₹15,000.00 (credited T+1) [F12, F23]"

N044 · Day two settles at eighty-four sixty-five. Start from day one's eighty-four twenty, not her entry: minus zero point four five.
> 1 N: "Day 2 DSP = ₹84.6500 · Move: 84.2000 − 84.6500 = −0.4500"

N045 · Times fifty thousand: twenty-two thousand five hundred debited. Net over two days: minus seven thousand five hundred.
> 1 N: "−0.4500 x 50,000 = −₹22,500.00 · Net: −₹7,500.00" · C: Error check "Common mistake: resetting from Day 0 instead of Day 1 DSP"

N045a · Is she worse off? No. The rupee weakened, so her real dollars now fetch more. Futures plus receivable still lock about eighty-four fifty.
> 1 C: card "Futures −₹7,500 · receivable +0.15 × 50,000 = +₹7,500 · locked ≈ ₹84.50 (illustrative)"

N046 · So Meera was right: the hedge works like a forward, but the daily cash swings are real, and you must fund them.
> 1 G: "Meera was right" · N: "Futures hedge like a forward · daily cash swings must be funded [F12, F13]"

N047 · Can any bank become a trading and clearing member on a currency-futures exchange? Four tests.
> 1 S: eligibility checklist card "AD Cat-I bank: currency-derivatives membership (CB – Undertaking of Financial Services Directions 2025, para 64) [F14]"

N048 · Five hundred crore net worth, minimum capital with the conservation buffer, net N-P-A within three per cent, and three years of profit.
> 1 N: "4 Norms: Net worth >= ₹500 cr · Min capital + CCB · Net NPA <= 3% · 3-yr net profit [F14]"

N049 · Old notes say ten per cent C-R-A-R; that wording is gone. Fail any test, and the bank joins only as a client.
> 1 C: trap card "Old: CRAR ≥ 10 % ✗ (2016 MD fn 16) · now: minimum prescribed capital incl. CCB ✓ · fail any test → client only [F14]"

N050 · Now the biggest twenty twenty-six change. How much can a user hedge, in rupee currency derivatives, without proving the underlying?
> 1 S: alert card "10 Oct 2026 Rule Change (Circular No. 25)" · H: 3 s

N051 · Since ten October twenty twenty-six, five million dollars, down from one hundred million: one limit across all exchanges, and a separate one across all banks.
> 1 C: card "No-proof limit: USD 100 m → USD 5 m (10 Oct 2026, A.P. (DIR) 25 para 2(c)) · each facility separately: OTC across all ADs · ETCD across all exchanges · outstanding notional [F15]" · B: box "USD 5 million"

N052 · It's the same five million you met for bank forwards. And the user must still have a real exposure behind it.
> 1 C: card "Valid underlying exposure must exist (FX MD Part A §I 3.4(i)(a)) · above USD 5 m: designated AD monitors, fully backed · 'USD 100 m' ✗ old (some study material still prints it) · cancelled INR hedge: no rebooking · rollover on maturity ✓ [F15, F16]"

N053 · Exchanges, tested. One: does that five-million limit apply only on exchanges?
> 1 C: Pause Check 2 (Q1) · H: 3 s

N054 · Two, a loss year: a bank passes three tests but made a loss last year. Can it trade currency futures at all?
> 1 C: Pause Check 2 (Q2 twist) · H: 4 s

N055 · No: it applies on exchanges and, separately, with banks. And yes, the bank can trade, but only as a client.
> 1 C: card "Answers: USD 5 m on exchanges + a separate USD 5 m with banks ✓ · client only (fails 3-year profit) ✓ [F14, F15]"

N056 · The exchange gives you a clearing house and daily cash settlement; the five-million limit applies on each side separately.
> 1 B: box "CCP + daily M2M · USD 5 m each: OTC (all ADs) · ETCD (all exchanges)"

## Chapter 3 · Forwards, futures, currency futures, and OTC G-Sec bond forwards

N057 · Before futures: if a user cancels a rupee forward after ten October, can the bank rebook it?
> 1 S: recall card "Ch 2 recall: Rebooking cancelled INR forwards?" · H: 3 s

N058 · No rebooking is permitted, though rollover on maturity is still allowed. Now let us compare forwards and futures closely.
> 1 N: "No rebooking · Rollover on maturity allowed ✓ [F16]"

N059 · From the forex module: a forward is an O-T-C deal, binding on both sides, settling beyond spot at a rate fixed today.
> 1 M: Derivatives → Forwards [F17] · N: "FX Forward: OTC, > 2 business days, binding on both sides [F17]" · N: "FX swap = near leg + reverse far leg (spot + forward) [F18]"

N059a · So, our opening pair: one forward between them locks both, from opposite sides. Or each trades futures, facing the clearing house.
> 1 C: card "Lock today's rate: OTC forward (exporter ↔ bank) · or futures (each faces the CCP)"

N061 · A future is a standardised exchange forward. Both buyer and seller carry a binding linear obligation with unlimited gain or loss.
> 1 M: Derivatives → Futures [F19] · N: "Futures: binding obligation, linear symmetric payoff [F19]"

N063 · Exchange currency futures began on N-S-E on twenty-nine August two thousand eight. Today, seven currency pairs, up to twelve months.
> 1 C: card "NSE 29 Aug 2008 · BSE 1 Oct 2008 · MCX-SX (now MSE) 7 Oct 2008 · 7 pairs (4 INR + 3 cross) · ≤ 12 months [F20, F21]"

N064 · A dollar-rupee lot is one thousand dollars, the tick is a quarter of a paisa, and everything settles in rupees.
> 1 N: "USD/INR: 1 lot = USD 1,000 · Tick = ₹0.0025 · Cash-settled in INR at FBIL Reference Rate [F22]"

N065 · Final settlement uses the F-B-I-L Reference Rate. Basis, spot minus futures, shrinks to zero at expiry.
> 1 C: card "Basis = spot − futures → 0 at expiry · last trading day: 2 working days before the month's last business day · 'last Wednesday' ✗ old [F22, F23]"

N066 · Faded sum. An importer buys twenty lots of dollar-rupee futures at eighty-four forty.
> 1 S: calculation board "Sum 2 (Faded): Importer Final Settlement (illustrative)" [F22, F23]

N067 · At expiry the reference rate is eighty-five fifteen. Eighty-five point one five minus eighty-four point four: zero point seven five.
> 1 N: "Long 20 lots @ ₹84.4000 · FBIL = ₹85.1500 · Gain/USD = +₹0.7500" · H: 8 s

N068 · Times twenty thousand dollars, not twenty: the importer receives fifteen thousand rupees in cash.
> 1 N: "0.7500 x 20,000 = +₹15,000.00 received · Trap: forgetting x 1,000 lot size [F22, F23]"

N068a · Lots come in thousands, so an odd amount can't be matched exactly. That leftover, plus basis, means a futures hedge is never perfect.
> 1 C: card "USD 560,700 → 561 lots (USD 561,000) · lot rounding + basis = futures hedge never exact"

N069 · A twenty twenty-five addition: since the second of May, O-T-C bond forwards on dated G-secs, for non-retail users only. No Treasury Bills.
> 1 N: "OTC G-Sec Bond Forwards: eff. 2 May 2025 · Dated G-Secs ONLY (no T-Bills) [F24]"

N070 · They settle through C-C-I-L or another approved agency, or in cash; G-secs held as cover still count for S-L-R.
> 1 N: "Physical: CCIL or other RBI-approved clearing · cash: bilateral or approved arrangement · short: covered, hedging only · cover G-secs SLR-eligible [F25]"

N071 · Forwards and futures, tested. One: can you sign a bond forward on a ninety-one-day Treasury Bill?
> 1 C: Pause Check 3 (Q1) · H: 3 s

N072 · Two, a settlement: you buy dollar-rupee futures at eighty-four; the reference rate settles at eighty-three fifty. Do you receive or pay?
> 1 C: Pause Check 3 (Q2 twist) · H: 4 s

N073 · No, Treasury Bills are excluded. And you pay: the rate fell below your buying price.
> 1 N: "Answers: T-Bills excluded ✓ · Buyer pays (S < F) ✓ [F22, F23, F24]"

N074 · Forwards and futures both bind both sides, and rupee currency futures settle in cash at the F-B-I-L rate.
> 1 B: box "Both bind · Cash-settled at FBIL"

## Chapter 4 · Interest Rate Futures and hedging a bond book

N075 · Last chapter. Recall: on which date did currency futures start on N-S-E?
> 1 S: recall card "Ch 3 recall: Currency futures NSE launch date?" · H: 3 s

N076 · Twenty-nine August two thousand eight. Now from currencies to interest rates: Interest Rate Futures, or I-R-Fs.
> 1 M: Derivatives → IRF [F26] · N: "29 Aug 2008 ✓"

N077 · An I-R-F is an exchange-traded contract on a notional government bond, a Treasury Bill, or an overnight rate.
> 1 N: "IRF = exchange-traded IRD on G-Sec, T-Bill, or MIBOR (incl. Money Market Futures) [F26]"

N078 · N-S-E first tried them in two thousand three, relaunched them in two thousand nine, and cash-settled ten-year futures arrived in two thousand fourteen.
> 1 C: card "Jun 2003 (first) · Aug 2009 (relaunch) · Jan 2014 (cash-settled 10-yr) · Jun 2015 (6-yr & 13-yr) [F27]"

N079 · Each I-R-F lot is two lakh rupees of face value: two thousand bonds of one hundred rupees.
> 1 C: card "1 IRF lot = ₹2,00,000 face (2,000 × ₹100) · FPIs: aggregate net long ≤ ₹5,000 cr [F28, F29]"

N081 · Now Meera's turn. She holds ten crore of ten-year G-secs and fears yields will rise again.
> 1 C: card "Meera · South Bank G-sec book ₹10 cr face (illustrative)" [F30]

N082 · Many of you want to buy I-R-F because you expect rates to go up. Stop and check the see-saw.
> 1 C: Misconception check "Rates ↑ → Buy IRF or Sell IRF?" · H: 3 s

N083 · When yields rise, bond prices fall. Buy I-R-F, and you lose twice.
> 1 C: card "Yields ↑ → bond price ↓ · long IRF falls too = loss twice"

N083a · So you sell, or short, I-R-F: when prices drop, the short futures gain.
> 1 C: Trap card "Wrong: Buy IRF (doubles loss) | Right: Short IRF (gains when bond price falls) [F30]"

N084 · Your turn. Her bonds are at one hundred one fifty, and she shorts five hundred I-R-F lots at the same price.
> 1 S: calculation board "Sum 3 (Your Turn): ₹10 cr G-Sec + Short 500 IRF lots @ ₹101.50 (illustrative)" [F28, F30]

N085 · Yields jump; both prices fall to one hundred point two five. Find the bond loss, the futures gain, and the net.
> 1 N: "New price = ₹100.25 · Drop = ₹1.25 per ₹100 · Pause and solve" · H: 15 s

N086 · Bond loss: ten crore times one point two five per cent, twelve lakh fifty thousand rupees.
> 1 C: card "100000000 × 1.25 % = 1250000 (loss)"

N086a · Futures gain: one point two five, times two thousand, times five hundred. The same twelve lakh fifty thousand. Net, zero.
> 1 C: card "1.25 × 2000 × 500 = 1250000 · net ₹0.00 [F28, F30]"

N088 · Interest rate futures, tested. First: what is one I-R-F lot's face value? Second: to hedge bonds against rising rates, buy or short?
> 1 C: Pause Check 4 (Q1–Q2) · H: 5 s

N089 · Answers: two lakh rupees per lot, and you short I-R-F so falling bond prices generate an offsetting futures gain.
> 1 N: "Answers: ₹2,00,000 ✓ · Short IRF ✓ [F28, F30]"

N090 · Rates up means bond prices down, so short I-R-F to protect a bond portfolio.
> 1 B: box "Rates ↑ → Price ↓ → Short IRF"

## Close

N091 · Final mixed check. One: can a retail company sign an O-T-C bond forward?
> 1 C: Mixed Check (Q1) · H: 3 s

N092 · Two: a deal done on an electronic trading platform. O-T-C or exchange?
> 1 C: Mixed Check (Q2) · H: 3 s

N093 · No: bond forwards are for non-retail users only. And a platform deal is still O-T-C.
> 1 C: card "Mixed answers: non-retail only ✓ · ETP = OTC ✓ [F10, F24]"

N094 · Now the derivatives branch of our trading-desk map is blank. Fill its five nodes yourself before I show them.
> 1 M: blank Derivatives branch (5 empty boxes) · H: 5 s

N095 · Check your five nodes: Purposes, O-T-C versus Exchange, Forwards, Futures, and Interest Rate Futures.
> 1 M: full Derivatives branch revealed (Purposes · OTC vs exchange · Forwards · Futures · IRF)

N096 · You can now sort makers from users, tell O-T-C from exchange, settle a future, and hedge a bond book.
> 1 C: card "You can now (C6.1 · C6.2 · C6.3 · C5.4 · C2.1) · next: FRAs & swaps · later: options, the derivative rulebook"

N098 · Homework: an exporter sells twenty dollar-rupee futures lots at eighty-four eighty; next day's settlement is eighty-four ninety-five. Credit or debit, and how much?
> 1 C: card "Homework: short 20 lots @ ₹84.8000 → DSP ₹84.9500 → M2M?"

N099 · Next class, a bank holds fixed home loans and floating deposits as rates rise: should it pay fixed or receive fixed?
> 1 C: Preview card "Next class: FRAs & Swaps — Pay fixed or receive fixed?"

N100 · [warmly] Both sides of the see-saw now sit on your map. Well done for staying the course; next, we swap the risk.
> 1 S: closing card · fade out
