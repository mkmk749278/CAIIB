# TWIN_12: Policy rates and reserves: CRR, SLR, repo, LCR, NSFR: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_12.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A00
N059: When a bank deals with a customer, that's the merchant market. Merchant here means any customer, not only a trader. And the merchant rate is built on the interbank rate, with the bank's margin added.
N063: Keep this link in view: your counter rate is the interbank rate, plus a margin. Exam sums on a counter rate built from the interbank rate and margin came up in December twenty twenty-five and June twenty twenty-six. We'll use it to answer our customer.

### bfm/A02
N045: If it's late, it pays compensation at repo rate plus two percent. Automatically. The customer doesn't have to ask.
N059f: Step three, connect the RTGS rule on the board. Your branch sends those thirty-three lakh sixty-four thousand six hundred thirty-two rupees to Mr. Rao's account at another bank via RTGS, eligible because it's well above the two lakh rupee minimum. Suppose the receiving bank fails to credit him within thirty minutes or return the
N059g: First find the compensation rate: repo rate plus two percent gives six plus two, which is eight percent per annum. On your calculator, eight percent is times zero point zero eight: type three three six four six three two, times zero point zero eight, times three, divided by three six five, equals two thousand two hundred twelve 

### bfm/A03
N053b: Here is the branch desk for the day on the board. Interbank dollar is eighty-four point four zero zero zero, eighty-four point four four zero zero. The case also gives the RBI repo rate, six percent. The branch's margins: TT buying, point one zero percent off the bid; TT selling, point one zero percent on the ask; bill selling, 

### bfm/A15
N037: Second, the bank rates countries itself, at least yearly, never better than an international rating agency. Until then, it may use ECGC's seven grades.

### bfm/A17
N055: Watch the date trap. In June twenty twenty-six, RBI briefly lifted three-year NRE and FCNR B ceilings with CRR, SLR, and swap relief.

### bfm/A20
N074a: The December twenty twenty-three paper used this as the wrong statement in a which-is-incorrect question, hidden next to true points like the CRR and SLR exemption.
N099g: An IBC needs fifty million: fifty minus twenty-four is twenty-six million dollars more. And as a subsidiary it loses the IBU's CRR and SLR exemption: statutory reserves apply under the Banking Regulation Act and the RBI Act.

### bfm/AR
N067: Two traps here. A bank could once open only one IBU. That limit went away in July twenty twenty-three. And an IBU keeps no CRR or SLR, but on deposits of individuals it keeps three per cent, every day.  [Old vs New (16b) · Old 1-IBU limit gone (Jul 2023) · No RBI LOLR · Non-individual CRR/SLR exempt · RDRR 3%]

### bfm/B04
N088: It added buffers built up in good times and drawn down in bad ones, an extra buffer for systemically important banks, a large-exposures limit, and two liquidity ratios: LCR, the liquidity coverage ratio, requiring enough liquid assets to survive thirty days of stress, and NSFR, the net stable funding ratio, requiring stable long
N112: Four times three point two is twelve point eight crore, higher than nine, so the charge is twelve point eight crore; times twelve point five gives one hundred and sixty crore of risk-weighted assets. Eight: which of these is not part of Basel Three? A, a leverage ratio. B, the liquidity coverage ratio. C, Tier Three capital. D, 

### bfm/B05
N068: Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commi

### bfm/B11
N066a: Does the limit apply to everybody? Think of the biggest borrower in the country, the Government of India. If the twenty percent ceiling applied there, no bank could keep its SLR bonds. So exposures to the Government of India, the State Governments and the RBI stay outside. So do loans that the Government of India fully guarantee  [Outside the LEF: Government of India · States · RBI · loans fully guaranteed by the Government of India]

### bfm/B13b
N069: Forty-five percent, which is below the fifty percent reference benchmark, signalling a weaker stable funding base.
N074: Next class, we move to Basel Three's thirty-day survival test: the Liquidity Coverage Ratio and the April twenty twenty-six run-off changes.

### bfm/B14
N003: Basel Three answers with one ratio: the Liquidity Coverage Ratio, or LCR, where High-Quality Liquid Assets divided by thirty-day net cash outflows must be at least one hundred percent.
N004: Before we unpack LCR, let us briefly close last class's exercise: RBI's four cumulative negative mismatch caps are five, ten, fifteen, and twenty percent, while SLS Parts A one to A three go fortnightly within seven days, Part B monthly within fifteen, and Part C quarterly within twenty-one.
N008: Keep one core trap in view from the start: in the LCR denominator, you divide by net cash outflows after capping expected inflows at seventy-five percent of gross outflows, never by gross outflows and never using uncapped inflows.
N008a: LCR formula and thirty-day net outflow sums are regulars on the exam, showing up in December twenty twenty-three, December twenty twenty-four, and both twenty twenty-six sittings.
N015a: When a bank targets an LCR above one hundred percent, say one hundred and ten or one hundred and fifteen percent, multiply thirty-day net cash outflows by that LCR ratio to find the HQLA held.
N015b: For example, if thirty-day net cash outflows are six hundred crore and the bank maintains one hundred and fifteen percent LCR, multiply six hundred by one point one five to get six hundred and ninety crore of HQLA.
N015c: In the reverse case, when eligible HQLA falls below thirty-day net cash outflows, the rupee shortfall is net cash outflows minus HQLA, and the percentage shortfall is one hundred percent minus the LCR.
N015d: For instance, five hundred and seventy crore of HQLA against six hundred crore of net cash outflows gives an LCR of ninety-five percent, which is a thirty crore or five percentage-point shortfall.
N018c: Hold this line for the LCR frame: thirty calendar days, one hundred percent floor, unencumbered HQLA on top, and inflows capped at seventy-five percent of gross outflows.
N023: Watch the CRR trap closely: mandatory statutory CRR never counts. Only excess CRR sitting above the regulatory minimum enters Level one.
N024: RBI also lets banks count a carve-out of mandatory SLR government bonds inside Level one, measured against Net Demand and Time Liabilities, or NDTL, which is essentially the bank's total deposit base. First comes two percent of NDTL under the Marginal Standing Facility, or MSF, RBI's overnight emergency borrowing window.
N024a: Beside that sits sixteen percent of NDTL under FALLCR, the Facility to Avail Liquidity for Liquidity Coverage Ratio, bringing the combined SLR carve-out to eighteen percent of NDTL.
N025: Keep FALLCR's identity crystal clear: FALLCR is an SLR carve-out counted inside Level one HQLA, never a separate standalone borrowing window outside SLR.
N025b: In not-true or incorrect-statement questions on FALLCR, watch for distractors calling it a separate loan window outside SLR or swapping the sixteen percent FALLCR share with the two percent MSF share.
N027b: Under the standard Basel Three haircut table, Level one cash, excess CRR, and SDF take a zero percent haircut, Level two-A takes fifteen percent, and Level two-B takes fifty percent.
N034b: No. FALLCR is a sixteen percent SLR carve-out counted inside Level one HQLA.
N034d: Only two hundred crore of excess CRR. Mandatory CRR is excluded completely.
N034e: Keep this chant for HQLA tiers: only excess CRR plus eighteen percent SLR carve-out enter Level one; haircuts run zero, fifteen, fifty; Level two caps at forty percent and Level two-B at fifteen percent.
N051: However, any breach below one hundred percent must be reported immediately to RBI's Department of Supervision along with a restoration plan, and banks disclose their LCR in annual financial statements under RBI's prescribed format.
N052: Keep three classic exam traps side by side: first, only excess CRR counts as Level one HQLA, never mandatory CRR.
N055: When a bank actually draws liquidity under FALLCR, the borrowing cost is the LAF repo rate plus two hundred basis points, available for up to ninety days.
N058: One more April twenty twenty-six rule: if a non-callable fixed deposit is contractually pledged as collateral for a loan, treat it as callable for LCR.
N060: Commercial banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, maintain at least one hundred percent LCR daily at both solo and consolidated levels, and report it monthly.
N060b: A foreign currency is significant when aggregate liabilities in that currency equal five percent or more of the bank's total liabilities. For example, on one lakh crore of total liabilities, US dollar liabilities of five thousand crore trigger a separate US dollar LCR.
N062u: Keep this final chant for governance and traps: spend HQLA in stress but report immediately to RBI's Department of Supervision with a restoration plan, watch the five percent foreign-currency LCR trigger, and treat pledged non-callable FDs as callable.
N047k: Step one, Level one HQLA: South Bank holds one thousand crore cash, two thousand five hundred crore mandatory CRR, six hundred crore excess CRR, and two thousand four hundred crore excess SLR already adjusted for margin haircuts. Drop mandatory CRR completely, and Level one totals one thousand plus six hundred plus two thousand 
N047h: Step three: with six thousand crore of eligible HQLA and six thousand two hundred and fifty crore of net cash outflows, compute South Bank's LCR percentage and its rupee shortfall to reach one hundred percent.
N047i: Divide six thousand by six thousand two hundred and fifty and multiply by one hundred to get ninety-six percent LCR. Subtracting six thousand from six thousand two hundred and fifty gives a two hundred and fifty crore HQLA shortfall, or four percentage points below the one hundred percent floor.
N062j: One and two only. Statement three is false because only excess CRR enters Level one.
N062l: Option C is not true. FALLCR is priced at the LAF repo rate plus two hundred basis points, not one hundred.
N062o: Question five is a small case. A bank holds three thousand two hundred crore of Level one assets, one thousand two hundred crore of Level two-A bonds, and four hundred crore of Level two-B bonds, all before haircuts. Its thirty-day net cash outflows are four thousand crore. What is its LCR? Take your calculator, and pause the vi
N069a: Tiers and run-offs: only excess CRR plus eighteen percent SLR carve-out enter Level one, haircuts run zero, fifteen, fifty, Level two caps at forty and Level two-B at fifteen; April twenty twenty-six moves digital retail to seven point five and twelve point five and cuts non-financial entities to forty percent.
N070: Next class finishes liquidity and Module B with the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the Basel Three liquidity returns.

