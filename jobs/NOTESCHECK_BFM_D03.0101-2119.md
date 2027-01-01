# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D03 · 2027-01-01 21:19 IST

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
 "id": "D03",
 "title": "Loan provisioning, UFCE and PCR",
 "line": "Price standard loans, UFCE, NPAs, frauds, wilful defaulters, and PCR.",
 "video": "D03",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Provisioning & PCR", "arms": [ [ "Standard & UFCE", [ "0.25% to 2% by sector", "Project loans: 2-phase table", "UFCE add-on: 20 to 80 bps" ] ], [ "NPA ladder", [ "Sub-std: 15% / 25% / 20%", "Doubtful: split sec & unsec", "Loss: 100%, ignore salvage" ] ], [ "Fraud & wilful", [ "Fraud: 100% or 4 quarters", "Repeat wilful: 5% standard", "Accel: D1 40%, D2+ 100%" ] ], [ "PCR & buffers", [ "PCR = NPA prov ÷ gross NPA", "No RBI minimum floor today", "Standard prov stays out" ] ] ] }
    }
   ]
  },
  {
   "t": "Standard asset provision rates",
   "at": 120,
   "b": [
    { "p": "Provisions are charged to P&L for expected loss; reserves come after profit. Standard provisions sit in Schedule 5, never cut Net NPA, and count in Tier 2 up to 1.25% of credit RWA."
    },
    { "head": [ "Standard Loan Category", "Rate" ], "row": [ [ "Farm, individual housing, Small & Micro", "0.25%" ], [ "Medium Enterprise, personal/cards, others", "0.40%" ], [ "CRE residential housing (builder flats)", "0.75%" ], [ "Commercial Real Estate (CRE)", "1.00%" ], [ "Teaser home (0.40% 1 yr after reset)", "2.00%" ], [ "Calamity-restructured (from July 2026)", "+5% extra" ] ]
    },
    { "trap": "“Medium Enterprises get 0.25%.” No. Only Small and Micro get 0.25%; Medium sits at 0.40%."
    }
   ]
  },
  {
   "t": "Project loans and UFCE add-on",
   "at": 202,
   "b": [
    { "p": "Project loans (not tied up by 1 Oct 2025): Construction 1.25% CRE, 1.00% rest; Operational 1.00% CRE, 0.75% CRE residential, 0.40% non-CRE."
    },
    { "p": "UFCE (Unhedged Foreign Currency Exposure): loss = UFCE × worst 10-year USD/INR swing (FEDAI), checked quarterly vs EBID (PAT + depreciation + debt interest + lease rentals)."
    },
    { "head": [ "Loss / EBID", "Add-on (whole loan)" ], "row": [ [ "Up to 15%", "0 bps" ], [ ">15% to 30%", "+20 bps (0.20%)" ], [ ">30% to 50%", "+40 bps (0.40%)" ], [ ">50% to 75%", "+60 bps (0.60%)" ], [ "Above 75%", "+80 bps & +25% RW" ] ]
    },
    { "p": "Small entities (≤₹50 cr): flat 10 bps. Excludes Govt, banks, individuals, NPAs."
    }
   ]
  },
  {
   "t": "UFCE worked sum: Bapatla",
   "at": 380,
   "b": [
    { "p": "₹40 cr general loan, ₹10 cr UFCE, 12% swing. PAT ₹0.80, dep ₹0.50, interest ₹0.40, lease ₹0.30 cr."
    },
    { "calc": { "t": "EBID", "keys": [ "0.80", "+", "0.50", "+", "0.40", "+", "0.30", "=" ], "a": "₹2 cr" }
    },
    { "calc": { "t": "Loss % of EBID", "keys": [ "10", "×", "12", "%", "÷", "2", "×", "100", "=" ], "a": "60%", "note": "Band >50 to 75%: +60 bps." }
    },
    { "calc": { "t": "Total provision (0.40% + 0.60%)", "keys": [ "40", "×", "1", "%", "=" ], "a": "₹40 lakh" }
    },
    { "trap": "Charging the add-on on the possible loss instead of the borrower’s whole ₹40 cr loan."
    }
   ]
  },
  {
   "t": "Sub-standard, doubtful, loss",
   "at": 555,
   "b": [
    { "p": "Security = tangible charged asset at realisable value (guarantees and ECGC do not count). Remove interest suspense first."
    },
    { "head": [ "NPA Class", "Provision Rate" ], "row": [ [ "Sub-standard (≤12m), secured", "15% (security & ECGC ignored)" ], [ "Sub-standard, unsecured ab initio", "25% (20% infra with escrow)" ], [ "Doubtful (unsecured part)", "100%" ], [ "Doubtful (secured part)", "D1 25%, D2 40%, D3 100%" ], [ "Loss asset", "100% (ignore salvage)" ] ]
    },
    { "trap": "Taking 40% of a whole D2 balance. Split doubtful loans: 100% on unsecured, graded rate on secured."
    }
   ]
  },
  {
   "t": "Age trap and two 10% tests",
   "at": 632,
   "b": [
    { "p": "Two 10% tests: Realisable security ≤10% at start (ab initio) = unsecured sub-standard (25%). Security eroding now below 10% = jumps straight to Loss (100%)."
    },
    { "p": "Example: ₹50 lakh loan with ₹4 lakh security from day one → ₹12.5 lakh. ₹40 lakh security falling to ₹4 lakh → ₹50 lakh."
    },
    { "p": "Doubtful clock: First 12 months as NPA are sub-standard; doubtful begins after month 12. ₹120 lakh NPA on 31 Mar 2025 (security ₹80 lakh) on 31 Dec 2026 = 9m in doubtful (D1): ₹40 + ₹20 = ₹60 lakh."
    }
   ]
  },
  {
   "t": "Fraud and wilful defaulters",
   "at": 907,
   "b": [
    { "p": "Fraud: 100% at once (offset financial collateral only), or spread over 4 quarters; crossing 31 Mar debits other reserves (never Sec 17(2) statutory reserve). Under ECL (from 1 Apr 2027), 4-quarter spread ends."
    },
    { "p": "Repeat wilful defaulter (≥₹25 lakh; Govt/FI nominee exempt; non-cooperative ended July 2024): 5% standard + accelerated NPA: Sub-std sec 15%/25%, unsec 25%/40% (no 20% infra relief); D1 sec 40%, D2+ 100% both parts."
    },
    { "p": "Large borrower (≥₹1,500 cr): 30d review; no plan in +180d → +20%; +365d from review start → +15% more (+35%, cap 100%)."
    }
   ]
  },
  {
   "t": "PCR, floating and buffers",
   "at": 1202,
   "b": [
    { "p": "PCR (Provisioning Coverage Ratio) = NPA provisions ÷ Gross NPAs × 100. Net NPA = Gross NPAs − NPA provisions."
    },
    { "p": "No RBI minimum PCR today (70% was a one-time target for 30 Sep 2010; surplus became the countercyclical buffer, usable in a downturn with RBI prior approval)."
    },
    { "p": "Floating provisions: voluntary, not loan-specific, used only in extraordinary events with Board + RBI prior approval, never written back to P&L; reduce Net NPA or count in Tier 2 (1.25% cap)."
    },
    { "trap": "Adding standard asset provisions into PCR or Net NPA. Standard provisions stay out of both."
    }
   ]
  },
  {
   "t": "Case 1: four Guntur accounts",
   "at": 1355,
   "b": [
    { "p": "31 Dec 2026 (₹ lakh): (1) Std Medium ₹50; (2) Unsecured ₹20, NPA 8m, repeat wilful; (3) ₹90, NPA since 31 Mar 2024, security ₹50; (4) Loss ₹10, salvage ₹1."
    },
    { "steps": [ [ "Account 1 (Std Medium)", "0.40% × 50 = ₹0.20 lakh (stays out of PCR)." ], [ "Account 2 (Accel Sub-std)", "Unsecured >6m: 40% × 20 = ₹8 lakh." ], [ "Account 3 (D2 split)", "21m in doubtful (D2): ₹40 (100%) + 40% × 50 (₹20) = ₹60 lakh." ], [ "Account 4 (Loss)", "Ignore salvage → ₹10 lakh." ] ]
    }
   ]
  },
  {
   "t": "Case 2: branch Net NPA & PCR",
   "at": 1475,
   "b": [
    { "p": "Three NPA accounts (₹20, ₹90, ₹10 lakh), provisions (₹8, ₹60, ₹10 lakh). Exclude ₹0.20 lakh standard provision."
    },
    { "calc": { "t": "Gross NPA", "keys": [ "20", "+", "90", "+", "10", "=" ], "a": "₹120 lakh" }
    },
    { "calc": { "t": "Total NPA provision", "keys": [ "8", "+", "60", "+", "10", "=" ], "a": "₹78 lakh" }
    },
    { "calc": { "t": "Net NPA", "keys": [ "120", "−", "78", "=" ], "a": "₹42 lakh" }
    },
    { "calc": { "t": "PCR", "keys": [ "78", "÷", "120", "×", "100", "=" ], "a": "65%" }
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1528,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Standard Medium Enterprise loan ₹30 crore, possible currency loss 25% of EBID. Total provision?", "Unsecured infra loan with escrow, repeat-wilful director, NPA 4 months. Rate?", "₹500 crore lent to a ₹1,800 crore borrower; no plan 365 days after review start. Extra provision?", "Standard CRE loan ₹50 crore, possible currency loss 40% of EBID. Total provision?", "Which reserve may never absorb a fraud’s unprovided part across 31 March?", "Loan NPA 20 months ago, balance ₹60 lakh, security ₹40 lakh. Band and provision?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1528,
   "b": [
    { "ask": [ "₹18 lakh. 0.40% + 20 bps = 0.60% of ₹30 crore.", "25%. Escrow’s 20% relief is lost under the accelerated table.", "₹175 crore. 20% (+180d) + 15% (+365d) = 35% of ₹500 crore.", "₹70 lakh. 1.00% CRE + 40 bps (>30 to 50% EBID) = 1.40% of ₹50 crore.", "Section 17(2) statutory reserve. Only other reserves may absorb it.", "D1; ₹30 lakh. 8m in doubtful: ₹20 lakh (100%) + ₹10 lakh (25% of ₹40 lakh)." ]
    },
    { "p": "Got one wrong? Revisit that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1677,
   "b": [
    { "p": "Cover the right side. Say each answer, then look."
    },
    { "gaps": [ [ "Small/Micro vs Medium?", "0.25% vs 0.40%" ], [ "CRE vs CRE residential?", "1.00% vs 0.75%" ], [ "UFCE >75% of EBID?", "+80 bps & +25% RW" ], [ "Sub-std sec / unsec / infra?", "15% / 25% / 20% (escrow)" ], [ "Doubtful secured rates?", "D1 25%, D2 40%, D3 100%" ], [ "Repeat wilful std & D1/D2?", "5% std; D1 40%, D2+ 100%" ], [ "Fraud 4-qtr reserve rule?", "Other reserves; never Sec 17(2)" ], [ "ECL start date?", "1 Apr 2027 (ends 4-qtr spread)" ], [ "PCR formula & floor?", "NPA prov ÷ gross NPA; no floor" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Guntur, first of April. Prakash opens Krishna Hardware's file: nineteen lakh rupees, newly marked an NPA, a non-performing asset, with stock as security. How much must South Bank set aside on day one?
[19] Hold your figure; today every healthy and bad loan in Prakash's files gets an exact rupee provision.
[26] First, last class's date check: an instalment due thirty-first May stays unpaid. When does it become SMA one, a special mention account, then SMA two, then NPA?
[48] Thirtieth June, SMA one. Thirtieth July, SMA two. Twenty-ninth August, NPA. Thirty, sixty, and ninety days, counted exactly.
[59] A provision is money set aside from profit for a loss the bank expects. It is charged to profit and loss, so profit falls.
[67] A reserve is different: profit kept back after profit is worked out. Provisions cover expected losses; reserves add strength.
[77] Today every loan gets its price, healthy or bad, and at the end we read a bank's coverage ratio.
## Opening · Prakash's next file
[84] Divya and Sahana stay at Guntur a second day. Prakash's next file: Ongole Granites, an illustrative company account.
[92] The term loan is one hundred twenty lakh, backed by factory land worth one eighty lakh. Every instalment came on time: fully standard.
[101] Then Sahana runs a routine check: one director's name appears twice on the List of Wilful Defaulters.
[108] Prakash says standard and fully secured, so zero point four zero per cent. Sahana suspects five. Write yours down; we settle it later.
## Chapter 1 · Standard asset provisions and UFCE
[120] Nothing is overdue, yet the rule still demands money set aside.
[125] Even a healthy loan needs a small cushion, called a general provision, because some good loans will go bad.
[131] It is worked out on the money actually lent, every standard loan the bank has, in India and abroad.
[138] Farm credit to agriculture, individual housing loans, and loans to Small and Micro Enterprises: zero point two five per cent.
[145] Watch the trap: what rate for a Medium Enterprise, zero point two five, or zero point four zero?
[154] Zero point four zero per cent. Only Small and Micro get zero point two five; Medium sits with all others.
[162] Personal loans, car loans and credit card dues have no special rate: zero point four zero while standard.
[168] These are minimums; a bank may keep more for a stressed sector.
[173] Commercial real estate, CRE, means loans for offices, shops, or malls built to rent out or sell. Rate: one per cent.
[181] A loan to a builder for flats to be sold is CRE residential housing. Rate: zero point seven five per cent.
[189] A teaser-rate home loan starts at a low rate for a few years, then resets higher. It carries two per cent.
[196] One year after the rate resets, if the loan is still standard, it drops to zero point four zero.
[202] Project loans whose funding was not yet fully tied up by first October twenty twenty-five follow a two-phase table.
[209] While the project is being built: one point two five per cent for CRE, one per cent for the rest.
[215] Once interest and principal repayments begin, the operational phase: one per cent for CRE, zero point seven five for CRE residential housing, and zero point four zero for non-CRE.
[228] And when RBI's calamity rules let a bank restructure a loan after a flood or drought, that loan carries five per cent extra, from July twenty twenty-six.
[238] Standard provisions sit in Schedule five, other liabilities and provisions, on the balance sheet. They never reduce the net NPA figure, the bad loans left after provisions.
[249] They also count as Tier two capital, the bank's second layer of strength, up to one point two five per cent of credit risk-weighted assets.
[258] Next, a second layer on some healthy loans. Some companies borrow in dollars but earn in rupees.
[264] If the rupee falls, the dollar loan costs more rupees to repay. The part not protected, UFCE, is unhedged foreign currency exposure.
[274] Protected means covered by a forward contract or other hedge, or by dollar income arriving in the same year, a natural hedge.
[282] The bank takes the worst one-year dollar-rupee swing of the last ten years, published by FEDAI, the Foreign Exchange Dealers' Association of India.
[291] That swing times UFCE is the possible loss. Compare it with EBID, earnings before interest and depreciation, every quarter.
[300] EBID itself is profit after tax, plus depreciation, plus interest on debt, plus lease rentals, if any.
[308] A basis point is one-hundredth of one per cent, so eighty basis points is zero point eight zero per cent.
[315] Four EBID bands, and each step adds twenty basis points. Up to fifteen per cent adds nothing. Above fifteen up to thirty per cent adds twenty basis points. Above thirty up to fifty adds forty. And above fifty up to seventy-five adds sixty basis points.
[332] Above seventy-five per cent, add eighty basis points and raise the borrower's risk weight by twenty-five percentage points.
[339] Risk weight is how heavily a loan counts when the bank works out its capital. Fifty becomes seventy-five.
[346] This EBID table has come more than once as a five-mark case.
[351] Two slips to avoid. Twenty basis points is zero point two zero per cent, not twenty per cent. And the add-on is charged on the borrower's whole loan with the bank, never on the possible loss.
[364] Smaller entities, owing banks up to fifty crore in all, that cannot give currency data may take a flat ten basis points.
[372] This charge is for healthy loans only; loans to Government, banks, individuals, and NPA accounts may be left out.
[380] Let us work one through. Bapatla Forgings has a standard general term loan of forty crore, with ten crore of unhedged foreign currency exposure, and the worst yearly swing of the last ten years is twelve per cent.
[393] Now just four numbers for EBID: profit after tax zero point eight zero crore, depreciation zero point five zero, interest on debt zero point four zero, and lease rentals zero point three zero. Pause if you want to add them: what is EBID?
[421] Two crore. Key in zero point eight zero, plus, zero point five zero, plus, zero point four zero, plus, zero point three zero, equals: two.
[432] Next: work out the possible loss, and what share of EBID is it?
[445] Ten, times, twelve, per cent: one point two zero crore. One point two zero, divide, two, times, one hundred: sixty per cent of EBID.
[455] Sixty per cent sits above fifty and up to seventy-five, so add sixty basis points. What is the total provision on the forty crore loan?
[472] Forty lakh. The normal rate, forty times zero point four zero per cent, is sixteen lakh. The add-on, forty times zero point six zero per cent, is twenty-four lakh. Sixteen plus twenty-four.
[485] Before Prakash closes the healthy files, three for you. First: a Medium Enterprise term loan, what rate?
[495] Second: a builder's flats loan, CRE residential housing?
[502] Third: a company whose possible currency loss is eighty per cent of EBID, which two charges apply?
[514] Medium, zero point four zero. Builder's flats, zero point seven five. Above seventy-five per cent, eighty basis points plus twenty-five points of risk weight.
[524] So every healthy loan takes its sector rate, plus an EBID currency add-on on the whole loan whenever the borrower has unhedged foreign exposure.
## Chapter 2 · Sub-standard, doubtful and loss
[533] Sahana tests herself on the way to the bad files. A family's plain home loan, standard: what rate?
[543] Zero point two five, unless it is a teaser loan at two per cent.
[547] A paddy loan is standard at zero point two five. Once the crop-season rule makes it NPA, it follows the same table as any loan.
[555] Once a loan turns NPA, two definitions decide the rate: security, and unsecured exposure.
[562] Security means something real the bank can sell, properly charged to it: land, building, stock. A guarantee, even a State Government's, is not security.
[573] Realisable value means what the security would actually fetch if sold today, not its book value.
[581] An unsecured exposure is one where realisable value at the start, ab initio, is not more than ten per cent of the loan.
[588] Sub-standard means NPA for up to twelve months. It takes fifteen per cent of the whole balance; security is ignored.
[597] ECGC cover is ignored too: export-credit insurance from the Export Credit Guarantee Corporation of India.
[604] So at this stage, security doesn't lower the provision. From doubtful onwards, it does.
[609] Back to Krishna Hardware. Nineteen lakh, sub-standard, stock as security. Key in nineteen, times, fifteen, per cent: two point eight five lakh.
[620] If the loan was unsecured from the start, add ten per cent more: twenty-five per cent in all.
[626] Credit card dues usually have no security at all, so a sub-standard card account takes twenty-five per cent.
[632] Careful: two ten per cent tests look alike. This one checks security at the start: ten per cent or less means unsecured.
[641] Last class's test looks at security now. If erosion leaves it below ten per cent of the loan, the NPA jumps straight to loss.
[649] Fifty lakh loan, four lakh security from day one: unsecured, so twelve point five lakh. Forty lakh security that fell to four: loss, fifty lakh.
[660] Infrastructure loans, like roads or power plants, get a lighter twenty per cent instead of twenty-five.
[666] Condition: their cash flows run through an escrow account, a locked account from which the bank, by law, is paid first.
[673] Now doubtful loans. It is tempting to take forty per cent of the whole balance straight away.
[679] Never do that. Split every doubtful loan in two. The part not covered by security takes one hundred per cent at once.
[688] Doubtful means twelve months in sub-standard. On the secured part, the rate grows with time in doubtful: D-one, up to one year, twenty-five per cent.
[699] D-two, one to three years, forty per cent. D-three, beyond three years, one hundred per cent even on the secured part.
[706] Full portfolio cases that mix standard, sub-standard, doubtful and loss come in paper after paper, so we do one today.
[714] Let us work one in full. Tenali Paper Mills owes eighty lakh, doubtful for two years, with security that would fetch fifty lakh.
[723] Step one, the unsecured part. Key in eighty, minus, fifty, equals: thirty lakh, provided in full.
[731] Step two: two years in doubtful is D-two. Key in fifty, times, forty, per cent: twenty lakh.
[739] Add them: thirty plus twenty is fifty lakh. The usual wrong answer is thirty-two lakh, forty per cent of eighty.
[746] Now the age trap. An NPA spends its first twelve months as sub-standard. Only then does the doubtful clock start.
[755] A loan turned NPA on thirty-first March twenty twenty-five. Balance one crore twenty lakh, security eighty lakh. What is the provision on thirty-first December twenty twenty-six?
[781] Doubtful from thirty-first March twenty twenty-six, so nine months in doubtful: D-one. One twenty minus eighty, forty, at one hundred per cent.
[790] Eighty times twenty-five per cent, twenty. Total sixty lakh. Twenty-one months as NPA tempts you to D-two and seventy-two lakh, which is wrong.
[800] Some recent provisioning questions come with no options at all, so type the exact figure, and check whether the question wants lakh or crore.
[809] Next, loss assets: loans where recovery is practically gone. Write them off, or if kept on the books, provide one hundred per cent.
[817] Mangalagiri Tools is a loss asset of twenty-four lakh, with two lakh salvage value. What is the provision?
[831] Twenty-four lakh. Salvage is ignored.
[834] One more step: interest suspense, interest charged but never received, is first removed from the balance. It is not a provision.
[842] Three before the wilful defaulters. First: an unsecured road loan with an escrow in place, sub-standard, what rate?
[853] Second: a D-one loan of sixty lakh with forty lakh security, how much provision?
[867] Third: a loan that turned NPA twenty months ago, which doubtful band?
[874] Twenty per cent. Thirty lakh: twenty unsecured plus ten secured.
[880] D-one: twelve months as sub-standard, then only eight months in doubtful.
[884] So sub-standard ignores security, doubtful splits secured from unsecured, and loss takes every rupee.
## Chapter 3 · Fraud, wilful defaulters and accelerated provisioning
[892] Prakash's last red file is a fraud. First, from the ladder: what makes a loan unsecured from the start?
[903] Security that would fetch ten per cent of the loan or less, at the start.
[907] When a fraud is found, the bank normally provides one hundred per cent at once. Only financial collateral, like pledged deposits, may be set off.
[916] Or the bank may spread it over up to four quarters. If that crosses thirty-first March, the unprovided part is debited to other reserves.
[924] Never the statutory reserve under section seventeen two of the Banking Regulation Act. Next year it is reversed and charged to profit.
[933] Back to Ongole Granites. A wilful defaulter is a borrower who defaults although it can pay.
[939] Or who diverts the loan money, sells the assets charged to the bank without its consent, or breaks a promise to bring in equity.
[946] A plain business loss is not wilful. The label applies from twenty-five lakh outstanding, and banks send the list to credit bureaus every month.
[955] The rule: a company whose director appears more than once on that list keeps five per cent on its standard loan. On Ongole's one hundred twenty lakh loan, that is six lakh.
[965] One exception: a director placed by the Government or a financial institution to rescue a company does not count.
[972] If such a company's loan turns NPA, the higher rates come sooner. That is accelerated provisioning.
[978] The accelerated table counts years as NPA: doubtful one is the second year as NPA. Same clock, seen from the start.
[986] The sub-standard years change too. A secured sub-standard loan stays at fifteen per cent for the first six months, then jumps to twenty-five per cent until the year ends.
[996] A loan unsecured from the start takes twenty-five per cent for the first six months, then forty per cent. Even an unsecured infrastructure loan with an escrow loses its twenty per cent and pays twenty-five.
[1007] Lock in the jump: on the secured part, doubtful one jumps from twenty-five to forty per cent, and from doubtful two, accelerated provisioning takes one hundred per cent on both parts.
[1019] Old questions also name non-cooperative borrowers in this table. RBI cancelled that category in July twenty twenty-four. So today think only of the repeat wilful defaulter.
[1029] This repeat-wilful-defaulter table has come up in four recent exams.
[1033] Some recall notes say doubtful one is one hundred per cent on the secured part. It is forty; one hundred per cent on both parts starts in doubtful two.
[1045] Older books tie this table to hiding SMA status from CRILC, the Central Repository of Information on Large Credits. Today, repeat wilful defaulters trigger it.
[1057] Hiding stress now draws whatever higher provision and penalty RBI decides. Answer by today's rule; if only the old trigger is offered, pick it.
[1067] Your turn. Suppose Ongole slips to doubtful one, balance one hundred lakh, security sixty lakh. Work out its accelerated provision.
[1091] Unsecured, forty lakh in full. Secured: sixty, times, forty, per cent, twenty-four lakh.
[1099] Total, sixty-four lakh: nine lakh more than a normal D-one loan.
[1104] One more add-on, only for borrowers owing fifteen hundred crore or more across lenders. After a default, lenders get thirty days to review the account.
[1114] Their rescue plan is a resolution plan. If it is not in place within one hundred eighty days after those thirty days, each bank adds twenty per cent.
[1123] If it is still not done a year after the review began, add fifteen per cent more: thirty-five per cent extra over the normal provision, never above one hundred.
[1134] RBI's new Expected Credit Loss rules, ECL, start on first April twenty twenty-seven. Your May or June paper follows the rules as they stood on thirty-first December twenty twenty-six, so you answer with today's percentages.
[1149] One change worth knowing: under ECL a fraud is provided in full at once; the four-quarter spread ends.
[1157] Two for you. First: Ongole's standard loan, director listed twice, what rate?
[1166] Second: when do the expected credit loss rules begin?
[1173] Five per cent on the standard loan, and first April twenty twenty-seven.
[1177] With repeat wilful defaulters, remember two jumps: five per cent while standard, and one hundred per cent on both parts by doubtful two.
## Chapter 4 · PCR, floating provisions and a mixed check
[1187] Divya steps back to the whole bank. First: which reserve may never absorb a fraud's unprovided part?
[1197] The statutory reserve under section seventeen two. Only other reserves may.
[1202] PCR, the provisioning coverage ratio, shows how much of its bad loans a bank has already covered.
[1208] It is NPA provisions divided by gross NPAs, the non-performing assets, times one hundred. Gross means before deducting any provision.
[1217] Some exam options still print seventy per cent as RBI's floor.
[1222] RBI sets no minimum today. Seventy per cent was a one-time target, for thirtieth September twenty ten.
[1229] PCR, and above all its denominator, is an old favourite of the paper setter.
[1235] The surplus above normal provisions, at that one-time target, became the countercyclical provisioning buffer: a cushion built in good years.
[1246] It may be used for specific NPA provisions only in a system-wide downturn, with RBI's prior approval. Floating provisions, which are extra cushions set aside voluntarily by the bank, also need the Board.
[1258] Floating provisions are tied to no single loan and used only in extraordinary events like a pandemic or a market crash.
[1265] That needs the Board's approval and RBI's prior permission; they are never written back to profit.
[1271] Until used, they reduce net NPA or count in Tier two, within the one point two five per cent cap.
[1278] Let us work out PCR. Gross NPAs four hundred crore, specific provisions two sixty crore, floating provisions not counted in Tier two, twenty crore, plus fifteen crore of standard provisions on the books.
[1293] Key in two sixty, plus, twenty, equals two eighty. Divide by four hundred, times one hundred: seventy per cent.
[1301] And net NPA is gross NPAs less those provisions: four hundred, minus, two eighty, one hundred twenty crore. Standard provisions enter neither figure.
[1312] The fifteen crore of standard provisions stays out; adding it is the commonest slip.
[1317] Mixed check from across the class. First: a CRE loan, standard, what rate?
[1326] Second: a sub-standard secured loan, what rate?
[1333] Third: may floating provisions be written back to profit and loss?
[1341] One per cent. Fifteen per cent. And no, never written back.
[1346] For PCR, keep it simple: NPA provisions divided by gross NPAs, standard provisions stay out, and RBI sets no minimum floor.
[1355] Now one full case, the kind the recent papers set. South Bank's Guntur branch, thirty-first December twenty twenty-six, figures in lakh.
[1365] Account one: a standard Medium Enterprise term loan of fifty lakh. Account two: an unsecured loan of twenty lakh, NPA for eight months, to a company whose director appears twice on the wilful defaulters' list.
[1379] Account three: an ordinary loan of ninety lakh, NPA since thirty-first March twenty twenty-four, security that would fetch fifty lakh. Account four: a loss asset of ten lakh, with a salvage value of one lakh.
[1394] Step one: what is the provision on account one?
[1402] Zero point two zero lakh. Medium Enterprise takes zero point four zero per cent: fifty, times, zero point four zero, per cent.
[1411] Step two: what is the provision on account two?
[1420] Eight lakh. Unsecured, sub-standard, past six months, under the accelerated table: forty per cent of twenty.
[1428] Step three: what is account three's asset class and provision? Stop the video here if you'd like to press the keys yourself.
[1450] Sixty lakh. Sub-standard ended on thirty-first March twenty twenty-five; twenty-one months in doubtful makes it D-two. Unsecured forty lakh in full, plus fifty times forty per cent, twenty lakh.
[1462] Step four: what is the provision on account four?
[1470] Ten lakh, in full. A loss asset ignores salvage value.
[1475] Step five: take those three NPA accounts, twenty, ninety, and ten lakh, with provisions of eight, sixty, and ten lakh. Pause the video to compute all four: find gross NPA, total NPA provision, net NPA, and PCR.
[1505] Gross NPA: twenty plus ninety plus ten is one hundred twenty lakh. Provisions: eight plus sixty plus ten is seventy-eight lakh. Net NPA: forty-two lakh. PCR: seventy-eight divided by one hundred twenty, times one hundred, is sixty-five per cent. Account one's standard provision stays out of all of it.
[1528] Five more now, shaped the way the exam shapes them. First, three statements. Statement one: an individual housing loan carries zero point two five per cent. Statement two: a teaser-rate home loan carries two per cent at the start. Statement three: a CRE residential housing loan carries one per cent. Which are correct?
[1557] One and two. CRE residential housing carries zero point seven five per cent; one per cent is ordinary CRE.
[1565] Two, the odd one out: among specific NPA provisions, floating provisions not counted in Tier two, and provisions on standard loans, which does not go into the top line of PCR?
[1582] Provisions on standard loans. They never enter PCR.
[1586] Third, no options: a standard Medium Enterprise loan of thirty crore, possible currency loss twenty-five per cent of EBID. Pause if you want to key it in: what is the total provision?
[1611] Eighteen lakh. Zero point four zero plus twenty basis points is zero point six zero per cent of thirty crore.
[1619] Four: an unsecured infrastructure loan with an escrow, to a company with a repeat-wilful-defaulter director, NPA for four months. What rate?
[1634] Twenty-five per cent. The escrow's twenty per cent is lost under the accelerated table.
[1639] Fifth, no options: South Bank has five hundred crore lent to a borrower who owes eighteen hundred crore across lenders. No plan is in place three hundred sixty-five days after the review period began. What is the extra provision?
[1669] One hundred seventy-five crore. Twenty per cent after the first hundred and eighty days, plus fifteen more: thirty-five per cent of five hundred.
## Close
[1677] The asset-quality branch has four new boxes. Name them for Sahana.
[1686] Provisions, UFCE, wilful defaulters, and PCR, all under asset quality.
[1693] One practice sum before next class: a fifty crore standard CRE loan, borrower's possible currency loss forty per cent of EBID. Work out the total provision and bring that figure next time.
[1705] Next class works a full NPA case with guarantee cover from ECGC or CGTMSE, the Credit Guarantee Fund Trust for Micro and Small Enterprises.
[1715] Hold one question until then: when a bad loan has both security and a guarantee, which comes off first?
[1722] Every loan carries its price tag, from a healthy home loan to a fraud. Next class, Divya opens a full case file, with guarantees in it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
