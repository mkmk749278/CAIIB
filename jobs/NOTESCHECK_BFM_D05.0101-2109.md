# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D05 · 2027-01-01 21:09 IST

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
 "id": "D05",
 "title": "Interest rate risk: gap, NII and NIM",
 "line": "Spot rate-risk sources, build repricing gaps, and compute NII and NIM.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Interest Rate Risk (IRR)", "arms": [ [ "Six sources", [ "Gap, basis, embedded options", "Yield curve, price, reinvestment", "Plus net interest position risk" ] ], [ "Repricing gap", [ "Gap = RSA minus RSL", "Positive: gains when rates rise", "Negative: gains when rates fall" ] ], [ "NII & NIM", [ "Change in NII = Gap × rate change", "Reverse unpaid NPA interest first", "NIM uses average total assets" ] ], [ "RBI views & tools", [ "Earnings (TGA) vs MVE (DGA)", "Outlier: 200 bps cuts MVE > 20%", "IRRBB has no start date yet" ] ] ] }
    }
   ]
  },
  {
   "t": "Why IRR matters & deregulation",
   "at": 92,
   "b": [
    { "p": "RBI freed most interest rates by **1997**, and savings deposit rates last in **October 2011**. **IRR** (Interest Rate Risk) is the chance a rate move hurts **NII** (Net Interest Income = interest earned − interest paid) or **net worth** (assets − liabilities)."
    },
    { "p": "**Repricing** is when a loan or deposit rate changes: at maturity or next reset, **whichever comes earlier**. In the **trading book**, price matters most; in the **banking book**, loans and deposits stay till maturity."
    }
   ]
  },
  {
   "t": "The six sources of rate risk",
   "at": 149,
   "b": [
    { "head": [ "Source", "What happens" ], "row": [ [ "Gap (mismatch) risk", "Assets & liabilities reprice on different dates (5-yr fixed loan, 1-yr deposits)" ], [ "Basis risk", "**Same period**, different benchmarks move by **different magnitudes** (incl. off-balance-sheet; cuts both ways)" ], [ "Embedded option risk", "Borrowers prepay when rates fall; depositors break FDs when rates rise (always hurts bank)" ], [ "Yield curve risk", "Different maturities on a flattening/steepening curve (364d vs 182d T-Bills)" ], [ "Price risk", "Market yields rise -> bond prices fall -> loss if sold early" ], [ "Reinvestment risk", "Coupons/repayments return and must be lent again at lower rates" ] ]
    },
    { "p": "RBI adds a 7th: **net interest position risk** (more earning assets than paying liabilities -> falling rates cut NII)."
    }
   ]
  },
  {
   "t": "Basis vs yield curve & gap trap",
   "at": 281,
   "b": [
    { "sides": [ [ "Basis risk", "Same period", "3-month T-Bill loans vs 3-month repo deposits moving by different amounts." ], [ "Yield curve risk", "Different periods", "364-day T-Bill assets vs 182-day T-Bill liabilities when the curve twists." ] ]
    },
    { "trap": "“A 2-year loan funded by 6-month deposits is reinvestment risk.” Wrong. Deposits renewing while the loan runs on is **gap (mismatch) risk**; reinvestment risk is about cash coming back to be lent again."
    }
   ]
  },
  {
   "t": "Traditional Gap Analysis (TGA)",
   "at": 385,
   "b": [
    { "p": "RBI’s **IRS** (**Interest Rate Sensitivity**, not Interest Rate Swap!) statement sorts items into buckets from **1 to 28 days**, **29 days to 3 months**, **>3 to 6 months**, up to **>15 years**, plus a **non-sensitive** column."
    },
    { "p": "Place each item by the **earlier of maturity or next reset** (e.g., 5-yr floating loan resetting in 5 months -> >3 to 6 months). Savings deposits and home loans use behavioural studies."
    },
    { "key": "Non-sensitive: cash, buildings, capital, reserves, and current deposits (zero interest)."
    }
   ]
  },
  {
   "t": "RSA, RSL, gap, and gap ratio",
   "at": 463,
   "b": [
    { "p": "**Repricing Gap = RSA − RSL** (Rate Sensitive Assets − Rate Sensitive Liabilities). **Gap Ratio = RSA ÷ RSL** (>1 asset-sensitive; <1 liability-sensitive, e.g., 800 ÷ 1,000 = **0.80**)."
    },
    { "p": "South Bank 1-yr gap: RSA = 4,200 + 1,100 + 500 = **₹5,800 cr** (drop cash 300, buildings 400). RSL = 3,600 + 900 + 700 = **₹5,200 cr** (drop current deposits 600, capital 800). Gap = **+₹600 crore**."
    },
    { "p": "Given total balance sheet (₹12,000 cr) and non-sensitive items: subtract non-sensitive (12,000 − 900 = 11,100; 12,000 − 1,500 = 10,500 -> +₹600 cr)."
    },
    { "trap": "“Include ₹600 crore of current deposits in RSL.” Wrong. Current deposits pay zero interest; including them hides the true gap."
    }
   ]
  },
  {
   "t": "Four boxes: signs and NII change",
   "at": 605,
   "b": [
    { "head": [ "Gap sign", "Rates rise", "Rates fall" ], "row": [ [ "Positive (Asset-sensitive, RSA > RSL)", "NII rises", "NII falls" ], [ "Negative (Liability-sensitive, RSL > RSA)", "NII falls", "NII rises" ] ]
    },
    { "p": "**Change in NII = Gap × Rate change** (1 bps = 0.01%; multiply by days ÷ 365 for part-year)."
    },
    { "calc": { "t": "South Bank: +₹600 cr, +75 bps", "keys": [ "600", "×", "0.0075", "=" ], "a": "+₹4.50 crore" }
    },
    { "calc": { "t": "Coastal Bank: −₹800 cr, +50 bps", "keys": [ "800", "×", "0.005", "=" ], "a": "−₹4 crore", "note": "Keying 50 instead of 0.50% gives ₹400 crore. Two minuses make a plus." }
    },
    { "calc": { "t": "Part-year: +₹400 cr, +1%, 182 days", "keys": [ "400", "×", "0.01", "×", "182", "÷", "365", "=" ], "a": "+₹1.99 crore" }
    }
   ]
  },
  {
   "t": "NIM and NPA interest reversal",
   "at": 897,
   "b": [
    { "p": "**NIM** (Net Interest Margin) = **NII ÷ Average Total Assets × 100** (RBI’s rule; use average earning assets only if the question names or gives only earning assets, as a smaller base gives a higher NIM)."
    },
    { "p": "**NPA reversal**: unpaid accrued interest on NPAs must come back out of interest earned before computing NII."
    },
    { "p": "South Bank: earned ₹750 cr − ₹30 cr NPA reversal = ₹720 cr; paid ₹470 cr -> NII = **₹250 cr** (average total assets ₹10,000 cr)."
    },
    { "calc": { "t": "South Bank NIM", "keys": [ "250", "÷", "10000", "×", "100", "=" ], "a": "2.5%", "note": "Skipping reversal gives 2.8%; dividing by ₹8,500 cr earning assets gives 2.94%." }
    }
   ]
  },
  {
   "t": "Six blind spots of gap analysis",
   "at": 1117,
   "b": [
    { "p": "Gap analysis is quick, but blind in **six places**: (1) timing within a bucket, (2) **basis risk**, (3) customer options (prepayments/early withdrawals), (4) non-parallel yield curve twists, (5) long-run net worth (MVE), (6) non-interest fees/costs."
    },
    { "p": "**Basis risk proof**: RSA ₹500 cr, RSL ₹600 cr (gap −₹100 cr). Rates fall 1%: gap predicts +₹1 cr. Yet loans fall 1% (−₹5 cr) while deposits fall 0.5% (−₹3 cr) -> NII actually **falls ₹2 crore**!"
    }
   ]
  },
  {
   "t": "Two RBI views and three tools",
   "at": 1198,
   "b": [
    { "sides": [ [ "Earnings view", "This year’s NII & NIM", "Uses TGA and Board-approved **Earnings at Risk** limit." ], [ "Economic value view", "Net worth (MVE)", "Uses **DGA** (Duration Gap Analysis) to track Market Value of Equity." ] ]
    },
    { "p": "**Outlier bank**: a **200 bps (2%)** rate shock cuts MVE by **more than 20%**. **IRRBB** (Interest Rate Risk in the Banking Book, 6 shock tests) is issued with **no start date yet** (not April 2019)."
    },
    { "key": "Three tools: Gap watches profit, Duration watches net worth, Simulation (static or dynamic) models both."
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 1329,
   "b": [
    { "p": "Coastal Bank: total balance sheet ₹15,000 cr; non-sensitive assets ₹2,200 cr, non-sensitive liabilities ₹1,600 cr; interest earned ₹1,120 cr (incl. ₹40 cr unpaid NPA interest), interest paid ₹780 cr; earning assets ₹11,500 cr opening, ₹12,500 cr closing."
    },
    { "steps": [ [ "RSA, RSL & Gap", "RSA = 15,000 − 2,200 = ₹12,800 cr; RSL = 15,000 − 1,600 = ₹13,400 cr; Gap = **−₹600 crore**." ], [ "Rates fall 50 bps", "−600 × −0.50% = **+₹3 crore** NII change." ], [ "NII & % change", "Earned 1,120 − 40 = ₹1,080 cr; NII = 1,080 − 780 = **₹300 cr**; % change = 3 ÷ 300 × 100 = **+1%**." ], [ "NIM (earning assets)", "Average = (11,500 + 12,500) ÷ 2 = ₹12,000 cr; NIM = 300 ÷ 12,000 × 100 = **2.5%**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1490,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "RSA ₹6,000 crore, RSL ₹7,500 crore; rates rise 75 bps for a year. Find the change in NII.", "RSA ₹3,200 crore, RSL ₹4,000 crore; rates fall 1% for a year. Find the gap and the change in NII.", "Interest earned ₹640 crore, interest paid ₹400 crore; earning assets ₹8,200 crore opening and ₹7,800 crore closing. Find NIM on average earning assets.", "Positive gap ₹500 crore, starting NII ₹250 crore, rates rise 1% for the year. Find the percentage change in NII.", "A loan with a Central Government guarantee is over 90 days overdue. May the bank keep booking interest on accrual basis?", "Gap analysis ignores all except one: timing inside a bucket, basis risk, customer options, or mismatches between buckets. Which one does it measure?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1490,
   "b": [
    { "ask": [ "**−₹11.25 crore.** Gap = −₹1,500 cr; −1,500 × 0.0075 = −11.25 (rise hurts negative gap).", "**Gap −₹800 crore; NII +₹8 crore.** 3,200 − 4,000 = −800; −800 × −0.01 = +8.", "**3%.** NII = 640 − 400 = ₹240 cr; average earning assets = ₹8,000 cr; 240 ÷ 8,000 × 100 = 3%.", "**+2%.** NII rises ₹5 crore (500 × 0.01); 5 ÷ 250 × 100 = +2%.", "**No.** The guarantee keeps it out of NPA until Govt refuses, but income still waits for cash.", "**Mismatches between buckets.** That is what TGA measures; it cannot see the other three." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1691,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Savings deposit rate freed in?", "October 2011 (most rates by 1997)" ], [ "Same period, unequal benchmarks?", "Basis risk (different periods = yield curve)" ], [ "Customers prepay or break FDs?", "Embedded option risk" ], [ "Current deposits in gap table?", "Non-sensitive (zero interest)" ], [ "Positive vs negative gap on rate hike?", "Positive: NII up. Negative: NII down" ], [ "Change in NII formula?", "Gap × change in rate (× days/365 if part-yr)" ], [ "Default NIM denominator?", "Average total assets (earning only if named)" ], [ "RBI outlier bank trigger?", "200 bps shock cuts MVE by > 20%" ], [ "IRRBB start date as at 31 Dec 2026?", "No start date yet (not April 2019)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Bengaluru, South Bank's treasury floor. RBI has just raised its policy rate by one per cent, and Mr. Venkat compares two banks of the exact same ten-thousand-crore size: a year later, South Bank's interest income has grown, while Coastal Bank's has shrunk. Why does the same rate hike help one bank and hurt the other?
[27] Hold your reason; we put exact rupees on that gap today.
[30] Keep that question in mind while we clear one quick warm-up from last class's NARCL sum: the National Asset Reconstruction Company Limited buys bad loans for six hundred crore. How much comes as cash?
[53] Fifteen per cent in cash. Key in six hundred, times, fifteen, per cent: ninety crore.
[60] The other eighty-five per cent comes as security receipts: six hundred minus ninety, five hundred ten crore, paid only as the loans recover.
[70] Where does a rate problem come from, how big is the gap, and what does it cost in rupees and in margin? Three questions, in that order.
## Opening · Two banks, one rate move
[79] Sahana, our Bengaluru branch officer, asks whether higher rates always help a bank. Mr. Venkat smiles. It depends on which side changes its rate first, and that is the repricing gap.
## Chapter 1 · Why rate risk matters, and its six sources
[92] Until the early nineteen-nineties, RBI fixed most rates, so they hardly moved. Then they were freed, mostly by nineteen ninety-seven.
[101] The savings deposit rate came last, in October twenty eleven.
[105] That created a new risk. IRR, interest rate risk: the chance that a move in market rates hurts a bank's profit or net worth.
[115] Profit here means NII, net interest income: interest earned on loans and investments, minus interest paid on deposits and borrowings.
[124] Net worth is what is left for the owners: everything the bank owns, minus everything it owes.
[131] Sahana asks what repricing means. It is the day a loan's or deposit's rate changes: at maturity, or at a reset date.
[140] The trading book holds bonds bought to sell soon, so price matters most. The banking book holds loans and deposits kept to maturity.
[149] Rate trouble comes from six main places, plus one extra on RBI's list. Each one has a branch picture.
[156] First, gap risk, also called mismatch risk. Assets and liabilities mature or change their rates on different dates.
[164] A five-year fixed loan funded by one-year deposits: the deposits renew each year at the new rate, but the loan rate stays put.
[173] Second, basis risk. Items of the same period follow different outside rates, called benchmarks, and those benchmarks move by different amounts.
[182] Say loans follow the Treasury Bill rate, the rate on short government borrowing, and deposits follow the repo rate, RBI's lending rate to banks.
[193] Bill rates rise a little, the repo rate much more, and the margin between them shrinks.
[199] Basis risk has been asked in almost every recent paper, so be very sure of this one.
[205] The full exam wording: rates on different assets, liabilities and off-balance-sheet items change by different magnitudes.
[214] And it cuts both ways. A shift against the bank shrinks NII; a favourable shift expands it.
[221] Third, embedded option risk. Customers hold hidden choices: borrowers repay early when rates fall; depositors break fixed deposits when rates rise.
[233] They use those choices only when it suits them, so it always costs the bank.
[239] Fourth, yield curve risk. The yield curve is the line of rates by period, from overnight to ten years and more.
[246] When short and long rates move differently, the curve flattens or steepens. A bank borrowing short and lending long feels it.
[255] Fifth, price risk. A bond's yield is the return it gives at today's price. When market yields rise, bond prices fall.
[264] So a bond sold early, after a rise in yields, is sold at a loss.
[268] Sixth, reinvestment risk. A bond's yearly interest is called its coupon.
[275] When coupons and loan repayments come back, the bank may have to lend them again at a lower rate.
[281] Do not mix this up with gap risk. One paper asked about a two-year loan funded by six-month deposits.
[288] That is gap or mismatch risk: the deposits must be renewed at new rates while the loan runs on. Reinvestment risk is about money coming back that must be lent again.
[299] RBI's list adds net interest position risk: if a bank has more interest-earning assets than interest-paying liabilities, falling rates cut its NII.
[310] Two situations from Mr. Venkat's desk. Name the risk in each.
[314] Rates fall one per cent, and borrowers repay their fixed loans early. Which risk?
[323] Embedded option risk: the customer's choice, used against the bank.
[328] Loans on the Treasury Bill rate, deposits on the repo rate, both three months, moving unequally. Which risk?
[338] Basis risk: the same period, but different benchmarks moving by different amounts.
[343] Do not mix those two up: same period with different benchmarks is basis risk, while different periods on a bending curve is yield curve risk.
[352] One recalled paper priced assets on the three-hundred-sixty-four-day Treasury Bill and liabilities on the one-hundred-eighty-two-day bill. RBI's own text puts two benchmarks of different maturities under yield curve risk.
[366] Pick basis risk only when the question stresses the same period and rates moving by different magnitudes.
## Chapter 2 · Building the repricing gap
[372] Quick bridge: a bank sells a bond early after yields rise. What hit it?
[381] Price risk. Bond prices move opposite to market yields.
[385] Now we measure the mismatch. RBI's main tool for this year's profit is traditional gap analysis, TGA.
[393] An asset or liability is rate sensitive in a period if it matures, or pays back part of the loan amount, in that period.
[400] It also counts if its rate resets by contract, if RBI changes a rate it fixes, or if it can be withdrawn early.
[408] Each item goes into the period of its maturity or its next rate reset, whichever comes earlier.
[414] Banks sort them in RBI's interest rate sensitivity statement, in time buckets that start with one to twenty-eight days, then twenty-nine days to three months, then over three to six months, and run up to over fifteen years, with a separate non-sensitive column.
[431] Careful: on these sheets, IRS means interest rate sensitivity, not the interest rate swap of the derivatives classes.
[439] Cash, buildings, capital and reserves never reprice. Current deposits pay no interest at all. All of them sit in non-sensitive.
[448] Savings deposits have no maturity date, so banks study past customer behaviour to decide how much really moves with rates.
[455] Home loans need the same study, because borrowers repay early. The study decides which bucket each part goes into.
[463] Lock in the formula: RSA is rate sensitive assets, RSL is rate sensitive liabilities, and the repricing gap is RSA minus RSL.
[473] Sum one. Mr. Venkat adds up everything at South Bank that reprices within one year: all the buckets up to one year, together.
[482] Assets: floating loans resetting in three months, four thousand two hundred crore. Six-month Treasury Bills, eleven hundred. Call money lent, five hundred.
[492] A floating loan's rate moves with its benchmark at each reset. Call money is lending between banks for a day at a time.
[500] Cash, three hundred crore, and buildings, four hundred, never reprice. Leave both out.
[506] Key in four thousand two hundred, plus eleven hundred, plus five hundred, equals: five thousand eight hundred crore of RSA.
[513] Liabilities: one-year term deposits, three thousand six hundred crore; six-month floating borrowings, nine hundred; and seven hundred crore of savings.
[523] That seven hundred is the part of savings the bank's study treats as moving with rates.
[528] Current deposits, six hundred crore, and capital, eight hundred, stay out.
[534] Key in three thousand six hundred, plus nine hundred, plus seven hundred, equals: five thousand two hundred crore of RSL.
[543] Five thousand eight hundred minus five thousand two hundred: plus six hundred crore. More assets reprice than liabilities.
[551] Questions on RSA and RSL come up regularly, and lately more often.
[556] Some papers do not list the loans and deposits. They give the total balance sheet and the items that are not rate-sensitive.
[563] Just subtract. Total assets twelve thousand crore, minus nine hundred crore not sensitive: eleven thousand one hundred crore of RSA.
[573] Total liabilities twelve thousand, minus fifteen hundred not sensitive: ten thousand five hundred of RSL. The gap is plus six hundred crore.
[583] RSA minus RSL is the repricing, or interest rate sensitivity, gap; pick that when it is offered. Strictly, a liquidity gap compares cash coming in with cash going out.
[596] The usual slip: counting the six hundred crore of current deposits. The gap drops to zero, and the bank looks safe when it is not.
[605] Sahana says a positive gap must be the safe side to be on. Is it?
[613] Not always. A positive gap gains when rates rise, because more assets earn the higher rate. When rates fall, the same gap loses.
[623] Flip it for a negative gap: rates up, NII falls; rates down, NII rises. Two signs, four boxes.
[632] In exam words, a positive gap is asset-sensitive: assets reprice first. A negative gap is liability-sensitive: deposits and borrowings reprice first.
[643] Sometimes a paper gives this as a ratio, the gap ratio: RSA divided by RSL. RSA eight hundred, RSL one thousand. What is the ratio, and which kind of bank is it?
[662] Zero point eight zero. It is below one, so it is liability-sensitive: when rates rise, its income falls. Above one, it is asset-sensitive.
[673] So the opening puzzle: South Bank ran a positive gap and gained; Coastal Bank ran a negative gap and lost.
[681] A common exam picture: cash credit loans linked to an outside benchmark reprice within months, while call money borrowed reprices every night.
[690] If call borrowings in the short bucket are larger than cash credit loans, the gap is negative. A rate rise lifts interest paid faster than interest earned, so NII and NIM both fall.
[703] When rates fall on that same negative gap, borrowing costs drop faster than loan income, and both rise.
[710] A five-year floating loan whose next rate reset is five months away. Which bucket?
[718] Over three to six months. The next reset comes before the maturity, and the earlier date decides.
[724] If that reset were two months away, it would sit in twenty-nine days to three months. Always count to the next reset.
[732] RSL is bigger than RSA. Asset-sensitive or liability-sensitive?
[740] Liability-sensitive: a negative gap. NII falls when rates rise and rises when rates fall.
[747] So for the repricing gap, count only what actually reprices, and remember a positive gap helps only when rates rise.
## Chapter 3 · The gap in rupees, and the margin
[755] Before the rupees: a negative gap, and rates are cut. Does NII rise or fall?
[764] It rises. More deposits than loans move down to the cheaper rate.
[769] Now turn the gap into rupees. The change in NII equals the gap times the change in rate.
[775] A basis point is one hundredth of a per cent. South Bank's gap is plus six hundred crore; rates rise seventy-five basis points.
[783] Seventy-five basis points is zero point seven five per cent. Never key in seventy-five.
[789] Key in six hundred, times, zero point seven five, per cent. What do you get?
[802] Four point five. Gap plus, rate change plus, so NII rises by four crore fifty lakh.
[809] Your turn, with Coastal Bank: RSA four thousand one hundred crore, RSL four thousand nine hundred, rates up fifty basis points.
[818] Find the gap first, then the change in NII.
[836] The gap is minus eight hundred. Fifty basis points is zero point five per cent, so the answer is four.
[843] Minus times plus is minus. Coastal Bank's NII falls by four crore.
[848] Two slips cost marks: dropping the minus sign, or keying in fifty, which gives four hundred crore.
[854] And when both are minus, a negative gap and a rate cut, the answer is plus. Two minuses make a plus.
[861] The formula gives a full year's change. If the case says the new rate lasts only part of the year, take that part: days over three hundred sixty-five, or months over twelve.
[873] A plus four hundred crore gap, rates up one per cent, for one hundred eighty-two days. Key in four hundred, times, one, per cent, times, one hundred eighty-two, divide, three hundred sixty-five: about one crore ninety-nine lakh.
[890] And if the question asks for the change in per cent, divide the rupee change by the starting NII, times one hundred.
[897] Next, NIM, net interest margin: NII as a percentage of the bank's average total assets.
[905] Average total assets means this year's opening total plus closing total, divided by two.
[911] RBI's own bank statistics divide NII by average total assets, times one hundred. That is the formula we use.
[919] Some books, even some exam books, divide by average earning assets instead, leaving out cash and buildings. A smaller base gives a higher margin.
[929] So use average total assets, unless the question says earning assets or gives you only earning assets.
[935] Now the step examiners love. When a loan becomes an NPA, a non-performing asset, interest booked but never received must come back out.
[946] Accrual means booking interest as earned before the cash arrives. It is allowed only on standard loans; on an NPA, income counts only when paid.
[956] So that unpaid interest is reversed, taken back out of income. Interest earned falls, so NII and NIM fall too.
[964] Sum three, South Bank's year. Advances, six thousand crore at nine point five per cent; investments, two thousand five hundred crore at seven point two.
[975] Key in six thousand, times, nine point five, per cent: five seventy. Then two thousand five hundred, times, seven point two, per cent: one eighty. Together, that is seven hundred fifty crore.
[987] Non-earning assets, like cash and buildings, are fifteen hundred crore. Average total assets: ten thousand crore. Earning assets: eight thousand five hundred.
[997] One corporate loan turned NPA, so thirty crore of unpaid interest is reversed: seven fifty minus thirty, seven hundred twenty crore earned.
[1007] Deposits cost four hundred five: seven thousand five hundred crore at five point four per cent. Borrowings, one thousand crore at six point five: sixty-five.
[1017] Interest paid, four hundred seventy. NII: seven hundred twenty minus four hundred seventy, two hundred fifty crore.
[1025] Divide by ten thousand, times one hundred: two point five per cent. That is South Bank's NIM.
[1032] Skip the reversal and you get two point eight. Divide by earning assets and you get two point nine four. Both wrong.
[1040] NII and NIM sums have grown from single questions into five-mark cases, often with no options.
[1047] So watch the units, crore against lakh. With no options, you cannot work backwards from the choices.
[1055] A gap of plus one thousand crore, and rates fall twenty-five basis points. What is the change in NII?
[1070] Minus two crore fifty lakh. One thousand times zero point two five per cent is two point five, and a cut hurts a positive gap.
[1079] Quick link back to asset classification. A loan with a Central Government guarantee is over ninety days overdue. May the bank keep booking its interest?
[1091] No. The guarantee keeps it out of NPA until the Government refuses to pay, but income still waits for cash.
## Chapter 4 · What the gap misses, two views, three tools
[1099] Which base gives the higher NIM, total assets or earning assets?
[1107] Earning assets. The base is smaller, so the same NII gives a bigger percentage. And use average total assets, unless the question names earning assets.
[1117] Gap analysis is quick, but it is blind in six places, and examiners list them.
[1123] One. Everything in a bucket is treated as repricing on the same day, even items weeks apart.
[1130] Two. It assumes asset and liability rates move by the same amount, so it cannot see basis risk.
[1136] See that blind spot in rupees. RSA, five hundred crore; RSL, six hundred crore. The gap is minus one hundred.
[1145] Rates fall one per cent. What does the gap predict for NII?
[1152] A rise: minus one hundred times minus one per cent, plus one crore.
[1157] But loan rates fall the full one per cent, while deposit rates fall only half a per cent.
[1163] Interest earned falls by five crore; interest paid falls by only three. NII falls two crore instead of rising.
[1172] Same gap, unequal moves. That is basis risk, and a gap table cannot see it.
[1178] Three. It ignores customer options: early loan repayments and early deposit withdrawals.
[1184] Four. It assumes the whole yield curve moves in parallel, so it misses a curve that flattens or steepens.
[1191] Five, it ignores the long-run value of net worth. Six, it ignores fees and costs that are not interest.
[1198] That is why RBI asks every bank to look at rate risk in two ways.
[1203] The earnings view watches this year's NII and NIM, using gap analysis and earnings at risk.
[1210] Earnings at risk is how much NII could fall in a year if rates move against the bank. The Board approves a limit.
[1217] The economic value view watches MVE, the market value of equity: what the bank's net worth is worth at today's rates.
[1226] Its tool is duration gap analysis, DGA. We build that next class.
[1233] Today, RBI wants both views. Imagine every rate jumps two hundred basis points, that is, two per cent.
[1240] If that would cut the market value of net worth by more than twenty per cent, RBI treats the bank as an outlier.
[1248] An outlier is a bank singled out for a closer look by the supervisor.
[1253] A newer framework, IRRBB, interest rate risk in the banking book, has six shock tests. It is issued, with no start date yet.
[1264] Old notes say it began in April twenty nineteen. It still has no start date.
[1269] Three tools, three questions: gap watches this year's profit, duration watches net worth, and simulation models both.
[1278] Simulation means computer models of future rates. Static simulation uses today's balance sheet; dynamic adds future rate paths, curve shapes and new business.
[1289] Does gap analysis catch early loan repayments, or a curve that steepens?
[1297] Neither. Gap misses options, basis risk, timing inside a bucket and curve twists. Simulation can model them.
## Close
[1306] One mixed case. A bank runs a negative gap, and deposit rates jump more than its loan benchmarks. Which two risks hit?
[1320] Gap risk, because more deposits reprice upward. And basis risk, because the deposit rates rose by more. Both cut NII.
[1329] Now one full case, built the way today's papers set it: every middle figure is yours to find.
[1336] Coastal Bank has a total balance sheet of fifteen thousand crore. Items not rate-sensitive: two thousand two hundred crore of assets, sixteen hundred crore of liabilities.
[1347] Step one: work out RSA, RSL, and the gap.
[1360] Fifteen thousand minus two thousand two hundred: twelve thousand eight hundred crore of RSA. Fifteen thousand minus sixteen hundred: thirteen thousand four hundred of RSL. The gap is minus six hundred crore.
[1374] Step two: rates fall fifty basis points for a full year. What is the change in NII?
[1389] Fifty basis points is zero point five zero per cent. Six hundred times zero point five zero per cent: three crore. A negative gap and a cut: NII rises three crore.
[1401] Step three: interest earned was one thousand one hundred twenty crore, but forty crore of it is unpaid interest on new NPAs. Interest paid, seven hundred eighty. Pause the video and work it through: find NII, and the step-two change in per cent.
[1428] One thousand one hundred twenty minus forty: one thousand eighty earned. Minus seven hundred eighty: NII three hundred crore. Three divided by three hundred, times one hundred: plus one per cent.
[1441] Step four: this question asks for NIM on average earning assets. Opening, eleven thousand five hundred crore; closing, twelve thousand five hundred. Work out NIM. Stop the video here if you'd like to press the keys yourself.
[1468] Average: eleven thousand five hundred plus twelve thousand five hundred, divided by two, twelve thousand crore. Three hundred divided by twelve thousand, times one hundred: two point five per cent.
[1480] Two traps avoided: the forty crore came out first, and because the question named earning assets, we used their average, not the fifteen thousand crore balance sheet.
[1490] Seven questions now, and two of them give you no options.
[1494] First, three statements on basis risk. Statement one: it covers off-balance-sheet items too. Statement two: it arises when benchmarks move by different magnitudes. Statement three: basis risk arises only when assets and liabilities have different maturities. Which are true?
[1520] The first two. Different maturities point to gap or yield curve risk, not basis risk.
[1526] Two: which of these is not rate-sensitive in a one-year gap table, a six-month Treasury Bill, a cash credit loan on a floating rate, a one-year term deposit, or a current deposit?
[1544] The current deposit. It pays no interest, so it sits outside the gap.
[1549] Third, no options: RSA six thousand crore, RSL seven thousand five hundred crore, rates rise seventy-five basis points for a year. Pause if you want to key it in: what is the change in NII?
[1574] Minus eleven crore twenty-five lakh. The gap is minus fifteen hundred, times zero point seven five per cent, and a rise hurts a negative gap.
[1583] Fourth, no options: interest earned six hundred forty crore, interest paid four hundred, earning assets eight thousand two hundred at the start of the year and seven thousand eight hundred at the end. Pause the video if you need a moment: what is NIM on average earning assets?
[1612] Three per cent. NII is two hundred forty; average earning assets, eight thousand; two hundred forty over eight thousand, times one hundred.
[1621] Five: depositors close their term deposits early to re-book at higher rates. Which source of rate risk?
[1633] Embedded option risk: the depositor's choice to break the deposit, used when it suits the depositor.
[1640] Six: gap analysis ignores all of these except one, timing inside a bucket, basis risk, customer options, or mismatches between buckets. Which one does it measure?
[1658] Mismatches between buckets. That is what a gap table measures; the other three it cannot see.
[1664] Seven: a positive gap of five hundred crore, starting NII two hundred fifty crore, rates up one per cent for the year. What is the change in NII, in per cent?
[1684] Plus two per cent. NII rises five crore, and five over two hundred fifty, times one hundred, is two.
[1691] What did today's rate-risk class add? Five things. Say them, one by one.
[1701] Six sources, the repricing gap, the change in NII, NIM with the reversal, and earnings at risk.
[1710] One practice sum before next class: RSA three thousand two hundred crore, RSL four thousand crore, rates fall one per cent. Find the gap and the change in NII.
[1721] And next class asks two things: what happens to net worth itself when rates move, and how fast lending rates follow.
[1729] That covers the sources of rate risk, the gap, and the margin. Next class, Mr. Venkat measures what a rate move does to net worth itself.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