### bfm/B14b
N003: Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
N004: Before we open NSFR, let us close last class's exercise cleanly: from April twenty twenty-six, digital retail run-offs are seven point five and twelve point five percent, non-financial entities take forty percent, and Level two HQLA caps at forty percent overall with Level two-B capped at fifteen percent.
N005: Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.
N009: Start with the formula: Available Stable Funding, the sticky money your bank holds, divided by Required Stable Funding, the sticky funding your assets demand over one year, must reach at least one hundred percent.
N009a: The goal of NSFR is to keep a stable funding profile over a one-year horizon and reduce, never increase, over-reliance on short-term wholesale borrowing. Unlike CRR or SLR, NSFR is never expressed as a percentage of Demand and Time Liabilities, DTL, or NDTL.
N009b: The NSFR formula, its one hundred percent floor, and direct ASF-divided-by-RSF sums have shown up across December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five papers.
N010: Lock in the India effective date: after COVID nineteen deferrals from the original Basel twenty eighteen target and RBI's April twenty twenty and April twenty twenty-one dates, NSFR took effect in India on the first of October, twenty twenty-one.
N012: Now open the numerator: Available Stable Funding, or ASF, multiplies your capital and liabilities by stability weights over a one-year horizon.
N023: Walk up the RSF ladder in two halves. First, the low-weight liquid end: cash, total CRR including both mandatory and excess balances, and RBI claims under six months like overnight Standing Deposit Facility balances get zero percent RSF; unencumbered Level one bonds get five percent.
N024b: Zero percent. Unlike LCR, NSFR puts all CRR, both mandatory and excess, in the zero percent slab. Now step up to the lending half.
N029: That gives Available Stable Funding of two hundred plus four hundred and seventy-five plus one hundred and fifty plus zero, or eight hundred and twenty-five crore.
N032: Required Stable Funding totals zero plus ten plus three hundred and ninety plus two hundred plus ten, or six hundred and ten crore. Dividing eight hundred and twenty-five by six hundred and ten times one hundred gives one hundred and thirty-five point two five percent, safely above the one hundred percent floor.
N035n: Keep this chant for RSF: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
N035h: Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percen
N035i: One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point 
N040: Tool three tracks Available Unencumbered Assets in BLR three; tool four tracks LCR by Significant Currency, defined as five percent or more of total liabilities, in BLR four.
N043: Five returns are filed monthly within fifteen days of month-end: BLR one for LCR, BLR two for funding concentration, BLR four for currency LCR, BLR five for market tools, and BLR six for intraday liquidity.
N044: Only two returns are filed quarterly within twenty-one days of quarter-end: BLR three for available unencumbered assets and BLR seven for NSFR.
N048d: BLR three for available unencumbered assets and BLR seven for NSFR.
N059: Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.
N062g: Keep this final comparison chant: LCR guards thirty days with excess CRR only; NSFR guards one year with zero RSF on all CRR; SLS tracks ten percent overseas currency while BLR four tracks five percent of total liabilities.
N068b: One and three. Statement two is false because NSFR took effect in India on the first of October, twenty twenty-one.
N068k: Question six is a small case. A bank has six hundred crore of stable retail deposits and one hundred and forty crore of ten-month funding from companies. Its Required Stable Funding is seven hundred crore. What is its NSFR to two decimal places? Pause here if you'd like a little longer.
N069: First, NSFR runs over one year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year.
N069a: Second, RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
N069b: Third and fourth, BLR three and seven go quarterly in twenty-one days while the other five go monthly in fifteen, and keep the two pairs clear: excess CRR for thirty-day LCR versus all CRR for one-year NSFR, and ten percent overseas SLS versus five percent BLR four.

### bfm/BR
N059: Two ratios watch this. The LCR asks, can you live through thirty bad days? The NSFR asks, does your money stay with you for a year? Both must be at least one hundred per cent.
N059a: Both are one simple division. LCR: good liquid assets, divided by the net cash that goes out in thirty days. NSFR: the stable funding you have, divided by the stable funding you need. Then times one hundred.  [LCR = HQLA ÷ net outflows, 30 days · NSFR = available stable funding ÷ required stable funding · × 100]
N060: So the last sum of the day, the LCR. The bank has liquid assets of three hundred and sixty crore. In thirty days one thousand two hundred crore may go out, and one thousand crore should come in. Careful, there is a trap.
N064: And one pair to keep apart. The LCR counts only the cash with RBI that is more than the CRR. The NSFR looks at all of it.

### bfm/C01
N012a: Exam books group treasury products into four markets. Three are familiar: the forex market, the money market, and the securities market covering Statutory Liquidity Ratio or SLR bonds alongside non-SLR corporate bonds.  [Four markets: Forex · Money · Securities (SLR / non-SLR) · Global (ADR · GDR · ECB · trade credit)]
N018: Function one is statutory reserves: maintaining the Cash Reserve Ratio, or CRR, at three percent of Net Demand and Time Liabilities, or NDTL, which earns zero interest from RBI.
N019: Watch the daily minimum CRR dates closely. From mid-October twenty twenty-six, RBI raised the daily minimum to ninety-nine percent of required CRR.
N020: Alongside CRR, treasury maintains the Statutory Liquidity Ratio, or SLR, at eighteen percent of NDTL in cash, gold bullion, or unencumbered approved government securities.
N020b: Two of these returns have names that you should know. Form A goes to RBI every fortnight and is about the CRR. Form eight goes every month and is about the SLR. Both go online, on RBI's portal CIMS, with the digital signatures of two officers.  [Form A: fortnightly, CRR · Form VIII: monthly, SLR · CIMS portal · two digital signatures]
N032: Ninety percent of required CRR. If ninety-nine percent popped into your head, remember that higher floor ran only from mid-October to the end of November twenty twenty-six.
N101j: Question five, a mini-case. On Monday the forex desk buys dollars for settlement on Wednesday; the global desk arranges an ECB; and the securities desk buys Government securities for its SLR. Name the value date for the dollar deal, and the markets for the other two.  [Q5 · Mon → Wed dollar deal · ECB · G-secs for SLR: value date + markets?]

### bfm/C02
N041: Under Section forty-five U of the RBI Act, a repo is borrowing by selling securities with an agreement to repurchase them.
N043: Market repos follow RBI's November twenty twenty-five Repo Directions, which exclude RBI's own Liquidity Adjustment Facility, or LAF, and Marginal Standing Facility, or MSF, windows.
N046: Since eleven November twenty twenty-five, Municipal Debt Securities also qualify for market repo, with a minimum two percent haircut, meaning a two percent safety margin deducted from the bond's market value.
N052a: Collateralised borrowing came up in more than one shift of December twenty twenty-six as multi-step repo case blocks rather than single definitions.
N052b: Keep the sequence for those blocks clean: deduct the haircut first to get first-leg cash; compute interest as that cash times the repo rate times days over three hundred and sixty-five; then add interest back for the second-leg repurchase price.  [Repo: face − haircut = leg 1 · interest = leg 1 × rate × days ÷ 365 · leg 2 = leg 1 + interest]
N053b: Now the case block that came again and again in December twenty twenty-six. Deccan Bank gives Government bonds with a face value of ten crore. The clean price is ninety-nine rupees. The coupon is seven point two percent, and the last coupon was fifty days ago. Haircut two percent, repo rate six percent, ten days.
N053h: Two different years in one sum, that is the trap. Three hundred and sixty for the bond's own interest, three hundred and sixty-five for the repo.
N060: CBLO. Lock that secured rung in: market repo runs one day to one year on Delivery versus Payment, never against related-entity securities, Municipal bonds carry a minimum two percent haircut, and TREPS replaced CBLO.
N083: Minimum denomination is five lakh rupees, not one lakh. CDs are demat only, issued at a discount or on a fixed or floating rate, and bank CDs attract CRR and SLR.
N102: It sells outright. Keep that top shelf clean: rediscounting takes only genuine usance trade bills held by other banks, never accommodation or services bills and never as repo collateral, while RBI buys bonds in OMO to inject liquidity and sells to absorb it.
N102a: Now let us work one full Friday afternoon case at Deccan Bank's treasury, framed like the December twenty twenty-six repo case blocks. Deal one is a fourteen-day market repo, borrowing against one hundred and sixty crore rupees of CP at six point five zero percent with a one point five percent haircut.  [Case · Deccan Bank · repo ₹160 cr CP · 14 days · 6.50% · haircut 1.5% · call ₹180 cr @ 5.85% · 60-day CP @ ₹98.80]
N102d: Step two: compute the fourteen-day repo interest on that cash, and the second-leg repurchase price. Hit Stay on it a moment; stop me if you need longer.
N102t: Option C, one and three. Discounted or rediscounted bills can never be used as repo collateral.

