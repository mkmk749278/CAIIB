# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C07b · 2027-01-01 21:09 IST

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
 "id": "C07b",
 "title": "HTM, AFS, HFT: the investment buckets",
 "line": "Sort investments into buckets, track P&L hits, and check HTM limits.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bank investment buckets", "arms": [ [ "Buckets & SPPI", [ "HTM, AFS, FVTPL (with HFT)", "SPPI test: principal + interest only", "Subsidiaries/JVs sit outside buckets" ] ], [ "Valuation & P&L", [ "HTM at cost; AFS to AFS Reserve", "FVTPL quarterly, HFT daily to P&L", "No April shift without Board + RBI" ] ], [ "HTM 5% rule", [ "No cap on holding (25% gone)", "5% opening value sale cap", "7 excluded sales; repo not a sale" ] ], [ "Risk, IFR & NPI", [ "Trading book = HFT alone", "Commercial banks dropped IFR May 2026", "NPI >90d; unlisted non-SLR <=10%" ] ] ] }
    }
   ]
  },
  {
   "t": "Three buckets and SPPI test",
   "at": 76,
   "b": [
    { "p": "In force from April 2024 (now **Investment Portfolio Directions, 2025**). Securities are held electronically only (demat or RBI SGL), never on paper. The bucket is chosen on purchase day:"
    },
    { "head": [ "Bucket", "Bank’s plan", "SPPI test?" ], "row": [ [ "HTM (Held to Maturity)", "Keep till maturity, collect interest", "Must pass SPPI" ], [ "AFS (Available for Sale)", "Collect interest, ready to sell", "Must pass SPPI (equity exception)" ], [ "FVTPL (Fair Value Through P&L)", "Everything else (most shares, MFs); holds **HFT** (Held for Trading) drawer", "No SPPI needed" ] ]
    },
    { "p": "**SPPI** (Solely Payments of Principal and Interest): ordinary bonds pass; shares and convertible bonds fail. **Subsidiaries, joint ventures, and associates** sit outside all three buckets."
    }
   ]
  },
  {
   "t": "Valuation and where changes go",
   "at": 228,
   "b": [
    { "head": [ "Bucket", "Checked", "Where price change goes" ], "row": [ [ "HTM", "At cost", "Market changes not booked" ], [ "AFS", "At least quarterly", "**AFS Reserve** (counts in CET1; unrealised gains never paid as dividend). Bond sale gain -> P&L" ], [ "FVTPL", "At least quarterly", "Straight to Profit and Loss" ], [ "HFT (in FVTPL)", "**Every day**", "Straight to Profit and Loss immediately" ] ]
    },
    { "p": "Exception: non-traded **shares** may be irrevocably placed in **AFS** on purchase day; when sold, their gain or loss moves to **Capital Reserve**, never P&L."
    }
   ]
  },
  {
   "t": "HTM 5% sale limit & exclusions",
   "at": 245,
   "b": [
    { "p": "There is **no cap on holding** in HTM (the old 25% cap ended April 2024). A bank may sell at most **5% of opening HTM carrying value** in a year without RBI approval."
    },
    { "calc": { "t": "Opening HTM ₹12,000 crore × 5%", "keys": [ "12000", "×", "0.05", "=" ], "a": "₹600 crore" }
    },
    { "p": "**7 excluded sales** do not count: 4 official (RBI market purchases, Central Govt buybacks/switches, State Govt buybacks/switches, RBI-permitted sales) + 3 issuer/stress (issuer call/buyback, corporate bond sold after downgrade/default, stressed-loan resolution). A **repo** is not a sale; selling for cash **counts**."
    },
    { "p": "HTM sale profit enters P&L -> tax -> Statutory Reserve -> remainder locked in **Capital Reserve** (not for dividends)."
    }
   ]
  },
  {
   "t": "Reclassification: no April shift",
   "at": 507,
   "b": [
    { "p": "Can a bank move falling bonds into HTM every April to hide losses from profit? **No.**"
    },
    { "steps": [ [ "Approvals", "Needs **both Board approval and RBI’s prior approval**." ], [ "When allowed", "Only rarely, when the bank’s business model truly changes." ], [ "Timing", "Applies **prospectively** from day 1 of the next reporting period, never backwards." ] ]
    },
    { "trap": "“Board approval alone lets a bank shift falling bonds into HTM each April.” Wrong. Both Board and RBI prior approval are mandatory, and only prospectively."
    }
   ]
  },
  {
   "t": "Trading book & market risk",
   "at": 549,
   "b": [
    { "p": "Since April 2024, the **trading book** is the **HFT drawer alone** (old rule was HFT + AFS). Capital for market risk covers **specific risk** (issuer trouble) and **general market risk** (market-wide move)."
    },
    { "p": "India uses the **Standardised Duration Method** (15 maturity bands in 3 zones; not Maturity Method). Offsetting long and short bonds in one band still carries **5% vertical disallowance** (more across bands). New Market Risk Directions start 1 April 2027 and keep this method."
    },
    { "key": "For forex and gold, market-risk capital covers open positions of the **whole bank** (dealing room + branches)."
    },
    { "trap": "“The trading book is HFT plus AFS, and India uses the Maturity Method.” Wrong. Trading book is HFT alone, and India uses the Standardised Duration Method."
    }
   ]
  },
  {
   "t": "InvITs, REITs, and IFR update",
   "at": 621,
   "b": [
    { "p": "**InvITs & REITs** (Infrastructure / Real Estate Investment Trusts) sit in **FVTPL**. Since **22 Sept 2026**: quoted units take exchange price; unquoted take declared **NAV** (Net Asset Value); if no NAV or barely traded, carry at **₹1 per unit**."
    },
    { "sides": [ [ "Dropped IFR (18 May 2026)", "Commercial & Local Area Banks", "Stopped keeping **IFR** (Investment Fluctuation Reserve); existing balance moved directly to other reserves without touching P&L." ], [ "Still keep IFR", "Smaller banks", "Small Finance Banks, Payments Banks, co-operative banks, and Regional Rural Banks." ] ]
    },
    { "trap": "“Commercial banks must still build IFR out of profits.” Wrong. That ended on 18 May 2026."
    }
   ]
  },
  {
   "t": "NPIs and unlisted non-SLR cap",
   "at": 800,
   "b": [
    { "p": "A bond with interest or principal unpaid **over 90 days** is a **Non-Performing Investment (NPI)**. An NPI stands apart: its fall cannot be set off against another bond’s gain."
    },
    { "p": "**Cross-default**: if a company’s loan turns NPA, its bonds become NPI (and a bad bond makes the loan NPA). **One exception**: if only the company’s **preference shares** go bad, other loans and bonds may stay good."
    },
    { "key": "Unlisted non-SLR bonds may be at most **10%** of non-SLR investments (counted on last 31 March)."
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 864,
   "b": [
    { "p": "South Bank opening HTM: **₹15,000 crore** (total book ₹50,000 cr = distractor). Sales: ₹450 cr to RBI, ₹300 cr downgraded corporate bond, ₹520 cr G-secs for cash; ₹400 cr HTM repo."
    },
    { "steps": [ [ "HTM room left", "5% of ₹15,000 cr = ₹750 cr. RBI & downgrade excluded; repo not a sale. 750 − 520 = **₹230 crore** left." ], [ "Quarter-end P&L hit", "Falls: HTM ₹25 cr (unbooked), AFS ₹18 cr (AFS Reserve), FVTPL MFs ₹7 cr + HFT ₹12 cr = **₹19 crore** hits P&L." ], [ "Forex capital at 9%", "Whole bank: ₹120 cr dealing room + ₹80 cr branches = ₹200 cr × 9% = **₹18 crore**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1000,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Opening HTM carrying value is ₹8,000 crore; ₹300 crore of non-excluded HTM bonds were sold. How much more can the bank sell this year without RBI approval?", "A bank holds 50,000 units of an unlisted REIT bought at ₹100 each; no NAV is declared. At what total value does the bank carry them?", "A convertible bond can turn into shares later. Can it go into HTM?", "Today, must a Regional Rural Bank keep IFR, and must a large private bank keep IFR?", "Which counts in the 5% HTM sale cap: State govt switch, downgraded corporate bond sale, HTM repo, or a sale for quarter-end cash?", "A company’s preference shares turn non-performing, while its term loan is regular. Must the term loan become NPA?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1000,
   "b": [
    { "ask": [ "**₹100 crore.** 5% of ₹8,000 crore = ₹400 crore; 400 − 300 = ₹100 crore left.", "**₹50,000.** With no declared NAV, InvIT/REIT units are carried at ₹1 per unit (50,000 × 1).", "**No.** Because it can convert to shares, it fails SPPI and goes to FVTPL.", "**RRB: yes. Large private bank: no.** Commercial banks stopped keeping IFR from 18 May 2026; RRBs still keep it.", "**Sale for quarter-end cash.** Switches and downgrade sales are excluded, and a repo is not a sale.", "**No.** Preference shares are the sole cross-default exception; the regular loan may stay standard." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1112,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "HTM, AFS, FVTPL/HFT falls go to?", "Unbooked; AFS Reserve; Profit & Loss" ], [ "How often is HFT valued?", "Every day" ], [ "HTM holding cap & sale cap?", "No holding cap; 5% opening value sale cap" ], [ "Reclassification needs?", "Board + RBI prior approval, prospectively" ], [ "Trading book since April 2024?", "HFT drawer alone (not AFS)" ], [ "India’s general market risk method?", "Standardised Duration Method (5% vertical)" ], [ "InvIT/REIT with no NAV?", "Carried at ₹1 per unit (FVTPL)" ], [ "Who dropped IFR on 18 May 2026?", "Commercial banks and Local Area Banks" ], [ "Unlisted non-SLR bond cap?", "10% of non-SLR investments (last 31 March)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] April first, a new financial year. A bank's bond prices have fallen sharply, and a manager asks: can we shift those falling bonds into our Held-to-Maturity book every April so the loss disappears from this year's profit?
[19] Hold on to your answer. First, last class's broker-cap sum: the bank's brokered deals totalled four thousand crore rupees in a year. What is the most one ordinary broker may get?
[36] Two hundred crore rupees, five percent of four thousand.
[39] Brokers bring the bonds in. Now we follow every investment after it arrives: which bucket it goes into, how losses hit profit, and why the trading book needs capital behind it.
[52] By investments, today, we mean everything the bank buys with its spare money, apart from its loans.
[58] That is mostly government and company bonds, but also shares and mutual fund units. So the investment portfolio includes more than just bonds.
[67] Where an investment sits decides two things: how often its price is checked, and whether a fall in that price cuts this year's profit.
## Chapter 1 · Three buckets, chosen by what the bank plans to do
[76] These bucket rules began in April twenty twenty-four. RBI now keeps them in one rulebook, the Investment Portfolio Directions of twenty twenty-five.
[85] The bank always holds its securities electronically, in demat form or in RBI's SGL account, never as paper certificates.
[95] And on the day it buys one, it decides and records which bucket it goes into.
[100] The choice depends on what it plans to do with it.
[103] Bucket one is Held to Maturity, or HTM. The plan is to keep the bond till it matures and simply collect its interest.
[112] Think of a fixed deposit you never break. You don't care what it would fetch today, because you are not selling it.
[118] Bucket two is Available for Sale, or AFS. The plan is to collect interest, while staying ready to sell if a good price comes along.
[127] Bucket three is Fair Value Through Profit and Loss, or FVTPL.
[132] Fair value simply means today's market price, and through profit and loss means every change in it goes straight into profit.
[140] This bucket takes everything that does not fit the first two, such as most shares and mutual fund units.
[147] And inside bucket three sits a small drawer called Held for Trading, or HFT. Meera, our bond dealer from South Bank's treasury, keeps her bonds here because she buys them to sell quickly.
[160] The plan alone is not enough for the first two buckets. A bond must also pass a cash-flow test called SPPI.
[168] SPPI stands for Solely Payments of Principal and Interest. The bank checks this by reading what the security promises to pay.
[176] The test asks one plain question: does it pay only interest and return the principal lent?
[186] An ordinary bond passes. A share fails, because its dividend can change and it never promises your money back.
[194] So a share never sits in Held to Maturity. Most shares go straight into FVTPL.
[202] Your turn. A convertible bond can be turned into shares later. Can it go into Held to Maturity?
[212] No. Because it can turn into shares, it fails SPPI and goes into FVTPL.
[219] One boundary to note: a bank's own subsidiaries, joint ventures, and associates do not sit in any of these three buckets.
## Chapter 2 · How often each bucket is checked, and where the change goes
[228] Now, how each bucket is valued, and where a rise or fall goes.
[233] Held to Maturity is the slowest. Its bonds stay at cost, which is the price paid.
[240] Market price changes are not booked at all, because the bank is not planning to sell.
[245] Even a bank that plans to keep a bond may need to sell some of it. So RBI limits how much.
[252] In a year, the bank may sell at most five percent without RBI's approval.
[258] That five percent is measured on the opening carrying value, meaning what the HTM bonds stood at in the books on day one of the year.
[267] Since they are kept at cost, that is close to what the bank paid for them.
[271] Put a number on it: opening HTM carrying value is twelve thousand crore rupees. How much can the bank sell this year without asking RBI?
[285] Six hundred crore rupees: twelve thousand times five percent.
[289] Notice the limit is on selling, not on holding. Today there is no cap on how much a bank may keep in HTM.
[296] Older books say HTM can be at most twenty-five percent of investments. That cap ended in April twenty twenty-four.
[304] A few sales do not count inside that five percent.
[308] They are sales that answer RBI, the government or the bond's issuer, or that follow real trouble with a company bond.
[316] For example, selling to RBI when it buys in the market, into a government buyback, or after a company bond's rating is cut.
[324] But a sale because the bank needs cash still counts.
[327] Seven sales are excluded, in two groups. Four are official: RBI's market purchases, Central Government buybacks or switches, State Government buybacks or switches, and any sale RBI specifically permits. Three come from the issuer or from stress: an issuer calling or buying back a corporate bond, selling a corporate bond after a downgrade or default, and a sale under a stressed-loan resolution plan.
[354] And a repo using HTM bonds is not a sale at all, because the bonds come right back.
[360] Even if the bank sells an HTM bond at a profit, it cannot spend that gain freely.
[366] Say the bank sells HTM bonds at a ten-crore gain. First, the gain enters Profit and Loss, and tax is paid on it.
[374] Next, the law makes every bank set aside a share of its profit each year, in what is called the Statutory Reserve.
[381] So part of the ten crore goes there.
[383] What remains moves to the Capital Reserve. HTM bonds were meant to be kept, so their gain is locked away too.
[391] Think of it as a locked box, kept apart from the profit the bank can pay out as dividend.
[396] Next, Available for Sale. It is checked at market price at least every quarter, but the rise or fall does not touch profit.
[405] It is written in a separate account called the AFS Reserve.
[409] So if AFS bonds fall in a quarter, profit is untouched; only the AFS Reserve shrinks.
[415] When an AFS bond is finally sold, its gain or loss leaves that reserve and moves into Profit and Loss.
[422] One exception to the SPPI rule here. A share fails SPPI, so it normally goes into FVTPL.
[429] But if the bank does not plan to trade a share, RBI lets it choose AFS on the day it buys.
[435] That choice can never be undone.
[437] When such a share is sold, its gain or loss leaves the AFS Reserve for the Capital Reserve, the same locked box, never profit.
[446] So inside AFS, a bond's realised gain ends in profit, while a long-term share's gain ends in the Capital Reserve.
[453] One more line: the AFS Reserve counts in the bank's core capital, Common Equity Tier One, but its unrealised gains can never be paid out as dividend.
[464] Then FVTPL. It too is checked at least every quarter, and every rise or fall goes straight into Profit and Loss.
[472] Last, the HFT drawer inside FVTPL.
[475] Because HFT is traded every day, it is valued every single day, and every change hits Profit and Loss immediately.
[483] That is why Meera's loss showed up in the bank's books by noon.
[487] Quick check: an AFS bond and an HFT bond each fall one crore rupees this quarter. Where does each fall go?
[499] The AFS fall goes to the AFS Reserve, leaving profit untouched. The HFT fall hits profit straight away.
[507] Now you can settle our opening April question yourself.
[510] The same fall hits profit in FVTPL or HFT, waits in a reserve in AFS, and is not booked at all in HTM.
[519] If banks could shift bonds freely every April, they would hide falling bonds inside HTM so profit looked higher.
[526] That is why the answer is no.
[529] Reclassification needs both Board approval and RBI's prior approval, allowed only rarely when the bank's business model truly changes.
[539] And any move applies prospectively from the first day of the next reporting period, never backwards. Board approval alone is never enough.
## Chapter 3 · The trading drawer, and the capital behind it
[549] Now look back at HFT, the only drawer where every fall hits profit every single day.
[556] If a trading fall is bigger than profit, what absorbs the hit?
[564] The bank's own capital, the owners' money that stands behind every loss.
[569] So RBI makes the bank keep capital ready for that drawer, and the drawer has a name.
[575] It is called the trading book. Since April twenty twenty-four, the trading book is the HFT drawer alone.
[583] If an option says the trading book is HFT plus AFS, that is the old rule.
[589] The capital kept for the bonds and shares in that drawer is called the capital charge for market risk.
[596] So HTM stays at cost, AFS holds price changes in the AFS Reserve, and FVTPL, including daily-valued HFT, goes straight to profit.
## Exam cards
[608] Before we close, a few exam rules around these buckets that questions like to test. Let's take them one by one.
[615] All of today's rules are as on thirty-one December twenty twenty-six, the date your exam follows.
[621] Card one: InvITs and REITs, infrastructure and real estate investment trusts owning assets like toll roads or office parks. Their units sit in FVTPL.
[634] Since twenty-second September twenty twenty-six, quoted units take the exchange price, and unquoted units take the Net Asset Value, or NAV, the trust declares.
[646] If a trust declares no value, or its units barely trade, each unit is carried at just one rupee so it cannot be overstated.
[655] Card two: forex and gold. A dollar held in the dealing room and a dollar held in a branch fall together when the rupee moves.
[664] So for forex and gold, RBI asks for capital on the open positions of the whole bank, not just the trading drawer.
[672] Card three: how capital for the drawer's bonds is worked out.
[676] It has two parts: one for specific risk, one issuer's own trouble, and one for general market risk, a move in the whole market.
[685] For the general part, India uses the Standardised Duration Method. You may see a Maturity Method in an option; India does not use it.
[694] Its details, fifteen maturity time bands in three zones, sit in the Basel capital lessons of Module B and your notes.
[703] One key idea from those bands: when a bond you own, a long position, offsets a bond you sold short inside the same maturity band, they do not cancel risk completely, so a little capital is still kept.
[717] It is five percent inside one time band, called vertical disallowance, and more across bands the further apart they sit.
[725] RBI has also issued new Market Risk Directions starting first April twenty twenty-seven.
[732] They start after your exam's cut-off, and they keep this same method anyway.
[737] Card four: the Investment Fluctuation Reserve, or IFR, which you will still see in older books.
[743] Banks used to build IFR out of profits as a cushion for falls in AFS and FVTPL investments.
[750] From eighteenth May twenty twenty-six, commercial banks stopped keeping IFR, and so did Local Area Banks, small private banks serving a few districts.
[760] The money already in that reserve was not lost. It moved to the bank's other reserves directly, without passing through that year's profit.
[768] Smaller kinds of bank still keep it: Small Finance Banks, Payments Banks, co-operative banks and Regional Rural Banks.
[776] So an option saying a commercial bank must build IFR today is an outdated trap.
[782] Quick check: today, must a Regional Rural Bank keep IFR, and must a large private bank keep it?
[795] The Regional Rural Bank, yes. The private bank, a commercial bank, no.
[800] One last card, because bonds can go bad too, just like loans. If the interest or the repayment on a bond stays unpaid for more than ninety days, that bond is a Non-Performing Investment.
[814] South Bank has given a company a loan, and it also holds that company's bonds. The loan becomes a bad loan. The bonds are still paying. How are the bonds treated?
[830] As non-performing too. And it works the other way round as well: a bad bond makes the loan bad. One exception. If only the company's preference shares have gone bad, the rest may stay good.
[843] And a bad bond stands apart. The bank cannot set its fall against another bond's gain.
[849] One more limit people forget. A bond that is not listed on an exchange is hard to price and hard to sell. So such bonds may be at most ten percent of the bank's non-SLR investments, counted on last thirty-first March.
[864] Now put the buckets to work on one case, with a distractor number you must ignore. South Bank opens the year with HTM bonds of fifteen thousand crore rupees, inside a total investment book of fifty thousand crore.
[878] During the year it sells four hundred fifty crore to RBI in market purchases, three hundred crore of a corporate bond after a downgrade, and five hundred twenty crore of G-secs to raise cash. It also gives four hundred crore of HTM bonds in a repo.
[893] Step one, pause if you need a pen: how much more HTM can South Bank sell this year without RBI's approval?
[916] Two hundred thirty crore rupees. Five percent of the opening fifteen thousand crore is seven hundred fifty crore; the fifty thousand crore total book is a distractor. The RBI sale and downgrade sale are excluded, the repo is not a sale, so only five hundred twenty crore counts: seven fifty minus five twenty leaves two thirty.
[937] Step two: at quarter end, prices fall twenty-five crore in HTM, eighteen in AFS, seven in mutual fund units in FVTPL, and twelve in the HFT drawer. How much hits this quarter's profit?
[963] Nineteen crore rupees. HTM is not booked, AFS waits in its reserve, and seven plus twelve hits profit.
[971] Step three: the bank holds net long dollar positions, meaning it owns more dollars than it owes, of one hundred twenty crore in the dealing room and eighty crore in the branches. What is the capital charge at nine percent?
[993] Eighteen crore rupees. Forex capital covers the whole bank, so two hundred crore times nine percent.
[1000] Four exam-style questions before we close. Question one, three statements. One: a bank's investment in its own subsidiary sits in HTM. Two: investments are held only in electronic form, never on paper. Three: a move from AFS to HTM needs the Board and RBI, and applies only from the next reporting period. Which are correct?
[1034] Two and three. Subsidiaries sit outside the three buckets.
[1038] Question two: which of these counts in the five percent HTM limit: a sale into a State government switch, a corporate bond sold after a downgrade, a repo of HTM bonds, or a sale for quarter-end cash?
[1058] The sale for cash. The switch and the downgrade sale are excluded, and a repo is not a sale.
[1064] Question three, two statements. One: unrealised gains in the AFS Reserve can fund dividends. Two: when a long-term share chosen into AFS is sold, its gain goes to the Capital Reserve. Which is correct?
[1085] Only two. Unrealised gains in that reserve never fund dividends.
[1089] Question four, no options: a bank holds fifty thousand units of an unlisted REIT, bought at one hundred rupees each. The trust has not declared its value. At what total does the bank carry them?
[1108] Fifty thousand rupees, one rupee a unit.
## Close
[1112] Without your notes: the three buckets, where a fall in each one goes, and what the trading book is.
[1123] Here is the crisp map. Keep is HTM, at cost.
[1127] Keep or sell is AFS, into its reserve. Everything else is FVTPL, into profit.
[1134] A fall in HTM is not booked, a fall in AFS waits in its reserve, and a fall in FVTPL or HFT hits profit.
[1143] And the trading book is the HFT drawer alone, with market-risk capital behind it.
[1148] One practice sum before next time: South Bank's opening HTM carrying value is eight thousand crore rupees.
[1155] This year it has already sold three hundred crore rupees of HTM bonds, none of them excluded sales.
[1162] Bring next time the exact rupee amount it can still sell this year without RBI's approval.
[1168] The manager's April question has its answer: no, he can't hide the loss. Next class, the bank starts using derivatives.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
