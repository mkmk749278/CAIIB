# B09 · "Who watches the dealers: market risk organised and controlled" · CLASS EDITION (script c1, with cue sheet)

- **c1.1 (2026-12-15)**: re-based on RBI's Guidance Note of 28 Nov 2025 (the 2002 note is repealed): four tiers with the
  market risk group, RMC approves limits, mandatory leave (14 days = old), five report qualities unranked; round Q4, Q5, Q8 replaced.
- **c1 (2026-12-15)**: first full script, written by Claude from the fact sheet, with the past-question pass built in
  (four past-exam mentions, a risk-report case just before the round, a past-exam round of eight). Module B batch 7.

- **Syllabus**: B4.1, B4.2, B4.3 (monitoring, control, reporting; measurement is B09b with B03), B4.4, B4.5. **Facts**:
  `research/bfm/facts/B4.1-B4.5_B09.md`; rows cited as [F12].
- **Rule version (opening card)**: "RBI Guidance Note on Market Risk Management (28 Nov 2025) · RBI
  (Commercial Banks – Asset Liability Management) Directions, 2025 · Capital Adequacy Directions, 2025 (as updated 7 Oct
  2026) · as at 31 December 2026".
- **Method**: `research/pedagogy/teaching_method.md`: one picture (Godavari Bank's treasury floor, figures
  illustrative: the dealing room behind glass, a middle-office desk, a back-office room with a locked door, and above
  them a staircase of Board, Risk Management Committee and ALCO); answer before and after every idea; four chapters
  with a recall opener and a check; a risk-report case just before the round; past-exam round; map from memory;
  "you can now".
- **People**: Kiran, a bond dealer at Godavari Bank; Lata, in its middle office. Illustrative.
- **Money**: rupees in crore, illustrative and labelled so.
- **Holds**: as "H: n s". Pause questions at least 3 s; chapter ends 1 s.
- **Say it right**: numbers in words; acronyms hyphenated here (say_it_right writes them plain).
- **Greeting and goodbye** (checked against `course/bfm/greetings.md`): "Good to see you all. Last class Godavari Bank sat an
  exam; tonight we walk onto its trading floor, where the risk moves every minute." / "So the dealers trade, the
  middle office watches, the back office checks, and the Board draws the lines. Switch off for a while; next class we put a
  number on a bad day, three different ways."
- **Picture**: the floor plan above; four arrows into a bond price "rates · currencies · shares · commodities"; a
  limits board beside Kiran's screen with a red stop-loss line; a report card with five ticks; a market shown as a
  crowded hall, then an empty one. The Module B map's branch 5 "Market risk" opens with "factors · who does what ·
  limits · trading liquidity · mitigation".
- **Music bed**: low under the warm-up; out for the case and the round.
- **Past-exam mentions (4)**: market risk's other name, price risk (Jun 2023, Dec 2024, N010); middle-office
  functions (Dec 2026, N039); a risk report where treasury losses come from security prices (Jun 2026, N064); an oil
  price surge and how treasury responds (Jun 2023, N080).

---

## Warm-up

N001 · Good to see you all. Last class Godavari Bank sat an exam; tonight we walk onto its trading floor, where the risk moves every minute.
> 1 S: notebook page opens; the rule-version card · 2 S: Godavari Bank's treasury floor plan, lights coming on · 3 N: "Module B · class 11"

N002 · Your homework first. Bonds worth five hundred crore, a daily volatility of one percent, and a bad day two point three three standard deviations out. The loss on such a day?
> 1 S: homework card "₹500 cr · σ 1 % a day · 2.33 σ" · H: 5 s

N003 · One percent of five hundred is five crore: that's one standard deviation in rupees. Times two point three three: eleven point six five crore.
> 1 S: the calculator "500 × 1 % = 5 · 5 × 2.33 = 11.65" · 2 S: answer box "≈ ₹11.65 cr"

N004 · From the statistics class, two point three three cuts off the worst one percent of days. So on about one trading day in a hundred, this book can lose more than eleven point six five crore. That number has a name, value at risk, VaR, and next class builds it properly, three ways.
> 1 S: a bell curve, the left one percent shaded · 2 C: card "₹11.65 cr = 1-day VaR at 99 % (B09b: the full method)" [F19]