### bfm/C02b
N001: Six forty-five on a Thursday evening at a Mumbai treasury desk. Dealer Raghav watches the overnight call-money screen climb to six point one five percent, fifteen basis points above RBI's six percent policy repo rate.
N014: In the middle lane sits the policy repo rate: six percent from four December twenty twenty-six.
N017: The ceiling is the Marginal Standing Facility, or MSF, at six point two five percent, which is also equal to the Bank Rate.
N021: SDF replaced fixed-rate reverse repo as the corridor floor in April twenty twenty-two, enabled by the twenty eighteen amendment to Section seventeen of the RBI Act.
N022: Note three crisp terms for SDF: a one-crore rupee minimum, no upper cap, and balances count toward SLR, the Statutory Liquidity Ratio, never toward CRR, the Cash Reserve Ratio.
N024: At the ceiling, MSF lets eligible banks borrow overnight by dipping up to two percent of their Net Demand and Time Liabilities, or NDTL, into their stipulated SLR.
N025: That NDTL is measured at the end of the second preceding fortnight, and dipping up to two percent needs no SLR default waiver.
N039: Keep the corridor in one clean line: SDF is the collateral-free floor at repo minus twenty-five, and MSF is the two-percent SLR ceiling at repo plus twenty-five.
N041: SDF, at five point seven five percent. Now suppose the call rate drifts away from repo all week. Here is how RBI steers it back.
N042: Older notes still call the fourteen-day Variable Rate Repo RBI's main liquidity operation.
N043: That was the twenty twenty framework. On thirty September twenty twenty-five, RBI discontinued fourteen-day Variable Rate Repo, VRR, and Variable Rate Reverse Repo, VRRR, as the main operation.
N046: Clear one more old trap: fixed-rate overnight repo capped at zero point two five percent of NDTL ended in February twenty twenty.
N051: Walk through a VRR auction step by step. RBI notifies fifty thousand crore rupees, and policy repo is six percent.
N054: Bank D, because six percent equals the repo rate. Now subtract the top two winners: fifty thousand minus twenty thousand minus eighteen thousand leaves twelve thousand crore.
N062a: Now let us work a linked desk case the way recent papers build one. A commercial bank in Mumbai is short of cash on a Friday evening. Its NDTL at the end of the second preceding fortnight is thirty-six thousand crore rupees. Repo is six percent, SDF five point seven five, and MSF six point two five.  [Case · NDTL ₹36,000 cr · repo 6.00 · SDF 5.75 · MSF 6.25]
N062b: That morning it bid five hundred crore rupees at six point zero five percent in a seven-day VRR auction. The cut-off was six point zero five, with forty percent pro-rata allotment at the cut-off. By evening the bank still needs nine hundred crore rupees overnight, and holds no SLR above the minimum.  [7-day VRR bid ₹500 cr @ 6.05 · cut-off 6.05 · 40% pro-rata · evening need ₹900 cr · no excess SLR]
N062e: Step two: what is the most it can borrow overnight under MSF by dipping into SLR, and how much of the nine hundred crore rupees remains uncovered? Give the keys a go yourself before I go on.
N062h: Seven hundred twenty crore is seventy-two thousand lakh. Key seventy-two thousand times zero point zero six two five, divided by three hundred sixty-five: twelve point three three lakh rupees. MSF is priced at six point two five percent; using the six percent repo distractor gives eleven point eight four lakh.
N093: On seven July twenty twenty-five, FBIL launched SORR, the Secured Overnight Rupee Rate, built from collateralised Basket Repo and triparty TREPS trades.

### bfm/C03
N024a: Watch one trap the examiner keeps planting: CMBs count for SLR, never for CRR. Cash Reserve Ratio is held only as cash with RBI, so any option calling CMBs eligible for CRR is wrong.
N031: Hold the bills in one clean line: T-Bills run ninety-one, one-eighty-two, and three-sixty-four days from ten thousand rupees, while CMBs run under ninety-one days for SLR with no non-competitive window.
N105: Next time, we put those SLR bills to work: how much CRR and SLR a bank must hold, and its ninety percent daily CRR floor.

### bfm/C04
N006: The Standing Deposit Facility, or SDF, twenty-five basis points below repo.
N022: Back to our whiteboard: thirteen items are excluded from both CRR and SLR under paragraph nineteen.  [13 Exclusions (Para 19 · out of both CRR & SLR)]
N027: Watch one sharp trap: corporate-bond repo is not exempt; only government-security repo is exempt.
N040: Legal basis: CRR sits in Section forty-two sub-section one of the RBI Act, while SLR sits in Section twenty-four of the Banking Regulation Act.
N041: In June twenty oh six, Parliament removed CRR's three to twenty percent band, leaving no statutory floor and no ceiling, and RBI stopped paying interest on CRR.
N042: In January twenty oh seven, Parliament removed SLR's twenty-five percent floor while keeping the forty percent statutory ceiling.
N043: Today CRR stands at three percent of NDTL, reduced in four twenty-five-basis-point steps completed by twenty-ninth November twenty twenty-five.
N044: Older classes still teach four percent CRR and alternate-Friday fortnights. Both rules changed in late twenty twenty-five.
N047: Now a dated trap. From sixteenth October twenty twenty-six, the daily minimum CRR rose to ninety-nine percent. From first December twenty twenty-six, it returned to ninety percent.
N049: Required CRR is one thousand two hundred crore rupees. Key one thousand two hundred times zero point nine zero for the daily floor: one thousand eighty crore rupees.
N050a: Watch two traps: papers print the repo rate beside CRR to bait the wrong rate, and daily shortfall is measured below the ninety percent floor while the fortnight average is measured against the full hundred percent.
N050b: Always read the stem first: if the question prints its own CRR or Bank Rate, use the printed figure; if it gives none, use today's three percent and six point two five percent.
N051: Day one penal interest is Bank Rate plus three percent. With Bank Rate at six point two five percent, that is nine point two five percent per annum.
N054: On Day two, penal interest jumps to Bank Rate plus five percent, eleven point two five percent. Key forty crore times zero point one one two five, divided by three hundred sixty-five: one lakh twenty-three thousand two hundred eighty-seven rupees sixty-seven paise.
N055: Common mistakes: using October's old five point seven five percent Bank Rate, or forgetting the jump to plus five percent.
N057: Second scoop: Statutory Liquidity Ratio, or SLR, is eighteen percent of NDTL daily.
N059: Watch two traps: branch cash and SDF count for SLR, never for CRR; mandatory CRR never counts for SLR, only excess CRR above the requirement does.
N063: Monthly Form Eight for SLR goes on CIMS before the twentieth of the next month. SLR default carries the exact same penal rates plus licence risk.
N069: SLR only. SDF balances are eligible for SLR in Form Eight, never for CRR in Form A.
N070: Hold the reserve rules in one line: CRR is three percent with a ninety percent daily floor, SLR is eighteen percent, and shortfalls cost nine point two five percent then eleven point two five percent.
N077a: On fourth December twenty twenty-six, the MPC raised the repo rate by fifty basis points to six percent. Five members voted for fifty basis points and one voted for twenty-five.
N078: That moved SDF to five point seven five percent, MSF and Bank Rate to six point two five percent, and the stance stayed calibrated tightening.
N081: Cutting CRR by one hundred basis points on two hundred lakh crore rupees of NDTL injects two lakh crore rupees of primary liquidity and lifts the multiplier.
N086: Bank Rate is six point two five percent, so Day one penal interest is nine point two five percent. Now let us run our five-part exam case.
N090: Part two: at three percent, required CRR is one thousand two hundred crore rupees, and the ninety percent daily floor is one thousand eighty crore rupees, branch cash excluded.
N092: Drop the four hundred crore rupees of encumbered securities and three hundred crore rupees of development-bank bonds. Eligible SLR totals seven thousand four hundred crore rupees, a two hundred crore surplus.
N093: Part four, an exam favourite: cost of SLR non-deployment. That two hundred crore surplus earns six point eight zero percent instead of nine point eight zero percent in loans.
N096f: Step three: CRR is three percent, SLR eighteen percent, repo six percent, and Bank Rate six point two five percent. Find required CRR, the daily floor, and required SLR. Stop the video here if you'd like to press the keys yourself.
N096g: Ignore the repo rate. Fifty-five thousand times zero point zero three is one thousand six hundred fifty crore; times zero point nine zero gives the floor, one thousand four hundred eighty-five crore; fifty-five thousand times zero point one eight gives nine thousand nine hundred crore rupees of SLR.
N096m: Now Bank Rate plus five percent, eleven point two five percent. Key fifty crore times zero point one one two five, divided by three hundred sixty-five: one lakh fifty-four thousand one hundred nine rupees fifty-nine paise. Add sixty-three thousand three hundred fifty-six rupees sixteen paise: two lakh seventeen thousand four hun
N098c: One and two. IBU liabilities are exempt from both CRR and SLR.
N098f: Question three, no options: adjusted NDTL is eighty thousand crore rupees, CRR three percent, repo six percent, and today's RBI balance two thousand one hundred crore rupees. What is the shortfall below the daily floor, in crore rupees? Take the time you need on the calculator, and pause me if it helps.  [Q3 · typed · NDTL ₹80,000 cr · CRR 3% · repo 6% · balance ₹2,100 cr]
N098g: Sixty crore rupees. Required CRR is two thousand four hundred crore, the ninety percent floor is two thousand one hundred sixty crore, and two thousand one hundred sixty minus two thousand one hundred is sixty. Repo plays no part.
N099: Back to Deccan Commercial Bank's liability whiteboard: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds before scooping out three percent CRR and eighteen percent SLR.
N100: Keep all four blocks together: NDTL exclusions and the lower-of-two infrastructure bond cap, CRR at three percent with a ninety percent daily floor, SLR at eighteen percent across cash, gold, and unencumbered sovereign securities, and the six-member MPC steering four percent CPI inflation and M-three.
N104: One practice sum before next time: on fifty thousand crore rupees of NDTL, compute required CRR, the ninety percent daily floor, and required SLR.

