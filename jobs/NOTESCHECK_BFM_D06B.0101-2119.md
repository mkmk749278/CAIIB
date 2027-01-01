# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D06b · 2027-01-01 21:19 IST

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
 "id": "D06b",
 "title": "Managing interest rate risk",
 "line": "Reshape gaps, hedge with swaps, follow governance, and know RBI rules.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Managing Interest Rate Risk", "arms": [ [ "Two levers", [ "Reshape assets and liabilities", "Hedge off balance sheet", "5% HTM sale cap stays" ] ], [ "Governance", [ "Board sets limits, ALCO executes", "Dealers never measure own risk", "Audit Committee vets model auditor" ] ], [ "Today’s RBI rules", [ "11 buckets, 200 bps shock", "Deposits: 3+ yrs data, Q1", "Outlier: MVE fall > 20%" ] ], [ "Coming IRRBB", [ "19 buckets, no start date yet", "6 EVE shocks, INR 250 bps", "Outlier: EVE > 15% Tier 1" ] ] ] }
    }
   ]
  },
  {
   "t": "Why a zero gap is impossible",
   "at": 0,
   "b": [
    { "p": "Recap: **Duration Gap (DG)** = **MDA − (RSL ÷ RSA) × MDL**. With RSA ₹5,000 cr (3 yrs) and RSL ₹4,000 cr (1 yr), DG = 2.2 yrs; a +1% shock cuts equity by **₹110 crore**."
    },
    { "p": "South Bank’s 1.85-year DG meant a +200 bps shock cut **37%** off net worth. Yet you cannot kill both rate risks at once: all long fixed bonds keep earnings steady while value swings; all overnight funds keep value steady while earnings jump. Banks choose risk inside Board limits."
    }
   ]
  },
  {
   "t": "Lever 1: Reshape balance sheet",
   "at": 94,
   "b": [
    { "p": "Change the tenor or mix of new loans, deposits, and investments. A liability-sensitive bank expecting rates to rise should **shorten assets or make loans floating**, and **lengthen fixed liabilities**."
    },
    { "p": "Sales out of **HTM** (Held to Maturity) are capped at **5% of opening carrying value** per year without RBI approval. Keep bonds meant for rate management in **AFS** (Available for Sale); reclassifying needs Board and RBI approval."
    },
    { "trap": "“Lengthen fixed loans, buy long fixed bonds, or shorten deposits when rates are rising.” Wrong. Those widen liability sensitivity; they help an asset-sensitive bank when rates are expected to fall."
    }
   ]
  },
  {
   "t": "Lever 2: Hedge off the sheet",
   "at": 210,
   "b": [
    { "p": "RBI derivatives directions in force from **March 2026** allow hedging the whole balance sheet, a portfolio, or a single item. Tools: **IRS** (interest rate swaps), **FRAs** (forward rate agreements), **IRFs** (interest rate futures), **caps** (ceiling), **floors** (floor), **collars** (band), and **swaptions** (option to enter a swap)."
    },
    { "head": [ "Bank position & view", "Swap action" ], "row": [ [ "Liability-sensitive, rates expected UP", "Pay fixed, receive floating" ], [ "Positive gap, rates expected DOWN", "Receive fixed, pay floating" ] ]
    },
    { "key": "Swapping an HTM bond does not spoil its HTM label; it is a separate deal."
    }
   ]
  },
  {
   "t": "Styles and deleted PV01 cap",
   "at": 290,
   "b": [
    { "sides": [ [ "Defensive", "Keep gap near zero", "Aims for steady NII rather than betting on rate direction." ], [ "Aggressive", "Take a rate view", "Widen positive gap if rates look set to rise; widen negative gap if rates look set to fall." ] ]
    },
    { "trap": "“PV01 (rupee value change per 1 bps) of rupee derivatives is capped at 0.25% of net worth.” Wrong. RBI **deleted** that cap on **19 October 2026** (the 5% HTM sale cap stays)."
    }
   ]
  },
  {
   "t": "The four-step governance rule",
   "at": 358,
   "b": [
    { "head": [ "Level", "Role" ], "row": [ [ "Board", "Owns strategy, policies, risk appetite, EaR & MVE limits (with RMC)" ], [ "RMC of Board", "Reviews each risk and how risks interact" ], [ "ALCO (CEO/ED)", "Executes strategy; gives prior approval to DG yields, buckets, studies" ], [ "ALM Support Group", "Analyses, simulates, and reports to ALCO" ] ]
    },
    { "p": "Dealers taking positions **must not** measure or report their own risk. An independent risk-control unit reports straight to senior management and the Board. Review policies at least yearly; the **Audit Committee of the Board** vets the model auditor."
    }
   ]
  },
  {
   "t": "RBI rules in force today",
   "at": 484,
   "b": [
    { "p": "**IRRBB** (Interest Rate Risk in the Banking Book) is rate risk to capital and earnings outside the trading book. Its three main kinds are **gap risk**, **basis risk**, and **option risk**."
    },
    { "p": "Under Chapter 7 of **ALM Directions 2025**, banks run repricing gap and duration gap across **11 time buckets** on the whole balance sheet. Non-maturity deposits (like savings) use **at least 3 years** of data, revised **yearly in Q1**."
    },
    { "key": "Outlier bank today: a 200 bps shock cuts Market Value of Equity (MVE) by more than 20%."
    }
   ]
  },
  {
   "t": "Coming Basel-style IRRBB",
   "at": 540,
   "b": [
    { "p": "Issued in **February 2023** under Forthcoming Instructions, with **no start date notified yet** (banks already report quarterly change in EVE and NII). It moves to **19 time buckets**."
    },
    { "p": "Tests **6 shocks for EVE** (parallel up/down, steeper, flatter, short up, short down) and **2 parallel shocks for NII**. INR shock sizes: **250 bps parallel**, **300 bps short**, **200 bps long**."
    },
    { "sides": [ [ "EVE (Economic Value)", "Run-off balance sheet", "Positions mature with no replacement; own equity excluded." ], [ "NII (Earnings)", "Constant balance sheet", "Maturing items replaced like-for-like over rolling 12 months." ] ]
    }
   ]
  },
  {
   "t": "Deposits and coming outlier",
   "at": 615,
   "b": [
    { "p": "Under coming IRRBB, split non-maturity deposits into **core** and **non-core** (overnight) using **10 years** of data. Core caps:"
    },
    { "head": [ "Deposit type", "Max core %", "Max maturity" ], "row": [ [ "Retail transactional (e.g. salary)", "90%", "5 years" ], [ "Retail non-transactional (idle)", "70%", "4.5 years" ], [ "Wholesale", "50%", "4 years" ] ]
    },
    { "p": "Coming outlier line: EVE falls **more than 15% of Tier 1 capital** under any of the 6 shocks. It sits in **Pillar 2** (supervisor may ask for more capital or tighter controls); **Pillar 3** adds yearly disclosures."
    }
   ]
  },
  {
   "t": "One full case: Godavari Bank",
   "at": 682,
   "b": [
    { "p": "RSA ₹8,000 cr (duration 3.20), RSL ₹6,000 cr (duration 2.00), equity ₹1,200 cr, shock +200 bps."
    },
    { "steps": [ [ "Duration Gap", "3.20 − (6,000 ÷ 8,000) × 2.00 = 3.20 − 1.50 = **1.70 years**." ], [ "Equity fall", "1.70 × 8,000 × 2% = **₹272 cr**; 272 ÷ 1,200 × 100 = **22.67%** (>20%: **outlier**)." ], [ "After pay-fixed swap", "DG drops to 1.20 -> 1.20 × 8,000 × 2% = ₹192 cr -> **16%** (safe)." ] ]
    },
    { "calc": { "t": "Godavari Bank % equity fall", "keys": [ "272", "÷", "1200", "×", "100", "=" ], "a": "22.67%" }
    },
    { "trap": "“Divide ₹272 crore by ₹8,000 crore assets, or key 200 bps as 20%.” Wrong. Always divide by equity, and 200 bps is 2% (0.02)."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 789,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "To cut liability sensitivity before rates rise, which step is wrong: shorten loans, lengthen fixed deposits, or replace 2-year fixed loans with 7-year fixed loans?", "Who sets risk appetite and limits, and who vets the independent model auditor?", "An HTM book opened at ₹18,000 crore and closed at ₹20,000 crore. Find the max yearly sale without RBI approval.", "True or false: swapping an HTM bond breaks its HTM label, and rupee derivative PV01 is capped at 0.25% of net worth.", "Under coming IRRBB rules, what are the INR parallel shock size and the outlier trigger?", "DG is 1.5, RSA ₹6,000 crore, equity ₹600 crore, shock +200 bps. Find the equity loss and check if it is an outlier today." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 789,
   "b": [
    { "ask": [ "**Replace 2-year with 7-year fixed loans.** That lengthens fixed assets and widens liability sensitivity.", "**Board (with RMC) sets limits; Audit Committee of the Board vets the model auditor.** ALCO only executes.", "**₹900 crore.** 5% of opening carrying value (18,000 × 0.05 = 900); closing value is a distractor.", "**Both false.** Swapping keeps the HTM label; RBI deleted the 0.25% PV01 cap on 19 October 2026.", "**250 bps parallel; EVE fall > 15% of Tier 1 capital** under any of the 6 shocks.", "**₹180 crore (30%), outlier.** 1.5 × 6,000 × 2% = ₹180 cr; 180 ÷ 600 × 100 = 30% (>20%)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 960,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "HTM yearly sale cap without RBI?", "5% of opening carrying value" ], [ "Liability-sensitive, rates going up: swap?", "Pay fixed, receive floating" ], [ "0.25% net worth PV01 cap status?", "Deleted on 19 October 2026" ], [ "Who approves DG yields and buckets?", "ALCO (prior approval)" ], [ "Who must never measure own risk?", "Dealers who take the positions" ], [ "Time buckets: today vs coming IRRBB?", "11 today vs 19 under coming IRRBB" ], [ "INR shocks under coming IRRBB?", "250 bps parallel, 300 short, 200 long" ], [ "Balance sheet: EVE vs NII?", "EVE: run-off (no equity); NII: constant" ], [ "Outlier: today vs coming IRRBB?", ">20% MVE (200 bps) vs >15% Tier 1 (6 shocks)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Bengaluru, South Bank's treasury floor. Mr. Venkat is printing last class's duration gap number for tomorrow's meeting of ALCO, the Asset Liability Management Committee, where the Board has one blunt question: whether to reshape the balance sheet, or hedge it.
[18] First, a quick warm-up from last class's practice sum, remembering asset duration minus weighted liability duration: rate-sensitive assets, RSA, five thousand crore, asset duration MDA three years; rate-sensitive liabilities, RSL, four thousand crore, liability duration MDL one year. Pause if you want to key it in: what is the duration gap?
[50] Two point two years. Four thousand over five thousand is zero point eight; times one year, zero point eight; three minus that.
[59] And the change in equity at plus one per cent: two point two, times five thousand, times one per cent, a hundred ten crore. With the minus sign, a fall.
[69] Now look at South Bank's own figure: a duration gap of one point eight five, where the standard two-hundred-basis-point shock took thirty-seven per cent off net worth.
[80] So the Board asks ALCO whether to reshape the balance sheet or hedge it with derivatives.
[85] Sahana adds a sharp question of her own: why not just bring the gap to zero and stop worrying?
## Chapter 1 · Two levers: reshape and hedge
[94] Because no bank can remove both kinds of rate risk at once. Lock everything in long fixed bonds, and earnings stay steady, but value swings.
[103] Keep everything overnight, and value stays steady, but earnings jump with every rate move. So a bank chooses its risk, inside Board limits.
[112] Lever one: reshape the balance sheet. ALCO changes the periods and the mix of the new loans, deposits and investments it takes on.
[121] It can shorten or lengthen investments, change deposit periods, fixed or floating, and change how often loan rates reset.
[129] South Bank's problem is long assets sitting against short liabilities. Which way should each side move?
[140] Shorten the assets, or make them floating, and lengthen the liabilities. The two sides come closer, and the gap narrows.
[147] The same logic for a liability-sensitive bank, one whose deposits reprice faster than its loans. Rates are expected to rise.
[155] Its deposit costs would climb faster than its loan income. To cut that sensitivity, it moves the two sides the same way South Bank did.
[164] Loans turn floating, so income resets sooner. Fixed deposits get longer, so costs stay locked.
[170] One paper asked the reverse: which tactic is not appropriate for lowering liability sensitivity? Always read the word not twice.
[179] The wrong ones go the other way: lengthening fixed-rate loans, buying long fixed bonds, or moving long deposits into short money. Each widens the gap.
[190] Lengthening fixed-rate assets helps the opposite bank: an asset-sensitive one, when rates are expected to fall.
[198] Can treasury simply sell its long held-to-maturity bonds to shorten the book?
[206] Only a little. From the investment class: sales out of HTM, held to maturity, are capped at five per cent of the opening carrying value a year, unless RBI approves.
[217] Bonds a bank expects to sell for rate management belong in AFS, available for sale, from the start. Moving between categories needs the Board and RBI.
[228] Reshaping is slow, so there is lever two: hedging off the balance sheet with rupee rate derivatives.
[235] RBI's derivatives directions, in force from March twenty twenty-six, allow a hedge for the whole balance sheet, a portfolio, or a single item.
[244] The tools you met in the treasury classes include interest rate swaps, forward rate agreements, and interest rate futures. They also include caps and floors, which set rate ceilings and floors, collars, which combine both into a band, and swaptions, which are options to enter a swap.
[263] And a swap that hedges an HTM bond does not spoil its HTM label. The swap is a separate deal.
[270] To pick the right swap when rates are expected up and the bank is liability-sensitive, the bank wants to pay a fixed rate and receive a floating one.
[279] If rates rise, the floating it receives climbs with its deposit costs, while what it pays stays fixed.
[286] Now flip it: a positive gap, and rates expected to fall. Which swap fits?
[296] Receive fixed, pay floating. The fixed receipts hold up while floating income falls.
[301] Two styles of using these levers. A defensive bank keeps its gap near zero, so net interest income, NII, stays steady whichever way rates go.
[312] An aggressive bank takes a view. Expecting a rise, it widens a positive gap; expecting a fall, it widens a negative one.
[320] Four combinations, then. A positive gap gains when rates rise and needs protection when they fall. A negative gap gains when rates fall and must defend when they rise.
[332] One old limit has gone. Older books cap the PV zero one of rupee derivatives at zero point two five per cent of net worth, where PV zero one is the rupee change in value for a one-basis-point rate move.
[346] RBI deleted that cap on the nineteenth of October twenty twenty-six. The five per cent HTM sale rule stays.
[353] Examiners plant the deleted cap as if it still stood.
## Chapter 2 · Who decides, and who checks
[358] Tomorrow's ALCO meeting has a place in a ladder of four steps.
[362] At the top, the Board: it owns the strategy, the policies, the risk appetite and the limits.
[369] Next, the executive Risk Management Committee, which reports to the Board. It looks at each risk and how risks feed each other.
[377] Then ALCO, headed by the chief executive or an executive director. It carries out the strategy and keeps the bank within the limits.
[386] At the bottom sits the ALM Support Group, ALM meaning asset liability management: the staff who analyse, simulate, and report to ALCO.
[397] Limits on earnings at risk, and on swings in the market value of equity, are set with the Board or its Risk Management Committee.
[404] ALCO gives prior approval to the yields, assumptions, buckets and behaviour studies used in the duration gap.
[412] Should the dealers who take rate positions also measure and report their own risk?
[420] No, the same desk cannot take the risk and measure its own performance. The risk-control unit stays independent and reports straight to senior management and the Board.
[430] A new product gets a careful review and a test phase before it goes out. A major hedge is approved in advance, with its own limits.
[439] Any position over a Board limit, or about to cross one, goes up the ladder at once, with a set rule for what happens next.
[447] Reports to the Board carry the summary and the detail behind it: exposures, limits, key assumptions, stress tests and audit findings.
[456] Policies and key assumptions are reviewed at least once a year. Models are checked independently, and the Audit Committee of the Board vets the auditor.
[464] In the exam, governance comes as three statements to judge, or a which-is-not that swaps the roles. Keep the ladder in order.
[473] Quick check. Who gives prior approval to the buckets and behaviour studies in the duration gap?
[482] ALCO.
## Chapter 3 · R-B-I's rules: in force today, and coming
[484] Interest rate risk in the banking book, IRRBB, is the risk to a bank's capital and earnings from rate moves hitting everything outside the trading book.
[493] Its three main kinds you already know: gap risk, basis risk and option risk.
[499] Sahana has read two different rulebooks on this. Which one is actually in force today?
[509] In force today is chapter seven of the ALM Directions, twenty twenty-five: both the repricing gap and the duration gap, on the whole balance sheet.
[519] Eleven time buckets. For deposits with no fixed maturity, like savings, banks study at least three years of behaviour, revised once a year in the first quarter.
[529] The shock is two hundred basis points, and the outlier line is a fall of more than twenty per cent of the market value of equity.
[538] Issued and coming next are the Basel-style IRRBB rules, issued in February twenty twenty-three and now in the Forthcoming Instructions Directions. The start date is not yet notified.
[551] Only after it starts will the old gap and duration methods be phased out. Meanwhile, banks already send RBI quarterly figures on the change in economic value and in NII.
[564] When it starts, there are nineteen time buckets. For economic value, banks run six shock tests: parallel up and down, steeper, flatter, short rates up, and short rates down. For NII, they run two parallel shocks.
[579] For rupees, RBI sets three shock sizes: two hundred fifty basis points parallel, three hundred for short rates, and two hundred for long rates.
[590] The change in economic value assumes a run-off balance sheet: today's positions simply mature, nothing is replaced, and the bank's own equity is left out.
[600] The change in NII assumes a constant balance sheet: whatever matures is replaced like for like, over a rolling twelve months.
[607] Deposits with no fixed maturity are split into core and non-core using ten years of data. Non-core goes overnight.
[617] Core deposits are capped in three tiers: retail transactional accounts, like active salary accounts, at ninety per cent and five years; retail non-transactional, like idle savings, at seventy per cent and four and a half years; and wholesale at fifty per cent and four years.
[634] The outlier line tightens: a fall in economic value of more than fifteen per cent of Tier one capital, under any of the six shocks.
[644] It sits in Pillar two, the supervisor's review. An outlier may be told to raise capital, cut the exposure, tighten its assumptions or improve its controls. Pillar three adds yearly disclosures.
[656] Examiners swap the two columns: eleven buckets with nineteen, two hundred basis points with two hundred fifty, twenty per cent of equity value with fifteen per cent of Tier one.
[668] Under the coming rules, which balance sheet does the change in economic value assume?
[676] Run-off, without the bank's own equity. The constant balance sheet is for NII.
## Close
[682] Let's test the outlier line on Godavari Bank's figures, with no options to lean on.
[688] RSA eight thousand crore, duration three point two zero years; RSL six thousand crore, duration two point zero zero; equity twelve hundred crore; and a shock of plus two hundred basis points.
[702] Step one: pause if you want to jot those figures down, then find the duration gap.
[715] Six thousand over eight thousand: zero point seven five. Times two: one point five. Three point two zero minus one point five: one point seven zero years.
[726] Step two: find the change in equity, and say whether Godavari Bank is an outlier today.
[742] One point seven times eight thousand, times two per cent, is two hundred seventy-two crore down. Divided by twelve hundred, that is twenty-two point six seven per cent. Past twenty, so it is an outlier.
[754] Step three: a pay-fixed swap brings the gap down to one point two zero. What is the new percentage fall?
[771] One point two times eight thousand, times two per cent, is one hundred ninety-two crore. Divided by twelve hundred, that is sixteen per cent, safely inside the line.
[781] Two slips cost marks: dividing by assets instead of equity, and keying two hundred basis points as twenty per cent instead of two.
[789] Six questions to finish, and one is a sum with no options.
[796] First. A bank wants to lower its liability sensitivity before rates rise. Which is not appropriate: floating-rate loans, five-year fixed deposits, replacing two-year fixed loans with seven-year fixed loans, or shorter AFS bonds?
[817] The seven-year fixed loans. Longer fixed assets widen the negative gap.
[822] Second, three statements. One: ALCO approves the bank's risk appetite and earnings limits. Two: dealers must not measure their own risk. Three: the Audit Committee of the Board vets the model auditor. Which are correct?
[844] Two and three. The Board, or its Risk Management Committee, sets appetite and limits; ALCO carries them out.
[851] Third, no options. An HTM book opened the year at eighteen thousand crore and closed at twenty thousand. What is the most it may sell without RBI's approval?
[870] Nine hundred crore: five per cent of the opening eighteen thousand. The closing figure is the distractor.
[876] Fourth, three statements. One: a swap on an HTM bond keeps it HTM. Two: rupee derivatives are capped at a PV zero one of zero point two five per cent of net worth. Three: hedges can cover a portfolio. Which one is not correct today?
[898] The PV zero one cap. It was deleted in October twenty twenty-six.
[903] Fifth. How many time buckets in today's gap statement, and how many under the coming IRRBB rules?
[914] Eleven today; nineteen when the new rules start.
[918] Sixth, three statements on the coming framework. One: economic value uses a run-off balance sheet. Two: the rupee parallel shock is two hundred basis points. Three: the outlier line is fifteen per cent of Tier one. Which are correct?
[941] One and three. The coming rupee parallel shock is two hundred fifty; two hundred is today's.
[947] Today's class stands on three pillars. Say them in order, with one line each.
[958] Strategies: reshape or hedge, the four-box table, and no PV zero one cap. Controls: the four-step ladder and an independent check. IRRBB: today's eleven-bucket rules against the coming nineteen-bucket ones.
[973] Before next class, try this practice sum: a duration gap of one point five, RSA six thousand crore, equity six hundred crore. At plus two hundred basis points, find the per cent fall and whether it is an outlier.
[988] And for next class: two branches report the same profit, but one made it on treasury gains in a year of falling rates. Which profit would you plan on?
[1001] That is how a bank reshapes, hedges, and controls its rate risk. Next class, we ask whether the profit it earned was actually worth the risk.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
