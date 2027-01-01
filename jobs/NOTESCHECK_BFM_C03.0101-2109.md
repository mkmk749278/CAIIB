# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C03 · 2027-01-01 21:09 IST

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
 "id": "C03",
 "title": "T-Bills, CMBs, auctions and discount yields",
 "line": "Read RBI auctions and price any T-Bill, CMB, CP, or CD cleanly.",
 "video": "_d2fJqTKv4U",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Discount bills & auctions", "arms": [ [ "T-Bills & CMBs", [ "Central Govt only; weekly 91, 182, 364d", "Minimum ₹10,000; CMBs < 91d, SLR only", "No non-competitive window for CMBs" ] ], [ "RBI e-Kuber auctions", [ "All GoI issues: Multiple Price (Apr 2024)", "Retail non-comp: 5% GoI, 10% SDL, weighted avg", "Yield (new) vs price (re-issue/T-Bill)" ] ], [ "Yield & price sums", [ "Actual / 365 always, even leap years", "Rear-ended: divide by purchase price P", "Price = 100 ÷ (1 + Y × D ÷ 36,500)" ] ], [ "CP & CD rules", [ "Demat only, multiples of ₹5 lakh", "7-day buyback floor for CP & bank CDs", "No bank loans on CDs; AIFIs cannot buy back" ] ] ] }
    }
   ]
  },
  {
   "t": "T-Bills and CMBs side by side",
   "at": 81,
   "b": [
    { "p": "Issued at discount, redeemed at par; managed by RBI’s Internal Debt Management Department (Mar 2025 General Notification covers dated G-secs, T-Bills, CMBs)."
    },
    { "sides": [ [ "Central Govt only", "Treasury Bills", "Weekly Wednesday e-Kuber auctions (T+1 in RBI books): **91, 182, 364 days**; min **₹10,000** (not ₹25,000). **14-day Intermediate T-Bills** are non-marketable (States/UTs only)." ], [ "Temporary cash gaps", "Cash Management Bills", "First issued May 2010; **< 91 days**; min **₹10,000**; T+1; repo & **SLR-eligible** (BR Act Sec 24); **no non-competitive window**." ] ]
    },
    { "trap": "“CMBs count for CRR, or retail can place non-competitive CMB bids.” Wrong! CMBs count for **SLR only**, and are **competitive only**."
    }
   ]
  },
  {
   "t": "Auction lanes and bidding",
   "at": 296,
   "b": [
    { "p": "Competitive bidders (banks, Primary Dealers, mutual funds, insurers) quote price/yield. Non-competitive retail investors (no SGL) bid amount only via aggregator or **RBI Retail Direct** (mobile app + UPI)."
    },
    { "head": [ "Non-competitive group", "Reservation & cap" ], "row": [ [ "Retail in GoI G-secs & T-Bills", "Up to **5%** within notified amount (dated G-sec single bid cap **₹2 crore**)" ], [ "Retail in State Dev Loans (SDLs)", "**10%** reserved (Tuesday auctions); single bid cap **1%** of issue" ], [ "States, PFs, foreign central banks", "T-Bill non-competitive **outside** notified amount, no cap" ], [ "RRBs & Co-op Banks", "Non-competitive in **dated G-secs only**, never T-Bills" ] ]
    },
    { "key": "Non-competitive bidders always pay the **weighted average price or yield** of winning competitive bids, never the cut-off."
    }
   ]
  },
  {
   "t": "Multiple Price & auction types",
   "at": 423,
   "b": [
    { "p": "**Yield-based**: brand-new G-sec (cut-off yield = coupon). **Price-based**: re-issued G-sec (fixed coupon) and **all T-Bills**. **Spread-based**: new Floating Rate Bonds."
    },
    { "key": "From **1 April 2024**, **all Government of India auctions** (dated G-secs and T-Bills) use **Multiple Price**: each winner pays their own bid (overbidding costs money)."
    },
    { "p": "Example (₹10 cr T-Bill, cut-off 98.40): Bank A bids 98.50 (pays ₹9.85 cr); Bank B bids 98.40 (pays ₹9.84 cr, ₹1 lakh less). Secondary trades clear on CCIL via **DvP-3**."
    },
    { "trap": "“Benchmark 10-year G-secs still use Uniform Price.” That July 2021 rule ended on **1 April 2024**; all GoI issues are **Multiple Price**."
    }
   ]
  },
  {
   "t": "Yield from price: Actual/365",
   "at": 595,
   "b": [
    { "p": "Always use **Actual / 365** (even in leap years) and **rear-ended** yield: divide discount by **purchase price P**, never 100. Price up -> yield down."
    },
    { "calc": { "t": "91-day T-Bill at ₹98.75 (discount ₹1.25)", "keys": [ "1.25", "÷", "98.75", "×", "365", "÷", "91", "×", "100", "=" ], "a": "5.0772%" }
    },
    { "calc": { "t": "42-day CMB at ₹99.30 (discount ₹0.70)", "keys": [ "0.70", "÷", "99.30", "×", "365", "÷", "42", "×", "100", "=" ], "a": "6.1262%" }
    },
    { "trap": "Dividing by 100 (5.0137%) or using 360 days (5.0077%) are both wrong. Always divide by **P** on **365 days**."
    }
   ]
  },
  {
   "t": "Price from yield: the reverse",
   "at": 685,
   "b": [
    { "p": "**Price = 100 ÷ (1 + Yield × Days ÷ 36,500)**. Example: 182-day T-Bill at 6.50% target yield:"
    },
    { "calc": { "t": "Step 1: build the divisor", "keys": [ "6.5", "×", "182", "÷", "36500", "+", "1", "=" ], "a": "1.032411" }
    },
    { "calc": { "t": "Step 2: divide 100 by the divisor", "keys": [ "100", "÷", "1.032411", "=" ], "a": "₹96.8607" }
    },
    { "trap": "Subtracting discount straight from 100 gives ₹96.7589 (front-ended and wrong)."
    }
   ]
  },
  {
   "t": "CP & CD rules (2024 to 2026)",
   "at": 819,
   "b": [
    { "p": "Under FIMMDA’s 2026 Handbook, CP and CD use the exact same rear-ended Actual/365 formula (4 decimals)."
    },
    { "head": [ "Instrument", "Current RBI rules" ], "row": [ [ "Both CP & CD", "Demat only, multiples of **₹5 lakh** (old ₹1 lakh CD minimum ended 2021)" ], [ "Commercial Paper (CP)", "**7d to 1y**, SCB as IPA, min rating **A3**; dual rating > ₹1,000 cr ended; buyback after **7 days** (not 30)" ], [ "Bank CDs (SCB/RRB/SFB)", "Negotiable (unlike FD); **7d to 1y**; buyback after **7 days**; **no bank loans against CDs**" ], [ "AIFI CDs (Nov 2025)", "**1 to 3 years**; AIFIs **cannot buy back** their own CDs" ] ]
    },
    { "p": "Worked CP: 90-day ₹50 lakh at 7.30% -> divisor 1.018 -> price ₹98.2318 -> proceeds **₹49,11,590**."
    }
   ]
  },
  {
   "t": "One full case: T-Bill vs CP",
   "at": 1020,
   "b": [
    { "p": "Quote A: 182-day T-Bill, ₹25 cr face value, cost ₹24.22 cr. Quote B: 60-day CP (A3), ₹25 lakh face value, price ₹98.90."
    },
    { "steps": [ [ "T-Bill price/100", "24.22 ÷ 25 × 100 = **₹96.88** (discount ₹3.12)." ], [ "T-Bill yield", "3.12 ÷ 96.88 × 365 ÷ 182 × 100 = **6.4587%** (~6.46%)." ], [ "CP yield", "(100 − 98.90 = 1.10) ÷ 98.90 × 365 ÷ 60 × 100 = **6.7661%** (~6.77%, +31 bps)." ], [ "CP cash paid", "₹25,00,000 × 0.989 = **₹24,72,500** (₹25,00,000 back at maturity)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1166,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A 91-day T-Bill is bought at ₹98.35. Find its annualised yield to 2 decimals.", "182-day T-Bill winning bids: ₹600 cr at 96.80 and ₹400 cr at cut-off 96.70. What price and cash does a ₹5 lakh retail non-competitive bidder pay?", "A bank issues a 73-day CD of ₹20 lakh at 7% yield. Find price per 100 (4 decimals) and proceeds.", "A bank buys a 56-day CMB at ₹99.10. Find its annualised yield to 2 decimals.", "A bank issues a 146-day CD of ₹10 lakh at 7.50%. Find price per 100 and proceeds.", "Can an AIFI buy back its own CD, or can a bank lend against a CD?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1166,
   "b": [
    { "ask": [ "**6.73%.** (1.65 ÷ 98.35) × (365 ÷ 91) × 100 = 6.7292%.", "**96.76; ₹4,83,800.** Weighted avg = (600×96.8 + 400×96.7) ÷ 1,000 = 96.76 (not cut-off); × 5,00,000 ÷ 100.", "**₹98.6193; ₹19,72,386.** 7 × 73 ÷ 36,500 = 0.014; 100 ÷ 1.014 = 98.6193; × 20 lakh ÷ 100.", "**5.92%.** (0.90 ÷ 99.10) × (365 ÷ 56) × 100 = 5.9193%.", "**₹97.0874; ₹9,70,874.** 7.5 × 146 ÷ 36,500 = 0.03; 100 ÷ 1.03 = 97.0874; × 10 lakh ÷ 100.", "**No to both.** AIFI CD buyback is barred (Nov 2025), and loans against CDs are prohibited unless RBI permits." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1400,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Three weekly T-Bill tenors & min bid?", "91, 182, 364 days; ₹10,000 minimum" ], [ "CMBs: tenor, SLR/CRR, non-comp?", "< 91 days; SLR only (never CRR); no non-comp window" ], [ "Retail non-comp share: GoI vs SDL?", "5% GoI (₹2 cr G-sec cap); 10% SDL (1% single cap)" ], [ "Price paid by non-competitive bidders?", "Weighted average of winning competitive bids" ], [ "Current GoI auction pricing method?", "Multiple Price for all GoI issues (since 1 Apr 2024)" ], [ "Day-count & divisor for bill yield?", "Actual / 365 (always); divide by purchase price P" ], [ "CP & CD minimum lot size?", "₹5 lakh and multiples (demat only)" ], [ "Buyback floor for CP & bank CDs?", "After 7 days (AIFIs cannot buy back their CDs)" ], [ "Minimum CP rating & IPA?", "A3 rating; Scheduled Commercial Bank as IPA" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] A ninety-one-day Treasury Bill is allotted at ninety-eight rupees seventy-five paise, say, so you earn one rupee twenty-five paise in ninety-one days.
[10] Two colleagues pull out calculators to annualise that return. One divides by face value one hundred. The other divides by the purchase price, ninety-eight point seven five. Which divisor gives the true yield?
[27] Hold your side of that debate. First, last class's interest gap on one hundred crore rupees for one night: at SDF, five point seven five percent, the bank earns one lakh fifty-seven thousand five hundred thirty-four rupees.
[42] At MSF, six point two five percent, it pays one lakh seventy-one thousand two hundred thirty-three rupees.
[49] That is a thirteen thousand six hundred ninety-nine rupee daily gap. Tonight's discount bills give a treasury another place to park cash and earn.
[58] Treasury Bill sums came up in July twenty twenty-four and June twenty twenty-six, and Cash Management Bills appeared across four cycles through June twenty twenty-six.
[68] By the close, you will read any government auction notice and price a T-Bill, a CMB, a CP or a CD on your calculator.
## Opening
[76] The bills first, then the ninety-eight seventy-five debate with exact numbers.
## Chapter 1 · Discount instruments and tenors: T-Bills and CMBs
[81] Every bill we price today, Treasury Bills, Cash Management Bills, Commercial Paper, and Certificates of Deposit, is usually issued at a discount and redeemed at face value.
[92] Treasury Bills are short-term debt issued only by the Central Government. State Governments never issue T-Bills.
[99] RBI's Internal Debt Management Department manages them under Sections twenty and twenty-one of the RBI Act and the Government Securities Act, twenty oh six.
[108] Since March twenty twenty-five, one consolidated General Notification covers dated Government securities, T-Bills, and Cash Management Bills together.
[117] Which three standard T-Bill tenors does RBI auction to the public every week?
[127] Ninety-one-day, one-hundred-eighty-two-day, and three-hundred-sixty-four-day. Auctions usually run every Wednesday on e-Kuber, RBI's core banking auction platform, with T plus one settlement directly in RBI books.
[141] RBI notifies each quarter's T-Bill calendar in the last week of the previous quarter.
[146] What about fourteen-day Intermediate T-Bills?
[151] They are non-marketable, reserved strictly for State Governments and Union Territories to park surplus cash.
[158] Older textbooks still print twenty-five thousand rupees as the minimum T-Bill bid. That figure is out of date.
[164] Today, the minimum bid and multiple is ten thousand rupees, for both competitive and non-competitive bids.
[172] Next come Cash Management Bills, or CMBs, announced in August twenty oh nine and first issued in May twenty ten.
[180] The Government of India issues CMBs for temporary cash flow mismatches, with non-standard maturities under ninety-one days.
[188] And the smallest amount? Ten thousand rupees, and then in multiples of ten thousand, the same as for a T-Bill.
[195] Like T-Bills, CMBs are discounted, settle on T plus one, qualify for repo, and count as SLR, Statutory Liquidity Ratio, securities under Section twenty-four of the Banking Regulation Act.
[208] Watch one trap the examiner keeps planting: CMBs count for SLR, never for CRR. Cash Reserve Ratio is held only as cash with RBI, so any option calling CMBs eligible for CRR is wrong.
[224] Exam favourite exception: can a retail investor place a non-competitive bid for a Cash Management Bill?
[235] No. The Non-Competitive Bidding Scheme is not extended to CMBs, so there is no non-competitive window at all.
[243] Quick check on the bills. First: which three T-Bill tenors are auctioned weekly?
[253] Ninety-one, one-hundred-eighty-two, and three-hundred-sixty-four days, because fourteen-day bills are non-marketable. Second: what is the minimum T-Bill bid today?
[267] Ten thousand rupees, not twenty-five thousand. Third: are Cash Management Bills eligible for SLR?
[278] Yes, under Section twenty-four of the Banking Regulation Act.
[282] Put the two bills side by side. T-Bills run ninety-one, one-eighty-two, and three-sixty-four days from ten thousand rupees. CMBs run under ninety-one days, count for SLR, and have no non-competitive window.
## Chapter 2 · The auction: competitive, non-competitive, and pricing methods
[296] Now let us open the auction board for T-Bills and dated G-secs. Quick bridge first: do CMBs have a non-competitive window?
[308] No, competitive only. Now look at the two lanes on RBI's e-Kuber auction board.
[315] Competitive bidders, meaning banks, Primary Dealers who underwrite government debt, mutual funds, and insurers, quote exact prices or yields and may submit multiple bids.
[326] Non-competitive retail investors without a Subsidiary General Ledger, or SGL, RBI's electronic gilt ledger, bid for amount only, through an aggregator or RBI Retail Direct.
[338] Retail Direct also provides a mobile app with UPI payment.
[342] What share of the notified amount is reserved for retail non-competitive bidders in G-secs and T-Bills?
[352] Up to five percent within the notified amount. For dated G-secs, a single retail bid is capped at two crore rupees.
[360] Two exceptions. State Governments, eligible Provident Funds, and designated foreign central banks bid in T-Bill non-competitive bidding outside the notified amount, with no cap.
[372] And when a State Government sells its own bonds, the State Development Loans? The auction is usually on a Tuesday, and the small investors get more room. Ten percent of the issue is kept for them, and one bid may take at most one percent of the issue.
[387] So: ten percent reserved for retail. Is that a bond of the Centre, or of a State?
[396] Of a State. The Centre keeps five.
[399] And Regional Rural Banks and Co-operative Banks use non-competitive bidding only in dated G-secs, never in T-Bills.
[407] Does a non-competitive bidder pay the cut-off price?
[414] No, though that is the usual guess. They are always allotted at the weighted average price or yield of successful competitive bids.
[423] Now separate two auction pairs that papers love to mix up. First: yield-based versus price-based.
[430] A yield-based auction issues a brand-new dated G-sec, where the cut-off yield becomes the bond's coupon rate.
[437] A price-based auction re-issues an existing G-sec whose coupon is already fixed, and auctions all T-Bills. New Floating Rate Bonds, or FRBs, are spread-based, where bidders quote the margin over a benchmark.
[452] Second pair: Uniform Price versus Multiple Price. In Uniform Price, every winning bidder pays the same cut-off price.
[460] In Multiple Price, each winner pays the exact price they bid: bid higher, pay more. Overbidding costs real money.
[468] Older classes still teach the July twenty twenty-one split where benchmark G-secs used Uniform Price.
[474] From the first of April twenty twenty-four, RBI reversed that. All Government of India market borrowing securities, both dated G-secs and T-Bills, use Multiple Price.
[489] Quick auction sum on the board. Cut-off on a ninety-one-day T-Bill is ninety-eight point four zero.
[495] Bank A bids ninety-eight point five zero and Bank B bids ninety-eight point four zero for ten crore rupees each. What does each pay under Multiple Price?
[510] Bank A pays nine point eight five crore rupees, while Bank B pays nine point eight four crore rupees, one lakh less.
[518] Under Uniform Price, both would pay nine point eight four crore. That one lakh rupee gap is why overbidding hurts in Multiple Price.
[527] Primary auctions settle T plus one directly in RBI books; CCIL, the Clearing Corporation of India, clears secondary trades on Delivery versus Payment Three, DvP-three, where both bonds and cash net out simultaneously.
[544] Quick check on auctions. First: what price do non-competitive bidders pay?
[553] The weighted average price or yield of successful competitive bids. Second: is a re-issued G-sec auctioned on a yield basis or a price basis?
[568] Price-based, because its coupon is already fixed. Third: which method applies to ten-year G-secs today?
[579] Multiple Price, because RBI moved all Government of India borrowing to Multiple Price from the first of April twenty twenty-four.
[586] Every Government of India auction today is Multiple Price, and retail non-competitive bidders get up to five percent at weighted average.
## Chapter 3 · Yield from price and price from yield: the sums
[595] Now the arithmetic. Quick bridge: are T-Bills auctioned on a yield basis or a price basis?
[605] Price-based, using Multiple Price. Now back to our opening ninety-one-day T-Bill at ninety-eight rupees seventy-five paise.
[613] Indian money-market bills use Actual over three hundred sixty-five, always three hundred sixty-five days in the denominator, never three hundred sixty.
[622] Discount is rear-ended, meaning you earn return on the cash you actually paid, so you divide by purchase price P, never by one hundred.
[631] So the second colleague was right. Dividing by one hundred understates yield because you invested ninety-eight point seven five, not one hundred.
[640] Sum one, worked in full. Key one hundred minus ninety-eight point seven five, equals one point two five.
[647] Divide by ninety-eight point seven five: zero point zero one two six five eight.
[653] Times three hundred sixty-five, divided by ninety-one, times one hundred: five point zero seven seven two percent.
[660] Watch the two traps: dividing by one hundred gives five point zero one three seven percent, and using three hundred sixty days gives five point zero zero seven seven percent. Both are wrong.
[674] Since June twenty twenty-three, some of these sums come without options, so you type the answer directly. Divide by one hundred instead of price, and nothing on the screen saves you.
[685] Now flip it to find price from yield: take yield times days, divide by thirty-six thousand five hundred, add one, and divide one hundred by that whole total.
[696] Sum two, press alongside me. Target yield is six point five zero percent on a one-hundred-eighty-two-day T-Bill.
[709] Key six point five zero times one hundred eighty-two, divided by thirty-six thousand five hundred: zero point zero three two four one one. Add one to get one point zero three two four one one.
[722] Now one hundred divided by one point zero three two four one one: ninety-six point eight six zero seven rupees.
[730] Subtracting the discount straight from one hundred gives ninety-six point seven five eight nine rupees, which is front-ended and wrong.
[738] Sum three, your turn. A forty-two-day Cash Management Bill is issued at ninety-nine rupees thirty paise. Compute its annualised yield.
[760] Check your screen: zero point seven zero divided by ninety-nine point three zero, times three hundred sixty-five, divided by forty-two, times one hundred.
[770] Six point one two six two percent. If you got six point zero eight three three percent, you divided by one hundred instead of ninety-nine point three zero.
[780] Two quick checks without a calculator. First: if a T-Bill's price rises, does its yield rise or fall?
[791] Yield falls, because the discount shrinks on a larger base. Second: in a leap year, what day-count denominator do we still use?
[804] Three hundred sixty-five, because Actual over three hundred sixty-five fixes the year.
[810] For the sums, then: price up means yield down, always divide by purchase price, and always use three hundred sixty-five days.
## Chapter 4 · Commercial Paper and Certificate of Deposit sums and traps
[819] Last piece: Commercial Paper and Certificates of Deposit. Quick check: what day-count basis do money-market discount bills follow?
[831] Actual over three hundred sixty-five. Under the twenty twenty-six Handbook of FIMMDA, the market body for fixed income and money markets, Commercial Paper and Certificates of Deposit use the exact same rear-ended formulas, rounded to four decimals.
[847] Before our Commercial Paper sum, clear four twenty twenty-four to twenty twenty-six traps from older notes.
[854] Both Commercial Paper, CP, and Certificates of Deposit, CD, are demat only, in multiples of five lakh rupees. The old one-lakh CD minimum ended in twenty twenty-one.
[867] And a CD is a negotiable paper. The holder can sell it to someone else before it matures, which you can't do with a fixed deposit. Banks usually pay a little more on it, because they want big money quickly.
[880] CP runs seven days to one year, needs a Scheduled Commercial Bank as Issuing and Paying Agent, or IPA, and carries a minimum rating of A-three.
[891] A five-mark Commercial Paper case came up in June twenty twenty-six, blending these features with a yield calculation.
[898] Two twenty twenty-four CP changes: mandatory dual rating above one thousand crore rupees ended, and buyback is now allowed after seven days, not thirty.
[910] Commercial banks, Regional Rural Banks, and Small Finance Banks issue CDs for seven days to one year, and may buy them back after seven days.
[919] And no bank may lend against a CD unless RBI specifically permits it.
[924] All India Financial Institutions, AIFIs, issue CDs for one to three years, and under November twenty twenty-five Directions cannot buy back their own CDs.
[938] Sum four, worked together. A company issues a ninety-day CP of fifty lakh rupees face value at seven point three zero percent.
[948] Key seven point three zero times ninety, divided by thirty-six thousand five hundred: zero point zero one eight exact. Add one to get one point zero one eight.
[960] Divide one hundred by one point zero one eight: price per hundred is ninety-eight point two three one eight rupees, rounded to four decimals.
[969] Multiply fifty lakh by zero point nine eight two three one eight: issue proceeds are forty-nine lakh eleven thousand five hundred ninety rupees.
[978] Same calculator routine, no new formula. Quick check: after how many days can a company buy back its CP?
[989] After seven days under the twenty twenty-four Direction, not thirty. And can an All India Financial Institution buy back its own CD?
[1002] No. AIFI buyback is barred, even though banks may buy back their CDs after seven days.
[1008] One clean rule for the close: one formula prices T-Bills, CMBs, CP, and CD, and seven days is the buyback floor for CP and bank CDs.
[1020] Now a desk case like June twenty twenty-six. Your Mumbai treasury compares two Wednesday quotes. Quote A: a one-hundred-eighty-two-day T-Bill of twenty-five crore rupees face value for a total cost of twenty-four point two two crore rupees. Quote B: a sixty-day CP rated A-three, twenty-five lakh rupees face value, at ninety-eight rupees ninety paise.
[1043] Step one: find the T-Bill's price per hundred and its annualised yield. Hit pause to work it out.
[1062] Twenty-four point two two divided by twenty-five, times one hundred, is ninety-six point eight eight, so the discount is three point one two. Divide three point one two by ninety-six point eight eight, times three hundred sixty-five, divided by one hundred eighty-two, times one hundred: six point four five eight seven percent, about six point four six percent.
[1085] Step two: the commercial paper's yearly yield, and the cash your bank pays for it today.
[1103] One hundred minus ninety-eight point nine is one point one. Divide by ninety-eight point nine, times three hundred sixty-five, divided by sixty, times one hundred: six point seven six six one percent, about six point seven seven percent, thirty-one basis points above the T-Bill. Cash paid today: twenty-five lakh times zero point nine eight nine gives twenty-four lakh seventy-two thousand five hundred rupees, with twenty-five lakh coming back at maturity.
## Close
[1132] Quick mixed check. First: which government bill has no non-competitive window?
[1142] Cash Management Bills. Second: what is the current Government of India auction method?
[1151] Multiple Price since the first of April twenty twenty-four. Third: can a bank grant a loan against a CD?
[1162] No, loans against CDs are prohibited unless RBI permits.
[1166] Now a short exam-style round with fresh figures.
[1170] Question one, three statements. One: T-Bills are money-market instruments issued by the Central Government for short-term borrowing. Two: State Governments auction ninety-one-day T-Bills every Wednesday. Three: T-Bills are issued at a discount and redeemed at par. Which are correct?
[1194] One and three. Only the Central Government issues marketable T-Bills through RBI.
[1199] Question two, typed answer to two decimals. A ninety-one-day T-Bill is bought at ninety-eight rupees thirty-five paise. Pause the video and press it out: what is its annualised yield?
[1223] Six point seven three percent. The discount, one point six five, divided by ninety-eight point three five, times three hundred sixty-five over ninety-one, times one hundred gives six point seven two nine two.
[1236] Question three, pick the false statement about Cash Management Bills: A, maturity under ninety-one days; B, issued for temporary mismatches in the Government's cash; C, eligible for CRR; D, eligible as SLR securities. Which option is false?
[1260] Option C. They count for SLR, while CRR is held only as cash with RBI.
[1266] Question four, a mini-case. In a one-hundred-eighty-two-day T-Bill auction, successful competitive bids are six hundred crore rupees at ninety-six point eight zero and four hundred crore rupees at the cut-off, ninety-six point seven zero. A retail investor places a five-lakh-rupee non-competitive bid. Hit pause if you like: what price does the investor pay, and how much cash?
[1303] Ninety-six point seven six, the weighted average, not the cut-off. Six hundred times ninety-six point eight plus four hundred times ninety-six point seven, divided by one thousand. Five lakh times zero point nine six seven six gives four lakh eighty-three thousand eight hundred rupees.
[1321] Question five, typed answer. A bank issues a seventy-three-day CD of twenty lakh rupees face value at a seven percent yield. Hit pause if you like: find the price per hundred to four decimals, and the proceeds.
[1347] Ninety-eight point six one nine three, and nineteen lakh seventy-two thousand three hundred eighty-six rupees. Seven times seventy-three over thirty-six thousand five hundred is zero point zero one four; one hundred divided by one point zero one four gives the price; scale it to twenty lakh.
[1365] Question six, typed answer to two decimals. A bank buys a fifty-six-day Cash Management Bill at ninety-nine rupees ten paise. What is its annualised yield?
[1388] Five point nine two percent. Zero point nine zero divided by ninety-nine point one, times three hundred sixty-five over fifty-six, times one hundred gives five point nine one nine three.
[1400] Back to our two colleagues and their T-Bill: always divide by the purchase price, ninety-eight point seven five, on a fixed three-hundred-sixty-five-day year.
[1415] To sum up both halves: every Government of India auction is Multiple Price on e-Kuber with up to five percent retail at weighted average, and one rear-ended Actual over three-sixty-five formula prices T-Bills, CMBs, CP, and CD.
[1431] Dated bond pricing, accrued interest, and Yield to Maturity, YTM, come later in this module, where we will recall these auction rules once.
[1440] One practice sum to try before next time: a bank issues a one-hundred-forty-six-day CD of ten lakh rupees at seven point five zero percent. Find the price per hundred and the issue proceeds.
[1452] Next time, we put those SLR bills to work: how much CRR and SLR a bank must hold, and its ninety percent daily CRR floor.
[1462] Work out that CD's proceeds before we meet again; you have done every step of it today. Good work.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