### bfm/C04b
N004: CRR is one thousand five hundred crore rupees, the ninety percent daily floor is one thousand three hundred fifty crore, and SLR is nine thousand crore rupees.
N028: If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent.
N030: Repo Rate today is six percent after the December policy. Add two percent to get eight percent.
N032: Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS.
N064: Note Clearcorp's six platforms in two groups. For bonds and money markets: NDS-OM for G-secs, NDS Call for call and notice money, TREPS for triparty repo, and CROMS for market repo. For forex and derivatives: FX-Clear for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS.
N098r: Three thousand two hundred rupees exactly. Repo plus two is eight percent: thirty-six lakh fifty thousand times zero point zero eight, times four, divided by three hundred sixty-five.

### bfm/C05
N005: Eighteen percent of NDTL, in cash, gold, excess CRR, Standing Deposit Facility or SDF balances parked overnight with RBI, or unencumbered approved securities.
N016c: Banks hold gilt-edged paper beyond their SLR minimum because it keeps the book safe and liquid, earns a steady coupon, and can be sold any day. June twenty twenty-six asked that directly.
N025: All transferable SLR Central G-secs qualify, plus fixed-coupon State Government Securities with up to fourteen years left and at least one thousand crore rupees outstanding.
N043: Keep the first block in one line: G-secs count for SLR, corporate and special bonds do not, everything sits in demat, and HFT lives inside FVTPL.
N112: All three pillars are now in place: the seven bond varieties and SLR rules, present-value and dirty-price calculations, and current yield, YTM, and the yield curve.

### bfm/C07b
N100u: One more limit people forget. Bonds that are not listed on an exchange may be at most ten percent of the bank's non-SLR investments, counted on last thirty-first March.  [Unlisted non-SLR: up to 10 % of total non-SLR, as on last 31 March]
N100b: During the year it sells four hundred fifty crore to RBI in market purchases, three hundred crore of a corporate bond after a downgrade, and five hundred twenty crore of G-secs to raise cash. It also gives four hundred crore of HTM bonds in a repo.
N100d: Two hundred thirty crore rupees. Five percent of the opening fifteen thousand crore is seven hundred fifty crore; the fifty thousand crore total book is a distractor. The RBI sale and downgrade sale are excluded, the repo is not a sale, so only five hundred twenty crore counts: seven fifty minus five twenty leaves two thirty.

### bfm/C09b
N084: FERR earns no interest, sits on top of CRR, does not count as high-quality liquid assets, and is reported daily.

### bfm/CR
N015: The floor is the Standing Deposit Facility, the SDF, at five point seven five per cent. There RBI takes our money, and gives no security for it. The ceiling is the Marginal Standing Facility, the MSF, at six point two five per cent. There we may go even with a part of our SLR bonds, up to two per cent of our deposits base, the N
N027: RBI now takes a penalty. It is the Bank Rate plus three per cent, that is nine point two five. What does this one day cost us? Count a year as three hundred and sixty-five days.
N028: Seventy-three crore, times nine point two five per cent, divided by three hundred and sixty-five. That is one lakh eighty-five thousand rupees. And if it happens again tomorrow, it is plus five per cent. Never use the repo rate here, take the Bank Rate.
N030: Not for the CRR, there only money with RBI counts. But for the SLR, which is eighteen per cent, yes.

### bfm/D01
N038a: Because Form A has no current versus non-current split, a company's current ratio, current assets over current liabilities, and liquid ratio, quick assets over current liabilities, are mainly for appraising a borrower. If an exam case still asks for them, just plug in the figures it gives. For a bank's own liquidity, the real no
N052: That includes CRR, the Cash Reserve Ratio: three per cent of NDTL kept with RBI, earning nothing. Balances above it are a ready buffer.
N053a: Past fourteen days, such lending leaves the call money line. A reverse repo, a short loan against bonds, with a bank for over fourteen days,
N056: Government Securities dominate Schedule eight because of the eighteen per cent SLR, and because they can be pledged in a repo, meaning short-term cash borrowing against bonds, for quick cash.
N063: Schedule six, cash and CRR balances, earns nothing, while Schedule nine, Advances, earns the most and carries the most credit risk.

### bfm/D06
N001: Bengaluru, South Bank's treasury floor, first week of December twenty twenty-six. RBI's Monetary Policy Committee has just raised the repo rate by half a per cent, to six per cent, and Mr. Venkat has two urgent questions on his screen.
N065: Cash kept with RBI as CRR earns nothing, and only the remaining ninety-seven rupees out of every hundred can be lent out, so the bank adds a negative carry: required CRR times the marginal cost of funds, divided by one minus CRR.
N073: Four external benchmarks are allowed: the repo rate, the three-month or six-month Treasury Bill yield, or another market rate published by FBIL, Financial Benchmarks India.
N080: Back to the opening question. Mrs. Lakshmi's home loan is the repo rate plus a spread of two point six five per cent, reset every quarter.
N081: Repo was five point five zero, so she paid eight point one five. Now repo is six: eight point six five per cent from her next reset, within three months.
N084: With CRR at three per cent, negative carry is three times six point six six four, divided by ninety-seven, which rounds to zero point two one.
N088: So repo-linked loans feel RBI's move within three months, while MCLR loans wait for their reset date.

### bfm/D07
N024: They cut the money locked away: SLR came down from thirty-eight and a half per cent, and CRR, the cash reserve ratio, from fifteen. Interest rates were freed, and prudential norms came in.
N033: After CRR, at least seventy-five per cent of its deposits go into Government securities of up to one year.

### abm/C01
N041: Yet by nineteen ninety-one, heavy statutory pre-emptions — high CRR and SLR lock-ups — along with administered interest rates and weak asset quality left banks strained.

