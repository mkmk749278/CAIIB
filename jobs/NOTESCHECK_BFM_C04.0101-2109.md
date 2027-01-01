# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C04 · 2027-01-01 21:09 IST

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
 "id": "C04",
 "title": "CRR, SLR, NDTL, penalties & monetary policy",
 "line": "Strip NDTL cleanly, compute CRR/SLR shortfalls, and know MPC policy rules.",
 "video": "njkmbEsdgZ0",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "CRR, SLR & monetary policy", "arms": [ [ "NDTL base", [ "Liabilities to others + net inter-bank (≥0)", "Strip own funds, DFI refinance, pending claims", "Deduct lower of Eligible Credit or LT Bonds" ] ], [ "CRR (3% of NDTL)", [ "RBI Act Sec 42(1); 0% interest, no floor/cap", "90% daily floor; 1 to 15 & 16 to end fortnights", "Single Form A on CIMS within 5 days" ] ], [ "SLR (18%) & penalties", [ "BR Act Sec 24; 40% ceiling, no floor", "Branch cash, SDF, excess CRR, gold, G-secs", "Shortfall: Bank Rate +3% Day 1, +5% Day 2+" ] ], [ "MPC & money supply", [ "4% CPI ±2% (to Mar 2031); 6-member MPC", "Repo 6%, SDF 5.75%, MSF/Bank Rate 6.25%", "Money multiplier = M3 ÷ M0" ] ] ] }
    }
   ]
  },
  {
   "t": "NDTL: what stays in",
   "at": 105,
   "b": [
    { "p": "Under **RBI Act Sec 42**, **Net Demand and Time Liabilities (NDTL)** = Liabilities to others + Net inter-bank liabilities. Demand includes current accounts, overdue FDs, unpaid drafts, credit balances in CC. Time includes FDs, RDs, cash certificates, staff security, bullion deposits."
    },
    { "p": "**Savings split**: on **31 March & 30 September**, average monthly minimum = time; excess = demand. **ODTL** includes accrued deposit interest, bills payable, unpaid dividends, Tier 2 debt, derivative cash collateral. Foreign borrowings cannot net against foreign lending."
    },
    { "key": "Excess inter-bank assets stop at **zero** (never cut public deposits). Net domestic inter-bank is **CRR-exempt only**; positive balances still count for **SLR**."
    }
   ]
  },
  {
   "t": "NDTL: 13 exclusions & exempt",
   "at": 214,
   "b": [
    { "head": [ "Category", "Excluded / exempt items" ], "row": [ [ "Own funds & refinance", "Capital, reserves, Tier 1 debt, profit, **RBI & DFI refinance** (NABARD, SIDBI, NHB, EXIM, NaBFID)" ], [ "Claims & tax", "Net tax provision, pending DICGC/ECGC/NCGTC claims, Court Receiver, ad-hoc insurance" ], [ "Special items", "Rural godown / 0% govt subsidies, BAF, rediscounted bills, advance fees, paper MTM gains" ], [ "Exempt liabilities", "ACU dollars & OBU = **CRR exempt**; GIFT City **IBU** & **G-sec repo** = exempt from **both**" ], [ "7-yr infra/housing bonds", "Deduct **lower of Eligible Credit or Long-Term Bonds** (NRE/FCNR-B break ended 31 Aug 2026)" ] ]
    },
    { "trap": "“Corporate-bond repo is exempt, or IBU is CRR-exempt only.” Wrong! Only **G-sec repo** is exempt; **IBU** is exempt from **both CRR and SLR**."
    }
   ]
  },
  {
   "t": "CRR: 3%, fortnight & 90% floor",
   "at": 455,
   "b": [
    { "p": "**CRR** (RBI Act Sec 42(1)): no statutory floor/ceiling since June 2006; **0% interest**; **3% of NDTL** (completed 29 Nov 2025, not old 4%)."
    },
    { "p": "**New fortnight** (from 15 Dec 2025): **1st to 15th** and **16th to month-end** (replacing alternate Fridays). Base = NDTL on the **last day of the second preceding fortnight** (e.g. 16 to 31 Dec uses 30 Nov)."
    },
    { "key": "Daily minimum: **90%** every day (returned 1 Dec 2026 after brief 99% Oct to Nov window) + **100%** fortnight average. Single electronic **Form A** on **CIMS within 5 days**."
    }
   ]
  },
  {
   "t": "CRR shortfall penal interest",
   "at": 586,
   "b": [
    { "p": "Day 1 short: **Bank Rate + 3%** (9.25% at 6.25% Bank Rate). Day 2+ consecutive: **Bank Rate + 5%** (11.25%). Next-fortnight default brings Sec 42(3A) fines & deposit ban."
    },
    { "p": "NDTL ₹40,000 cr -> CRR ₹1,200 cr -> 90% floor ₹1,080 cr. Balance ₹1,040 cr -> **₹40 cr shortfall**:"
    },
    { "calc": { "t": "Day 1 penal interest at 9.25%", "keys": [ "400000000", "×", "9.25", "%", "÷", "365", "=" ], "a": "₹1,01,369.86" }
    },
    { "calc": { "t": "Day 2 penal interest at 11.25%", "keys": [ "400000000", "×", "11.25", "%", "÷", "365", "=" ], "a": "₹1,23,287.67" }
    },
    { "trap": "Using repo rate (6%) instead of Bank Rate (6.25%), or measuring daily shortfall from 100% instead of the 90% floor, is wrong."
    }
   ]
  },
  {
   "t": "SLR: 18%, assets & Form VIII",
   "at": 734,
   "b": [
    { "p": "**SLR** (BR Act Sec 24): **18% of NDTL daily**; **40% ceiling**, no floor (25% floor ended Jan 2007). Monthly **Form VIII** on CIMS **before 20th** of next month (same penalties + licence risk)."
    },
    { "head": [ "Eligible SLR assets", "Excluded from SLR" ], "row": [ [ "Branch cash, **SDF**, **excess CRR**", "**Mandatory CRR** balance" ], [ "Gold (at or below market price)", "Securities pledged for market borrowing" ], [ "Unencumbered GoI G-secs, T-Bills, CMBs, SDLs (+ MSF carve-out ≤ 2% NDTL)", "Development-bank bonds (not auto-eligible)" ] ]
    },
    { "trap": "“Branch vault cash and SDF count for CRR, or mandatory CRR counts for SLR.” Wrong! CRR is **RBI balances only**; branch cash, SDF, and **excess CRR** count for **SLR only**."
    }
   ]
  },
  {
   "t": "MPC, rates & money multiplier",
   "at": 909,
   "b": [
    { "p": "Inflation target (RBI Act Sec 45ZA): **4% CPI ± 2%** (retained through **31 Mar 2031**); breach (>6% or <2%) for **3 consecutive quarters** requires report to Govt."
    },
    { "p": "**MPC** (Sec 45ZB): 6 members (3 RBI, 3 external), **≥ 4 meetings/year**, quorum **4**, **Governor casting vote**; minutes on **14th day** (Sec 45ZL). Dec 2026 rates: **Repo 6.00%**, **SDF 5.75%**, **MSF & Bank Rate 6.25%** (calibrated tightening)."
    },
    { "key": "**M1** (narrow: cash + demand), **M2** (+ post office), **M3** (Broad, least liquid: + time). **Multiplier = M3 ÷ M0**. Raising CRR cuts liquidity & profit; cutting SLR frees credit."
    }
   ]
  },
  {
   "t": "One full case: Deccan Bank",
   "at": 1258,
   "b": [
    { "p": "Fortnight **1 to 15 Jan 2027** (uses **15 Dec 2026** NDTL). Raw liabilities ₹63,000 cr include ₹3,500 cr capital, ₹1,500 cr SIDBI, ₹4,000 cr infra bonds vs ₹3,000 cr eligible loans; excess inter-bank ₹500 cr."
    },
    { "steps": [ [ "Adjusted NDTL", "63,000 − 3,500 − 1,500 − 3,000 (lower) = **₹55,000 cr** (net inter-bank = 0)." ], [ "Reserves", "CRR (3%) = ₹1,650 cr; 90% floor = **₹1,485 cr**; SLR (18%) = ₹9,900 cr." ], [ "Short days", "Day 3 ₹1,460 cr (short **₹25 cr**); Day 4 ₹1,435 cr (short **₹50 cr**)." ], [ "Penalties", "Day 3 (9.25%): **₹63,356.16** + Day 4 (11.25%): **₹1,54,109.59** = **₹2,17,465.75**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1525,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Adjusted NDTL is ₹80,000 cr, CRR 3%, repo 6%, RBI balance ₹2,100 cr. Find shortfall below the 90% floor.", "A question prints Bank Rate as 6.75%. What penal rates apply on the first and second short days?", "Which date’s NDTL governs the fortnight from 16 to 31 January 2027?", "A bank has ₹200 cr surplus SLR earning 6.80% instead of 9.80% in loans. Find annual opportunity cost.", "If M0 is ₹50 lakh crore and M3 is ₹275 lakh crore, what is the money multiplier?", "On ₹50,000 crore NDTL, find required CRR (3%), 90% daily floor, and required SLR (18%)." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1525,
   "b": [
    { "ask": [ "**₹60 crore.** Required CRR ₹2,400 cr; 90% floor ₹2,160 cr; 2,160 − 2,100 = ₹60 cr (ignore repo).", "**9.75% (Day 1) and 11.75% (Day 2).** Bank Rate + 3% on Day 1, Bank Rate + 5% on Day 2.", "**31 December 2026.** Last day of the second preceding fortnight.", "**₹6 crore.** (9.80% − 6.80% = 3%) × ₹200 crore = ₹6 crore per year.", "**5.50.** Money multiplier = M3 ÷ M0 = 275 ÷ 50 = 5.50.", "**CRR ₹1,500 cr; 90% floor ₹1,350 cr; SLR ₹9,000 cr.** (50,000 × 3%, × 90%, and × 18%)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1700,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "CRR & SLR legal sections?", "CRR: RBI Act Sec 42(1); SLR: BR Act Sec 24" ], [ "Current CRR, daily floor, SLR?", "CRR 3%, 90% daily floor (100% avg), SLR 18%" ], [ "New fortnight calendar (Dec 2025)?", "1st to 15th and 16th to month-end; 2nd preceding fortnight" ], [ "Form A & Form VIII deadlines (CIMS)?", "Form A: within 5 days; Form VIII: before 20th" ], [ "Shortfall penal rates (Day 1 / Day 2)?", "Bank Rate + 3% (9.25%), then Bank Rate + 5% (11.25%)" ], [ "7-year infra bond NDTL deduction?", "Lower of Eligible Credit or Long-Term Bonds" ], [ "Where do branch cash & SDF count?", "SLR only, never CRR" ], [ "MPC quorum, tie-breaker, minutes?", "Quorum 4, Governor casting vote, minutes on 14th day" ], [ "CPI target & breach trigger?", "4% ± 2% (to Mar 2031); breach for 3 straight quarters" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Thirtieth of November twenty twenty-six at Deccan Commercial Bank, in our sample ledger. The liability whiteboard lists public deposits, paid-up capital, NABARD refinance, and seven-year infrastructure bonds.
[14] Before the bank sets aside its statutory reserves, half the team includes everything on that board and the other half crosses out half of it. Which items stay out?
[28] Hold your cuts. First, last class's practice sum: a one-hundred-forty-six-day Certificate of Deposit of ten lakh rupees at seven point five percent. What were its price per hundred and proceeds?
[46] Seven point five times one hundred forty-six, divided by thirty-six thousand five hundred, gives zero point zero three. Add one to get one point zero three.
[56] One hundred divided by one point zero three is ninety-seven point zero eight seven four. Scale to ten lakh, and the proceeds are nine lakh seventy thousand eight hundred seventy-four rupees.
[68] One quick reach back two classes: which overnight facility forms RBI's policy corridor floor today?
[78] The Standing Deposit Facility, or SDF, twenty-five basis points below repo.
[84] CRR and SLR come in most exam cycles, often as linked multi-part cases.
[90] By the end you'll be able to strip NDTL down, work out CRR and SLR and what a shortfall costs, and answer the monetary policy questions.
[99] Think of the bank's deposits as one pool. RBI takes out two parts before the bank lends.
## Chapter 1 · NDTL: what is in, and what is out
[105] First, let us get the base right: Net Demand and Time Liabilities, or NDTL.
[110] Under Section forty-two of the RBI Act, NDTL adds liabilities to others plus net inter-bank liabilities.
[118] Demand liabilities are payable on demand: current deposits, overdue fixed deposits, unpaid drafts, unclaimed deposits, and credit balances in Cash Credit accounts.
[129] Time liabilities are payable later: fixed deposits, recurring deposits, cash certificates, staff security deposits, and bullion deposits.
[137] Savings bank deposits split into demand and time liabilities twice a year. Which two dates govern that split?
[148] Thirty-first of March and thirtieth of September: the average of monthly minimum balances is the time portion, and the balance above it is demand.
[157] We also include Other Demand and Time Liabilities, or ODTL: accrued deposit interest, bills payable, unpaid dividends, Tier Two borrowings, and cash collateral held on derivative contracts.
[168] Foreign borrowings count as liabilities to others, and lending to banks abroad cannot be netted against them.
[175] Watch one common trap: excess inter-bank assets never reduce public deposits. Net inter-bank liability stops at zero.
[185] Scheduled banks are also exempt from CRR, the Cash Reserve Ratio, on net domestic inter-bank liabilities.
[192] That exemption is for CRR only. For SLR, the Statutory Liquidity Ratio, a positive net inter-bank liability still sits inside NDTL.
[204] December twenty twenty-six papers gave raw liability lists rather than a ready NDTL, so you strip every exclusion yourself before any reserve calculation.
[214] Back to our whiteboard: under RBI's CRR and SLR Directions, thirteen items are excluded from both.
[222] Group one is own funds and refinance: paid-up capital, reserves, Tier One borrowings, profit balance, and refinance from RBI and Development Finance Institutions, or DFIs, such as NABARD, SIDBI, NHB, EXIM, and NaBFID.
[240] On the balance sheet, refinance from RBI, SIDBI, or NABARD sits under Borrowings, and it stays completely out of NDTL.
[249] Exclusion lists like this came up in February twenty twenty-two, July twenty twenty-four, June twenty twenty-six, and December twenty twenty-six.
[258] Group two is third-party claims and tax: net income-tax provision, pending DICGC, ECGC, and National Credit Guarantee Trustee Company, NCGTC, claim receipts, Court Receiver funds, and ad-hoc insurance receipts.
[274] Group three is special items. From the Government and NABARD: the rural godown subsidy, and zero-percent government subsidy deposits. From bills: Bankers Acceptance Facility liabilities, short-term trade bills accepted by banks, and rediscounted bills. And two more: advance fees, and paper mark-to-market gains on trading derivatives.
[298] Some liabilities are exempt as well. Asian Clearing Union, ACU, regional trade dollar balances and Offshore Banking Unit, OBU, liabilities are exempt from CRR. GIFT City International Financial Services Centre, IFSC, Banking Unit, IBU, liabilities and G-sec repo are exempt from both CRR and SLR.
[321] Watch one sharp trap: corporate-bond repo is not exempt; only government-security repo is exempt.
[329] Are seven-year Long-Term Bonds for infrastructure and affordable housing still exempt in December twenty twenty-six?
[339] Yes, confirmed in RBI's November twenty twenty-five Directions: deduct the lower of Eligible Credit or Long-Term Bonds.
[348] Also note that the temporary twenty twenty-six reserve exemption for fresh Non-Resident External, NRE, and FCNR B deposits closed on thirty-first August twenty twenty-six.
[361] Quick check on NDTL. First: is NABARD refinance included in NDTL?
[371] No, RBI and Development Finance Institution, DFI, refinance is excluded from both CRR and SLR.
[380] Second: if inter-bank assets exceed inter-bank liabilities by seven hundred crore rupees, do you subtract that seven hundred crore from public deposits?
[393] No. Net inter-bank liability stops at zero and never reduces public deposits.
[399] Third: a bank has two thousand five hundred crore rupees of infrastructure bonds against two thousand crore rupees of eligible loans. How much do you deduct?
[417] Two thousand crore rupees, always the lower of Eligible Credit and Long-Term Bonds.
[423] So to reach NDTL: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds, and never let net inter-bank go below zero.
## Chapter 2 · CRR, SLR, the new fortnight, and the 90% daily floor
[436] Now let us calculate both statutory reserves. Quick check first: is corporate-bond repo exempt from CRR and SLR?
[448] No, corporate-bond repo counts inside NDTL. Only government-security repo is exempt.
[455] Legal basis: CRR sits in Section forty-two sub-section one of the RBI Act, while SLR sits in Section twenty-four of the Banking Regulation Act.
[465] In June twenty oh six, Parliament removed CRR's three to twenty percent band, leaving no statutory floor and no ceiling, and RBI stopped paying interest on CRR.
[477] In January twenty oh seven, Parliament removed SLR's twenty-five percent floor while keeping the forty percent statutory ceiling.
[485] Today CRR stands at three percent of NDTL, reduced in four twenty-five-basis-point steps completed by twenty-ninth November twenty twenty-five.
[494] Older classes still teach four percent CRR and alternate-Friday fortnights. Both rules changed in late twenty twenty-five.
[503] From the fifteenth of December twenty twenty-five, under the Banking Laws Amendment Act, every fortnight runs from the first to the fifteenth, or from the sixteenth to month-end.
[514] Reserves for sixteen to thirty-first December rest on NDTL of the thirtieth of November, the last day of the second preceding fortnight.
[522] In a multi-fortnight table, trace each fortnight back one step: first to fifteenth March rests on fifteenth February, and the second half of March rests on the last day of February.
[535] One wording point: older questions still say the second preceding Friday. That was the calendar before fifteenth December twenty twenty-five, with the same one-fortnight lag. If it is the only matching option, pick it; today's wording is the last day of the second preceding fortnight.
[553] Now a dated trap. From sixteenth October twenty twenty-six, the daily minimum CRR rose to ninety-nine percent. From first December twenty twenty-six, it returned to ninety percent.
[566] So every day you hold at least ninety percent, while the fortnight's average must still reach a full hundred percent.
[574] In the exam, answer by today's ninety percent rule. If the options show ninety-nine and no ninety, the question was set during that brief window, so choose ninety-nine.
[586] Let us work a shortfall sum on forty thousand crore rupees of NDTL. Key forty thousand times zero point zero three.
[595] Required CRR is one thousand two hundred crore rupees. Key one thousand two hundred times zero point nine zero for the daily floor: one thousand eighty crore rupees.
[605] On Day one, the bank's RBI balance slips to one thousand forty crore rupees, a forty crore rupee shortfall below the one thousand eighty crore floor.
[616] Watch two traps: papers print the repo rate beside CRR to bait the wrong rate, and daily shortfall is measured below the ninety percent floor while the fortnight average is measured against the full hundred percent.
[630] Always read the stem first: if the question prints its own CRR or Bank Rate, use the printed figure; if it gives none, use today's three percent and six point two five percent.
[642] Day one penal interest is Bank Rate plus three percent. With Bank Rate at six point two five percent, that is nine point two five percent per annum.
[652] Key forty crore as four zero followed by seven zeros, times zero point zero nine two five, divided by three hundred sixty-five: Day one penal interest is one lakh one thousand three hundred sixty-nine rupees eighty-six paise.
[667] Your turn. That forty crore shortfall continues on Day two. Compute Day two's penal interest.
[689] On Day two, penal interest jumps to Bank Rate plus five percent, eleven point two five percent. Key forty crore times zero point one one two five, divided by three hundred sixty-five: one lakh twenty-three thousand two hundred eighty-seven rupees sixty-seven paise.
[706] The daily floor and the Day one to Day two penalty jump came up in June twenty twenty-three, June twenty twenty-six, and December twenty twenty-six.
[716] Common mistakes: using October's old five point seven five percent Bank Rate, or forgetting the jump to plus five percent.
[724] If default continues into the next fortnight, Section forty-two sub-section three-A imposes fines on officers and lets RBI prohibit fresh deposits.
[734] Second scoop: Statutory Liquidity Ratio, or SLR, is eighteen percent of NDTL daily.
[742] SLR sits in three asset classes: cash and deemed cash, gold valued at or below market price, and unencumbered SLR securities.
[752] Watch two traps: branch cash and SDF count for SLR, never for CRR; mandatory CRR never counts for SLR, only excess CRR above the requirement does.
[764] Keep their jobs separate: CRR is a cash reserve for monetary control, while SLR is a liquidity buffer for safety, even though both share the same NDTL.
[775] Eligible SLR securities are Government of India dated securities, Treasury Bills including Cash Management Bills, and State Government Securities. Development-bank bonds do not automatically qualify.
[788] Securities pledged for market borrowing are encumbered and excluded, but securities carved out under the Marginal Standing Facility, MSF, up to two percent of NDTL still count.
[799] From fifteenth December twenty twenty-five, banks file one single electronic Form A on CIMS, RBI's Centralised Information Management System, within five days, with no provisional or final split.
[813] Monthly Form Eight for SLR goes on CIMS before the twentieth of the next month. SLR default carries the exact same penal rates plus licence risk.
[823] Quick check on reserves. First: does branch vault cash count toward CRR for a scheduled commercial bank?
[834] No. Scheduled commercial banks hold CRR solely as balances with RBI; branch cash counts toward SLR.
[841] Second: when is the single electronic Form A due after a fortnight ends?
[851] Within five days after the last day of the fortnight, filed on CIMS.
[856] Third: does five hundred crore rupees parked in SDF help CRR or SLR?
[865] SLR only. SDF balances are eligible for SLR in Form Eight, never for CRR in Form A.
[874] CRR is three percent with a ninety percent daily floor. SLR is eighteen percent. Shortfalls cost nine point two five percent, then eleven point two five percent.
## Chapter 3 · Monetary policy, MPC, M3, and the money multiplier
[885] Now let us see who sets policy rates. Quick bridge: what statutory ceiling applies to SLR under Section twenty-four?
[897] Forty percent of NDTL, while the twenty-five percent floor was removed in twenty oh seven.
[909] Under Section forty-five ZA of the RBI Act, India follows flexible inflation targeting: four percent Consumer Price Index, or CPI, inflation with a plus-or-minus two percent tolerance band.
[916] On twenty-fifth March twenty twenty-six, the Government retained that four percent target through thirty-first March twenty thirty-one.
[924] If average CPI stays above six percent or below two percent for three consecutive quarters, RBI must report the reasons and remedies to the Government.
[934] Under Section forty-five ZB, the six-member Monetary Policy Committee, three from RBI and three external, meets at least four times a year with a quorum of four. If the votes are equal, the Governor has a second, casting vote.
[950] Minutes are published on the fourteenth day under Section forty-five ZL.
[954] On fourth December twenty twenty-six, the MPC raised the repo rate by fifty basis points to six percent. Five members voted for fifty basis points and one voted for twenty-five.
[966] That moved SDF to five point seven five percent, MSF and Bank Rate to six point two five percent, and the stance stayed calibrated tightening.
[975] Reserve Money, M-zero, is the central bank's base; Broad Money, M-three, is currency with the public plus demand, time, and other RBI deposits.
[986] Between the two sit the smaller measures. M-one is currency with the public plus demand deposits: money you can use at once, so it is called narrow money. Add post office savings, and you have M-two. Which is the least liquid, M-one or M-three?
[1007] M-three, because a time deposit cannot be spent today.
[1011] The money multiplier equals M-three divided by M-zero, like a waterwheel turning reserves into deposits, though public cash hoarding slows its spin.
[1020] Cutting CRR by one hundred basis points on two hundred lakh crore rupees of NDTL injects two lakh crore rupees of primary liquidity and lifts the multiplier.
[1031] The other way round: raising CRR cuts both a bank's liquidity and its profit, because CRR balances earn zero interest and cannot be lent.
[1041] Cutting SLR works on the credit side: funds come out of Government securities and are free for loans, so credit supply and interest income can rise.
[1051] Quick check on money supply. First: if M-zero is fifty lakh crore rupees and M-three is two hundred seventy-five lakh crore rupees, what is the money multiplier?
[1067] Five point five zero, found by dividing two hundred seventy-five by fifty. Second: who breaks a three-three tie inside the Monetary Policy Committee?
[1081] The RBI Governor holds a second or casting vote. And remember: a CRR cut injects liquidity and expands M-three through the multiplier.
## Chapter 4 · Five-part case: Deccan Commercial Bank
[1091] Before our linked cases, one quick check: what are today's Bank Rate and Day one penal rate?
[1100] Bank Rate is six point two five percent, so Day one penal interest is nine point two five percent. Now let us run our five-part exam case.
[1110] Part one: Deccan Commercial Bank holds twelve thousand crore demand deposits, twenty-eight thousand crore time liabilities, and two thousand crore ODTL, totalling forty-two thousand crore rupees.
[1122] Its whiteboard also lists capital, NABARD refinance, tax provision, and DICGC claims, all excluded, plus excess inter-bank assets, so net inter-bank is zero.
[1134] Inside time liabilities sit two thousand five hundred crore rupees of seven-year infrastructure bonds against two thousand crore rupees of eligible loans. Deduct the lower figure, and adjusted NDTL is forty thousand crore rupees.
[1148] Part two: at three percent, required CRR is one thousand two hundred crore rupees, and the ninety percent daily floor is one thousand eighty crore rupees, branch cash excluded.
[1159] Part three: SLR at eighteen percent is seven thousand two hundred crore rupees. The bank's asset list reads: branch cash one hundred fifty crore, excess CRR thirty, SDF balances one hundred twenty, gold two hundred, unencumbered G-secs six thousand nine hundred, encumbered securities four hundred, and development-bank bonds three hundred. Which items do you drop, and what is eligible SLR?
[1191] Drop the four hundred crore rupees of encumbered securities and three hundred crore rupees of development-bank bonds. Eligible SLR totals seven thousand four hundred crore rupees, a two hundred crore surplus.
[1204] Part four, an exam favourite: cost of SLR non-deployment. That two hundred crore surplus earns six point eight zero percent instead of nine point eight zero percent in loans.
[1221] Key nine point eight minus six point eight, giving three percent, times two hundred crore: six crore rupees of annual opportunity cost.
[1230] Part five: Day five is the first short day this fortnight. The RBI balance slips to one thousand fifty crore rupees, thirty crore below one thousand eighty.
[1246] Key thirty crore times zero point zero nine two five, divided by three hundred sixty-five: seventy-six thousand twenty-seven rupees forty paise in penal interest for that day.
[1258] Now a second case like December twenty twenty-six. Deccan Commercial Bank is planning reserves for the fortnight from first to fifteenth January twenty twenty-seven. Three fortnight-end ledgers sit on the desk: thirtieth November, fifteenth December, and thirty-first December.
[1275] Step one: which ledger supplies the NDTL for that January fortnight?
[1284] Fifteenth December twenty twenty-six, the last day of the second preceding fortnight.
[1290] Step two: on that date, liabilities to others total sixty-three thousand crore rupees. Inside them sit three thousand five hundred crore of capital and reserves, one thousand five hundred crore of SIDBI refinance, and four thousand crore of seven-year infrastructure bonds against three thousand crore of eligible loans. Inter-bank assets exceed inter-bank liabilities by five hundred crore. Pause and write them down: what is adjusted NDTL?
[1328] Key sixty-three thousand minus three thousand five hundred minus one thousand five hundred minus three thousand: fifty-five thousand crore rupees. Capital and refinance come out, excess inter-bank stops at zero, and only the lower three thousand crore comes off for infrastructure bonds.
[1346] Step three: CRR is three percent, SLR eighteen percent, repo six percent, and Bank Rate six point two five percent. Find required CRR, the daily floor, and required SLR. Stop the video here if you'd like to press the keys yourself.
[1375] Ignore the repo rate. Fifty-five thousand times zero point zero three is one thousand six hundred fifty crore; times zero point nine zero gives the floor, one thousand four hundred eighty-five crore; fifty-five thousand times zero point one eight gives nine thousand nine hundred crore rupees of SLR.
[1395] Step four, hit pause if you like. Against the one thousand four hundred eighty-five crore floor, Day one is one thousand seven hundred, Day two one thousand six hundred eighty, Day three one thousand four hundred sixty, Day four one thousand four hundred thirty-five, and Day five one thousand seven hundred twenty crore. Which two days break the floor, and by how much?
[1430] Days three and four. Day three is short by twenty-five crore rupees, and Day four by fifty crore rupees. Days one, two, and five sit above one thousand four hundred eighty-five crore.
[1444] Step five, no options here. Pause the video to key it in: what is the penal interest for Day three, the first short day?
[1464] Key twenty-five crore times zero point zero nine two five, divided by three hundred sixty-five: sixty-three thousand three hundred fifty-six rupees sixteen paise.
[1474] Step six: Day four is the second short day in a row. Pause the video to work both: what is Day four's penal interest, and the total for both days?
[1496] Now Bank Rate plus five percent, eleven point two five percent. Key fifty crore times zero point one one two five, divided by three hundred sixty-five: one lakh fifty-four thousand one hundred nine rupees fifty-nine paise. Add sixty-three thousand three hundred fifty-six rupees sixteen paise: two lakh seventeen thousand four hundred sixty-five rupees seventy-five paise in total.
[1522] Now a short exam-style round with fresh numbers.
[1525] Question one, three statements. One: SIDBI refinance sits under Borrowings and stays out of NDTL. Two: net inter-bank liabilities are exempt from CRR, but a positive balance still counts for SLR. Three: IFSC Banking Unit liabilities are exempt from CRR only. Which statements are correct?
[1554] One and two. IBU liabilities are exempt from both CRR and SLR.
[1560] Question two, pick the false statement today: A, CRR has had no statutory floor or ceiling since June twenty oh six; B, SLR has a forty percent ceiling and no floor; C, the mandatory CRR balance counts toward SLR; D, CRR and SLR are separate tools sharing one NDTL. Which option is false?
[1590] Option C. Only CRR held above the requirement counts toward SLR.
[1595] Question three, no options: adjusted NDTL is eighty thousand crore rupees, CRR three percent, repo six percent, and today's RBI balance two thousand one hundred crore rupees. What is the shortfall below the daily floor, in crore rupees?
[1625] Sixty crore rupees. Required CRR is two thousand four hundred crore, the ninety percent floor is two thousand one hundred sixty crore, and two thousand one hundred sixty minus two thousand one hundred is sixty. Repo plays no part.
[1641] Question four, no options: a question gives Bank Rate as six point seven five percent. What penal rates apply on the first and second short days?
[1657] Nine point seven five percent on the first day and eleven point seven five percent on the second: plus three percent, then plus five percent.
[1665] Question five: which date's NDTL governs the fortnight from sixteenth to thirty-first January twenty twenty-seven?
[1678] Thirty-first December twenty twenty-six, the last day of the second preceding fortnight.
[1683] Question six: if RBI raises CRR by fifty basis points, what happens to a bank's liquidity and profit?
[1695] Both fall, because more cash sits idle with RBI earning zero interest.
## Close
[1700] Back to Deccan Commercial Bank's liability whiteboard. Four things came out of it today. What must be stripped before you reach NDTL, and what are the two reserves?
[1715] Out go own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds. Then CRR at three percent with a ninety percent daily floor, and SLR at eighteen percent across cash, gold, and unencumbered sovereign securities. And above them the six-member MPC, steering four percent CPI inflation, with M-three beside it.
[1740] Liquidity Adjustment Facility auctions were covered earlier; payment and settlement plumbing comes next.
[1746] One practice sum before next time: on fifty thousand crore rupees of NDTL, compute required CRR, the ninety percent daily floor, and required SLR.
[1756] Carry one teaser into next class: at four fifty-five in the afternoon, your treasury pays three hundred crore rupees for a bond, and we will trace which payment pipe settles it and when.
[1767] That wraps up CRR, SLR, and monetary policy. Keep that three-hundred-crore bond question in mind, we'll start with it next class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
