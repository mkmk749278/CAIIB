# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B14b · 2027-01-01 21:07 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "B14b",
 "title": "NSFR, monitoring tools and BLR returns",
 "line": "Calculate NSFR from ASF and RSF, and master the seven BLR returns.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "NSFR & monitoring tools", "arms": [ [ "NSFR basics & scope", [ "One-year horizon; minimum floor 100%", "Effective in India: 1 October 2021", "SCBs & foreign branches; excludes PB, RRB, LAB" ] ], [ "ASF (numerator)", [ "Steps: 100%, 95%, 90%, 50%, 0%", "National development banks <1y always 50%", "Regular bank/FI funding <6m gets 0%" ] ], [ "RSF (denominator)", [ "0% cash & all CRR; 5% Level 1", "65% low-RW home; 85% corporate & gold", "100% NPA & ≥1y FI loans; 5%/3% off-B/S" ] ], [ "7 BLR returns (CIMS)", [ "BLR-3 & BLR-7: quarterly within 21 days", "Other five BLRs: monthly within 15 days", "BLR-2 flags >1%; BLR-4 flags ≥5% currency" ] ] ] }
    }
   ]
  },
  {
   "t": "NSFR goal, floor and date",
   "at": 76,
   "b": [
    { "key": "**NSFR = Available Stable Funding (ASF) ÷ Required Stable Funding (RSF) ≥ 100%** over a **1-year horizon**."
    },
    { "p": "NSFR maintains a stable funding profile and **reduces** over-reliance on short-term wholesale borrowing. Effective in India: **1 October 2021** (Basel target 2018; COVID-19 pushed Apr 2020 and Apr 2021)."
    },
    { "p": "Applies to Scheduled Commercial Banks (**excluding Payments Banks, RRBs, Local Area Banks**) at solo & consolidated levels, plus **foreign bank branches in India**."
    },
    { "trap": "“NSFR is a percentage of NDTL, or started on 1 April 2021.” Wrong! It is **ASF ÷ RSF** (never NDTL), effective **1 October 2021**."
    }
   ]
  },
  {
   "t": "Available Stable Funding (ASF)",
   "at": 165,
   "b": [
    { "head": [ "ASF %", "Capital and liabilities" ], "row": [ [ "100%", "Regulatory capital (excl. Tier 2 < 1y); all liabilities with residual maturity ≥ 1y" ], [ "95%", "Stable retail and Small Business Customer (SBC) deposits (< 1y)" ], [ "90%", "Less stable retail and SBC deposits (< 1y)" ], [ "50%", "Non-financial corporates (< 1y), operational deposits (clearing/custody/cash), sovereign/PSU (< 1y), other wholesale 6m to < 1y" ], [ "0%", "Funding < 6m from banks, FIs, or RBI; net derivative liabilities" ] ]
    },
    { "key": "RBI carve-out: Refinance < 1y (even < 6m) from **NABARD, SIDBI, NHB, EXIM Bank, NaBFID** always earns **50% ASF**."
    },
    { "trap": "“4-month inter-bank gets 50%, or 5-month NABARD gets 0%.” Reversed! Regular bank/FI < 6m gets **0%**; national development banks < 1y get **50%**."
    }
   ]
  },
  {
   "t": "RSF: liquid half to loans",
   "at": 348,
   "b": [
    { "p": "RSF depends on **liquidity characteristics and residual maturity** of on- and off-balance-sheet items (never regulatory capital alone)."
    },
    { "head": [ "RSF %", "On-balance-sheet assets" ], "row": [ [ "0%", "Cash, **total CRR (mandatory + excess)**, RBI claims < 6m (e.g. overnight SDF)" ], [ "5%", "Unencumbered Level 1 bonds" ], [ "10% / 15%", "10%: FI loans < 6m secured by Level 1; 15%: Level 2A & other FI loans < 6m" ], [ "50%", "Level 2B, FI loans 6m to < 1y, performing non-HQLA loans < 1y" ], [ "65%", "Unencumbered loans ≥ 1y with risk weight ≤ 35% (qualifying home loans)" ], [ "85%", "Performing loans ≥ 1y with RW > 35% (corporate/retail), gold, non-HQLA ≥ 1y, CCP initial margin" ], [ "100%", "NPAs, fixed assets, encumbered ≥ 1y, restructured (extra prov/RW), **loans ≥ 1y to FIs**" ] ]
    },
    { "p": "Short encumbrance: < 6m treated as free; 6m to < 1y gets **≥ 50% RSF**."
    }
   ]
  },
  {
   "t": "Off-balance-sheet & quick sum",
   "at": 524,
   "b": [
    { "p": "Off-balance-sheet RSF: **5%** for irrevocable, conditionally revocable, AND **unconditionally cancellable** credit/liquidity lines; **3%** for trade-finance guarantees and LCs."
    },
    { "p": "Quick sum: ASF = 200 (100%) + 500 (95% = 475) + 300 (50% = 150) + 100 (0%) = **₹825 cr**. RSF = 100 cash (0%) + 200 L1 (5% = 10) + 600 mortgages (65% = 390) + 200 fixed (100%) + 200 credit lines (5% = 10) = **₹610 cr**."
    },
    { "calc": { "t": "NSFR percentage", "keys": [ "825", "÷", "610", "×", "100", "=" ], "a": "135.25%", "note": "Safely above the 100% floor." }
    },
    { "trap": "“A ≥1y NBFC/bank loan takes 85% RSF, or cancellable lines take 0%.” Wrong! FI loans ≥ 1y take **100%**; cancellable credit lines take **5%**."
    }
   ]
  },
  {
   "t": "One full case: Coastal Bank",
   "at": 700,
   "b": [
    { "steps": [ [ "Base ASF", "₹450 cr cap (100%) + ₹1,200 cr less stable retail (90% = 1,080) + ₹300 cr 9m SIDBI (50% = 150) + ₹250 cr 3m inter-bank (0%) = **₹1,680 cr**." ], [ "Base RSF", "₹180 cr total CRR (0%) + ₹400 cr L1 (5% = 20) + ₹1,000 cr 2y corp (85% = 850) + ₹500 cr 18m NBFC (100% = 500) + ₹300 cr trade LCs (3% = 9) = **₹1,379 cr**." ], [ "Base NSFR", "1,680 ÷ 1,379 × 100 = **121.83%** (compliant)." ], [ "Stress twist", "Swap ₹400 cr less stable retail (90%) for 3m inter-bank (0%): loses ₹360 cr ASF -> new ASF **₹1,320 cr**." ] ]
    },
    { "calc": { "t": "Stressed NSFR after deposit swap", "keys": [ "1320", "÷", "1379", "×", "100", "=" ], "a": "95.72%", "note": "Breaches 100% floor (₹59 crore shortfall)." }
    }
   ]
  },
  {
   "t": "Five tools and seven BLRs",
   "at": 963,
   "b": [
    { "p": "Five monitoring tools: (1) Contractual maturity mismatch (SLS), (2) Funding concentration **> 1%** of total liabilities (BLR-2), (3) Available unencumbered assets after haircuts (BLR-3), (4) LCR by significant currency **≥ 5%** of total liabilities (BLR-4), (5) Market signals, share price, bond/CD rates, breaches (BLR-5)."
    },
    { "head": [ "Filing cycle (CIMS portal)", "Basel III Liquidity Returns" ], "row": [ [ "Monthly (within 15 days)", "BLR-1 (LCR), BLR-2 (concentration > 1%), BLR-4 (currency LCR ≥ 5%), BLR-5 (market), BLR-6 (intraday RTGS/CCIL)" ], [ "Quarterly (within 21 days)", "**BLR-3** (unencumbered assets) and **BLR-7** (NSFR)" ] ]
    },
    { "p": "Public disclosure: 4-quarter LCR in annual accounts; NSFR with results or website link."
    }
   ]
  },
  {
   "t": "Two pairs exams love to mix",
   "at": 1205,
   "b": [
    { "sides": [ [ "CRR in LCR vs NSFR", "Excess vs Total CRR", "30-day **LCR** counts **excess CRR only**; 1-year **NSFR** gives **0% RSF to total CRR** (mandatory + excess)." ], [ "Significant currency", "10% vs 5%", "Overseas **SLS** tracks **≥ 10%** of overseas balance sheet; **BLR-4** tracks **≥ 5%** of total liabilities." ] ]
    },
    { "trap": "“BLR-3 is monthly, or BLR-4 uses 10%.” Wrong! The quarterly pair is **3 and 7** (21 days), and BLR-4 uses **5%** of total liabilities."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1312,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A bank borrows ₹240 crore from NHB for 7 months. What ASF factor and ASF amount apply?", "A bank has ₹600 cr stable retail deposits, ₹140 cr 10-month corporate funding, and ₹700 cr RSF. Find NSFR to 2 decimals.", "What RSF factor applies to gold held by a bank, and to a 2-year performing retail loan at 75% risk weight?", "A bank reports ASF ₹920 crore and RSF ₹800 crore. Find NSFR and compliance status.", "Which BLR return tracks intraday liquidity through RTGS and CCIL, and how often is it filed?", "What single-counterparty threshold triggers funding concentration reporting in BLR-2?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1312,
   "b": [
    { "ask": [ "**50% ASF; ₹120 crore.** Refinance < 1y from national development banks like NHB always gets 50% (240 × 50%).", "**91.43%, non-compliant.** ASF = (600 × 95% = 570) + (140 × 50% = 70) = ₹640 cr; 640 ÷ 700 × 100 = 91.43%.", "**85% for both.** Gold and performing loans ≥ 1y with risk weight > 35% both take 85% RSF.", "**115.00%, compliant.** 920 ÷ 800 × 100 = 115.00%, safely above the 100% floor.", "**BLR-6, monthly within 15 days** via RBI’s CIMS portal.", "**Exceeding 1% of total liabilities** (single counterparty, instrument, or currency)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1574,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "NSFR formula, horizon, floor?", "ASF ÷ RSF ≥ 100% over 1 year" ], [ "NSFR effective date in India?", "1 October 2021 (excludes PB, RRB, LAB)" ], [ "ASF for NABARD/SIDBI/NHB < 1y?", "50% even below 6 months (regular FI < 6m is 0%)" ], [ "RSF for mandatory + excess CRR?", "0% for total CRR (unlike LCR)" ], [ "RSF for ≥1y corporate vs FI loan?", "85% corporate (RW > 35%); 100% financial institution" ], [ "Off-B/S RSF: credit lines vs trade LC?", "5% credit lines (even cancellable); 3% trade LCs" ], [ "Which two BLRs are quarterly (21d)?", "BLR-3 (unencumbered assets) and BLR-7 (NSFR)" ], [ "BLR-2 vs BLR-4 thresholds?", "BLR-2: >1% funding; BLR-4: ≥5% significant currency" ], [ "April 2026 LCR digital retail run-off?", "7.5% / 12.5%; non-financial 40%; L2 cap 40%, L2B 15%" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Homework Check (0:00 – 1:15)
[0] Your bank just passed the thirty-day liquidity test, yet suppose funding markets stay tight for an entire year while you are funding ten-year home loans with three-month wholesale deposits.
[12] Can a bank clear the thirty-day Liquidity Coverage Ratio and still sit on a fragile one-year funding mismatch?
[23] Yes, easily. That is why Basel Three paired the thirty-day shield with a one-year structural ratio: the Net Stable Funding Ratio, or NSFR.
[35] Your run-off table from last class, please. Which rates changed in April twenty twenty-six, and what are the two caps on Level two HQLA?
[51] Digital retail deposits, seven point five and twelve point five percent. Non-financial entities, forty. And Level two at forty percent overall, with Level two-B at fifteen.
[63] Tonight finishes both liquidity and Module B with three pieces: the one-year Net Stable Funding Ratio, the five Basel monitoring tools, and the seven Basel Three Liquidity Returns.
## Opening & Branch Moment (1:15 – 2:30)
[76] Start with the formula: Available Stable Funding, the sticky money your bank holds, divided by Required Stable Funding, the sticky funding your assets demand over one year, must reach at least one hundred percent.
[89] The goal of NSFR is to keep a stable funding profile over a one-year horizon and reduce, never increase, over-reliance on short-term wholesale borrowing. Unlike CRR or SLR, NSFR is never expressed as a percentage of Demand and Time Liabilities, DTL, or NDTL.
[109] The NSFR formula, its one hundred percent floor, and direct ASF-divided-by-RSF sums have shown up across December twenty twenty-three, December twenty twenty-four, and June twenty twenty-five papers.
[123] Watch two common traps: multi-statement questions flip reduce to increase on wholesale reliance or swap RSF for NDTL, while no-options numericals expect exact rounding to two decimal places.
[137] One date the exam asks: NSFR took effect in India on the first of October, twenty twenty-one. Basel's target was twenty eighteen, and COVID nineteen pushed RBI's April twenty twenty and April twenty twenty-one dates further.
## Chapter 1 · NSFR Formula, Applicability & ASF Factors (2:30 – 6:00)
[151] NSFR applies to Scheduled Commercial Banks, excluding Payment Banks, Regional Rural Banks, and Local Area Banks, at both solo and consolidated levels, plus foreign bank branches operating in India.
[165] Now open the numerator: Available Stable Funding, or ASF, multiplies your capital and liabilities by stability weights over a one-year horizon.
[175] At the top, one hundred percent ASF goes to regulatory capital, excluding Tier two instruments maturing under one year, and to all liabilities with residual maturity of one year or more.
[188] For deposits under one year, stable retail and Small Business Customer deposits get ninety-five percent ASF, while less stable retail and Small Business Customer deposits get ninety percent.
[200] Next is the fifty percent ASF slab: unsecured non-financial corporate funding under one year, operational deposits kept for clearing, custody, or cash management, sovereign or public-sector funding under one year, and other wholesale funds maturing between six months and one year.
[218] At the bottom, zero percent ASF goes to funding under six months from financial institutions or RBI, as well as net derivative liabilities, meaning mark-to-market dues owed on swaps or forwards, because short-term market money can vanish quickly.
[234] Quick check: another bank places a nine-month wholesale deposit with you. Does it earn zero percent or fifty percent ASF?
[246] Fifty percent, because its residual maturity sits between six months and one year.
[252] Watch one sharp RBI carve-out on institutional borrowings: for banks, financial institutions, and RBI, ASF is zero percent under six months, fifty percent from six months to under one year, and one hundred percent at one year or more. However, refinance from India's five national development banks, NABARD, SIDBI, NHB, EXIM Bank, and NaBFID, earns fifty percent ASF for any maturity under one year, even below six months.
[282] December twenty twenty-four asked exactly that, an eight-month NABARD refinance at fifty percent.
[289] Examiners plant an eight-month inter-bank loan to test the six-month line, and a NABARD or SIDBI refinance to check whether you remember it earns fifty percent either way.
[299] One quick check before we flip to assets: does a four-month inter-bank deposit earn fifty percent ASF or zero percent?
[311] Zero percent, because regular financial-institution funding under six months gets zero stable-funding credit.
[317] One-year horizon, one hundred percent floor, effective first October twenty twenty-one. ASF steps one hundred, ninety-five, ninety, fifty, zero, and national development banks under one year always get fifty.
## Chapter 2 · RSF Factors & Off-Balance-Sheet Items (6:00 – 9:30)
[331] Now flip the balance sheet to the denominator: Required Stable Funding, or RSF. Before we open the asset weights, from what date did NSFR take effect in India?
[346] First of October, twenty twenty-one.
[348] Required Stable Funding looks at your assets: the harder an asset is to turn into cash over a year, the higher the RSF weight it demands.
[358] Specifically, RSF is driven by both the liquidity characteristics and the residual maturity of a bank's on-balance-sheet assets and off-balance-sheet exposures, never by regulatory capital alone.
[371] In incorrect-statement questions, watch for a distractor claiming RSF depends solely on regulatory capital without looking at asset liquidity or maturity.
[382] Walk up the RSF ladder in two halves. First, the low-weight liquid end: cash, total CRR including both mandatory and excess balances, and RBI claims under six months like overnight Standing Deposit Facility balances get zero percent RSF; unencumbered Level one bonds get five percent.
[403] Short-term financial-institution loans under six months secured by Level one assets get ten percent RSF; Level two-A assets and other financial-institution loans under six months get fifteen percent.
[416] Quick breather on that liquid half before we climb to loans: does mandatory CRR take zero percent or five percent RSF?
[429] Zero percent. Unlike LCR, NSFR puts all CRR, both mandatory and excess, in the zero percent slab. Now step up to the lending half.
[440] Fifty percent covers Level two-B assets, financial-institution loans of six months to under one year, and performing non-HQLA loans under one year. Next, sixty-five percent covers unencumbered loans of one year or more with risk weight up to thirty-five percent, like qualifying home loans.
[459] Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbered for one year or more take one hundred percent.
[485] Put one more item in that one hundred percent RSF bucket: all loans granted to other financial institutions with residual maturity of one year or more, such as an eighteen-month inter-bank or NBFC term loan, because long-term financial-sector lending is treated as illiquid structural exposure.
[503] June twenty twenty-five went through that one hundred percent list, one-year-plus loans to financial institutions included.
[511] Keep the contrast sharp: a one-year-plus loan to a financial institution takes one hundred percent RSF, whereas a one-year-plus performing loan to a non-financial corporate takes eighty-five percent.
[524] Do not miss off-balance-sheet exposures: irrevocable or conditionally revocable credit and liquidity facilities carry five percent RSF, while trade-finance guarantees and letters of credit carry three percent.
[538] And a credit line that the bank may cancel at any time, without a reason? You might expect zero. Here it is five percent too.
[547] Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.
[564] What if the asset is pledged for a shorter time? Below six months, you treat it as if it were free. From six months up to a year, it gets at least fifty percent.
[574] Just listen along to a quick worked sum so you see how both sides fit together, no calculator needed yet. On liabilities: two hundred crore capital at one hundred percent, five hundred crore stable retail deposits at ninety-five percent, three hundred crore corporate deposits at fifty percent, and one hundred crore short inter-bank debt at zero percent.
[596] That gives Available Stable Funding of two hundred plus four hundred and seventy-five plus one hundred and fifty plus zero, or eight hundred and twenty-five crore.
[607] On assets: one hundred crore cash at zero percent, two hundred crore Level one bonds at five percent, and six hundred crore low-risk-weight mortgages at sixty-five percent.
[619] Add two hundred crore fixed assets at one hundred percent, and two hundred crore committed credit lines at five percent.
[626] Required Stable Funding totals zero plus ten plus three hundred and ninety plus two hundred plus ten, or six hundred and ten crore. Dividing eight hundred and twenty-five by six hundred and ten times one hundred gives one hundred and thirty-five point two five percent, safely above the one hundred percent floor.
[648] Quick check: does the five percent off-balance-sheet RSF factor belong to a committed credit line or a trade bank guarantee?
[660] The committed credit line. Trade guarantees and letters of credit carry three percent.
[665] One more on RSF: what weight applies to unencumbered residential mortgages of one year or more with risk weight up to thirty-five percent?
[679] Sixty-five percent RSF.
[681] The RSF ladder once more: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
[700] Now let us work a full Coastal Bank case step by step. Grab a scratchpad or pause whenever you want; we will compute ASF first and RSF second.
[710] Step one, Coastal Bank's liabilities: four hundred and fifty crore of regulatory capital over one year, one thousand two hundred crore of less stable retail deposits under one year, a three hundred crore nine-month refinance from SIDBI, and two hundred and fifty crore of three-month inter-bank deposits.
[730] What is Coastal Bank's total Available Stable Funding in crore?
[751] One thousand six hundred and eighty crore. Capital gives four hundred and fifty; less stable retail is one thousand two hundred times zero point nine zero, or one thousand and eighty; nine-month SIDBI refinance is three hundred times zero point five zero, or one hundred and fifty; three-month inter-bank gets zero. Adding four hundred and fifty plus one thousand and eighty plus one hundred and fifty gives one thousand six hundred and eighty crore ASF.
[781] Step two, Coastal Bank's assets in two quick chunks. First, one hundred and eighty crore of total CRR at zero percent, four hundred crore of unencumbered Level one government securities at five percent, and one thousand crore of two-year performing corporate loans at one hundred percent risk weight, which take eighty-five percent RSF.
[807] Second, add a five hundred crore eighteen-month loan to an NBFC at one hundred percent RSF, and three hundred crore of off-balance-sheet trade letters of credit at three percent. What is total Required Stable Funding in crore?
[840] One thousand three hundred and seventy-nine crore. Total CRR is zero; Level one is four hundred times zero point zero five, or twenty; corporate loans are one thousand times zero point eight five, or eight hundred and fifty; the eighteen-month NBFC loan is five hundred; trade letters of credit are three hundred times zero point zero three, or nine. Adding twenty plus eight hundred and fifty plus five hundred plus nine gives one thousand three hundred and seventy-nine crore RSF.
[872] Step three: divide one thousand six hundred and eighty crore ASF by one thousand three hundred and seventy-nine crore RSF and multiply by one hundred. What is Coastal Bank's NSFR to two decimal places, and does it comply?
[899] One hundred and twenty-one point eight three percent, which complies comfortably with the one hundred percent floor.
[905] Step four, stress twist: suppose Coastal Bank replaces four hundred crore of less stable retail deposits with four hundred crore of three-month inter-bank funding. What is the new NSFR and compliance status?
[935] Ninety-five point seven two percent, breaching the floor with a fifty-nine crore shortfall. Replacing four hundred crore at ninety percent with zero percent loses four hundred times zero point nine zero, or three hundred and sixty crore of ASF, dropping ASF to one thousand three hundred and twenty crore. Dividing one thousand three hundred and twenty by one thousand three hundred and seventy-nine times one hundred gives ninety-five point seven two percent.
## Chapter 3 · Five Monitoring Tools & Basel III Returns (BLR-1 to BLR-7) (9:30 – 13:15)
[963] Now let us finish with RBI's five liquidity monitoring tools and seven Basel Three Liquidity Returns.
[970] Beyond LCR and NSFR, RBI prescribes five liquidity monitoring tools to spot funding stress early.
[978] Tool one is Contractual Maturity Mismatch through the Structural Liquidity Statement; tool two is Concentration of Funding above one percent of total liabilities, reported in Basel Three Liquidity Return two, or BLR two.
[993] Tool three tracks Available Unencumbered Assets in BLR three; tool four tracks LCR by Significant Currency, defined as five percent or more of total liabilities, in BLR four.
[1005] Tool five monitors market-related warning signals, such as equity prices and credit spreads, in BLR five.
[1013] Now line up all seven Basel Three Liquidity Returns with their exact cycles and deadlines.
[1018] Five returns are filed monthly within fifteen days of month-end: BLR one for LCR, BLR two for funding concentration, BLR four for currency LCR, BLR five for market tools, and BLR six for intraday liquidity.
[1036] Only two returns are filed quarterly within twenty-one days of quarter-end: BLR three for available unencumbered assets and BLR seven for NSFR.
[1047] And what must the public see? The bank publishes its LCR for all four quarters in its yearly accounts, and its NSFR together with its results, or as a clear link on its website.
[1059] That gives you the easiest shortcut on the exam: just remember the quarterly pair is three and seven, and every other BLR return runs monthly within fifteen days.
[1070] Quick check: what share of total liabilities defines a significant currency in BLR four?
[1081] Five percent or more of aggregate liabilities.
[1084] Compare that with our earlier Structural Liquidity Statement class: do overseas SLS currency controls and BLR four use the exact same currency threshold?
[1098] No. Overseas SLS uses ten percent of the consolidated overseas balance sheet, whereas BLR four uses five percent of total liabilities.
[1107] And which two Basel Three Liquidity Returns are filed quarterly within twenty-one days?
[1117] BLR three for available unencumbered assets and BLR seven for NSFR.
[1123] So BLR three and seven go quarterly in twenty-one days; the other five go monthly in fifteen. BLR two flags one percent concentration and BLR four flags five percent foreign currency.
## Chapter 4 · Key Exam Traps & Interdependent Items (13:15 – 14:45)
[1136] Before our final Module B exam round, let us fill in what sits inside those individual BLR returns. First, which BLR return tracks intraday liquidity?
[1151] BLR six, filed monthly within fifteen days.
[1155] Under BLR two, banks list every funding counterparty, instrument, or currency exceeding one percent of total liabilities, catching single-source rollover risk early.
[1166] Under BLR three, available unencumbered assets are reported by currency and value after deducting central-bank safety haircuts, showing real borrowing headroom.
[1177] BLR five tracks market signals: the bank's own share price, funding rates on its long-term bonds and certificates of deposit, and any liquidity rule breach.
[1187] BLR six captures daily intraday peak usage, start-of-day available intraday liquidity, time-specific obligations, and total payment throughput settled through RBI's Real Time Gross Settlement system, RTGS, and the Clearing Corporation of India, CCIL.
[1205] Step back and look at how the two Basel ratios lock together: LCR stops a thirty-day run with liquid assets, while NSFR stops a bank from funding long-term illiquid loans with fragile short-term wholesale borrowing over a full year.
[1221] Both ratios apply equally to foreign banks operating through branches in India, and genuine operational deposits for clearing, custody, and cash management earn fifty percent ASF rather than zero.
[1234] All seven BLR returns are submitted through RBI's Centralised Information Management System, or CIMS, supervisory portal within fifteen days for monthly filings and twenty-one days for quarterly filings.
[1248] Three quick checks before our final exam round. First: what RSF factor applies to trade-finance letters of credit?
[1260] Three percent.
[1261] Second: what threshold triggers BLR two funding concentration reporting?
[1270] Any single counterparty, instrument, or currency exceeding one percent of total liabilities.
[1277] Third: under NSFR, does zero percent RSF apply to excess CRR only or total CRR?
[1288] Total CRR, covering both mandatory and excess balances.
[1293] LCR guards thirty days with excess CRR only; NSFR guards one year with zero RSF on all CRR. SLS tracks ten percent overseas currency while BLR four tracks five percent of total liabilities. Two pairs, and the exam loves to mix them.
## Practice, Module B Wrap-up & Homework (14:45 – 16:30)
[1312] Now our final past-exam round of seven questions for Module B. Question one, three statements on NSFR. Statement one: it measures stable funding over a one-year horizon. Statement two: it was implemented in India from the first of April, twenty twenty-one. Statement three: its minimum requirement is one hundred percent. Which statements are correct?
[1349] One and three. Statement two is false because NSFR took effect in India on the first of October, twenty twenty-one.
[1357] Question two: a bank borrows two hundred and forty crore from NHB with a residual maturity of seven months. What ASF factor applies, and how much ASF does it contribute?
[1379] Fifty percent ASF, contributing one hundred and twenty crore, because funding under one year from a national development bank like NHB always gets fifty percent.
[1390] Question three: which of these four assets does not attract a one hundred percent RSF factor: a non-performing loan, bank premises, a fifteen-month loan to another bank, or a two-year performing corporate loan at one hundred percent risk weight?
[1416] The two-year performing corporate loan, which carries an eighty-five percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry one hundred percent.
[1429] Question four, no-options numerical: a bank reports Available Stable Funding of nine hundred and twenty crore and Required Stable Funding of eight hundred crore. What is its NSFR to two decimal places, and does it comply?
[1454] One hundred and fifteen point zero zero percent, compliant. Dividing nine hundred and twenty by eight hundred times one hundred gives one hundred and fifteen percent, well above the one hundred percent floor.
[1467] Question five: what RSF factor applies to gold held by the bank, and what factor applies to a performing two-year retail loan at seventy-five percent risk weight?
[1483] Eighty-five percent for both.
[1485] Question six is a small case. A bank has six hundred crore of stable retail deposits and one hundred and forty crore of ten-month funding from companies. Its Required Stable Funding is seven hundred crore. What is its NSFR to two decimal places?
[1518] Ninety-one point four three percent, non-compliant. Six hundred times zero point nine five is five hundred and seventy crore, plus one hundred and forty times zero point five zero is seventy crore, giving six hundred and forty crore ASF. Dividing six hundred and forty by seven hundred times one hundred equals ninety-one point four three percent.
[1539] Question seven, spot the false statement: Option A, BLR seven is quarterly; Option B, BLR six for intraday liquidity is monthly; Option C, BLR three for available unencumbered assets is monthly. Which option is not true?
[1567] Option C is not true. BLR three is quarterly within twenty-one days, paired with BLR seven.
[1574] The last map of the module. Start with NSFR: what horizon, what floor, and how does ASF step down?
[1590] One year at a one hundred percent floor from first October twenty twenty-one, with ASF stepping down from one hundred to ninety-five, ninety, fifty, and zero, and national development banks always at fifty under one year. And the RSF side?
[1612] RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees. Which returns, how often, and which pairs must stay apart?
[1638] BLR three and seven go quarterly in twenty-one days while the other five go monthly in fifteen. And the two pairs: excess CRR for thirty-day LCR versus all CRR for one-year NSFR, and ten percent overseas SLS versus five percent BLR four.
[1658] Every single topic of Module B is now complete, from risk fundamentals and Basel capital stacks through market, credit, operational, and liquidity risk, and our Module B revision class comes next to pull the whole map together with the high-yield traps.
[1674] And one clean index card for your wallet: the seven BLR returns with their cycles and deadlines.
[1681] That was the hardest module of this paper, and you've finished it. Be genuinely proud. Take a well-earned evening off, and then we pull the whole module together in one sitting.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