### abm/C03
N014: In plain words, what is ANBC? Start with the bank's total loans in India, and subtract the bills rediscounted with RBI and approved institutions. That gives Net Bank Credit. Then make six adjustments: three things are added, and three are taken away. In an exam sum, ANBC is usually given to you.  [ANBC Formula (Para 6.1): Bank Credit in India (I) − Bills rediscounted with RBI/approved FIs (II) = Net Bank Credit (III) + Outstanding RIDF/eligible ]
N014a: In the newer papers you must do these adjustments yourself, so let us give them a meaning. Three things are added, because they already work like priority sector money. One, the deposits that the bank had to place with NABARD and similar institutions when it missed a target. Two, investments that count as priority sector. And th  [ADD: deposits with NABARD / SIDBI / NHB / MUDRA for shortfall + net PSLCs · investments that count as priority sector · non-SLR bonds held to maturity]
N014b: And three things are taken away, to give the bank some relief. One, loans made out of the bank's own long-term bonds for infrastructure and affordable housing. Two, loans made out of fresh NRI deposits that are free from CRR. And three, only in public sector banks, the special recapitalisation bonds issued by the Government to s  [SUBTRACT: exempt long-term infra / affordable housing bonds · advances from eligible FCNR(B) / NRE deposits · recapitalisation bonds (PSBs)]
N094: Step one: if your overall shortfall is less than five percentage points, you earn Bank Rate minus two percentage points.
N095: Step two: if your overall shortfall is five percentage points and above, but less than ten percentage points, you earn Bank Rate minus three percentage points.
N096: Step three: if your overall shortfall is ten percentage points and above, you earn Bank Rate minus four percentage points.
N097: And what if you met the overall forty per cent target, but missed only a sub-target such as Micro Enterprises or Weaker Sections? Then Bank Rate minus two percentage points applies.
N099: Assume the Bank Rate is six point five per cent, and the bank normally earns nine point five per cent on its regular loans.
N102: Since four percentage points is below five, the RIDF rate is Bank Rate minus two percentage points: six point five minus two equals four point five per cent.
N106: Prashanthi, the branch manager, places last year's figures on the table for Raghavendra and Sushma. Previous-year ANBC is five thousand crore rupees, and CEOBSE is five thousand four hundred crore rupees. Bank Rate is six point five per cent, and normal loan yield is ten point five per cent.  [Case Data: Prev-yr ANBC = ₹5,000 cr · CEOBSE = ₹5,400 cr · Bank Rate = 6.5% · Normal yield = 10.5% · City pop <10 lakh]
N117: Because six percentage points falls in the five-to-below-ten band, the RIDF deposit earns Bank Rate minus three percentage points: six point five minus three equals three point five per cent.
N124: Education up to twenty-five lakh, housing fifty-forty-five-thirty-five on both loan and cost, zero charges up to fifty thousand, and on PSLCs the risk stays with the seller while the certificate expires on thirty-first March.  [Anchor 3 & 4: Education ≤₹25L · Housing 50/45/35 (both loan & cost; no staff) · Zero charges ≤₹50,000 · PSLC: risk stays with seller, expires 31 March]

### abm/C03c
N016a: On which deposits is this CRR counted? Only on what the bank owes in India. Suppose Bhima Bank had a branch in London. The deposits there would not be counted.  [CRR is on liabilities in India · overseas branches are left out]
N023: Another wrong answer looks nearly right. Negative carry on CRR and SLR. Take away the second one. For SLR the bank buys Government bonds, and they pay interest. Only CRR earns nothing.  ['Negative carry on CRR and SLR' ✗ · only CRR]
N027: Step two, the milk he can't sell. CRR is three per cent. So of every hundred rupees the bank can lend only ninety-seven. These ninety-seven must also earn the cost of the other three.
N040: What may be used as this hook? RBI's repo rate. The yield of the Government's treasury bills, for three or for six months. Or another market rate that FBIL publishes, the company that calculates such rates in India.  [External benchmark: repo rate · 3-month or 6-month T-Bill yield · another FBIL rate]
N044: Sarang Pumps is a small enterprise. Its loan hangs on the repo rate outside, and it moves within three months. When RBI cuts the rate, she will be the first one to smile.
N048: And for one kind of loan, only one hook. The bank can't use the repo rate for your house loan, and treasury bills for the house loan of your neighbour.  [One benchmark inside one loan category]
N067: Draw it before you sleep. In the middle a wall with two hooks. On the left, inside the bank, MCLR with its four parts. On the right, outside, the repo rate and its friends. From both hangs a rope, and in the rope sits the risk of the customer.
N069: The external one. One year. And one hundred minus the CRR.  [External · 1 year · 100 − CRR]

### abm/C03d
N038: After that the clock turns against the shop. It owes interest, three times the Bank Rate, and the interest is added every month.  [Late: compound interest, monthly rests, 3 × Bank Rate]
N039: Let us count. The Bank Rate is six and a quarter per cent. Three times that is eighteen and three quarters in a year. Shobha's bill is ten lakh, and the shop is two months late.

### abm/C13
N037: Three more RBI rules on bill rediscounting come up often in banking exams, so pack them cleanly together.  [N: 'RBI Rediscounting & Repo Rules (3 quick rules)']

### abm/C25
N066e: And an unmatched credit? After three years, it goes into a Blocked Account as a bank liability, so it counts for the cash reserve ratio, CRR, and the statutory liquidity ratio, SLR.  [Nostro: unmatched credit, more than 3 years → Blocked Account, counted for CRR and SLR]

### abfm/A05
N002: Harsha is on page four when his phone rings. The RBI has changed the repo rate this morning. He looks at the phone, and then at page four. All the sums on it are built on the old rate.  [Page 4: built on last quarter's interest rate]

### abfm/D02
N071: Put fifty lakh into the capital redemption reserve.  [₹50 lakh → CRR]

### abfm/D08
N047: And the loan to the firm comes on easy terms. No collateral. Interest at most the repo rate. Five years, and in the first year you needn't pay back anything.  [SEED DEBT: unsecured · interest ≤ REPO RATE · ≤ 60 MONTHS · pause ≤ 12 MONTHS]

### brbl/A02
N007: What is it for? Section three gives two purposes: to manage the currency, and to carry on the business of banking. Do not look for the Monetary Policy Committee there, the six people who set the repo rate. Parliament added them much later, in a chapter of their own.  [s. 3 = establishment & incorporation (MPC is later, Chapter IIIF)]
N054: So the balance in the current account and the compulsory cash reserve earn nothing, Mubina tells Anasuya. Only the extra money that you place under the Standing Deposit Facility earns interest.  [Ordinary deposits / CRR = zero interest · SDF under s. 17(1A) = interest allowed]
N060: So much for the Governments. Now back to the banks, for one more term from the green side: the Bank Rate. The RBI must publish it. It is the standard rate at which the RBI is ready to buy or rediscount good bills of exchange and other short written promises to pay, called commercial paper.  [s. 49: Bank Rate = standard rate to buy or rediscount eligible bills / commercial paper]
N084: Only the first, since twenty nineteen. Bank chairmen belong to the Banking Regulation Act.  [True: (2) s. 45-IE NBFC supersession & (4) s. 19 prohibited · s. 49 Bank Rate ≠ Repo Rate]
N087: The rain over Puttur is only a drizzle now, and Anasuya has quietly crossed out one line in her budget, interest on the current account. Then she takes a one-rupee note from her purse and holds it to the light. Why is the Governor's signature not on this one? Mubina closes the brown book. That, she says, is where we begin next t  [Next (A02b): Bank notes, Minimum Reserve, Scheduled Banks & CRR]

### brbl/A02b
N032: That part is the Cash Reserve Ratio, CRR. You take your Net Demand and Time Liabilities, NDTL for short, which is mostly the money that you owe to your depositors. The RBI announces a percentage. And you keep that much with it in cash, as an average over the fortnight. This is section forty-two.  [s. 42(1): CRR = average daily cash balance with RBI (% of NDTL)]
N035: And today it is three per cent. If your notes say four, they are from before the four small cuts between September and November of twenty twenty-five.  [CRR today: 3.00% of NDTL · ✗ 4% (before the cuts of Sep–Nov 2025)]
N036: Now, the average is over the fortnight. Could Anasuya keep nothing for ten days and fill it up at the end? No. On every single day, at least ninety per cent of the required amount must be there.  [Daily minimum CRR = 90% w.e.f. 1 Dec 2026]
N043: Sometimes the RBI sees too much money coming in at once. Then it can ask for more, but only on what has grown after a certain date. This is the incremental CRR. It can go up to one hundred per cent of the growth, and not beyond that.  [s. 42(1A): Incremental CRR (I-CRR) up to 100% of excess DTL]
N044: One relief for Anasuya. Not everything that a bank owes is counted. Money that it borrowed from the RBI is left out. So is money from the big development institutions, like NABARD and SIDBI, the National Housing Bank and Exim Bank, and since twenty twenty-one also NaBFID, which finances infrastructure.  [Excluded from CRR DTL: borrowings from RBI, Exim, NHB, NABARD, SIDBI, NaBFID, DFIs]
N046: Nothing. Not one rupee. There was a small line in the Act that allowed interest, and Parliament removed it in two thousand six.  [Zero interest on mandatory CRR (s. 42(1B) omitted in 2006)]
N047: And if one fortnight we are short, asks Vikrant? Then the bank pays the RBI, says Mubina. And here the Bank Rate comes back, the rate at which the RBI is ready to buy or rediscount the eligible bills of a bank. The penalty is counted from it, and never from the repo rate.  [s. 42(3): CRR shortfall penalty linked to Bank Rate (NOT repo rate)]
N048: In the first fortnight, it is the Bank Rate plus three per cent. If the bank is short in the next one as well, it is the Bank Rate plus five. These are yearly rates. So you pay only for the days of the fortnight, out of three hundred and sixty-five.  [First fortnight: Bank Rate + 3% · Next succeeding fortnight: Bank Rate + 5%]
N049: Let us do the first one together. The Bank Rate today is six point two five per cent. A bank was short by fifty crore rupees, on average, in a fortnight of fifteen days, for the first time.  [Sum 2(a): Shortfall ₹50 cr · 15 days · Bank Rate 6.25% · 1st default?]
N053: The bank has an NDTL of ten thousand crore rupees. Raghavendra has left out four hundred crore that the bank borrowed from NaBFID. Tejas forgot one posting, so in this first fortnight of January the bank was short by twenty crore rupees on average, for the first time. And he is still looking for the provisional form.  [NDTL ₹10,000 cr (₹400 cr NaBFID loan left out) · short by ₹20 cr, 15 days, first time · Bank Rate 6.25%]
N055: No, Raghavendra is right. Money borrowed from the RBI and from institutions like NaBFID is not counted for the Cash Reserve Ratio.  [Raghavendra is right · loans from RBI / NABARD / SIDBI / NHB / Exim / NaBFID are left out [s. 42(1)]]
N073: Three per cent is seven hundred and twenty crore. Ninety per cent of that is six hundred and forty-eight crore. In November the daily floor was still ninety-nine per cent, and the answer would be different. So always look at the date in the question.  [CRR = ₹720 cr · Daily min (90%) = ₹648 cr]
N076: And the cash sheet: Second Schedule, three per cent on average, ninety per cent of that every day, one Form A in five days, no interest. And when you are short, the Bank Rate plus three, and then plus five.  [Branch 3: Second Schedule & CRR]

### brbl/A03
N042: That is the Statutory Liquidity Ratio, SLR. Think of a morning when a rumour runs through the town and everybody wants his money. Then a bank needs things that it can turn into cash at once: cash itself, gold, and approved securities. The RBI fixes how much. It can go up to forty per cent of the liabilities, and since two thousa  [s. 24(2A): SLR ceiling = 40% of DTL in India · No statutory floor (removed in 2007)]
N044: And if the bank is short? You know this ladder already, from the cash reserve. In the first fortnight, the Bank Rate plus three per cent. If it is still short on the last day of the next fortnight, the Bank Rate plus five. Old books say alternate Friday there. That went away with the new calendar.  [s. 24(4): 1st fortnight = Bank Rate + 3% · Next fortnight-end (eff. 15 Dec 2025) = Bank Rate + 5%]
N055: The treasury was short of its SLR at the end of three fortnights, one after another. And Ramnath has a last idea. Our Articles let the Board set aside any rule, he says, so let the Board set this one aside.  [3. 3 consecutive SLR misses · 4. AoA vs BR Act · 5. Private-company exemptions for a bank]
N061: Five per cent over the Bank Rate. And after the third, every director, manager or secretary who knew it and did it on purpose. In the words of the law, knowingly and wilfully.  [Q3. Bank Rate + 5% · Pay in 14 days · 3rd default: ₹500 + ₹500/fortnight-end for wilful officers]

### brbl/A05
N059: And Sanjay? Yesterday the RBI cancelled the licence of his bank. His chairman says three things. We appeal to the RBI's Central Board. We have forty-five days. And until then we go on keeping our CRR.  [Licence cancelled · chairman: 'RBI Central Board, 45 days, and we go on keeping CRR']

### brbl/A11
N048: It has four parts, and one paper asked which one does not belong there. What the new money costs, the marginal cost of funds. What the bank loses because it must keep cash with the RBI, the negative carry on CRR. What the bank itself costs to run, the operating cost. And a bit more for a longer time, the tenor premium.  [MCLR = 1. MARGINAL COST OF FUNDS · 2. negative carry on CRR · 3. OPERATING COSTS · 4. TENOR PREMIUM]
N053: The repo rate of the RBI, for example. Or the yield of Treasury Bills for three or six months. Or another benchmark that FBIL, Financial Benchmarks India Limited, publishes. For one kind of loan, the bank must take the same ruler for all.  [RBI REPO rate · 3-month or 6-month T-BILL yield · another FBIL benchmark · ONE benchmark for one loan category]

### brbl/A13
N023: So what is a money market instrument? Everything from call money to commercial paper, if it began with a life of not more than one year. How long it still has to run does not matter.  [MONEY MARKET INSTRUMENTS: call, notice, term, repo, reverse repo, CD, CP, usance bill … ORIGINAL maturity up to 1 YEAR]
N043: Whoever pays late pays interest on it, eight per cent above the Bank Rate. And any bank that fails to pay the premium three times in a row can have its registration cancelled, after one month's notice. If there is a dispute about it, the Central Government decides.  [Late premium: up to 8% ABOVE BANK RATE · 3 consecutive defaults + 1 month's notice → registration cancelled · dispute: Central Government]
N049: The corporation gets this money back from the bank later. Whoever is late with it pays two per cent above the repo rate. So there are two separate penalties—one for paying the premium late, and one for repaying the corporation late. Don't mix them up.  [Late PREMIUM: 8% above BANK RATE · late REPAYMENT of claims: 2% above REPO RATE]

