# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B01 · 2027-01-01 21:07 IST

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
 "id": "B01",
 "title": "Risk types, losses and two books",
 "line": "Sort bank risks, separate two losses, and assign the right book.",
 "video": "Hx70MAFYxr8",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bank risks and two books", "arms": [ [ "Losses", [ "Expected: pricing, provisions", "Unexpected: capital" ] ], [ "Credit", [ "Default and downgrade", "Counterparty and Herstatt", "Country and transfer" ] ], [ "Market & cash", [ "4 prices in Basel", "Funding, time, call" ] ], [ "Interest rate", [ "7 types to tell apart", "Gap, basis, yield curve" ] ], [ "Ops & whole bank", [ "Legal in, rep/strat out", "Model and climate risk" ] ], [ "Two books", [ "Trading = HFT only", "Promises can crystallise" ] ] ] }
    }
   ]
  },
  {
   "t": "Risk is not the same as loss",
   "at": 108,
   "b": [
    { "p": "Risk is **uncertainty** that outcomes differ from expected. Banks manage risk: identify, measure, monitor, control."
    },
    { "sides": [ [ "Average yearly loss", "Expected loss", "Covered by **pricing** and **provisions**." ], [ "Surprise spike", "Unexpected loss", "Absorbed by **capital**." ] ]
    },
    { "p": "Risk, capital and return move together. **RAROC** (risk-adjusted return on capital) compares deals on one scale."
    },
    { "trap": "Charging a huge, sudden fraud to provisions. It is unexpected, so it eats **capital**."
    }
   ]
  },
  {
   "t": "Credit risk beyond default",
   "at": 358,
   "b": [
    { "p": "Credit risk is **inability** (cannot pay) or **unwillingness** (will not pay) to meet commitments."
    },
    { "head": [ "Level / type", "What it means" ], "row": [ [ "Transaction / default", "Risk on a single loan" ], [ "Intrinsic risk", "Built into borrowers or industries" ], [ "Concentration risk", "Too much in one group or sector" ], [ "Downgrade / migration", "Credit quality drops, even without default" ] ]
    },
    { "key": "A bond downgraded with every interest paid is still credit risk."
    }
   ]
  },
  {
   "t": "Counterparty and Herstatt",
   "at": 429,
   "b": [
    { "sides": [ [ "While deal is open", "Counterparty risk", "Also pre-settlement or replacement cost risk. **Bilateral**: either side can lose on a forward." ], [ "On payment day", "Settlement risk", "Also **Herstatt risk** (1974). You pay, other leg never arrives. Full amount lost." ] ]
    },
    { "p": "Herstatt is **two risks**: credit (full loss) and liquidity (missing cash today)."
    },
    { "trap": "Calling a paid-away FX leg just pre-settlement risk. Once you pay, it is **settlement risk**."
    }
   ]
  },
  {
   "t": "Country risk and its parts",
   "at": 535,
   "b": [
    { "head": [ "Risk", "Plain meaning" ], "row": [ [ "Transfer risk", "Core: borrower has cash, govt blocks remittance" ], [ "Sovereign risk", "Lending to a foreign govt (may claim immunity)" ], [ "Political risk", "Foreign govt takes over assets (nationalisation)" ], [ "Cross-border risk", "Borrower lives outside booking country" ], [ "Currency risk", "Exchange rates cut what returns" ] ]
    },
    { "key": "One foreign dollar floating-rate loan holds credit, rate, FX and country risk together."
    }
   ]
  },
  {
   "t": "Market risk and two books",
   "at": 682,
   "b": [
    { "p": "Market risk: loss from moves in **four prices**: interest rates, FX, equities, commodities (on and off balance sheet)."
    },
    { "p": "**General** market risk = whole market moves. **Specific** risk = one issuer alone."
    },
    { "trap": "Confining FX and commodity risk to the trading book. Under Basel, only interest rate and equity stay there. **FX and commodity** cover both books."
    },
    { "p": "RBI (1999) lists **five** market risks: includes liquidity and interest rate."
    }
   ]
  },
  {
   "t": "Three liquidity risks",
   "at": 773,
   "b": [
    { "p": "A profitable bank can still fail if it cannot pay cash due. Funding long assets with short deposits creates liquidity risk."
    },
    { "rungs": [ [ "Funding risk", "Deposits", "Withdrawals or non-renewals need replacing" ], [ "Time risk", "Loans", "Expected inflow stops (loan turns NPA)" ], [ "Call risk", "Guarantees", "Contingent promise crystallises, or missed chance" ] ]
    },
    { "key": "Funding is deposits. Time is loans. Call is guarantees."
    }
   ]
  },
  {
   "t": "Seven interest rate risks",
   "at": 910,
   "b": [
    { "p": "Hits **NII** (net interest income) or **MVE** (market value of equity)."
    },
    { "head": [ "Type", "Trigger" ], "row": [ [ "Gap / mismatch", "Amounts or reset dates differ" ], [ "Basis", "Same maturity, different benchmark move" ], [ "Embedded option", "Borrower prepays or depositor breaks FD" ], [ "Yield curve", "Different maturities move unevenly" ], [ "Price", "Selling a bond early at a loss" ], [ "Reinvestment", "Unknown rate for returning cash" ], [ "Net interest position", "Free float balances (natural hedge)" ] ]
    },
    { "trap": "Calling equal-amount, same-day benchmark divergence gap risk. It is **basis risk**."
    }
   ]
  },
  {
   "t": "Operational risk: Basel rule",
   "at": 1263,
   "b": [
    { "p": "Loss from failed internal **processes, people, systems**, or **external events**."
    },
    { "sides": [ [ "Inside Basel ops risk", "Legal risk IN", "Fines, penalties, punitive damages, missing papers, unenforceable contracts." ], [ "Outside Basel ops risk", "Two exclusions", "**Strategic risk** and **reputational risk** stay outside." ] ]
    },
    { "p": "RBI notes the top cause is breakdown in internal controls and governance."
    },
    { "trap": "Counting news damage after a fraud as operational risk. Fraud is ops; name damage is **reputational**."
    }
   ]
  },
  {
   "t": "Whole-bank and look-alikes",
   "at": 1356,
   "b": [
    { "head": [ "Risk", "Meaning" ], "row": [ [ "Compliance", "Fines, loss, bad name from breaking laws" ], [ "Reputational", "Bad view costs business, funding (Pillar 2)" ], [ "Strategic", "Wrong decision or weak execution" ], [ "Systemic", "Domino failure across banks" ], [ "Systematic", "Market-wide risk; diversification cannot cut" ], [ "Unsystematic", "One firm/sector; spreading cuts it" ], [ "Model (Dec 2026)", "Error, wrong use, or outdated model" ] ]
    },
    { "p": "**Inherent** risk = before controls. **Residual** risk = after controls. Credit, market, ops are **direct**; strategic, reputational are **indirect**."
    }
   ]
  },
  {
   "t": "Climate risk: two paths",
   "at": 1542,
   "b": [
    { "sides": [ [ "Weather and nature", "Physical risk", "**Acute**: floods, storms, heatwaves. **Chronic**: rising seas." ], [ "Low-carbon shift", "Transition risk", "New climate rules, tech, changing demand." ] ]
    },
    { "p": "Some add **liability risk** (lawsuits). **COP** = Conference of the Parties."
    },
    { "trap": "Calling a borrower downgrade from a subsidy shift compliance risk. It is **transition → credit downgrade**. Compliance needs a bank rule breach."
    }
   ]
  },
  {
   "t": "Two books and promises",
   "at": 1753,
   "b": [
    { "head": [ "Category", "Valuation", "Book (since 1 Apr 2024)" ], "row": [ [ "HTM (held to maturity)", "Cost / accrual", "Banking book" ], [ "AFS (available for sale)", "Quarterly, AFS reserve", "Banking book" ], [ "FVTPL (other)", "Straight to P&L", "Banking book" ], [ "HFT (held for trading)", "Daily, P&L", "**Trading book only**" ] ]
    },
    { "p": "April 2027 keeps **HFT only**. Off-balance-sheet promises (LC, guarantee) crystallise into **credit + call risk**."
    },
    { "trap": "Putting AFS or a subsidiary stake in the trading book. Both sit in the **banking book**."
    }
   ]
  },
  {
   "t": "Full case: bonds and loans",
   "at": 2096,
   "b": [
    { "p": "G-secs: HTM ₹400 cr (−3%), AFS ₹300 cr (−2%), HFT ₹200 cr (−1.5%). Loans ₹1,000 cr: EL 1.2%, actual ₹27 cr (floods)."
    },
    { "steps": [ [ "Trading book & P&L", "HFT only (₹200 cr). 200 × 0.015 = **₹3 cr** P&L loss." ], [ "AFS reserve", "300 × 0.02 = **₹6 cr** (trims core capital, not P&L)." ], [ "Loan EL and UL", "EL: 1,000 × 0.012 = **₹12 cr**. UL: 27 − 12 = **₹15 cr**." ], [ "Combined hit", "3 + 15 = **₹18 cr**. Flood = acute physical climate risk." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 2317,
   "b": [
    { "p": "Answer all six before turning the page."
    },
    { "ask": [ "True or false: FX and commodity risk apply only to the trading book.", "Which model-risk source is missing: model error, wrong use, or…?", "Which is outside Basel ops risk: processes, external fraud, fines, or negative publicity?", "Opening 40 branches without study, plus a global recession: name both risks.", "Open swap fails a week early; then paid INR hours before USD arrives. Name both.", "True or false: HTM bonds are marked to market every quarter." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 2317,
   "b": [
    { "ask": [ "**False.** They apply across both banking and trading books.", "**Outdated model.** A model no longer fits today’s world.", "**Negative publicity.** Reputational risk is excluded; legal fines stay in.", "**Strategic, then systematic.** Bad decision, then market-wide drop.", "**Pre-settlement, then settlement (Herstatt).** Open value vs full paid amount.", "**False.** HTM stays at cost; AFS is quarterly; HFT is daily." ]
    },
    { "p": "Missed one? Re-read that page alone."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 2516,
   "b": [
    { "p": "Cover the right side. Say each answer, then look."
    },
    { "gaps": [ [ "EL vs UL cover?", "EL: pricing, provisions. UL: capital" ], [ "Core of country risk?", "Transfer risk" ], [ "Herstatt risk?", "Settlement risk: credit + liquidity" ], [ "3 liquidity risks?", "Funding, time, call" ], [ "Gap vs basis vs yield curve?", "Mismatch, 2 rates, 2 maturities" ], [ "Basel ops risk IN / OUT?", "Legal IN. Strategic, reputational OUT" ], [ "Systemic vs systematic?", "Domino banks vs market-wide" ], [ "Trading book since Apr 2024?", "HFT only (valued daily)" ], [ "LC devolves = which liquidity?", "Call risk" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## How to read the cue sheet
## Warm-up
[0] Nine thirty at the branch, and a borrower calls: his factory flooded last night, machines under water. Ten o'clock, treasury flags a bond the bank holds has fallen in price, though nobody has defaulted.
[14] Eleven, the cashier's cash is short by twenty thousand rupees. By lunch, a story about the bank is spreading on social media.
[23] Four events before lunch. Are these four separate risks, more than four, or all just one thing called loss? Say your number now.
[36] By the end of this class you'll name every one of them, and there are more than four. Risk types have come up in every exam cycle since June twenty twenty-three.
[50] These are mostly definitions. So they feel easy while you watch. But in the exam, two of them will look the same.
[57] So I'll keep stopping to ask you. Answer out loud, then we'll check it together. Keep a notebook beside you.
[66] First, a bridge from Module A. A company books a rate today for dollars it must pay in three months. Hedging, or speculation?
[78] Hedging. It's protecting itself from a rate change. Keep that word, protecting. Today is about what we protect against.
[87] And one from JAIIB. A bank issues a guarantee for a customer. Does it show as an asset on the balance sheet today?
[99] No. It sits outside, off the balance sheet. It's only a promise, for now. Keep that "for now" in mind. We come back to it when we open the two books.
## Opening
## Chapter 1 · What risk is, and why capital
[108] We start with the word itself, because the exam does. Is risk the same as loss?
[118] No. Risk is the uncertainty. The chance that what actually happens is different from what you expected. Mostly, the chance of a loss.
[127] And a bank can't avoid it. Every loan is a bet that the borrower will pay. Banks earn by taking risk. So the job is to manage it, not remove it.
[138] RBI says banks face financial and non-financial risks. Roughly, the financial ones are credit, interest rate, foreign exchange, liquidity, equity and commodity prices.
[150] And non-financial risks, like legal, regulatory, reputational and operational. RBI adds that they're linked. One event can set off others.
[160] Now, losses come in two kinds. Every year a bank expects some loans to go bad. On average, about the same each year. That's the expected loss.
[169] The expected loss is a cost of doing business. The bank covers it in two ways. It prices it into the loan rate, and it makes provisions.
[178] Then some years there's a spike. A loss far above the average, nobody knows when or how big. That's the unexpected loss.
[186] What covers the spike? Have a guess. Provisions, or capital?
[195] Capital. Provisions are for the average. Capital is the cushion that absorbs the surprise.
[202] Once more, slower. Expected loss goes to pricing and provisions. Unexpected loss goes to capital.
[211] And a check back to you. A sudden, huge fraud loss, far above normal. Which does it eat into?
[222] Capital. It's unexpected. So now you see the triangle. Risk, capital, return.
[229] More risk needs more capital to absorb the surprises. And that capital must be paid for, so the deal must earn more return. All three move together.
[240] Banks even measure this. It's called RAROC, risk-adjusted return on capital. It compares businesses with different risk on one scale. We'll do it properly in Module D.
[252] Now think about why banks manage risk at all, and write these four in your notebook. Protect depositors and capital. Keep earnings steady. Price each deal right. Meet RBI's rules.
[271] And RBI's four verbs for it: identify, measure, monitor and control. We'll build that framework in the next class.
[279] Two quick tests on that word before we map the bank. The average yearly loss on a loan book: expected or unexpected loss, and what covers it?
[294] Expected loss, covered by pricing and provisions. Second. Is risk the same as loss?
[305] No. Risk is the uncertainty, the chance the outcome differs from what you expected. A loss is one result of it.
[313] Pricing and provisions take the expected loss; capital takes the unexpected one. Now let's put every bank risk in its place: five main groups first, then the risks that touch the whole bank, then the two books that hold them.
## Chapter 2 · Credit risk
[330] The first group is credit. Before we go in, what does capital cover?
[339] The unexpected loss. Good. Now, a question on credit. Can a bank lose money on a loan or bond when nobody defaults?
[352] The usual instinct is no, no default means no credit loss. Keep that thought, and we'll test it in a minute.
[358] Credit risk, in RBI's words, is the inability or unwillingness of a customer or counterparty to meet commitments. Counterparty just means the other side of a deal.
[370] Notice the two words. Inability, he can't pay. Unwillingness, he won't. Both are credit risk.
[378] And risk is spotted at three levels: the single deal, the whole portfolio, and the bank as a whole. On one loan, RBI calls it transaction risk, or default risk.
[389] Across the loan book, it's portfolio risk, with two parts. Intrinsic risk, built into the borrowers and their industries. And concentration risk. Too many loans to one group or one sector. If that sector falls, they fall together.
[405] Now come back to that question about losing money without any default. RBI's two thousand two note defines credit risk as losses from a fall in credit quality, actual or even perceived.
[418] So yes. A borrower gets downgraded, its bond's price falls, and the bank loses, though every rupee of interest was paid. That's downgrade, or migration, risk.
[429] Next, counterparty risk. Basel defines it as the risk that the other party to a deal defaults before the deal is finally settled.
[438] Here's what makes it different. On a loan, only the bank can lose. On a deal like a forward contract, the value can swing either way. So either side could be the one that loses. Basel calls it bilateral.
[451] And a close cousin, settlement risk. You pay away the currency you sold, but the currency you bought never arrives. You can lose the full value of the deal.
[461] And it's two risks at once. A credit risk, because the full value can be lost. And a liquidity risk, because cash you counted on today isn't there.
[470] It's also called Herstatt risk, after a German bank, Bankhaus Herstatt. It was closed in nineteen seventy-four, before it had paid its side of the day's deals.
[480] This happens in foreign exchange because the two legs settle in different countries, often in different time zones, so a bank can pay away the currency it sold hours before the currency it bought arrives.
[492] Here is how you tell the two apart. Counterparty risk lives while the deal is still open, on its changing value. Settlement risk strikes on the payment day, on the full amount, after you have paid.
[504] While a deal is still open, before settlement day, this risk is also called pre-settlement risk, or replacement cost risk: if the other side fails, you must replace the deal at today's market rate.
[517] Quick check. You've paid your dollars, and the other bank collapses before your euros arrive. Counterparty risk in general, or settlement risk?
[529] Settlement risk. The loss comes on the payment day, on the full amount. It's the Herstatt case.
[535] The last credit risk is country risk. Lending abroad, and the country can't repay on time. Inside it sits the core one, transfer risk.
[544] Picture a borrower abroad. He has the money, in his own currency. But his government blocks payments out of the country. He's willing, but he can't send it.
[553] That's transfer risk. And lending to a foreign government itself is sovereign risk. A government may claim immunity from the courts.
[562] If a government takes over the borrower's assets, nationalisation, that's political risk too. RBI names two more. Cross-border risk: the borrower lives in a different country from where the loan is booked. Currency risk: exchange rates change what you get back.
[579] Let's test credit risk with four cases. A borrower's bond is downgraded and its price falls, with no default. Is it still credit risk?
[594] Yes. Downgrade, or migration, risk. A loss from worse credit quality, without default.
[601] Second. A borrower in another country has the money, but can't remit it because of his government's rules. Which risk?
[612] Transfer risk. The core of country risk.
[615] Third. In a forward deal, why is counterparty risk called bilateral?
[624] Because the deal's value can move either way, so either party could end up the loser.
[629] Fourth, a case. A loan in US dollars to a company abroad, at a floating rate. Name four risks in it.
[642] Credit risk, he may not pay. Interest rate risk, the rate floats. Foreign exchange risk, it's in dollars. And country risk, his country may block payments. One loan, many risks. That's RBI's point.
[657] So credit risk is more than default. Downgrade, counterparty, settlement and country risk all belong here.
## Chapter 3 · Market and liquidity
[666] Market and liquidity come next. First, from credit: what's Herstatt risk, and from the start, what covers the unexpected loss?
[682] Settlement risk, and capital. Good. Now market risk. Basel defines it as losses from movements in market prices.
[692] It covers positions on and off the balance sheet, across four prices: interest rates, exchange rates, equity prices and commodity prices.
[702] Watch a common exam trap. A bank keeps securities for quick selling in one book, the trading book, and everything it means to keep in another, the banking book. Under Basel, interest rate and equity risk charges apply only to the trading book. Foreign exchange and commodity risk are charged across the whole bank, in both books.
[722] So if an exam statement claims foreign exchange and commodity risk are confined only to the trading book, mark that statement false.
[731] Basel also splits the price risk of a bond or share in two: general market risk, from moves of the whole market, and specific risk, from a move in one security's price for reasons to do with its issuer alone, such as a company's weak results.
[746] One thing about how we group these. RBI's nineteen ninety-nine guidance lists five forms of market risk: liquidity risk, interest rate risk, foreign exchange risk, commodity price risk and equity price risk.
[761] We teach liquidity and interest rate as separate groups only because banks manage them separately, through asset liability management. In the exam, if RBI's forms of market risk are asked, include them both.
[773] Now liquidity. First, a question: a bank that's profitable, with good loans, can it still fail?
[785] Yes, if it can't pay out cash when it's due. RBI says liquidity risk comes from funding long-term assets with short-term liabilities. The deposits must be renewed again and again.
[797] And RBI names three forms. These three get mixed up, so watch closely. Funding risk: depositors withdraw, or don't renew, and the bank must replace that money.
[808] Time risk. Money you expected to come in doesn't come. A good loan turns non-performing, and its repayments stop.
[816] Call risk. A contingent liability crystallises, that is, becomes a real payment. A guarantee is invoked, and suddenly you must pay. It also means missing a good business chance because the cash isn't there.
[829] Funding risk comes from deposits leaving, time risk from loans not coming back when due, and call risk from guarantees and other promises off the balance sheet.
[843] Before we go on, test yourself on liquidity. Under RBI's nineteen ninety-nine guidance, is liquidity risk a form of market risk?
[857] Yes. Market risk takes five forms there: liquidity, interest rate, foreign exchange, commodity and equity price risk.
[866] Second. A good loan turns non-performing and its instalments stop. Funding, time or call risk?
[877] Time risk. Expected inflows that don't come.
[880] So three liquidity words, three places the money fails to show up: funding is deposits, time is loans, call is guarantees. Take a short breath.
## Chapter 4 · Interest rate risk
[895] Now interest rate risk. The most asked definitions of this class are here, so stay alert. First, from liquidity: a guarantee is invoked. Which liquidity risk?
[910] Call risk. Interest rate risk is the effect of unexpected rate changes on the bank's net interest income, NII, or on the market value of its equity.
[922] The market value of equity is what the bank is worth, assets minus liabilities, at today's rates.
[928] RBI names seven types. You only need to tell them apart today, and the measuring comes in Module D. Write each name as I say it.
[937] First, one word. Reprice means the rate is reset, like a floating loan on its reset date, or a deposit renewed at a new rate.
[946] One. Gap, or mismatch, risk. Assets and liabilities of different amounts, or that mature or reprice on different dates. When the level of rates moves, the mismatch hurts.
[958] Next, basis risk. It sounds like just another name for interest rate risk. Is it, or does it have its own meaning? Decide.
[971] Its own meaning. Basis risk is when the rates of different instruments change by different amounts over the same time, even when they reset on the same day.
[981] Picture it. Your loans are linked to one benchmark, your deposits to another. Rates rise. The loan rate goes up half a percent, the deposit rate a full percent. Same day, different size. Your margin shrinks.
[995] RBI notes Indian loan books carry a lot of it, because a mixed pool of liabilities funds a mixed pool of loans. And it can work for you, or against you.
[1005] Three. Embedded option risk. Customers have choices. A borrower prepays his loan when rates fall. A depositor breaks his fixed deposit when rates rise.
[1015] Four. Yield curve risk. This one is about maturities. The bank prices loans and deposits off instruments of different maturities, and the curve doesn't move in parallel. Short rates and long rates drift apart.
[1029] Sort the first four like this. A mismatch of amounts or dates is gap. Two different rates for the same maturity moving differently is basis. Rates for different maturities moving differently is yield curve. A customer's choice is embedded option.
[1045] Five. Price risk. You sell a bond before maturity, after rates have risen. Bond prices and yields move opposite, so you sell at a loss. RBI links it to the trading book, which we meet in chapter six.
[1060] Careful, this price risk is narrow. It's only about selling a bond early. Market risk as a whole covers every market price: rates, currencies, shares and commodities.
[1072] Six. Reinvestment risk. Money comes back to you, and you don't know what rate you'll reinvest it at.
[1079] Seven. Net interest position risk. Some money costs the bank nothing, like current-account balances. RBI calls it float. If a bank has more earning assets than paying liabilities, a fall in rates cuts its income, and a rise lifts it.
[1095] RBI adds that a large float is a natural hedge against changes in interest rates. Now, without looking, say all seven out loud.
[1112] Gap, basis, embedded option, yield curve, price, reinvestment, and net interest position. Write the seven in your notebook now.
[1130] Let's see if the seven stick when they come dressed as cases. Loans and deposits of equal amounts both reprice on the first of April, but the deposit rate, on a different benchmark of the same maturity, rises more than the loan rate. Which risk?
[1151] Basis risk. The amounts match and the dates match, so there's no gap. The two benchmark rates moved by different amounts. If you said gap, remember gap is a mismatch of amounts or dates.
[1163] Second. Loans and deposits of equal amounts reset on the same day. Loans are priced off a one-year rate, deposits off a three-month rate. The three-month rate jumps, the one-year rate doesn't. Basis or yield curve?
[1183] Yield curve risk. Two different maturities moved differently. Careful, RBI's yield curve paragraph also lists benchmarks, like Treasury bill yields, deposit rates and call money. The test is maturity.
[1196] Watch the exact wording in the exam. If asset and liability rates don't change by the same magnitude, pick basis risk. Pick yield curve risk only when different maturities move unevenly. Pick gap risk when amounts or reset dates mismatch.
[1214] Third. Rates fall, and many home-loan borrowers prepay. Which interest-rate risk?
[1223] Embedded option risk. The customer used his option to prepay.
[1228] Keep those three apart in one breath: gap is a mismatch, basis is two rates, yield curve is two maturities.
## Chapter 5 · Operational risk, and the whole bank
[1238] Next, the fifth group, and the risks that touch the whole bank. Before that, two from interest rates. Short and long rates move differently. Which risk?
[1253] Yield curve risk. And from chapter two: transfer risk is the core of which bigger risk?
[1263] Country risk. Now the fifth group, operational risk. Here's Basel's definition, and learn it word for word. The risk of loss from inadequate or failed internal processes, people and systems, or from external events.
[1278] Four sources. Processes, people, systems, external events. Say them with me. Processes. People. Systems. External events.
[1289] Then Basel adds one line that catches people out: operational risk includes legal risk, but excludes strategic and reputational risk.
[1298] Legal risk here includes exposure to fines, penalties or punitive damages. Keep that word, fines. It comes back in a minute.
[1307] Papers can do the same damage. A document is missing, or a contract cannot be enforced in court. An exporter who does not give the documents he must give, that too is legal risk.
[1319] Now a fraud hits the papers. Money is lost, and the bank's name is dragged through the news. Is that damage to its name operational risk, by Basel's definition, or outside it?
[1334] Outside. A fraud is an operational loss. The damage to the bank's name after it is reputational risk, and Basel keeps that out of its definition.
[1344] RBI's risk guidance adds one practical point: the most important operational risk is a breakdown in internal controls and governance, which leads to loss through error, fraud, or failing to act in time.
[1356] Some risks don't belong to one group; they touch the whole bank. First, compliance risk. The risk of legal or regulator's penalties, a big financial loss or a bad name, because the bank broke laws, rules or codes.
[1374] Reputational risk. Customers, investors, markets or the regulator start to see the bank badly. Then it loses business, and even its access to funding.
[1384] They've tested negative publicity as reputational risk twice recently, in June twenty twenty-three and December twenty twenty-four.
[1394] And reputation can pull in other risks. A run of withdrawals becomes liquidity risk. That's why Basel watches it under Pillar two, where the supervisor looks at the risks that the basic formula leaves out. That has its own class.
[1404] Some question papers sort all this in another way. Credit, market and operational risk hit the bank directly. They call them direct risks. Reputational and strategic risk come out of something else that went wrong first, so they call them indirect.
[1421] And a bad name does not only cost customers. It can also end in court cases. So litigation belongs to it too.
[1429] Strategic risk. Loss from wrong business decisions, or from carrying them out badly. Entering the wrong market. A product nobody wants.
[1438] Strategic risk has kept coming up in recent exam cycles, right through December twenty twenty-six.
[1445] Watch for branch cues like launching digital lending without a market study, weak execution, or failing to adapt to a changing business environment. All of those point to strategic risk.
[1457] Systemic risk. One bank's failure spreads to others, and the whole system shakes. Think of dominoes.
[1464] Pause for two quick look-alike pairs that exams love to mix up. First, don't confuse systemic risk with systematic risk.
[1474] Systemic risk is the domino effect, one failing institution pulling down others. Systematic risk is a finance idea: the market-wide risk that no diversification removes, such as a global slowdown hurting even a fully diversified portfolio.
[1490] Its opposite, unsystematic risk, belongs to one company or one sector, and spreading your money across industries and places reduces it.
[1499] One more pair. Inherent risk is the raw risk in an activity before any controls. Residual risk is what remains after the controls are in place.
[1510] Model risk. Banks run on models, for ratings, prices and limits. A model can be wrong, used for the wrong job, or out of date. RBI issued its guidance on managing model risk in December twenty twenty-six.
[1524] RBI's guidance lists three sources of it: errors in the model itself, using a model the wrong way, and a model that no longer fits because the world has changed. A credit-scoring model built only on boom years, then used in a recession, is the last kind.
[1542] And climate risk, in two kinds. Physical risk, which is acute, like floods, heatwaves and storms, or chronic, slow changes like rising seas. And transition risk, from the move to a low-carbon economy.
[1557] Transition means new climate rules, new technology and customers changing what they buy. These are from RBI's draft disclosure framework. And climate risk reaches the bank through the risks you already know. A flooded borrower is a credit loss.
[1572] Some books add a third kind, liability risk, where affected parties sue. Also, if COP shows up in a question, it stands for Conference of the Parties, the UN's annual climate meeting.
[1589] Now come back to our branch morning: the flooded factory, the falling bond, the cash shortage, the viral story. Name the risks behind them. How many do you count?
[1608] The flood: climate risk, physical, and it reaches the bank as credit risk, because the borrower may not repay. The bond: market risk, and if it fell on a downgrade, credit risk too.
[1619] The cash shortage: operational risk, a failed process or a person. The story online: reputational risk. And if depositors start withdrawing, liquidity risk, funding risk, follows.
[1632] So if you said four risks, you were close, yet it's more. Each event brought one risk, and some brought two or three. If you said one, look again: each is a different risk, and they're linked, just as RBI said.
[1647] Three quick cases before we open the two books. By Basel's definition, is strategic risk part of operational risk?
[1659] No. Excluded, along with reputational risk. Legal risk is included.
[1665] Second. A bank breaks the KYC rules, know your customer. It is fined, it loses money, and its name suffers. Which risk names that whole danger?
[1679] Compliance risk. Sanctions, loss and a bad name from not complying. The fine itself is counted as an operational loss, under legal risk.
[1689] Third. A government brings in new carbon rules, and a borrower's coal business loses value. Physical or transition risk?
[1701] Transition risk. It comes from the move to a low-carbon economy, not from the weather itself.
[1707] And the exam twists this one. If a subsidy shift gets a borrower downgraded, that is transition risk landing as credit downgrade risk. It is compliance risk only if the bank itself broke a rule.
[1720] So operational risk is processes, people, systems and external events. Legal is in. Strategic and reputational stay outside.
## Chapter 6 · Two books, and the promises outside
[1732] Now, where do all these risks sit? In two books. Two quick checks first. Gap risk, in a few words?
[1743] A mismatch of amounts or dates. And legal risk: inside Basel's operational risk, or outside?
[1753] Inside. Basel includes legal risk in operational risk. Now, the bank keeps its investments in two books: the banking book and the trading book. What decides which book an investment goes in?
[1771] The bank's intention, at the start. Basel puts these on the trading book: bought to resell soon, bought to profit from short-term price moves, bought to lock in arbitrage, meaning price gaps between markets, and hedges of these.
[1786] Everything else goes to the banking book. Loans, deposits, and investments the bank means to hold. The banking book is simply the rest.
[1796] Now India. RBI's investment rules use three main buckets, decided when the bank buys and written down. Held to maturity, HTM. Available for sale, AFS. And fair value through profit and loss, FVTPL.
[1812] That third name, FVTPL, only means that every price move goes straight into profit and loss. Inside it sits a sub-category, held for trading, HFT. Four names in all. Let's take them one by one.
[1826] HTM. Bought to collect the interest and principal till maturity. Kept at cost. Not marked to market.
[1834] Marked to market means valued at today's market price, so a price fall shows up at once. Accrual means income is booked as it's earned over time. HTM and loans work on accrual.
[1846] AFS. Bought to collect the cash flows, and also to sell. Valued at least every quarter. Gains and losses go to a reserve, the AFS reserve, not to profit and loss.
[1858] FVTPL is what doesn't fit the first two, like most shares and mutual funds. Gains and losses go straight to profit and loss.
[1867] And HFT, the trading part. Bought to sell in the short term, for price profits or arbitrage. Valued every day, straight through profit and loss.
[1877] Now the question that trips people. Which of these four make up the trading book, for capital? AFS and HFT together, or only HFT?
[1890] Only HFT. Since the first of April, twenty twenty-four, the trading book for capital is the held-for-trading sub-category. HTM, AFS and the rest of FVTPL are banking book.
[1902] The old rule put AFS in the trading book too. That's out of date. Don't let an old note catch you.
[1909] Looking ahead, new market-risk directions take effect from the first of April, twenty twenty-seven. They keep the same line: trading book means HFT. What changes is how the capital is worked out, which we cover in our market-risk capital class.
[1925] So the two books side by side. Write this card. Banking book: hold, accrual or cost, mainly credit, liquidity and interest rate risk, a credit-risk charge.
[1938] Trading book: trade, valued daily, mainly market risk, a market-risk charge. Intention decides the book.
[1952] The line between the banking book and the trading book is tested heavily, right through December twenty twenty-six.
[1961] Watch out for a common statement trap: questions often slip long-term strategic investments, like a stake in the bank's own subsidiary, into the trading book. Reject that, because they sit in the banking book.
[1974] Quick check. A bank buys government bonds to trade on next week's rate move. Which book?
[1984] Trading book. HFT. Short-term price profit.
[1988] Now come back to the guarantee from our warm-up: off the balance sheet, for now. Guarantees, letters of credit, undrawn limits and the face amounts of derivatives sit outside the balance sheet. They're promises.
[2001] But a promise can crystallise. The customer defaults, the guarantee is invoked, and the bank must pay. For a letter of credit we say it devolves on the bank. Now it's a real exposure, on the books.
[2015] So what risks does it bring when it crystallises? Have a guess, two of them.
[2025] Credit risk, because the customer may not repay the bank. And call risk, the sudden need for cash. That's why off-balance-sheet doesn't mean risk-free.
[2035] How these promises get a capital charge, we cover in our credit-risk capital class.
[2041] Now use the two books. A bond in the AFS category: trading book or banking book, for capital, today?
[2053] Banking book. Only HFT is the trading book today. If you said trading, that's the old rule.
[2060] Second. Which category is valued every day?
[2067] HFT. Daily, through profit and loss. AFS is at least quarterly. HTM stays at cost.
[2075] Third. A letter of credit devolves on the bank. Which liquidity risk is that?
[2084] Call risk. A contingent liability has crystallised.
[2088] So intention decides the book, and today the trading book is HFT only.
[2096] Let's take one bank's bonds through all this, the way a case question does. Write down its three government bond lots: four hundred crore rupees in HTM down three per cent in market price, three hundred crore rupees in AFS down two per cent, and two hundred crore rupees in HFT down one point five per cent.
[2120] Second, on the same day, its one thousand crore rupee retail loan book has an average expected loss of one point two per cent, while severe regional floods push actual total loan losses to twenty-seven crore rupees.
[2135] Step one: which lot makes up the trading book for capital today, and how many crore rupees of bond valuation loss hit the profit and loss account?
[2154] Under RBI's rule from the first of April, twenty twenty-four, only HFT is in the trading book, so the trading book is the two hundred crore rupee HFT lot, while HTM and AFS sit in the banking book. For the profit and loss hit on HFT, one point five per cent of two hundred crore: on your calculator, two hundred times zero point zero one five gives three crore rupees; HTM stays at cost, and AFS does not pass through profit and loss.
[2183] Step two: how many crore rupees of valuation loss go to the AFS reserve?
[2196] Two per cent of three hundred crore: three hundred times zero point zero two gives six crore rupees. That six crore rupee mark-to-market fall is booked in the AFS reserve, not in profit and loss.
[2209] Step three: on the one thousand crore rupee loan book, work out the expected loss covered by pricing and provisions, and then the unexpected loss that capital must absorb.
[2229] First, expected loss, one point two per cent of one thousand crore: one thousand times zero point zero one two gives twelve crore rupees, covered by pricing and provisions. Next, unexpected loss: twenty-seven minus twelve gives fifteen crore rupees, which capital must absorb.
[2249] Step four: what is the combined hit in crore rupees from the HFT loss in profit and loss and the unexpected loan loss that capital absorbs, and which risk triggered the flood loss?
[2269] Three plus fifteen gives eighteen crore rupees combined. The flood is acute physical climate risk, and it reaches the bank as a loan loss.
[2278] One more link. The AFS reserve counts as part of the bank's core capital, the base cushion RBI tracks, so that six crore rupee fall also trims capital, even though it never touches profit and loss.
## Mixed practice
[2292] Before our final six-question exam round, one sharp trap to watch. A bank buys a triple-A rated corporate bond with almost no chance of default. What's its main risk?
[2308] Market risk, because even a rock-solid bond's price moves with interest rates.
[2317] Before the closing map, six questions in the way recent papers ask them, with fresh situations.
[2323] Question one, multi-statement. Statement one: market risk covers both on-balance-sheet and off-balance-sheet positions. Statement two: interest rate and equity risk charges apply to the trading book. Statement three: foreign exchange and commodity risk apply only to the trading book. Which statements are correct?
[2349] Statements one and two only. Foreign exchange and commodity risk apply across the entire bank, in both banking and trading books.
[2358] Question two, multi-statement. Statement one: model risk can come from an error inside the model. Statement two: it can come from using a model for a job it was not built for. Statement three: a model that worked well once cannot become a risk later. Which statements are correct?
[2383] One and two only. A model that fitted yesterday's world can stop fitting today's, and that is model risk too.
[2391] Question three, negative wording. Which of the following is not included in Basel's definition of operational risk: failed internal processes, external fraud, regulatory fines under legal risk, or damage to reputation from negative publicity?
[2412] Damage to reputation from negative publicity. Basel includes legal risk such as fines, but explicitly excludes reputational and strategic risk.
[2423] Question four, a branch scenario. A bank opens forty branches in a region without checking demand, and the branches lose money. In the same year a world-wide recession pulls down every part of its well-spread investment book. Name both risks in order.
[2445] Strategic risk first, then systematic risk. A poor business decision is strategic risk, while an economy-wide downturn that spreading can't remove is systematic risk.
[2457] Question five, matching. A counterparty fails a week before settlement on an open currency swap. On a separate spot deal, a bank pays rupees in Mumbai hours before its dollars arrive in New York. Name the first risk, then the second.
[2479] Pre-settlement, or counterparty, risk first. Settlement, or Herstatt, risk second.
[2485] Question six, multi-statement. Statement one: HFT investments are valued every day through profit and loss. Statement two: HTM bonds are marked to market every quarter. Statement three: a bank's investment in its own subsidiary sits in the banking book. Which statements are correct?
[2511] Statements one and three only. HTM is kept at cost and not marked to market.
## The map, from memory
[2516] Six branches are empty on the board. See how many you can fill before I do. Expected loss and unexpected loss: what covers each?
[2532] Expected loss goes to pricing and provisions, unexpected loss goes to capital, and risk, capital and return move together. Next, credit: which risks belong there besides default?
[2549] Default, downgrade, counterparty, settlement or Herstatt, and country risk, with transfer risk at its core. Branch three: market risk, and the three liquidity forms?
[2565] Market risk is losses from price moves, and for liquidity, funding is deposits, time is loans, call is guarantees. Branch four: the seven interest-rate types?
[2585] Gap, basis, embedded option, yield curve, price, reinvestment, net interest position. Gap is a mismatch, basis is two rates, yield curve is two maturities. Next: operational risk, and the risks of the whole bank?
[2607] Processes, people, systems, external events. Legal in, strategic and reputational out. Across the whole bank: compliance, reputational, strategic, systemic, model and climate. And the two books?
[2627] Intention decides the book, and today the trading book is HFT only, since April twenty twenty-four. HTM, AFS and other FVTPL are banking book, and promises off the balance sheet can crystallise. That's the whole map.
## Close
[2643] So today you've sorted expected and unexpected loss, credit and market risks, the three liquidity forms, and all seven interest-rate risks.
[2655] You can give Basel's operational-risk definition and what it leaves out. And you can put any investment in the right book, and work out which loss hits profit and loss. That covers the syllabus on risk types and the two books.
[2668] If one of these felt weak, go back to that chapter alone. Tonight, write the five groups, the bank-wide risks and the two books on a blank page. Two minutes.
[2679] And next class, we ask who manages all this inside a bank: the risk department, or the people who make the loans. Think about that before we meet again.
[2689] That's it for the first class of Module B. Rest well, and next class we'll see who actually manages all these risks inside a bank.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