N005 · Tonight's question is a different one. Somebody at Godavari is holding those bonds right now. Who decides how much he may hold, who watches him, and who stops him?
> 1 S: Kiran at his screen; three question marks above him · 2 C: goal card "what market risk is · who does what · limits · trading liquidity · cutting the risk"

## Chapter 1 · What moves the price

N006 · First, what is market risk? Before I say it, what could make Kiran's bonds lose value by this afternoon?
> 1 S: Kiran's screen, a bond price ticking · H: 5 s

N007 · Interest rates, mostly. R-B-I's words: market risk is the risk of losses arising from movements in market prices: interest rates, securities, exchange rates, share prices. The Basel definition names four factors: interest rates, exchange rates, share prices and commodity prices.
> 1 C: definition card "market risk = losses from movements in market prices" [F2] · 2 S: four arrows into a price "interest rates · exchange rates · shares · commodities" · 3 B: circle "four"

N007a · And Basel counts positions both on and off the balance sheet, so a forward or a swap on the desk carries market risk just like a bond.
> 1 N: "on- and off-balance-sheet positions" [F2]

N008 · Not just the level, the swings too. R-B-I's text includes the volatility of those prices. A calm market and a jumpy one at the same rate carry different risk.
> 1 S: two price lines, one calm, one jagged, ending at the same level [F2]

N009 · Since every one of those four reaches the bank through a price, market risk has another name. What would you call it?
> 1 S: the word "price" glowing on the screen · H: 4 s

N010 · Price risk. R-B-I's note itself speaks of price risk when it measures this. The paper asked for this other name in June twenty twenty-three, and again in December twenty twenty-four.
> 1 C: card "market risk = price risk" [F2] · 2 C: past-exam tag "Jun 2023 · Dec 2024 · market risk's other name: price risk"

N010a · It has come without options too, so keep the two words ready: price risk. Not basis risk, not credit risk.
> 1 C: typed-answer card "other name for market risk: _____ → price risk"

N011 · Where does it live? Recall B-zero-seven: the trading book, bonds held for trading. They're bought to profit from short price moves, so price risk is the first worry there. The banking book is held for income and relationships, and there the worry is earnings and economic value.
> 1 S: two shelves "trading book: price risk" · "banking book: earnings and economic value" [F3] · 2 N: "trading book for capital = H-F-T only (B07)"

N012 · Now a twist. Kiran holds a company's bond, and the rating agency cuts the company from double-A to single-A. Rates haven't moved. Does Kiran lose?
> 1 S: a rating tag dropping "AA → A" · H: 5 s

N013 · Yes. A lower rating means investors want a higher yield, and a higher yield means a lower price. That's credit risk showing up inside the trading book, through a downgrade or, worse, a default. B-zero-seven charged capital for it as specific risk.
> 1 S: yield arrow up, price arrow down [F4] · 2 C: card "credit risk inside the trading book: downgrade · default (= specific risk, B07)"

N014 · One more kind. Kiran has done an interest rate swap with another bank. Today the swap is worth two crore to Godavari. Who carries the credit risk now: Godavari, or the other bank?
> 1 S: a swap arrow between two banks, a tag "+₹2 cr to Godavari" · H: 5 s

N015 · Godavari. If the other bank fails, Godavari loses the two crore it's owed. R-B-I's capital text counts exactly this: the positive mark-to-market values. If the swap were worth minus two crore to Godavari, the other bank would be the one at risk.
> 1 C: rule card "counterparty credit risk = positive mark-to-market to the bank" [F5] · 2 S: the tag flips to "−₹2 cr", the risk arrow flips side

N016 · Some books say it the other way round, credit risk when the value is negative. That's a slip; positive to you means they owe you.
> 1 C: trap card "credit risk on negative M-T-M ✗ · on positive M-T-M ✓" [F5]

N016a · So when a sum lists swaps with plus and minus values, add only the plus ones. Those are what the counterparties owe the bank.
> 1 N: "credit exposure = sum of positive MTM only" [F5]

N017 · Check yourself. The four market factors in the Basel definition?
> 1 S: four empty arrows · H: 5 s

N018 · Interest rates, exchange rates, share prices, commodity prices. And inside the trading book, credit risk too, by downgrade or default.
> 1 S: the arrows fill · 2 M: lesson-map node 1 "four factors · price risk · downgrade and default · positive M-T-M" · H: 1 s