### brbl/A15
N007: During the changeover in December twenty twenty-five, three extra days fell outside any fortnight. For these three days, banks had to keep the full cash reserve, calculated on the end of November.  [Changeover, 13 to 15 December 2025: at least 100% of the required CRR, on the NDTL of 28 November 2025]
N010: The first is the S-L-R. Every bank tells the RBI how much gold, cash and safe paper it had. Once a month, and at the latest twenty days after the month is over.  [SLR RETURN: monthly, within 20 DAYS after the month · position on the 15th and the last day]
N011: And the second is only for small banks which are not in the RBI's schedule. They keep a cash reserve as well, and they report it before the twentieth.  [NON-SCHEDULED bank, s. 18: cash reserve daily · monthly return before the 20TH]
N012: If this small bank holds too little cash reserve, it pays penal interest. Three per cent above the Bank Rate for the first day. And for every day after that, five.  [Shortfall: BANK RATE + 3% for the day · + 5% for each next day]
N013: And what if a scheduled bank is late with its cash reserve return? That is a hundred rupees for each day. It is a small sum, and an old one. And when the RBI asks for a penalty under this rule, the bank has fourteen days to pay it.  [Scheduled bank, s. 42: return not sent: ₹100 a DAY · payable within 14 DAYS of the notice]
N022: A question gave four things for this section. The S-L-R, the cash, the assets and liabilities, or the profit. Take the third.  [s. 27 monthly return = assets and liabilities (✗ SLR ✗ cash ✗ profit)]
N048: On one Tuesday and one Wednesday the cash reserve was too low. The Bank Rate is six point two five per cent. And in Murali's book the return on old accounts is noted for the thirty-first of March.  [Reserve short on Tuesday and Wednesday · Bank Rate 6.25% · Murali: old accounts → 31 March]

### brbl/A18
N037: Whoever keeps too little in their CRR account is not punished here, but in section forty-two itself. If it is the third fortnight in a row, a director who knew it pays five hundred rupees, and the RBI can forbid new deposits.  [CRR default: own rule in s. 42 (s. 58D) · 3rd fortnight in a row: ₹500 per officer · RBI may BAN new deposits]

### brbl/A25
N013: And one who takes deposits must keep a part of them in safe Government paper. The law says between five and twenty-five per cent, and the RBI decides how much.  [DEPOSIT-TAKING NBFC: s. 45-IB: approved securities 5% to 25% of deposits · shortfall: Bank Rate + 3%, later + 5%]

### brbl/A26
N003: Of a hundred rupees that came in, we had to put away more than half. The interest rates were ordered from above, a different one for each kind of loan. And if somebody never paid, we wrote down interest for him all the same, as if he'd paid.  [1991: more than half of deposits locked in CRR + SLR · interest rates fixed from above · bad loans hidden]
N008: Before that, the S-L-R alone, the money that must lie in safe papers, was over thirty-seven of every hundred rupees. By nineteen ninety-eight it was twenty-five. The cash at the RBI, the C-R-R, fell from sixteen and a half to nine and three quarters.  [SLR 37.4% → 25% · CRR 16.5% → 9.75% (by 1998)]
N020: In two thousand three the prime lending rate. In twenty ten the base rate. In twenty sixteen the marginal cost of funds based lending rate, the M-C-L-R, by what new money costs the bank. And in twenty nineteen the outside benchmark, mostly the repo rate.  [BPLR (2003) → BASE RATE (July 2010) → MCLR (April 2016) → EBLR, external benchmark (October 2019)]
N039: Around the repo rate there is a corridor. A quarter per cent below, banks can leave their money with the RBI. A quarter above, they get money overnight.  [CORRIDOR: SDF = repo − 0.25% (floor) · REPO · MSF = repo + 0.25% (ceiling)]
N048: But today hardly anybody lends without security any more. They take bonds as a pledge, by repo. So the call market has shrunk to a few per cent.  [Repo and TREPS (with collateral) grew → CALL market shrank (10% in 2019 → 2% in 2024)]
N049: And the stock exchanges? They once belonged to the brokers. Now they are companies, with better control and safer for the investor. Repo has grown past the call market. Stock exchanges are companies now. These two sentences came in one question, and both were right.  [Stock exchanges CORPORATISED: better governance, investor protection ✓ · repo pulled volumes from call market ✓]

### brbl/B09b
N050: The bank rate of the RBI, as it was at the beginning of the financial year.  [RBI BANK RATE at the beginning of the financial year · 60 + 30 days]

