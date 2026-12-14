# B09 · "Market risk: how a bank organises and controls it" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain Indian English; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B09 (v4 split: B09 = B4.1, B4.2, B4.3 monitoring/control/reporting, B4.4, B4.5; next class B09b = B4.3 VaR sums, three VaR methods, back-testing, stress tests). Course order v4: B08 → B09 → B09b.
* Syllabus: B4.1 (Market risk: concept; market risk in banks), B4.2 (Market risk management framework; organisation structure), B4.3 (Risk identification, monitoring and control, reporting), B4.4 (Managing trading liquidity), B4.5 (Risk mitigation).
* Facts: B09_fact_sheet, rows cited as [F1]–[F50]. Sums: B09_numericals. Practice: B09_practice. Map nodes: B09_map_nodes.
* Rule version (opening card): "RBI Guidance Note on Market Risk Management (28 Nov 2025, updated 22 Oct 2026; repealing 2002 Guidance Note) · RBI Governance Directions 2025 (1 Oct 2026) · RBI ALM Directions 2025 (28 Nov 2025) · RBI Investment Portfolio Directions 2025 (1 Oct 2026) · RBI Forex Internal Control Guidelines (2011) · RBI MD Risk Management & Inter-Bank Dealings (1 Oct 2026) · RBI MD Rupee IRD Directions 2025 (1 Mar 2026) · RBI Stress Testing Guidelines (2007) · Market Risk Directions 2026 (issued 21 Sep 2026, effective 1 Apr 2027 — issued, coming) · as at 31 December 2026".
* Greeting / goodbye (new, verified unused against course/bfm/greetings.md): Greeting: "Hello everyone, good to have you with me. Today we step behind the dealing-room glass and see who controls market risk." · Goodbye: "That's market risk control, wall to wall. Give your eyes a break now, and I'll see you in the next class."
* Story: Illustrative Mumbai treasury desk. Dealer Rohan holds ₹100 crore of AAA corporate bonds in the Held for Trading (HFT) book; Farhan sits across the glass wall in the independent Middle Office. All names, amounts, rates, and dates are illustrative.
* Holds: Short recall H: 3 s; calculation / twist H: 5 s.
* Say it right: HFT (H-F-T); FVTPL (F-V-T-P-L); RMC / RMCB (R-M-C / R-M-C-B); ALCO (AL-co); CRO (C-R-O); PTM (P-T-M); MTM (M-T-M); PVBP (P-V-B-P); VaR (var); NOOPL (noo-pul); AGL (A-G-L); HQLA (H-Q-L-A); SSA (S-S-A); IMA (I-M-A).
* Not in this video: VaR formula sums, three VaR methods, back-testing exceptions, and stress-test design/limits (next class); detailed market-risk capital charge bands (earlier); detailed dealing-room mechanics and derivative rules (later in Treasury).
* Length estimate: 1,907 spoken words (~14 minutes at calm 130–135 wpm pace including holds).
* Cue-sheet legend: S: scene · N: note written on page · G: glow · B: board mark · M: map node · C: card · H: hold. Stable pictures: Ch. 1 four-factor wheel & HFT bond card; Ch. 2 four-tier governance pyramid + glass-wall dealing room; Ch. 3 limits board & five reporting pillars; Ch. 4 two liquidity traps & mitigation grid.


---

## Warm-up

N001 · Hello everyone, good to have you with me. Today we step behind the dealing-room glass and see who controls market risk.
> 1 S: Title card + glass-wall dealing room · 2 C: Rule version card ("as at 31 December 2026") on "market risk"

N002 · First, last class's two sums. A non-D-SIB with Tier one of two thousand one hundred crore. Its maximum leverage exposure?
> 1 S: homework card "Tier 1 ₹2,100 cr · non-D-SIB · max exposure?" · H: 6 s

N003 · Sixty thousand crore. Two one zero zero, divide, point zero three five. And the second. C-E-T-one at six point nine per cent. How much must the buffer conserve?
> 1 S: keys "2100 ÷ 0.035 = 60,000" · 2 S: card "CET1 6.9 % → conserve ?" · H: 4 s

N004 · Sixty per cent. Six point nine sits between six point seven five and seven point three seven five, the sixty per cent band.
> 1 N: "6.75 < 6.9 ≤ 7.375 → 60 %" · 2 B: box "60 %"

N005 · Second check, from earlier: can Indian banks use internal VaR models for Pillar one market-risk capital?
> 1 H: 3 s on "capital?" [F10]

N006 · No. India uses the Standardised Duration Method, never internal VaR models, for Pillar one capital.
> 1 N: Pillar 1 = Standardised Duration Method (no IMA) · 2 B: strike "internal VaR for capital" on "never" [F9, F10]

