# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B13b · 2027-01-01 21:07 IST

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
 "id": "B13b",
 "title": "Liquidity risk: RBI norms, ratios & SLS",
 "line": "Check seven stock ratios, cumulative SLS mismatch caps, and five RBI returns.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "RBI liquidity norms & SLS", "arms": [ [ "Stock ratios & IBL", [ "Core & temp assets up; volatile & illiquid down", "Temp assets ÷ volatile < 1.0 flashes red", "IBL cap: 200% NW (300% at ≥11.25% CRAR)" ] ], [ "SLS maturity ladder", [ "5%, 10%, 15%, 20% cumulative caps (30 days)", "Always divide cumulative gap by cumulative outflows", "Overseas: 10y, 70% long, 80% long+medium" ] ], [ "Currencies & overseas", [ "≥10% overseas currency gets its own tank", "Zero inter-currency netting allowed", "Stricter of host/home; subsidiaries self-reliant" ] ], [ "Five SLS returns", [ "A1, A2, A3: fortnightly within 7 days", "Part B (overseas): monthly within 15 days", "Part C (consolidated): quarterly within 21 days" ] ] ] }
    }
   ]
  },
  {
   "t": "Seven stock ratios: which way?",
   "at": 80,
   "b": [
    { "p": "Volatile liabilities can leave fast; temporary assets turn into cash fast; core deposits stay sticky."
    },
    { "head": [ "Stock ratio", "Safer direction" ], "row": [ [ "(Volatile liab − Temp assets) ÷ (Earning assets − Temp assets)", "Lower" ], [ "Core deposits ÷ Total assets (50% reference benchmark)", "Higher" ], [ "Illiquid assets (loans + mandatory SLR/CRR + fixed) ÷ Total assets", "Lower" ], [ "Illiquid assets ÷ Core deposits", "Lower" ], [ "Temporary assets ÷ Total assets (excess cash drags NIM)", "Higher" ], [ "Temporary assets ÷ Volatile liabilities (**< 1.0 flashes red**)", "Higher" ], [ "Volatile liabilities ÷ Total assets", "Lower" ] ]
    },
    { "trap": "“High illiquid-assets-to-total-assets means more liquidity.” No. Loans and mandatory reserves are hard to sell, so **lower is safer**."
    }
   ]
  },
  {
   "t": "Stock ratio check and IBL cap",
   "at": 264,
   "b": [
    { "p": "A ₹1,000 cr bank with ₹600 cr core deposits, ₹250 cr volatile liabilities, and ₹200 cr temporary assets: Core/Total = **60%** (above 50% reference benchmark; Board sets own limit); Temp/Volatile = **0.80** (< 1.0 -> strained cover)."
    },
    { "head": [ "Domestic fund-based IBL rule", "Limit / exclusion" ], "row": [ [ "Normal cap (on prev 31 March Net Worth)", "**200%** of Net Worth" ], [ "Higher cap if CRAR ≥ 11.25%", "**300%** of Net Worth" ], [ "Excluded from IBL ceiling", "Collateralised **TREPS** (tri-party repo) and **NABARD / SIDBI** refinance" ] ]
    }
   ]
  },
  {
   "t": "SLS maturity ladder & slotting",
   "at": 402,
   "b": [
    { "p": "Every bank prepares the **Structural Liquidity Statement (SLS)** internally **daily** for domestic rupee cash flows, netting inflows minus outflows and summing cumulative gaps across **11 buckets**: Day 1, 2 to 7d, 8 to 14d, 15 to 30d, 31d to 2m, >2 to 3m, >3 to 6m, >6m to 1y, >1 to 3y, >3 to 5y, >5y."
    },
    { "key": "Slotting rules: non-maturity items (CASA) follow **behavioural studies**; liquid securities enter only **after RBI haircuts**."
    },
    { "p": "Old RBI illustration (use only if given/asked): savings 10% volatile / 90% core; current 15% volatile / 85% core (volatile in 1 to 14d, core in 1 to 3y)."
    }
   ]
  },
  {
   "t": "Four cumulative mismatch caps",
   "at": 510,
   "b": [
    { "rungs": [ [ "Next day (Day 1)", "5%", "Max cumulative negative mismatch ÷ cumulative outflows" ], [ "2 to 7 days", "10%", "Max cumulative negative mismatch ÷ cumulative outflows" ], [ "8 to 14 days", "15%", "Max cumulative negative mismatch ÷ cumulative outflows" ], [ "15 to 30 days", "20%", "Beyond 30 days: Board-approved internal limits" ] ]
    },
    { "p": "Overseas broad norms: no voluntary risk normally **> 10 years**; long-term funds (> 3y) cover **≥ 70%** of long-term assets; long + medium funds (6m+) cover **≥ 80%** of long + medium assets."
    },
    { "trap": "“Test a single bucket alone, add percentages, or divide by inflows.” Wrong! Add crore gaps and crore outflows cumulatively from Day 1, and divide by **cumulative outflows**."
    }
   ]
  },
  {
   "t": "Currencies & overseas branches",
   "at": 754,
   "b": [
    { "p": "Currency-wise controls apply separately to every currency forming **≥ 10%** of consolidated overseas balance sheet. **Inter-currency netting is strictly forbidden** (FX markets can freeze in stress). Centralised pooling works only if host law allows unrestricted transfers."
    },
    { "sides": [ [ "Indian banks abroad", "Host or home (stricter)", "Follow whichever regulation is stricter. Branches lean on Head Office only in extreme stress; **subsidiaries stay self-reliant**." ], [ "Foreign branches in India", "Self-reliant", "Must stay self-reliant for Indian liquidity and build parent transfer lags into Contingency Funding Plans." ] ]
    }
   ]
  },
  {
   "t": "Five SLS returns and MIS",
   "at": 848,
   "b": [
    { "head": [ "SLS part", "Scope", "Cycle & due date" ], "row": [ [ "Part A1", "Domestic currency (India)", "Fortnightly (15th & month-end), within **7 days**" ], [ "Part A2", "Foreign currency (India)", "Fortnightly, within **7 days**" ], [ "Part A3", "Combined Indian operations", "Fortnightly, within **7 days**" ], [ "Part B", "Overseas branch operations", "Monthly, within **15 days**" ], [ "Part C", "Consolidated bank operations", "Quarterly, within **21 days**" ] ]
    },
    { "p": "Daily SLS feeds ALCO and Board MIS. An independent internal review checks data integrity, validates behavioural studies, and escalates breaches."
    },
    { "trap": "“Part B overseas operations are filed fortnightly.” Wrong! Only A1 to A3 are fortnightly (7 days); **Part B is monthly (15 days)**."
    }
   ]
  },
  {
   "t": "One full case: 3-bucket SLS",
   "at": 1065,
   "b": [
    { "p": "Day 1: in ₹480 cr, out ₹500 cr. Days 2 to 7: in ₹840 cr, out ₹1,000 cr. Days 8 to 14: in ₹750 cr, out ₹900 cr."
    },
    { "steps": [ [ "Day 1", "Gap −₹20 cr ÷ ₹500 cr = **4%** (inside 5% cap)." ], [ "Days 2 to 7", "Standalone gap −₹160 cr. Cum gap −₹180 cr ÷ cum out ₹1,500 cr = **12%** (**breaches 10% cap**)." ], [ "Days 8 to 14", "Standalone gap −₹150 cr (16.67%). Cum gap −₹330 cr ÷ cum out ₹2,400 cr = **13.75%** (inside 15% cap)." ] ]
    },
    { "calc": { "t": "14-day cumulative mismatch percentage", "keys": [ "330", "÷", "2400", "×", "100", "=" ], "a": "13.75%", "note": "RBI tests only cumulative ratio, never standalone bucket." }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1267,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A bank has ₹800 crore total assets and ₹360 crore core deposits. Find the ratio vs the 50% benchmark.", "Temporary assets are ₹270 crore and volatile liabilities ₹300 crore. Is cover strong or strained?", "Day 1 outflows ₹400 cr (gap −₹16 cr); Days 2 to 7 outflows ₹600 cr (gap −₹94 cr). Does it breach the 7-day cap?", "Net Worth ₹500 cr, CRAR 12%. Inter-bank borrowing ₹1,200 cr plus ₹200 cr collateralised TREPS. Within cap?", "Which bucket immediately follows 15 to 30 days on RBI’s 11-bucket maturity ladder?", "What are the minimum stress-test horizons for bank-specific vs general market or combined stress?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1267,
   "b": [
    { "ask": [ "**45%, below 50% benchmark.** 360 ÷ 800 = 45%, showing heavier reliance on volatile funding.", "**0.90, strained.** Any temporary-assets-to-volatile-liabilities ratio below 1.0 flashes red.", "**Yes, 11% (breaches 10% cap by 1%).** Cum gap 16 + 94 = ₹110 cr ÷ cum out ₹1,000 cr = 11%.", "**Yes.** CRAR ≥ 11.25% gives 300% cap (₹1,500 cr); TREPS is excluded, leaving ₹1,200 cr inside.", "**31 days to 2 months.** It is the fifth bucket right after 15 to 30 days.", "**At least 5 business days (bank-specific) and at least 1 calendar month (general market or combined).**" ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1525,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Temp assets ÷ Volatile liabilities < 1.0?", "Strained cover (flashing red)" ], [ "Domestic IBL cap (normal vs ≥11.25% CRAR)?", "200% vs 300% of prev 31 March Net Worth" ], [ "Two borrowings outside the IBL cap?", "Collateralised TREPS and NABARD / SIDBI refinance" ], [ "Four short-term SLS cumulative caps?", "5% (Day 1), 10% (2 to 7d), 15% (8 to 14d), 20% (15 to 30d)" ], [ "Overseas broad structural norms?", "Max 10y exposure; ≥70% long; ≥80% long+medium" ], [ "Overseas currency-wise control threshold?", "≥10% of consolidated overseas balance sheet; zero netting" ], [ "Indian SLS parts A1, A2, A3 filing?", "Fortnightly (15th & month-end), within 7 days" ], [ "Overseas Part B & Consolidated Part C?", "Part B: monthly (15d); Part C: quarterly (21d)" ], [ "Minimum stress-test horizons?", "5 business days (bank); 1 calendar month (market/combined)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up & Homework Check (0:00 – 1:15)
[0] It is month-end on the ALM desk. Your Dubai branch is sitting on extra US dollars, while a large rupee fixed deposit matures in Mumbai next week.
[10] Can the bank simply use those Dubai dollars to offset the rupee shortfall on its liquidity return to RBI?
[20] No. Each currency sits in its own water tank, because US dollars in Dubai cannot automatically plug a rupee gap when currency markets freeze under stress.
[31] First, the homework. How long must a bank-specific stress test run at least, and how long a general market or a combined one?
[45] At least five business days if only the bank is in trouble. At least one calendar month for the general market, and for both together.
## Opening & Branch Moment (1:15 – 2:30)
[54] Today RBI puts hard numbers on that framework: its seven stock ratios, the inter-bank cap, the maturity ladder, the rules for overseas branches and currencies, and the five returns a bank files.
[66] Keep one common mix-up out of your head from the start: a high illiquid-assets-to-total-assets ratio means less liquidity, not more, because loans and mandatory reserves are hard to turn into cash.
## Chapter 1 · The Seven Stock Ratios & IBL Limit (2:30 – 6:00)
[80] Start with RBI's seven stock-approach ratios. Think of them as balance-sheet snapshots at a single point in time, comparing sticky funding against hard-to-sell assets.
[90] First, two quick meanings before the formulas: volatile liabilities are funds that can leave the bank at short notice, such as short-term deposits and market borrowings, while temporary assets are liquid assets the bank can turn into cash quickly, such as cash, excess government securities, and short-term placements.
[110] Ratio one measures volatile-liability dependence: take volatile liabilities minus temporary assets on top, and divide by earning assets minus temporary assets on the bottom. Lower is safer, because it means less reliance on hot money to fund core earning assets.
[127] Ratio two divides core deposits, the stable deposits that stay with the bank even under mild stress, by total assets. Here, higher is safer because stable deposits anchor the book.
[138] RBI's twenty twelve liquidity guidelines printed banking-system averages beside each ratio, including fifty percent for core deposits to total assets. Today's Directions keep the seven ratios but drop that average column, so fifty percent is a reference benchmark, not a regulatory floor, and each bank's Board sets its own limit.
[158] Put numbers to it: a bank with six hundred crore of core deposits on one thousand crore of total assets sits at sixty percent, comfortably above the fifty percent benchmark, whereas four hundred and twenty crore gives forty-two percent and signals heavier reliance on volatile funding.
[178] That fifty percent benchmark has appeared in past exams, including the December twenty twenty-four sitting.
[184] Ratio three measures embedded illiquidity: loans plus mandatory Statutory Liquidity Ratio securities, mandatory Cash Reserve Ratio balances, and fixed assets, all divided by total assets. Lower is safer.
[199] Ratio four takes those exact same illiquid assets and divides them by core deposits. Again, lower is safer.
[209] Ratios five and six measure your liquid cushion: temporary assets divided by total assets, and temporary assets divided by volatile liabilities. For both, higher is safer.
[221] Watch ratio six closely: if temporary assets divided by volatile liabilities drops below one point zero, liquid cover is flashing red because ready cash and liquid placements cannot fully cover short-term volatile funds.
[236] Exam questions often flip the direction between higher-is-safer and lower-is-safer, or test whether you spot that a ratio below one point zero means strained cover.
[247] There is a trade-off on ratio five, though: piling up excess low-yield temporary assets boosts safety, yet sitting on too much cash drags down net interest margin.
[258] Ratio seven divides volatile liabilities by total assets. Lower is safer.
[264] Let us test two ratios on a one thousand crore bank with six hundred crore of core deposits, two hundred and fifty crore of volatile liabilities, and two hundred crore of temporary assets.
[275] Core deposits to total assets is six hundred over one thousand, or sixty percent. Temporary assets to volatile liabilities is two hundred over two hundred and fifty, or zero point eight zero, which sits below one point zero and flags tighter cover.
[292] Alongside the seven stock ratios, RBI caps a bank's domestic fund-based inter-bank liabilities at two hundred percent of its Net Worth as of the previous thirty-first of March.
[303] If a bank's Capital to Risk-weighted Assets Ratio, CRAR, is eleven point two five percent or higher, that domestic inter-bank cap rises to three hundred percent of Net Worth.
[314] Two items stay outside this ceiling: collateralised borrowings through tri-party repo, known as TREPS, which is short-term borrowing backed by government securities as collateral, and refinance from NABARD or SIDBI.
[328] Quick check: for healthier liquidity, should core deposits to total assets be higher or lower?
[339] Higher is safer. If you leaned toward lower, remember core deposits are the sticky retail base that rarely runs during mild shocks.
[348] One more before we move on: a bank's temporary assets divided by volatile liabilities is zero point seven five. Is its liquid cover strong or strained?
[362] Strained, because any reading below one point zero means liquid assets cannot fully cover volatile short-term liabilities.
[370] Core and temporary assets up, volatile and illiquid down. Cover below one flashes red. Inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR.
## Chapter 2 · Structural Liquidity Statement, Tolerance Limits & Broad Norms (6:00 – 9:15)
[384] Before we leave balance-sheet snapshots and open forward cash flows, name the two borrowings kept outside that domestic inter-bank ceiling.
[397] Collateralised TREPS borrowings and refinance from NABARD or SIDBI.
[402] Next on the board is the Structural Liquidity Statement, or SLS, which every bank prepares internally each day for its domestic rupee operations.
[411] Picture the Structural Liquidity Statement as a maturity ladder: a time-bucketed cash-flow table that lines up expected inflows against expected outflows in each window, computes the net bucket mismatch as inflows minus outflows, and adds those gaps progressively to get the cumulative mismatch.
[430] That ladder matters because it pinpoints the exact future window where cash outflows will outrun inflows, giving treasury time to arrange funding before a crunch hits.
[441] For instance, if Day one has a negative mismatch of twenty crore and Days two to seven have a negative mismatch of thirty crore, the cumulative negative mismatch by Day seven is fifty crore.
[452] Maturity ladder and cash-flow bucket problems have featured in past exams, including the June twenty twenty-six and December twenty twenty-six sittings.
[461] Two slotting rules apply on every ladder: items with no fixed maturity, like savings and current accounts, sit by behavioural studies, and liquid securities enter the buckets only after applicable RBI haircuts, meaning the safety discount deducted from a bond's value in case prices dip during a quick sale.
[480] An older RBI note gave ready figures, and one paper asked for them. Savings accounts: ten percent may leave soon, ninety percent stays. Current accounts: fifteen percent may leave soon, eighty-five percent stays. The part that may leave sat within the first fourteen days, and the part that stays, in one to three years.
[502] Today every bank must study its own customers. Use the old figures only if the question gives them, or asks for them.
[510] Across the first four short-term buckets, RBI caps the net cumulative negative mismatch as a percentage of cumulative cash outflows.
[519] The four cumulative ceilings climb in neat steps of five: five percent for next day, and ten percent for two to seven days.
[527] Then fifteen percent for eight to fourteen days, and twenty percent for fifteen to thirty days.
[533] After thirty days, the full eleven-bucket RBI ladder steps out in months first: thirty-one days to two months, over two to three months, over three to six months, and over six months to one year.
[547] Then it finishes with three year-scale windows: over one to three years, over three to five years, and over five years.
[555] The first month is sliced tightly into days because liquidity stress drains cash fast; beyond thirty days, each bank sets its own Board-approved internal mismatch limits.
[567] These cumulative negative mismatch limits across time buckets have also been tested in past papers, including July twenty twenty-four.
[576] Watch for option-less typed questions on the eight-to-fourteen-day or fifteen-to-thirty-day cap, plus numerical traps that show a standalone bucket percentage or tempt you to divide by inflows instead of cumulative outflows.
[589] Run a quick test: suppose cumulative fourteen-day outflows are two thousand crore and cumulative inflows are one thousand six hundred and sixty crore.
[599] The cumulative negative gap is three hundred and forty crore. Divide three hundred and forty by two thousand crore of outflows and you get seventeen percent, breaching the fifteen percent cap by two percentage points.
[612] For overseas operations, RBI adds three broad structural norms: no voluntary risk exposure normally beyond ten years, and long-term resources of over three years must cover at least seventy percent of long-term assets.
[628] Combine long-term and medium-term funds, meaning six months to three years plus over three years, and those resources must cover at least eighty percent of long plus medium-term assets.
[640] Check your instinct here: does the fifteen percent limit apply to the eight-to-fourteen-day bucket on its own, or cumulatively from day one?
[654] Cumulatively from day one. The tolerance limit always applies to the net cumulative negative mismatch against cumulative outflows, never a single isolated bucket.
[666] Try a quick cumulative sum, and give the keys a go yourself before I go on. Next day has outflows of three hundred crore and a gap of minus twelve crore; days two to seven have outflows of nine hundred crore and a gap of minus eighty-four crore. Is the seven-day cumulative mismatch within the ten percent cap?
[698] Yes, it sits inside the cap. Add the crore gaps first: twelve plus eighty-four gives ninety-six crore. Add the crore outflows: three hundred plus nine hundred gives one thousand two hundred crore. Ninety-six divided by one thousand two hundred is eight percent, safely under ten percent. Always add the crore gaps and crore outflows, never the two percentages.
[724] Say it with me: five, ten, fifteen, twenty, on cumulative outflows across thirty days. Overseas: caps at ten years, seventy long, eighty long plus medium.
## Chapter 3 · Currencies, Overseas Operations & Foreign Banks (9:15 – 11:45)
[737] Now let us cross borders into currency rules and overseas offices. One check from the broad norms: what minimum share of long-term assets must long-term resources cover?
[752] At least seventy percent.
[754] Across borders, currency-wise liquidity controls apply separately to every currency that forms ten percent or more of a bank's consolidated overseas balance sheet.
[764] Inter-currency netting of maturity gaps is strictly forbidden, because foreign-exchange swap markets can seize up right when a crisis hits.
[773] Banks choose centralised or decentralised currency funding depending on host-country transfer barriers and local market depth.
[781] Indian banks' overseas branches and subsidiaries follow host-country regulation or home RBI regulation, whichever is more stringent.
[789] Notice the split between the two structures: overseas branches may lean on Head Office only in extreme stress, whereas overseas subsidiaries must remain self-reliant.
[800] Foreign bank branches operating in India must likewise stay self-reliant for Indian liquidity and build parent transfer lags into their contingency funding plans.
[811] Back to our Dubai branch opener: can a bank net a US dollar maturity deficit against a rupee surplus?
[822] No. Inter-currency netting is strictly disallowed, because convertibility can vanish in stress.
[828] So a ten percent currency gets its own tank, with zero netting across currencies. The stricter of host or home applies. And subsidiaries plus foreign branches in India stay self-reliant.
## Chapter 4 · MIS, Five SLS Parts, Due Dates & Controls (11:45 – 14:15)
[842] Now let us see how all of these numbers reach RBI on time, and who audits them behind the scenes.
[848] Now, how does this ladder actually reach RBI? Through five separate parts of the Structural Liquidity Statement.
[855] Parts A one for domestic currency, A two for foreign currency in Indian operations, and A three for combined Indian operations are all filed fortnightly, as of the fifteenth and the last day of the month, within seven days.
[870] Part B for overseas branch operations is filed monthly within fifteen days, and Part C for consolidated bank operations is filed quarterly within twenty-one days.
[881] The reporting periodicity of these five Structural Liquidity Statement parts has come up in past exams, including December twenty twenty-three.
[890] Examiners like to frame this as an incorrect-statement or except-style question claiming Part B overseas operations are filed fortnightly instead of monthly.
[900] Alongside filing, an independent internal review checks the accuracy of the liquidity management information system, or MIS.
[908] Seven days, fifteen days, twenty-one days: that is the whole filing calendar.
[915] Every day's structural liquidity output feeds into timely MIS reports for the Asset-Liability Management Committee, or ALCO, and the Board, highlighting limit utilisation and funding trends.
[928] Meanwhile, that independent internal review verifies data integrity, validates behavioural studies, and escalates any policy breaches without delay.
[937] Keep in mind how quickly these limits bite: even a two percentage point breach in the fourteen-day bucket triggers immediate ALCO corrective action.
[946] Before we run a full branch calculation, line up the main exam traps side by side: high illiquid-assets-to-total-assets means lower liquidity, whereas high core-deposits-to-total-assets means higher liquidity.
[960] Second, tolerance limits always test cumulative gaps against cumulative outflows, and Part B overseas operations are filed monthly, not fortnightly.
[971] Third, overseas controls run currency-wise for every currency that makes up ten percent or more of the consolidated overseas balance sheet.
[980] Fourth, when placing liquid securities into early time buckets, you must deduct RBI haircuts first.
[987] Fifth, the stable core portion of current and savings accounts, or CASA, sits in longer buckets because customers rarely withdraw all balances at once.
[997] And sixth, centralised treasury pooling works only when cross-border currency transfers remain unrestricted under host law.
[1005] Let us test three of those rules from across today's session. First: what is the cumulative negative mismatch cap for eight to fourteen days?
[1018] Fifteen percent of cumulative cash outflows.
[1021] Second: can a foreign bank's branch in India rely solely on its overseas parent without local self-reliance?
[1032] No. Foreign bank branches in India must remain self-reliant and model parent transfer lags in their contingency funding plans.
[1040] Third: within how many days must Part A one be filed with RBI?
[1049] Within seven days from the fifteenth or the last day of the month.
[1053] Indian A one, A two, A three: fortnightly, in seven days. Overseas Part B: monthly, in fifteen. Consolidated Part C: quarterly, in twenty-one.
## Practice, Map Recap & Homework (14:15 – 15:45)
[1065] Now let us work through a full three-bucket rupee cash-flow case step by step, deriving every intermediate figure as you would in the exam.
[1073] We will take Day one, Days two to seven, and Days eight to fourteen one bucket at a time so you never have to juggle six figures at once.
[1081] Step one, Day one: inflows are four hundred and eighty crore and outflows are five hundred crore. Subtract outflows from inflows on your calculator: four hundred and eighty minus five hundred.
[1099] That gives a Day one standalone mismatch of minus twenty crore.
[1103] Step two, check Day one against its five percent cap: take twenty, divide by five hundred, and multiply by one hundred. What percentage do you get, and is it inside the five percent limit?
[1125] Four percent, which sits safely within the five percent Day one cap.
[1130] Step three, roll into Days two to seven: inflows are eight hundred and forty crore and outflows are one thousand crore, giving a standalone mismatch of minus one hundred and sixty crore. Add the two negative gaps, twenty plus one hundred and sixty, and add the two outflows, five hundred plus one thousand.
[1154] Cumulative seven-day negative mismatch is one hundred and eighty crore on cumulative outflows of one thousand five hundred crore.
[1163] Step four, test the two-to-seven-day cap: divide one hundred and eighty by one thousand five hundred, and multiply by one hundred. Does it breach the ten percent limit?
[1185] Yes: twelve percent, breaching the ten percent tolerance limit by two percentage points and requiring ALCO action.
[1193] Step five, roll forward to Days eight to fourteen: inflows are seven hundred and fifty crore and outflows are nine hundred crore, a standalone gap of minus one hundred and fifty crore. Add both to the totals you have, one hundred and eighty crore of gap and one thousand five hundred crore of outflows. What are the new totals?
[1221] The gap is three hundred and thirty crore on outflows of two thousand four hundred crore. Now test the fifteen percent cap: divide three hundred and thirty by two thousand four hundred, and multiply by one hundred. Is the fourteen-day cumulative mismatch within the limit?
[1251] Yes: thirteen point seven five percent, safely inside the fifteen percent cap. Notice the trap: the standalone eight-to-fourteen-day bucket looked high at sixteen point six seven percent, but RBI tests only the cumulative ratio.
[1267] Now a past-exam round of seven questions with fresh numbers and mixed formats. Question one: a bank has total assets of eight hundred crore and core deposits of three hundred and sixty crore. What is its core deposits to total assets ratio, and how does it sit against the fifty percent reference benchmark?
[1297] Forty-five percent, which is below the fifty percent reference benchmark, signalling a weaker stable funding base.
[1303] Question two, no options: a bank holds two hundred and seventy crore of temporary assets against three hundred crore of volatile liabilities. Compute the ratio and state whether liquidity cover is strong or strained.
[1329] Zero point nine zero, which is strained because any reading below one point zero means liquid assets cannot fully cover volatile short-term liabilities.
[1339] Question three: which part of the Structural Liquidity Statement is filed quarterly?
[1349] Part C, the consolidated bank operations.
[1352] Question four, three statements. Statement one: savings and current balances with no fixed maturity are slotted by the bank's behavioural study. Statement two: liquid securities enter the early buckets only after haircuts. Statement three: a US dollar maturity deficit may be netted against a rupee surplus. Which statements are correct?
[1387] One and two. Statement three is false, because inter-currency netting of maturity gaps is not allowed.
[1395] Question five, no options, and feel free to pause for the sum. Day one has outflows of four hundred crore and a negative mismatch of sixteen crore; Days two to seven have outflows of six hundred crore and a negative mismatch of ninety-four crore. What is the cumulative seven-day negative mismatch percentage, and does it breach RBI's limit?
[1433] Eleven percent, breaching the ten percent two-to-seven-day cap by one percentage point. Cumulative negative mismatch is sixteen plus ninety-four, or one hundred and ten crore, divided by cumulative outflows of one thousand crore, giving eleven percent.
[1449] Question six, a branch case. A bank has a Net Worth of five hundred crore and a CRAR of twelve percent. It has borrowed one thousand two hundred crore from other domestic banks, and two hundred crore more through collateralised TREPS. Is it within RBI's inter-bank liability cap?
[1482] Yes. Because CRAR is at or above eleven point two five percent, the ceiling is three hundred percent of Net Worth, or one thousand five hundred crore. Collateralised TREPS is excluded, leaving one thousand two hundred crore safely inside the cap.
[1498] Question seven: under RBI structural liquidity guidelines, what is the maximum cumulative negative mismatch allowed in the fifteen-to-thirty-day bucket, and which time bucket immediately follows fifteen to thirty days on the maturity ladder?
[1519] Twenty percent of cumulative cash outflows, and the next time bucket is thirty-one days to two months.
[1525] Now four boxes, no notes. The stock ratios: which way is good for each, and where does inter-bank borrowing stop?
[1541] Core and temporary assets up, volatile and illiquid down; cover below one flashes red; inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR. The ladder's four caps?
[1562] Five, ten, fifteen, twenty on cumulative outflows across thirty days; overseas caps at ten years, seventy long, eighty long plus medium. And the last two: currencies, and returns?
[1580] A ten percent currency gets its own tank with zero netting, stricter of host or home, and subsidiaries and foreign branches stay self-reliant. Returns: Indian A one, A two, A three fortnightly in seven, overseas Part B monthly in fifteen, consolidated Part C quarterly in twenty-one.
[1601] Next class, we move to Basel Three's thirty-day survival test: the Liquidity Coverage Ratio and the April twenty twenty-six run-off changes.
[1610] On a blank sheet, for next time: the four cumulative mismatch limits, and how often each of the five SLS parts is filed.
[1617] These were dry numbers, and you stayed with them. Put the ratios away for the evening. Next time we see if a bank can survive thirty bad days.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