### brbl/C04
N044: A case, five marks. We go to Koppal. Neelamma builds wooden doors, she's a small enterprise, registered. On the fifth of March she delivers doors for one lakh to a builder. He writes that two are warped. On the fifteenth of March they've been changed. In the contract it says payment in sixty days. Dawood at Koppal Fort Bank expl  [Case · Koppal Fort Bank · Neelamma, small, registered · doors ₹1,00,000 · delivered 5 March, objection in writing, changed 15 March · contract: 60 day]
N069: Fifteen days if nothing's agreed, forty-five at the most. Three times the Bank Rate, compounded every month, and nobody may deduct it from his income. And the council of the State where the supplier is.

### ppb/A18
N023: And if her bank sleeps? Then it pays her for the delay, without being asked, the repo rate and two per cent more.  [Delay: automatic compensation = REPO RATE + 2 %]
N052: He has. Thirty minutes were allowed. For the rest his bank pays him the repo rate and two per cent, and he need not even ask.  [Automatic: repo + 2 %]

### ppb/A19
N040: Do not confuse this with a delayed deposit claim, where the bank pays the Bank Rate plus four per cent.  [Late DEPOSIT claim: Bank Rate + 4 % a year · late LOCKER claim: Rs 5,000 a day]

### ppb/A19c
N035: The bank must ask for its wage in time, within sixty days after the quarter. And if it asks for too much, it pays a penalty, the Bank Rate and two per cent.  [Claim within 60 DAYS of quarter end · wrong claim: Bank Rate + 2 %]

### ppb/B04
N020: The second is odd. Of every hundred rupees that we collect, some must lie at RBI, and RBI pays us nothing for them. That loss is counted too. It is called the negative carry on the cash reserve.  [2. NEGATIVE CARRY ON CRR = CRR × marginal cost ÷ (1 − CRR)]

### ppb/B07
N021: Most loans must follow a benchmark, the repo rate or the M-C-L-R. This one need not. The bank is free to set its own rate, usually one or two per cent above the deposit.  [EXEMPT from MCLR / external benchmark]

### ppb/B17b
N026: There is one more restriction, and it applies to every bill we have discounted. Banks lend each other money for a few days against security, that is a repo. But bills like this one may not be used as that security.  [Discounted bills: NO collateral for REPO]

### ppb/B19
N004: Gowri draws. Of every hundred rupees that people bring us, three must lie with RBI, without interest. That is the cash reserve ratio.  [Of DEPOSITS: CASH RESERVE RATIO (CRR) 3 %, kept with RBI, no interest (RBI Act s. 42)]
N005: Eighteen must lie in cash, gold, or government securities. That is the statutory liquidity ratio.  [STATUTORY LIQUIDITY RATIO (SLR) 18 %: cash, gold, government securities (Banking Regulation Act s. 24)]

### ppb/B19b
N031: If the shortfall is less than five percentage points, the bank gets two per cent below the Bank Rate.  [Shortfall under 5 percentage points: Bank Rate − 2 %]
N033: And what if the forty per cent target is reached, but agriculture falls short? Then the bank also earns two per cent below the Bank Rate on that shortfall.  [Total reached, only a SUB-TARGET missed: − 2 %]
N045: No. Two points of the sub-target are missing, and that costs too.  [Sub-target 18 % missed → deposit at Bank Rate − 2 %]

### ppb/B23b
N014: Take the Bank Rate of the Reserve Bank, times three.  [3 × BANK RATE (Section 16)]
N016: Let us feel it. Say the Bank Rate is six per cent, because that is easy to count. Three times six is eighteen per cent a year. That is one and a half per cent a month.  [Bank Rate 6 % (example) × 3 = 18 % a year = 1.5 % a month]
N022: Sixteen and a half per cent, three times the Bank Rate.  [5.5 × 3 = 16.5 %]
N072: Nagaveni explains it to Lalitamma at the door. If I write nothing, they have fifteen days. If I write something, forty-five, and never more. After that it costs them three times the Bank Rate, and the tax office gives them nothing back. If they fight, there is a council, and it is quick. And the bank should give me money for my 

### ppb/BR
N100: Forty-five. After that he pays three times the Bank Rate.  [45 DAYS · 3 × Bank Rate, compounded monthly]

### ppb/C06
N037: And if the bank at the other end delays the credit? Then it must pay interest at the repo rate plus two per cent.  [Delay by the receiving bank: REPO RATE + 2 %]

### rbwm/A04b
N009: And RBI does not leave this to us alone. Out of every hundred rupees that people have placed with us, three must lie with RBI. That is the cash reserve ratio, C-R-R.  [CRR: cash with RBI, 3 % of deposits and similar liabilities (NDTL), 31 Dec 2026]
N010: And what does RBI pay us for these three rupees? This is asked again and again. Nothing. Not one paisa.  [RBI pays NO INTEREST on CRR]
N014: The C-R-R. The other two bring interest. Call money is a loan between banks for one day.  [CRR · call money = overnight loan between banks]