N007 · Market risk controls come up across recent exams. Today you learn who sets, watches, limits and hedges a desk's risk.
> 1 C: Goal card ("Organisation · Limits · Liquidity · Mitigation") on "sets, monitors, limits, and hedges"


## Opening moment (~0.5 min)

N008 · Picture Rohan, a dealer on South Bank's treasury desk, illustrative as always. He holds one hundred crore of corporate bonds for short-term trading.
> 1 S: Dealing room · 2 N: Illustrative: Rohan's HFT book = ₹100 cr corporate bonds on "₹100 crore" [F5]

N009 · Overnight, yields jump and the bond issuer's rating slips. Losses climb fast.
> 1 N: Yields up + issuer downgrade → price drops on "slips" [F4, F7]

N010 · Who checks Rohan's loss limit? His head dealer, or an independent team outside the desk?
> 1 C: Two choices ("A: Head dealer" vs "B: Independent team") · 2 H: 3 s on "desk?" [F16, F21]

N011 · Keep your choice in mind. We settle it once we've defined market risk and met the people.
> 1 N: Lock in your choice (A or B) on "Keep"


## Chapter 1 · Market risk: four factors and trading-book credit risk (~3 min)

N012 · Market risk is the risk of losses in on- and off-balance-sheet positions arising from movements in market prices.
> 1 S: Four-factor wheel · 2 C: Names-first card ("Market risk = price risk") on "Market risk" [F1]

N013 · Simply put, market risk is price risk hitting both earnings and capital.
> 1 B: underline "movements in market prices" on "price risk" [F1]

N013a · That link, market risk as price risk, spotted from losses on treasury securities, has come up in past exams in June twenty twenty-three, December twenty twenty-four, and June twenty twenty-six.
> 1 C: badge "Asked: Jun 2023 · Dec 2024 · Jun 2026"

N013b · Watch how the exam frames it: one recall asked for the synonym price risk with no options at all, while risk-report cases mix price losses with credit or liquidity distractors.
> 1 C: trap card "Market risk = price risk (no options)"

N014 · Four risk factors drive it: interest rates, equity prices, foreign exchange rates, and commodity prices, plus their volatilities.
> 1 N: 4 factors: Interest rate · Equity · Forex · Commodity on "Four risk factors" [F2]

N015 · A quick exam check. Do all four factors apply only to the trading book?
> 1 H: 3 s on "trading book?" [F3]

N016 · No. Interest rate and equity cover the trading book; foreign exchange and commodities span both books.
> 1 N: IR & Equity → Trading book · FX & Commodity → Both books on "both" [F3]

N016a · Watch NOT and EXCEPT traps here: interest rate and equity risk sit in the trading book, while foreign exchange and commodities hit both trading and banking books.
> 1 C: trap card "IR & equity: trading book · FX & commodity: both books"

N016b · Take a sudden global oil price surge: as a commodity shock, it pushes inflation and bond yields higher, depressing fixed-rate bond values while pressuring currency rates across desks.
> 1 S: "Oil ↑ → inflation ↑ → yields ↑ → bond prices ↓"

N017 · Remember one basic link: when market yields rise, fixed-rate bond prices fall, scaled roughly by modified duration.
> 1 N: Yield ↑ ⇒ Bond price ↓ (Modified Duration) on "fall" [F4]

N018 · Under RBI's twenty twenty-five Investment Portfolio Directions, trading instruments sit in Held for Trading, a sub-category inside FVTPL.
> 1 C: Names-first card ("HFT — Held for Trading, inside FVTPL") on "Held for Trading" [F5]

N019 · HFT holds instruments for short-term resale, price gains, or arbitrage, with no bar on selling.
> 1 N: HFT = short-term resale / price gain / arbitrage on "short-term resale" [F5]

N020 · Every HFT security is fair-valued daily, and every gain or loss hits Profit and Loss immediately.
> 1 N: HFT → daily MTM → P&L directly on "daily" [F6]

N021 · Does a trading-book bond carry only interest-rate risk, and no credit risk? Many officers think so.
> 1 C: Misconception card ("Trading book = no credit risk?") on "not credit risk" [F7]

N022 · That costs marks. Traded corporate bonds carry two market-risk layers: general market risk and specific risk.
> 1 C: Names-first card ("General market risk vs Specific risk") on "specific risk" [F7]

N023 · General risk is a broad yield shift; specific risk is an issuer downgrade or default.
> 1 N: General = market move · Specific = issuer downgrade (migration) / default on "downgrade or default" [F7]

N024 · Even without default, a downgrade widens the credit spread and cuts daily mark-to-market value.
> 1 N: Downgrade without default → spread widens → MTM loss on "mark-to-market" [F7, F8]

