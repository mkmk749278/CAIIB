# D01b · "ALM, ALCO, treasury and transfer pricing" · CLASS EDITION (script c4, locked, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_D.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (13 Dec 2026, batch 9)**: strict Gemini listen-and-adjust → 9/9 (`gemini_edits_batch9.md`), every edit checked; content review `course/bfm/_batches/review_batch9.md` 0 H / 0 M / 1 L fixed. Previous version kept as `script_class_c3.md`. Earlier: c4, 2026-12-07: N018a NIM base aligned with D05 (average total assets; review D05 c2 M1). Earlier: c3 locked, 2026-12-07 (review_c2 ADOPT WITH FIXES: M1 homework answer with both homes, M2 six policies taught as the usual bank framework with the RBI reason credit / operational risk sit outside ALCO; L1–L4 applied). Earlier: c2, 2026-12-07 (c1 Gemini draft 2026-11-24; review_c1 ADOPT WITH FIXES, 2 H + 9 M fixed: plain words and confusion points, sameness lines, six policies under one integrated risk policy with credit / operational risk outside ALCO, opening question answered, story to South Bank (Divya; Mr. Venkat, treasury head; Farhan nod), warm-up answers D01 homework and preview, derivatives recalled not previewed, Board approves new products, ALCO vs Treasury on FTP, IRS two meanings, new greeting / goodbye). Lessons up to 18–20 min (owner, 2026-12-07).
- **pq9 (2026-12-14) LOCKED: past-question pass, batch 9** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq9.md` 0 H / 5 M / 13 L fixed).
* Plan: course/bfm/D/plans_D.md §D01b (v4 split from D01; covers all 19 v3 additions). Course order v4: D01 → D01b → D02.
* Syllabus: D1.2 (what is ALM; significance; purpose and objectives), D1.3 (ALM as co-ordinated balance sheet management), C7.1 (meaning of ALM; liquidity risk and interest rate risk), C7.2 (role of treasury in ALM; use of derivatives in ALM), C7.4 (transfer pricing), C7.5 (policy environment).
* Facts: research/bfm/facts/D1.2-D1.3_D01b.md ([F1]–[F39]). Sums: numericals.md. Practice: practice.md.
* Rule version (opening card): "RBI ALM Directions 2025 (28 Nov 2025) · Interest Rate on Deposits Directions 2025 (updated 1 Oct 2026) · Investment Portfolio Directions 2025 (updated 1 Oct 2026) · Market-makers in OTC Derivatives Directions 2021 · Risk Management and Inter-Bank Dealings MD (updated 3 Dec 2026) · FEDAI Code (8 May 2025) · as at 31 Dec 2026".
* Greeting / goodbye (new, checked against greetings.md): greeting "Two shelves stocked last class, and today we meet the people who steer them. Welcome, everyone." (recap clause first, "Welcome" last; D01 opens with "Hello"); goodbye "Now you know who steers the shelves and how the margin is shared. Draw the three slices once, and we meet again over loan accounts."
* Story: South Bank, Bengaluru (illustrative; continues D01 and Module C). Divya, the branch manager from D01; Mr. Venkat, South Bank's treasury head (new name; Arjun is C01b's dealer); Farhan's Mid-Office numbers feed ALCO (C07). Rates fall; borrowers prepay fixed loans while fixed depositors stay locked in, squeezing the margin. All names, rates and amounts illustrative.
* Confusion points (spoon-fed): (1) Board approves vs ALCO decides vs Treasury executes (N034–N039, N054); (2) "IRS" means two things: Interest Rate Sensitivity statement (ladder) and Interest Rate Swap (N049a); (3) fixed-rate items sit by time left, floating by next reset (N024a, N026, N030); (4) after FTP the branch keeps credit risk and its slices stay fixed; the rate fall lands on Treasury (N075–N075b); (5) the FTP split: which rate is subtracted from which, and the 2.60 error (N077–N086).
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 3–5 s per node.
* Say it right: short forms written hyphenated in the script (A-L-M, N-I-I, N-I-M, R-S-A, R-S-L, H-Q-L-A, L-C-R, I-R-S, F-T-P, C-R-R, S-L-R, S-M-A, N-P-A); say_it_right.py writes them plain. ALCO, FIMMDA and FEDAI are read as words.
* Not in this video: Third Schedule forms and placement traps (D01); one-step gap-sign and structural-liquidity-cap sums are here (pq9 case and round); full gap, ΔNII, duration gap, MCLR / EBLR and IRRBB sums in D05–D06b; LCR / NSFR sums in Module B; derivative product mechanics (taught in C08–C09b). Book depth items left out for length (review_c1 L8): very long deposits discouraged for rate risk; marketable paper improves liquidity; monitoring committee and policy copy to RBI; committed credit lines in liquidity.
* Length: 2,404 spoken words across 124 lines ÷ 140 wpm + 81 s of holds ≈ 18.5 min (max 25 words a line; 0 spoken digits or lesson codes).
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable pictures: Chapter 1 = two balance-sheet shelves joined by an ALM hub (assets, liabilities, income, expense) with a gap scale below; Chapter 2 = ALCO meeting table between the shelves, feeding a central Treasury fund pool and three derivative shields; Chapter 3 = six policy folders on a Board table with FIMMDA and FEDAI code badges; Chapter 4 = one margin bar sliced three ways (deposit unit, lending unit, treasury) plus a mixed-risk dashboard.


---

## Warm-up

N001 · At South Bank's Bengaluru branch, market interest rates drop by one full percentage point. Divya's fixed-rate borrowers start prepaying their loans to refinance cheaper elsewhere, while her fixed depositors stay locked at old, higher rates. Whose job was it to see this margin squeeze coming?
> 0 C: rule-version card (as at 31 December 2026) · 1 S: notebook page; title "ALM, ALCO, treasury and transfer pricing" · H: 4 s


N002 · Keep your answer ready. First, last class's schedule check: where did NABARD refinance, standard asset provisions, and the income tax provision go?
> 1 C: card "Refinance? · Std asset prov.? · Income tax prov.?" · H: 4 s


N003 · Refinance: Schedule four, Borrowings. Standard asset provisions and the tax provision: Schedule five, Other Liabilities and Provisions.
> 1 N: "Refinance → Sch 4 · Std asset prov. & tax prov. (stock) → Sch 5 · yearly charge → P&L Provisions & Contingencies ✓"

N003a · And each year's charge for both goes through the profit account's own line, Provisions and Contingencies.
> 1 G: "Provisions & Contingencies" line


N004 · Last class left us asking who manages the mismatch between short deposits and long loans. Today that job gets a name.
> 1 C: card "Short deposits · long loans · who manages the mismatch?"


N005 · Questions on ALCO, the Asset Liability Management Committee, come up in this exam again and again, and near the end we split a margin three ways.
> 1 N: "Exam note: ALCO & ALM asked repeatedly" · 2 S: small calculator icon in corner


N006 · By the end, you will know who steers the balance sheet, the six policies they work under, and how a margin is shared three ways.
> 1 N: "Goal: ALM hub · ALCO & Treasury · 6 policies · 3-way FTP"

## Opening

## Chapter 1 · What ALM is, and why it matters now

N011 · A quick refresher first. A bank takes short deposits and gives long loans. Interest earned minus interest paid is its net interest income, NII.
> 1 S: chapter title "1 · What ALM is, and why it matters now" · 2 S: short deposit bar funding long loan bar; "NII = Interest Earned − Interest Expended"


N012 · It is easy to think ALM, asset liability management, means only keeping enough cash for the next few days.
> 1 N: thought bubble "ALM = only liquidity?"


N013 · It is wider. ALM covers cash, interest rates, foreign exchange, and market prices together.
> 1 B: strike through thought bubble · 2 C: card "ALM = liquidity + IRR + FX + market risks" [F1]


N014 · Hold the core definition: ALM manages both shelves together, tying every asset, liability, income, and expense decision to the bank's plan.
> 1 S: ALM hub drawn in centre connecting Assets, Liabilities, Income, Expense [F1, F8] · 2 M: node "ALM (objectives, why now)"


N015 · It rests on three named pillars: ALM information systems, the data; ALM organisation, a team led by top management; and the ALM process, measuring and managing risk within limits.
> 1 N: "3 Pillars: MIS · Organisation · Process" [F2]


N016 · ALM matters far more today because rates were freed, competition grew, rates swing harder, products carry customer options, and rules got tighter.
> 1 C: card "Why ALM now: deregulated rates · competition · volatility · customer options · tighter rules" [F3]


N017 · A customer option is a right to change timing: a borrower repays early when rates fall; a depositor breaks a fixed deposit when rates rise.
> 1 G: "embedded options" on card [F9]


N018 · ALM has three goals: steady earnings, a growing net worth, and every risk kept inside the Board's limits.
> 1 S: three-part objective badge "1. Stable NII / NIM · 2. Net worth (market value of equity) · 3. Risk within Board limits" [F4]

N018a · Net interest margin, NIM, is that net interest income as a share of the bank's average total assets.
> 1 N: "NIM = NII ÷ average total assets (D05 shows the earning-assets variant)"


N019 · To hit those goals, ALM runs two linked strands: price matching and liquidity matching.
> 1 N: "Price matching = yield > cost of funds" · 2 N: "Liquidity matching = maturity buckets & gaps" [F7]


N020 · Price matching protects your spread. Liquidity matching groups inflows and outflows by maturity so you meet cash obligations at reasonable cost.
> 1 G: both lines on board [F5, F7]

N020a · Liquidity risk itself comes in two forms. Funding liquidity risk is not finding the cash or collateral you need at a fair cost. Market liquidity risk is not being able to sell or close a position at the market price, because the market is too thin.
> 1 N: "Funding liquidity risk: can't raise cash at fair cost · market liquidity risk: can't sell at market price" [F6]


N021 · Notice how liquidity risk turns into interest rate risk. A deposit that matures must be replaced at whatever rate the market charges then.
> 1 S: arrow from "Liquidity gap" to "Refinance at market rate → Rate risk" [F10]


N022 · And remember one shock-absorber ratio: Economic Equity Ratio equals owners' funds divided by total assets.
> 1 C: card "Economic Equity Ratio = Owners' Funds ÷ Total Assets" [F15]

N022a · Owners' funds here means net worth, exactly as last class: capital, free reserves and share premium, less losses and intangibles, with no revaluation reserve and no provisions.
> 1 N: "Owners' funds = net worth · revaluation ✗ · provisions ✗" [F15]


N023 · A lower ratio means more borrowed money for every rupee of owners' money: a thinner cushion against shocks.
> 1 N: "Lower ratio → higher leverage" [F15]


N024 · Next, the gap. In any time bucket, gap equals rate sensitive assets minus rate sensitive liabilities: RSA minus RSL.
> 1 C: gap-sign card "Gap = RSA − RSL · Positive (RSA > RSL) · Negative (RSL > RSA)" [F11]

N024a · Rate sensitive means it matures, or its interest rate resets, inside that bucket.
> 1 N: "Rate sensitive = matures or reprices in the bucket"

N024b · A positive gap gains when rates rise; a negative gap gains when rates fall.
> 1 N: "+ gap gains as rates rise · − gap gains as rates fall" [F11]


N025 · Where does a fixed-rate loan sit in the interest rate sensitivity, or IRS, statement, the ladder of time buckets?
> 1 S: ladder "10 time buckets (1–28 days … over 15 years) + non-sensitive" [F13] · H: 4 s


N026 · In the bucket for its residual maturity, the time it has left. Items sit by time left or next rate reset, whichever comes first.
> 1 N: "Fixed-rate → residual maturity · Floating-rate → next repricing date" [F12]

N026a · Two bucket tables matter. The rate sensitivity statement starts with a one-to-twenty-eight-day bucket and runs up to over fifteen years, with a separate non-sensitive column.
> 1 S: bucket strip "IRS: 1–28 days … over 15 years + non-sensitive" [F13]

N026b · In the structural liquidity statement, the net cumulative negative mismatch, where cumulative cash outflows exceed cumulative inflows up to that bucket, may not cross five per cent of cumulative outflows for the next day, ten per cent for two to seven days, fifteen per cent for eight to fourteen days, and twenty per cent for fifteen to thirty days.
> 1 S: cap table "SLS negative mismatch caps: next day 5 % · 2–7 d 10 % · 8–14 d 15 % · 15–30 d 20 % of outflows" [F13]

N026c · These buckets came up in the December twenty twenty-six papers, so keep the two tables apart: the twenty-eight-day bucket belongs to rates, the four caps to liquidity.
> 1 C: card "Asked Dec 2026 · 28-day bucket = rates · 4 caps = liquidity"


N027 · Before Divya's squeeze gets its answer, three quick ones for you. One: does ALM look at only the deposit side, or both sides?
> 1 S: question card · H: 4 s


N028 · Both sides, plus income, expenses, and off-balance-sheet items. Two: if RSA exceeds RSL in a bucket, is the gap positive or negative?
> 1 N: "1. Both sides ✓" [F8] · H: 4 s


N029 · Positive, because assets exceed liabilities. Three: a five-year fixed-rate bond has two and a half years left. Which bucket?
> 1 N: "2. Positive gap ✓" [F11] · H: 4 s


N030 · Over one year and up to three years: the time it has left, since a fixed rate never resets.
> 1 N: "3. Over 1 yr to 3 yrs (time left) ✓" [F12, F13]


N031 · Hold the first line clearly: ALM runs both shelves together, protecting earnings and net worth, not just cash.
> 1 B: box ALM hub; completed notes dim to grey

## Chapter 2 · ALCO, treasury and derivatives in ALM

N032 · Quick bridge: a short deposit matures and must be replaced. What does its liquidity risk turn into?
> 1 S: chapter title "2 · ALCO, treasury and derivatives in ALM" · H: 4 s


N033 · Interest rate risk, because the new deposit costs whatever the market charges then.
> 1 N: "Liquidity gap → rate risk ✓" [F10]


N034 · Now back to Divya's squeeze: it was not her branch's job to catch a bank-wide rate move. Watching rate shifts for the whole bank belongs to Head Office.
> 1 N: "Not the branch: Head Office (ALCO & Treasury)"

N034a · RBI's asset liability management Directions of twenty twenty-five set four layers to do it.
> 1 S: four-tier tower: Board → RMC → ALCO → ALM Support Group [F16]


N035 · At the top sits the Board of Directors, holding overall responsibility, approving policies, setting risk tolerance, and reviewing them annually.
> 1 G: Board tier · 2 N: "Board: approves policies & limits; annual review" [F17]


N036 · Below the Board sits the Risk Management Committee: the chief executive and the heads of the credit, market and operational risk committees. It weighs liquidity risk and how it interacts with the other risks.
> 1 G: RMC tier [F18]


N037 · Third is ALCO, headed by the chief executive, the chairman and managing director, or an executive director.
> 1 G: ALCO tier · 2 M: node "ALCO" [F19]


N038 · Its members are the heads of investment, credit, treasury, international banking, risk, and economic research. Fourth, an ALM support group prepares the reports and forecasts that ALCO works from.
> 1 S: ALCO table between the two shelves; Support Group desk beside it [F19, F22]

N038a · Farhan's Mid-Office numbers from our treasury classes feed straight into this table.
> 1 S: Mid-Office report arrow into ALCO table


N039 · The Board and ALCO get mixed up easily. The Board approves policies and limits; ALCO carries out the strategy and decides the mix and pricing.
> 1 C: trap card "Wrong: ALCO approves policies · Right: Board approves, ALCO implements & decides pricing/mix" [F21]


N040 · ALCO keeps the bank inside the Board's limits and decides the desired maturity profile, funding mix, deposit and loan pricing, cash-flow projections, stress tests, meaning what-if checks for a bad day, and transfer pricing policy.
> 1 N: "ALCO decides: maturity/funding mix · pricing · stress tests · FTP policy" [F20]

N040a · ALCO's role is among the most asked points in this lesson: June twenty twenty-three, with a three-mark case, July twenty twenty-four several times, and December twenty twenty-four.
> 1 C: badge "ALCO asked: Jun 2023 (3-mark case) · Jul 2024 ×4 · Dec 2024"

N040b · Watch the swaps examiners set: Board approval passed off as ALCO's job, or credit and operational risk policies slipped into ALCO's list.
> 1 C: trap card "Board approves · ALCO decides · credit / op-risk policy ≠ ALCO" [F20]


N041 · One current rule on deposit pricing, from one October twenty twenty-six: banks publish their deposit rates on their website in advance.
> 1 C: card "From 1 Oct 2026: publish deposit rates in advance; bulk (₹3 cr+) by 10:00 am (grace 10:10 am)" [F23]


N042 · A bulk deposit is one of three crore rupees or more. Its rate must be online by ten in the morning, with ten minutes' grace.
> 1 N: "Uniform across branches · bulk differential may reflect LCR run-off" [F23, F24]

N042a · And the rate is the same at every branch for similar deposits that day: no bargaining.
> 1 N: "Uniform across branches · no negotiation" [F24]


N043 · Banks may also price bulk deposits by how fast they could run off, meaning leave the bank in a stress event, under the liquidity coverage ratio, LCR. So pricing reflects liquidity risk.
> 1 G: "LCR run-off" on board [F24]


N044 · Now meet Mr. Venkat, South Bank's treasury head. ALCO decides the strategy; Treasury runs the bank's central pool of funds and carries it out.
> 1 S: central Treasury fund pool linking shelves and markets · 2 M: node "Treasury" [F25]


N045 · Treasury holds the high quality liquid assets, HQLA, such as cash and unencumbered Government securities, carries out ALCO's decisions in Indian and foreign markets, gives market prices for pricing, and hedges only the mismatch left after natural offsets, where existing assets and liabilities already cancel each other out.
> 1 N: "Treasury: fund pool · executes ALCO · pricing input · hedges residual risk" [F25]

N045a · Treasury's core functions came as a theory question in December twenty twenty-six.
> 1 C: badge "Treasury functions: Dec 2026" [F25]


N046 · Should Mr. Venkat remove every maturity mismatch?
> 1 C: question "Eliminate every mismatch?" · H: 4 s


N047 · No. Earning on long loans from short deposits is how a bank makes money; the extra for lending longer is the term premium.
> 1 C: trap card "No perfect matching: term premium is bank income" [F14]

N047a · And if you lock the bank's net worth against every rate move, yearly earnings start to swing instead. So the bank chooses a balance.
> 1 N: "Some mismatch is the business; balance earnings vs net worth" [F14]


N048 · To hedge what is left beyond the limits, Treasury uses tools from our derivatives classes. One line each.
> 1 S: three derivative shields on Treasury pool [F26, F27]


N049 · An interest rate swap closes a repricing gap over many periods. A forward rate agreement, over the counter, hedges one future period; an interest rate future does the same on an exchange, in standard sizes.
> 1 N: "IRS → repricing gap · FRA/IRF → future gap · Currency swap → FX mismatch" [F26, F27]

N049b · For foreign-currency mismatches, a bank may use currency swaps, interest rate swaps, interest-rate caps and collars, meaning rate ceilings and bands, and forward rate agreements, under a policy top management approves, and the hedge may never be bigger or longer than what it covers.
> 1 N: "FC mismatch: currency swap · IRS · caps / collars · FRA · hedge ≤ underlying" [F27]

N049a · Careful with the initials: IRS here is the interest rate swap, while the IRS statement from earlier is the ladder of rate-sensitivity buckets.
> 1 C: "IRS = Interest Rate Swap (tool) · IRS statement = Interest Rate Sensitivity (ladder)"


N050 · Three quick ones before we open the policies. One: who heads ALCO?
> 1 S: question card · H: 4 s


N051 · The chief executive, the chairman and managing director, or an executive director. Two: by what time must bulk deposit rates go up each business day?
> 1 N: "1. CEO/CMD or ED ✓" [F19] · H: 4 s


N052 · By ten in the morning, with grace till ten past ten. Three: can a branch manager bargain a higher bulk rate for a big customer?
> 1 N: "2. 10:00 am (grace 10:10 am) ✓" [F23] · H: 4 s


N053 · No. Rates are uniform across branches for similar deposits on the same day.
> 1 N: "3. No negotiation; uniform ✓" [F24]


N054 · Keep the governance line sharp: the Board draws the walls, ALCO steers inside them, and Treasury executes and hedges what is left.
> 1 B: box governance flow; notes dim to grey

## Chapter 3 · The policy environment and market codes

N055 · Before the policy folders open: which tool hedges a foreign-currency mismatch on the balance sheet?
> 1 S: chapter title "3 · The policy environment and market codes" · H: 4 s


N056 · A currency swap. And every treasury and ALM action sits inside a written policy, never an ad hoc deal.
> 1 N: "Currency swap ✓" [F27] · 2 S: six policy folders on Board table · 3 M: node "Policies"


N057 · Most banks keep six written policies under one integrated risk policy: ALM, liquidity, investment, derivatives, foreign exchange and treasury, and transfer pricing.
> 1 N: "6 policies (bank framework): ALM · Liquidity · Investment · Derivatives · FX & Treasury · FTP" [F28a, F32]


N058 · One line on each. The ALM policy sets ALCO's role, risk measures, pricing rules, and limits on earnings and net worth at risk.
> 1 G: ALM folder [F28, F28a, F29]


N059 · The liquidity policy sets risk tolerance, funding mix, short-term mismatch caps, stress tests, and the contingency funding plan, a written plan for a cash crunch.
> 1 G: Liquidity folder [F29]


N060 · The Investment Policy covers objectives, permitted securities, dealing authority, issuer and duration limits, valuation, and half-yearly Board portfolio review.
> 1 G: Investment folder [F30]


N061 · The derivative policy sets risk appetite and permitted products. A new product needs the chief compliance and chief risk officers' sign-off, then the Board's approval.
> 1 G: Derivatives folder [F31]

N061a · The foreign exchange and treasury policy sets dealers' limits: positions held during the day and overnight, and the stop-loss, where a losing deal is cut.
> 1 G: FX & Treasury folder · N: "intra-day / overnight limits · stop-loss · valuation (Board-fixed; recall C01b, C07)" [F32]

N061b · Careful here. Credit risk and operational risk have their own Board policies, watched by the Board's Risk Management Committee.
> 1 C: trap card "Outside ALCO: credit risk policy ✗ · operational risk policy ✗" [F28a]

N061c · They are not ALCO's. ALCO looks after cash and interest rates.
> 1 B: strike "ALCO" on credit / operational folders [F28a]


N062 · The transfer pricing policy, decided by ALCO within the Board's risk tolerance, sets how money is priced between the bank's own units.
> 1 G: FTP folder [F28, F31] · H: 2 s


N063 · Who approves the main risk policies, and how often must the Board review them?
> 1 C: question "Who approves? Review cycle?" · H: 4 s


N064 · The Board or its committee approves them, and reviews liquidity and ALM policies at least annually.
> 1 N: "Board approves · Reviewed at least annually" [F17, F28]


N065 · Dealers also follow two market codes: FIMMDA's, the Fixed Income Money Market and Derivatives Association, for bonds and rupee derivatives.
> 1 S: two badges "FIMMDA Code (G-secs / IRDs)" · "FEDAI Code (FX Global Code)" [F33, F34]

N065a · And FEDAI's, the Foreign Exchange Dealers' Association of India, for foreign exchange.
> 1 G: FEDAI badge [F34]


N066 · Two quick ones on the folders. One: how often must the Board review the liquidity policy and the cash-crunch plan?
> 1 S: question card · H: 4 s


N067 · At least once a year. Two: whose code covers dealing in Government securities and rupee interest rate derivatives?
> 1 N: "1. At least annually ✓" [F17] · H: 4 s


N068 · FIMMDA's. FEDAI's code covers foreign exchange, built on the global code for foreign exchange markets.
> 1 N: "2. FIMMDA (debt/IRD) · FEDAI (FX) ✓" [F33, F34]


N069 · Keep the folder rule plain: six written policies approved at the top, reviewed every year, with FIMMDA and FEDAI codes beside them.
> 1 B: box six folders; notes dim to grey

## Chapter 4 · Transfer pricing and mixed-risk case

N070 · Now a bridge to the policies: a new over-the-counter derivative, a deal made directly between two parties, needs two senior officers to sign off first. Who gives final approval?
> 1 S: chapter title "4 · Transfer pricing and mixed-risk case" · H: 4 s


N071 · The Board of Directors. Now, how does South Bank measure Divya's branch fairly when rates move?
> 1 N: "Board approves new products ✓" [F31] · 2 M: node "FTP" · H: 3 s


N072 · The tool is funds transfer pricing, FTP. Treasury, on paper, buys deposits from branches and sells funds to lending units at internal rates.
> 1 S: Deposit unit → Treasury pool → Lending unit [F35]

N072a · Ownership sits at two levels: ALCO decides the transfer pricing policy, while Treasury runs it every day and sets the rates.
> 1 C: "FTP policy → ALCO (RBI ALM Directions para 26(7)) · daily rates → Treasury" [F35a]

N072b · In exam options you may see either; both are right at their level.
> 1 G: both lines

N072c · Transfer pricing itself was asked in December twenty twenty-five.
> 1 C: badge "FTP asked: Dec 2025"


N073 · Banks usually build the transfer rate from three parts: the market rate for that tenor, liquidity and hedging costs, and the cost of reserves.
> 1 C: card "Transfer rate = market rate + liquidity / hedging cost + reserve cost (CRR / SLR) · bank practice" [F36]

N073a · That reserve cost comes from CRR, the cash reserve ratio, and SLR, the statutory liquidity ratio: money that earns little or nothing.
> 1 N: "CRR · SLR"


N074 · Look at the big trap. After FTP, which risk stays with the lending branch, and which risks move to Treasury?
> 1 C: trap card "After FTP: who bears which risk?" · H: 4 s


N075 · Credit risk stays with the lending branch. Interest rate risk and liquidity risk move to Treasury.
> 1 N: "Branch = credit risk & franchise spread · Treasury = rate & liquidity risk" [F38]

N075a · Now Divya's squeeze. Each deposit and loan was priced against the transfer rate of the day it was booked, so its slice stays the same.
> 1 S: Divya's slices fixed; arrow of rate fall to Treasury slice

N075b · The rate fall lands on Treasury's slice, where the rate risk belongs. A loan repaid early simply stops earning her slice.
> 1 G: Treasury slice


N076 · Let us work one three-way split on South Bank's illustrative ten-crore-rupee book.
> 1 S: margin bar "Loan 10.10% · 5Y FTP 8.20% · 3Y FTP 7.60% · Deposit 6.80% (illustrative)" [F37]


N077 · Divya's deposit unit raises a three-year deposit at six point eight zero per cent. Treasury's three-year transfer rate is seven point six zero.
> 1 N: "Deposit unit: 7.60 − 6.80 ="


N078 · Press seven point six zero minus six point eight zero equals. Zero point eight zero per cent: eight lakh rupees a year on ten crore.
> 1 S: keys "7.60 − 6.80 = 0.80%" · "1000 × 0.80 % = ₹8.00 lakh"


N079 · The lending unit gives a five-year loan at ten point one zero per cent. Treasury's five-year transfer rate is eight point two zero.
> 1 N: "Lending unit: 10.10 − 8.20 ="


N080 · Press ten point one zero minus eight point two zero equals. One point nine zero per cent: nineteen lakh rupees a year.
> 1 S: keys "10.10 − 8.20 = 1.90%" · "1000 × 1.90 % = ₹19.00 lakh"


N081 · What stays with Treasury is the five-year transfer rate minus the three-year transfer rate.
> 1 N: "Treasury: 8.20 − 7.60 ="


N081a · Press eight point two zero minus seven point six zero equals. Zero point six zero per cent, or six lakh rupees a year.
> 1 S: keys "8.20 − 7.60 = 0.60%" · "1000 × 0.60 % = ₹6.00 lakh"


N082 · Check both ways. Add the three slices: zero point eight, plus one point nine, plus zero point six.
> 1 N: "0.80 + 1.90 + 0.60 = 3.30% (₹33 lakh)"


N082a · That equals three point three zero per cent, or thirty-three lakh rupees.
> 1 N: "0.80 + 1.90 + 0.60 = 3.30% (₹33 lakh)"


N083 · Direct check: loan rate ten point one zero minus deposit rate six point eight zero equals three point three zero per cent. Both match.
> 1 B: box "3.30% = ₹33.00 lakh ✓"

N083a · A slice can even be negative: if a branch pays more for a deposit than its transfer rate, that branch loses on it.
> 1 N: "Slice < 0 if deposit rate > transfer rate"


N084 · Now your turn. Five-year FTP rises to eight point four zero, and the loan is ten point two zero.
> 1 C: card "Your turn: Loan 10.20% · 5Y FTP 8.40% · 3Y FTP 7.60% · Deposit 6.80%"


N084a · Deposit stays six point eight zero, and three-year FTP stays seven point six zero. Find all three slices. Give the keys a go yourself before I go on.
> 1 C: card "Your turn: Loan 10.20% · 5Y FTP 8.40% · 3Y FTP 7.60% · Deposit 6.80%" · H: 12 s


N085 · Check your slices. Deposit unit: zero point eight zero. Lending unit: one point eight zero.
> 1 N: "Deposit 0.80% · Lending 1.80%"


N085a · Treasury: zero point eight zero. Total spread: three point four zero per cent.
> 1 N: "Deposit 0.80% · Lending 1.80% · Treasury 0.80% · Total 3.40% ✓"


N086 · Watch the common error: subtracting the three-year transfer rate from the five-year loan gives two point six zero and hides Treasury's mismatch spread.
> 1 C: error card "Don't do 10.20 − 7.60 = 2.60% (hides Treasury's 0.80% mismatch)"


N087 · Back to Divya's case. Rates fell, borrowers repaid five-year loans early, and three-year depositors stayed locked in. Which risks hit together?
> 1 S: mixed-risk dashboard "Rate cut + Prepayment + Locked high deposits" · H: 5 s


N088 · Three risks. First, the loan money comes back years early and must be lent again at lower rates: the borrower's option, and reinvestment risk.
> 1 N: "1. Embedded option → reinvestment risk" [F9]


N088a · Second, Treasury's cash plan is now wrong: liquidity risk. Third, old costly deposits against cheaper new loans squeeze the margin: interest rate risk.
> 1 N: "1. Embedded option → reinvestment risk · 2. Cash ladder changes → liquidity risk · 3. NIM squeeze → interest rate risk" [F9, F10]

N088b · When rates rise instead, the deposit side bites: replacing deposits costs more. That is refinancing risk.
> 1 N: "Rates up → refinancing risk (mirror)" [F10]


N089 · Hold the transfer-pricing rule in one line: the margin splits three ways, the branch keeps credit risk, and Treasury keeps rate and liquidity risk.
> 1 B: box three-way bar; notes dim to grey

## Close

N090 · Quick two-part check before our case study. One: who approves the Liquidity Policy, and who decides the Transfer Pricing Policy?
> 1 S: mixed check card · H: 6 s


N091 · The Board approves the Liquidity Policy; ALCO decides the Transfer Pricing Policy within Board risk tolerance.
> 1 N: "Board → Liquidity Policy · ALCO → FTP Policy ✓" [F17, F20]


N092 · Two: a fixed-rate deposit has four months left. Does it sit in the three-to-six-month bucket, or non-sensitive?
> 1 H: 3 s · H: 4 s

N093 · Over three to six months, by time left.
> 1 N: "3–6 months ✓" [F12]

N093a · Now one full case, the many-step kind the recent papers set. South Bank's quarterly ALCO pack, in crore rupees: paid-up capital four hundred, free reserves six hundred, revaluation reserve two hundred, total assets twelve thousand five hundred.
> 1 S: case board "South Bank ALCO pack (₹ cr): capital 400 · free res. 600 · reval. 200 · assets 12,500"

N093b · In the one-to-twenty-eight-day rate bucket, rate sensitive assets are thirty-two hundred and rate sensitive liabilities thirty-eight hundred. In the eight-to-fourteen-day liquidity bucket, cumulative inflows are sixteen hundred and forty and cumulative outflows two thousand.
> 1 S: case board adds "1–28 d: RSA 3,200 · RSL 3,800 · 8–14 d: inflows 1,640 · outflows 2,000"

N093c · And a fresh fifty-crore book: a two-year deposit at six point four zero per cent against a two-year transfer rate of seven point one zero, and a four-year loan at nine point seven five against a four-year transfer rate of seven point nine zero.
> 1 S: case board adds "₹50 cr book: deposit 6.40 vs FTP 7.10 · loan 9.75 vs FTP 7.90"

N093d · Step one: work out the economic equity ratio, watching the capital lines.
> 1 N: "Step 1: economic equity ratio?" · H: 8 s

N093e · Eight per cent. Net worth is four hundred plus six hundred, one thousand; the revaluation reserve stays out. One thousand, divide, twelve thousand five hundred, multiply, one hundred.
> 1 N: "(400 + 600) ÷ 12,500 × 100 = 8 % ✓ · reval. ✗" [F15]

N093f · Step two: what is the one-to-twenty-eight-day gap, and what happens to net interest income if rates rise?
> 1 N: "Step 2: 1–28 d gap? rates ↑ → NII?" · H: 6 s

N093g · Minus six hundred crore: thirty-two hundred minus thirty-eight hundred. A negative gap, so if rates rise, liabilities reprice up first and net interest income falls.
> 1 N: "3,200 − 3,800 = −600 · rates ↑ → NII ↓ ✓" [F11]

N093h · Step three: what is the eight-to-fourteen-day mismatch as a share of outflows, and is it inside the cap? Try it on the calculator; stop the video if you need longer.
> 1 N: "Step 3: 8–14 d mismatch % of outflows · within cap?" · H: 14 s

N093i · Minus three hundred and sixty crore, which is eighteen per cent of two thousand. The cap is fifteen per cent, three hundred crore, so South Bank is over by sixty crore and ALCO must act.
> 1 N: "−360 ÷ 2,000 = 18 % > 15 % (300) → breach by 60 ✓" [F13]

N093j · Step four: take that fifty-crore book, with deposit at six point four zero, loan at nine point seven five, and transfer prices of seven point one zero and seven point nine zero. Pause the video to work all three slices: split the margin three ways, in per cent and in lakh rupees a year.
> 1 N: "Step 4: three slices, % and ₹ lakh" · H: 14 s

N093k · Deposit unit: seven point one zero minus six point four zero, zero point seven zero per cent, thirty-five lakh. Lending unit: nine point seven five minus seven point nine zero, one point eight five per cent, ninety-two and a half lakh. Treasury: seven point nine zero minus seven point one zero, zero point eight zero per cent, forty lakh. Check it both ways: the three slices add to three point three five per cent, the same as nine point seven five minus six point four zero, and to one hundred sixty-seven and a half lakh.
> 1 N: "Deposit 0.70 % = 35 L · lending 1.85 % = 92.5 L · Treasury 0.80 % = 40 L · total 3.35 % = 167.5 L ✓" [F37] · 2 C: round title "Seven questions · paper forms"

N093l · Then seven questions, each in a form the papers use. One, three statements. Statement one: the Board approves the ALM policy and the overall risk tolerance. Statement two: ALCO decides product pricing and the funding mix. Statement three: ALCO approves the credit risk and operational risk policies. Which are correct?
> 1 N: "Q1: statements 1 · 2 · 3 — which correct?" · H: 6 s

N093m · One and two only. Credit and operational risk policies sit with the Board and its Risk Management Committee, not ALCO.
> 1 N: "1 and 2 only · credit / op-risk policy: Board + RMC" [F18, F20]

N093n · Two, an odd one out. Which is not a pillar of ALM: information systems, organisation, process, or credit rating migration?
> 1 N: "Q2: NOT a pillar?" · H: 4 s

N093o · Credit rating migration. The three pillars are information systems, organisation and process.
> 1 N: "Credit rating migration ✗ · pillars: MIS · organisation · process" [F2]

N093p · Three, no options. Cumulative outflows in the two-to-seven-day bucket are four thousand crore. What is the largest net cumulative negative mismatch allowed?
> 1 N: "Q3: 2–7 d outflows 4,000 → max negative mismatch?" · H: 6 s

N093q · Four hundred crore: ten per cent of four thousand.
> 1 N: "10 % × 4,000 = 400 ✓" [F13]

N093r · Four, no options. In the three-to-six-month bucket, rate sensitive assets are twenty-four fifty crore and liabilities twenty-one hundred. What is the gap, and does net interest income rise or fall if rates drop?
> 1 N: "Q4: RSA 2,450 · RSL 2,100 → gap? rates ↓ → NII?" · H: 8 s

N093s · Plus three hundred and fifty crore, and net interest income falls. With a positive gap, more assets than liabilities reprice down when rates drop.
> 1 N: "+350 · rates ↓ → NII ↓ ✓" [F11]

N093t · Five, a branch moment. A company treasurer offers five crore for a one-year deposit and asks the branch manager for a quarter per cent above the website rate. Can the manager agree?
> 1 N: "Q5: ₹5 cr deposit, +0.25 % asked → allowed?" · H: 4 s

N093u · No. Five crore is a bulk deposit, and from October twenty twenty-six its rate is the one published that morning, the same at every branch, with no negotiation.
> 1 N: "No: bulk (≥ ₹3 cr) · published rate · uniform · no negotiation" [F23, F24]

N093v · Six, three statements. One: Treasury removes every maturity mismatch. Two: Treasury may use an exchange-traded interest rate future to hedge a standard future rupee rate gap. Three: a foreign-currency hedge may be larger than the exposure. Which one is correct?
> 1 N: "Q6: which is correct?" · H: 6 s

N093w · Only two. Treasury hedges only what is left after natural offsets, and a foreign-currency hedge can never exceed the underlying.
> 1 N: "Only 2 ✓ · residual only · hedge ≤ underlying" [F25, F26, F27]

N093x · Seven. A three-year loan at nine point five zero per cent, three-year transfer rate seven point eight zero. What is the lending unit's spread, and which risk stays with the branch?
> 1 N: "Q7: loan 9.50 · FTP 7.80 → lending spread? risk kept?" · H: 6 s

N093y · One point seven zero per cent, and the credit risk stays with the branch. Rate and liquidity risk move to Treasury.
> 1 N: "1.70 % · credit risk stays with the branch" [F37, F38]

N093z · Now tell Divya, in a few words each, what the five parts of today's map do.
> 1 S: blank mind map with 5 empty slots · H: 5 s


N094 · Check your five: ALM's goals and why now, ALCO, Treasury, the six policies, and FTP.
> 1 M: all 5 nodes fill in clockwise


N095 · You can now explain ALM's role, separate the Board, ALCO and Treasury, list six policies and two codes, and split a margin three ways.
> 1 C: "You can now" card tied to D1.2, D1.3, C7.1, C7.2, C7.4, C7.5


N096 · One practice split before next time: a six per cent deposit and a nine point eight per cent loan.
> 1 C: homework card "Dep 6.00% · 3Y FTP 7.00% · 5Y FTP 7.50% · Loan 9.80%"


N096a · Use seven per cent for three-year FTP and seven point five per cent for five-year FTP, and bring the three slices next class.
> 1 C: homework card "Dep 6.00% · 3Y FTP 7.00% · 5Y FTP 7.50% · Loan 9.80%"


N097 · Next class moves to loan quality, tracing when a missed instalment turns an account into SMA, special mention account, and then NPA, non-performing asset.
> 1 S: preview card "Next: Standard → SMA → NPA"


N098 · Now you know who steers the shelves and how the margin is shared. Draw the three slices once, and we meet again on OfficerOS over loan accounts.
> 1 S: end card; mind map fades out