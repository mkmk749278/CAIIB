# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class D01 · 2027-01-01 21:09 IST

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
 "id": "D01",
 "title": "The bank’s balance sheet and P&L schedules",
 "line": "Map bank balance-sheet schedules, avoid placement traps, and compute net worth.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bank Balance Sheet & P&L", "arms": [ [ "Law & forms", [ "BR Act Sec 29: Form A & Form B", "No current/non-current split", "3 copies to RBI in 3m (+3m)" ] ], [ "Form A (Sch 1 to 12)", [ "1 to 5 Sources; 6 to 11 Uses", "Sch 12 below total (no adding)", "Bills for Collection unnumbered" ] ], [ "Placement traps", [ "Overdue FD -> Sch 3 Demand", "Refinance -> Sch 4 Borrowings", "Standard asset prov. -> Sch 5" ] ], [ "Form B & ratios", [ "Sch 13 to 16; Provisions outside 16", "ROA = Net profit ÷ Total assets", "Net worth drops revaluation" ] ] ] }
    }
   ]
  },
  {
   "t": "Banking Regulation Act rules",
   "at": 123,
   "b": [
    { "p": "Under **Sec 29** of the Banking Regulation Act, 1949, banks prepare **Form A** (Balance Sheet) and **Form B** (P&L) in the **Third Schedule** as on the last working day of **31 March** (Indian banks: all business; foreign banks: Indian branches). Form A has **no current/non-current split**."
    },
    { "head": [ "Rule", "Requirement" ], "row": [ [ "Amend Third Schedule", "**Central Government only**, via Official Gazette with >=3 months’ notice" ], [ "Signatures", "Indian bank: principal officer + >=3 directors (all if <=3). Foreign bank: manager/agent in India" ], [ "Audit (Sec 30)", "Qualified auditor; appoint/remove needs prior RBI approval" ], [ "Filing (Sec 31)", "**3 copies** to RBI within **3 months** (extendable up to 3 more months)" ] ]
    },
    { "p": "Banks still follow older **Accounting Standards** (Ind AS stays deferred)."
    }
   ]
  },
  {
   "t": "Form A: Sources (Schedules 1 to 5)",
   "at": 413,
   "b": [
    { "head": [ "Sch", "Head", "Key items" ], "row": [ [ "1", "Capital", "Paid-up capital + perpetual pref. shares (permanent, first loss, repaid last)" ], [ "2", "Reserves & Surplus", "Statutory Reserve (**>=25%** RBI vs 20% Sec 17 floor), Capital Reserve (no dividend), Share Premium (IFR scrapped 18 May 2026)" ], [ "3", "Deposits", "Demand (highest withdrawal risk), Savings, Term (India & abroad)" ], [ "4", "Borrowings", "RBI, banks, NABARD, EXIM Bank, abroad, Tier-2 bonds" ], [ "5", "Other Liabilities & Prov.", "Bills payable (DDs/pay orders), net credit inter-office, accrued interest not due, Standard Asset & tax provisions" ] ]
    }
   ]
  },
  {
   "t": "Form A: Uses (Schedules 6 to 12)",
   "at": 561,
   "b": [
    { "head": [ "Sch", "Head", "Key items" ], "row": [ [ "6", "Cash & RBI", "Cash in hand + CRR (3% NDTL, earns nothing) + buffer" ], [ "7", "Banks & Call/Short Notice", "Bank balances + lending <=14 days (Call overnight, Notice 2 to 14d; Term 15d to 1yr & reverse repo >14d -> Sch 9)" ], [ "8", "Investments", "G-Secs (18% SLR, repo-able), shares, debentures, subsidiaries" ], [ "9", "Advances", "Loans net of NPA (>90d) provisions; earns most, highest credit risk" ], [ "10 / 11", "Fixed / Other Assets", "Fixed earns nothing; Sch 11 has advance tax, net debit inter-office, non-banking assets (sell in **7 yrs**, Sec 9)" ], [ "12", "Contingent (below total)", "Guarantees, LCs, forwards, **DEA Fund** (unclaimed >10 yrs); **Bills for Collection** unnumbered below" ] ]
    },
    { "p": "Regulators limit balance-sheet growth via three norms: **capital, liquidity, and leverage**."
    }
   ]
  },
  {
   "t": "Net worth & balance-sheet total",
   "at": 474,
   "b": [
    { "p": "**Net worth (owned funds)** = Paid-up capital + Free reserves + Share premium + Profit balance − Accumulated losses − Intangible assets."
    },
    { "key": "Exclude Revaluation Reserve, Schedules 4 & 5, and everything below the total."
    },
    { "calc": { "t": "South Bank left shelf (₹ crore)", "keys": [ "500", "+", "1500", "+", "40000", "+", "3000", "+", "1000", "=" ], "a": "₹46,000 crore", "note": "₹9,000 crore guarantees sit in Sch 12 below the total and are never added." }
    },
    { "trap": "“Add guarantees to the balance-sheet total, and include revaluation reserve in net worth.” Wrong. Both stay out."
    }
   ]
  },
  {
   "t": "Six classic placement traps",
   "at": 825,
   "b": [
    { "head": [ "Tricky item", "Correct schedule (not the trap)" ], "row": [ [ "Overdue / matured FD", "**Sch 3 Demand Deposits** (not Sch 5)" ], [ "Accrued deposit interest not due", "**Sch 5 Other Liabilities** (not Sch 3; earned not received -> Sch 11)" ], [ "NABARD/EXIM refinance or RBI repo", "**Sch 4 Borrowings** (refinanced loans stay full in Sch 9)" ], [ "Standard Asset provisions", "**Sch 5** (never netted from Sch 9; Stage 1 & 2 ECL name starts 1 Apr 2027)" ], [ "Corporate debentures / bonds", "**Sch 8 Investments** (not Sch 9 Advances)" ], [ "Project rights/licences & card dues", "**Sch 9 Unsecured** (interest-bearing staff loans Sch 9; non-interest Sch 11)" ] ]
    },
    { "key": "Ignore branch shorthand; place every item by what it legally is."
    }
   ]
  },
  {
   "t": "Form B: Profit & Loss (Sch 13 to 16)",
   "at": 1070,
   "b": [
    { "head": [ "Sch", "Head", "Key items" ], "row": [ [ "13", "Interest Earned", "Interest/discount on advances, bond interest, RBI/interbank interest" ], [ "14", "Other Income", "Commission, brokerage, **escrow fees**, net profit on sale/revaluation of investments, forex profit" ], [ "15", "Interest Expended", "Interest on deposits, borrowings, refinance, broken-period interest paid to bond seller" ], [ "16", "Operating Expenses", "Staff, rent & **municipal tax**, publicity brochures (Advertisement), branch forms (Printing), depreciation (incl. leasehold & non-banking), audit fees, **DICGC premium** (Insurance; from Apr 2026 disclose timely payment)" ] ]
    },
    { "p": "Annual reports usually add Sch 17 (Accounting Policies) and Sch 18 (Notes to Accounts)."
    }
   ]
  },
  {
   "t": "Provisions & Contingencies trap",
   "at": 1179,
   "b": [
    { "p": "**Provisions and Contingencies** (for NPAs, NPIs, standard assets, and **income tax**) is its **own separate line outside Schedule 16**, deducted before net profit. Transfers to reserves happen only **after** net profit."
    },
    { "sides": [ [ "Schedule 16", "Municipal property tax", "Goes under Rent, Taxes and Lighting; publicity brochures go under Advertisement." ], [ "Provisions & Contingencies", "Income tax & NPA/NPI", "Never inside Sch 16; deducted separately before net profit." ] ]
    },
    { "trap": "“Income tax and NPA provisions sit inside Schedule 16 Operating Expenses.” Wrong. They sit on their own line outside Schedule 16."
    }
   ]
  },
  {
   "t": "Bank & borrower ratios",
   "at": 354,
   "b": [
    { "p": "**ROA** (Return on Assets) = Net Profit ÷ Total Assets (or average) × 100 (**never include Sch 12 guarantees**). For a bank’s own liquidity, real norms are **CRR, SLR, and LCR** (30-day stress)."
    },
    { "p": "Borrower ratios: **Current Ratio** = CA ÷ CL; **Liquid Ratio** = (CA − Stock − Prepaid) ÷ CL. **Interest Coverage** = PBIT ÷ Interest (60 ÷ 30 = **2×**; <1.5× worry, <1× cannot pay interest)."
    },
    { "calc": { "t": "Liquid ratio (CA 600, stock 150, prepaid 30, CL 300)", "keys": [ "600", "−", "180", "=", "÷", "300", "=" ], "a": "1.4", "note": "Current ratio = 600 ÷ 300 = 2." }
    },
    { "p": "Also know: **Going concern** (business continues for years) and **ERP** (Enterprise Resource Planning software)."
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 1413,
   "b": [
    { "p": "Coastal Bank (₹ cr): paid-up capital 800, share premium & free reserves 1,800, revaluation reserve 400, deposits 42,000, borrowings 4,000, other liabilities 1,000 (incl. 150 standard asset prov.), guarantees 6,500, intangibles 100. Uses: cash/RBI 2,500, banks 1,500, investments 13,000, fixed 1,000, other 2,000."
    },
    { "steps": [ [ "Balance-sheet total", "800 + 1,800 + 400 + 42,000 + 4,000 + 1,000 = **₹50,000 crore** (guarantees out; 150 already inside 1,000)." ], [ "Net worth", "800 + 1,800 − 100 = **₹2,500 crore** (revaluation reserve excluded)." ], [ "Advances (Sch 9)", "50,000 − (2,500 + 1,500 + 13,000 + 1,000 + 2,000) = **₹30,000 crore**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1544,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Net profit ₹450 crore, balance-sheet total ₹36,000 crore, guarantees ₹4,000 crore. Find Return on Assets (ROA).", "Godavari Bank: paid-up capital ₹600 cr, free reserves ₹1,400 cr, revaluation reserve ₹300 cr, accumulated losses ₹200 cr. Find its net worth.", "Where do a net debit inter-office balance and a non-interest-bearing staff loan sit on Form A?", "Where do bond interest earned and net profit on sale of bonds sit on Form B?", "Who holds the statutory power to amend the Third Schedule forms, and with how much notice?", "Within how many years must non-banking assets taken from a defaulting borrower be sold?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1544,
   "b": [
    { "ask": [ "**1.25%.** 450 ÷ 36,000 × 100 = 1.25%; Schedule 12 guarantees are never included.", "**₹1,800 crore.** 600 + 1,400 − 200 = 1,800; revaluation reserve stays out.", "**Schedule 11 Other Assets.** Both are asset-side items outside loans/investments.", "**Bond interest: Schedule 13. Sale profit: Schedule 14.** Interest Earned vs Other Income.", "**Central Government only**, by Official Gazette notice with at least **3 months’** notice.", "**7 years**, under Section 9 of the Banking Regulation Act." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1670,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Form A & Form B legal section?", "BR Act Sec 29 (Third Schedule)" ], [ "Audit & RBI filing sections?", "Sec 30 audit; Sec 31: 3 copies in 3m (+3m)" ], [ "Statutory Reserve RBI floor?", "At least 25% of net profit (Sec 17: 20%)" ], [ "Overdue FD & accrued interest?", "Overdue FD: Sch 3 Demand. Accrued: Sch 5" ], [ "NABARD refinance & debentures?", "Refinance: Sch 4. Debentures: Sch 8" ], [ "Standard asset prov. & card dues?", "Std prov.: Sch 5. Card dues: Sch 9 Unsecured" ], [ "Sch 12 & Bills for Collection?", "Both below total; Bills for Collection unnumbered" ], [ "Income tax vs municipal tax?", "Income tax: Provisions line. Municipal: Sch 16" ], [ "Three norms limiting growth?", "Capital, liquidity, and leverage" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] After closing at her South Bank branch in Bengaluru, Divya opens the bank's annual report with her new officer Sahana, who has never worked in a bank before. Sahana just celebrated a big fixed deposit at the counter, so Divya asks her two plain questions: where does the bank's money come from, and where does it go?
[25] First, a warm-up from last class on the foreign exchange risk reserve, FERR: a large importer, not a micro or small firm, buys one and a half million dollars at eighty-seven in late December. Pause if you want to key it in: what is the reserve?
[50] Two crore sixty-one lakh rupees, twenty per cent of the rupee value. After third December twenty twenty-six, size no longer matters; only micro and small firms escape.
[62] And one check from the treasury module: what is the Statutory Liquidity Ratio, SLR, today?
[73] Eighteen per cent of NDTL, net demand and time liabilities, mainly the deposits a bank owes the public.
[81] It is kept in cash, gold, or Government Securities not pledged anywhere. Hold that; it explains Schedule eight later.
[89] Today every balance-sheet item gets its schedule, and you will know why it sits there.
## Opening Branch Moment
[93] Plenty of officers call deposits assets. The branch celebrates every new fixed deposit, so it feels like something we own.
[102] Others agree deposits are liabilities, yet stumble on refinance: a bigger lender, like NABARD or EXIM Bank, lending the bank money against its loans.
[113] NABARD is the National Bank for Agriculture and Rural Development; EXIM Bank is the Export-Import Bank of India.
[120] Hold that thought; first the legal frame.
## Chapter 1 · The Law and the Forms (Third Schedule Map)
[123] Under Section twenty-nine of the Banking Regulation Act, nineteen forty-nine, every banking company prepares a balance sheet and a profit and loss account.
[132] Indian banks cover all their business, while foreign banks cover all business transacted through their Indian branches.
[139] Both are drawn up for the year ending thirty-first March, as on its last working day, in the Third Schedule forms.
[145] Quick JAIIB refresher: Form A is the Balance Sheet, and Form B is the Profit and Loss Account.
[153] Unlike a company's balance sheet, Form A has no split between current and non-current assets or liabilities.
[160] Who holds the statutory power to amend the Third Schedule forms?
[168] Only the Central Government, by a formal notice in its official journal, the Gazette, after at least three months' warning.
[176] Who must sign Form A and Form B before audit and publication?
[184] For an Indian bank, the chief executive, called the principal officer, and at least three directors, or all directors if three or fewer.
[193] For a foreign bank, the manager or agent of its principal office in India signs them.
[198] Under Section thirty, a qualified auditor audits them, and appointing or removing that auditor needs prior RBI approval.
[206] Under Section thirty-one, three copies go to RBI within three months of year-end, extendable up to three more months.
[215] Banks still follow the older Accounting Standards; Indian Accounting Standards, India's version of the global rules, stay deferred for banks till further notice.
[224] Let us walk through the whole schedule map in order, so you can picture every shelf in your head.
[230] Form A has twelve schedules: Schedules one to five are Sources of Funds, and Schedules six to eleven are Uses, also called Application of Funds.
[240] Earlier exams asked one schedule item at a time; recent papers give you match-the-following tables and full balance-sheet cases, so know every schedule cold.
[250] Below the total sits Schedule twelve, Contingent Liabilities, then Bills for Collection, with no schedule number.
[257] A contingent liability is a promise that becomes a debt only if something happens, like a guarantee the customer fails to honour.
[266] Bills for Collection are cheques and bills the bank collects for customers. The money is not the bank's, so it stays outside.
[273] Form B uses Schedules thirteen to sixteen: Interest Earned, Other Income, Interest Expended, and Operating Expenses.
[281] Then banks attach two more schedules: significant accounting policies, and notes to accounts. Most annual reports number them seventeen and eighteen.
[291] Before Divya moves on, two for you. Which schedule holds Contingent Liabilities, and what number does Bills for Collection carry?
[303] Contingent Liabilities is Schedule twelve, while Bills for Collection sits in summary below it with no schedule number.
[309] Second: within how many months must three copies of audited accounts reach RBI, and what is the maximum extension?
[321] Within three months from year-end, extendable by RBI by up to three further months under Section thirty-one.
[328] Before we open the schedules, keep the layout simple: Form A has twelve schedules, Form B has four, and Bills for Collection sits unnumbered below the total.
## Chapter 2 · Each Item and Why It Behaves So
[338] Sahana's first doubt, and yours: does Form A split current and non-current assets?
[349] No, the Third Schedule Form A has no current versus non-current split.
[354] Because Form A has no current versus non-current split, a company's current ratio, current assets over current liabilities, and liquid ratio, quick assets over current liabilities, are mainly for appraising a borrower. If an exam case still asks for them, just plug in the figures it gives. For a bank's own liquidity, the real norms are CRR, the Cash Reserve Ratio, SLR, and the liquidity coverage ratio, holding enough easy-to-sell assets for thirty days of stress.
[386] Quick assets are the ones that turn into cash soon. So take the current assets, and leave out the stock and the prepaid expenses. A trader has current assets of six hundred, with stock one hundred fifty and prepaid thirty. Current liabilities are three hundred. The current ratio is two. For the liquid ratio, six hundred minus one hundred eighty is four hundred twenty, divided by three hundred: one point four.
[413] Now we answer Divya's question with two shelves, Sources left, Uses right. They always balance: every rupee raised sits in some asset.
[422] On the left shelf, Schedule one is Capital: the owners' paid-up money, plus some special preference shares that never mature.
[431] Capital is permanent, absorbs losses first, and stands last in line for repayment if a bank is closed down.
[438] Schedule two is Reserves and Surplus: profits kept back over the years. Statutory Reserve is the share the law makes banks keep.
[448] Capital Reserve holds gains like a property revaluation, never paid out as dividend; Share Premium is what investors paid above a share's face value.
[457] Watch two Reserve rules. Section seventeen sets a twenty per cent floor, but RBI mandates twenty-five per cent for commercial banks.
[465] Also, RBI scrapped the Investment Fluctuation Reserve, a cushion against falling bond prices, on eighteen May twenty twenty-six.
[474] Put capital and the free reserves together and you get the bank's net worth, also called owned funds: paid-up capital, free reserves, share premium and any profit balance, minus accumulated losses and intangible assets.
[488] A revaluation reserve stays out. So does anything in Schedules four and five, and anything below the total. This net worth sum is a regular in recent papers, once as a five-mark case.
[501] Schedule three is Deposits: Demand, Savings Bank, and Term Deposits, split by India and outside India.
[508] Your fixed deposit is your asset, because the bank owes you. For the bank, the same money is a liability: it must pay it back.
[516] Demand deposits can be withdrawn any day, so they carry the most withdrawal risk.
[522] Schedule four is Borrowings: from RBI, other banks, NABARD and EXIM Bank, from abroad, and long-term bonds that count as second-layer capital.
[532] Schedule five is Other Liabilities and Provisions. Bills payable are drafts and pay orders issued but not yet cashed.
[542] Inter-office adjustments are money in transit between the bank's own branches. Accrued interest is interest earned by depositors and lenders, not yet due.
[552] Standard asset provisions are a small cushion kept even on good loans. And provision for tax also sits here.
[561] Now the right shelf, Uses of Funds. Schedule six is cash in hand and balances with RBI.
[569] That includes CRR, the Cash Reserve Ratio, currently three per cent of NDTL kept with RBI, earning nothing, and any balance above it is a ready buffer.
[579] Schedule seven is Balances with Banks, our accounts with other banks, plus Money at Call and Short Notice: lending for up to fourteen days.
[588] Past fourteen days, such lending leaves the call money line. A reverse repo, a short loan against bonds, with a bank for over fourteen days,
[597] is shown under Advances, in Schedule nine.
[600] From our money market class: Call Money is overnight, Notice Money is two to fourteen days, Term Money is fifteen days to one year.
[609] Schedule eight is Investments: Government Securities, other approved securities, shares, debentures and bonds, subsidiaries, and others.
[619] Government Securities dominate Schedule eight because of the eighteen per cent SLR, and because they can be pledged in a repo, meaning short-term cash borrowing against bonds, for quick cash.
[631] Schedule nine is Advances, the loans, shown after deducting provisions for NPAs, non-performing assets: loans unpaid for over ninety days.
[640] Schedule ten is Fixed Assets. Schedule eleven is Other Assets, like advance tax, and non-banking assets: property taken over from a defaulting borrower.
[652] Fixed assets earn nothing, and non-banking assets must be sold within seven years under Section nine.
[658] Below sits the dotted shelf, Schedule twelve: guarantees, letters of credit, forward contracts, and deposits handed to the DEA Fund.
[668] That is the Depositor Education and Awareness Fund. Deposits unclaimed for ten years go there, and the bank still owes the customer if they return.
[677] They sit off the balance sheet pending a future event, yet as we saw in credit risk, they still require capital.
[685] Sahana tries two on her own. Which asset earns nothing on the money RBI requires, and which earns the most?
[696] Schedule six, cash and CRR balances, earns nothing, while Schedule nine, Advances, earns the most and carries the most credit risk.
[706] Second: what separates Call Money, Notice Money, and Term Money?
[715] The period: Call is overnight, Notice is two to fourteen days, and Term is over fourteen days up to one year.
[723] That is both sides of Form A: Sources on the left, Uses on the right, and Schedule twelve sitting outside the total.
[731] And one line on growth: regulators limit how fast a balance sheet can grow through three norms, capital, liquidity and leverage. You already met each of them properly in Module B.
[743] Sahana adds up South Bank's left shelf, in crore rupees: capital five hundred, reserves fifteen hundred, deposits forty thousand.
[752] Borrowings three thousand, other liabilities one thousand. Guarantees outstanding: nine thousand. What is the balance-sheet total? Stop the video here if you'd like to press the keys yourself.
[775] Forty-six thousand crore. The guarantees sit on the dotted shelf, below the total, so they are never added.
[781] Check the right shelf: cash and RBI two thousand, banks fifteen hundred, investments twelve thousand, advances twenty-eight thousand, fixed eight hundred, other seventeen hundred.
[802] Add those six and you get the exact same forty-six thousand crore: both shelves balance.
## Chapter 3 · Placement Traps
[808] Before the traps, one number from the reserves shelf: what share of net profit must go to Statutory Reserve?
[819] At least twenty-five per cent under RBI directions, above the twenty per cent floor in Section seventeen.
[825] Now let us test six classic placement traps. First: a customer's fixed deposit matured last month and remains unpaid.
[837] The tempting answer is Schedule five, Other Liabilities. It is wrong.
[842] Matured or overdue term deposits stay in Schedule three Deposits, reclassified under Demand Deposits because they are payable on demand.
[851] Second trap: interest accrued on term deposits that is not yet due. Does it sit in Schedule three?
[861] No. Accrued interest not yet due sits under Schedule five Other Liabilities, excluded from Deposits.
[870] Now the mirror image. Interest the bank has earned on loans or bonds but not yet received is an asset, in Schedule eleven.
[879] Third trap: refinance from NABARD or EXIM Bank, or RBI repo borrowing. Where does it go?
[889] Always under Schedule four Borrowings, never Deposits, while the loans it refinanced stay at their full amount in Schedule nine, never reduced.
[898] Fourth trap: bills payable like demand drafts, net credit inter-office adjustments, and Standard Asset provisions.
[909] All three sit in Schedule five Other Liabilities; Standard Asset provisions are never netted from Schedule nine Advances.
[917] Inter-office entries are netted: after all branches' entries cancel out, one balance is left.
[922] If the books owe money, that net credit is a liability here. If money is due, that net debit is an asset in Schedule eleven.
[931] Now a change that is issued but not in force on your cut-off date. From first April twenty twenty-seven, the new Expected Credit Loss rules rename that line as provisions for loans in Stages one and two.
[945] Stage one is a healthy loan; stage two shows early stress. A May or June twenty twenty-seven paper goes by the rules of thirty-first December twenty twenty-six, so answer with today's name.
[958] Fifth trap: the bank buys corporate debentures. Many officers put them in Advances because they fund a company.
[968] Wrong. Corporate debentures and bonds always sit in Schedule eight Investments, never Schedule nine Advances.
[975] Sixth trap: Schedule nine splits advances by security: tangible assets you can touch, a bank or government guarantee, or unsecured.
[985] If an infrastructure borrower pledges project rights or licences, is that loan secured or unsecured?
[995] Unsecured. Rights, licences, and authorisations are not tangible security, so they sit under Unsecured in Schedule nine.
[1004] Also watch staff loans: interest-bearing staff loans sit in Schedule nine, while non-interest-bearing staff loans sit in Schedule eleven.
[1012] And credit card dues: what a cardholder owes the bank is a loan, so it sits in Schedule nine Advances, as unsecured, never in Other Assets. Which instrument counts as a loan or advance was asked in June twenty twenty-three.
[1027] Your turn before we open the profit account. Where do an overdue fixed deposit and NABARD refinance go?
[1039] Overdue fixed deposit goes to Schedule three Demand Deposits, and NABARD refinance goes to Schedule four Borrowings.
[1046] Second: where do corporate debentures and a net debit inter-office balance go?
[1057] Corporate debentures go to Schedule eight Investments, and net debit inter-office adjustments go to Schedule eleven Other Assets.
[1065] Don't go by branch shorthand, always ask what the item legally is.
## Chapter 4 · The P&L Heads Drill (Form B)
[1070] Divya turns to the profit account. First: where did standard asset provisions sit on Form A?
[1080] Under Schedule five Other Liabilities and Provisions, never netted against Schedule nine Advances.
[1086] Provisions confuse everyone, so slowly. A provision is money set aside today for a loss that may come.
[1094] Bad-loan provisions are subtracted inside Schedule nine. Standard asset provisions sit as a liability in Schedule five.
[1102] And every year's charge for both goes in the profit account's own line, Provisions and Contingencies.
[1109] Open Form B, the Profit and Loss Account: two income schedules, two expense schedules, and one separate provisions line.
[1117] Schedule thirteen is Interest Earned: interest and discount on advances, investment income, and interest on RBI or interbank funds.
[1126] Schedule fourteen is Other Income: commission and brokerage, net profit on investment sale or revaluation, forex profit, and miscellaneous income.
[1135] Careful: interest earned on bonds is Schedule thirteen. Profit from selling or revaluing those bonds is Schedule fourteen.
[1143] And a fee you may not expect: escrow. Two people make a deal, the bank holds the money in between, and it pays only when the agreed condition is met. For that work the bank earns a fee, without giving any loan.
[1157] Schedule fifteen is Interest Expended: on deposits, borrowings and refinance. Even interest paid to a bond's seller for days since its last coupon goes here.
[1168] Schedule sixteen is Operating Expenses: staff costs, rent and municipal taxes, printing, advertisement, depreciation, audit fees, and insurance.
[1179] Here is the biggest profit-account trap: putting Provisions and Contingencies inside Schedule sixteen, Operating Expenses.
[1187] No. Provisions and Contingencies, for NPAs, NPIs, meaning non-performing investments or bonds that stopped paying, and income tax, is its own line, outside Schedule sixteen.
[1200] It is still an expense, deducted before we reach net profit. Transfers to reserves come only after net profit.
[1207] Now five quick ones; say the schedule aloud. One: the premium paid to DICGC, the Deposit Insurance and Credit Guarantee Corporation.
[1221] Schedule sixteen, under Insurance. From April twenty twenty-six, the annual report must also say whether the premium was paid on time.
[1230] Item two: depreciation on bank buildings, including leasehold properties and non-banking assets.
[1241] Schedule sixteen Operating Expenses under Depreciation on bank's property.
[1246] Item three: net profit on sale of investments and net profit on revaluation of investments.
[1257] Schedule fourteen Other Income, whereas provision for non-performing investments goes to Provisions and Contingencies.
[1264] Item four: printing publicity brochures, versus printing regular branch forms.
[1274] Both sit in Schedule sixteen, but publicity printing goes under Advertisement, while regular forms go under Printing and Stationery.
[1282] Item five: provision for income tax, versus municipal property tax on a branch building.
[1293] Municipal tax goes under Schedule sixteen Rent, Taxes and Lighting, while income tax goes to Provisions and Contingencies.
[1301] Never forget this on Form B: Provisions and Contingencies sit outside Schedule sixteen and are deducted separately before net profit.
[1310] One ratio joins the two forms: return on assets, net profit divided by total assets, or the year's average if the question gives it, times one hundred. It sets the year's profit against the book value of the assets that earned it.
[1325] Take only the balance-sheet total; guarantees in Schedule twelve sit below it and never go into the sum. July twenty twenty-four asked this twice, as the ratio that adjusts profit for the book value of assets.
[1338] A bank reads its borrowers' accounts too, so take three words from that side. Interest coverage: how many times can the profit pay the interest? It is profit before interest and tax, divided by the interest. A company earns sixty crore and pays thirty in interest. How many times?
[1361] Two times. Below one and a half, bankers start to worry. Below one, the profit does not even pay the interest.
[1369] Going concern: we write the accounts as if the company will go on working for years, and not close down. And one word that turns up beside company accounts: ERP, enterprise resource planning, one software for the whole company, its money, its people and its stock.
## Close
[1386] Mixed check across the lesson: name the exact schedule for an overdue fixed deposit, a corporate debenture, and the DICGC premium.
[1402] Overdue fixed deposit is Schedule three, Demand Deposits; corporate debenture is Schedule eight, Investments; and the DICGC premium is Schedule sixteen.
[1413] Now a full case, the kind the December papers set. Coastal Bank, all figures in crore rupees. Paid-up capital eight hundred, share premium and free reserves eighteen hundred, revaluation reserve four hundred.
[1428] Deposits forty-two thousand, borrowings four thousand, other liabilities and provisions one thousand, and that thousand already includes a hundred and fifty of standard asset provisions. Guarantees outstanding: sixty-five hundred. Intangible assets inside Other Assets: one hundred.
[1446] Step one: what is Coastal Bank's balance-sheet total?
[1464] Fifty thousand crore. Eight hundred, plus eighteen hundred, plus four hundred, plus forty-two thousand, plus four thousand, plus one thousand. The guarantees stay below the total, and the standard asset provision is already inside the one thousand, so it is not added again.
[1480] Step two: what is Coastal Bank's net worth?
[1491] Twenty-five hundred crore. Eight hundred plus eighteen hundred, minus the hundred of intangibles. The revaluation reserve stays out.
[1499] Step three: on the right shelf, cash and RBI twenty-five hundred, banks fifteen hundred, investments thirteen thousand, fixed assets one thousand, other assets two thousand. Add those five up and subtract from the fifty-thousand-crore total: what are the advances?
[1531] Thirty thousand crore. The five known shelves add to twenty thousand; fifty thousand minus twenty thousand leaves thirty thousand in Schedule nine.
[1539] Before the map, five quick questions in the forms the recent papers use.
[1544] First: which ratio sets profit against the book value of a bank's assets, and which three norms limit balance-sheet growth?
[1557] Return on assets; and capital, liquidity and leverage.
[1562] Second, match two items to their place: credit card dues a customer has run up, and a guarantee the bank has given for a customer.
[1575] Credit card dues are advances in Schedule nine, unsecured. The guarantee sits below the total, in Schedule twelve.
[1583] Third, spot the false statement among these three. Form A has no current versus non-current split. Schedule twelve sits below the total. Schedule twelve items are added to the balance-sheet total. Which one is false?
[1602] The third. Schedule twelve sits below the total and is never added.
[1607] Fourth, no options: net profit four hundred and fifty crore, balance-sheet total thirty-six thousand crore, guarantees four thousand crore. What is the return on assets?
[1631] One point two five per cent. Four fifty, divide, thirty-six thousand, multiply, one hundred. The guarantees play no part.
[1640] Fifth: Godavari Bank has paid-up capital six hundred, free reserves fourteen hundred, revaluation reserve three hundred, and accumulated losses two hundred, in crore. What is its net worth?
[1661] Eighteen hundred crore. Six hundred plus fourteen hundred, minus the two hundred of losses; the revaluation reserve stays out.
[1670] Three big things today. Can you name them before I do?
[1678] First, Form A and Form B under Section twenty-nine; second, the twelve balance-sheet schedules; third, the profit-account heads.
[1688] Before next time, sketch both shelves and the profit account with every schedule number, then mark NABARD refinance, standard asset provisions, and the income tax provision.
[1699] And one question to carry into next class: when deposits are short-term and loans are long-term, how does a bank manage that mismatch?
[1708] That is a bank's balance sheet and profit account, shelf by shelf. Keep your sketch handy: next class, Divya asks how a bank lives with short deposits and long loans.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