N025 · RBI requires internal credit ratings and quarterly or half-yearly migration tracking, even for rated bonds.
> 1 N: Internal credit check + quarterly/half-yearly migration tracking on "migration" [F8]

N026 · Once overdue past ninety days as an NPI, a bond shifts to credit-risk capital.
> 1 N: NPI (>90 days overdue) → credit-risk capital on "credit-risk capital" [F8]

N027 · One issued, coming update: RBI's the twenty-first of September, twenty twenty-six Market Risk Capital Directions take effect on the first of April, twenty twenty-seven.
> 1 C: Issued, coming card ("Market Risk Directions 2026 · effective 1 Apr 2027") on "1 April 2027" [F9]

N028 · They align the trading book to HFT under the Simplified Standardised Approach. Still no internal VaR capital.
> 1 N: Coming (1 Apr 2027): Trading book = HFT · Simplified Standardised Approach (SSA) on "Simplified Standardised Approach" [F9, F10]

N029 · Two quick ones before we meet the people. First. Name the four market risk factors.
> 1 C: Pause check Ch. 1 (Q1) · 2 H: 3 s on "Three seconds" [F2]

N030 · Interest rates, equity prices, foreign exchange rates, and commodity prices.
> 1 N: Ans 1: IR, Equity, FX, Commodity on "commodity prices" [F2]

N031 · Now one that catches people. Yields stay flat, yet Rohan's bond drops three per cent on a downgrade. General or specific risk?
> 1 C: Pause check Ch. 1 (Q2) · 2 H: 3 s on "specific risk?" [F7]

N032 · Specific risk. Driven by an issuer downgrade, not a broad yield move.
> 1 N: Ans 2: Specific risk (issuer migration) on "Specific risk" [F7]

N033 · So market risk spans four price factors, and traded bonds carry issuer downgrade risk too.
> 1 M: Market risk (4 factors + specific/general risk) on "One thing to remember" [F1, F2, F7]


## Chapter 2 · Organisation and governance: who sets, trades, and checks (~3.5 min)

N034 · Now the people. But first: how often must a bank fair-value its held-for-trading book?
> 1 H: 3 s on "book?" [F6]

N035 · Daily, with gains and losses routed straight to Profit and Loss.
> 1 N: Recall: HFT = daily fair value → P&L on "Daily" [F6]

N036 · Note the current rule: RBI's the twenty-eighth of November, twenty twenty-five Guidance Note on Market Risk Management repealed the old two thousand and two Guidance Note.
> 1 S: Four-tier governance pyramid · 2 N: 28 Nov 2025 Guidance Note repealed 2002 note on "repealed" [F11]

N037 · Four governance tiers: Board, Risk Management Committee, ALCO, and Market Risk Group or Middle Office.
> 1 N: 1. Board → 2. RMC → 3. ALCO → 4. Market Risk Group / Middle Office on "Four governance tiers" [F12]

N038 · Tier one, the Board, holds overall responsibility. Approving consolidated policy, measurement systems, and aggregate risk limits.
> 1 G: Board tier · 2 N: Board: overall policy, appetite, aggregate limits on "aggregate risk limits" [F13]

N039 · Tier two, the RMC, approves market risk limits and stop-losses annually and oversees model certification.
> 1 G: RMC tier · 2 N: RMC: integrated policy, annual limits & stop-loss, model certification on "annually" [F14]

N040 · RMC meets quarterly with quorum three, chaired by an independent director chairing no other committee.
> 1 N: RMCB: majority NEDs, quarterly, quorum 3, independent chair, ≥1 risk expert on "quorum three" [F14]

N041 · Tier three, ALCO, headed by the CEO or ED, enforces Board limits and sets transfer pricing.
> 1 G: ALCO tier · 2 N: ALCO (CEO/ED): operational unit, limit adherence, rate view, FTP on "ALCO" [F15]

N042 · Tier four, Middle Office, measures, simulates, and reports risk to ALCO. Independent of treasury.
> 1 G: Middle Office tier · 2 N: Middle Office: independent monitoring, daily PVBP/VaR, reports to ALCO on "independent of treasury" [F16]

N043 · The Chief Risk Officer reports to the CEO or RMC, with no business targets and no dual-hatting.
> 1 C: Names-first card ("CRO independence — Governance Directions 2025") · 2 N: CRO: fixed tenure, no targets, no dual-hatting on "no dual-hatting" [F17]

N044 · Risk-control and back-office pay favours fixed pay, keeping short-term trading profits out of their judgement.
> 1 N: Control staff pay: independent of business, fixed-pay weighted on "fixed pay" [F18]

