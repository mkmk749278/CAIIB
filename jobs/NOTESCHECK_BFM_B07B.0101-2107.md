# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B07b · 2027-01-01 21:07 IST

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
 "id": "B07b",
 "title": "Operational Risk Capital and Full CRAR",
 "line": "Compute gross income, BIA/TSA/AMA charges, total RWA, and CRAR.",
 "video": "gD4JHswaMWk",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Operational risk and full CRAR", "arms": [ [ "Scope & gross income", [ "People, processes, systems, external; legal in", "Strategic and reputational risk excluded", "Net profit + provisions + opex − one-offs" ] ], [ "India today: BIA", [ "15% (alpha) of positive 3-year average", "Drop zero/negative years from sum and count", "Multiply capital charge by 12.5 for RWA" ] ], [ "TSA, AMA & Apr 2027", [ "TSA: 8 lines (3×18%, 2×15%, 3×12%)", "AMA: 99.9% / 1y, 20% insurance, ₹50k cutoff", "Apr 2027: Business Indicator 12/15/18% slabs" ] ], [ "Full CRAR check", [ "Credit RWA + 12.5 × (Mkt + Op charges)", "Minimums 5.5 / 7 / 9%; +2.5% CCB in CET1", "Fill buffer gaps only with CET1" ] ] ] }
    }
   ]
  },
  {
   "t": "What operational risk covers",
   "at": 60,
   "b": [
    { "p": "**Operational risk** is loss from inadequate or failed **internal processes, people, and systems**, or **external events** (staff fraud, fire, flood, server crash, wrong payment)."
    },
    { "sides": [ [ "Inside operational risk", "Legal risk", "Fines, penalties, and lawsuits are included." ], [ "Outside operational risk", "Strategic & reputational", "Poor business choices and bad press carry no operational-risk charge." ] ]
    },
    { "p": "Before calculating, Basel checks bank size/complexity, risk profile, and internal controls."
    }
   ]
  },
  {
   "t": "Building gross income (GI)",
   "at": 133,
   "b": [
    { "p": "**Gross Income (GI)** = Net Profit + Provisions + Operating Expenses − one-off exclusions (**before** provisions and operating expenses)."
    },
    { "head": [ "Exclude from GI (two threes)", "Examples" ], "row": [ [ "One-off book gains", "Sale of bank property; sale of HTM/banking-book bonds; old provisions written back" ], [ "Windfalls", "Legal settlements won; insurance claims/payouts; extraordinary items" ] ]
    },
    { "p": "Profit on **HFT** bonds stays **in** GI. Example: NP ₹120 + Prov ₹90 + Opex ₹250 − one-offs ₹50 (property 15, HTM 25, write-back 10) = **₹410 crore**."
    }
   ]
  },
  {
   "t": "Basic Indicator Approach (BIA)",
   "at": 349,
   "b": [
    { "p": "Indian banks use **BIA**: **15%** (**alpha**) of positive 3-year average GI, then **× 12.5** for RWA."
    },
    { "calc": { "t": "GI: ₹400 cr, −₹40 cr, ₹500 cr (2 positive years)", "keys": [ "400", "+", "500", "=", "÷", "2", "×", "0.15", "=" ], "a": "₹67.5 crore", "note": "Zero or negative years drop from sum and count." }
    },
    { "trap": "“Keep −₹40 cr or divide by 3.” Wrong. BIA divides only by positive years."
    }
   ]
  },
  {
   "t": "TSA: eight lines and betas",
   "at": 548,
   "b": [
    { "p": "**TSA** splits GI into **8 lines** (3 to 2 to 3 pattern). Unmappable activities go to the **highest** beta."
    },
    { "head": [ "Beta", "Business lines (8 total)" ], "row": [ [ "18% (3)", "Corporate finance (M&A/underwriting), Trading & sales, Payment & settlement" ], [ "15% (2)", "Commercial banking (project/trade/BGs), Agency services (custody/escrow/paying agent)" ], [ "12% (3)", "Retail banking, Asset management, Retail brokerage" ] ]
    },
    { "p": "Inside a year, negative lines offset positives. If a whole year is negative, count **0** in numerator and **keep 3** in divisor (unlike BIA)."
    }
   ]
  },
  {
   "t": "AMA and the April 2027 change",
   "at": 757,
   "b": [
    { "p": "**AMA**: internal model (**99.9%** confidence, **1 year**), insurance relief up to **20%**, loss cutoff **₹50,000** (₹1 lakh Apr 2027). Inputs: internal/external losses, scenarios, controls."
    },
    { "p": "**From Apr 2027**: **Business Indicator** slabs (**12%** up to ₹8,000 cr; **15%** to ₹2,40,000 cr; **18%** above) + 10-year loss multiplier replace BIA (excludes SFB/LAB/PB/RRB)."
    },
    { "trap": "“Foundation IRB is an operational-risk method.” Wrong. Foundation IRB is a **credit-risk** approach."
    }
   ]
  },
  {
   "t": "All three Pillar 1 jars",
   "at": 1024,
   "b": [
    { "p": "**Total RWA** = Credit RWA + **12.5 ×** (Market-Risk Charge + Operational-Risk Charge)."
    },
    { "head": [ "Ratio", "Minimum", "With 2.5% CCB" ], "row": [ [ "CET1 (Common Equity Tier 1)", "5.5%", "8.0%" ], [ "Tier 1", "7.0%", "9.5%" ], [ "Total Capital (CRAR)", "9.0%", "11.5%" ] ]
    },
    { "trap": "“Multiply Credit RWA by 12.5, or fill a CCB shortfall with Tier 2.” Wrong. Credit arrives as RWA already, and only **CET1** fills the 2.5% Capital Conservation Buffer."
    }
   ]
  },
  {
   "t": "Worked case: year-end bank",
   "at": 1189,
   "b": [
    { "p": "Credit RWA **₹8,750 cr**; scaled market charge **₹40 cr**; operational charge **₹60 cr**. Capital: CET1 **₹750 cr**, AT1 **₹150 cr**, Tier 2 **₹200 cr**."
    },
    { "calc": { "t": "Total RWA (Credit + 12.5 × charges)", "keys": [ "40", "+", "60", "=", "×", "12.5", "+", "8750", "=" ], "a": "₹10,000 crore" }
    },
    { "steps": [ [ "Ratios", "CET1 **7.5%** (750/10k); Tier 1 **9.0%** (900/10k); CRAR **11.0%** (1,100/10k)." ], [ "CCB check", "Clears 5.5/7/9%, but 0.5% short of 8/9.5/11.5%: needs **₹50 crore CET1**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1364,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "3-year GI is ₹200 cr, ₹0, and ₹300 cr. BIA capital charge?", "Three TSA yearly charges are ₹100 cr, −₹20 cr, and ₹80 cr. Average TSA charge?", "Escrow and bond paying-agent desk has ₹160 cr GI. Which TSA line, beta, and charge?", "Bank receives an insurance claim payout after a branch fire. Keep in GI?", "From Apr 2027, Business Indicator is ₹10,000 cr. Business Indicator Component?", "CRAR is ₹1,100 cr on ₹10,000 cr RWA. RWA grows 25% with flat capital. New CRAR?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1364,
   "b": [
    { "ask": [ "**₹37.5 crore.** Drop ₹0 year: (200 + 300) ÷ 2 × 15%.", "**₹60 crore.** Negative year counts as 0 and stays in divisor: (100 + 0 + 80) ÷ 3.", "**Agency services, 15%, ₹24 crore.** 160 × 0.15 = 24.", "**No.** Insurance claims are excluded as one-off windfalls.", "**₹1,260 crore.** (8,000 × 12% = 960) + (2,000 × 15% = 300).", "**8.8% (breaks 9%).** New RWA ₹12,500 cr; 1,100 ÷ 12,500 = 8.8%." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1582,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Legal vs strategic/reputational?", "Legal is IN; strategic and reputational are OUT" ], [ "Gross Income formula?", "Net profit + provisions + opex − one-offs" ], [ "BIA alpha & negative years?", "15%; drop zero/negative from sum and count" ], [ "TSA 8-line beta pattern?", "3 at 18%, 2 at 15%, 3 at 12%" ], [ "TSA negative year rule?", "Counts as 0 in sum, stays in 3-year divisor" ], [ "AMA confidence & insurance cap?", "99.9% (1 year); up to 20% insurance relief" ], [ "Apr 2027 BI marginal slabs?", "12% (<=8k cr), 15% (to 2.4L cr), 18% above" ], [ "Total RWA & CCB rule?", "Credit RWA + 12.5×(Mkt+Op); CCB needs CET1" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] A teller accidentally credits the wrong account during month-end closing, or a core-banking server crashes for three hours on salary day. There is no defaulting borrower and no bond price moving, yet the bank still takes a real rupee hit.
[17] First, check your three gross-income figures from last class: three hundred crore, three hundred and sixty crore, and four hundred and twenty crore. What is the three-year average?
[32] Add them to get one thousand and eighty crore, then divide by three: three hundred and sixty crore. Keep that number handy; in a few minutes we turn it straight into operational-risk capital.
[44] We have already priced two Pillar One buckets: credit risk from loans, and market risk from the trading desk. Today we price the third bucket, operational risk, and then pour all three together to read a bank's full capital adequacy ratios.
## Chapter 1 · What it is, and the income it's measured on
[60] Start with RBI's exact definition of operational risk: the risk of loss from inadequate or failed internal processes, people, and systems, or from external events.
[73] Think of an ordinary week: an internal staff fraud, a fire or a flood in a branch, and the wrong payment and server crash we just spoke of. None of those has a market price or a borrower, yet each one costs the bank money.
[88] Notice one sharp boundary: one risk sits inside operational risk, and two sit outside. Fines, penalties, and lawsuits, which are legal risk, sit inside. What about losing customers because of bad press: is reputational risk inside operational risk too?
[110] No. Reputational risk is excluded, and so is strategic risk, meaning a poor business decision. Neither gets an operational-risk capital charge.
[119] Before you calculate anything, though, what does the Basel paper want a bank to look at? Three things: how big and complex the bank is, what its risk profile looks like, and how good its internal controls are.
[133] Sizing operational risk poses a puzzle because there is no loan amount or bond value to weigh. Basel's practical answer is that the bigger a bank's day-to-day business, the more can go wrong, so it measures bank size through gross income.
[148] Gross income is net interest income plus net non-interest income from fees, commissions, and trading. Two words decide exam questions here: it is taken before provisions and before operating expenses.
[161] That is why RBI gives a working formula starting from the bottom line of the profit and loss account. Take net profit, add back provisions and contingencies, add back operating expenses, and then subtract a short list of one-off items.
[176] Group those one-off exclusions in two quick threes. First, one-off gains on the books: profit from selling bank property like an old branch building, realised profit from selling banking-book securities such as held-to-maturity bonds, and earlier years' provisions written back. Second, windfalls: money won in a legal settlement, insurance payouts or claims, and any other extraordinary item.
[200] We strip them out because they do not come from running the bank every day, so they tell you nothing about day-to-day operational scale.
[207] Try one on your calculator. Net profit is one hundred and twenty crore, provisions and contingencies are ninety crore, and operating expenses are two hundred and fifty crore. Add the three.
[227] Now the three one-offs sitting inside income to subtract: fifteen crore profit from selling an old building, twenty-five crore from selling held-to-maturity bonds, and ten crore of last year's provision written back. What is the gross income?
[256] Check your figure. Add back first: one hundred and twenty plus ninety is two hundred and ten, plus two hundred and fifty gives four hundred and sixty crore. Now subtract the three one-offs, fifteen plus twenty-five plus ten, which is fifty crore. Gross income is four hundred and ten crore.
[273] Notice the bond detail. Held-to-maturity bonds sit in the banking book, so their sale profit comes out; a profit from held-for-trading bonds would stay in. Which items are excluded from gross income came up in December twenty twenty-six.
[287] Do not let one tricky exam phrase trip you up. Gross of provisions means provisions were never subtracted, so they stay added back to net profit. Even if an option says gross income is taken before provisions and operating expenses, or excludes deductions for them, nothing is cut for provisions or operating costs; only the one-off list is subtracted.
[309] Quick boundary check. A regulatory fine paid by the bank: inside operational risk or outside?
[319] Inside, because fines belong to legal risk. And provisions made during the year: added back to net profit, or left out?
[330] Added back, because gross income is measured before provisions. So operational risk is people, processes, systems, and outside events; legal is in, strategic and reputational are out. And gross income adds back provisions and expenses, and strips out one-offs.
## Chapter 2 · The approach India uses: the Basic Indicator Approach
[349] Now turn gross income into an actual capital charge. Today, every commercial bank in India uses the Basic Indicator Approach, BIA, the simplest of Basel's operational-risk methods.
[365] The BIA rule is straightforward: fifteen percent of the average annual gross income of the previous three years. That fifteen percent is called alpha, and Basel fixed it.
[376] Bring back your three hundred and sixty crore average from the start of class. What is the BIA capital charge, and what is the operational-risk RWA?
[396] Three hundred and sixty times fifteen percent, zero point one five, gives fifty-four crore of capital charge. Multiply fifty-four by twelve point five, just as we did for market risk, and you get six hundred and seventy-five crore of operational-risk RWA.
[413] Why twelve point five? It is one hundred divided by eight, from Basel's eight percent minimum. India asks for nine, but RBI's rule still uses the same twelve point five.
[424] Now look at what happens when one of the three years goes badly. Suppose gross income was four hundred crore, then minus forty crore, then five hundred crore. What happens to that negative year?
[440] It is dropped completely, out of the total and out of the count. Under BIA, only positive years count, and you divide by the number of positive years, which here is two.
[450] Work it cleanly: fifteen percent of four hundred is sixty crore, and fifteen percent of five hundred is seventy-five crore. Sixty plus seventy-five is one hundred and thirty-five crore; divide by two positive years, and the capital charge is sixty-seven point five crore.
[467] Two classic wrong options always wait here: dividing one hundred and thirty-five by three to get forty-five crore, or keeping the minus forty in to get forty-three crore. Both wrongly treat the negative year as if it counted.
[481] Sometimes the exam flips the formula around, just as it did in June twenty twenty-six: if average gross income is three hundred crore and the BIA charge is forty-five crore, what is alpha?
[498] Forty-five divided by three hundred is zero point one five, or fifteen percent. Under BIA, alpha is always fifteen percent.
[507] One quick edge check. If a bank's gross income in one year is exactly zero, does that year stay in the three-year count?
[519] No, zero is dropped just like a negative year. And what multiplier turns the operational-risk charge into RWA?
[531] Twelve point five, matching market risk. So the Basic Indicator Approach is fifteen percent of positive three-year gross income, with zero or negative years dropped from both sum and count, and then twelve point five times that for RWA.
## Chapter 3 · Basel's other approaches, and the one coming next
[548] Now look at Basel Two's other two operational-risk methods, which Indian banks never adopted in practice yet the CAIIB paper still tests regularly. The first is the Standardised Approach, TSA.
[565] Under TSA, instead of one flat fifteen percent, the bank splits its operations into eight business lines, and each line's gross income gets its own percentage, called beta: riskier lines carry a higher beta.
[580] Memorise the eight betas as a simple three, two, three pattern: three lines at eighteen percent, two at fifteen, and three at twelve. The three at eighteen percent are corporate finance, trading and sales, and payment and settlement, where deals are big and flows move fast.
[599] The two in the middle at fifteen percent are commercial banking and agency services.
[604] And the three at twelve percent are retail banking, asset management, and retail brokerage, built on many smaller, steadier accounts.
[612] Keep three frequent mapping clues clear. Corporate finance covers big advisory deals like mergers, underwriting, and public share issues. Commercial banking covers business lending, including project finance, trade finance, factoring, and bank guarantees.
[630] And agency services covers acting as a neutral caretaker for clients: holding securities in custody, managing escrow accounts, or serving as paying agent on a company's bonds.
[641] If an activity cannot be mapped cleanly to any single line, it goes to the business line with the highest capital charge, so a bank cannot park it somewhere cheap.
[652] Try one TSA year on your calculator. Retail banking gross income is five hundred crore, commercial banking is four hundred crore, and trading and sales is one hundred crore. What is that year's charge?
[678] Retail at twelve percent: five hundred times zero point one two is sixty crore. Commercial banking at fifteen percent: four hundred times zero point one five is sixty crore. Trading and sales at eighteen percent: one hundred times zero point one eight is eighteen crore. Add them: one hundred and thirty-eight crore for that year, and the bank averages three such years.
[702] Spot one sharp difference from BIA. Inside a single year under TSA, a negative business line offsets positive lines in full. If the whole year's combined sum still turns negative, that year counts as zero in the numerator and stays in the three-year divisor. For instance, if three TSA years give charges of one hundred, minus twenty, and eighty crore, you count minus twenty as zero, add one hundred plus zero plus eighty for one hundred and eighty, and divide by three to get sixty crore, whereas BIA would divide by two.
[738] Quick comparison that appeared in December twenty twenty-five: how many percentage points apart are the betas for payment and settlement and agency services?
[753] Eighteen percent minus fifteen percent: three percentage points.
[757] Basel Two's third method is the Advanced Measurement Approach, AMA, where a bank builds its own internal loss model using its own loss history, subject to supervisory approval.
[769] Two headline numbers to remember for AMA: the model must meet a ninety-nine point nine percent confidence level over a one-year holding period, and insurance can cut the capital charge by up to twenty percent. A later operational-risk class picks up the loss-data governance side.
[787] What goes into such a model? Four kinds of input: the bank's own losses, losses of other banks, scenarios that experts imagine, and how the business and its controls look today. From them the model estimates three things: how likely an event is, how much it could cost, and how much the controls take away.
[807] And how small a loss must the bank still write down? Under RBI's Advanced Measurement guidelines the cut-off could not be more than fifty thousand rupees. That figure was asked in December twenty twenty-six. In the new rules from April twenty twenty-seven, it is one lakh.
[824] Back to the three approaches: one name does not belong with them. Foundation internal ratings-based is a credit-risk method, from our Basel class. Papers slip it in beside BIA, the Standardised Approach and AMA.
[839] Now one future footnote to keep separate from today's BIA sums. From April twenty twenty-seven, RBI replaces BIA with Basel Three's new standardised approach, with no parallel run. It applies to commercial banks, excluding small finance banks, local area banks, payments banks, and regional rural banks.
[861] Instead of gross income, the April twenty twenty-seven method starts from a three-part size measure called the business indicator, built from interest, services and fees, and financial trading gains or losses. That indicator then climbs a three-slab staircase just like income tax.
[879] The three marginal slabs are easy to hear: the first eight thousand crore at twelve percent; the slice above eight thousand up to two lakh forty thousand crore at fifteen percent; and anything above two lakh forty thousand crore at eighteen percent.
[894] Test how that income-tax staircase works on a bank with a business indicator of ten thousand crore. What is its business indicator component?
[913] The first eight thousand crore at twelve percent, zero point one two, is nine hundred and sixty crore. Only the remaining two thousand crore pays fifteen percent, zero point one five, which is three hundred crore. Together, one thousand two hundred and sixty crore.
[930] Next, the bank's own ten-year loss record adjusts that component through an internal loss multiplier. If the bank's loss figure equals the component, the multiplier is one; heavier losses push it above one, and a cleaner record pulls it below one.
[946] Smaller banks in the first slab, and larger banks without five years of high-quality loss data, simply hold the business indicator component itself. Just like before, the final charge multiplies by twelve point five to become RWA.
[962] For a May or June twenty twenty-seven paper, the rules are those of the thirty-first of December twenty twenty-six, so India's active method is BIA at fifteen percent, and this new approach is the one that comes in from April.
[977] Quick contrast check. Under Basel Two's TSA, what is the beta for retail banking?
[987] Twelve percent. And under the April twenty twenty-seven approach, what is the slab rate on the first eight thousand crore?
[1002] Twelve percent again: two twelves from two different rulebooks. Standardised splits eight lines at eighteen, fifteen, and twelve; Advanced uses the bank's own ninety-nine point nine percent model; from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs.
## Chapter 4 · All three jars together
[1024] Now pour all three Pillar One risks together into one total RWA and check the bank's capital ratios.
[1035] Total RWA equals credit RWA, plus the market-risk capital charge times twelve point five, plus the operational-risk capital charge times twelve point five.
[1045] Watch the one trap that catches tired candidates: credit risk already arrives as RWA, while market and operational risk arrive as capital charges. Multiply only the two charges by twelve point five, never credit RWA.
[1062] So read the label on every figure. If the paper already gives market and operational RWA, not charges, just add the three.
[1070] Try one quick build. Credit RWA is five thousand crore, the market-risk charge, already scaled, is twenty crore, and the operational-risk charge is forty crore. What is the bank's total RWA?
[1094] Add the two charges first: twenty plus forty is sixty crore. Multiply sixty by twelve point five to get seven hundred and fifty crore. Add credit RWA of five thousand crore, and total RWA is five thousand seven hundred and fifty crore.
[1111] Adding the two charges before multiplying by twelve point five saves keystrokes and gives the exact same answer.
[1118] That exact formula, credit RWA plus twelve point five times the sum of market and operational charges, came up in December twenty twenty-five.
[1128] Now lay our capital ratios from the capital-stack class beside total RWA: common equity Tier One at least five and a half percent, Tier One at least seven percent, and total capital at least nine percent.
[1141] Add the two and a half percent capital conservation buffer, funded entirely in common equity, and the full marks rise to eight percent, nine and a half percent, and eleven and a half percent.
[1153] Quick reminder check: can a bank use Tier Two capital to fill a capital conservation buffer shortfall?
[1163] No, only common equity can fill the buffer. And whenever a ratio falls short, the rupee shortfall is simply the missing percentage times total RWA.
[1173] Credit arrives as RWA already. Multiply only market and operational charges by twelve point five, add them up, and check five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
## A bank's year-end case
[1189] Now put everything together on one year-end bank. Credit RWA is eight thousand seven hundred and fifty crore, the market-risk charge, already scaled, is forty crore, and the operational-risk charge is sixty crore. On the capital side, common equity is seven hundred and fifty crore, additional Tier One is one hundred and fifty crore, and Tier Two is two hundred crore. Let us solve it in three steps.
[1218] Step one: work out the bank's total RWA from credit eight thousand seven hundred and fifty, market charge forty, and operational charge sixty.
[1238] Forty plus sixty is one hundred crore of charges. One hundred times twelve point five is one thousand two hundred and fifty crore. Add credit RWA of eight thousand seven hundred and fifty, and total RWA is a clean ten thousand crore.
[1254] Step two: calculate all three capital ratios on that ten thousand crore of RWA, using common equity seven hundred and fifty, additional Tier One one hundred and fifty, and Tier Two two hundred.
[1280] Common equity is seven hundred and fifty over ten thousand: seven and a half percent. Tier One is seven hundred and fifty plus one hundred and fifty, nine hundred crore: nine percent. Total capital is nine hundred plus two hundred, one thousand one hundred crore: eleven percent.
[1298] Step three: does this bank clear the minimums, and does it clear the capital conservation buffer? If it falls short, by how many crore, and in which kind of capital?
[1318] It clears all three minimums comfortably: seven and a half beats five and a half, nine beats seven, and eleven beats nine. With the buffer, however, every single ratio is half a percent short of eight, nine and a half, and eleven and a half. Half a percent of ten thousand crore is fifty crore of common equity needed. Here all three gaps match because additional Tier One and Tier Two are already full; when one ratio lags further behind than the others, the biggest gap sets how much capital the bank must raise, which we drill next class.
[1354] Don't stop just because eleven percent is above nine. Always check the eleven and a half with the buffer. And a buffer gap is filled with common equity, never with Tier Two.
## Past-exam round
[1364] Now a ten-question exam round across every operational-risk angle. Keep a tally as we go. Question one: gross income over three years is two hundred crore, zero, and three hundred crore. What is the BIA capital charge?
[1390] Thirty-seven point five crore: drop the zero year, average two hundred and three hundred over two years to get two hundred and fifty crore, then multiply by fifteen percent. Next, question two: under TSA, commercial banking gross income is two hundred and forty crore. What is that line's charge?
[1418] Thirty-six crore, from two hundred and forty times fifteen percent, zero point one five. Next, question three: a bank finances a power project. Which TSA business line does it belong to, and what is its beta?
[1439] Commercial banking at fifteen percent, because project finance is business lending. Next, question four: how many business lines does TSA use?
[1453] Eight business lines. Next, question five: under AMA, what confidence level must the bank's internal model meet?
[1466] Ninety-nine point nine percent over a one-year horizon. Next, question six: a bank receives an insurance claim payout after a branch fire. Does that stay in gross income?
[1482] No, insurance claims are stripped out as one-off items. Next, question seven: under TSA, one year's combined total across all eight lines comes out negative. How does that year count in the three-year average?
[1503] It counts as zero in the sum, and still stays in the three-year divisor. Question eight: from April twenty twenty-seven, what replaces BIA for commercial banks in India?
[1520] Basel Three's new standardised approach, built on the business indicator. Question nine: which of these is not one of Basel Two's operational-risk methods? Basic Indicator, Standardised, foundation internal ratings-based, or Advanced Measurement?
[1542] Foundation internal ratings-based. Last, question ten: one desk of a bank works as escrow agent and paying agent for corporate bonds, with gross income of one hundred and sixty crore. Which business line is it, which beta, and what is that desk's charge for the year?
[1571] Agency services, fifteen percent, so twenty-four crore. Check your score; any miss points straight to either the gross-income exclusions or the beta and slab numbers.
## The jars from memory
[1582] Close your notes; I'll only confirm. What is operational risk, and how is gross income built?
[1592] People, processes, systems, and outside events; legal stays in, strategic and reputational stay out; and gross income adds back provisions and expenses while stripping out one-offs. India's charge today?
[1611] The Basic Indicator Approach: fifteen percent of positive three-year gross income, dropping any zero or negative year from both sum and count, then times twelve point five. The other rulebooks?
[1628] TSA splits eight lines in a three, two, three pattern at eighteen, fifteen, and twelve; AMA runs a ninety-nine point nine percent model; and from April twenty twenty-seven, the business indicator climbs twelve, fifteen, and eighteen percent slabs. And all three buckets together?
[1650] Credit is RWA already; multiply only the market and operational charges by twelve point five, then measure against five and a half, seven, and nine, or eight, nine and a half, and eleven and a half with the buffer.
## Close
[1663] So now you can take gross income straight from a bank's profit and loss statement, handle a loss year under BIA, and work out all three capital ratios.
[1673] One sum until we meet again. Take tonight's year-end bank: total capital of one thousand one hundred crore on total RWA of ten thousand crore. Suppose next year its total RWA grows by twenty-five percent while its capital does not change. Work out its new total capital ratio and check whether it still clears nine percent.
[1694] Next class we put one complete bank on a single page and work five full exam-style questions in a row, combining every capital trap from these last four classes.
[1704] All three risks are now in one ratio, and our bank is fifty crore short of its buffer. Keep it in mind; in the next class it sits a full exam paper.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
