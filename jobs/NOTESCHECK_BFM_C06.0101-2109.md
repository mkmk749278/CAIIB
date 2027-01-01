# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C06 · 2027-01-01 21:09 IST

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
 "id": "C06",
 "title": "Duration, Modified Duration, Convexity & BPV",
 "line": "Measure bond risk in years, percent, and rupees on a basic calculator.",
 "video": "d8GVmNkZMx4",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bond risk: years, %, rupees", "arms": [ [ "Macaulay duration", [ "PV-weighted balance point in years", "Always ≤ maturity; equals for zero-coupon", "Higher coupon or yield shortens it" ] ], [ "Modified duration", [ "Macaulay ÷ (1 + periodic yield)", "% price change per 1% yield move", "Match denominator to coupon frequency" ] ], [ "Convexity & shortcuts", [ "Convexity always adds to return", "Effective duration for callable bonds", "Par-bond shortcut skips the table" ] ], [ "BPV & portfolio", [ "BPV = Market Value × MD × 0.0001", "Portfolio MD is market-value weighted", "RBI deleted 0.25% PV01 cap Oct 2026" ] ] ] }
    }
   ]
  },
  {
   "t": "Macaulay duration: the pivot",
   "at": 88,
   "b": [
    { "p": "Macaulay duration is the present-value-weighted average time, in years, to recover a bond’s purchase price. Think of a plank balanced on a pivot."
    },
    { "head": [ "Lever", "Effect on duration" ], "row": [ [ "Zero-coupon bond (e.g. 5-yr STRIP)", "Duration equals maturity (5 years)" ], [ "Higher coupon", "Shorter duration (more early cash)" ], [ "Longer maturity", "Longer duration (bigger price swing)" ], [ "Higher yield", "Shorter duration" ] ]
    },
    { "key": "Duration is always ≤ maturity, and equals maturity only for a zero-coupon bond."
    }
   ]
  },
  {
   "t": "Computing duration by table",
   "at": 154,
   "b": [
    { "p": "Bond A: ₹100 face, 3 years, 8% annual coupon, 8% yield to maturity (YTM). Discount each cash flow by 1.08."
    },
    { "head": [ "Year", "PV (₹)", "Year × PV" ], "row": [ [ "1 (₹8)", "7.41", "7.41" ], [ "2 (₹8)", "6.86", "13.72" ], [ "3 (₹108)", "85.73", "257.20" ], [ "Total", "100.00", "278.33" ] ]
    },
    { "p": "Macaulay duration = 278.33 ÷ 100 = **2.78 years** (vs 3 years for zero-coupon Bond B). For half-yearly G-secs: halve coupon and yield, number periods 1 to 2n, divide by price, then divide by 2 for years."
    }
   ]
  },
  {
   "t": "Modified duration: % risk",
   "at": 291,
   "b": [
    { "p": "Modified Duration (MD) = Macaulay Duration ÷ (1 + periodic yield). Percentage price change = **−MD × yield change**."
    },
    { "calc": { "t": "Semi-annual G-sec: MacD 4.2 yrs, 7% YTM", "keys": [ "4.2", "÷", "1.035", "=" ], "a": "4.06", "note": "40 bps rise: −4.06 × 0.40 = −1.62% price change." }
    },
    { "trap": "Using 1.07 instead of 1.035 gives 3.93, the classic trap. Also ignore the coupon rate; only YTM enters MD."
    }
   ]
  },
  {
   "t": "Convexity: the curved see-saw",
   "at": 427,
   "b": [
    { "p": "Duration works best for small, **parallel** yield shifts. Real price-yield curves bend (**convexity**): on big hikes actual falls are smaller, and on big drops actual gains are larger."
    },
    { "calc": { "t": "Convexity add-back: Conv 30, +1% hike", "keys": [ "0.5", "×", "30", "×", "0.01", "×", "0.01", "=" ], "a": "0.0015 (0.15%)", "note": "With MD 4.5: −4.50% + 0.15% = −4.35% net fall." }
    },
    { "key": "Convexity adjustment is always added, whether yields rise or fall."
    }
   ]
  },
  {
   "t": "Effective duration for options",
   "at": 490,
   "b": [
    { "p": "When a bond lets the issuer repay early, cash flows shift with rates, so Macaulay duration fails. Use **effective duration**: price gap ÷ (2 × current price × yield shift)."
    },
    { "calc": { "t": "Price ₹100; −0.5% gives ₹102.1, +0.5% gives ₹98.1", "keys": [ "102.1", "−", "98.1", "=", "÷", "2", "÷", "100", "÷", "0.005", "=" ], "a": "4" }
    },
    { "key": "Test the bond’s price slightly down and slightly up in yield."
    }
   ]
  },
  {
   "t": "Par-bond shortcut for MD",
   "at": 580,
   "b": [
    { "p": "For a bond trading **at par** (coupon = yield), skip the table. Example: 5-year 8% semi-annual par bond (10 half-years at 4%). First key `1 ÷ 1.04` ten times = **0.6756**."
    },
    { "calc": { "t": "Modified Duration directly in years", "keys": [ "1", "−", "0.6756", "=", "÷", "0.04", "÷", "2", "=" ], "a": "4.055 (~4.06)" }
    },
    { "trap": "This shortcut gives MD directly with no second division, but works **only** when coupon equals yield."
    }
   ]
  },
  {
   "t": "BPV (PV01): risk in rupees",
   "at": 636,
   "b": [
    { "p": "Basis Point Value (BPV or PV01) = rupee change for a 1 basis point (0.01%) yield move: **Market Value × MD × 0.0001** (₹1,000 × MD per ₹1 crore)."
    },
    { "calc": { "t": "₹1 crore bond, MD 4.5, +25 bps loss", "keys": [ "10000000", "×", "4.5", "×", "0.0001", "×", "25", "=" ], "a": "₹1,12,500", "note": "BPV is ₹4,500/bp. Reverse: ₹25,000 ÷ 25 bps = ₹1,000 BPV." }
    },
    { "p": "RBI deleted its old 0.25% of net worth PV01 cap on rupee derivatives on **19 October 2026**; Board limits now govern."
    },
    { "trap": "Always use **market value**, never face value, and never drop a zero (0.001 makes BPV 10× too large)."
    }
   ]
  },
  {
   "t": "Portfolio duration & desk swap",
   "at": 828,
   "b": [
    { "p": "Portfolio MD is the **market-value-weighted average**, never a plain average. Portfolio BPV is the sum of each bond’s BPV."
    },
    { "head": [ "Bond (₹10 cr desk)", "Weight × MD", "BPV (₹)" ], "row": [ [ "Bond X: ₹5 cr, MD 2.4", "0.5 × 2.4 = 1.2", "12,000" ], [ "Bond Y: ₹3 cr, MD 5.0", "0.3 × 5.0 = 1.5", "15,000" ], [ "Bond Z: ₹2 cr, MD 8.0", "0.2 × 8.0 = 1.6", "16,000" ], [ "Portfolio total", "MD = 4.3", "43,000" ] ]
    },
    { "p": "+30 bps loss = 43,000 × 30 = **₹12,90,000**. Swapping Z for a 91-day T-Bill (MD 0.25) cuts MD to **2.75**. To **immunise** a 2-year holding period, match portfolio duration to 2 years and rebalance."
    }
   ]
  },
  {
   "t": "Worked case: half-yearly G-sec",
   "at": 1020,
   "b": [
    { "p": "₹5 crore face value, 2-year G-sec, 8% semi-annual coupon (₹4 per period), 6% YTM (3% per period, 4 periods)."
    },
    { "steps": [ [ "Bond price", "PVs at 3%: 3.88 + 3.77 + 3.66 + 92.40 = **₹103.72**." ], [ "Macaulay D", "Weighted PVs (3.88 + 7.54 + 10.98 + 369.61) = 392 ÷ 103.72 = 3.78 half-years ÷ 2 = **1.89 years**." ], [ "Modified D", "1.89 ÷ 1.03 = **1.83** (not ÷ 1.06 = 1.78)." ], [ "BPV & loss", "Market value ≈ ₹5.19 cr × 1.83 × 0.0001 ≈ **₹9,500**/bp; +40 bps ≈ **₹3,80,000**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1181,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A bond book drops ₹36,000 when yields rise 0.20%. What is its BPV?", "An annual bond has 9% coupon, 10% YTM, and Macaulay duration 4.4 years. Find its Modified Duration.", "Three statements: (1) zero-coupon duration equals maturity; (2) higher coupon gives longer duration; (3) coupon bond duration can exceed maturity. Which are correct?", "A bond has ₹1,000 face value, ₹950 market price, and MD 4. What is its BPV?", "A half-yearly G-sec has Macaulay duration 5.20 years and 8% YTM. Yields fall 25 bps. Find % price change.", "A desk holds ₹6 crore of MD 3 and ₹4 crore of MD 5.5. Find portfolio MD." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1181,
   "b": [
    { "ask": [ "**₹1,800.** 0.20% is 20 bps; 36,000 ÷ 20 = ₹1,800.", "**4.** 4.4 ÷ 1.10 = 4; ignore the 9% coupon distractor.", "**1 only.** Higher coupon shortens duration, and a coupon bond’s duration always stays below maturity.", "**₹0.38 (38 paise).** Use market price: 950 × 4 × 0.0001 = ₹0.38.", "**+1.25% rise.** MD = 5.20 ÷ 1.04 = 5; −5 × (−0.25%) = +1.25%.", "**4.** (0.6 × 3) + (0.4 × 5.5) = 1.8 + 2.2 = 4 (not plain average 4.25)." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1362,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Zero-coupon bond duration?", "Equals maturity" ], [ "Higher coupon or yield does what?", "Shortens duration" ], [ "Half-yearly MD denominator?", "1 + (YTM ÷ 2), never 1 + YTM" ], [ "Convexity sign on hikes & drops?", "Always positive (added)" ], [ "Par-bond shortcut condition?", "Coupon = yield; gives MD directly" ], [ "BPV formula & ₹1 cr shortcut?", "Market Value × MD × 0.0001; ₹1,000 × MD" ], [ "RBI 0.25% PV01 derivative cap?", "Deleted on 19 October 2026" ], [ "Portfolio MD weighting?", "Market-value weighted, never plain average" ], [ "How to immunise a holding period?", "Match portfolio duration to period & rebalance" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Two three-year bonds sit side by side on Meera's desk at South Bank, both yielding eight percent. Bond A pays an eight percent annual coupon, while Bond B is a zero-coupon bond.
[14] Suddenly, market yields jump one full percentage point. Same maturity, same yield: do both bonds fall by the same percentage, or does the zero-coupon bond drop more?
[30] Keep your choice in mind. First, last class's practice sum: a seven point two percent G-sec quoted at one hundred one rupees twenty paise, ninety days after its coupon. What is its dirty price?
[48] Accrued interest is seven point two times ninety over three hundred sixty, one rupee eighty paise, so the dirty price is one hundred three rupees.
[58] And reaching back two classes to payment plumbing: when Meera buys a G-sec outright, on which day does it settle?
[70] T plus one, the next working day, through CCIL.
[74] Duration or Basis Point Value has come in almost every recent paper, often as a linked case study.
[81] Tonight we measure bond risk in years, in percentages, and in rupees on an ordinary basic calculator.
## Chapter 1 · Macaulay duration as a balance point
[88] Picture a wooden plank balanced on a pivot, with cash-flow blocks placed along a three-year timeline. That balance point is Macaulay duration.
[97] Macaulay duration is the present-value-weighted average time, in years, taken to recover a bond's purchase price.
[105] Many officers hear duration and think maturity. Our two three-year bonds settle that confusion immediately.
[112] Bond B pays nothing until year three. All its present value sits at year three, so its balance point is exactly three years.
[121] Duration is always less than or equal to maturity, and equals maturity only for a zero-coupon bond.
[128] If maturity stays the same, does a higher coupon make duration longer or shorter?
[138] Shorter. Higher coupons send more cash back earlier, pulling the balance point closer to today.
[145] Two more levers: a longer maturity lengthens duration, while a higher yield shortens it. And the longer the duration, the bigger the price swing.
[154] Now compute Bond A's exact duration by the table method: face value one hundred rupees, annual coupon and yield both eight percent.
[163] Year one pays eight rupees. Eight divided by one point zero eight is seven point four one. Weighted by year one, it stays seven point four one.
[173] Year two pays eight again. Divide by one point zero eight twice: six point eight six.
[180] Weight it by year two: thirteen point seven two.
[183] Year three pays coupon plus principal, one hundred eight rupees. Divide by one point zero eight three times: eighty-five point seven three.
[192] Weight it by year three: two hundred fifty-seven point two zero.
[196] The present values add to one hundred, the bond price. Adding the three weighted numbers, seven point four one plus thirteen point seven two plus two hundred fifty-seven point two zero, gives two hundred seventy-eight point three three; divide by one hundred.
[212] Macaulay duration is two point seven eight years. Bond A's early coupons pulled its pivot in from three years.
[219] Indian dated G-secs pay half-yearly, and exam papers set the table that way too: halve the coupon, halve the yield, and number the half-year periods one, two, three, four.
[230] Discount and weight each half-year cash flow the same way, divide by price to get duration in half-years, then divide by two for years.
[238] That half-yearly table was a five-mark sum in June twenty twenty-three and returned as a case in December twenty twenty-five. We will build one in full shortly.
[248] Two quick checks before we leave the plank. First: what is the Macaulay duration of a five-year zero-coupon STRIP, a stripped government bond with no interim coupons?
[262] Five years, because a zero-coupon bond has only one cash flow right at maturity.
[267] Second: between two five-year bonds paying six percent and nine percent coupons, which has the longer duration?
[278] The six percent bond, because a lower coupon pays less cash early and pushes the balance point further out.
[284] So Macaulay duration is the present-value-weighted balance point in years, always at or below maturity.
## Chapter 2 · Modified duration and percentage price change
[291] Years are helpful, but Meera's boss asks for risk in percent. Quick check: what was Bond A's Macaulay duration?
[303] Two point seven eight years. The tempting shortcut is to multiply two point seven eight straight by the yield change.
[309] Not quite. First divide Macaulay duration by one plus the periodic yield to get Modified Duration, or MD.
[317] Modified Duration is the approximate percentage change in bond price for a one percent, or one hundred basis point, shift in yield.
[324] Because price and yield sit on opposite ends of a see-saw, percentage price change equals minus Modified Duration times the yield change.
[333] Bond A pays annually, so divide two point seven eight three three by one point zero eight: Modified Duration is two point five eight.
[341] If yield rises one percent, Bond A falls about two point five eight percent, to ninety-seven rupees forty-two paise.
[348] For Bond B, three divided by one point zero eight gives a Modified Duration of two point seven eight.
[355] That settles Meera's opening question: per rupee invested, zero-coupon Bond B falls more, two point seven eight percent versus Bond A's two point five eight percent.
[366] Watch one distractor: papers often print the coupon right beside the YTM. Only YTM enters Modified Duration; the coupon is bait.
[376] Now the favourite exam trap: for half-yearly G-secs, always divide the yield by two inside the denominator bracket.
[384] Work a guided sum together: a semi-annual G-sec has Macaulay duration four point two years and seven percent YTM.
[391] Half of seven percent is three point five percent, so the denominator is one point zero three five.
[398] Key four point two divided by one point zero three five on your calculator.
[410] Four point zero six. Divide by one point zero seven by mistake and you land on three point nine three, the classic trap.
[419] If yields rise forty basis points, multiply four point zero six by zero point four zero: price falls about one point six two percent.
[427] One quick check on our straight see-saw: the real price-yield line curves, a shape called convexity.
[434] Duration works best for small, parallel yield shifts; on large hikes, actual price falls are slightly smaller than duration predicts.
[443] And when yields drop sharply, actual price gains are slightly larger than duration predicts. Also remember duration assumes the entire yield curve shifts in parallel, meaning short-term and long-term rates move by the exact same amount.
[457] If the paper gives you a number for convexity, use it. A bond has Modified Duration four point five and convexity thirty, and yields rise one percent. Duration alone says a fall of four and a half percent. Convexity gives a little back: half, times thirty, times zero point zero one, times zero point zero one. That is zero point one five percent. So the fall is four point three five.
[482] The convexity part is always added, whether rates go up or down. It is a friend to the holder of an ordinary bond.
[490] And one more name, effective duration. Some bonds let the company pay back early. Their cash flows change when rates change, so the plank does not work. There you test the bond: what is the price if yields fall a little, and what is it if they rise a little?
[505] The price today is a hundred. If yields fall half a percent, it is a hundred and two point one. If they rise half a percent, ninety-eight point one. Take the gap, and divide it by twice the price times the change in yield. What do you get?
[530] Four divided by one. Effective duration is four.
[534] Two quick checks. First: Modified Duration is five, and yield falls fifty basis points. Does price rise or fall, and by how much?
[549] Price rises two point five percent: minus five times minus zero point five equals plus two point five.
[556] Second: for a semi-annual bond yielding eight percent, what number goes in the denominator of Modified Duration?
[567] One point zero four, because half of eight percent is four percent.
[572] Whatever the coupon frequency is, the Modified Duration denominator must match it. Check that first, every time.
[580] This one saves you minutes. In June twenty twenty-five the paper gave five-year and six-year bonds at par, paying half-yearly. That is ten or twelve rows of a table. When a bond trades at par, there is a short way.
[594] Take a five-year bond at par, eight percent, paid half-yearly. Each half-year is four percent. Key in one, and divide by one point zero four, ten times. You get zero point six seven five six.
[608] Take that away from one, and divide by zero point zero four. Eight point one one. Those are half-years, so what is it in years?
[622] Four point zero six. And look at what you have. This is already the Modified Duration, with no table and no second division.
[631] Use it only when the coupon and the yield are the same, because only then is the bond at par.
## Chapter 3 · BPV and PV01
[636] Now translate percentages into rupees. Quick bridge: Modified Duration measures price change for a move of how many basis points?
[650] One hundred basis points, or one percent. On a trading desk, however, Meera loses rupees, not percentages.
[658] So desks use Basis Point Value, BPV, also called PV zero one: the rupee change in bond or portfolio value for a one basis point move in yield.
[669] Because one basis point is one hundredth of one percent, BPV equals market value times Modified Duration times zero point zero zero zero one.
[679] Handy desk shortcut: for every one crore rupees of market value, BPV is simply one thousand rupees times Modified Duration.
[688] For a single bond, always multiply the bond's market price, never its face value, by Modified Duration and zero point zero zero zero one.
[698] Your turn. Meera holds one crore rupees market value of a bond with Modified Duration four point five.
[704] Find its BPV and the rupee loss if yields rise twenty-five basis points.
[724] One crore times four point five times zero point zero zero zero one gives four thousand five hundred rupees per basis point.
[734] Multiply four thousand five hundred by twenty-five basis points: one lakh twelve thousand five hundred rupees lost.
[739] Papers also reverse this. In June twenty twenty-five, a book lost twenty-five thousand rupees when yields rose zero point two five percent. What was its BPV?
[756] Zero point two five percent is twenty-five basis points, not zero point two five. Divide twenty-five thousand by twenty-five: one thousand rupees per basis point.
[766] Watch the commonest slip: dropping one zero and multiplying by zero point zero zero one makes your answer ten times too large.
[775] Older notes still cite RBI's old regulatory cap limiting gross PV zero one on rupee derivatives to zero point two five percent of net worth.
[784] RBI deleted that cap on nineteenth October twenty twenty-six. PV zero one stays a core risk metric, now governed by each bank's Board-approved limits.
[794] Quick check on BPV. Two desks have BPVs of twenty thousand and forty thousand rupees, and rates rise ten basis points. Which desk loses more?
[808] The forty-thousand desk loses four lakh rupees against two lakh. Now, does RBI's zero point two five percent PV zero one cap still apply on thirty-first December twenty twenty-six?
[824] No. RBI deleted that cap on nineteenth October twenty twenty-six.
## Chapter 4 · Portfolio duration and desk case
[828] Now scale up from one bond to a whole portfolio. Quick warm-up: a one-crore bond with Modified Duration six has what BPV?
[841] Six thousand rupees. Now scale up to the Modified Duration of an entire bond portfolio.
[847] Portfolio Modified Duration is the market-value-weighted average of each bond's Modified Duration, never a plain average.
[855] And portfolio BPV is simply the sum of each individual bond's BPV, which doubles as a built-in check.
[862] Walk through a five-part exam case on Meera's ten-crore G-sec desk. Bond X is five crore with MD two point four.
[871] Bond Y is three crore with MD five, and Bond Z is two crore with MD eight. Step one is already on the board: their weights out of ten crore are zero point five, zero point three, and zero point two.
[885] Step two: compute portfolio Modified Duration by multiplying each weight by its MD and adding.
[903] Four point three. Zero point five times two point four is one point two, and zero point three times five is one point five.
[912] Add zero point two times eight, one point six, and total portfolio Modified Duration is four point three.
[919] Step three: compute ten crore times four point three times zero point zero zero zero one. What is portfolio BPV?
[937] Forty-three thousand rupees per basis point. Double-check by summing each bond's BPV: twelve thousand plus fifteen thousand plus sixteen thousand also equals forty-three thousand.
[948] Step four: if yields jump thirty basis points across the curve, what is the approximate rupee loss?
[960] Twelve lakh ninety thousand rupees: forty-three thousand times thirty.
[964] Step five has a twist in the portfolio: Meera swaps Bond Z for a ninety-one-day Treasury Bill with MD zero point two five. What is the new portfolio Modified Duration?
[983] Two point seven five: Bond X keeps one point two, Bond Y keeps one point five, and the new Treasury Bill adds zero point two times zero point two five, which is zero point zero five.
[995] One practical use: to immunise a two-year holding period, meaning shield your return against rate swings over those two years, keep portfolio duration matched at two years and rebalance as time passes.
[1008] That is how desks trim risk ahead of a rate hike. RBI's market-risk capital framework builds on this exact Modified Duration logic, which we cover in our investment-buckets class ahead.
[1020] Now build that promised half-yearly table. Meera holds five crore rupees face value of a two-year G-sec, eight percent coupon paid half-yearly, priced to yield six percent.
[1031] Step one: per hundred, the half-year coupon is four rupees, the half-year yield is three percent, and there are four periods. Discount each cash flow by one point zero three. Pause if you need a calculator: what is the bond price?
[1061] Three point eight eight, three point seven seven, three point six six, and ninety-two point four zero for the final one hundred four. Total price is one hundred three rupees seventy-two paise.
[1072] Step two: multiply those four present values by one, two, three, and four, add them, divide by price, then divide by two. What is Macaulay duration in years?
[1099] The four weighted pieces are three point eight eight, seven point five four, ten point nine eight, and three hundred sixty-nine point six one, adding to three hundred ninety-two. Divided by one hundred three point seven two gives three point seven eight half-years, or one point eight nine years.
[1117] Step three: for Modified Duration, which number divides one point eight nine?
[1126] One point zero three, half the annual yield, giving Modified Duration one point eight three. Dividing by one point zero six gives one point seven eight, the trap answer.
[1137] Step four: find BPV on her five-crore lot and the loss for a forty-basis-point hike, using market value rather than face value. Stop the video here if you'd like to press the keys yourself.
[1162] Five crore times one hundred three point seven two over one hundred gives a market value of about five crore nineteen lakh rupees. Multiply by one point eight three and zero point zero zero zero one: about nine thousand five hundred rupees per basis point, so forty basis points cost about three lakh eighty thousand rupees.
[1181] Six questions shaped like the ones IIBF has set. Question one, no options: a bond book drops thirty-six thousand rupees when yields rise zero point two zero percent. What is its BPV?
[1202] One thousand eight hundred rupees: zero point two zero percent is twenty basis points, and thirty-six thousand divided by twenty is one thousand eight hundred.
[1209] Question two, no options: an annual bond has a nine percent coupon, ten percent YTM, and Macaulay duration four point four years. What is its Modified Duration?
[1230] Four. Four point four divided by one point one zero, ignoring the nine percent coupon distractor.
[1236] Question three, three statements. One: a zero-coupon bond's duration equals its maturity. Two: a higher coupon gives a longer duration. Three: a coupon bond's duration can exceed its maturity. Which statements are correct?
[1258] Only statement one. A higher coupon shortens duration, and a coupon bond's duration always stays below maturity.
[1266] Question four, no options: a single bond has face value one thousand rupees, market price nine hundred fifty rupees, and Modified Duration four. What is its BPV?
[1288] Thirty-eight paise: nine hundred fifty market price times four times zero point zero zero zero one.
[1294] Question five, mini-case: a half-yearly G-sec has Macaulay duration five point two zero years and yields eight percent. If yields fall twenty-five basis points, what is the approximate percentage price change?
[1320] A rise of one point two five percent: five point two zero divided by one point zero four is five, times zero point two five percent.
[1329] Question six: a desk holds six crore rupees of a bond with MD three and four crore rupees with MD five point five. What is portfolio Modified Duration?
[1350] Four. Zero point six times three is one point eight, plus zero point four times five point five, two point two. The plain average four point two five is the trap.
## Close
[1362] Macaulay duration in years, Modified Duration in percent with frequency matched, BPV in rupees on market value, and weighted portfolio duration: you have all four risk tools now.
[1374] Value at Risk belongs to the risk module, and full balance-sheet duration gap waits for Module D.
[1380] One practice sum before next time: a ten-crore bond has Modified Duration four point five, and yields rise ten basis points. Find its BPV and rupee loss.
[1390] And carry this teaser into next class: a dealer's position is two crore rupees down by noon, and we will see who stops him and at what limit.
[1400] Years, percent, rupees: you can now state a bond's risk in all three. Take a quiet break, and work out that BPV and rupee loss for next time.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