N045 · Now zoom into the dealing floor. RBI's cardinal rule is strict separation into Front Office, Middle Office, and Back Office.
> 1 S: Glass-wall dealing room (Front | Middle | Back) · 2 N: Front · Middle · Back (physical & system separation) on "strict separation" [F19]

N046 · Front Office executes trades within RMC discretionary limits; dealers sign FEDAI and FIMMDA codes and take two-week continuous leave.
> 1 N: Front Office: trades, customer pricing, Code undertakings, 2-wk leave on "executes trades" [F20]

N047 · Back Office handles confirmations, Nostro reconciliation, brokerage bills, and dual-control payouts; treasury undergoes monthly concurrent audit.
> 1 N: Back Office: confirmations, reconciliation, brokerage, dual-control payments · monthly concurrent audit on "confirmations" [F22]

N047a · Treasury operations and the split between Front, Middle, and Back Office came up as a three-mark set in June twenty twenty-three.
> 1 C: badge "Asked: Jun 2023 (3-mark set)"

N047b · Watch single-word role swaps in multi-statement questions: Front Office only executes within limits, Middle Office monitors risk independently, and Back Office alone handles confirmations and Nostro reconciliation.
> 1 N: "Front: executes · Middle: monitors · Back: confirms, reconciles"

N048 · Now break our opening trap: who sources market prices to revalue Rohan's one hundred crore bonds and check his limits?
> 1 C: Trap card ("Wrong: Desk revalues own book · Right: Independent Middle/Back Office") on "who sources" [F21]

N049 · Never the dealing room. All valuation and VaR rates must come independently from external sources.
> 1 B: box "independent of Dealing Room" on "external sources" [F21]

N050 · So the answer to our opening question: the independent team. Farhan in the middle office tracks Rohan's limits. A referee can't play striker.
> 1 N: Opening answer = B (Independent Middle Office) on "Farhan" [F16, F21, F31]

N051 · One last pair here: the market risk product programme, and the product transaction memorandum, or P-T-M.
> 1 C: Names-first card ("Product Programme vs PTM") on "Product Transaction Memorandum" [F23, F24]

N052 · Standard products need an approved Market Risk Product Programme defining procedures, limits, controls, and risk measurement.
> 1 N: Product Programme = standard products (full procedures, limits, controls) on "Standard products" [F23]

N053 · New products may run temporarily under a PTM while the full programme is built, with limits and controls.
> 1 N: PTM = temporary for new products (2002 note: ≤1 yr; 2025 note: temporary basis) on "temporarily" [F24]

N054 · Two questions on the people. First. Who approves market risk limits and stop-loss triggers every year?
> 1 C: Pause check Ch. 2 (Q1) · 2 H: 3 s on "Three seconds" [F14, F27]

N055 · The RMC approves them annually; ALCO ensures day-to-day adherence to Board and RMC limits.
> 1 N: Ans 1: RMC (annually) on "RMC" [F14, F15, F27]

N056 · Second: can a bank run a new derivative permanently under a PTM?
> 1 C: Pause check Ch. 2 (Q2) · 2 H: 3 s on "PTM?" [F24]

N057 · No. A PTM is strictly temporary until the full Market Risk Product Programme is approved.
> 1 N: Ans 2: No — PTM is temporary only on "strictly temporary" [F24]

N058 · So: four governance tiers, three separate offices, independent valuation rates, and a P-T-M only as a temporary bridge.
> 1 M: Organisation (Board–RMC–ALCO–Middle Office; 3 offices; Product Programme vs PTM) on "One thing to remember" [F12, F19, F23, F24]


## Chapter 3 · Limits, breaches, model validation, and reporting (~3.5 min)

N059 · Now the limits board. But first: which office alone issues and receives deal confirmations?
> 1 H: 3 s on "confirmations?" [F22]

N060 · Back Office only. Dealers never sign or control confirmations.
> 1 N: Recall: Confirmations = Back Office only on "Back Office" [F22]

N061 · On Farhan's limits board sit four families of limits: position, sensitivity, V-a-R, and stop-loss limits.
> 1 S: Limits board · 2 N: 4 limit families: Position · Sensitivity (PVBP) · VaR · Stop-Loss on "four" [F25, F27, F29, F30]

N062 · First, position limits. In forex, banks set daylight and overnight limits. Which is larger, and why?
> 1 H: 3 s on "and why?" [F28]

N063 · Daylight limits are larger because markets are open for hedging and client flows; overnight limits stay tighter.
> 1 N: Daylight limit > Overnight limit on "Daylight limits are larger" [F28]

