# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class B06 · 2027-01-01 22:22 IST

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
 "id": "B06",
 "title": "Credit risk weights, CCF & CRM",
 "line": "Compute RWA for loans, off-balance-sheet items, haircuts, and guarantees.",
 "video": "4Ju6O2PasDQ",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Credit Risk RWA & CRM", "arms": [ [ "Borrowers", [ "Centre 0%, State guarantee 20%", "Indian banks by capital (20%)", "Unrated >₹200 cr takes 150%" ] ], [ "Loan types", [ "Retail 75%, personal 125%, cards 150%", "Housing by size and LTV", "NPA weight drops as provisions rise" ] ], [ "Off-balance-sheet", [ "Multiply twice: Amount × CCF × RW", "Fin. guarantee 100%, perf. 50%", "Trade LC 20%; large undrawn 20%" ] ], [ "Security (CRM)", [ "Eligible collateral cuts E after haircut", "Currency mismatch adds 8% haircut", "Guarantee swaps RW; mismatch scales" ] ] ] }
    }
   ]
  },
  {
   "t": "Sovereigns, guarantees & banks",
   "at": 82,
   "b": [
    { "p": "Under India’s standardised approach, **RWA** (Risk-Weighted Assets) = **Exposure × Risk Weight**. **Government of India**, **RBI**, and **State Government** loans/bonds carry **0%**."
    },
    { "head": [ "Borrower / Guarantor", "Risk Weight" ], "row": [ [ "State Govt guarantee / ECGC", "20% (CGTMSE guaranteed slice: 0%)" ], [ "World Bank, ADB, IMF", "20% under RBI rules (not 0%)" ], [ "Foreign sovereigns", "AAA to AA 0%, A 20%, BBB 50%, BB to B 100%, <B 150%, unrated 100%" ], [ "Scheduled Indian bank", "20% if meeting min CET1 + full CCB (by capital, not rating)" ], [ "Foreign bank", "By rating (unrated: 50%)" ] ]
    }
   ]
  },
  {
   "t": "Corporate, NBFC & agency rules",
   "at": 241,
   "b": [
    { "p": "Long-term corporate ladder: **AAA 20%**, **AA 30%**, **A 50%**, **BBB 100%**, **BB & below 150%**, **unrated 100%**. Unrated with **>₹200 crore** banking exposure (or dropped rating **>₹100 crore**) takes **150%**."
    },
    { "p": "Short-term (<=1 yr: A1+, A1, A2, A3, <A3) uses the same five weights (**cash credit** always uses long-term rating). Ignore +/−; 2 ratings → higher RW; 3+ → second lowest RW. **NBFCs** use the same corporate table (Nov 2023 +25% add-on rolled back April 2025)."
    },
    { "key": "Accredited for capital adequacy: 7 Indian (Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, INFOMERICS) and 4 global (CareEdge Global, Fitch, Moody’s, S&P)."
    }
   ]
  },
  {
   "t": "Corporate RWA & growth math",
   "at": 338,
   "b": [
    { "p": "A ₹200 crore loan to an **AA** company (30% RW): RWA = **₹60 crore**; minimum 9% capital = **₹5.4 crore**."
    },
    { "calc": { "t": "₹60,000 cr RWA growing 20%/yr for 3 yrs", "keys": [ "60000", "×", "1.2", "×", "1.2", "×", "1.2", "=" ], "a": "₹1,03,680 crore" }
    },
    { "trap": "“Add 20% × 3 = 60% to get ₹96,000 crore.” Wrong. Annual RWA growth compounds year on year."
    }
   ]
  },
  {
   "t": "Retail, personal & housing",
   "at": 545,
   "b": [
    { "p": "**Regulatory retail (75%)**: individual or small business (avg turnover <₹50 cr), ordinary product, <=0.2% of retail book, <=**₹7.5 crore**. Since Nov 2023: consumer/personal loans **125%**, credit cards **150%** (housing, education, vehicle excluded; gold personal loan only on uncovered slice)."
    },
    { "head": [ "Housing loan size", "LTV & Risk Weight (fresh loans)" ], "row": [ [ "Up to ₹30 lakh", "LTV <=80%: **35%**; >80 to 90%: **50%**" ], [ ">₹30 lakh to ₹75 lakh", "LTV <=80%: **35%**" ], [ "Above ₹75 lakh", "LTV <=75%: **50%**" ] ]
    },
    { "p": "Loans sanctioned **Oct 2020 to Mar 2023** keep LTV-only 35%/50%. Example: ₹60L at 78% LTV → 35% → **₹21 lakh** RWA."
    }
   ]
  },
  {
   "t": "CRE, NPAs and other assets",
   "at": 702,
   "b": [
    { "p": "**CRE** (Commercial Real Estate, incl. 3rd house onward and **REITs** from Oct 2026) = **100%**; **CRE-RH** = **75%**."
    },
    { "p": "**Unsecured NPA** (net of specific provisions): <20% provided → **150%**; >=20% → **100%**; >=50% → **50%** (e.g. ₹10 cr NPA, ₹3 cr provided = 30% → ₹7 cr × 100% = **₹7 cr** RWA). **NPA home loans**: 100% / 75% (>=20%) / 50% (>=50%)."
    },
    { "p": "Others: **AIFs 150%**, **capital market 125%** (or rating if higher), **staff loans** (superannuation/housing mortgage **20%**, others **75%**), everything else **100%**."
    }
   ]
  },
  {
   "t": "Off-balance-sheet CCF funnel",
   "at": 889,
   "b": [
    { "key": "RWA = Amount × CCF × Risk Weight. Always multiply twice."
    },
    { "head": [ "Off-balance-sheet item", "CCF" ], "row": [ [ "Financial guarantee, acceptance, DPG, tax/customs, IPC (Jul 2026)", "100% (IPC RW 125% on cap-mkt part)" ], [ "Performance guarantee, bid bond, EMD, retention, warranty", "50%" ], [ "Short-term self-liquidating trade LC", "20%" ], [ "Undrawn limits (<=1 yr / >1 yr / cancellable)", "20% / 50% / 0% (20% if WC >=₹150 cr)" ] ]
    },
    { "p": "OTC derivatives use the **Current Exposure Method** (positive MTM + add-on)."
    },
    { "trap": "“A ₹40 cr performance guarantee for an unrated firm has ₹40 cr RWA.” Wrong. Apply 50% CCF first: 40 × 0.5 × 1.0 = **₹20 crore**."
    }
   ]
  },
  {
   "t": "Eligible collateral & haircuts",
   "at": 1201,
   "b": [
    { "p": "Indian banks use the **comprehensive approach** for **CRM** (Credit Risk Mitigation), account by account. Eligible: cash, own FDs, gold, Central/State G-Secs, KVP/NSC (post lock-in), life policy surrender value, bonds >=BBB−, daily-NAV MFs holding only eligible assets."
    },
    { "p": "**Ineligible**: land, buildings, machinery, inventory, **equity shares**, and the borrower’s own bonds (value falls with borrower)."
    },
    { "key": "E* = max(0, E × (1 + He) − C × (1 − Hc − Hfx)). Plain loan He = 0%; currency mismatch Hfx = 8%."
    }
   ]
  },
  {
   "t": "Haircut table & worked sums",
   "at": 1352,
   "b": [
    { "head": [ "Collateral", "Haircut (Hc)" ], "row": [ [ "Cash, own FD, NSC, KVP, life policy", "0%" ], [ "Gold", "15%" ], [ "G-Secs (<=1y / 1 to 5y / >5y)", "0.5% / 2% / 4%" ], [ "AAA / AA corporate bonds", "1% / 4% / 8%" ], [ "A to BBB corporate bonds", "2% / 6% / 12%" ] ]
    },
    { "p": "₹100 cr BBB loan + ₹60 cr 3-yr G-Sec (2% → ₹58.8 cr) → **₹41.2 cr** RWA. With 3-yr top-rated USD bond (4% + 8% Hfx = 12% → ₹52.8 cr) → **₹47.2 cr** RWA. Mixed: ₹50 cr A-loan + ₹10 cr FD (0%) + ₹20 cr gold (15% → ₹17 cr) → ₹23 cr × 50% = **₹11.5 cr** RWA."
    }
   ]
  },
  {
   "t": "Guarantees, mismatch & 2027",
   "at": 1542,
   "b": [
    { "p": "**Guarantees** use substitution: swap borrower RW for guarantor RW on the covered slice (e.g. ₹50 cr BB loan, ₹30 cr State guarantee: 30×20% + 20×150% = **₹36 cr**). Must be direct, explicit, irrevocable, unconditional; **stops on NPA**."
    },
    { "p": "**Maturity mismatch**: zero relief if original maturity <1 yr or residual <=3 months; else scale by **(t − 0.25) ÷ (T − 0.25)** (cap T at 5 yrs; e.g. ₹40 cr, t=2, T=4 → 40×1.75÷3.75 = **₹18.67 cr**). **ECLGS v5** (June 2026): 0% on 75% guaranteed. **QCCP** trade exposure: **2%**."
    },
    { "p": "**April 2027 footnote** (not in force on 31 Dec 2026): AA 20%, BBB 75%, housing 20 to 40%, undrawn 40%/30%, gold 20%."
    }
   ]
  },
  {
   "t": "One full case: Godavari Steels",
   "at": 1816,
   "b": [
    { "p": "Single A (50% RW): ₹100 cr term loan (₹30 cr own FD under lien), ₹50 cr trade LC, ₹20 cr financial guarantee."
    },
    { "steps": [ [ "Term loan", "Own rupee FD has 0% haircut: (100 − 30) × 50% = **₹35 crore**." ], [ "Trade LC & Fin. Gtee", "LC: 50 × 20% × 50% = **₹5 cr**; Guarantee: 20 × 100% × 50% = **₹10 cr**." ], [ "Total RWA & Capital", "35 + 5 + 10 = **₹50 cr**; 9% = **₹4.5 cr**; 11.5% = **₹5.75 cr**." ] ]
    },
    { "calc": { "t": "Capital at 11.5%", "keys": [ "50", "×", "0.115", "=" ], "a": "₹5.75 crore" }
    },
    { "trap": "“Give the trade LC 100% CCF or deduct a haircut on the bank’s own rupee FD.” Wrong. Trade LC CCF is 20%; own rupee FD haircut is 0%."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1969,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "A company has three external ratings: AA, A, and BBB. What is its risk weight?", "What is the credit conversion factor for a deferred payment guarantee?", "A fresh housing loan of ₹25 lakh has an LTV of 85%. What is its risk weight?", "A borrower has ₹200 crore working-capital limits from the banking system. What is the CCF on its undrawn cancellable cash credit?", "A bank holds ₹120 lakh corporate loans (100%), ₹80 lakh housing loans (50%), and ₹50 lakh G-Secs (0%). Find total RWA.", "An unrated company (total bank loans ₹80 cr) has a ₹50 cr 4-year loan secured by ₹30 cr of 2-year G-Secs. Find the RWA." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1969,
   "b": [
    { "ask": [ "**50%.** Weights are 30%, 50%, 100%; with three ratings take the second lowest.", "**100%.** A deferred payment guarantee acts as a financial guarantee.", "**50%.** Up to ₹30 lakh with LTV >80% to 90% takes 50%.", "**20%.** Working-capital limits >=₹150 crore take 20% CCF even if cancellable.", "**₹160 lakh.** 120 + 40 + 0 = 160 lakh.", "**₹36.28 crore.** 30 × 0.98 = 29.4; × 1.75 ÷ 3.75 = 13.72; 50 − 13.72 = 36.28 × 100%." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 2265,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Centre vs State guarantee vs World Bank?", "0% vs 20% vs 20% (RBI rule)" ], [ "Unrated corporate >₹200 cr banking loans?", "150% (dropped rating >₹100 cr: 150%)" ], [ "Retail, personal loans, credit cards?", "75%, 125%, 150%" ], [ "Unsecured NPA weights (<20/20/50% prov)?", "150% / 100% / 50% on net balance" ], [ "CCF: Fin. Gtee, Perf/Bid bond, Trade LC?", "100%, 50%, 20%" ], [ "Undrawn cancellable WC >=₹150 cr?", "20% CCF (0% for smaller borrowers)" ], [ "Gold & currency mismatch haircuts?", "Gold 15%; currency mismatch +8%" ], [ "G-Sec haircuts (<=1y / 1 to 5y / >5y)?", "0.5% / 2% / 4% (AAA/AA double it)" ], [ "Maturity mismatch zero-relief triggers?", "Original <1 yr or residual <=3 months" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] A corporate customer sits across your credit desk with three facilities in one file: a term loan, a letter of credit, and a bank guarantee. By the end of this class, you will be able to look at that file and tell your branch head how much of the bank's capital that customer uses.
[17] First, let us close last class's homework. A loan of one hundred crore, with the bank holding eleven and a half percent capital against its risk-weighted amount. At a hundred percent risk weight, how much capital is needed, and how much at fifty percent?
[43] At a hundred percent, the risk-weighted amount is the full one hundred crore, so capital is eleven and a half crore. At fifty percent, the risk-weighted amount drops to fifty crore, and capital is five point seven five crore. Same loan, half the capital.
[60] So the risk weight decides how much capital a loan eats. Today we trace where those weights come from using one customer file, Godavari Steels: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. Note those three figures; we'll work out their capital together at the end.
## Chapter 1 · Who is the borrower?
[82] The starting rule is simple. Risk-weighted assets, RWA, equal the exposure times its risk weight. And that weight depends first on who the borrower is.
[93] That works straight away for a loan. A guarantee is not a loan yet, so first we turn it into a loan-like amount. That comes after the loans.
[103] India uses the standardised approach for credit risk. That means RBI prescribes the risk weights, mostly from the borrower's external credit rating given by an approved agency.
[114] Start with the safest borrower on the books, the Government of India. Loans to the Centre, its bonds, and anything it guarantees carry zero percent. The same zero percent applies to RBI.
[126] Now State Governments. Loans to a State Government and State Government securities carry zero percent. A loan that a State Government only guarantees carries twenty percent. Take a second: why is the State guarantee weighted higher than the State's own debt?
[146] Because a guarantee has to be invoked and honoured, and that takes time and brings legal and settlement risk. So RBI puts a State guarantee one notch above the State's own borrowing.
[158] Two more from the guarantee family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, CGTMSE, which backs small business loans, carries zero percent on the portion it guarantees. The Export Credit Guarantee Corporation, ECGC, the export credit insurer, carries twenty percent.
[179] And foreign governments? Here the rating counts. Triple A down to double A is zero percent. Single A is twenty, triple B is fifty, double B and single B are one hundred, and anything below single B is one hundred and fifty. Unrated is one hundred. So India's own Government bonds need no rating, but a foreign government's bonds do.
[201] One surprise in this family. The World Bank, the Asian Development Bank and the IMF look completely safe, so many officers write zero. RBI's own rules put them at twenty percent, whatever Basel's list or an older book says.
[216] Now loans to other banks, and here is a quiet surprise. A loan to another Indian bank is not weighted by its credit rating. It is weighted by that bank's own capital position. A scheduled Indian bank meeting its minimum common equity and its full conservation buffer gets twenty percent; weaker capital means a higher weight. A foreign bank goes by its rating, and an unrated foreign bank takes fifty percent.
[241] Now companies, the biggest slice of most loan books. Hear the long-term rating ladder in two clean halves. The safer half: triple A is twenty percent, double A is thirty, single A is fifty. The heavier half: triple B is one hundred, double B and below is one hundred and fifty, and unrated is one hundred.
[263] Look closely at that last pair. A company rated double B gets one hundred and fifty percent, worse than an unrated company at one hundred. At first glance that looks as if staying unrated pays off, so RBI closes that door for big borrowers. An unrated company borrowing more than two hundred crore from the banking system gets one hundred and fifty percent. And a company that was rated earlier and dropped its rating, if its exposure is above one hundred crore, also gets one hundred and fifty percent.
[294] Two quick tie-break rules on ratings. A plus or a minus does not change the long-term grade: A plus and A minus are both single A, fifty percent. If two agencies give different ratings, take the higher risk weight; if three or more, take the second lowest risk weight.
[312] For short-term facilities of one year or less, you do not have to learn new numbers: the short-term ladder uses the exact same five weights, twenty, thirty, fifty, one hundred, and one hundred and fifty, mapped to A one plus, A one, A two, A three, and below A three. One exam favourite: cash credit always uses the long-term rating, even though it is renewed every year.
[338] Try this one on your calculator, pause if you want extra time. A loan of two hundred crore to a company rated double A: find its risk-weighted assets and the capital needed at the nine percent minimum. A sum just like this appeared in June twenty twenty-six.
[366] Check your figure. Double A carries thirty percent, so two hundred times zero point three gives sixty crore of risk-weighted assets. Then sixty times nine percent, zero point zero nine, gives five point four crore of capital.
[382] One more use of the same calculator. Papers like to say that risk-weighted assets grow by a fixed percentage every year, and ask for the figure after three years. Let's take sixty thousand crore today, growing twenty percent a year. What will it be after three years?
[408] Multiply by one point two, three times. Seventy-two thousand, then eighty-six thousand four hundred, then one lakh three thousand six hundred and eighty crore.
[419] The quick wrong answer is twenty times three, sixty percent, which gives ninety-six thousand. It forgets that the second year grows on the first year's growth.
[429] Non-banking financial companies, NBFCs, follow the same corporate rating table today. In November twenty twenty-three RBI had added twenty-five percentage points to their weights, and from April twenty twenty-five that add-on was rolled back. So any exam option still using the old extra twenty-five points is out of date.
[450] Now look at which rating agencies count. RBI accredits seven Indian agencies: Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, and INFOMERICS. And four international agencies: CareEdge Global, Fitch, Moody's, and Standard and Poor's.
[469] Notice what they are accredited for: capital adequacy, meaning their ratings determine the bank's risk weights.
[476] July twenty twenty-four tested that exact list by slipping Standard and Poor's among CRISIL, CARE, and ICRA and asking which one wasn't Indian.
[487] And one older paper asked which Indian agency RBI does not accept. The answer then was Brickwork. That was only for a time. Today it is back on the list.
[498] Quick check before we move on. An unrated company owes the banking system two hundred and fifty crore. What is its risk weight?
[510] One hundred and fifty percent, because its banking-system exposure crosses two hundred crore. If you said one hundred, remember that two-hundred-crore cap for unrated borrowers. Next, a loan to a scheduled Indian bank holding its full conservation buffer: what weight?
[531] Twenty percent, set by that bank's own capital rather than a rating. So far: Centre zero, State guarantee twenty, Indian banks by capital, big unrated firms one hundred and fifty.
## Chapter 2 · What kind of loan is it?
[545] Now we move from big institutions to individuals and small firms, where the type of loan matters more than an external rating.
[556] Start with regulatory retail, which carries seventy-five percent. A loan qualifies only if it passes four tests. First, the borrower is an individual or a small business with average turnover below fifty crore. Second, it is an ordinary product like a term loan, overdraft, or lease. Third, no single borrower exceeds zero point two percent of the bank's retail book. Fourth, no borrower owes more than seven and a half crore.
[586] Personal loans are kept out of regulatory retail. Since November twenty twenty-three, consumer credit including personal loans carries one hundred and twenty-five percent, and credit card dues carry one hundred and fifty percent. Housing, education, and vehicle loans sit outside that consumer-credit hike. A personal loan against gold is included, though only on the portion the gold does not cover after its haircut, meaning its safety markdown.
[613] Next, housing loans to individuals. Two things decide the weight: the size of the loan, and the loan-to-value ratio, LTV, which is simply the share of the house's value that the loan funds.
[625] Take the housing loans by size. Up to thirty lakh: LTV up to eighty gets thirty-five percent, and above eighty up to ninety gets fifty. Above thirty and up to seventy-five lakh: LTV can never go above eighty, and the weight is thirty-five percent. Above seventy-five lakh: LTV can go only up to seventy-five, and the weight is fifty percent.
[648] One date rule to keep clear. Housing loans sanctioned between October twenty twenty and March twenty twenty-three took thirty-five or fifty percent by LTV alone, regardless of loan size, and they keep that weight. A fresh loan sanctioned today follows the size table we just walked through.
[668] Try one number. A housing loan of sixty lakh with an LTV of seventy-eight percent. What is its risk weight, and what is its risk-weighted amount?
[688] Sixty lakh falls in the thirty-to-seventy-five lakh band, and seventy-eight percent is within eighty, so the weight is thirty-five percent. Sixty times zero point three five gives twenty-one lakh of risk-weighted assets.
[702] Now two property cousins. Commercial real estate, CRE, meaning property built or held for rent or resale profit, carries one hundred percent. Commercial real estate for residential housing projects carries seventy-five percent. A person's third house onward is also treated as commercial real estate. And since October twenty twenty-six, loans to real estate investment trusts, REITs, pooled trusts that own income-earning property, count as CRE at one hundred percent.
[734] Next, loans that have already turned bad, non-performing assets, or NPAs. Here the risk weight depends on how much specific provision the bank has already set aside, applied to the unsecured portion net of provisions. Provisions below twenty percent of the NPA: one hundred and fifty percent weight. At least twenty percent provided: one hundred percent. At least fifty percent provided: fifty percent.
[761] It can feel backwards that a bad loan needs less capital once it is provided for. The reason is simple: the expected loss is already absorbed inside the provision, so what remains on the net balance is a smaller, better-covered risk.
[776] Walk through an example. An unsecured NPA of ten crore with three crore provided. Three out of ten is thirty percent, which is at least twenty, so the weight is one hundred percent. The net balance is seven crore, and seven times one hundred percent gives seven crore of risk-weighted assets.
[797] Home loans that turn bad are treated more gently, because the house still stands behind them. One hundred percent at first, seventy-five once provisions reach twenty percent, and fifty once they reach half.
[809] Four smaller lines you will meet on the sheet. Alternative investment funds, privately pooled funds, carry one hundred and fifty percent. Capital market exposure, such as loans against shares or equity investments, carries one hundred and twenty-five percent, or the rating's weight if higher. Staff loans backed by retirement benefits or a house mortgage carry twenty percent, while other staff loans carry seventy-five. Anything else on the books takes one hundred percent.
[838] Two from this part. First, an unsecured NPA with fifty-five percent already provided: what risk weight?
[850] Fifty percent, because provisions have crossed fifty percent. Second, a working-capital loan of two crore to a small shop with twelve crore turnover, inside a well-spread retail book: what weight?
[868] Seventy-five percent, regulatory retail: small business under fifty crore turnover, ordinary product, well under seven and a half crore. Notice how the weights climb: retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty. And an NPA's weight drops as provisions rise.
## Chapter 3 · Items that never touch the balance sheet
[889] Now step off the balance sheet, back to Godavari Steels' other two papers: a letter of credit and a bank guarantee.
[900] No money has left the bank yet on either paper. Does that mean there is no risk to the bank's capital?
[910] There is real risk, because if the customer defaults, the bank has to pay. Yet not every promise is equally likely to turn into a funded loan. So RBI uses a two-step funnel: first multiply the promise by a credit conversion factor, CCF, to turn it into a loan-like amount, and then apply the borrower's risk weight.
[932] Write the formula cleanly: RWA equals amount, times CCF, times risk weight. Two multipliers. The most common slip in the exam is skipping the conversion factor and weighting the full face amount.
[946] Walk down the three conversion factors. First, one hundred percent for anything that acts like a loan in disguise: a financial guarantee backing someone's borrowing, an acceptance where the bank signs to pay a bill on its due date, a deferred payment guarantee covering instalments for equipment bought on credit, or a guarantee for tax or customs dues.
[967] Second, fifty percent for guarantees tied to completing a job: performance guarantees, bid bonds, earnest money for a tender, retention money held back until a contract finishes, and warranties.
[980] Third, twenty percent for a short-term self-liquidating trade letter of credit backed by goods being shipped.
[986] The trade letter of credit sits that low because the shipped goods themselves stand behind it, and it normally settles within weeks once the trade documents arrive.
[996] Now look at the unused part of a sanctioned limit. Suppose a customer has a cash credit limit of fifty crore and has drawn thirty-five crore. The thirty-five is a funded loan already, and now we have to weigh the fifteen crore not yet drawn.
[1015] Because the borrower can draw that unused limit any day, it carries a conversion factor. Commitments up to one year take twenty percent; over one year take fifty percent. A limit the bank can cancel unconditionally at any time without notice takes zero percent. One sharp exception: for a large borrower with working-capital limits of one hundred and fifty crore or more from the banking system, the undrawn cash credit carries twenty percent anyway, cancellable or not.
[1046] Apply that to our fifty-crore cash credit. Cash credit is reviewed every year, so the undrawn fifteen crore takes twenty percent, zero point two, giving three crore of credit equivalent. If the borrower is rated single A at fifty percent, three times zero point five gives one and a half crore of risk-weighted assets.
[1066] Your turn on the calculator. A performance guarantee of forty crore for an unrated company. Work out its risk-weighted assets.
[1084] Performance guarantee means a fifty percent conversion factor, so forty times zero point five is twenty crore. An unrated company takes one hundred percent weight, so twenty times one gives twenty crore of risk-weighted assets. If you got forty crore, check that you did not skip the conversion step.
[1103] One update from July twenty twenty-six. When a bank issues an irrevocable payment commitment, which is a binding promise to a stock exchange's clearing house that the bank will pay for a client's share trades come what may, that counts as a financial guarantee with a hundred percent factor, and capital is held only on the capital-market portion at one hundred and twenty-five percent.
[1125] And over-the-counter derivatives, such as forward contracts, use the current exposure method: today's positive market value plus an add-on for how much the value could move. The exam rarely goes past that name and those two parts.
[1139] Quick check on the funnel. What is the conversion factor for a short-term trade letter of credit?
[1149] Twenty percent. And for an undrawn limit the bank can cancel any time, for a small borrower?
[1158] Zero percent. Anything off the books is multiplied twice, first by its conversion factor and then by the borrower's weight. Financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty.
## Chapter 4 · Collateral and guarantees that cut the weight
[1175] Notice one pair the exam keeps testing: financial guarantee at one hundred percent, versus performance guarantee and bid bond at fifty percent.
[1187] Bid bonds came up in both December twenty twenty-five and June twenty twenty-six. Remember it plainly: a guarantee for money is one hundred percent, and a guarantee for completing a job is fifty.
[1201] Now the fourth piece: security. Banks hold collateral on many loans, and under RBI rules only certain approved collateral cuts capital, and only after a haircut, which is a safety markdown in case the security's price falls before the bank can sell it.
[1219] RBI calls this credit risk mitigation, and Indian banks must use the comprehensive approach. It always works account by account, never across a whole portfolio at once.
[1231] Start with what counts as eligible financial collateral. Cash and the bank's own fixed deposits. Gold. Central and State Government securities. Kisan Vikas Patra and National Savings Certificates, once any lock-in period is over. The surrender value of a life insurance policy. Rated bonds of at least triple B minus. And mutual fund units with a daily net asset value, NAV, that invest only in these eligible assets.
[1260] Now note what does not count for capital relief: land, buildings, machinery, and inventory stock. They still protect recovery in the branch, of course, yet they do not reduce credit risk capital. Equity shares are not on RBI's eligible list either.
[1277] One more test on eligibility. A company pledges its own bonds as security for its own loan. Does that collateral count?
[1289] No. If the company defaults, its own bonds lose value at the exact same moment. Any collateral whose value moves with the borrower's own credit health is ineligible.
[1301] Now the full formula, in plain words. What we want is the loan amount left open after the security, and Basel calls it E star. Start with the loan. If the loan itself has a haircut, add it. Then take the security, and cut it down: first by its own haircut, then by the currency haircut, if there is one. Loan, minus the cut-down security. If the answer is below zero, take zero.
[1330] Unpack the three haircuts simply. On an ordinary loan, the exposure haircut is zero, because a loan is not re-priced in the market every day like a traded bond. The collateral haircut cushions a drop in the security's price. And the currency haircut is eight percent whenever the loan and the collateral are in different currencies.
[1352] How big is each haircut? Watch the table fill, one row at a time. Two flat ones first. Cash and the bank's own deposits lose nothing. Gold loses fifteen percent. Bonds are different, because a longer bond can fall more. So they get three maturity bands: up to one year, one to five years, and above five years. Now the Government securities row. Half a percent, then two percent, then four percent.
[1382] Corporate bonds use the same three bands, and you can build their rows from the Government one. For triple A and double A, just double it: one, four, and eight percent. For single A down to triple B, it is two, six, and twelve percent.
[1398] National Savings Certificates, Kisan Vikas Patras and the surrender value of a life policy lose nothing either, just like cash and the bank's own deposits.
[1408] Put this on your calculator. A loan of one hundred crore to a triple B company, secured by Government securities worth sixty crore with three years left. Find the exposure after mitigation and the risk-weighted assets. Stop the video here if you'd like to press the keys yourself.
[1437] Three years sits in the one-to-five year band, so the Government security haircut is two percent. Sixty times zero point zero two is one point two crore, leaving fifty-eight point eight crore of usable collateral. One hundred minus fifty-eight point eight leaves forty-one point two crore. Triple B carries one hundred percent weight, so risk-weighted assets drop from one hundred crore down to forty-one point two crore.
[1464] Now change just one detail: the sixty-crore collateral is a top-rated US dollar bond with three years left. Its own haircut is four percent, and because the loan is in rupees and the bond is in dollars, add the eight percent currency haircut for twelve percent in all. Sixty times zero point one two is seven point two, leaving fifty-two point eight crore. One hundred minus fifty-two point eight gives forty-seven point two crore of risk-weighted assets, six crore higher than with the rupee Government security. That eight percent currency haircut was tested in December twenty twenty-three and July twenty twenty-four.
[1504] When a single loan has two kinds of collateral, trim each one by its own haircut and add them together. Say a fifty-crore loan to a single A company is backed by our own fixed deposit of ten crore and gold of twenty crore. The deposit has zero haircut, keeping the full ten crore. Twenty crore of gold loses fifteen percent, which is three crore, leaving seventeen crore. Ten plus seventeen is twenty-seven crore of cover, leaving twenty-three crore uncovered. At single A's fifty percent weight, half of twenty-three is eleven and a half crore of risk-weighted assets.
[1542] Now guarantees as mitigation. A guarantee works by substitution: you swap the borrower's weight for the guarantor's weight on the guaranteed slice, while the uncovered slice keeps the borrower's weight. Naturally, that helps only when the guarantor carries a lower weight than the borrower.
[1560] Try a substitution sum. A fifty-crore loan to a double B company, which carries one hundred and fifty percent weight, with thirty crore guaranteed by a State Government. What are the risk-weighted assets?
[1585] Split the loan into two slices. The guaranteed thirty crore takes the State Government guarantee weight of twenty percent: thirty times zero point two is six crore. The uncovered twenty crore keeps double B's one hundred and fifty percent: twenty times one point five is thirty crore. Six plus thirty equals thirty-six crore, down from seventy-five crore without the guarantee.
[1609] Two guarantee rules the exam checks often: the guarantee must be direct, explicit, irrevocable, and unconditional, and once the loan becomes an NPA, the guarantee stops counting as mitigation. Remember what each one does: collateral cuts the exposure after its haircut, with eight percent more off for a currency mismatch; a guarantee swaps the borrower's weight for the guarantor's.
[1635] One last thing. What if the protection, a guarantee or a bond, ends before the loan does? This is called a maturity mismatch. First, two cases where the protection does not count at all: its original maturity was under one year, or it has three months or less left today.
[1654] In every other case, it counts in part. If it is a bond, take its haircut first. Then three steps. Step one, take the years left on the protection, and take away zero point two five, which is three months. Step two, do the same with the years left on the loan, but never count the loan as more than five years. Step three, divide the first by the second, and multiply by the amount of the protection. That is what you may use.
[1684] Run one quick number on your calculator: a forty-crore guarantee with two years left, covering a loan with four years left. Shave zero point two five off both: two becomes one point seven five, and four becomes three point seven five. Multiply forty by one point seven five to get seventy, then divide seventy by three point seven five: about eighteen point six seven crore of protection counts.
[1710] Two recent changes from RBI. Under the Emergency Credit Line Guarantee Scheme, ECLGS, version five, from June twenty twenty-six, the risk weight is zero percent on seventy-five percent of the guaranteed portion. And a clearing-member bank's trade exposure to a qualifying central counterparty, a regulated clearing house that stands in the middle of market trades so neither party faces the other directly, carries two percent.
[1737] And one quick future footnote to park in the margin and keep strictly separate from today's exam numbers. RBI has issued a revised standardised approach taking effect from April twenty twenty-seven: double A moves to twenty percent, triple B to seventy-five, and housing moves to LTV bands from twenty to forty percent.
[1759] Under that same April twenty twenty-seven framework, most undrawn commitments move to forty percent, starting at thirty for one-year limits in the first three years, and the gold haircut rises to twenty percent. So which table do you use in the May or June twenty twenty-seven exam? That exam goes by the rules as they stood on the thirty-first of December twenty twenty-six. Do your sums with today's table, and know the new one as a change that begins in April.
[1789] Quick eligibility check before our full branch case. Can equity shares reduce a loan's capital charge under RBI's rules?
[1801] No, equity shares are not on RBI's eligible collateral list. So collateral cuts the exposure after its haircuts, and a guarantee swaps the weight. Now all four pieces are ready, and Godavari Steels can come back.
## A branch case
[1816] Here is the full Godavari Steels file from the start of class. The company is rated single A, fifty percent weight. It has a term loan of one hundred crore backed by our own fixed deposit of thirty crore under lien, a short-term trade letter of credit of fifty crore, and a financial guarantee of twenty crore. Let us work it in three steps.
[1840] Step one: work out the term loan's risk-weighted assets after the thirty-crore fixed deposit.
[1856] Our own rupee fixed deposit has zero haircut and zero currency mismatch. So one hundred minus thirty leaves seventy crore of net exposure. Multiply seventy by single A's fifty percent, zero point five, and you get thirty-five crore.
[1873] Step two: calculate the risk-weighted assets for the fifty-crore trade letter of credit and the twenty-crore financial guarantee.
[1892] For the trade letter of credit, fifty times a twenty percent factor, zero point two, gives ten crore, and ten times fifty percent gives five crore. For the financial guarantee, twenty times a hundred percent factor gives twenty crore, and twenty times fifty percent gives ten crore.
[1911] Step three: add all three to get Godavari Steels' total risk-weighted assets, then calculate the capital needed at nine percent and at eleven and a half percent with the buffer. Give the keys a go yourself before I go on.
[1937] Thirty-five plus five plus ten equals fifty crore of total risk-weighted assets. At nine percent, fifty times zero point zero nine is four and a half crore. At eleven and a half percent, fifty times zero point one one five is five point seven five crore. That is the exact capital Godavari Steels uses.
[1958] There were two traps in that one: giving the trade letter of credit a hundred percent factor as if it were a financial guarantee, and deducting a haircut on the bank's own rupee deposit.
## Past-exam round
[1969] Now for a ten-question exam round built in the style of recent papers. Keep a rough tally as we go. Question one: a company has three external ratings, double A, single A, and triple B. What is its risk weight?
[1993] Fifty percent. The three weights are thirty, fifty, and one hundred, and with three ratings you take the second lowest. Next, question two: for what purpose has RBI accredited external credit rating agencies?
[2014] For capital adequacy, so their ratings determine risk weights. Next, question three: what is the credit conversion factor for a deferred payment guarantee?
[2030] One hundred percent, because it acts as a financial guarantee. Next, question four: a housing loan of twenty-five lakh with an LTV of eighty-five percent. What is its risk weight?
[2050] Fifty percent, because for loans up to thirty lakh, LTV above eighty up to ninety takes fifty percent. Next, question five: a borrower has working-capital limits of two hundred crore from the banking system. What is the conversion factor on the undrawn part of its cash credit, even if the bank can cancel it any time?
[2077] Twenty percent. Once working-capital limits reach one hundred and fifty crore, undrawn cash credit takes twenty percent whether cancellable or not. Next, question six: a retail loan of eighty lakh that meets all four regulatory retail tests. What are its risk-weighted assets?
[2104] Sixty lakh, from eighty times zero point seven five. Next, question seven: what is the risk weight on a clearing-member bank's trade exposure to a qualifying central counterparty?
[2122] Two percent. Question eight: a bank holds corporate loans of one hundred and twenty lakh at one hundred percent, housing loans of eighty lakh at fifty percent, and Government securities of fifty lakh at zero percent. What are the total risk-weighted assets?
[2150] One hundred and twenty, plus forty, plus zero: one hundred and sixty lakh. Question nine, with three statements. One: on a plain loan, the haircut on the exposure is zero. Two: a currency mismatch between loan and security adds eight percent. Three: a guarantee that was only ever nine months long still counts, scaled down. Which are correct?
[2182] One and two only; protection that was under a year from the start does not count. Last, question ten, a sum to type. An unrated company, whose bank loans together are eighty crore, has a term loan of fifty crore with four years left. Its security is thirty crore of Government bonds with two years left. What are the risk-weighted assets of that loan?
[2234] Thirty-six point two eight crore. Two years falls in the middle band, so two percent comes off the thirty: twenty-nine point four. Then the time: multiply by one point seven five, divide by three point seven five, and thirteen point seven two is left. Fifty minus that is thirty-six point two eight, at one hundred percent. If one of these went wrong, see which kind it was: borrower weights, conversion factors, or haircuts, and replay only that part.
## Putting it on the scale
[2265] Four pieces, four empty boxes. You fill each one before I do. First, the borrower weights?
[2275] Centre zero, State guarantee twenty, Indian banks by their capital, companies by rating, big unrated firms one hundred and fifty. Second, the loan types?
[2291] Retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, housing by size and LTV, and NPAs drop as provisions rise. Third, promises off the books?
[2308] Multiply twice: financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty. And fourth, security?
[2321] Eligible collateral cuts exposure after its haircut, plus eight percent for a currency mismatch; a guarantee simply swaps the weight.
## Close
[2330] With those four steps, you can take any corporate file like Godavari Steels and work out its capital charge cleanly.
[2337] One thought to carry into next class. Suppose your bank's trading desk holds one hundred crore of Government of India bonds held for trading. Their credit risk weight is zero. Think about whether that means they need no capital at all, and what happens to their market value if interest rates rise.
[2354] Next class we move into market risk: bonds and currency positions whose price can move against the bank in a single day, and how RBI turns that movement into a capital charge.
[2365] That is one full customer file weighed, from the loan to its security. Put the calculator down for tonight; next class, we open the bank's trading book.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