## Chapter 2 · Who does what

N019 · From memory: on a swap, which side carries the credit risk?
> 1 S: the swap picture, tags blank · H: 4 s

N020 · The side the swap is worth money to. Now the people. R-B-I's Guidance Note on Market Risk Management, issued in November twenty twenty-five, lays out the set-up. It replaced the old note of two thousand two, and some of the old note's figures still float around in practice books; I'll flag them.
> 1 C: card "Guidance Note on Market Risk Management, 28 Nov 2025 · the 2002 note repealed" [F1] · 2 S: the staircase appears, steps blank

N021 · Four steps, top down. The Board. The Risk Management Committee. The Asset Liability Management Committee, ALCO. And the market risk group, or middle office. Which step do you think sets the limits?
> 1 S: the four steps fill "Board · R-M-C · ALCO · market risk group / middle office" [F6] · H: 4 s

N022 · The Board, at the very top. It owns the risk policy and sets the limits for liquidity, interest rate, foreign exchange and equity price risk.
> 1 C: rule card "Board: overall responsibility · risk policy · limits for liquidity, rates, FX, equity" [F7]

N023 · Just below, the Risk Management Committee: a committee of the Board, with members such as the C-E-O, the chief risk officer, and the heads of credit, market and operational risk. It writes the market-risk rules, and it reviews and approves the limits, stop-losses included.
> 1 C: rule card "R-M-C: Board sub-committee (C-E-O, C-R-O, risk heads) · approves limits and stop-losses · robust models · independent risk managers" [F8]

N024 · Then ALCO, the top working committee for the balance sheet. It keeps the bank inside the Board's limits and sets the business strategy to match the bank's appetite for risk. Its usual agenda you'll meet in Module D: pricing deposits and loans, the maturity mix, the view on rates, funding, transfer pricing.
> 1 C: rule card "ALCO: top operational unit · keeps to the Board's limits · strategy within risk appetite" [F9] · 2 N: "its agenda in detail: D01b"

N025 · And the fourth step, the market risk group or middle office, we'll meet on the floor in a minute. One small trap: the liquidity rules put an A-L-M support group, an asset liability management support group, in that fourth place instead.
> 1 C: card "market risk: 4th step = market risk group / middle office · liquidity rules: A-L-M support group" [F6, F10]

N026 · Now the floor itself, three rooms. The front office is the dealing room, where Kiran trades. Here's a scene. Kiran agrees a big bond deal on the phone at four in the afternoon. Who should send the written confirmation to the other bank?
> 1 S: the three rooms light up "front · middle · back" · 2 S: Kiran on the phone, a clock at 4 PM · H: 5 s

N027 · Not Kiran. The back office issues and receives every confirmation. If a dealer could confirm his own deals, he could hide one. That's why the back office sits behind a locked door: separate reporting lines, separate rooms, separate system access.
> 1 C: rule card "back office: all confirmations in and out" [F13] · 2 S: the locked door between front and back

N028 · What else does the back office own? Reconciling the bank's nostro and vostro accounts promptly; taking market rates from sources outside the dealing room, so dealers don't value their own positions; reporting limit usage; and making payments under at least two people's control.
> 1 C: list card "back office: confirmations · nostro and vostro reconciliation · independent rates · limit reports · payments under dual control" [F13]

N029 · And the dealers sign up to rules too. A written undertaking to the dealing-room manual: the codes of conduct of FEDAI and FIMMDA, the bank's limits and R-B-I's, brokers only from the approved panel, no gifts from brokers, the dealing hours and the overnight cut-off.
> 1 C: card "dealer's undertaking: FEDAI and FIMMDA codes · limits · approved brokers · no gifts · hours" [F12]

N029a · Two broker rules the statements like to bend: a broker only brings the two sides together and never deals as a principal, and the broker's notes reach the back office before close of business that day, or, exceptionally, first thing the next.
> 1 C: card "broker = intermediary, never principal · notes to back office by close of business" [F12]

N029b · And if the desk takes positions of its own, it does so only inside a discretionary limit that the Risk Management Committee gives it.
> 1 N: "proprietary positions → only within RMC's discretionary limit" [F12]

N030 · One rule surprises people. Dealers must take a mandatory leave, and banks rotate their staff. Why would a bank insist on that?
> 1 S: a calendar with a block of days ringed · H: 5 s