N064 · The Board fixes NOOPL, max twenty-five per cent of total capital, and AGL, max six times total capital, notifying RBI.
> 1 N: Board sets: NOOPL ≤ 25% of Total Capital · AGL ≤ 6× Total Capital on "25 per cent" [F26]

N065 · Quick calculator check: an illustrative bank has twelve thousand crore total capital. What is its maximum NOOPL?
> 1 N: Capital = ₹12,000 cr · Keys: 12000 × 25 % = · 2 H: 5 s on "NOOPL?" [F26]

N066 · Key twelve thousand times twenty-five per cent equals three thousand crore. Check by dividing by four: twelve thousand divided by four equals three thousand crore. Both match.
> 1 N: Max NOOPL = ₹3,000.00 cr (check: 12000 ÷ 4 = 3000) on "₹3,000 crore" [F26]

N067 · Common trap: using Tier I alone. Both NOOPL and AGL ceilings use total capital, Tier I plus Tier II.
> 1 C: Error card ("Common trap: Tier I only · Rule: Tier I + Tier II") on "Tier I plus Tier II" [F26]

N067a · Watch two numerical traps together: using Tier I alone instead of Tier I plus Tier II, and confusing crore with lakh when comparing a desk's loss or open position against its limit.
> 1 C: trap card "Tier I + Tier II · crore vs lakh"

N068 · Next: daily sensitivity limits like PVBP, and desk-wise VaR limits at ninety-five to ninety-nine per cent confidence.
> 1 N: Daily PVBP / sensitivity limits + VaR limits (95%–99% confidence) on "daily" [F25, F29]

N069 · Write this down: RMC-approved stop-loss limits, or action triggers, are mandatory for all mark-to-market trading activities.
> 1 B: box "Stop-loss mandatory on ALL MTM books" on "mandatory" [F30]

N070 · Back to Rohan's one hundred crore bonds. His stop-loss is one crore, and prices drop one point five per cent. What is his loss?
> 1 N: 100 × 1.5 % = ? (Stop-loss = ₹1.00 cr) · 2 H: 5 s on "loss?" [F30]

N071 · One hundred times one point five per cent is one point five crore. That's half a crore past his stop-loss.
> 1 N: MTM loss = ₹1.50 cr → ₹0.50 cr breach on "₹1.50 crore" [F30]

N072 · Limits cannot be shifted between desks; every breach escalates promptly to senior management for ratification and elimination.
> 1 N: Breach → no reallocation → prompt escalation to senior management on "escalates promptly" [F31, F32, F33]

N073 · And any breach of a regulatory limit must be reported promptly to the Reserve Bank of India.
> 1 N: Regulatory limit breach → prompt report to RBI on "Reserve Bank of India" [F33]

N073a · Let's work a branch treasury case in today's exam style, where you derive total capital before checking limits.
> 1 C: title card "Case: Coastal Bank treasury"

N073b · Suppose Coastal Bank holds three thousand five hundred crore of Tier I capital, one thousand five hundred crore of Tier II capital, and two hundred forty crore of HFT corporate bonds with a three crore stop-loss.
> 1 N: "Tier I 3,500 · Tier II 1,500 · HFT bonds 240 · stop-loss 3"

N073c · Step one: find total capital, then the maximum regulatory NOOPL at twenty-five per cent.
> 1 C: card "Step 1: NOOPL at 25 %?" · H: 6 s

N073d · Key three five zero zero, plus, one five zero zero, equals five thousand crore total capital. Then five zero zero zero, multiply, twenty-five, per cent, equals one thousand two hundred fifty crore.
> 1 S: "5,000 × 25 % = 1,250"

N073e · Step two: using that same five thousand crore total capital, what is the maximum Aggregate Gap Limit at six times?
> 1 C: card "Step 2: AGL at 6×?" · H: 4 s

N073f · Key five zero zero zero, multiply, six, equals thirty thousand crore. Notice how skipping Tier II would understate both ceilings.
> 1 S: "5,000 × 6 = 30,000"

N073g · Step three: bond prices drop one point seven five per cent on the two hundred forty crore book. Find the loss and how far past the three crore stop-loss it sits.
> 1 C: card "Step 3: prices −1.75 %" · H: 6 s

N073h · Key two four zero, multiply, one point seven five, per cent, equals four point two crore loss. Then four point two, minus, three, equals one point two crore past stop-loss, or one hundred twenty lakh.
> 1 S: "Loss 4.2 · past stop-loss by 1.2 (120 lakh)"

N073i · Step four: can the head dealer borrow one point two crore of unused stop-loss from another desk to avoid escalating?
> 1 C: card "Step 4: borrow another desk's limit?" · H: 4 s

N073j · No. Limits can never be shifted between desks; the breach escalates promptly to senior management for ratification and elimination.
> 1 S: answer "✓ No · escalate"

