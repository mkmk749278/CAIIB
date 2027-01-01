# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C01 · 2027-01-01 21:09 IST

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
 "id": "C01",
 "title": "Integrated treasury and the forex market",
 "line": "Map treasury desks, solve arbitrage sums, and apply global rules.",
 "video": "XA7_NNOrnUs",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "One integrated treasury", "arms": [ [ "Markets & desks", [ "Forex, money, SLR, global", "Three books: ALM, merchant, trading", "CRR 3%, SLR 18%" ] ], [ "Profit & bars", [ "Spread, coupons, volume, arbitrage", "No equity short-selling", "No subsidiary stakes in HFT" ] ], [ "Arbitrage math", [ "Match rate to tenor", "Short deals: 365-day year", "Lock both legs" ] ], [ "Global & Nostro", [ "Minimum rules, not deregulation", "Cap: 100% Tier 1 / USD 10M", "Sweep to AA- or Aa3" ] ] ] }
    }
   ]
  },
  {
   "t": "Four markets, one spillover",
   "at": 102,
   "b": [
    { "p": "An integrated treasury joins money-market, forex, and bond desks because a shock in one moves the others."
    },
    { "head": [ "Market", "Key products" ], "row": [ [ "Forex", "Cash (same day), tom (next day), spot (2nd day), forward" ], [ "Money", "Short-term rupee funds, overnight call market" ], [ "Securities", "SLR bonds and non-SLR corporate bonds" ], [ "Global", "ADR, GDR, External Commercial Borrowings (ECB), trade credit" ] ]
    },
    { "trap": "High-leverage bets to chase return on capital are **not** an advantage of integration. Integration is for prudent balance-sheet and client management."
    }
   ]
  },
  {
   "t": "Reserves and RBI returns",
   "at": 224,
   "b": [
    { "p": "Treasury holds statutory reserves and files returns online on RBI’s **CIMS** portal with two officers’ digital signatures."
    },
    { "head": [ "Reserve / Return", "Current rule" ], "row": [ [ "CRR (0% interest)", "3% of Net Demand and Time Liabilities (NDTL)" ], [ "Daily min CRR", "90% of required CRR (from 1 Dec 2026)" ], [ "SLR", "18% of NDTL: cash, gold, approved G-secs" ], [ "Form A (CRR)", "Fortnightly; single filing since Dec 2025" ], [ "Form VIII (SLR)", "Monthly filing on CIMS" ] ]
    },
    { "trap": "99% daily min CRR ran only from mid-October to November 2026. Today it is back to **90%**."
    }
   ]
  },
  {
   "t": "Five active treasury functions",
   "at": 303,
   "b": [
    { "p": "Treasury does far more than park spare cash. It runs five active functions:"
    },
    { "head": [ "Function", "What it does" ], "row": [ [ "Reserves", "Maintains CRR, SLR, and files RBI returns" ], [ "ALM & FTP", "Sits on ALCO; sets internal transfer price" ], [ "Merchant", "Quotes hedges; clears FC loan cost and funds" ], [ "Investments", "HTM, AFS, and FVTPL (includes HFT) buckets" ], [ "Risk mgmt", "Hedges rate and currency risk via derivatives" ] ]
    },
    { "trap": "Insuring physical cash in transit is a **branch administration** job, not a treasury function."
    }
   ]
  },
  {
   "t": "Three roles and three books",
   "at": 414,
   "b": [
    { "p": "Keep the three **roles** separate from the three **books**."
    },
    { "sides": [ [ "Three roles", "What it manages", "Liquidity management, proprietary trading, and risk management." ], [ "Three books", "Where deals sit", "ALM book (reserves), merchant book (clients), and trading book (bank’s own positions)." ] ]
    },
    { "trap": "An exporter’s forward hedge goes in the **merchant book**, not the trading book. The trading book is only for the bank’s own bets."
    }
   ]
  },
  {
   "t": "Profit centre and RBI limits",
   "at": 521,
   "b": [
    { "p": "Post-1990s reforms turned treasury into a profit centre via low credit risk, leverage, low cost, and huge volume."
    },
    { "head": [ "Rule or ban", "Active detail" ], "row": [ [ "Four income sources", "Merchant spread, money market, coupons, trading" ], [ "Net Overnight Open Position", "Capped at 25% of total capital" ], [ "Subsidiary/JV stakes", "Held at cost; barred from HFT book" ], [ "Short-selling", "Only dated G-secs and permitted derivatives" ], [ "IFR buffer", "Discontinued from 18 May 2026" ] ]
    },
    { "trap": "A bank **cannot** short-sell listed equity shares to profit from a falling market."
    }
   ]
  },
  {
   "t": "Six-month arbitrage sum",
   "at": 640,
   "b": [
    { "p": "Borrow USD 10,00,000 for 6 months at 4% p.a. Spot ₹84. Invest ₹ at 7% p.a. 6m forward ₹84.80."
    },
    { "calc": { "t": "Dollar repayment (halve 4% to 2%)", "keys": [ "1000000", "×", "1.02", "=" ], "a": "10,20,000 dollars" }
    },
    { "calc": { "t": "Rupee maturity (halve 7% to 3.5%)", "keys": [ "84000000", "×", "1.035", "=" ], "a": "₹8,69,40,000" }
    },
    { "calc": { "t": "Buy dollars at locked forward", "keys": [ "86940000", "÷", "84.80", "=" ], "a": "10,25,235.85 dollars" }
    },
    { "trap": "Do not use full annual rates (4% or 7%). Match the rate to the 6-month tenor first."
    }
   ]
  },
  {
   "t": "Parity kills free profit",
   "at": 745,
   "b": [
    { "p": "Interest-rate parity sets the forward rate where arbitrage profit hits zero."
    },
    { "calc": { "t": "6-month parity rate", "keys": [ "84", "×", "1.035", "÷", "1.02", "=" ], "a": "85.2353" }
    },
    { "p": "For short tenors (7 or 14 days), use a **365-day year**:"
    },
    { "key": "((Forward − Spot) ÷ Spot) × (365 ÷ Days) × 100 + Foreign rate − Rupee rate."
    }
   ]
  },
  {
   "t": "Case: 14-day rupee arbitrage",
   "at": 895,
   "b": [
    { "p": "Kaveri Bank has **₹10 crore** for 14 days. Rupee rate 6.00%; USD rate 4.20%. Spot 83.48/83.50; 14d forward 83.62/83.65."
    },
    { "steps": [ [ "Quotes", "Buy USD spot at ask 83.50; sell forward at bid 83.62. Premium = ₹0.12." ], [ "Annualise", "0.12 ÷ 83.50 × 365 ÷ 14 × 100 = 3.7468% (3.75%)." ], [ "Net gain", "3.7468 + 4.20 − 6.00 = **1.95% p.a.** (exact 1.9468%)." ], [ "Book", "Trading book; **arbitrage** (both legs locked on day one)." ] ]
    },
    { "trap": "A 360-day year gives 1.90%, a planted wrong answer. Always use **365 days**."
    }
   ]
  },
  {
   "t": "Globalisation is not no rules",
   "at": 1174,
   "b": [
    { "p": "Globalisation eases four cross-border flows: investment, wealth transfer, capital flow, and technology/people exchange."
    },
    { "key": "What helps globalisation is **minimum regulatory intervention**, never zero rules."
    },
    { "p": "RBI, SEBI, IRDAI, and FEMA still actively supervise cross-border flows."
    },
    { "p": "It also brought **CCIL** (central clearing), depositories, interest-rate futures, Credit Default Swaps (CDS), and Total Return Swaps (TRS)."
    }
   ]
  },
  {
   "t": "Current vs capital account",
   "at": 1247,
   "b": [
    { "p": "India has full current-account convertibility, but only partial capital-account convertibility under FEMA."
    },
    { "sides": [ [ "Current account", "Income & trade", "Trade, services, interest, travel, royalty, and technical collaboration fees." ], [ "Capital account", "Assets & debt", "FDI, FPI, ECB, ADR/GDR, FCCB, and cross-border mergers." ] ]
    },
    { "trap": "Royalty and technical collaboration fees sound like buying assets, but sit on the **current account**."
    }
   ]
  },
  {
   "t": "Overseas borrowing limits",
   "at": 1361,
   "b": [
    { "p": "Overseas foreign-currency borrowing follows a two-tier Tier 1 capital rule."
    },
    { "rungs": [ [ "Overall cap", "100% Tier 1", "Or USD 10 million, whichever is higher" ], [ "Extra-rules line", "Above 50%", "Needs Board policy, 12% CRAR, 3-year maturity" ], [ "Outside cap", "Excluded", "Export-credit borrowing and Tier 2 HO sub-debt" ] ], "mid": 1
    },
    { "trap": "50% of Tier 1 is **not** the cap anymore. It is where extra rules start."
    }
   ]
  },
  {
   "t": "Forex market and Nostro cash",
   "at": 1504,
   "b": [
    { "p": "The forex market is global, virtual, screen-based, 24-hour, two-way quoted, and narrow-spread (deep liquidity)."
    },
    { "p": "Onshore rupee hours: **9:00 a.m. to 5:00 p.m.** Banks may deal after hours within limits."
    },
    { "key": "An idle **Nostro** (own account abroad) earns little or nothing until swept."
    },
    { "p": "Allowed sweeps: overnight placements, sub-1-year paper rated **AA-** (S&P/Fitch) or **Aa3** (Moody’s), or maturity-matched FCNR(B) bonds."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1622,
   "b": [
    { "p": "Answer all six on paper first. The next page has the answers."
    },
    { "ask": [ "Borrow USD 5,00,000, 6m at 5% p.a. Spot ₹85, ₹ rate 8% p.a., forward ₹86. Net ₹ profit?", "Spot 80.00, 7-day forward 80.07, foreign 1.50%, ₹ rate 4%. Yearly gain (365-day year)?", "Monday deal, dollars settle Wednesday. Value date?", "Dealer holds USD overnight expecting ₹ to fall. Arbitrage or speculation?", "Tier 1 is ₹800 crore. Overseas borrowing limit before extra rules start?", "Minimum rating for sub-1-year overseas sweeps?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1622,
   "b": [
    { "ask": [ "**₹1,25,000.** ₹4,25,00,000 × 1.04 = ₹4,42,00,000; repay 5,12,500 USD × 86 = ₹4,40,75,000.", "**2.06%.** (0.07 ÷ 80) × (365 ÷ 7) × 100 = 4.5625; +1.50 − 4.00 = 2.0625%.", "**Spot.** Second working day after Monday.", "**Speculation.** Unhedged directional bet with full market risk.", "**₹400 crore.** Extra rules trigger above 50% of Tier 1 capital.", "**AA- (S&P/Fitch) or Aa3 (Moody’s).** Active RBI credit-rating floor." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1893,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Daily min CRR today?", "90% of required CRR" ], [ "Form A vs Form VIII?", "A: CRR fortnightly. VIII: SLR monthly" ], [ "Cash-in-transit insurance?", "Branch job, not treasury" ], [ "Exporter hedge book?", "Merchant book" ], [ "NOOP forex cap?", "25% of total capital" ], [ "Short-tenor day count?", "365 days, never 360" ], [ "IFR discontinued date?", "18 May 2026" ], [ "Royalty fee account?", "Current account" ], [ "Overseas borrowing cap?", "100% Tier 1 or USD 10M (higher)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] One morning, a sudden rupee liquidity crunch hits the overnight call market. Within minutes the dollar-rupee forward premium jumps and government bond yields climb.
[11] Earlier, Indian banks kept money-market, forex, and bond dealers in three separate rooms. Why did banks knock down those walls and seat all three desks together?
[26] Because a shock in one market spills straight into the other two. Before we unpack that integrated desk, two quick warm-ups from our earlier modules: which function inside a bank controls the stock of High-Quality Liquid Assets, or HQLA?
[47] The treasury's liquidity function, so liquid assets can be sold at once in stress.
[52] And reaching back to international banking: what drives the forward premium or discount between two currencies?
[63] The interest-rate differential between the two currencies, not market volatility. Keep that fact handy, because we will use it in two worked arbitrage sums shortly.
[73] Treasury questions come in almost every paper. Today: why the desks were merged, what treasury does, how it makes money, globalisation, and how the forex desk works.
## Opening
[85] Lower running cost from combining three rooms is a nice side benefit, but market spillover is the real driver.
## Chapter 1 · From separate desks to one integrated treasury
[92] Simply put, an integrated treasury brings a bank's domestic money-market, foreign-exchange, and securities desks together into one coordinated unit.
[102] Exam books group treasury products into four markets. Three are familiar: the forex market, the money market, and the securities market covering Statutory Liquidity Ratio or SLR bonds alongside non-SLR corporate bonds.
[117] The fourth is the global market: American and Global Depository Receipts, known as ADR and GDR, plus External Commercial Borrowings or ECB, and overseas trade credit.
[129] Inside the forex market, keep the four settlement value dates sharp: cash settles the same day, tom settles the next working day, spot settles on the second working day, and forward settles anywhere beyond spot.
[143] That spillover links all four markets in real time: a shift in rupee liquidity immediately moves forex swaps and bond yields.
[152] Seven things pushed banks to put these desks together: cross-currency cash management, arbitrage, capital inflows, corporate hedging, risk management, technology, and reserve management.
[164] Because of that, the bank gets four practical gains: one single view of liquidity and Asset-Liability Management or ALM, desks that pass business to each other, lower running cost, and tighter risk and statutory control.
[180] Now watch the negative-wording exam trap. Dealing in high-leverage products just to chase a higher return on capital is not an advantage of an integrated treasury; integration exists for prudent balance-sheet and client management within limits.
[196] That exact question asking which item is not an advantage appeared in December twenty twenty-three.
[203] At a branch, people often assume treasury only parks spare cash left over at the end of the day. Does an integrated treasury stop at parking spare cash?
[215] Not at all. Under current RBI rules, an integrated treasury runs five active functions across the whole balance sheet.
[224] Function one is statutory reserves: maintaining the Cash Reserve Ratio, or CRR, at three percent of Net Demand and Time Liabilities, or NDTL, which earns zero interest from RBI.
[237] Watch the daily minimum CRR dates closely. From mid-October twenty twenty-six, RBI raised the daily minimum to ninety-nine percent of required CRR.
[247] From the first of December twenty twenty-six, RBI put it back to ninety percent. So today, the daily minimum is ninety percent.
[255] Alongside CRR, treasury maintains the Statutory Liquidity Ratio, or SLR, at eighteen percent of NDTL in cash, gold bullion, or unencumbered approved government securities.
[268] With those reserves, treasury also files regulatory returns to RBI on time covering reserve compliance, forex positions, and liquidity.
[277] Two of these returns have names that you should know. Form A goes to RBI every fortnight and is about the CRR. Form eight goes every month and is about the SLR. Both go online, on RBI's portal CIMS, with the digital signatures of two officers.
[295] Older books still speak of a provisional and a final Form A. Since December twenty twenty-five there is only one.
[303] Function two is global liquidity, Asset-Liability Management or ALM, and internal transfer pricing: the treasury head sits on the Asset-Liability Committee, or ALCO, and sets the internal price of funds between branches and head office.
[319] Function three is merchant and advisory service: quoting customer hedges and, in most banks, clearing foreign-currency funding before a branch sanctions a foreign-currency loan.
[330] Why must treasury clear a foreign-currency loan before the branch signs off?
[338] Because treasury has to verify both the availability and the cost of foreign-currency funds before the bank commits to the borrower.
[346] Function four is investment and trading across RBI's three portfolio buckets: Held to Maturity or HTM, for bonds the bank holds to collect their contractual cash flows, and Available for Sale or AFS, for bonds held to collect cash flows and also to sell.
[365] The third bucket is Fair Value Through Profit and Loss, or FVTPL, which includes the daily-valued Held for Trading, or HFT, book.
[375] Function five is risk management: hedging the bank's own balance-sheet interest-rate and currency risks using permitted derivatives.
[383] Draw one clear line here: arranging insurance for physical cash in transit is a branch administration job, not a function of an integrated treasury.
[394] Examiners rarely ask you to recite all five functions; instead, they ask which item is not a function and slip in a branch job like cash-in-transit insurance. That format showed up repeatedly in December twenty twenty-three, and treasury operations returned as a full case study in December twenty twenty-five.
[414] Papers also love mixing up the three roles and the three books of treasury, so put them in two separate columns.
[421] The three roles are liquidity management, proprietary trading, and risk management.
[426] And the three books: the ALM book for reserves and liquid assets, the merchant book for client deals, and the trading book for the bank's own positions, such as Government Securities or G-secs held for price gains.
[440] So liquidity, trading and risk are the three roles. ALM for reserves, merchant for clients, and trading for the bank's own bets are the three books.
[451] Test that split right away. First, which book holds a corporate exporter's forward hedge?
[461] The merchant book, because it serves an external customer rather than balance-sheet reserves or proprietary bets. If you said trading book, remember the trading book is only for the bank's own risk positions.
[474] Second check, watch the calendar: what is the daily minimum CRR today?
[483] Ninety percent of required CRR. If ninety-nine percent popped into your head, remember that higher floor ran only from mid-October to the end of November twenty twenty-six.
[494] That is how treasury connects the branches to the markets.
## Chapter 2 · Treasury as a profit centre and covered interest arbitrage
[497] Now for the profit side of the desk. Before we trace how treasury earns, suppose a branch wants to sanction a foreign-currency loan: what two things must treasury confirm first?
[513] Availability and cost of foreign-currency funds. Good. Now look at how treasury shifted from a cost centre to a profit centre.
[521] Before the nineteen-nineties reforms, treasury was a cost centre focused mainly on statutory reserves and idle cash.
[528] Once exchange rates and interest rates were freed, treasury began to earn real money, for four reasons.
[536] First, low credit risk, because counterparties are sovereigns, regulated banks, and central clearing houses.
[543] Second, high leverage via money markets and swaps. Third, low cost with few dealers and no branches. And fourth, huge volume over thin margins.
[555] Hold one caution on that word leverage. Leverage explains how a lean treasury earns on thin spreads, yet chasing return through high-leverage products is never an advantage of integration.
[568] Treasury income comes from four sources: merchant spread, money-market deployment, investment coupons and dividends, and trading or arbitrage gains.
[577] Watch two classic exam traps on treasury income. First, are strategic stakes in a bank's own subsidiaries held for short-term trading profit?
[591] No. Under RBI's twenty twenty-five directions, subsidiary, associate, and joint-venture stakes sit separately at cost and cannot enter the HFT trading book.
[603] Second trap: suppose stock prices are sliding. Can a commercial bank's equity desk short-sell listed shares to profit from the fall?
[615] No. RBI prohibits short positions except in permitted derivatives and Central Government dated securities; equity short-selling is barred.
[625] Note one more current update: RBI discontinued the Investment Fluctuation Reserve, a dedicated buffer banks used to hold against bond price falls, from the eighteenth of May twenty twenty-six.
[640] Now let us walk through covered interest arbitrage: borrowing one currency, converting and investing in another, and locking the exit exchange rate forward on day one so there is no open currency gamble.
[653] Here is our Kaveri Bank deal. The desk borrows one million US dollars for six months at four percent per annum; interbank spot is eighty-four rupees per dollar.
[663] It converts those dollars to rupees, invests the rupees for six months at seven percent per annum, and locks in a six-month forward purchase of dollars at eighty-four point eight zero rupees.
[674] Convert at spot first: one million dollars times eighty-four rupees gives eight crore forty lakh rupees.
[681] Step one, dollar repayment after six months: halve the four percent annual rate to two percent. On your calculator, key one million times one point zero two, giving one million twenty thousand dollars to repay.
[696] Step two, rupee maturity after six months: halve seven percent to three point five percent. Key eight crore forty lakh times one point zero three five, giving eight crore sixty-nine lakh forty thousand rupees.
[710] Step three, buy dollars back at the locked forward rate of eighty-four point eight zero: divide eight crore sixty-nine lakh forty thousand by eighty-four point eight zero, giving one million twenty-five thousand two hundred and thirty-five dollars.
[725] Subtract the one million twenty thousand dollars owed: net arbitrage profit is five thousand two hundred and thirty-five dollars, or four lakh forty-four thousand rupees.
[735] The commonest slip in this sum is forgetting to halve the annual interest rates for a six-month tenor; always match the rate to the tenor before you press multiply.
[745] Now check the interest-rate parity rate: parity simply means the forward rate adjusts by the ratio of the two interest returns so neither currency wins. Multiply spot eighty-four by one point zero three five, then divide by one point zero two, giving eighty-five point two three five three rupees per dollar.
[769] If the six-month forward stood at eighty-five point two three five three, dividing our rupee maturity by that rate would leave exactly one million twenty thousand dollars and zero profit. That is why free arbitrage vanishes between freely convertible currencies.
[785] Your turn on the numbers, and feel free to pause the video while you key this in. Borrow five lakh dollars for six months at five percent per annum; spot is eighty-five rupees; rupee deposit pays eight percent per annum; six-month forward is eighty-six rupees. What is the net rupee profit?
[818] Check your rupee leg first. At spot eighty-five, five lakh dollars give four crore twenty-five lakh rupees; halve eight percent to four percent, so rupee maturity is four crore forty-two lakh rupees.
[832] Now check your dollar repayment: halve five percent to two point five percent, giving five lakh twelve thousand five hundred dollars, which at forward eighty-six costs four crore forty lakh seventy-five thousand rupees. Subtracting leaves a net profit of one lakh twenty-five thousand rupees.
[851] On short tenors like seven or fourteen days, we turn the small rupee forward premium into an annualised percentage on a three hundred and sixty-five day year, so we can compare it directly against domestic deposit rates.
[864] The formula is forward minus spot, divided by spot, times three hundred and sixty-five over the number of days, times one hundred; then add the foreign deposit rate and subtract the domestic rupee rate.
[878] Watch two traps here. Using a three hundred and sixty day year shifts the answer by several basis points. And since June twenty twenty-three, some numericals have no options at all: you type the figure directly, so your rounding to two decimal places must be exact.
[895] Let us work one the way the July twenty twenty-four paper framed it as a treasury case. Kaveri Commercial Bank's Mumbai treasury has ten crore rupees spare for fourteen days. It can lend rupees domestically at six point zero zero percent a year, or buy dollars spot, place them abroad for fourteen days at four point two zero percent, and sell them fourteen days forward.
[917] Look at the two-way interbank quotes on screen, or jot them down: spot is eighty-three point four eight by eighty-three point five zero, and fourteen-day forward is eighty-three point six two by eighty-three point six five.
[931] Step one: when Kaveri Bank buys dollars spot in the interbank market, which side does it pay, which side does it receive when selling forward, and what is the forward premium in rupees?
[949] Remember how the quoting bank works: it buys low and sells high, so when we initiate the deal, we pay the higher offer and receive the lower bid. Buying dollars spot, Kaveri Bank pays eighty-three point five zero; selling forward, it receives eighty-three point six two, giving a forward premium of zero point one two rupees.
[970] Step two: turn that zero point one two rupee premium into an annualised percentage on a three hundred and sixty-five day year, rounded to two decimal places.
[992] Key zero point one two, divide by eighty-three point five zero, times three hundred and sixty-five, divide by fourteen, times one hundred, equals three point seven four six eight. That rounds to three point seven five percent a year.
[1008] Step three: add the four point two zero percent foreign deposit rate, and compare the total against lending rupees at six point zero zero percent. What is the net annualised gain?
[1027] Three point seven four six eight plus four point two zero equals seven point nine four six eight, or seven point nine five percent. Subtract six point zero zero and you get one point nine four six eight, a gain of one point nine five percent a year. Notice that a three hundred and sixty day year would have given one point nine zero percent, a favourite wrong option.
[1050] Step four: which of the three books holds this fourteen-day deal, and is it arbitrage or speculation?
[1062] The trading book, because it is the bank's own deal rather than a customer hedge or a statutory reserve holding. And it is arbitrage, because both legs are locked on day one with no open currency risk.
[1074] Keep the contrast clean: arbitrage locks matched legs with near-zero market risk, whereas speculation takes an unhedged open position carrying full market risk.
[1085] What got those sums right? You matched the rate to the tenor first, you counted three hundred and sixty-five days on short deals, and for arbitrage you locked both legs.
[1096] Merchant business earns a client spread, trading takes short-term managed positions, and RBI caps a bank's net overnight open position limit in forex at twenty-five percent of total capital.
[1108] Check the motive. First, a dealer buys dollars overnight hoping the rupee weakens tomorrow. Arbitrage or speculation?
[1120] Speculation, because it is an unhedged directional bet carrying full market risk.
[1126] Second, can a commercial bank short-sell a Central Government dated bond, or a listed company's equity share?
[1136] Only the Central Government dated security within RBI limits; short-selling listed equities is prohibited.
[1143] Volume, spreads, and matched arbitrage: that is where treasury earns. Never from short-selling shares or from trading subsidiary stakes.
## Chapter 3 · Globalisation and the treasury
[1152] Step outside India now. Think back to that parity sum for a second: why does covered interest arbitrage disappear between two freely convertible currencies?
[1165] Because forward swap points, the gap between spot and forward rates, quickly adjust to match the exact interest-rate differential, bringing free profit down to zero.
[1174] Globalisation simply means money, trade, and investment cross borders much more freely.
[1181] Globalisation makes four cross-border movements easier: direct and indirect investment, transfer of wealth, free flow of capital, and exchange of technology and human resources.
[1194] One frequent misconception: does globalisation mean RBI stepped back and deregulated every market?
[1205] No. Globalisation is not deregulation. RBI, the Securities and Exchange Board of India or SEBI, the Insurance Regulatory and Development Authority of India or IRDAI, and Foreign Exchange Management Act or FEMA rules actively regulate markets and cross-border flows.
[1224] The condition that helps globalisation is minimum regulatory intervention: fewer barriers to crossing borders, while regulators keep active watch. Fewer barriers, never zero rules.
[1236] Both points appeared in July twenty twenty-four: a question listing all four cross-border movements where every item was correct, and a question on the condition that helps globalisation.
[1247] Thirty-second refresher: capital-account deals change cross-border assets or liabilities; current-account deals cover trade, services, interest and travel.
[1258] India has current-account convertibility, but only partial capital-account convertibility: capital flows are barred unless expressly permitted under FEMA schedules.
[1268] Sort the capital-account routes in two clean groups. First, Foreign Direct Investment or FDI, Foreign Portfolio Investment or FPI, and External Commercial Borrowings or ECB.
[1281] Second, depository receipts like ADR and GDR, Foreign Currency Convertible Bonds or FCCB, and cross-border mergers are all capital-account routes as well.
[1292] Now test the trap: Kaveri Bank's Bengaluru client remits four lakh dollars abroad for royalty and technical collaboration fees. Capital account or current account?
[1306] Current account. If you picked capital account because it sounds like buying technology, remember royalties, technical collaboration fees, and consultancy all sit in the Current Account Transactions Rules.
[1320] Because of globalisation, three things changed for Indian treasuries. First, domestic yields and the rupee now move with global rates and volatile portfolio flows.
[1332] Second, new market infrastructure arrived: the Clearing Corporation of India Limited, or CCIL, for guaranteed central clearing, and depositories for demat securities.
[1344] Third, the product basket widened: rupee interest-rate derivatives, interest-rate futures, credit default swaps, contracts that insure against a borrower's default, and total return swaps, which pass on both interest and price moves on corporate bonds.
[1361] Now note one key global borrowing limit: a bank's overseas foreign-currency borrowing is capped at one hundred percent of its unimpaired Tier one capital, or ten million US dollars, whichever is higher.
[1375] Older textbooks still print fifty percent of Tier one as the ceiling. Today fifty percent is not the cap; it is the line where extra conditions begin.
[1386] Above fifty percent of Tier one capital, a bank needs a Board-approved policy, a twelve percent Capital to Risk-weighted Assets Ratio or CRAR, and a minimum three-year maturity. Export-credit borrowings stay outside this cap, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier two capital.
[1408] Careful with these in the exam: minimum intervention is not deregulation, royalties sit on the current account, overseas borrowing caps at one hundred percent of Tier one or ten million dollars, and extra rules begin past fifty percent.
[1424] Two quick checks on cross-border flows. First, does an Indian company raising an ECB or completing a cross-border merger sit on the capital account or the current account?
[1440] Capital account, because it changes cross-border assets or liabilities, unlike royalties and technical collaboration fees which stay on the current account.
[1450] Second, does overseas borrowing raised specifically for export credit count inside the one hundred percent Tier one ceiling?
[1462] No. Export-credit borrowing sits outside the cap, and so does subordinated debt that a foreign bank's head office places with its Indian branches as Tier two capital.
[1472] Our desk is plugged into global flows, then, but under partial convertibility and active regulation, never deregulation.
## Chapter 4 · The forex market the treasury trades in
[1481] Final leg of the class: the forex market itself. One number to carry across from overseas borrowing: what minimum CRAR does a bank need once it borrows past fifty percent of Tier one capital?
[1499] Twelve percent CRAR, alongside a Board policy and a three-year minimum maturity.
[1504] Six features define the forex market: global, virtual with no physical floor, screen-based, twenty-four-hour, two-way quotes, and narrow spreads.
[1516] A narrow bid-ask spread signals deep liquidity.
[1520] Onshore rupee trading hours run from nine a.m. to five p.m., though banks may deal beyond those hours within position limits. The rupee is partly convertible, yet deeply liquid.
[1531] Now picture Kaveri Bank's Nostro account, which is our bank's own dollar account held with a correspondent bank in New York. Do idle dollars sitting there overnight earn good interest automatically?
[1547] Usually not. A Nostro is a current account, so it typically earns little or nothing unless treasury arranges an overnight sweep or placement.
[1557] Treasury may deploy foreign-currency surplus in overnight placements, or in overseas money-market instruments and sovereign debt with residual maturity, meaning remaining time to maturity, under one year, rated at least double A minus by S and P or Fitch, or double A three by Moody's.
[1576] And unused Foreign Currency Non-Resident Bank, or FCNR B, deposits may be invested in overseas fixed-income instruments matching the deposit maturity.
[1586] Check that credit-rating floor: what is the minimum international rating for overseas money-market instruments under RBI's active Master Direction?
[1599] At least double A minus by S and P or Fitch, or double A three by Moody's, with residual maturity under one year.
[1607] So the forex desk is virtual, runs round the clock, and stays liquid. And idle Nostro money earns almost nothing until it is swept into overnight placements or sub-one-year paper rated double A minus or double A three.
[1622] Before we wrap up, let us run a six-question past-exam round in fresh words: negative wording, statements, a mini-case, and two typed numericals.
[1633] Question one, pick the item that is not a function of an integrated treasury: A, maintaining CRR and SLR; B, managing liquidity and internal transfer pricing; C, arranging insurance for cash in transit at branches; or D, hedging the balance sheet's interest-rate risk with permitted derivatives. Which option is it?
[1661] Option C. Cash-in-transit insurance is a branch administration job, not a treasury function.
[1668] Question two, pick the item that is not an advantage of an integrated treasury: A, one view of liquidity and ALM; B, desks that feed each other; C, dealing in high-leverage products for a higher return on capital; or D, shared systems and stronger risk control. Which option is it?
[1695] Option C. Integration is for coordinated liquidity, hedging, and prudent arbitrage, never for chasing return through leverage.
[1704] Question three, three statements on globalisation. One, it eases investment, wealth transfer, capital flow, and the exchange of technology and people. Two, it is helped by minimum regulatory intervention. Three, it means RBI and FEMA stop regulating capital flows. Which statements are correct?
[1730] One and two only. India still has partial capital-account convertibility under active RBI and FEMA rules.
[1738] Question four, no options, type the answer to two decimal places, and pause the video if you want extra time. A bank can lend rupees domestically for seven days at four percent a year, or buy dollars spot at eighty point zero zero, place them abroad for seven days at one point five zero percent, and sell them seven days forward at eighty point zero seven. What is the yearly arbitrage gain on a three hundred and sixty-five day year?
[1779] Two point zero six percent. The forward premium, zero point zero seven divided by eighty, times three hundred and sixty-five over seven, times one hundred, is four point five six two five percent. Add one point five zero percent to get six point zero six two five percent, then subtract four percent for two point zero six percent.
[1800] Question five, a mini-case. On Monday the forex desk buys dollars for settlement on Wednesday; the global desk arranges an ECB; and the securities desk buys Government securities for its SLR. Name the value date for the dollar deal, and the markets for the other two.
[1826] Spot, in the forex market. The ECB sits in the global market. And the Government securities are SLR securities in the securities market.
[1834] Question six, no options. A bank's unimpaired Tier one capital is eight hundred crore rupees. Up to what amount, in crore, can it borrow foreign currency abroad for non-export purposes before the extra conditions start?
[1857] Four hundred crore rupees. Fifty percent of Tier one is where the Board policy, twelve percent CRAR, and three-year maturity begin; the ceiling itself is the full eight hundred crore.
## Close
[1868] Final mixed check across tonight's traps: a bank remits royalty abroad and short-sells a listed stock. Which one breaks RBI rules?
[1882] The short sale. Royalty is a current-account remittance under FEMA rules; short sales are permitted only in Central Government dated securities and permitted derivatives.
[1893] Five parts went on the board tonight. Say each one out loud before we close.
[1904] Integration, functions, profit centre, globalisation, and the forex market.
[1910] Four things to keep. Three roles and three books run treasury, and branch jobs like cash-in-transit insurance don't belong there.
[1918] Match the rate to the tenor, count three hundred and sixty-five days on short deals, and remember equity short sales and trading subsidiary stakes are barred.
[1927] Globalisation means minimum intervention rather than deregulation, with fifty percent of Tier one triggering extra overseas borrowing rules.
[1937] And an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
[1946] Before our next session, try one short sum on paper: borrow two lakh dollars at four percent per annum for six months, spot eighty-four rupees, rupee rate seven percent per annum, six-month forward eighty-five rupees, and find the net rupee profit.
[1962] This class opened with three desks sitting together because markets spill over. Next class, a dealer books a large trade and his own manager confirms it. What goes wrong when the same desk checks its own deal?
[1978] That's enough treasury for one evening. In the next class we ask who checks the dealers.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