### rbwm/B06c
N046: If it takes longer, and it is the bank's fault, it pays interest at RBI's Bank Rate plus four per cent a year.  [Late by the bank's fault → BANK RATE + 4 % a year]

### rbwm/B10b
N002: In his papers it says, the rate is repo plus two and a half per cent.
N016: The most common one is the repo rate. That is the rate at which RBI lends to banks. A committee of RBI decides it, and on the same day it is in every newspaper.  [REPO RATE: RBI lends to banks at it · public]
N023: Now RBI raises the repo rate to six and a quarter. The bank must reset the customer's rate at least once in three months.  [Repo 6.25 → reset at least once in 3 MONTHS]
N085: Suresh asks for the recipe. Repo plus two and a half, says Rahmath, and salt.  [Next: credit cards]

### rbwm/B14
N032: If it needs longer, it pays interest. The repo rate, plus two per cent.  [Late → REPO RATE + 2 % interest]
N087: Repo rate plus two per cent.  [Repo + 2 %]

### rbwm/B14b
N009: You still meet E-C-S in old exam questions: if a bank was late in settling, it had to pay a penalty of the RBI repo rate plus two per cent.  [Late credit: REPO RATE + 2 % (asked 4 times)]

### rbwm/D09
N052: If it pays late, it must also pay interest at two per cent above the RBI's Bank Rate.  [Late: interest at BANK RATE + 2 %]

### rbwm/D10
N055: If it has claimed too much, it pays penal interest, two per cent above the Bank Rate, that is RBI's own lending rate.  [Wrong claim: BANK RATE + 2 %]

### ieifs/A08
N056: If the bank is short by less than five percentage points, two are taken off the Bank Rate. From five to under ten, three. Ten or more, four.  [Short by under 5 points: −2 · 5 to under 10: −3 · 10 or more: −4 (percentage points)]
N060: And if the total is reached, but only one smaller target is missed, for example the weaker sections, it is always two points.  [Only a SUB-TARGET missed: Bank Rate −2]
N086: Four points.  [Bank Rate −4]

### ieifs/A16
N046: The first one, in nineteen ninety-one, took off the chains. Less CRR, less SLR. Banks may set their interest rates themselves. New private banks may open.  [COMMITTEE I, 1991, financial system: SLR and CRR down · free interest rates · new private and foreign banks]

### ieifs/B11
N001: Shh, they are just saying it. The little television at the tea stall is loud today, and all the drivers are standing in front of it. The repo rate goes up by half a per cent, to six per cent.  [JAIIB Indian Economy & Indian Financial System · Module B · May / June 2027 · Rules as on 31 December 2026]
N042: Now to the television again. The repo rate is what a bank pays when it borrows from the Reserve Bank for a short time. It is now six per cent.  [REPO RATE: 6.00% since 4 December 2026]
N054: So keep three things apart. The aim is stable prices. The target is four per cent. And the operating target they steer every day is the call rate.  [AIM: stable prices · TARGET: 4% CPI · DAILY: call rate near the repo rate]

### ieifs/B12
N004: Today we go up and down these three steps. Then we ask why one number appears twice, and what they are all good for.  [1. Repo 2. The lower step 3. The upper step 4. Bank Rate 5. What is it all for?]
N006: The interest that it pays for this is the repo rate. Since the fourth of December twenty twenty-six it is six per cent.  [REPO RATE: RBI lends to banks against government securities · 6.00%]
N010: There is a fixed reverse repo rate, three point three five per cent. It is very old, and nobody goes there any more. You will see at once why.  [FIXED REVERSE REPO RATE: 3.35%, hardly used now]
N013: Most of it runs through auctions today, for about seven days. Variable rate repo, if money is short. Variable rate reverse repo, if there is too much.  [VARIABLE RATE REPO (VRR) · VARIABLE RATE REVERSE REPO (VRRR): auctions]
N025: That is why we call it the floor. It has been the floor since April twenty twenty-two. Before, the fixed reverse repo was the floor, and now you know why nobody goes there.  [FLOOR since April 2022: SDF (old: fixed reverse repo)]
N026: And one small rule. Money in this deposit counts for the SLR, but never for the CRR. These two come tomorrow.  [SDF money counts for SLR, NOT for CRR]
N038: Between floor and ceiling is the corridor, half a per cent wide, with a quarter per cent below and a quarter per cent above the repo rate.  [CORRIDOR: 5.75 — 6.00 — 6.25 · width 0.50%]
N047: Now, why did six point two five appear twice? The second six point two five is the Bank Rate, the oldest rate of them all.  [BANK RATE: 6.25%]
N049: The rate at which the Reserve Bank buys such bills is the Bank Rate. It is in section forty-nine of the Reserve Bank of India Act.  [BANK RATE: RBI buys or rediscounts bills · SECTION 49, RBI ACT]
N053: And it is always as high as the marginal standing facility. So you never have to learn two numbers.  [BANK RATE = MSF rate]

### ieifs/B13
N003: Three must be in cash with the Reserve Bank, and eighteen in safe things that can be sold quickly.  [Rs 3: CRR · Rs 18: SLR]
N004: The three are the cash reserve ratio, CRR. The eighteen are the statutory liquidity ratio, SLR. Statutory means, the law wants it.  [CASH RESERVE RATIO (CRR) 3% · STATUTORY LIQUIDITY RATIO (SLR) 18%]
N005: They look like twins, and the exam loves to test the differences between them. So first each one alone, and then both side by side.  [1. Of what? 2. CRR 3. SLR 4. Side by side]
N013: First, let us take the cash reserve ratio, CRR. This money is not kept here in the strong room; it sits in our account with the Reserve Bank, in cash, and only in cash.  [CRR: CASH, in the account with the RBI]
N032: Money that a bank parks with the Reserve Bank overnight in the standing deposit facility, SDF, counts as well. But only here, never for the cash reserve.  [SDF balance: counts for SLR, not for CRR]
N047: Two shelves, one beside the other. Left CRR, right SLR. Let me go down once.  [CRR ↔ SLR]
N052: Statutory limits? For CRR, none; for SLR, an upper limit of forty per cent and no lower limit.  [NO limit ↔ MAXIMUM 40%]
N056: Put today's rates beside them, you know them from the last class. Repo six per cent. The floor, SDF, five point seven five. The marginal standing facility and the Bank Rate, six point two five. And the old fixed reverse repo rate, three point three five.  [REPO 6.00 · SDF 5.75 · MSF = BANK RATE 6.25 · fixed REVERSE REPO 3.35]
N057: Two of them touch today's ratio. In the marginal standing facility a scheduled commercial bank borrows overnight, and for that it may dip into its liquid bonds, up to two per cent of its deposits.  [MSF: overnight, SCHEDULED COMMERCIAL BANKS, dips into the SLR portfolio, up to 2% of NDTL]
N058: And in the standing deposit facility, which came in April twenty twenty-two, the bank gets no bonds as security. In a reverse repo it does.  [SDF: since 8 APRIL 2022, NO COLLATERAL · REVERSE REPO: with bonds]

### ieifs/B14
N004: We follow this road from the Reserve Bank to the brothers. Then we look at the big tools that move not the price of money, but the amount. And at the end, a storm in which all of them were used at once.  [1. From the repo rate to your loan 2. Tools for the AMOUNT of money 3. The crisis of 2008]
N008: Outside means, the bank cannot change it. It may be the repo rate, or the yield of treasury bills of three or six months.  [BENCHMARK: REPO RATE · 3-month or 6-month TREASURY BILL yield · another FBIL rate]
N014: The second is the negative carry on the cash reserve, the loss because three rupees of every hundred earn nothing at the Reserve Bank.  [2. NEGATIVE CARRY ON CRR]
N016: The exam slips in a fifth one, the statutory liquidity ratio, or the risk of the customer. Neither belongs to the four.  [TRAP: SLR and credit risk are NOT in it]
N052: So the Reserve Bank reversed course and eased liquidity. In a few months the repo rate went from nine to four point seven five.  [REPO RATE: 9% → 4.75%]
N053: The cash reserve ratio went from nine to five, and the statutory liquidity ratio went from twenty-five to twenty-four.  [CRR: 9% → 5% · SLR: 25% → 24%]

### ieifs/C02
N005: In nineteen ninety-one Indian banks were ill. Out of every hundred rupees in deposits, more than half was locked away by the government and the Reserve Bank.  [1991: more than HALF of deposits locked in CRR and SLR]
N008: Now, his prescriptions. First, give the banks their money back. The statutory liquidity ratio, SLR, should fall to twenty-five per cent. And the cash reserve ratio, CRR, to between three and five per cent.  [SLR → 25% · CRR → 3 to 5%]
N035: And in that same reform wave, to help RBI manage daily cash in the banking system, the Liquidity Adjustment Facility, using repo and reverse repo, started in June two thousand.  [LIQUIDITY ADJUSTMENT FACILITY: June 2000]

### ieifs/C05
N027: A scheduled bank keeps its cash reserve under section forty-two of the Reserve Bank of India Act, while a non-scheduled bank keeps it under section eighteen of the Banking Regulation Act.  [CASH RESERVE: section 42 RBI ACT ↔ section 18 BANKING REGULATION ACT]

### ieifs/C09
N029: For scheduled banks it is in section forty-two, and this number has been asked more than fifteen times.  [SECTION 42(1) of the RBI ACT: CRR]
N030: And its sister, the SLR, gold and government bonds in the bank's own hands? That is in the other law, section twenty-four of the Banking Regulation Act.  [SLR: SECTION 24 of the BANKING REGULATION ACT]
N032: A small bank that is not scheduled also keeps a cash reserve, under section eighteen of the Banking Regulation Act, not section eighteen of the Reserve Bank Act.  [Non-scheduled banks: Section 18, BR Act]
N033: How is it counted? As an average over a fortnight. Until twenty twenty-five the fortnight went from a Saturday to a Friday, and nobody could keep that in mind.  [CRR = daily AVERAGE over a FORTNIGHT]
N095: Seventeen may, nineteen may not. Twenty-two the notes, forty-two the cash reserve.  [17 MAY · 19 MAY NOT · 22 NOTES · 42 CRR]

### ieifs/C10
N004: Between twenty and thirty past questions are on this law as a whole, and thirty more on one single section of it. So let us walk through the warehouse, and answer Badri point by point.  [1. What is a bank? 2. Buying and owning 3. The board 4. The profit 5. SLR and nominees]
N061: Now the one with thirty questions, so stand still for a moment. Section twenty-four, the Statutory Liquidity Ratio, SLR.  [SECTION 24: STATUTORY LIQUIDITY RATIO (SLR)]

### ieifs/C21
N044: A part of our deposits lies there as cash reserve, CRR. Since December twenty twenty-five, banks calculate it in two fixed halves each month: from the first to the fifteenth, and from the sixteenth to the end.  [CASH RESERVE RATIO (CRR): average over 1st to 15th, 16th to month-end]
N045: You find that in section forty-two of the Reserve Bank Act.  [CRR: RBI ACT, section 42]

### ieifs/D01
N021: Another step came in twenty eighteen. For short loans against bonds there was a system called CBLO. In its place came TREPS, and the clearing corporation CCIL runs it.  [2018: CBLO → TREPS (TRI-PARTY REPO), run by CCIL]

### ieifs/D02
N004: These two questions sort everything that we do today. Without security there are three kinds, by the number of nights. With security it is a repo.  [WITHOUT SECURITY: call · notice · term — WITH SECURITY: repo, tri-party repo]
N083: One lakh crore in four parts, for up to three years. Its rate moved with the repo rate.  [Rs 1 LAKH CRORE in 4 parts · up to 3 YEARS · rate linked to the repo rate]

### ieifs/D13
N021: In two thousand came the Liquidity Adjustment Facility. That is the Reserve Bank's tool for repo and reverse repo.  [2000: LIQUIDITY ADJUSTMENT FACILITY (LAF)]

### ieifs/D38
N028: What such a loan costs in a year, with the interest and all fees, is called the annual percentage rate. It is not the repo rate of the Reserve Bank.  [ANNUAL PERCENTAGE RATE (APR): yearly cost of a loan, interest + FEES · not the repo rate]

### afm/A25b
N055: A credit that is open for more than three years goes to the blocked account.  [NOSTRO CREDIT > 3 YEARS → BLOCKED ACCOUNT, counts for CRR and SLR]

### afm/C11
N007: For example, the repo rate at which the Reserve Bank lends to banks, or the yield of short-term government treasury bills for three or six months.  [REPO RATE · 3-MONTH, 6-MONTH TREASURY BILL yield · other benchmarks of FBIL]
N011: The repo rate is six per cent now. If the spread for Sankari is four per cent, she pays ten.  [REPO 6% + SPREAD 4% = 10%]
N021: Four things go into it. What new money costs the bank. What it loses because its cash reserve ratio at the Reserve Bank earns nothing. Its operating costs. And a tenor premium for a longer loan.  [MCLR: 1. MARGINAL COST of funds · 2. NEGATIVE CARRY on CRR · 3. OPERATING COSTS · 4. TENOR PREMIUM]