N074 · To keep numbers honest, RBI requires three checks: independent rate reasonability, independent model validation, and periodic stress testing.
> 1 S: Model governance & reporting board · 2 N: Rate reasonability · Independent validation · Stress tests on "three checks" [F34, F35, F37]

N075 · Rate reasonability checks independently that trades execute and revalue at prevailing market rates.
> 1 N: Rate reasonability: independent check vs prevailing market rates on "prevailing market rates" [F34]

N076 · Valuation and VaR models need documentation, independent certification outside the build team, and annual assumption reviews.
> 1 N: Independent validation & certification · Assumptions reviewed annually on "annual assumption reviews" [F35, F36]

N077 · Stress tests run preferably quarterly for both books, or sooner whenever ALCO sees conditions shift.
> 1 N: Stress tests: preferably quarterly (or sooner per ALCO) on "preferably quarterly" [F37, F38]

N078 · Finally, RBI lists five qualities for senior-management risk reports, in order of importance.
> 1 C: Five reporting pillars card on "five qualities" [F39]

N079 · Reports must be timely, reasonably accurate, highlight concentrations, add written commentary, and stay concise.
> 1 N: 1. Timely · 2. Reasonably accurate · 3. Concentrations · 4. Written commentary · 5. Concise on "timely" [F39]

N080 · Two questions on the limits. First. Why is a daylight forex limit higher than an overnight limit?
> 1 C: Pause check Ch. 3 (Q1) · 2 H: 3 s on "overnight limit?" [F28]

N081 · Markets are open for active hedging and client flows; overnight positions face closure uncertainty.
> 1 N: Ans 1: Open markets & client flows vs overnight risk on "open" [F28]

N082 · Second: how often are model assumptions reviewed, and how often should stress tests run?
> 1 C: Pause check Ch. 3 (Q2) · 2 H: 3 s on "run?" [F36, F37]

N083 · Model assumptions are reviewed annually; stress tests run preferably quarterly, or sooner if ALCO decides conditions changed.
> 1 N: Ans 2: Assumptions annually · Stress tests preferably quarterly on "annually" [F36, F37]

N084 · So marked-to-market books need stop-loss limits, breaches escalate, models are checked independently, and reports stay timely and concise.
> 1 M: Limits (Position/PVBP/VaR/Stop-loss · Breaches · Validation · 5 reporting qualities) on "Remember" [F30, F33, F35, F39]


## Chapter 4 · Trading liquidity and market risk mitigation (~3 min)

N085 · Now the last part, liquidity and hedging. But first. If a desk breaches a regulatory limit, who must be told promptly, besides senior management?
> 1 H: 3 s on "management?" [F33]

N086 · The Reserve Bank of India must be informed promptly.
> 1 N: Recall: Regulatory breach → report promptly to RBI on "Reserve Bank of India" [F33]

N087 · Now suppose Farhan tells Rohan to sell his one hundred crore of bonds after the stop-loss trips, but no buyer quotes a fair price.
> 1 S: Liquidity traps & mitigation grid · 2 N: Stop-loss triggered, but no buyer at fair price on "no buyer" [F40]

N088 · That is market liquidity risk: inability to exit a position at prevailing prices due to thin depth or disruption.
> 1 C: Names-first card ("Market liquidity risk vs Funding liquidity risk") on "market liquidity risk" [F40]

N089 · Funding liquidity risk is failing to meet cash or collateral due. In stress, both feed each other.
> 1 N: Market liquidity = exit asset · Funding liquidity = pay cash due on "feed each other" [F41]

N090 · Trading liquidity risk has two forms: asset-specific liquidity risk and market-wide liquidity risk.
> 1 N: Two kinds: Asset-specific vs Market-wide on "two forms" [F42, F43]

N091 · Asset-specific risk sits in one security, like a thinly traded bond with a wide bid-ask spread.
> 1 N: Asset-specific: thin individual bond, wide bid-ask spread on "one security" [F42]

N092 · Market-wide risk hits the whole system: buyers vanish across markets, depth collapses, and haircuts spike.
> 1 N: Market-wide: systemic shock, buyers vanish, haircuts spike on "whole system" [F43]

N093 · Add leverage, and losses accelerate. Volatility triggers sudden variation-margin calls and collateral demands on leveraged desks.
> 1 N: Leverage + volatility → margin calls → forced unwinding on "margin calls" [F44]

N094 · Needing cash fast forces fire-sale dumps into thin markets, locking in deep realised losses.
> 1 B: box "Leverage → margin call → fire-sale discount" on "fire-sale dumps" [F44]