N031 · Because a hidden deal needs someone to keep hiding it. With the dealer away, someone else runs the book, and anything hidden tends to surface. The old note of two thousand two put a figure on it, fourteen days in a row; today's note simply says the mandatory leave rule and the bank's rotation policy.
> 1 C: rule card "mandatory leave + staff rotation" [F12] · 2 C: trap card "'at least 14 days' = the repealed 2002 note" [F1]

N032 · The middle room is the middle office, Lata's desk. Its job: watch, measure, analyse and report market risk, independently. To whom does Lata report: the head of treasury, or ALCO?
> 1 S: Lata's desk between the two rooms · H: 5 s

N033 · To ALCO, and independently of the treasury. If she reported to the treasury head, she'd be judging her own boss's desk. Every day she also checks how much the book would lose for a tiny rate move against its limit.
> 1 C: rule card "middle office → ALCO, independent of treasury · daily sensitivity check against limits" [F11] · 2 C: trap card "middle office reports to the head of treasury ✗"

N034 · Where do new products come in? Every desk works inside an approved Market Risk Product Programme: the procedures, limits and controls for each product.
> 1 C: card "Market Risk Product Programme: procedures · limits · controls, product by product" [F14]

N035 · And if Kiran wants to trade something brand new, with no programme yet?
> 1 S: a new product box with no label · H: 4 s

N036 · It may run for a while on a Product Transaction Memorandum, a P-T-M, a temporary paper with the minimum procedures, limits and controls, until the full programme is ready.
> 1 C: rule card "new product → P-T-M (temporary) → full programme" [F14] · 2 C: trap card "P-T-M = permanent ✗"

N036a · The middle office's duties came up in December twenty twenty-six: independent monitoring and measurement, checking the use of every limit, the what-if simulations, and reporting to ALCO. An option that has it reporting to the treasury head, or confirming deals, is the planted wrong one.
> 1 C: past-exam tag "Dec 2026 · middle-office functions" · 2 C: trap card "middle office → treasury head ✗ · confirms deals ✗"

N037 · A quick check. Why must the back office, and not the dealer, send the confirmations?
> 1 S: a confirmation slip hovering between two rooms · H: 4 s

N038 · So that no deal can stay unrecorded or hidden; the person who traded never checks his own trade.
> 1 S: the slip drops into the back office · 2 M: node 2 "Board · R-M-C · ALCO · market risk group · front / middle / back · P-T-M" · H: 1 s


## Chapter 3 · Limits, triggers and reports

N040 · From memory: who approves the limits and stop-losses, and who reports their use to ALCO?
> 1 S: the staircase and the three rooms, labels hidden · H: 5 s

N041 · The Risk Management Committee approves; the middle office watches and reports. Now the limits themselves. What sort of limit would you put on Kiran?
> 1 S: the limits board beside Kiran's screen, empty · H: 5 s

N042 · Three kinds. A limit on sensitivity: how much the book loses for a tiny move in rates, one-hundredth of a percent, called the basis point value. A VaR limit: how big a bad day may be. And a stop-loss: once losses reach a set amount, the position is cut.
> 1 C: limits board fills "sensitivity (B-P-V) · VaR · stop-loss" [F15] · 2 N: "B-P-V: Module C later; VaR: next class"

N043 · R-B-I's note makes the first two compulsory for every marked-to-market trading activity, measured daily, and wants a stop-loss or an action trigger, approved by top management, on each of them too.
> 1 C: rule card "compulsory: sensitivity + VaR limits · measured daily · stop-loss on every M-T-M activity, approved by top management" [F15]

N044 · How often are the limits themselves set? Once a year, the requests go to the Risk Management Committee, which weighs the dealers' capacity, the controls, the audit ratings and the earnings.
> 1 C: card "limits renewed annually by the R-M-C · capacity, controls, audit, revenue" [F15]

N045 · And the VaR limit is set top down by top management: one figure for the whole trading portfolio, forex, gold and derivatives included, then split desk by desk.
> 1 S: one big VaR number splitting into desk boxes "bonds · forex · derivatives" [F19]

N046 · Now a bad afternoon. Kiran's book is down ninety lakh rupees, and his stop-loss is one crore. Rates keep rising. By four o'clock the loss is one crore and ten lakh. What happens?
> 1 S: the loss meter climbing past the red line "stop-loss ₹1 cr" · H: 6 s

