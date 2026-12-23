# B14b · NSFR and the liquidity monitoring tools — Class Script
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
Rule cut-off: 31 December 2026 (May/June 2027 exam).
* Status: LOCKED 2026-12-15 after Gemini past-question pass (pqB4, other session) and full content review `_batches/review_pastqB4.md`, review_pastqB4 fixes (H1: NDB funding < 1 y = 50 % ASF at any maturity, para 224(3); interdependent-assets line dropped; boundary block after the check; round repeats replaced). No length target.
full cue sheet [S/N/G/B/H | visual | F#].
|---|


---

## Warm-up & Homework Check (0:00 – 1:15)

N001 · Your bank just passed the thirty-day liquidity test, yet suppose funding markets stay tight for an entire year while you are funding ten-year home loans with three-month wholesale deposits.
> [S | Title card: "NSFR & Liquidity Monitoring Tools" + Rule Cut-off 31 Dec 2026 | —]


N002 · Can a bank clear the thirty-day Liquidity Coverage Ratio and still sit on a fragile one-year funding mismatch?
> [S | Homework checklist card: 1 Apr 2026 Run-offs & Level 2 Caps | —] · H: 4 s


N003 · Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
> [S | Reveal: 7.5% / 12.5% IMB, 40% Non-Fin | —]


N004 · Before we open NSFR, let us close last class's exercise cleanly: from April twenty twenty-six, digital retail run-offs are seven point five and twelve point five percent, non-financial entities take forty percent, and Level two HQLA caps at forty percent overall with Level two-B capped at fifteen percent.
> [S | Reveal: 40% L2 cap, 15% L2B cap | —]


N005 · Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.
> [B | Mind-map B branch 10: "NSFR, Monitoring Tools & BLR Returns" highlighted | —]

## Opening & Branch Moment (1:15 – 2:30)


N009 · Start with the formula: Available Stable Funding, the sticky money your bank holds, divided by Required Stable Funding, the sticky funding your assets demand over one year, must reach at least one hundred percent.
> [N | Minimum threshold: >= 100% | F1]

N009a · The goal of NSFR is to keep a stable funding profile over a one-year horizon and reduce, never increase, over-reliance on short-term wholesale borrowing. Unlike CRR or SLR, NSFR is never expressed as a percentage of Demand and Time Liabilities, DTL, or NDTL.
> 1 N: "NSFR: stable funding over 1 year · not a % of NDTL"

N009b · The NSFR formula, its one hundred percent floor, and direct ASF-divided-by-RSF sums have shown up across December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five papers.
> 1 C: badge "Asked: Dec 2023 · Dec 2024 · Jun 2025"

N009c · Watch two common traps: multi-statement questions flip reduce to increase on wholesale reliance or swap RSF for NDTL, while no-options numericals expect exact rounding to two decimal places.
> 1 C: trap card "Increase ✗ reduce ✓ · RSF ↔ NDTL swapped · 2 decimals"


N010 · Lock in the India effective date: after COVID nineteen deferrals from the original Basel twenty eighteen target and RBI's April twenty twenty and April twenty twenty-one dates, NSFR took effect in India on the first of October, twenty twenty-one.
> [N | Date Card: India Effective Date = 1 October 2021 (after COVID deferrals) | F2]

## Chapter 1 · NSFR Formula, Applicability & ASF Factors (2:30 – 6:00)

N011 · NSFR applies to Scheduled Commercial Banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, at both solo and consolidated levels, plus foreign bank branches operating in India.
> [S | Applicability Card: SCBs (excl. PBs, RRBs, LABs) Solo & Consolidated + Foreign Bank Branches | F3]


N012 · Now open the numerator: Available Stable Funding, or ASF, multiplies your capital and liabilities by stability weights over a one-year horizon.
> [S | ASF Scale: Liabilities & Capital weighted by stability over 1 year | F4–F5]


N013 · At the top, one hundred percent ASF goes to regulatory capital, excluding Tier two instruments maturing under one year, and to all liabilities with residual maturity of one year or more.
> [S | ASF 100% Tier: Regulatory Capital (excl. Tier 2 <1yr) + Liabilities >= 1yr | F4]


N014 · For deposits under one year, stable retail and Small Business Customer deposits get ninety-five percent ASF, while less stable retail and Small Business Customer deposits get ninety percent.
> [S | ASF 95% & 90% Tier: Retail/SBC Stable 95%, Less Stable 90% | F4]


N015 · Next is the fifty percent ASF slab: unsecured non-financial corporate funding under one year, operational deposits kept for clearing, custody, or cash management, sovereign or public-sector funding under one year, and other wholesale funds maturing between six months and one year.
> [S | ASF 50% Tier: Non-fin corp <1yr, Operational deposits, Sovereign/PSE <1yr, Other 6m–<1yr | F5]


N016 · At the bottom, zero percent ASF goes to funding under six months from financial institutions or RBI, as well as net derivative liabilities, meaning mark-to-market dues owed on swaps or forwards, because short-term market money can vanish quickly.
> [S | ASF 0% Tier: Financial Institutions / RBI <6m + Net Derivative Liabilities | F5]

N017 · Quick check: another bank places a nine-month wholesale deposit with you. Does it earn zero percent or fifty percent ASF?
> [H | Pause 3s — Check Q: "What ASF factor applies to a 9-month deposit from another bank?" | F5] · H: 4 s


N018 · Fifty percent, because its residual maturity sits between six months and one year.
> [N | Reveal: 50% (since maturity is 6 months to < 1 year) | F5]


N016a · Watch one sharp RBI carve-out on institutional borrowings: for banks, financial institutions, and RBI, ASF is zero percent under six months, fifty percent from six months to under one year, and one hundred percent at one year or more. However, refinance from India's five national development banks, NABARD, SIDBI, NHB, EXIM Bank, and NaBFID, earns fifty percent ASF for any maturity under one year, even below six months.
> 1 N: "Banks / FIs / RBI: < 6 m 0 % · 6–12 m 50 % · ≥ 1 y 100 % · NDBs (NABARD, SIDBI, NHB, EXIM, NaBFID) < 1 y: 50 %" [F5a]

N016b · That fifty percent weight on an eight-month NABARD refinance showed up in the December twenty twenty-four sitting.
> 1 C: badge "Asked: Dec 2024"

N016c · Examiners plant an eight-month inter-bank loan to test the six-month line, and a NABARD or SIDBI refinance to check whether you remember it earns fifty percent either way.
> 1 C: trap card "NABARD < 1 y = 50 % (any months) · inter-bank < 6 m = 0 %"


N019a · One quick check before we flip to assets: does a four-month inter-bank deposit earn fifty percent ASF or zero percent?
> [H | Ch1 Misconception Test (3s): "Does a 4-month inter-bank deposit get 50% ASF or 0% ASF?" | F5] · H: 4 s

N019b · Zero percent, because regular financial-institution funding under six months gets zero stable-funding credit.
> [N | Break Misconception: 0% ASF (financial institutions under 6 months get 0%) | F5]

N019c · Hold this chant for ASF: one-year horizon, one hundred percent floor, effective first October twenty twenty-one; ASF steps one hundred, ninety-five, ninety, fifty, zero, and national development banks under one year always get fifty.
> 1 N: "Hold this chant for ASF"


## Chapter 2 · RSF Factors & Off-Balance-Sheet Items (6:00 – 9:30)

N020 · Now flip the balance sheet to the denominator: Required Stable Funding, or RSF. Before we open the asset weights, from what date did NSFR take effect in India?
> [H | Recall Q from Ch1: "When did NSFR take effect in India?" | F2] · H: 4 s


N021 · First of October, twenty twenty-one.
> [N | Reveal: 1 October 2021 | F2]


N022 · Required Stable Funding looks at your assets: the harder an asset is to turn into cash over a year, the higher the RSF weight it demands.
> [S | RSF Scale: Assets weighted by illiquidity — Cash/CRR 0% to NPAs/Fixed Assets 100% | F6–F7]

N022a · Specifically, RSF is driven by both the liquidity characteristics and the residual maturity of a bank's on-balance-sheet assets and off-balance-sheet exposures, never by regulatory capital alone.
> 1 N: "RSF = liquidity + residual maturity of assets and off-balance sheet"

N022b · In incorrect-statement questions, watch for a distractor claiming RSF depends solely on regulatory capital without looking at asset liquidity or maturity.
> 1 C: trap card "RSF from capital alone ✗"


N023 · Walk up the RSF ladder in two halves. First, the low-weight liquid end: cash, total CRR including both mandatory and excess balances, and RBI claims under six months like overnight Standing Deposit Facility balances get zero percent RSF; unencumbered Level one bonds get five percent.
> [S | RSF 0% & 5%: Cash, Total CRR, RBI <6m = 0%; Unencumbered L1 = 5% | F6]


N024 · Short-term financial-institution loans under six months secured by Level one assets get ten percent RSF; Level two-A assets and other financial-institution loans under six months get fifteen percent.
> [S | RSF 10% & 15%: Level-1 FI loans <6m = 10%; Level 2A & other FI <6m = 15% | F6]

N024a · Quick breather on that liquid half before we climb to loans: does mandatory CRR take zero percent or five percent RSF?
> 1 N: "Quick breather on that liquid" · H: 4 s

N024b · Zero percent. Unlike LCR, NSFR puts all CRR, both mandatory and excess, in the zero percent slab. Now step up to the lending half.
> 1 N: "Zero percent Unlike LCR NSFR"


N025 · Level two-B assets, financial-institution loans of six months to under one year, and performing non-HQLA loans under one year get fifty percent; unencumbered loans of one year or more with risk weight up to thirty-five percent, like qualifying home loans, get sixty-five percent.
> [S | RSF 50% & 65%: Level 2B / non-HQLA <1yr = 50%; Mortgages/Loans >=1yr RW<=35% = 65% | F7]


N026 · Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbered for one year or more take one hundred percent.
> [S | RSF 85% & 100%: Performing >=1yr RW>35% / CCP margin / Gold = 85%; NPAs / Fixed Assets = 100% | F7]

N026a · Put one more item in that one hundred percent RSF bucket: all loans granted to other financial institutions with residual maturity of one year or more, such as an eighteen-month inter-bank or NBFC term loan, because long-term financial-sector lending is treated as illiquid structural exposure.
> 1 N: "Loans to FIs ≥ 1 year → 100 % RSF"

N026b · Spotting which assets carry a one hundred percent RSF weight, including one-year-plus loans to financial institutions, came up in the June twenty twenty-five paper.
> 1 C: badge "Asked: Jun 2025"

N026c · Keep the contrast sharp: a one-year-plus loan to a financial institution takes one hundred percent RSF, whereas a one-year-plus performing loan to a non-financial corporate takes eighty-five percent.
> 1 C: trap card "FI loan ≥ 1 y 100 % · corporate loan ≥ 1 y 85 %"


N027 · Do not miss off-balance-sheet exposures: irrevocable or conditionally revocable credit and liquidity facilities carry five percent RSF, while trade-finance guarantees and letters of credit carry three percent.
> [S | OBS RSF Card: Credit/Liquidity facilities = 5%; Trade-finance LCs/Guarantees = 3% | F8]

N027a · And a credit line that the bank may cancel at any time, without a reason? You might expect zero. Here it is five percent too.
> 1 C: trap card "Cancellable line = 0 ✗ · 5 % ✓ (NSFR)" [ALM25 para 238]

N027b · Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.
> 1 C: "100 % RSF: standard restructured loans with extra provision or risk weight · assets encumbered 1 year or more" [ALM25 para 237]

N027c · What if the asset is pledged for a shorter time? Below six months, you treat it as if it were free. From six months up to a year, it gets at least fifty percent.
> 1 S: a small ladder "pledged < 6 months: as free · 6 months to < 1 year: at least 50 % · 1 year or more: 100 %" [ALM25 para 235]

N028 · Just listen along to a quick worked sum so you see how both sides fit together, no calculator needed yet. On liabilities: two hundred crore capital at one hundred percent, five hundred crore stable retail deposits at ninety-five percent, three hundred crore corporate deposits at fifty percent, and one hundred crore short inter-bank debt at zero percent.
> [N | Worked Numerical: ASF ₹825 cr ÷ RSF ₹610 cr = 135.25% | F4–F8]

N029 · That gives Available Stable Funding of two hundred plus four hundred and seventy-five plus one hundred and fifty plus zero, or eight hundred and twenty-five crore.
> [N | Calc ASF: 200(100%) + 500(95%) + 300(50%) = 200 + 475 + 150 = ₹825 cr | F4–F5]


N030 · On assets: one hundred crore cash at zero percent, two hundred crore Level one bonds at five percent, and six hundred crore low-risk-weight mortgages at sixty-five percent.
> [N | Calc RSF Part 1: Cash ₹100(0%) + L1 ₹200(5%) + Mortgages ₹600(65%) | F6–F7]


N031 · Add two hundred crore fixed assets at one hundred percent, and two hundred crore committed credit lines at five percent.
> [N | Calc RSF Part 2: Fixed Assets ₹200(100%) + OBS Credit ₹200(5%) | F7–F8]


N032 · Required Stable Funding totals zero plus ten plus three hundred and ninety plus two hundred plus ten, or six hundred and ten crore. Dividing eight hundred and twenty-five by six hundred and ten times one hundred gives one hundred and thirty-five point two five percent, safely above the one hundred percent floor.
> [N | RSF Total = 0 + 10 + 390 + 200 + 10 = ₹610 cr -> NSFR = 825 ÷ 610 = 135.25% | F6–F8]


N033 · Quick check: does the five percent off-balance-sheet RSF factor belong to a committed credit line or a trade bank guarantee?
> 1 S: check "5 % RSF: credit line or guarantee?" · H: 4 s


N034 · The committed credit line. Trade guarantees and letters of credit carry three percent.
> 1 N: "Credit line 5 % · guarantees / LCs 3 %" [F8]


N035a · One more on RSF: what weight applies to unencumbered residential mortgages of one year or more with risk weight up to thirty-five percent?
> [H | Ch2 Check (3s): "What RSF factor applies to unencumbered residential mortgages >=1 yr with RW <= 35%?" | F7] · H: 4 s

N035b · Sixty-five percent RSF.
> [N | Answer: 65% RSF | F7]

N035n · Keep this chant for RSF: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
> 1 N: "Keep this chant for RSF"

N035c · Now let us work a full Coastal Bank case step by step. Grab a scratchpad or pause whenever you want; we will compute ASF first and RSF second.
> 1 C: title card "Case: Coastal Bank NSFR"

N035d · Step one, Coastal Bank's liabilities: four hundred and fifty crore of regulatory capital over one year, one thousand two hundred crore of less stable retail deposits under one year, a three hundred crore nine-month refinance from SIDBI, and two hundred and fifty crore of three-month inter-bank deposits.
> 1 S: "Capital 450 · retail 1,200 · SIDBI 9 m 300 · inter-bank 3 m 250"

N035f · Press it through yourself first, and pause me if you're mid-way. What is Coastal Bank's total Available Stable Funding in crore?
> 1 S: "Step 1: ASF?" · H: 16 s

N035g · One thousand six hundred and eighty crore. Capital gives four hundred and fifty; less stable retail is one thousand two hundred times zero point nine zero, or one thousand and eighty; nine-month SIDBI refinance is three hundred times zero point five zero, or one hundred and fifty; three-month inter-bank gets zero. Adding four hundred and fifty plus one thousand and eighty plus one hundred and fifty gives one thousand six hundred and eighty crore ASF.
> 1 N: "450 + 1,080 + 150 + 0 = 1,680"

N035h · Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percent RSF.
> 1 S: "Step 2: RSF?" · H: 5 s

N035o · Second, add a five hundred crore eighteen-month loan to an NBFC at one hundred percent RSF, and three hundred crore of off-balance-sheet trade letters of credit at three percent. Stay on it a moment; stop me if you need longer. What is total Required Stable Funding in crore?
> 1 N: "Second add a five hundred" · H: 18 s

N035i · One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point zero three, or nine. Adding twenty plus eight hundred and fifty plus five hundred plus nine gives one thousand three hundred and seventy-nine crore RSF.
> 1 N: "0 + 20 + 850 + 500 + 9 = 1,379"

N035j · Step three: divide one thousand six hundred and eighty crore ASF by one thousand three hundred and seventy-nine crore RSF and multiply by one hundred. What is Coastal Bank's NSFR to two decimal places, and does it comply?
> 1 S: "Step 3: NSFR?" · H: 12 s

N035k · One hundred and twenty-one point eight three percent, which complies comfortably with the one hundred percent floor.
> 1 N: "1,680 ÷ 1,379 = 121.83 % ✓"

N035l · Step four, stress twist: suppose Coastal Bank replaces four hundred crore of less stable retail deposits with four hundred crore of three-month inter-bank funding. What is the new NSFR and compliance status?
> 1 S: "Step 4: swap 400 retail for 3-month inter-bank" · H: 16 s

N035m · Ninety-five point seven two percent, breaching the floor with a fifty-nine crore shortfall. Replacing four hundred crore at ninety percent with zero percent loses four hundred times zero point nine zero, or three hundred and sixty crore of ASF, dropping ASF to one thousand three hundred and twenty crore. Dividing one thousand three hundred and twenty by one thousand three hundred and seventy-nine times one hundred gives ninety-five point seven two percent.
> 1 N: "1,320 ÷ 1,379 = 95.72 % ✗ · short 59"


## Chapter 3 · Five Monitoring Tools & Basel III Returns (BLR-1 to BLR-7) (9:30 – 13:15)

N036 · Now let us finish with RBI's five liquidity monitoring tools and seven Basel Three Liquidity Returns.
> [H | Recall Q from Ch2: "What RSF factor applies to Non-Performing Assets?" | F7]


N038 · Beyond LCR and NSFR, RBI prescribes five liquidity monitoring tools to spot funding stress early.
> [S | 5 Monitoring Tools Overview Card | F9]


N039 · Tool one is Contractual Maturity Mismatch through the Structural Liquidity Statement; tool two is Concentration of Funding above one percent of total liabilities, reported in Basel Three Liquidity Return two, or BLR two.
> [S | Tool 1 & 2: Contractual Maturity Mismatch (SLS) & Funding Concentration (BLR-2) | F9]


N040 · Tool three tracks Available Unencumbered Assets in BLR three; tool four tracks LCR by Significant Currency, defined as five percent or more of total liabilities, in BLR four.
> [S | Tool 3 & 4: Available Unencumbered Assets (BLR-3) & LCR by Significant Currency (BLR-4, >=5%) | F9–F10]


N041 · Tool five monitors market-related warning signals, such as equity prices and credit spreads, in BLR five.
> [S | Tool 5: Market-Related Monitoring Tools (BLR-5) | F9]


N042 · Now line up all seven Basel Three Liquidity Returns with their exact cycles and deadlines.
> [S | Full BLR-1 to BLR-7 Return Matrix | F11–F12]


N043 · Five returns are filed monthly within fifteen days of month-end: BLR one for LCR, BLR two for funding concentration, BLR four for currency LCR, BLR five for market tools, and BLR six for intraday liquidity.
> [S | Monthly (15 days): BLR-1 (LCR), BLR-2 (Conc), BLR-4 (FCY LCR), BLR-5 (Market), BLR-6 (Intraday) | F11]


N044 · Only two returns are filed quarterly within twenty-one days of quarter-end: BLR three for available unencumbered assets and BLR seven for NSFR.
> [S | Quarterly (21 days): BLR-3 (Unencumbered Assets) & BLR-7 (NSFR) | F12]

N044a · And what must the public see? The bank publishes its LCR for all four quarters in its yearly accounts, and its NSFR together with its results, or as a clear link on its website.
> 1 C: "Public disclosure: LCR of all four quarters · NSFR with the results, or by a link on the website" [FS Directions 2025]

N045 · That gives you the easiest shortcut on the exam: just remember the quarterly pair is three and seven, and every other BLR return runs monthly within fifteen days.
> [N | Light remark on BLR numbering | F11–F12]


N046 · Quick check: what share of total liabilities defines a significant currency in BLR four?
> [H | Pause 3s — Check Q: "What threshold defines a significant currency in BLR-4?" | F10] · H: 4 s


N047 · Five percent or more of aggregate liabilities.
> [N | Reveal: >= 5% of aggregate liabilities | F10]


N048a · Compare that with our earlier Structural Liquidity Statement class: do overseas SLS currency controls and BLR four use the exact same currency threshold?
> [H | Ch3 Misconception Test (3s): "Do SLS overseas controls and BLR-4 use the same currency threshold?" | F10] · H: 4 s

N048b · No. Overseas SLS uses ten percent of the consolidated overseas balance sheet, whereas BLR four uses five percent of total liabilities.
> [N | Break Misconception: No—10% of overseas balance sheet for SLS vs 5% of total liabilities for BLR-4 | F10]


N048c · And which two Basel Three Liquidity Returns are filed quarterly within twenty-one days?
> [H | Ch3 Check (3s): "Which two BLR returns are filed quarterly within 21 days?" | F12] · H: 4 s

N048d · BLR three for available unencumbered assets and BLR seven for NSFR.
> [N | Answer: BLR-3 (Unencumbered Assets) and BLR-7 (NSFR) | F12]

N048e · Carry this chant for returns: BLR three and seven go quarterly in twenty-one days; the other five go monthly in fifteen; BLR two flags one percent concentration and BLR four flags five percent foreign currency.
> 1 N: "Carry this chant for returns"


## Chapter 4 · Key Exam Traps & Interdependent Items (13:15 – 14:45)

N049 · Before our final Module B exam round, let us fill in what sits inside those individual BLR returns. First, which BLR return tracks intraday liquidity?
> [H | Recall Q from Ch3: "Which BLR return tracks Intraday Liquidity?" | F11] · H: 4 s


N050 · BLR six, filed monthly within fifteen days.
> [N | Reveal: BLR-6 (Monthly, 15 days) | F11]


N055 · Under BLR two, banks list every funding counterparty, instrument, or currency exceeding one percent of total liabilities, catching single-source rollover risk early.
> [S | Funding Concentration 1% Threshold | F9]


N056 · Under BLR three, available unencumbered assets are reported by currency and value after deducting central-bank safety haircuts, showing real borrowing headroom.
> [S | Unencumbered Assets Valuation | F9]


N057 · BLR five tracks market signals: the bank's own share price, funding rates on its long-term bonds and certificates of deposit, and any liquidity rule breach.
> [S | Market-Related Early Warning | F9]


N058 · BLR six captures daily intraday peak usage, start-of-day available intraday liquidity, time-specific obligations, and total payment throughput settled through RBI's Real Time Gross Settlement system, RTGS, and the Clearing Corporation of India, CCIL.
> [S | Intraday Liquidity BLR-6 | F11]


N059 · Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.
> [S | Why LCR and NSFR Work Together | F14]


N060 · Both ratios apply equally to foreign banks operating through branches in India, and genuine operational deposits for clearing, custody, and cash management earn fifty percent ASF rather than zero.
> [S | Foreign Bank Branches Applicability | F3]


N062 · All seven BLR returns are submitted through RBI's Centralised Information Management System, or CIMS, supervisory portal within fifteen days for monthly filings and twenty-one days for quarterly filings.
> [S | Quarterly Return Holiday Rule | F11–F12]

N062a · Three quick checks before our final exam round. First: what RSF factor applies to trade-finance letters of credit?
> [H | Question-back (3s): "What RSF factor applies to trade-finance letters of credit?" | F8] · H: 4 s

N062b · Three percent.
> [N | Answer: 3% | F8]


N062c · Second: what threshold triggers BLR two funding concentration reporting?
> [H | Ch4 End Pause Q1 (3s): "What threshold triggers BLR-2 Funding Concentration?" | F15] · H: 4 s

N062d · Any single counterparty, instrument, or currency exceeding one percent of total liabilities.
> [N | Answer: Counterparties, instruments, or currencies exceeding 1% of total liabilities | F15]


N062e · Third: under NSFR, does zero percent RSF apply to excess CRR only or total CRR?
> [H | Ch4 End Pause Q2 (3s): "Which CRR portion gets 0% RSF under NSFR?" | F6] · H: 4 s

N062f · Total CRR, covering both mandatory and excess balances.
> [N | Answer: Total CRR (both mandatory and excess) | F6]

N062g · Keep this final comparison chant: LCR guards thirty days with excess CRR only; NSFR guards one year with zero RSF on all CRR; SLS tracks ten percent overseas currency while BLR four tracks five percent of total liabilities.
> 1 N: "Keep this final comparison chant"


## Practice, Module B Wrap-up & Homework (14:45 – 16:30)


N068a · Now our final past-exam round of seven questions for Module B. Question one, three statements on NSFR. Statement one: it measures stable funding over a one-year horizon. Statement two: it was implemented in India from the first of April, twenty twenty-one. Statement three: its minimum requirement is one hundred percent. Which statements are correct?
> 1 C: title card "Past-exam round · Q1: which are incorrect?" · H: 10 s

N068b · One and three. Statement two is false because NSFR took effect in India on the first of October, twenty twenty-one.
> 1 N: "1 and 3 · 1 Oct 2021"

N068c · Question two: a bank borrows two hundred and forty crore from NHB with a residual maturity of seven months. What ASF factor applies, and how much ASF does it contribute?
> 1 S: "Q2: NHB 240, 7 months" · H: 10 s

N068d · Fifty percent ASF, contributing one hundred and twenty crore, because funding under one year from a national development bank like NHB always gets fifty percent.
> 1 N: "50 % → 120 cr"

N068e · Question three: which of these four assets does not attract a one hundred percent RSF factor: a non-performing loan, bank premises, a fifteen-month loan to another bank, or a two-year performing corporate loan at one hundred percent risk weight?
> 1 S: "Q3: NOT 100 % RSF?" · H: 10 s

N068f · The two-year performing corporate loan, which carries an eighty-five percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry one hundred percent.
> 1 N: "2-year performing corporate loan (85 %)"

N068g · Question four, no-options numerical: a bank reports Available Stable Funding of nine hundred and twenty crore and Required Stable Funding of eight hundred crore. What is its NSFR to two decimal places, and does it comply?
> 1 S: "Q4: ASF 920 · RSF 800" · H: 10 s

N068h · One hundred and fifteen point zero zero percent, compliant. Dividing nine hundred and twenty by eight hundred times one hundred gives one hundred and fifteen percent, well above the one hundred percent floor.
> 1 N: "115.00 % ✓"

N068i · Question five: what RSF factor applies to gold held by the bank, and what factor applies to a performing two-year retail loan at seventy-five percent risk weight?
> 1 S: "Q5: gold? 2-yr retail loan, 75 % RW?" · H: 6 s

N068j · Eighty-five percent for both.
> 1 N: "85 % · 85 %"

N068k · Question six is a small case. A bank has six hundred crore of stable retail deposits and one hundred and forty crore of ten-month funding from companies. Its Required Stable Funding is seven hundred crore. What is its NSFR to two decimal places? Pause here if you'd like a little longer.
> 1 S: "Q6: stable 600 · corporate 10 m 140 · RSF 700" · H: 16 s

N068l · Ninety-one point four three percent, non-compliant. Six hundred times zero point nine five is five hundred and seventy crore, plus one hundred and forty times zero point five zero is seventy crore, giving six hundred and forty crore ASF. Dividing six hundred and forty by seven hundred times one hundred equals ninety-one point four three percent.
> 1 N: "640 ÷ 700 = 91.43 % ✗"

N068m · Question seven, spot the false statement: Option A, BLR seven is quarterly; Option B, BLR six for intraday liquidity is monthly; Option C, BLR three for available unencumbered assets is monthly. Which option is not true?
> 1 S: "Q7: NOT true?" · H: 8 s

N068n · Option C is not true. BLR three is quarterly within twenty-one days, paired with BLR seven.
> 1 N: "C · BLR-3 quarterly"

N068o · Before we close Module B, four anchors go on the board: NSFR with its ASF steps, the RSF ladder, the returns calendar, and the two pairs to keep apart. Can you say each one before I do?
> 1 N: "Before we close Module B" · H: 8 s


N069 · First, NSFR runs over one year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year.
> [B | Mind-map B complete: All 10 branches. | —]

N069a · Second, RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
> 1 N: "Second RSF runs zero on"

N069b · Third and fourth, BLR three and seven go quarterly in twenty-one days while the other five go monthly in fifteen, and keep the two pairs clear: excess CRR for thirty-day LCR versus all CRR for one-year NSFR, and ten percent overseas SLS versus five percent BLR four.
> 1 N: "Third and fourth BLR three"


N070 · Every single topic of Module B is now complete, from risk fundamentals and Basel capital stacks through market, credit, operational, and liquidity risk, and our Module B revision class comes next to pull the whole map together with the high-yield traps.
> [S | Revision teaser card: Module B Revision + 15 Traps | —]


N071 · One short exercise to carry forward: write out the seven BLR returns with their cycles and deadlines on one clean index card.
> [S | Homework card | —]


N072 · That completes Module B from start to finish. Be genuinely proud of getting through it. Take a well-earned evening off; next time on OfficerOS, we pull the whole module together in the revision class.
> [S | Goodbye card | —]