N095 · Banks therefore use liquidity-adjusted VaR and hold unencumbered High-Quality Liquid Assets as buffers.
> 1 N: Liquidity-adjusted VaR (LaVaR) + unencumbered HQLA buffer on "High-Quality Liquid Assets" [F45, F50]

N096 · How do banks mitigate market risk? Four tools: factor-matched hedges, sensitivity-based sizing, diversification, and cutting positions.
> 1 N: Mitigation: 1. Factor hedges · 2. Size by sensitivity/correlation · 3. Diversify · 4. Cut positions on "Four tools" [F46–F50]

N097 · Match each hedge to its risk factor; full derivative rules come later in Treasury.
> 1 C: Mitigation by risk factor table on "risk factor" [F46–F48]

N098 · For interest rate risk: Interest Rate Swaps, Forward Rate Agreements, Interest Rate Futures, and interest rate options, caps, floors, or collars.
> 1 N: Interest rate → IRS, FRA, IRF, IR options / caps / floors on "Interest Rate Swaps" [F46]

N099 · For foreign exchange risk: FX forwards, currency futures, FX or currency swaps, money-market hedges, and currency options.
> 1 N: Forex → FX forwards, futures, swaps, money-market hedge, options on "FX forwards" [F47]

N100 · For equity: permitted equity derivatives, since cash short-selling is banned. For bond credit risk: CDS or total return swaps.
> 1 N: Equity → equity derivatives (no cash short-sale) · Bond credit → CDS / TRS on "banned" [F48]

N101 · Second, size hedges using duration, PVBP, delta, and correlation. Not just face values.
> 1 N: Size hedges using sensitivity (duration/PVBP/delta) & correlation on "correlation" [F49]

N102 · Third, diversify across issuers and maturities. Fourth, cut positions on stop-loss breaches and hold HQLA buffers.
> 1 N: Diversify + cut positions on stop-loss + hold HQLA buffers on "cut positions" [F49, F50]

N102a · That diversification reaches across asset classes and sectors, not just issuers and maturities, so a sudden shock like a global oil price surge cannot knock down the entire treasury book at once.
> 1 N: "Diversify across asset classes and sectors"

N102b · Using portfolio diversification to cushion a sudden global oil price surge came up in past exams in June twenty twenty-three.
> 1 C: badge "Asked: Jun 2023 (oil shock)"

N103 · Two questions on trading liquidity. First. A thinly traded bond shows a wide bid-ask spread on a calm Tuesday. Asset-specific or market-wide?
> 1 C: Pause check Ch. 4 (Q1) · 2 H: 3 s on "market-wide?" [F42]

N104 · Asset-specific liquidity risk, because the thin depth belongs to that single bond rather than a market-wide freeze.
> 1 N: Ans 1: Asset-specific liquidity risk on "Asset-specific" [F42]

N105 · Second: why does leverage worsen trading liquidity risk during a drop? Three seconds.
> 1 C: Pause check Ch. 4 (Q2) · 2 H: 3 s on "Three seconds" [F44]

N106 · Margin calls and higher haircuts force leveraged desks to sell into thin markets at fire-sale discounts.
> 1 N: Ans 2: Margin calls force fire sales in thin markets on "fire-sale discounts" [F44]

N107 · So trading liquidity is asset-specific or market-wide, leverage forces fire sales, and each hedge matches its risk factor.
> 1 M: Trading liquidity (asset vs market-wide, leverage) · Mitigation (factor hedges, sizing, diversification, cuts, HQLA) on "Remember" [F42–F50]


## Close

N108 · Now three mixed, the exam way. One. Who approves market risk limits every year?
> 1 S: Mixed check card · 2 H: 3 s on "annually?" [F14, F27]

N109 · The Risk Management Committee of the Board, never the dealing room.
> 1 N: Mix 1: RMC approves limits annually on "Risk Management Committee" [F14, F27]

N110 · Two: what temporary document covers a new product before its full Product Programme is ready?
> 1 H: 3 s on "ready?" [F24]

N111 · A Product Transaction Memorandum, or PTM, setting out procedures, limits, and controls.
> 1 N: Mix 2: Product Transaction Memorandum (PTM) on "Product Transaction Memorandum" [F24]

N112 · Three: which two market risk factors apply across both trading and banking books?
> 1 H: 3 s on "banking books?" [F3]

N113 · Foreign exchange risk, including precious metals, and commodity risk apply across both books.
> 1 N: Mix 3: FX (incl. precious metals) & Commodity → both books on "Foreign exchange risk" [F3]

N113a · Now a seven-question past-exam round with fresh numbers and traps before our closing map.
> 1 C: title card "Past-exam round · 7 questions"