N047 · Lata's screen flags it, and she reports it upward, not to Kiran's own desk alone. Usually the position is cut, or someone above the desk decides on it. What never happens is Kiran quietly waiting for the market to come back.
> 1 S: Lata's flag goes up the staircase · 2 C: card "breach → reported by the independent office → cut, or decided higher up" [F11, F13, F15] · 3 C: trap card "the desk checks its own limits ✗ · middle office watches stop-losses ✓, sets them ✗ (R-M-C / top management)"

N048 · Who checks the computer models that price Kiran's bonds and measure his risk?
> 1 S: a model box with gears · H: 4 s

N049 · Not the people who built them. The Risk Management Committee runs the model control policy; every model is fully documented, validated independently, and its assumptions are reviewed every year.
> 1 C: rule card "models: R-M-C's control policy · documented · independent validation · assumptions reviewed yearly" [F17]

N050 · Prices are checked too: every deal must be done and revalued at the market rate, and the rates are verified independently. And stress tests run preferably every quarter, for the trading book and the banking book alike.
> 1 C: card "rate reasonability: market rates, verified independently · stress tests preferably quarterly, trading and banking books" [F16]

N050a · R-B-I calls that price check the rate reasonability process: no dealer can book an off-market deal and hide a loss in it.
> 1 N: "rate reasonability process" [F16]

N051 · Why stress tests at all, if there's a VaR? VaR needs long history and can fail in extreme markets. A stress test asks what a big shock would do, so it complements VaR, never replaces it.
> 1 C: card "VaR: normal markets · stress test: the shock · complements, not a substitute" [F19]

N052 · Then the reports, from Kiran's desk up to the C-E-O. R-B-I names five qualities a good risk report should have. How many can you name?
> 1 S: a blank report card with five lines · H: 6 s

N053 · Timely; reasonably accurate; it highlights where the risk is concentrated; it carries written commentary; and it's concise. A perfect report that arrives too late is useless. Older books rank these in order of importance; today's note just lists them.
> 1 C: report card "timely · reasonably accurate · concentrations · commentary · concise" [F18] · 2 C: trap card "'in order of importance' = the 2002 note" [F1]

N054 · A check. Kiran's team wrote a new pricing model. Kiran says his colleague, who wrote the code, has already tested it. Enough?
> 1 S: a model box with a tick from "the coder" · H: 4 s

N055 · No. Validation has to be independent of the people who built the model.
> 1 S: the tick is struck out · 2 M: node 3 "limits: sensitivity · VaR · stop-loss · daily · breach reported independently · model checks · five report qualities" · H: 1 s

## Chapter 4 · When nobody wants to buy, and cutting the risk

N056 · From memory: one quality a good risk report must have?
> 1 S: the report card, blank · H: 3 s

N057 · Timely, for one. Now, imagine Kiran must sell a bond in a hurry, and nobody is bidding. The price on his screen says one thing; the deal he can actually do is far worse. What's that risk called?
> 1 S: the crowded market hall empties · H: 5 s

N058 · Market liquidity risk. R-B-I's definition: the risk that a bank can't easily offset or eliminate a position at the prevailing market price, because the market lacks depth or is disrupted.
> 1 C: definition card "market liquidity risk: can't offset or eliminate a position at the market price · thin market or disruption" [F20]

N059 · Don't mix it with funding liquidity risk: not having the cash to meet payments as they fall due. That one belongs to the liquidity lessons later in this module. Tonight's one is about selling a position.
> 1 S: two doors "market liquidity: selling the position" · "funding liquidity: paying the bills (B13)" [F20]

N060 · Two shapes of it. Sometimes only one bond is stuck, an odd old issue nobody trades, while everything else trades freely. Sometimes the whole market dries up, as in a crisis. Asset-specific, and market-wide.
> 1 S: one locked box in a busy hall · then an empty hall [F22] · 2 C: card "asset-specific · market-wide"

N061 · And why does it matter for the risk numbers? The longer a position takes to sell, the longer it sits exposed to price moves. R-B-I's note lets a bank adjust its VaR for the liquidity of each kind of asset.
> 1 C: card "less liquid → longer to exit → bigger risk · VaR adjusted for liquidity" [F21]

