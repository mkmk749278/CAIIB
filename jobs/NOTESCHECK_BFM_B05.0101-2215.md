# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B05 · 2027-01-01 22:15 IST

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
 "id": "B05",
 "title": "Capital stack, buffers and leverage ratio",
 "line": "Build the capital stack, apply buffers, and test leverage both ways.",
 "video": "hFq_S6YEoW0",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Capital stack and leverage", "arms": [ [ "Three layers", [ "CET1: equity and disclosed reserves", "AT1: perpetual, non-cumulative, 6.125% trigger", "Tier 2: general provisions and sub-debt" ] ], [ "Minimums and CCB", [ "India floor: 5.5%, 7%, 9%", "CCB adds 2.5% CET1 on top", "Thin buffer restricts all payouts" ] ], [ "CCyB and D-SIB", [ "CCyB: 0% to 2.5%, zero today", "SBI 0.8%, HDFC 0.4%, ICICI 0.2%", "Surcharge sits on top of CCB" ] ], [ "Leverage and 2026", [ "Tier 1 divided by total exposure", "4% D-SIB, 3.5% other banks", "No dividend at 8% + z or below" ] ] ] }
    }
   ]
  },
  {
   "t": "Tier 1: going-concern capital",
   "at": 75,
   "b": [
    { "p": "**Common Equity Tier 1 (CET1)** absorbs losses while the bank runs: paid-up equity, share premium, disclosed reserves (statutory, asset-sale capital, free, prior profit, available-for-sale reserve less negatives), and audited or reviewed quarterly profit less pro-rata dividends."
    },
    { "p": "**Additional Tier 1 (AT1)** holds perpetual non-cumulative preference shares (PNCPS) and perpetual debt instruments (PDI). Skipped coupons vanish forever. Callable only after 5 years with RBI approval; triggers write-down or conversion at **6.125%** CET1."
    },
    { "key": "CET1 and AT1 together form Tier 1, going-concern capital."
    }
   ]
  },
  {
   "t": "Going vs gone-concern capital",
   "at": 164,
   "b": [
    { "sides": [ [ "Tier 1", "Going-concern", "Absorbs losses while the bank operates." ], [ "Tier 2", "Gone-concern", "Absorbs losses only in liquidation." ] ]
    },
    { "p": "Tier 2 holds general provisions (capped at **1.25%** of credit RWA) and subordinated bonds (minimum 5 years original maturity). Tier 3 no longer exists."
    },
    { "trap": "“Specific NPA provisions count in Tier 2.” No. They cover known bad loans; only general provisions count. RBI-detected shortfalls eat profit and lower capital."
    }
   ]
  },
  {
   "t": "Tier 2 fade and deductions",
   "at": 242,
   "b": [
    { "head": [ "Years left", "Haircut", "Counts" ], "row": [ [ "4 to 5 years", "20%", "80%" ], [ "3 to 4 years", "40%", "60%" ], [ "2 to 3 years", "60%", "40%" ], [ "1 to 2 years", "80%", "20%" ], [ "Under 1 year", "100%", "0%" ] ]
    },
    { "p": "Deduct from CET1: goodwill, intangibles, losses, loss-based deferred tax assets, own shares, and cross-holdings. Timing tax assets qualify up to **10%** of CET1. Undisclosed reserves are excluded."
    },
    { "p": "Premises revaluation counts at **45%** (55% discount; two valuers every 3 years) in CET1 or Tier 2. Foreign Currency Translation Reserve (FCTR) counts at **75%** in CET1. Risk-weight density = RWA ÷ total assets."
    }
   ]
  },
  {
   "t": "India minimums vs Basel floor",
   "at": 419,
   "b": [
    { "head": [ "Layer", "India floor", "With CCB" ], "row": [ [ "CET1", "5.5%", "8.0%" ], [ "Tier 1", "7.0%", "9.5%" ], [ "Total CRAR", "9.0%", "11.5%" ] ]
    },
    { "p": "Capital Conservation Buffer (**CCB**) adds **2.5%** CET1 on top. Global Basel floors are 1 point lower: 4.5%, 6%, 8% (10.5% with CCB). AT1 fills at most **1.5%** and Tier 2 **2%** of the minimum; extra CET1 fills lower gaps, never the reverse."
    },
    { "p": "Test every line separately. Old 100% Tier 2 and 15% PDI caps no longer apply under current RBI rules."
    }
   ]
  },
  {
   "t": "CCB payout bands and gaps",
   "at": 591,
   "b": [
    { "head": [ "CET1 ratio band", "Retain", "Max payout" ], "row": [ [ "5.5% to 6.125%", "100%", "0%" ], [ ">6.125% to 6.75%", "80%", "20%" ], [ ">6.75% to 7.375%", "60%", "40%" ], [ ">7.375% to 8.0%", "40%", "60%" ], [ "Above 8.0%", "0%", "100%" ] ]
    },
    { "p": "A thin CCB caps all payouts together: dividends, buybacks, discretionary bonuses, and AT1 coupons. Draw CCB only under genuine stress, plan rebuild in ICAAP, and use the lower of standalone or consolidated ratios."
    },
    { "trap": "“9% CET1 with zero AT1 and Tier 2 fills CCB.” No. CET1 first fills the 3.5% lower slots inside the 9% floor, leaving CCB empty (100% retention)."
    }
   ]
  },
  {
   "t": "Reverse RWA and 2-year growth",
   "at": 467,
   "b": [
    { "p": "Reverse RWA (Tier 1 ₹3,600 crore at 9%):"
    },
    { "calc": { "t": "RWA in crore", "keys": [ "3600", "÷", "9", "×", "100", "=" ], "a": "₹40,000 crore" }
    },
    { "p": "Two-year growth: RWA ₹80,000 crore (+25% yearly); CET1 ₹7,000 crore (+1% of closing RWA yearly):"
    },
    { "calc": { "t": "Year 2 RWA", "keys": [ "80000", "×", "1.25", "×", "1.25", "=" ], "a": "₹1,25,000 crore", "note": "CET1 = 7,000 + 1,000 + 1,250 = ₹9,250 crore; 8% needs ₹10,000 crore (short ₹750 crore)." }
    },
    { "trap": "Do not add 25% + 25% = 50%; growth compounds. Read 0.01% as 1 in 10,000."
    }
   ]
  },
  {
   "t": "CCyB and India’s three D-SIBs",
   "at": 858,
   "b": [
    { "p": "**Countercyclical Capital Buffer (CCyB)** is **0% to 2.5%** CET1 (currently **0%**). Triggered by **credit-to-GDP gap** (3 to 15 percentage points, with gross NPA growth) on 4 quarters’ notice."
    },
    { "head": [ "D-SIB (Nov 2026)", "Bucket", "Extra (Total CET1)" ], "row": [ [ "State Bank of India", "Bucket 4", "0.80% (8.8%)" ], [ "HDFC Bank", "Bucket 2", "0.40% (8.4%)" ], [ "ICICI Bank", "Bucket 1", "0.20% (8.2%)" ] ]
    },
    { "p": "Scored since 2014 on size, interconnectedness, substitutability, and complexity; Bucket 5 (1.0%) stays empty. Foreign G-SIB branches hold pro-rata home surcharge (or higher D-SIB); wholly owned subsidiaries follow domestic rules."
    }
   ]
  },
  {
   "t": "Leverage ratio: both ways",
   "at": 1116,
   "b": [
    { "p": "**Leverage ratio** = Tier 1 ÷ total unweighted exposure (no netting or collateral). Floor: **4%** D-SIBs, **3.5%** others; disclosed quarterly, met daily. April 2027 adds gross exposure and foreign G-SIB branch buffer."
    },
    { "calc": { "t": "Max exposure (Tier 1 ₹4,200 cr, 3.5%)", "keys": [ "4200", "÷", "3.5", "×", "100", "=" ], "a": "₹1,20,000 crore", "note": "For D-SIB (4%): ₹1,05,000 crore." }
    },
    { "trap": "“Use total capital in the numerator.” No. Leverage ratio uses **Tier 1** only."
    }
   ]
  },
  {
   "t": "Four RBI updates from 2026",
   "at": 1302,
   "b": [
    { "head": [ "Change", "Rule and effective date" ], "row": [ [ "Quarterly profit", "25% bad-loan provision deviation check removed (8 May 2026)" ], [ "IFR discontinued", "Investment Fluctuation Reserve ended 18 May 2026; shifted to ordinary reserves (not Tier 2)" ], [ "General provisions", "From 1 April 2027, Stage 1 and 2 expected credit loss provisions (same 1.25% cap)" ], [ "Dividend bands", "From FY 2026 to 2027: zero dividend at 8% + z or below; up to 75% of adjusted profit (less half of net NPAs) above it" ] ]
    },
    { "key": "z is the D-SIB surcharge (0 for others). CCB caps all payouts up to 8%; dividends require above 8% + z."
    }
   ]
  },
  {
   "t": "Full case: Harbour Bank",
   "at": 1417,
   "b": [
    { "p": "Non-D-SIB. RWA ₹50,000 cr; CET1 ₹3,500 cr, AT1 ₹750 cr, Tier 2 ₹1,000 cr; exposure ₹1,15,000 cr."
    },
    { "steps": [ [ "Ratios", "CET1 7%, Tier 1 8.5% (₹4,250 cr), CRAR 10.5%." ], [ "Payouts", "At 7% CET1 (no gap fill), retain 60% (max 40% payouts); zero dividend." ], [ "Gap", "Needs 1% CET1 = **₹500 crore** for 8%." ], [ "Leverage", "4,250 ÷ 1,15,000 = **3.70%**: passes 3.5%, fails 4%." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1590,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Premises revaluation reserve is ₹600 crore. How much counts as capital?", "A ₹200 crore Tier 2 bond has 1.5 years left. How much counts?", "Tier 1 is ₹9,000 crore and leverage ratio is 5%. Find exposure.", "Corporate loans ₹600 cr (100%), housing ₹600 cr (50%), CET1 ₹42 cr. Shortfall vs 5.5%?", "Tier 1 is ₹2,800 cr at 8%. Find RWA and max AT1 inside minimum.", "True or false: Investment Fluctuation Reserve still counts in Tier 2." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1590,
   "b": [
    { "ask": [ "**₹270 crore.** After the 55% discount, 45% of 600 counts.", "**₹40 crore.** The 1 to 2 year band cuts 80%, leaving 20%.", "**₹1,80,000 crore.** 9,000 ÷ 5 × 100.", "**₹7.5 crore.** RWA = 600 + 300 = 900; 5.5% is 49.5; 49.5 minus 42.", "**₹35,000 crore; ₹525 crore.** RWA = 2,800 ÷ 8 × 100; AT1 cap = 1.5%.", "**False.** IFR was discontinued on 18 May 2026 and shifted to ordinary reserves." ]
    },
    { "p": "Missed one? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1856,
   "b": [
    { "p": "Cover the right side. Say each answer, then check."
    },
    { "gaps": [ [ "India floor (with CCB)?", "5.5%, 7%, 9% (8%, 9.5%, 11.5%)" ], [ "AT1 trigger and call?", "6.125% CET1; 5 years + RBI approval" ], [ "General provisions cap?", "1.25% credit RWA (no specific NPA)" ], [ "Revaluation and FCTR?", "45% (55% cut) and 75% (25% cut)" ], [ "CCyB range and trigger?", "0% to 2.5% CET1; credit-to-GDP gap; 0% now" ], [ "India’s three D-SIBs?", "SBI 0.80%, HDFC 0.40%, ICICI 0.20%" ], [ "Leverage formula, floors?", "Tier 1 ÷ exposure; 4% D-SIB, 3.5% others" ], [ "Zero dividend threshold?", "CET1 at 8% + z or below" ], [ "9% CET1, no AT1 or T2?", "CCB empty; 100% retention" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Two Indian banks have the exact same twelve per cent capital ratio and healthy profits, yet RBI lets only one of them pay out freely to its shareholders. By the middle of this class, you'll calculate why.
[14] Last class ended on this: Basel One's Tier One mixed equity, preference shares and disclosed reserves. Which single piece does Basel Three value most?
[29] Common equity: paid-up equity shares and the reserves kept back from profits. It comes first because it absorbs losses immediately on any ordinary day, and the bank never has to repay it.
[42] Now look at our two twelve-per-cent banks. Bank One holds ten per cent in common equity. Bank Two holds only seven and a half per cent in common equity, filling the remaining four and a half per cent with preference shares and bonds, enough to fill their own share of the minimum.
[60] Both earn good profits. Which one will RBI let pay out less, and how much less? Keep your guess; you'll work it out yourself in chapter two.
## Chapter 1 · What counts as capital
[75] Think of regulatory capital as a three-layer stack of bricks. At the bottom sits the strongest layer: Common Equity Tier One, CET one for short.
[85] Inside CET one go two familiar buckets: first, paid-up equity shares and share premium; second, disclosed reserves, including statutory reserves, capital reserves from selling assets, other free reserves, last year's profit and loss balance, and the AFS reserve on available-for-sale bonds, where a negative balance comes off.
[107] Current-year profit can also count every quarter if the quarterly accounts are audited or under limited review, after setting aside a pro-rata share for expected dividends.
[118] The next layer up is Additional Tier One, AT one, made of perpetual instruments with no maturity date: perpetual non-cumulative preference shares, PNCPS, and perpetual debt instruments, PDI.
[132] Non-cumulative is the crucial word: if the bank skips a coupon or dividend, it is gone forever and does not pile up. The bank can call these instruments back only after at least five years, and only with RBI's prior approval.
[147] AT one bonds carry a pre-specified trigger, like a tripwire. If common equity falls to six point one two five per cent of risk-weighted assets, these bonds are written down or turned into shares, so their holders take the loss while the bank is still open.
[164] CET one and AT one together form Tier One. On top sits Tier Two, with two main pieces: general provisions kept as an unallocated cushion for standard assets, capped at one point two five per cent of credit risk-weighted assets, and subordinated bonds with at least five years' original maturity.
[185] Watch one classic slip: a specific provision against a loan that has already turned bad, a non-performing asset or NPA, is not capital. It is already spoken for; only the general cushion counts.
[199] And one more thing eats capital. When RBI inspects the bank and finds that provisions on bad loans were too low, the missing amount must be booked. It eats the profit, and so it eats the capital, and the ratio falls.
[214] These layers sit in that order for one clear reason: Tier One is going-concern capital that absorbs losses while the bank keeps operating, while Tier Two is gone-concern capital that absorbs losses only in liquidation. Which layer do depositors want more of?
[235] Going-concern capital, of course. A bank that has to be wound up before its cushion works has already failed them.
[242] Tier Two subordinated bonds follow a simple five-year countdown: once a bond enters its last five years, it loses twenty per cent of its capital value every year. So four to five years left knocks off twenty per cent, three to four knocks off forty, two to three sixty, one to two eighty, and under one year nothing counts.
[264] Try one quickly: a Tier Two bond of five hundred crore rupees has two and a half years left to maturity. How much counts as capital?
[281] Two hundred crore. Two and a half years sits in the two-to-three-year band, so sixty per cent is knocked off and forty per cent of five hundred crore counts.
[291] Next come deductions, items that look like capital on paper but cannot absorb real losses: goodwill and other intangibles, current and brought-forward losses, deferred tax assets arising from past losses, and any investments in the bank's own shares. All of these are deducted straight from common equity.
[310] Two smaller ones to know. If two banks buy each other's capital, no new money has come in, so that cross holding is deducted. And tax assets that come only from timing differences are allowed, but only up to ten per cent of common equity.
[325] Revaluation reserves on bank premises are another favourite question: upward gains on a building can count, but after a fifty-five per cent discount, so forty-five per cent counts, provided two independent valuers assess the property at least once every three years. The bank may place the qualifying portion in common equity or Tier Two.
[346] One close cousin: a bank with branches abroad keeps a Foreign Currency Translation Reserve, FCTR, for exchange-rate differences in their accounts. It counts as common equity after a twenty-five per cent discount, so seventy-five per cent counts.
[363] That fifty-five per cent discount came up in December twenty twenty-six. Watch the wording closely: a fifty-five per cent discount means forty-five per cent counts.
[374] And one leftover from nineteen ninety-six: Tier Three short-term bonds for market risk no longer exist. Basel Three eliminated Tier Three completely.
[385] Tier One is going-concern capital while the bank runs; Tier Two is gone-concern capital in liquidation. Goodwill and losses come out of common equity, and property revaluation counts at forty-five per cent.
[399] Two old textbook words, so they don't surprise you. Undisclosed reserves were a Tier Two item in the first Basel rules; under today's RBI rules you do not count them. And risk-weighted assets divided by total assets is called risk-weight density: it tells you how risky the average rupee of the bank is.
## Chapter 2 · The minimums and the conservation buffer
[419] Now let's put RBI's exact percentages on those three layers, all measured against risk-weighted assets.
[429] Minimum CET one is five point five per cent. Minimum Tier One is seven per cent. Minimum total capital, CRAR, is nine per cent.
[439] Subtract those minimums and the caps fall right out: seven minus five point five means AT one can fill at most one point five per cent of the minimum, and nine minus seven means Tier Two can fill at most two per cent.
[453] Put rupees on it. Say risk-weighted assets are forty thousand crore. One and a half per cent of that is six hundred crore, the most AT one can fill. Two per cent is eight hundred crore, the most Tier Two can fill.
[467] Papers also ask it backwards. Tier One is three thousand six hundred crore and the Tier One ratio is nine per cent. So what were the risk-weighted assets? Three thousand six hundred, divided by nine, times one hundred: forty thousand crore.
[483] Extra common equity can always step up to fill Tier One or total capital gaps, and extra AT one can fill a Tier Two gap, but nothing lower can ever stand in for common equity.
[495] Two older Basel One and Two limits still appear in some textbooks: Tier Two up to one hundred per cent of Tier One, and perpetual debt up to fifteen per cent of Tier One. Neither exists in today's RBI rules, where the caps are one point five and two per cent of risk-weighted assets; pick a hundred or fifteen only if an exam question names the old rule and offers only the old figure.
[520] Now add the first buffer: the capital conservation buffer, CCB, equal to two point five per cent of risk-weighted assets, held entirely in common equity. Does it sit inside the nine per cent minimum, or on top of it?
[538] On top. The nine per cent is the floor and the buffer sits above it. Add two point five to each step: CET one plus buffer is eight per cent, Tier One plus buffer is nine point five per cent, and total capital plus buffer is eleven point five per cent.
[556] So when the paper shows a table of banks, test each line by itself. A bank can clear nine per cent in total and still fail Tier One at seven, or miss the eleven point five with the buffer.
[569] Basel's global minimums are one percentage point lower at every step: four point five, six, and eight, plus the same two point five buffer, giving ten point five per cent in all. India keeps its bar one full point higher.
[583] July twenty twenty-four and June twenty twenty-six both asked for that eight per cent, common equity plus buffer.
[591] It is called a buffer rather than a minimum because a bank is allowed to dip into it during genuine stress. What it cannot do while the buffer is thin is keep distributing profits freely.
[602] So RBI puts a conservation tap on all distributions: dividends, share buybacks, discretionary staff bonuses, and AT one coupons. The deeper common equity falls inside the buffer, the larger the share of earnings the bank must retain.
[618] You can build the five bands yourself. Start at five point five and step up by zero point six two five each time, to six point one two five, six point seven five, seven point three seven five, and eight. Retention starts at one hundred per cent and drops twenty points a band, eighty, sixty, forty, and then zero above eight.
[639] Now solve our opening puzzle. Bank Two has common equity of seven and a half per cent. Which band is it in, and what share of earnings must it keep back?
[656] Seven point five sits between seven point three seven five and eight, so it must retain forty per cent, capping all payouts together at sixty per cent of earnings. Bank One, at ten per cent common equity, has no buffer cap. Same twelve per cent total ratio, very different freedom, and dividends themselves face an even tighter rule that we'll see shortly.
[680] Watch one subtle RBI example: a bank holds nine per cent common equity, with zero AT one and zero Tier Two. Is its conservation buffer full?
[696] Empty. Common equity must first fill the one point five per cent AT one slot and the two per cent Tier Two slot inside the nine per cent floor, leaving zero for the buffer and forcing one hundred per cent retention.
[710] Three quick rules on using the buffer: draw it down only under genuine stress rather than to chase market share; put a plan to rebuild it into the bank's ICAAP, its own capital assessment from our Pillar Two class; and when the standalone bank ratio and the consolidated group ratio differ, follow the lower one for payout limits.
[733] Past papers take this one step further and let two or three years pass. The bank's loans grow, a little profit is added every year, and you must say if common equity still reaches eight per cent. It is only slow work, so let's do one together.
[749] Risk-weighted assets are eighty thousand crore, and they grow by twenty-five per cent every year. Common equity is seven thousand crore. Each year the bank keeps profits equal to one per cent of that year's closing risk-weighted assets. We want the position after two years.
[766] Year one. Eighty thousand times one point two five is one lakh. One per cent of that is one thousand, so common equity becomes eight thousand.
[776] Your turn for year two. Grow the assets first, then add the profit. What is common equity now, and is it eight per cent?
[797] One lakh times one point two five is one lakh twenty-five thousand. One per cent is one thousand two hundred and fifty, so common equity is nine thousand two hundred and fifty. Eight per cent of one lakh twenty-five thousand is ten thousand.
[812] So the bank is short by seven hundred and fifty crore. It earned a profit in both years, and still it fell behind, because its loans grew faster than its capital.
[822] Two slips to avoid. Do not add twenty-five and twenty-five and call it fifty per cent; growth sits on growth. And read the profit rate slowly: a recalled question had zero point zero one per cent, and that is one rupee in every ten thousand, not one in a hundred.
[842] Hold those minimums together: India's floor is five point five, seven, and nine, plus two point five of conservation buffer in common equity on top, taking the totals to eight, nine and a half, and eleven point five.
## Chapter 3 · Buffers that switch on, and the biggest banks
[858] Now meet the conservation buffer's cousin: the countercyclical capital buffer, which moves against the credit cycle, building up during a lending boom and releasing during a downturn.
[872] Regulators use it for two jobs: slowing down excessive credit growth during a boom, and releasing capital in a slump so banks keep lending to the real economy.
[883] It ranges from zero to two point five per cent of risk-weighted assets, held entirely in common equity.
[889] RBI's main trigger is the credit-to-GDP gap, meaning how far total bank credit as a share of gross domestic product has climbed above its long-term trend, read alongside gross NPA growth.
[903] The buffer activates once that gap crosses three percentage points and reaches the full two point five per cent at fifteen percentage points. Banks normally receive four quarters' advance notice, often in the year's first bi-monthly monetary policy statement.
[918] Today India's countercyclical buffer stands at zero: the framework is in place, and in its May twenty twenty-six review RBI confirmed there is no need to activate it.
[929] Now the biggest banks. Some banks are so large and so tied to everyone else that their fall would shake the whole system. Too big to fail, people say. Basel's answer: make them hold more common equity.
[944] There are two labels to separate: a G-SIB is a global systemically important bank named globally, while a D-SIB is a domestic systemically important bank named by the home regulator, RBI in India.
[957] RBI scores banks each year on four factors: size, interconnectedness, substitutability, meaning how hard it is to replace their services, and complexity. The framework began in twenty fourteen.
[971] The extra common equity surcharge runs in five buckets of zero point two zero per cent each, from bucket one at zero point two zero up to bucket five at one per cent, with bucket five kept empty as a deterrent against growing even more systemic.
[986] Can you name India's three D-SIBs and their current buckets?
[996] State Bank of India in bucket four at zero point eight zero per cent, HDFC Bank in bucket two at zero point four zero per cent, and ICICI Bank in bucket one at zero point two zero per cent, confirmed in RBI's November twenty twenty-six list.
[1014] Watch older study notes that list SBI at zero point six zero and HDFC Bank at zero point two zero: those applied only until March twenty twenty-five, before the move to buckets four and two took effect on the first of April, twenty twenty-five.
[1031] The D-SIB surcharge sits on top of the conservation buffer, in common equity, so just add it to eight per cent. State Bank of India, HDFC Bank, ICICI Bank: how much common equity does each one need to clear all its buffers?
[1059] State Bank of India needs eight point eight per cent, HDFC Bank eight point four, and ICICI Bank eight point two.
[1068] Now for a foreign global bank working in India: if it runs as branches here, it carries its home global surcharge in proportion to its Indian risk-weighted assets, or the higher figure if RBI also names it a D-SIB. If it incorporates here as a wholly owned subsidiary, RBI treats it like a domestic Indian bank with no global surcharge.
[1091] Both D-SIB names and buckets came up in December twenty twenty-three and December twenty twenty-six. So remember: countercyclical buffer runs from zero to two point five in common equity and sits at zero today; D-SIBs hold extra common equity, State Bank zero point eight, HDFC Bank zero point four, ICICI Bank zero point two.
## Chapter 4 · The leverage ruler, and what changed in twenty twenty-six
[1116] Now step back from risk weights altogether. Every ratio so far divides by risk-weighted assets, which leaves one big danger if those weights underestimate risk.
[1130] Before the crisis of two thousand eight, some banks looked well capitalised on risk weights, yet had piled up huge assets on little capital. So Basel Three added a second ruler, with no weights at all. The leverage ratio.
[1145] Leverage ratio equals Tier One capital divided by the exposure measure. Notice the numerator is Tier One, not total capital, and the exposure measure counts everything: on-balance-sheet loans and investments, derivatives, repo-style transactions, meaning short-term cash borrowing backed by securities, and off-balance-sheet commitments.
[1167] No risk weights, no netting a loan against a deposit, no collateral taken off. That's the point. It's a simple backstop behind the risk-based ratios.
[1177] India's minimums are four per cent for D-SIBs and three and a half per cent for all other banks. Banks disclose it at each quarter end, yet must comply every single day.
[1189] Try it forward first: a bank has Tier One of six thousand three hundred crore and an exposure measure of one lakh fifty thousand crore. What is its leverage ratio?
[1210] Six thousand three hundred divided by one lakh fifty thousand is zero point zero four two, or four point two per cent, comfortably above both minimums.
[1220] Now work it backward, the shape exams favour: a non-D-SIB bank has Tier One of four thousand two hundred crore. What is the maximum exposure it can carry at three and a half per cent? Pause or follow along.
[1242] Divide Tier One by zero point zero three five: four thousand two hundred divided by three point five gives one thousand two hundred, times one hundred gives one lakh twenty thousand crore.
[1254] If that same bank were a D-SIB at four per cent, its cap would be tighter: four thousand two hundred divided by four, times one hundred, gives one lakh five thousand crore.
[1266] Of everything in this class, the leverage ratio minimums are asked most: June twenty twenty-three, December twenty twenty-three, December twenty twenty-four and June twenty twenty-six, often working backward from Tier One to maximum exposure.
[1281] From April twenty twenty-seven, RBI brings in Basel's twenty seventeen gross exposure measure and an extra leverage buffer for foreign G-SIB branches, while the minimums stay at four per cent for D-SIBs and three and a half per cent for every other bank. Keep that second ruler sharp: Tier One over total unweighted exposure.
[1302] Before our case study, note four twenty twenty-six RBI changes that can show up on the paper. First, quarterly profits: the old rule checking whether quarterly bad-loan provisions deviated more than twenty-five per cent from their four-quarter average was removed on the eighth of May, twenty twenty-six.
[1320] Second, the investment fluctuation reserve, IFR, a reserve banks once built from bond profits against falling bond prices, was discontinued from the eighteenth of May, twenty twenty-six, with its balance shifted into ordinary reserves. Any option claiming IFR still counts in Tier Two is outdated.
[1341] Third, from the first of April, twenty twenty-seven, general provisions in Tier Two become provisions for expected future losses on loans that are still performing, called Stage One and Stage Two expected credit loss provisions, keeping the same one point two five per cent cap on credit risk-weighted assets.
[1360] Fourth, new dividend rules apply from financial year twenty twenty-six to twenty-seven: dividend eligibility depends on common equity in bands from eight per cent up to twenty, plus zed for the bank's D-SIB surcharge, zero for non-D-SIBs. At eight per cent plus zed or below, no dividend is allowed at all.
[1382] Above eight per cent plus zed, banks may pay a rising share of adjusted profit after deducting half of net NPAs, capped at seventy-five per cent of profit.
[1393] Keep the two payout tables separate: the conservation buffer table runs from five point five to eight per cent and caps all distributions together; the dividend table starts right where it ends, allowing zero dividend at eight per cent plus zed or below.
[1409] With those four updates clear, let's put the entire capital stack and leverage ratio to work in one realistic case.
## A branch case
[1417] Meet Harbour Bank, not a D-SIB, with risk-weighted assets of fifty thousand crore. Its capital layers are easy to hold: common equity three thousand five hundred crore, AT one seven hundred and fifty crore, and Tier Two one thousand crore.
[1434] Step one: calculate Harbour Bank's CET one, Tier One, and total capital ratios. Pause if you have a calculator, or follow along.
[1458] Three thousand five hundred divided by fifty thousand is seven per cent for CET one. Add seven hundred and fifty of AT one to get four thousand two hundred and fifty, giving eight point five per cent for Tier One. Add one thousand of Tier Two to get five thousand two hundred and fifty, giving ten point five per cent for total capital.
[1479] Step two: Harbour Bank wants to pay a dividend and staff bonuses. At seven per cent common equity, what share of earnings must it conserve under the buffer, can it pay any dividend under the twenty twenty-six rules, and how much more common equity would fill the buffer?
[1503] AT one is one point five per cent and Tier Two is two per cent, so common equity fills no gaps. At seven per cent CET one, between six point seven five and seven point three seven five, it must retain sixty per cent, capping all distributions at forty per cent. For the dividend itself, since seven is at or below eight per cent, the twenty twenty-six rules allow zero dividend. To reach eight per cent and clear the buffer, it needs one per cent more of fifty thousand crore, which is five hundred crore.
[1538] Step three: now bring in its unweighted exposure measure of one lakh fifteen thousand crore. With Tier One of four thousand two hundred and fifty crore, does Harbour Bank pass the leverage ratio today, and would it pass as a D-SIB?
[1562] Four thousand two hundred and fifty divided by one lakh fifteen thousand is about three point seven zero per cent. That passes the three and a half per cent non-D-SIB minimum, though it would fail the four per cent D-SIB bar.
[1577] Watch the two slips in that case: using total capital instead of Tier One for the leverage ratio, and assuming a ten point five per cent total ratio permits a dividend when common equity still sits inside the buffer.
## Past-exam round
[1590] Now ten short exam-style questions on the capital stack. Question one: a bank revalues its premises and creates a reserve of six hundred crore. How much counts as capital?
[1607] Two hundred and seventy crore, because forty-five per cent of six hundred counts after the fifty-five per cent discount. Next, question two, spot the one false statement. First: minimum CET one is five point five per cent. Second: the conservation buffer is two point five per cent. Third: minimum Tier One is nine per cent. Which statement is false?
[1637] The third statement, because minimum Tier One is seven per cent. Next, question three: what is India's minimum total capital including the conservation buffer, and what is Basel's global figure?
[1655] Eleven point five per cent in India, and ten point five per cent under Basel. Next, question four: which of these is not a D-SIB: State Bank of India, Axis Bank, HDFC Bank, or ICICI Bank?
[1673] Axis Bank. Next, question five: a bank's leverage ratio is five per cent and its Tier One is nine thousand crore. What is its exposure measure? Pause or follow along.
[1693] One lakh eighty thousand crore: nine thousand divided by five is one thousand eight hundred, times one hundred. Next, question six: what is the primary indicator RBI uses for the countercyclical capital buffer?
[1711] The credit-to-GDP gap, read alongside gross NPA growth. Next, question seven: a Tier Two bond of two hundred crore has one and a half years remaining. How much counts as capital?
[1735] Forty crore, because the one-to-two-year band knocks off eighty per cent, leaving twenty per cent of two hundred. Question eight: in the twenty twenty-six dividend rules, what does the letter zed stand for?
[1751] The bank's D-SIB surcharge, zero if it is not a D-SIB. Question nine, to type without options. Corporate loans of six hundred crore at one hundred per cent, housing loans of six hundred crore at fifty per cent, and common equity of forty-two crore. How much is missing against the five point five per cent minimum?
[1793] Seven and a half crore. The risk-weighted assets are six hundred plus three hundred, nine hundred. Five point five per cent of nine hundred is forty-nine and a half, and the bank has forty-two. Last, question ten: Tier One is two thousand eight hundred crore and the Tier One ratio is eight per cent. Find the risk-weighted assets, and the most AT one can fill inside the minimum.
[1837] Two thousand eight hundred, divided by eight, times one hundred: thirty-five thousand crore. One and a half per cent of that is five hundred and twenty-five crore. If most of these came easily, the capital stack is solid; if leverage or payout bands slowed you down, replay those two sections.
## Building it back
[1856] Now put the whole stack back up without me. The layers, bottom to top, and what comes out?
[1866] At the base sits going-concern Tier One, led by common equity and backed by AT one, with gone-concern Tier Two on top; goodwill and losses come straight out of common equity, while qualifying property revaluation counts at forty-five per cent. The minimums and the buffer?
[1888] India sets its floor at five point five, seven, and nine, with two point five per cent of conservation buffer in common equity on top, taking the bars to eight, nine and a half, and eleven point five, and payouts tighten whenever common equity is at or below eight. The switch-on buffer and the big banks?
[1912] The countercyclical buffer, zero to two point five per cent in common equity and zero today, plus the D-SIB surcharges of zero point eight for State Bank, zero point four for HDFC Bank, and zero point two for ICICI Bank. And the second ruler?
[1932] Beside the whole stack stands the unweighted leverage ratio, Tier One over total exposure: four per cent for D-SIBs and three and a half for every other bank.
## Close
[1942] So now you have every layer of capital and what comes out of it, India's minimums and buffers, the payout limits, the D-SIB surcharges, and the leverage ratio both ways.
[1954] One quick calculation to carry into next class: a loan of one hundred crore requires eleven and a half per cent capital on its risk-weighted amount. Work out how much capital it needs at a one hundred per cent risk weight, and how much at a fifty per cent risk weight.
[1971] Coming up: where those risk weights come from, loan by loan, and the items that never sit on the balance sheet at all.
[1979] That wraps up the capital stack and the leverage ratio. Take a break, and next class we'll see how loans themselves get risk weights.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