N113b · Question one, no options: in a risk report, losses in treasury positions from security price movements point to market risk. Type the two-word synonym market risk is also known by.
> 1 C: card "Q1: other name for market risk?" · H: 4 s

N113c · Price risk. Market risk is price risk across on- and off-balance-sheet positions affecting both earnings and capital.
> 1 S: answer "✓ price risk"

N113d · Question two, which statements are correct? Statement one: HFT securities are fair-valued daily through Profit and Loss. Statement two: foreign exchange risk applies only to the trading book. Statement three: a corporate bond overdue past ninety days as an NPI shifts to credit-risk capital.
> 1 C: card "Q2: three statements" · H: 6 s

N113e · Statements one and three only. Foreign exchange and commodity risks span both trading and banking books, not just the trading book.
> 1 S: answer "✓ 1 and 3"

N113f · Question three: which of these is NOT a Back Office duty in treasury operations. Issuing deal confirmations, Nostro reconciliation, executing trades within discretionary limits, or settling brokerage bills?
> 1 C: card "Q3: NOT a Back Office duty?" · H: 5 s

N113g · Executing trades within discretionary limits. Only Front Office executes trades; Back Office handles confirmations, Nostro reconciliation, and settlements.
> 1 S: answer "✓ executing trades"

N113h · Question four: a sudden surge in global crude oil prices pushes domestic yields up and widens spreads across energy bonds; besides factor-matched hedging, which broad treasury action cushions the portfolio?
> 1 C: card "Q4: oil shock cushion?" · H: 5 s

N113i · Portfolio diversification across uncorrelated sectors, issuers, and maturities, because spreading exposures stops one commodity shock from overwhelming the book.
> 1 S: answer "✓ diversification"

N113j · Question five, no options: Godavari Bank has Tier I capital of two thousand six hundred crore and Tier II capital of one thousand four hundred crore; calculate its maximum regulatory NOOPL in crore.
> 1 C: card "Q5: Tier I 2,600 + Tier II 1,400 · NOOPL?" · H: 6 s

N113k · One thousand crore. Key two six zero zero, plus, one four zero zero, equals four thousand crore total capital; multiply twenty-five, per cent, equals one thousand crore.
> 1 S: answer "✓ 1,000 cr"

N113l · Question six, no options: a bond desk holds one hundred eighty crore of HFT bonds with a two point five crore stop-loss, and prices fall two per cent; by how many lakh does the loss breach the stop-loss?
> 1 C: card "Q6: 180 cr bonds −2 % · stop-loss 2.5" · H: 6 s

N113m · One hundred ten lakh. Key one eight zero, multiply, two, per cent, equals three point six crore; minus two point five equals one point one crore, times one hundred equals one hundred ten lakh.
> 1 S: answer "✓ 110 lakh"

N113n · Question seven: which statement is NOT true under RBI's market risk governance rules. RMC approves stop-loss limits annually, dealers take two-week continuous leave, the dealing room supplies valuation rates, or stress tests run preferably quarterly?
> 1 C: card "Q7: NOT true?" · H: 5 s

N113o · The dealing room supplies valuation rates. All valuation and VaR rates must come independently from external sources, never from Front Office.
> 1 S: answer "✓ dealing room supplies rates ✗"

N114 · Now the mind map. Name today's four boxes before I reveal them.
> 1 S: Blank Module B Market Risk map · 2 H: 5 s on "reveal them"

N115 · Here is our branch: Market risk. Organisation, Limits, Trading liquidity, and Mitigation.
> 1 S: Full Module B Market Risk map filled · 2 M: Organisation · Limits · Trading liquidity · Mitigation on "our branch" [F12, F25, F40, F46]

N116 · You can now define market and specific risk, map governance and three offices, apply limits and reporting, and match liquidity and hedges.
> 1 C: "You can now" checklist (B4.1, B4.2, B4.3 controls/reporting, B4.4, B4.5) on "You can now"

N117 · Homework for tonight. A bank holds six thousand four hundred crore of Tier one and one thousand six hundred crore of Tier two capital. Can its Board approve a two thousand two hundred crore N-O-O-P-L?
> 1 C: Homework card ("Tier I ₹6,400 cr + Tier II ₹1,600 cr · Proposed NOOPL ₹2,200 cr — allowed?") on "₹2,200 crore NOOPL?" [F26]

N118 · Next class, we stay with Rohan's one hundred crore bond book and work out one-day and ten-day V-a-R on the calculator.
> 1 C: Next class preview ("VaR sums · 3 VaR methods · Back-testing · Stress tests") on "1-day and 10-day VaR"

N119 · That's market risk control, wall to wall. Give your eyes a break, and we'll put numbers on it next class.
> 1 S: End card · 2 H: 2 s on "next class"