N062 · So a careful desk avoids owning a big share of any one issue, thinly traded papers, odd maturities, and markets where everyone sits on the same side.
> 1 C: list card "avoid: a large share of one issue · thinly traded papers · odd tenors · one-way markets" [F22]

N063 · Now a monthly report reaches ALCO. It shows a fall in the value of the bank's securities because their market prices fell. Which risk is that?
> 1 S: a report line "treasury loss: securities prices fell" · H: 4 s

N064 · Market risk, plainly. June twenty twenty-six asked exactly this inside a risk-report case.
> 1 C: past-exam tag "Jun 2026 · treasury loss from security prices → market risk"

N064a · In a risk-report case, sort by cause. Security prices fall: market risk. A borrower fails to pay: credit risk. Cash can't be raised for outflows: funding liquidity risk.
> 1 C: three-row card "prices fall → market · borrower defaults → credit · can't fund outflows → funding liquidity"

N065 · Last piece: cutting the risk. Each factor has its own tool. Rates rising against Kiran's bonds? He can sell, shorten the duration, or use a rate swap or a bond future. A currency exposure? A forward or an option. Module C shows each instrument; here, just the match.
> 1 C: table card "rates → sell · shorten duration · swap · bond future | currency → forward · option | any → offsetting or negatively correlated positions" [F23]

N065a · Across all of them, one broad defence: diversify. Hold positions that don't move together, so a gain in one cushions a loss in another.
> 1 N: "diversification: positions that don't move together"

N066 · Every hedge has a price. It cuts the upside along with the downside. An option costs a premium. And a hedge done privately with another bank brings counterparty risk; through a central counterparty, much less.
> 1 C: card "hedge: less downside, less upside · option premium · counterparty risk (lower via a central counterparty)" [F5, F23]

N067 · A check. One G-sec trades all day; an old state-loan paper hasn't traded for a month. If the whole bond market froze in a crisis, which kind of liquidity risk would that be?
> 1 S: one busy paper, one dusty paper, then the whole hall frozen · H: 5 s

N068 · Market-wide. The dusty paper alone is asset-specific.
> 1 S: answer box "frozen market → market-wide · one stuck paper → asset-specific" · 2 M: node 4 "market vs funding liquidity · asset-specific vs market-wide · hedge by factor" · H: 1 s

## A case from the risk report

N069 · Here's Godavari's month-end risk report, figures illustrative, and four lines from it. Say who should act, or what it means, before I do.
> 1 S: a report page "Godavari Bank · month-end risk report" with four lines

N070 · Line one: the forex desk's VaR limit was crossed on three days, and the head of forex reports it himself in his own note. What's wrong?
> 1 S: line 1 highlighted · H: 6 s

N071 · The report should come from the middle office, independently, not from the desk that crossed the limit.
> 1 S: answer box "independent report needed" [F11]

N072 · Line two: Brent crude jumped twenty percent this month. The bond book lost value as yields rose, and the rupee weakened. Which risks moved?
> 1 S: line 2 highlighted, an oil barrel with an up arrow · H: 6 s

N073 · Market risk on two factors at once: interest rates and the exchange rate. Dearer oil can push up inflation fears, so yields rise and bond prices fall; and a bigger oil bill can weaken the rupee.
> 1 S: oil arrow → "inflation fears → yields up → bond prices down" and "oil bill → rupee down" · 2 C: card "one shock, two factors"

N074 · Treasury's answers?
> 1 S: a blank action list · H: 6 s

N075 · Shorten the duration of the bond book or hedge it with a rate swap; cover open currency positions with forwards or options; and spread holdings so one shock doesn't hit everything at once.
> 1 S: action list "shorten duration / swap · forwards or options · diversify" [F23]

N076 · Line three: a desk wants to trade a new structured product next week; its full product programme will take three months. Allowed?
> 1 S: line 3 highlighted · H: 5 s

N077 · Yes, under a temporary P-T-M meanwhile, with limits and controls of its own.
> 1 S: answer box "P-T-M until the programme" [F14]

N078 · Line four: the bank holds forty percent of one small corporate bond issue, and hardly anyone else trades it. What's the worry?
> 1 S: line 4 highlighted · H: 5 s

N079 · Asset-specific market liquidity. If Godavari must sell, it will move the price against itself.
> 1 S: answer box "asset-specific liquidity risk" [F22]

