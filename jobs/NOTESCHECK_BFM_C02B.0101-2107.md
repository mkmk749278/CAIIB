# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C02b · 2027-01-01 21:07 IST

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
 "id": "C02b",
 "title": "LAF corridor, VRR auctions, FPI & SOFR",
 "line": "Map the LAF corridor, allot VRR bids, and name global benchmarks.",
 "video": "bqvvqqj1obg",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "RBI Corridor & Benchmarks", "arms": [ [ "LAF corridor", [ "Repo 6.00% targets WACR", "SDF 5.75%: zero collateral", "MSF 6.25%: 2% SLR dip" ] ], [ "VRR auctions", [ "7d VRR/VRRR lead (Sep 2025)", "e-Kuber; multiple-price bids", "Durable: OMO, LT VRR, swaps" ] ], [ "Global links", [ "FAR: zero cap on G-secs", "Single Access: corporate bonds", "ADR holders bear FX risk" ] ], [ "Benchmarks", [ "SOFR & SARON are secured", "FBIL runs 6 benchmarks", "SORR launched Jul 2025" ] ] ] }
    }
   ]
  },
  {
   "t": "LAF corridor: 50 bps road",
   "at": 108,
   "b": [
    { "rungs": [ [ "MSF ceiling (= Bank Rate)", "6.25%", "Repo + 25 bps; 2% SLR dip; PDs barred" ], [ "Policy Repo Rate", "6.00%", "From 4 Dec 2026; targets overnight WACR" ], [ "SDF floor", "5.75%", "Repo − 25 bps; zero collateral; SLR only" ] ], "mid": 1
    },
    { "p": "Both SDF and MSF run 7 pm to 11:59 pm daily (min ₹1 cr). RBI’s operating target is overnight Weighted Average Call Rate (WACR)."
    }
   ]
  },
  {
   "t": "SDF vs MSF rules & traps",
   "at": 166,
   "b": [
    { "sides": [ [ "SDF (Apr 2022)", "Zero collateral", "Min ₹1 cr, no cap; counts toward SLR only, never CRR; PDs allowed." ], [ "MSF ceiling", "2% of NDTL", "Dip SLR (2nd preceding fortnight) without waiver; ₹1 cr multiples; PDs barred." ] ]
    },
    { "trap": "“SDF needs G-sec collateral, or MSF allows a 3% SLR dip.” Wrong. SDF is collateral-free (Sec 17 RBI Act), and the 3% Covid dip ended in Dec 2021."
    }
   ]
  },
  {
   "t": "7-day VRR & VRRR auctions",
   "at": 399,
   "b": [
    { "p": "From 30 Sep 2025, 7-day VRR/VRRR replaced 14-day as main transient operation (≥1 day notice; e-Kuber; min ₹1 cr). Durable tools: OMO, >14d VRR/VRRR, forex swaps. TCCFM (Nov 2026) meets quarterly."
    },
    { "head": [ "Auction", "Rejected bids", "Winning order (multiple-price)" ], "row": [ [ "VRR (inject)", "At or below repo", "Highest bids win first" ], [ "VRRR (absorb)", "At or above repo", "Lowest bids win first" ] ]
    },
    { "trap": "“VRR/VRRR use uniform-price allotment.” Wrong. Multiple-price: each winner pays or receives its own bid rate."
    }
   ]
  },
  {
   "t": "Case: Mumbai bank Friday cash",
   "at": 645,
   "b": [
    { "p": "NDTL ₹36,000 cr; Repo 6%, MSF 6.25%. Morning 7d VRR bid ₹500 cr at 6.05% (40% pro-rata). Evening needs ₹900 cr, zero excess SLR."
    },
    { "calc": { "t": "Morning VRR allotment", "keys": [ "500", "×", "0.4", "=" ], "a": "₹200 crore", "note": "At own bid 6.05%." }
    },
    { "calc": { "t": "Max 2% MSF dip", "keys": [ "36000", "×", "0.02", "=" ], "a": "₹720 crore", "note": "₹180 cr stays uncovered." }
    },
    { "calc": { "t": "1-night MSF interest (₹72,000 lakh)", "keys": [ "72000", "×", "0.0625", "÷", "365", "=" ], "a": "₹12.33 lakh" }
    }
   ]
  },
  {
   "t": "FPI debt routes (4 Dec 2026)",
   "at": 818,
   "b": [
    { "head": [ "FPI debt route", "Scope & ceiling (4 Dec 2026)" ], "row": [ [ "General Route", "G-secs only: 6% Central G-secs, 2% State securities" ], [ "Fully Accessible Route (FAR)", "Specified Central G-secs; zero investment ceiling until maturity" ], [ "Single Access Route", "Corporate bonds; no ceiling, no issue limit, no min residual maturity" ], [ "Voluntary Retention Route", "Closed to new money on 4 Dec 2026 (old 15% corp cap gone)" ] ]
    },
    { "p": "OTC corporate bond trades must be reported on recognised exchanges within 15 minutes."
    }
   ]
  },
  {
   "t": "Overseas borrowing & ADRs",
   "at": 891,
   "b": [
    { "p": "Bank overseas borrowing cap: 100% of unimpaired Tier 1 or USD 10 million, whichever is higher. Above 50% Tier 1 needs Board policy, 12% CRAR, and ≥3-year tenor. Export-credit borrowings sit outside."
    },
    { "p": "ADRs / GDRs: foreign-currency receipts backed by rupee shares; the overseas holder bears currency risk. Bank treasury investments sit in HTM, AFS, or FVTPL (including HFT)."
    }
   ]
  },
  {
   "t": "Global benchmarks after LIBOR",
   "at": 1056,
   "b": [
    { "p": "Panel USD LIBOR and MIFOR ceased 30 Jun 2023; synthetic USD LIBOR ended 30 Sep 2024. Five overnight Alternative Reference Rates replaced them:"
    },
    { "head": [ "Rate", "Currency", "Secured or unsecured?" ], "row": [ [ "SOFR", "USD", "Secured by US Treasury repo (FRB of New York)" ], [ "SARON", "CHF", "Secured by repo" ], [ "SONIA", "GBP", "Unsecured" ], [ "€STR / TONA", "EUR / JPY", "Unsecured" ] ]
    }
   ]
  },
  {
   "t": "Indian benchmarks & FBIL",
   "at": 1129,
   "b": [
    { "p": "Financial Benchmarks India Private Limited (FBIL) (min ₹5 cr net worth) runs all 6 Significant Benchmarks: Overnight MIBOR (published 12:45 pm since Aug 2025; non-banks also use MIBOR-OIS), USD/INR Reference Rate, T-Bills, G-Sec & SDL valuation, and Modified MIFOR (Adjusted SOFR + Forward Premia)."
    },
    { "p": "SORR (Secured Overnight Rupee Rate, launched 7 Jul 2025) uses Basket Repo and TREPS."
    },
    { "trap": "“FIMMDA administers India’s significant benchmarks.” Wrong. FIMMDA is a market association; FBIL administers them."
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1316,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. What does SOFR stand for, and who publishes it?", "2. Which is secured: SONIA, €STR, TONA, or SARON?", "3. Find 1-day interest on ₹100 cr at SDF (5.75%) vs MSF (6.25%).", "4. A bank’s Tier 1 is ₹420 cr at ₹84/USD. Overseas borrowing cap?", "5. Can Standalone Primary Dealers borrow under MSF?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1316,
   "b": [
    { "ask": [ "1. Secured Overnight Financing Rate, published by the Federal Reserve Bank of New York.", "2. SARON. Like SOFR, it is repo-secured; the other three are unsecured.", "3. ₹1.58 lakh (SDF) vs ₹1.71 lakh (MSF) (gap ₹13,699 on 365-day year).", "4. USD 50 million (420 × 10 ÷ 84), since USD 50 million exceeds USD 10 million.", "5. No. Standalone PDs access SDF and repo auctions, never MSF." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1430,
   "b": [
    { "gaps": [ [ "RBI operating target?", "Overnight WACR" ], [ "LAF corridor (Repo 6.00%)?", "SDF 5.75% floor; MSF 6.25% ceiling" ], [ "SDF collateral & reserve status?", "Zero collateral; SLR only, never CRR" ], [ "MSF SLR dip limit?", "2% NDTL (2nd prior fortnight)" ], [ "Main transient liquidity tool?", "7-day VRR/VRRR (multiple-price, e-Kuber)" ], [ "FPI G-sec & corp bond routes?", "FAR (no cap G-sec); Single Access (corp)" ], [ "Overseas bank borrowing cap?", "100% Tier 1 or USD 10 mn (export exempt)" ], [ "Secured global overnight rates?", "SOFR (USD, FRB NY) and SARON (CHF)" ], [ "FBIL benchmarks & Jul 2025 rate?", "6 Significant Benchmarks; SORR (repo/TREPS)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Six forty-five on a Thursday evening. Dealer Raghav watches the overnight call-money screen climb to six point one five percent, fifteen basis points above RBI's six percent policy repo rate.
[14] Cash is tight across the market. Which RBI window puts a hard ceiling on how high Raghav's overnight borrowing cost can climb tonight?
[27] Hold that thought. First, a quick check on last class's practice sum: an urban co-operative bank had fifteen hundred crore rupees of previous-year aggregate deposits. What was its two percent combined borrowing cap?
[46] One thousand five hundred times zero point zero two gives thirty crore rupees. And from our opening Treasury class, what is the core idea of an integrated treasury?
[61] One combined desk managing domestic funds, forex, and investments together instead of separate silos. Tonight we step inside RBI's liquidity desk, connect it to global capital flows, and map the new global and Indian benchmarks.
[77] In a recalled December twenty twenty-five paper, Treasury carried twenty-seven of one hundred questions, so every window and benchmark here earns real marks.
## Opening
[88] Back to Raghav's screen at six forty-five. Is his ceiling the Standing Deposit Facility, or the Marginal Standing Facility?
[100] The Marginal Standing Facility. Place RBI's policy corridor right beside last class's money-market ladder.
## Chapter 1 · The LAF corridor: floor, middle, and ceiling
[108] Picture the Liquidity Adjustment Facility, or LAF, corridor as a three-lane road.
[113] The car driving down that road is the overnight Weighted Average Call Rate, or WACR. That single overnight rate is RBI's operating target of monetary policy.
[125] In the middle lane sits the policy repo rate: six percent from four December twenty twenty-six.
[131] Two guardrails sit twenty-five basis points on either side, making a symmetric fifty-basis-point corridor.
[138] The floor is the Standing Deposit Facility, or SDF, at five point seven five percent. Banks park surplus overnight cash here.
[148] The ceiling is the Marginal Standing Facility, or MSF, at six point two five percent, which is also equal to the Bank Rate.
[156] So Raghav's overnight borrowing cost cannot climb past six point two five percent because eligible banks can always tap MSF at that ceiling.
[166] Now a trap. SDF takes cash from the banks. Does RBI have to hand over Government securities as collateral for it?
[178] No. Fixed-rate reverse repo needed collateral. SDF needs zero collateral, none at all.
[185] SDF replaced fixed-rate reverse repo as the corridor floor in April twenty twenty-two, enabled by the twenty eighteen amendment to Section seventeen of the RBI Act.
[196] Three points on SDF: a one-crore rupee minimum, no upper cap, and balances count toward SLR, the Statutory Liquidity Ratio, never toward CRR, the Cash Reserve Ratio.
[210] All LAF participants, including Standalone Primary Dealers, those specialist bond dealers that underwrite government debt, may place overnight deposits in SDF.
[220] At the ceiling, MSF lets eligible banks borrow overnight by dipping up to two percent of their Net Demand and Time Liabilities, or NDTL, into their stipulated SLR.
[232] That NDTL is taken from the end of the second preceding fortnight, two fortnights back; why so far back, we see in the CRR and SLR class. And dipping up to two percent needs no SLR default waiver.
[246] Watch the Covid trap: the temporary three-percent dip ended in December twenty twenty-one. Two percent is the current rule.
[254] MSF bids start at one crore rupees in one-crore multiples, and Standalone Primary Dealers cannot borrow under MSF.
[262] Both SDF and MSF run daily from seven in the evening to eleven fifty-nine at night, with weekend and holiday reversals allowed.
[274] Let us work a quick sum together. Raghav's bank has NDTL of fifteen thousand crore rupees. What is its maximum two percent SLR dip?
[288] Key fifteen thousand times zero point zero two: three hundred crore rupees.
[293] Now suppose he borrows two hundred crore rupees overnight under MSF at six point two five percent on a three-hundred-sixty-five-day year.
[302] Convert two hundred crore to twenty thousand lakh. Key twenty thousand times zero point zero six two five, divided by three hundred sixty-five: three point four two lakh rupees for that single night.
[314] Your turn. Hit pause if you like. Another bank has NDTL of twenty-two thousand five hundred crore rupees. What is its maximum MSF dip into SLR?
[334] Key twenty-two thousand five hundred times zero point zero two: four hundred fifty crore rupees. If you got six hundred seventy-five crore, you used the old three-percent Covid rule.
[346] Let us check the corridor before we move on. What is RBI's single operating target of monetary policy?
[356] The overnight Weighted Average Call Rate, WACR. Next, does an SDF balance count toward CRR or toward SLR?
[369] SLR only, never CRR. Last check here: can a Standalone Primary Dealer borrow under MSF?
[380] No. Standalone Primary Dealers access SDF and repo auctions, not MSF.
[386] SDF is the collateral-free floor at repo minus twenty-five, and MSF is the two-percent SLR ceiling at repo plus twenty-five. The call rate should stay between them.
## Chapter 2 · The revised liquidity framework and auctions
[399] Now RBI's liquidity auctions. First, which corridor window needs zero collateral?
[409] SDF, at five point seven five percent. Now suppose the call rate drifts away from repo all week. Here is how RBI steers it back.
[417] Older notes still call the fourteen-day Variable Rate Repo RBI's main liquidity operation.
[424] That was the twenty twenty framework. On thirty September twenty twenty-five, RBI discontinued fourteen-day Variable Rate Repo, VRR, and Variable Rate Reverse Repo, VRRR, as the main operation.
[438] Transient liquidity now runs primarily through seven-day VRR and VRRR, backed by discretionary tenors from overnight up to fourteen days.
[448] RBI normally gives at least one day's advance notice, keeping same-day flexibility when market conditions demand it.
[455] Clear one more old trap: fixed-rate overnight repo capped at zero point two five percent of NDTL ended in February twenty twenty.
[464] VRR and VRRR auctions run on e-Kuber, RBI's core banking platform, with a one-crore rupee minimum bid and multiple-price allotment.
[473] Multiple-price means each winner pays or receives its own bid rate, never a single uniform cut-off rate.
[480] In a VRR injection, RBI lends cash, so bids at or below repo are rejected, and remaining bids sort descending so the highest bids win first.
[491] In a VRRR absorption, RBI borrows cash, so bids at or above repo are rejected, and remaining bids sort ascending so the lowest bids win first.
[505] Walk through a VRR auction step by step. RBI notifies fifty thousand crore rupees, and policy repo is six percent.
[513] Bank A bids six point zero eight percent for twenty thousand crore. Bank B bids six point zero six percent for eighteen thousand crore.
[522] Bank C bids six point zero four percent for twenty-four thousand crore. Bank D bids six percent for ten thousand crore. Which bank is rejected outright?
[537] Bank D, because six percent equals the repo rate. Now subtract the top two winners: fifty thousand minus twenty thousand minus eighteen thousand leaves twelve thousand crore.
[548] Bank C receives twelve thousand crore rupees at six point zero four percent, the cut-off, which is fifty percent pro-rata of its twenty-four thousand crore bid.
[557] Watch the trap: Bank A still pays six point zero eight percent, and Bank B pays six point zero six percent, because the auction is multiple-price.
[568] In statement questions, watch for two common swaps: multiple-price allotment quietly changed to uniform-price, and the sort orders flipped between VRR and VRRR.
[580] For durable liquidity, RBI keeps three tools: Open Market Operations, long-term VRR or VRRR beyond fourteen days, and forex swap auctions.
[591] On four November twenty twenty-six, RBI also set up the Technical Consultative Committee for Financial Markets, where it hears the market's advice. It meets at least once a quarter.
[603] Quick check on auctions. In a VRRR absorption auction, do the highest bids or the lowest bids win first?
[615] The lowest bids, because RBI pays less interest when absorbing cash. Now name the three durable liquidity tools.
[628] Open Market Operations, long-term VRR or VRRR beyond a fortnight, and forex swap auctions.
[635] So seven-day auctions lead transient liquidity. And with multiple-price, the highest bid wins VRR while the lowest bid wins VRRR.
[645] Now let us work a linked desk case the way recent papers build one. A commercial bank in Mumbai is short of cash on a Friday evening. Its NDTL at the end of the second preceding fortnight is thirty-six thousand crore rupees. Repo is six percent, SDF five point seven five, and MSF six point two five.
[664] That morning it bid five hundred crore rupees at six point zero five percent in a seven-day VRR auction. The cut-off was six point zero five, with forty percent pro-rata allotment at the cut-off. By evening the bank still needs nine hundred crore rupees overnight, and holds no SLR above the minimum.
[684] Step one, hit pause if you like: how much did the bank receive in the morning auction, and at what rate?
[698] Five hundred times zero point four zero gives two hundred crore rupees, at its own bid of six point zero five percent.
[705] Step two: what is the most it can borrow overnight under MSF by dipping into SLR, and how much of the nine hundred crore rupees remains uncovered? Give the keys a go yourself before I go on.
[731] Thirty-six thousand times zero point zero two gives seven hundred twenty crore rupees. Subtract that from nine hundred crore, and one hundred eighty crore stays uncovered. Using the old three-percent dip would wrongly give one thousand eighty crore and hide the gap.
[749] Step three: if the bank borrows the full seven hundred twenty crore rupees under MSF for one night, what is the interest in lakh rupees to two decimals? Try it on the calculator; stop the video if you need longer.
[775] Seven hundred twenty crore is seventy-two thousand lakh. Key seventy-two thousand times zero point zero six two five, divided by three hundred sixty-five: twelve point three three lakh rupees. MSF is priced at six point two five percent; using the six percent repo distractor gives eleven point eight four lakh.
## Chapter 3 · Domestic and global links
[796] Now let us cross from domestic plumbing to global links. First, how much advance notice does RBI normally give for its Variable Rate Repo auctions?
[810] At least one day. Now zoom out: three bridges connect India's domestic markets with global markets.
[818] Domestic markets trade rupees under RBI and SEBI rules, while global markets trade around the clock priced off global benchmarks.
[826] Bridge one is interest parity and forex swaps, which we met earlier in this module. Shifts in global rates feed straight into rupee forward premia.
[836] Bridge two is Foreign Portfolio Investor, or FPI, debt flows. RBI's Directions of four December twenty twenty-six set three clean lanes.
[846] The General Route now covers government securities only: six percent of Central Government securities and two percent of State securities.
[855] Under the Fully Accessible Route, or FAR, non-residents buy specified Central Government securities with zero investment ceiling until maturity.
[865] Corporate bonds move through the new Single Access Route: no investment ceiling, no issue-wise limit, and no minimum residual maturity.
[874] Old notes still quote a fifteen percent cap for corporate bonds and list the Voluntary Retention Route as open.
[881] Both are gone. On four December twenty twenty-six, the Voluntary Retention Route closed to new money, while existing commitments simply run out their retention period.
[891] Bridge three covers banks and equities. The overseas borrowing cap you know from our first class: one hundred percent of unimpaired Tier One capital, or ten million dollars, whichever is higher.
[904] Borrowing above fifty percent of Tier One requires a Board policy, twelve percent Capital to Risk-weighted Assets Ratio, CRAR, and at least three-year maturity. Export-credit borrowings sit outside this cap.
[920] Quick sum. A bank's Tier One capital is four hundred twenty crore rupees at eighty-four rupees per dollar. Since one crore equals ten million, key four hundred twenty times ten, divided by eighty-four.
[942] Fifty million dollars. Fifty million beats ten million, so fifty million dollars is the borrowing ceiling.
[949] On equities, American Depository Receipts, ADRs, and Global Depository Receipts, GDRs, are foreign-currency receipts backed by Indian rupee shares. Who bears the currency risk?
[965] The overseas holder. Say she pays one thousand dollars for one hundred receipts when the share is eight hundred fifty rupees and the dollar is eighty-five rupees.
[975] The Indian share climbs six percent to nine hundred one rupees, but the dollar strengthens to ninety-one rupees.
[982] Key nine hundred one divided by ninety-one, times one hundred: nine hundred ninety dollars and eleven cents. She takes a dollar loss even though the share rose in Mumbai.
[993] One reminder on the bank's own books: whatever debt and equity a treasury buys sits in Held to Maturity, Available for Sale, or Fair Value Through Profit or Loss, which includes Held for Trading.
[1006] Recognised stock exchanges supply active-market price discovery, liquidity, and mandatory fifteen-minute reporting for over-the-counter corporate bond trades.
[1017] Let us check global links. Which FPI debt route carries zero investment ceiling on specified Central Government securities?
[1029] The Fully Accessible Route, FAR. Next: does overseas borrowing for export credit count inside a bank's Tier One ceiling?
[1042] No. Export-credit borrowings sit outside that ceiling.
[1045] FAR has no cap on specified G-secs, corporate bonds use the Single Access Route, and ADR holders bear the rupee risk. Don't let the paper swap them.
## Chapter 4 · Benchmarks
[1056] Final stretch: benchmarks. First, which route do FPIs now use for Indian corporate bonds?
[1067] The Single Access Route. Older textbooks still speak of LIBOR, the London Interbank Offered Rate, as if banks still price loans off it.
[1075] LIBOR is permanently gone. Panel dollar LIBOR and MIFOR, the Mumbai Interbank Forward Outright Rate, ceased after thirty June twenty twenty-three, and synthetic dollar LIBOR ended on thirty September twenty twenty-four.
[1090] Five overnight Alternative Reference Rates replaced it. SOFR, the Secured Overnight Financing Rate, anchors US dollars. It is secured by Treasury repo and published by the Federal Reserve Bank of New York, part of the US Federal Reserve.
[1107] June twenty twenty-six tested that directly as a one-mark question: what SOFR stands for, and who publishes it.
[1115] Three other global rates are unsecured: SONIA for pounds, euro STR for euros, and TONA for yen.
[1123] The fifth is SARON for Swiss francs, which like SOFR is secured by repo.
[1129] In India, FBIL Modified MIFOR replaced MIFOR, combining compounded Adjusted SOFR, dollar overnight rates compounded over the term, with the FBIL Forward Premia curve.
[1142] FBIL, Financial Benchmarks India Private Limited, is regulated under RBI's twenty twenty-three Financial Benchmark Administrators Directions. Anyone who runs a significant benchmark needs a net worth of at least five crore rupees.
[1158] FBIL administers all six Significant Benchmarks. The first three are Overnight MIBOR, the Dollar-Rupee Reference Rate, and T-Bill rates.
[1167] The other three are G-Sec valuation, State Development Loan valuation, and Modified MIFOR.
[1174] Old books name FIMMDA here. Remember: FIMMDA is a market association, while FBIL administers the benchmarks.
[1184] On seven July twenty twenty-five, FBIL launched SORR, the Secured Overnight Rupee Rate, built from collateralised Basket Repo and triparty TREPS trades.
[1196] From four August twenty twenty-five, Overnight MIBOR also shifted to a three-hour morning window, published at twelve forty-five in the afternoon.
[1205] One myth check: some say MIBOR is usable only by interbank participants. True or false?
[1216] False. Under RBI's twenty twenty-five Rupee Interest Rate Derivatives Directions, mutual funds, NBFCs, insurers, corporates, and non-residents all use MIBOR Overnight Index Swaps, MIBOR-OIS, contracts swapping a fixed rate for floating overnight MIBOR.
[1234] Quick check on benchmarks. Which US dollar benchmark replaced LIBOR, and is it secured or unsecured?
[1245] SOFR, secured by US Treasury repo. And which secured rupee benchmark did FBIL launch in July twenty twenty-five?
[1258] SORR, the Secured Overnight Rupee Rate.
[1262] LIBOR and MIFOR are gone. SOFR leads dollars, Modified MIFOR leads dollar-rupee swaps, and FBIL runs six significant benchmarks plus SORR.
[1276] Quick mixed drill across the whole class. First: what is the SDF rate when policy repo is six percent?
[1288] Five point seven five percent. Second: in a Variable Rate Repo auction, do highest bids or lowest bids win first?
[1300] Highest bids, each paying its own bid rate. Third: who bears exchange-rate risk on an ADR?
[1311] The overseas ADR holder, because the underlying shares are denominated in rupees.
[1316] Now a short exam-style round in our own words.
[1320] Question one: what is the full form of SOFR, and who publishes it?
[1330] Secured Overnight Financing Rate, published by the Federal Reserve Bank of New York.
[1335] Question two: which of these overnight rates is not unsecured? SONIA, euro STR, TONA, or SARON?
[1349] SARON. Like SOFR, the Swiss franc rate is secured by repo, while the other three are unsecured.
[1356] Question three, three statements. One: overnight MIBOR is now published at twelve forty-five in the afternoon from a three-hour morning window. Two: SORR is built from basket repo and TREPS trades. Three: synthetic dollar LIBOR is still published. Which statements are correct?
[1384] One and two. Synthetic dollar LIBOR ended in September twenty twenty-four.
[1389] Question four, pick the false statement: A, the Fully Accessible Route has no ceiling on specified Central G-secs; B, FPI corporate bond money uses the Single Access Route with no issue-wise limit; C, FIMMDA administers India's six significant benchmarks; D, FBIL launched SORR in July twenty twenty-five. Which one is false?
[1422] Option C. FIMMDA is a market body; FBIL administers the significant benchmarks.
[1430] Back to Raghav's six forty-five screen: MSF caps his overnight cost at six point two five percent, and seven-day VRR and VRRR steer the week, while FAR and the Single Access Route carry foreign debt flows, and SOFR, Modified MIFOR, and SORR anchor the benchmarks.
[1455] That finishes the money-market map: the corridor, the auction engine, global links, and the benchmarks.
[1462] One practice sum to try before next class: compute one day's interest on one hundred crore rupees at SDF, five point seven five percent, versus MSF, six point two five percent. Next time we turn a Treasury Bill price into its annualised yield.
[1477] Work out that interest gap before we meet again. The next class starts with it, and then comes the government's auction.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