N080 · That oil line is a favourite. A sudden surge in oil prices and how treasury handles it was asked in June twenty twenty-three.
> 1 C: past-exam tag "Jun 2023 · oil price surge → market risk → treasury's response"

## Past-exam round

N081 · Eight short ones, the way the paper puts them. Say each answer to yourself first. One. Who sets the bank's limits for liquidity, interest rate, foreign exchange and equity price risk?
> 1 C: practice card "Past-exam round · 8" · 2 S: Q1 · H: 4 s

N082 · The Board. Two. Who may give the dealing room a discretionary limit for positions of its own?
> 1 S: ✓ Q1 "Board" · 2 S: Q2 "discretionary limit: who?" · H: 3 s

N083 · The Risk Management Committee. Three. Treasury payments run under at least how many people's control?
> 1 S: ✓ Q2 "R-M-C" · 2 S: Q3 · H: 3 s

N084 · Two: dual control, in the back office. Four. Who sets the bank-wide VaR limit before it's split across the desks?
> 1 S: ✓ Q3 "dual control" · 2 S: Q4 · H: 3 s

N085 · Top management. Five. Under today's note, what's the fourth step of the set-up, below ALCO?
> 1 S: ✓ Q4 "top management" · 2 S: Q5 · H: 3 s

N086 · The market risk group, or middle office. Six. The risk that a bank can't meet its payments as they fall due: its name?
> 1 S: ✓ Q5 "market risk group / middle office" · 2 S: Q6 · H: 4 s

N087 · Funding liquidity risk; market liquidity is about selling a position. Seven. How often should stress tests preferably be run?
> 1 S: ✓ Q6 "funding liquidity" · 2 S: Q7 · H: 3 s

N088 · Quarterly. Eight. Dealers sign up to the codes of conduct of which two bodies?
> 1 S: ✓ Q7 "quarterly" · 2 S: Q8 · H: 3 s

N089 · FEDAI and FIMMDA. Missed a who-does-what? Chapter two. A limit, a test or a report? Chapter three. A liquidity name? Chapter four.
> 1 S: ✓ Q8 "FEDAI · FIMMDA" · 2 N: "who → ch 2 · limits / tests / reports → ch 3 · liquidity → ch 4"

## The floor from memory

N090 · From memory: the four factors, and the risk that hides inside a bond besides rates?
> 1 M: the lesson-map skeleton, four empty nodes · H: 4 s

N091 · Rates, currencies, shares, commodities; and credit, by downgrade or default. The four steps, and the three rooms?
> 1 M: node 1 fills · H: 4 s

N092 · Board, Risk Management Committee, ALCO, market risk group; front office trades, middle office watches for ALCO, back office confirms, reconciles and pays. The limits?
> 1 M: node 2 fills · H: 4 s

N093 · Sensitivity and VaR limits measured daily, a stop-loss on every marked-to-market activity, breaches reported independently, models validated by others, reports timely and concise. And the last piece?
> 1 M: node 3 fills · H: 4 s

N094 · Market liquidity, asset-specific or market-wide, apart from funding liquidity; and a hedge matched to each factor, at the cost of some upside. The floor is mapped.
> 1 M: node 4 fills; the map glows once; the Module B map's branch 5 adds "factors · who does what · limits · trading liquidity · mitigation"

## Close

N095 · After tonight you can name market risk's four factors and its other name, spot credit risk inside a trading book, place every person from the Board to the back office, read a limit breach the right way, list the qualities of a risk report, and match a hedge to a risk.
> 1 C: "you can now" list "four factors · price risk · downgrade and positive M-T-M · Board to back office · limits and breaches · report qualities · trading liquidity · hedges" (B4.1–B4.5)

N096 · One sum to carry over. A desk's one-day VaR is two crore. Using the square root of time from the statistics class, what's its ten-day VaR?
> 1 S: homework card "1-day VaR ₹2 cr → 10-day?"

N097 · Coming next: VaR itself, three ways to build it, how a bank tests whether it was right, and what to do on the days it isn't.
> 1 S: the bell curve returns, the tail shaded

N098 · So the dealers trade, the middle office watches, the back office checks, and the Board draws the lines. Switch off for a while; next class we put a number on a bad day, three different ways.
> 1 S: the floor lights dim; the notebook page turns
