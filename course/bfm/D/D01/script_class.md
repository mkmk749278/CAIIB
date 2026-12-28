# D01 · "The bank's balance sheet and P&L" · CLASS EDITION (script c4, locked, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_D.md`, all fixes applied. **LOCKED (craft).**
* Status: **c4 locked (13 Dec 2026, batch 9)**: strict Gemini listen-and-adjust → 9/9 (`gemini_edits_batch9.md`), every edit checked; content review `course/bfm/_batches/review_batch9.md` 0 H / 0 M / 1 L fixed. Previous version kept as `script_class_c3.md`. Earlier: c3 locked, 2026-12-07 (review_c2 ADOPT WITH FIXES: M1 Sch 7 = balances with banks + call / short notice ≤ 14 days, M2 net credit / debit inter-office explained, lows applied, N014 cut). Earlier: c2, 2026-12-07 (c1 Gemini draft 2026-11-24; review_c1 ADOPT WITH FIXES, all H/M fixed: plain words + confusion points, warm-up answers C09b homework, story to South Bank (Divya, Sahana), new greeting/goodbye, rule card, s. 29 "last working day", Sch 17/18, 46,000 add-up, sameness lines, accrued interest / reverse repo / Bills for Collection placements).
- **pq9 (2026-12-14) LOCKED: past-question pass, batch 9** (Gemini audit + edits checked by Claude; `course/bfm/_batches/review_pastq9.md` 0 H / 5 M / 13 L fixed).
* Plan: course/bfm/D/plans_D.md §D01 (v4 split: D01 = D1.1; D1.2, D1.3, C7 move to D01b; all 6 v3 additions covered). Course order v4: C09b → D01 → D01b → D02.
* Syllabus: D1.1 (Components of a bank's balance sheet — Third Schedule Form A and Form B, Schedules 1–16, behaviour of each item, placement traps, P&L heads drill, call/notice/term money tenors, contingent liabilities).
* Facts: D01_fact_sheet, rows cited as [F1]–[F40]. Sums: D01_numericals (no exam numericals per plan; illustrative identity and P&L verification sums checked two ways in Python Decimal). Practice: D01_practice. Map nodes: D01_map_nodes.
* Rule version (opening card): "BR Act 1949 ss. 9, 17, 26A, 29–31 & Third Schedule · RBI Financial Statements Directions 2025 (updated 1 Jul 2026; IFR deleted 18 May 2026; ECL presentation from 1 Apr 2027: issued, coming) · RBI Call, Notice & Term Money Directions 2026 (30 Nov 2026) · CRR & SLR Directions 2025 (as amended 27 Nov 2026) · as at 31 Dec 2026". IRACP and Investment Portfolio citations stay in the fact sheet.
* Greeting / goodbye (new, checked against greetings.md): greeting "Hello everyone, and welcome to Module D. The fresh module I promised is here, and we begin with a bank's own accounts." (picks up C09b's goodbye); goodbye "That is a bank's balance sheet and profit account, shelf by shelf. Keep your sketch close; Divya has a harder question waiting."
* Story: South Bank (illustrative; Module C's bank, where Meera deals and Farhan watches risk). Divya manages a Bengaluru branch and opens the annual report after closing; her new officer Sahana, who has never worked in a bank, asks where the money comes from and goes. All names and figures illustrative. D01b continues Divya.
* Confusion points (spoon-fed): (a) a deposit is the customer's asset but the bank's liability (N011, N047); (b) the three homes of provisions: NPA provisions netted in Sch 9, standard asset provisions in Sch 5, yearly charge in P&L Provisions and Contingencies (N091a–c, N098); (c) interest accrued but not due: on deposits Sch 5, on loans / bonds Sch 11 (N073, N073a); (d) past 14 days, lending at call / short notice leaves Sch 7 (reverse repo > 14 days → Sch 9); deposits kept with other banks stay in Sch 7 (N053–N053b); (e) contingent liabilities and Bills for Collection are never added to the total (N030a–b, N066a–d).
* JAIIB prerequisite: AFM final accounts of banking companies (Form A and Form B). Refresher: both forms shown together on one screen in Chapter 1.
* Holds: recall and check questions 3–5 s; placement and P&L drill beats 4–5 s; blank mind map 5 s.
* Say it right: short forms are written hyphenated in the script (N-D-T-L, C-R-R, S-L-R, N-P-A, N-P-I, D-I-C-G-C, D-E-A); say_it_right.py writes them plain for the voice. Word readings: NABARD "na-BARD", EXIM "EK-sim", "Form A", "Form B".
* Not in this video: ALM, ALCO, treasury execution and Funds Transfer Pricing (next class); IRACP NPA ageing and provisioning percentages (later in Module D); Basel III capital and off-balance-sheet CCFs (Module B); LCR and NSFR (Module B); contents of Schedules 17 / 18 (Notes items are tested elsewhere).
* Length: 2,537 spoken words across 137 lines ÷ 140 wpm + 106 s of holds ≈ 19.9 min (max 25 words a line; 0 spoken digits or lesson codes). N007 and N014 cut at c3 for length.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Stable picture: two shelves (Sources / Capital & Liabilities left; Uses / Assets right) plus a dotted shelf below for Contingent Liabilities.


---

## Warm-up

N001 · After closing at her South Bank branch in Bengaluru, Divya opens the bank's annual report with her new officer Sahana, who has never worked in a bank before. Sahana just celebrated a big fixed deposit at the counter, so Divya asks her two plain questions: where does the bank's money come from, and where does it go?
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "The Bank's Balance Sheet and P&L" · H: 4 s


N002 · First, a warm-up from last class on the foreign exchange risk reserve, FERR: a large importer, not a micro or small firm, buys one and a half million dollars at eighty-seven in late December. Pause if you want to key it in: what is the reserve?
> 1 S: homework card "USD 1.5 m @ 87, booked late Dec 2026, not an MSE · FERR?" · H: 8 s

N002a · Two crore sixty-one lakh rupees, twenty per cent of the rupee value. After third December twenty twenty-six, size no longer matters; only micro and small firms escape.
> 1 N: "1500000 × 87 = 130500000 × 20 % = 26100000 → ₹2,61,00,000 · check 1500000 × 20 % = 300000 × 87 = 26100000 ✓ · booked after 3 Dec 2026, not MSE → FERR any size"


N003 · And one check from the treasury module: what is the Statutory Liquidity Ratio, SLR, today?
> 1 S: recall card "SLR today?" · H: 4 s


N004 · Eighteen per cent of NDTL, net demand and time liabilities, mainly the deposits a bank owes the public.
> 1 N: "SLR = 18 % of NDTL ✓" [F21]

N004a · It is kept in cash, gold, or Government Securities not pledged anywhere. Hold that; it explains Schedule eight later.
> 1 N: "cash · gold · unencumbered approved securities" [F21]


N008 · By the end, no balance-sheet item will fool you: you will know its schedule and why it sits there.
> 1 N: goal bar "Law & Forms → Item Behaviour → Traps → P&L Drill"

## Opening Branch Moment


N011 · Plenty of officers call deposits assets. The branch celebrates every new fixed deposit, so it feels like something we own.
> 1 C: thought bubble A "Deposits = Assets?"


N012 · Others agree deposits are liabilities, yet stumble on refinance: a bigger lender, like NABARD or EXIM Bank, lending the bank money against its loans.
> 1 C: thought bubble B "Deposits = liabilities, but where does refinance go?"

N012a · NABARD is the National Bank for Agriculture and Rural Development; EXIM Bank is the Export-Import Bank of India.
> 1 C: "Refinance = a loan to the bank, against loans it already gave"


N013 · Hold that thought; first the legal frame.
> 1 S: two empty shelves appearing on screen + dotted shelf below

## Chapter 1 · The Law and the Forms (Third Schedule Map)


N015 · Under Section twenty-nine of the Banking Regulation Act, nineteen forty-nine, every banking company prepares a balance sheet and a profit and loss account.
> 1 N: "BR Act 1949 s. 29 → mandatory Balance Sheet & P&L" [F1]


N016 · Indian banks cover all their business, while foreign banks cover all business transacted through their Indian branches.
> 1 N: "Indian banks: all business · Foreign banks: Indian branches" [F1]


N017 · Both are drawn up for the year ending thirty-first March, as on its last working day, in the Third Schedule forms.
> 1 N: "Year ends 31 March · prepared as on the last working day · Third Schedule" [F2] · M: node "Form A/B"


N018 · Quick JAIIB refresher: Form A is the Balance Sheet, and Form B is the Profit and Loss Account.
> 1 S: one-screen map showing Form A (left) and Form B (right) [F2]


N019 · Unlike a company's balance sheet, Form A has no split between current and non-current assets or liabilities.
> 1 C: contrast card "Companies Act: Current/Non-Current vs BR Act Form A: No split" [F7]


N020 · Who holds the statutory power to amend the Third Schedule forms?
> 1 S: question card "Who amends the Third Schedule?" · H: 4 s


N021 · Only the Central Government, by a formal notice in its official journal, the Gazette, after at least three months' warning.
> 1 N: "Amended by Central Govt · ≥ 3 months' notice" [F3]


N022 · Who must sign Form A and Form B before audit and publication?
> 1 S: question card "Who signs the accounts?" · H: 4 s


N023 · For an Indian bank, the chief executive, called the principal officer, and at least three directors, or all directors if three or fewer.
> 1 N: "Indian bank: Principal Officer + ≥ 3 directors (or all if ≤ 3)" [F4]


N024 · For a foreign bank, the manager or agent of its principal office in India signs them.
> 1 N: "Foreign bank: Manager/Agent of principal office in India" [F4]


N025 · Under Section thirty, a qualified auditor audits them, and appointing or removing that auditor needs prior RBI approval.
> 1 N: "s. 30 Audit: prior RBI approval to appoint/remove" [F5]


N026 · Under Section thirty-one, three copies go to RBI within three months of year-end, extendable up to three more months.
> 1 N: "s. 31: 3 copies to RBI within 3 months (+3 mo max ext.)" [F6]


N027 · Banks still follow the older Accounting Standards; Indian Accounting Standards, India's version of the global rules, stay deferred for banks till further notice.
> 1 N: "Companies AS Rules apply · Ind AS deferred" [F8]


N028 · Let us walk through the whole schedule map in order, so you can picture every shelf in your head.
> 1 S: full one-screen map of Schedules 1–16 + 17 / 18 [F10]


N029 · Form A has twelve schedules: Schedules one to five are Sources of Funds, and Schedules six to eleven are Uses, also called Application of Funds.
> 1 N: "Sch 1–5: Capital & Liabilities · Sch 6–11: Assets" [F10] · B: box around 1–5 and 6–11

N029a · Earlier exams asked one schedule item at a time; recent papers give you match-the-following tables and full balance-sheet cases, so know every schedule cold.
> 1 C: card "Sources vs Application: Dec 2023 one-liners → Dec 2026 match tables + cases"


N030 · Below the total sits Schedule twelve, Contingent Liabilities, then Bills for Collection, with no schedule number.
> 1 N: "Below total: Sch 12 Contingent Liabilities · Bills for Collection (no Sch #)" [F10, F25]

N030a · A contingent liability is a promise that becomes a debt only if something happens, like a guarantee the customer fails to honour.
> 1 G: glow on "only if" · N: "Contingent = may become a debt"

N030b · Bills for Collection are cheques and bills the bank collects for customers. The money is not the bank's, so it stays outside.
> 1 N: "Bills for Collection: not the bank's money · not a contingent liability · never added"


N031 · Form B uses Schedules thirteen to sixteen: Interest Earned, Other Income, Interest Expended, and Operating Expenses.
> 1 N: "Form B: Sch 13 Int Earned · 14 Other Inc · 15 Int Exp · 16 OpEx" [F33–F36]

N031a · Then banks attach two more schedules: significant accounting policies, and notes to accounts. Most annual reports number them seventeen and eighteen.
> 1 N: "FSD25 para 9: accounting policies + Notes to Accounts = separate schedules (usually Sch 17, Sch 18)" [F10a]


N032 · Before Divya moves on, two for you. Which schedule holds Contingent Liabilities, and what number does Bills for Collection carry?
> 1 S: Pause Check 1 (Q1) · H: 4 s


N033 · Contingent Liabilities is Schedule twelve, while Bills for Collection sits in summary below it with no schedule number.
> 1 N: "Q1: Sch 12; Bills for Collection has no schedule ✓" [F25]


N034 · Second: within how many months must three copies of audited accounts reach RBI, and what is the maximum extension?
> 1 S: Pause Check 1 (Q2) · H: 4 s


N035 · Within three months from year-end, extendable by RBI by up to three further months under Section thirty-one.
> 1 N: "Q2: 3 months + up to 3 months extension ✓" [F6]


N036 · Before we open the schedules, keep the layout simple: Form A has twelve schedules, Form B has four, and Bills for Collection sits unnumbered below the total.
> 1 C: takeaway bar "s. 29 → Form A (Sch 1–12) · Form B (Sch 13–16) · + Sch 17 / 18" [F1, F10]

## Chapter 2 · Each Item and Why It Behaves So

N037 · Sahana's first doubt, and yours: does Form A split current and non-current assets?
> 1 S: Chapter 2 title "Each Item and Why It Behaves So" · H: 4 s


N038 · No, the Third Schedule Form A has no current versus non-current split.
> 1 N: "No current/non-current split ✓" [F7]

N038a · Because Form A has no current versus non-current split, a company's current ratio, current assets over current liabilities, and liquid ratio, quick assets over current liabilities, are mainly for appraising a borrower. If an exam case still asks for them, just plug in the figures it gives. For a bank's own liquidity, the real norms are CRR, the Cash Reserve Ratio, SLR, and the liquidity coverage ratio, holding enough easy-to-sell assets for thirty days of stress.
> 1 N: "Current ratio = CA ÷ CL · liquid ratio = quick assets ÷ CL · borrower tools; bank liquidity: CRR · SLR · LCR" [F7, F45]

N038b · Quick assets are the ones that turn into cash soon. So take the current assets, and leave out the stock and the prepaid expenses. A trader has current assets of six hundred, with stock one hundred fifty and prepaid thirty. Current liabilities are three hundred. The current ratio is two. For the liquid ratio, six hundred minus one hundred eighty is four hundred twenty, divided by three hundred: one point four.
> 1 B: "Current ratio = 600 ÷ 300 = 2.0 · Liquid ratio = (600 − 150 − 30) ÷ 300 = 1.4"

N039 · Now we answer Divya's question with two shelves, Sources left, Uses right. They always balance: every rupee raised sits in some asset.
> 1 S: two-shelf diagram filling item by item · N: "Total Capital & Liabilities = Total Assets" · M: node "Components" [F10]


N041 · On the left shelf, Schedule one is Capital: the owners' paid-up money, plus some special preference shares that never mature.
> 1 N: "Sch 1 Capital: equity + Tier 1 PNCPS (perpetual non-cumulative preference shares) · permanent, loss-absorbing, repaid last" [F11]


N042 · Capital is permanent, absorbs losses first, and stands last in line for repayment if a bank is closed down.
> 1 G: glow on "loss-absorbing" [F11]


N043 · Schedule two is Reserves and Surplus: profits kept back over the years. Statutory Reserve is the share the law makes banks keep.
> 1 N: "Sch 2 Reserves: retained profit; Capital Reserve not for dividend" [F12]

N043a · Capital Reserve holds gains like a property revaluation, never paid out as dividend; Share Premium is what investors paid above a share's face value.
> 1 N: "Capital Reserve: not for dividend · Share Premium: above face value" [F12]


N044 · Watch two Reserve rules. Section seventeen sets a twenty per cent floor, but RBI mandates twenty-five per cent for commercial banks.
> 1 C: trap card "BR Act s. 17 floor: 20% vs RBI Commercial Bank rule: ≥ 25% of net profit" [F13]


N045 · Also, RBI scrapped the Investment Fluctuation Reserve, a cushion against falling bond prices, on eighteen May twenty twenty-six.
> 1 C: 2026 update badge "IFR discontinued 18 May 2026; deleted from Sch 2(IV)" [F14]

N045a · Put capital and the free reserves together and you get the bank's net worth, also called owned funds: paid-up capital, free reserves, share premium and any profit balance, minus accumulated losses and intangible assets.
> 1 S: formula board "Net worth = paid-up capital + free reserves + share premium + P&L credit − accumulated losses − intangibles" [F41]

N045b · A revaluation reserve stays out. So does anything in Schedules four and five, and anything below the total. This net worth sum is a regular in recent papers, once as a five-mark case.
> 1 C: trap card "Revaluation reserve ✗ · Sch 4 / Sch 5 ✗ · Sch 12 ✗" · badge "Asked: Jun 2026 · Dec 2026 (5 marks)" [F41]


N046 · Schedule three is Deposits: Demand, Savings Bank, and Term Deposits, split by India and outside India.
> 1 N: "Sch 3 Deposits: main & cheapest source; liability of bank" [F15]


N047 · Your fixed deposit is your asset, because the bank owes you. For the bank, the same money is a liability: it must pay it back.
> 1 B: underline "liability" · split card "Customer: asset | Bank: liability" [F15]

N047a · Demand deposits can be withdrawn any day, so they carry the most withdrawal risk.
> 1 G: glow on "demand deposits = highest withdrawal risk" [F15]


N048 · Schedule four is Borrowings: from RBI, other banks, NABARD and EXIM Bank, from abroad, and long-term bonds that count as second-layer capital.
> 1 N: "Sch 4 Borrowings (incl. Tier 2 bonds): costlier & roll over faster than retail deposits" [F16]


N050 · Schedule five is Other Liabilities and Provisions. Bills payable are drafts and pay orders issued but not yet cashed.
> 1 N: "Sch 5 Other Liabilities & Provisions" [F17]

N050a · Inter-office adjustments are money in transit between the bank's own branches. Accrued interest is interest earned by depositors and lenders, not yet due.
> 1 N: "Sch 5: bills payable · inter-office (net credit) · interest accrued" [F17]

N050b · Standard asset provisions are a small cushion kept even on good loans. And provision for tax also sits here.
> 1 N: "Sch 5: standard asset provisions · tax provision" [F17] · H: 2 s


N051 · Now the right shelf, Uses of Funds. Schedule six is cash in hand and balances with RBI.
> 1 N: "Sch 6 Cash & RBI: non-earning; CRR 3% earns zero" [F18]


N052 · That includes CRR, the Cash Reserve Ratio, currently three per cent of NDTL kept with RBI, earning nothing, and any balance above it is a ready buffer.
> 1 G: glow on "earns nothing" [F18]


N053 · Schedule seven is Balances with Banks, our accounts with other banks, plus Money at Call and Short Notice: lending for up to fourteen days.
> 1 N: "Sch 7: balances with banks (current, deposit a/cs) · money at call & short notice = original period ≤ 14 days" [F19]

N053a · Past fourteen days, such lending leaves the call money line. A reverse repo, a short loan against bonds, with a bank for over fourteen days,
> 1 S: arrow out of Sch 7

N053b · is shown under Advances, in Schedule nine.
> 1 N: "Call / short notice ≤ 14 days original period · reverse repo > 14 days → Sch 9 (Sch 9 Note 10) · deposits with banks stay in Sch 7" [F19, F22a]


N054 · From our money market class: Call Money is overnight, Notice Money is two to fourteen days, Term Money is fifteen days to one year.
> 1 C: tenor strip "Call: 1 day · Notice: 2–14 days · Term: 15 days–1 yr (unsecured)" [F20]


N055 · Schedule eight is Investments: Government Securities, other approved securities, shares, debentures and bonds, subsidiaries, and others.
> 1 N: "Sch 8 Investments: G-Secs dominate (18% SLR + liquidity)" [F21]


N056 · Government Securities dominate Schedule eight because of the eighteen per cent SLR, and because they can be pledged in a repo, meaning short-term cash borrowing against bonds, for quick cash.
> 1 G: glow on "18% SLR + liquidity" [F21]


N057 · Schedule nine is Advances, the loans, shown after deducting provisions for NPAs, non-performing assets: loans unpaid for over ninety days.
> 1 N: "Sch 9 Advances: highest return & highest credit risk (net of NPA prov.)" [F22]


N058 · Schedule ten is Fixed Assets. Schedule eleven is Other Assets, like advance tax, and non-banking assets: property taken over from a defaulting borrower.
> 1 N: "Sch 10 Fixed Assets & Sch 11 Other Assets: non-earning" [F23, F24]


N059 · Fixed assets earn nothing, and non-banking assets must be sold within seven years under Section nine.
> 1 C: note card "BR Act s. 9: Non-banking assets held max 7 yrs (+5 yrs RBI ext.)" [F24]


N060 · Below sits the dotted shelf, Schedule twelve: guarantees, letters of credit, forward contracts, and deposits handed to the DEA Fund.
> 1 S: dotted shelf glowing "Sch 12 Contingent Liabilities (off-balance-sheet)" [F25]

N060a · That is the Depositor Education and Awareness Fund. Deposits unclaimed for ten years go there, and the bank still owes the customer if they return.
> 1 N: "DEA Fund: unclaimed ≥ 10 yrs (s. 26A) · bank still liable → Sch 12" [F25]


N061 · They sit off the balance sheet pending a future event, yet as we saw in credit risk, they still require capital.
> 1 N: "Off-balance-sheet → triggers capital via CCF if called" [F25]


N062 · Sahana tries two on her own. Which asset earns nothing on the money RBI requires, and which earns the most?
> 1 S: Pause Check 2 (Q1) · H: 4 s


N063 · Schedule six, cash and CRR balances, earns nothing, while Schedule nine, Advances, earns the most and carries the most credit risk.
> 1 N: "Q1: Sch 6 zero interest; Sch 9 highest return & credit risk ✓" [F18, F22]


N064 · Second: what separates Call Money, Notice Money, and Term Money?
> 1 S: Pause Check 2 (Q2) · H: 4 s


N065 · The period: Call is overnight, Notice is two to fourteen days, and Term is over fourteen days up to one year.
> 1 N: "Q2: Call 1d · Notice 2–14d · Term 15d–1yr ✓" [F20]


N066 · That is both sides of Form A: Sources on the left, Uses on the right, and Schedule twelve sitting outside the total.
> 1 C: takeaway bar "Left = cost & stability · Right = liquidity, yield & risk" [F10–F25]

N066f · And one line on growth: regulators limit how fast a balance sheet can grow through three norms, capital, liquidity and leverage. You already met each of them properly in Module B.
> 1 N: "Growth limited by: capital · liquidity · leverage (Module B)" [F44]

N066a · Sahana adds up South Bank's left shelf, in crore rupees: capital five hundred, reserves fifteen hundred, deposits forty thousand.
> 1 S: left shelf with figures (illustrative, ₹ crore)

N066b · Borrowings three thousand, other liabilities one thousand. Guarantees outstanding: nine thousand. What is the balance-sheet total? Stop the video here if you'd like to press the keys yourself.
> 1 S: question card "Balance-sheet total?" · H: 10 s

N066c · Forty-six thousand crore. The guarantees sit on the dotted shelf, below the total, so they are never added.
> 1 N: "500 + 1500 + 40000 + 3000 + 1000 = 46000 ✓ · 46000 + 9000 = 55000 ✗" · B: box round "46,000"

N066d · Check the right shelf: cash and RBI two thousand, banks fifteen hundred, investments twelve thousand, advances twenty-eight thousand, fixed eight hundred, other seventeen hundred.
> 1 N: "2000 + 1500 + 12000 + 28000 + 800 + 1700 = ?" · H: 8 s

N066e · Add those six and you get the exact same forty-six thousand crore: both shelves balance.
> 1 N: "= 46,000 ✓ same total as the left shelf" · B: tick both totals

## Chapter 3 · Placement Traps

N067 · Before the traps, one number from the reserves shelf: what share of net profit must go to Statutory Reserve?
> 1 S: Chapter 3 title "Placement Traps" · H: 4 s


N068 · At least twenty-five per cent under RBI directions, above the twenty per cent floor in Section seventeen.
> 1 N: "≥ 25% of net profit (s. 17 floor is 20%) ✓" [F13]


N069 · Now let us test six classic placement traps. First: a customer's fixed deposit matured last month and remains unpaid.
> 1 S: Trap Card 1 "Matured / Overdue Term Deposit" · H: 3 s


N070 · The tempting answer is Schedule five, Other Liabilities. It is wrong.
> 1 C: Trap 1 Wrong "Sch 5 Other Liabilities ✗" · B: strike through "Sch 5"


N071 · Matured or overdue term deposits stay in Schedule three Deposits, reclassified under Demand Deposits because they are payable on demand.
> 1 C: Trap 1 Right "Sch 3(I) Demand Deposits ✓" [F26]


N072 · Second trap: interest accrued on term deposits that is not yet due. Does it sit in Schedule three?
> 1 S: Trap Card 2 "Interest accrued but not due on deposits" · H: 4 s


N073 · No. Accrued interest not yet due sits under Schedule five Other Liabilities, excluded from Deposits.
> 1 C: Trap 2 Right "Sch 5(III) Interest Accrued ✓" [F27]

N073a · Now the mirror image. Interest the bank has earned on loans or bonds but not yet received is an asset, in Schedule eleven.
> 1 C: "Accrued, not due: on deposits → Sch 5(III) · on advances / investments → Sch 11(II)" [F24a]


N074 · Third trap: refinance from NABARD or EXIM Bank, or RBI repo borrowing. Where does it go?
> 1 S: Trap Card 3 "NABARD / EXIM / RBI Refinance" · H: 4 s


N075 · Always under Schedule four Borrowings, never Deposits, while the loans it refinanced stay at their full amount in Schedule nine, never reduced.
> 1 C: Trap 3 Right "Sch 4 Borrowings; Advances stay gross ✓" [F28]


N076 · Fourth trap: bills payable like demand drafts, net credit inter-office adjustments, and Standard Asset provisions.
> 1 S: Trap Card 4 "Bills Payable · Inter-office · Standard Asset Prov." · H: 3 s


N077 · All three sit in Schedule five Other Liabilities; Standard Asset provisions are never netted from Schedule nine Advances.
> 1 C: Trap 4 Right "Sch 5 Other Liabilities & Provisions ✓" [F17, F31]

N077a · Inter-office entries are netted: after all branches' entries cancel out, one balance is left.
> 1 S: branch arrows cancelling to one balance

N077b · If the books owe money, that net credit is a liability here. If money is due, that net debit is an asset in Schedule eleven.
> 1 C: "Inter-office: net credit → Sch 5(II) · net debit → Sch 11(I) · never in Sch 4 or Sch 7" [F29]


N078 · Now a change that is issued but not in force on your cut-off date. From first April twenty twenty-seven, the new Expected Credit Loss rules rename that line as provisions for loans in Stages one and two.
> 1 C: badge "Issued, coming (1 Apr 2027): Stage 1 & 2 ECL provisions in Sch 5" [F40]

N078a · Stage one is a healthy loan; stage two shows early stress. A May or June twenty twenty-seven paper goes by the rules of thirty-first December twenty twenty-six, so answer with today's name.
> 1 N: "ECL Stage 1 = healthy · Stage 2 = early stress · issued, coming · May / June 2027 paper = rules of 31 Dec 2026" [F40]


N079 · Fifth trap: the bank buys corporate debentures. Many officers put them in Advances because they fund a company.
> 1 S: Trap Card 5 "Corporate Debentures" · H: 3 s


N080 · Wrong. Corporate debentures and bonds always sit in Schedule eight Investments, never Schedule nine Advances.
> 1 C: Trap 5 Right "Sch 8(I)(iv) Investments ✓" [F30]


N081 · Sixth trap: Schedule nine splits advances by security: tangible assets you can touch, a bank or government guarantee, or unsecured.
> 1 S: Trap Card 6 "Advances by Security" [F22]


N082 · If an infrastructure borrower pledges project rights or licences, is that loan secured or unsecured?
> 1 S: question card "Rights & licences as collateral?" · H: 4 s


N083 · Unsecured. Rights, licences, and authorisations are not tangible security, so they sit under Unsecured in Schedule nine.
> 1 C: Trap 6 Right "Rights/licences = Unsecured in Sch 9 B(iii) ✓" [F32]


N084 · Also watch staff loans: interest-bearing staff loans sit in Schedule nine, while non-interest-bearing staff loans sit in Schedule eleven.
> 1 N: "Staff loans: interest-bearing → Sch 9 · non-interest-bearing → Sch 11" [F32]

N084a · And credit card dues: what a cardholder owes the bank is a loan, so it sits in Schedule nine Advances, as unsecured, never in Other Assets. Which instrument counts as a loan or advance was asked in June twenty twenty-three.
> 1 N: "Credit card dues → Sch 9 Advances, unsecured" · badge "Asked Jun 2023" [F42]


N085 · Your turn before we open the profit account. Where do an overdue fixed deposit and NABARD refinance go?
> 1 S: Pause Check 3 (Q1) · H: 5 s


N086 · Overdue fixed deposit goes to Schedule three Demand Deposits, and NABARD refinance goes to Schedule four Borrowings.
> 1 N: "Q1: Overdue FD → Sch 3(I) · Refinance → Sch 4 ✓" [F26, F28]


N087 · Second: where do corporate debentures and a net debit inter-office balance go?
> 1 S: Pause Check 3 (Q2) · H: 5 s


N088 · Corporate debentures go to Schedule eight Investments, and net debit inter-office adjustments go to Schedule eleven Other Assets.
> 1 N: "Q2: Debentures → Sch 8 · Net debit IOA → Sch 11 ✓" [F29, F30]


N089 · Bottom line on placement: always go by what the item legally is, not what we casually call it in the branch.
> 1 C: takeaway bar "Overdue FD → Sch 3 · Refinance → Sch 4 · Debentures → Sch 8" [F26, F28, F30]

## Chapter 4 · The P&L Heads Drill (Form B)

N090 · Divya turns to the profit account. First: where did standard asset provisions sit on Form A?
> 1 S: Chapter 4 title "The P&L Heads Drill" · H: 4 s


N091 · Under Schedule five Other Liabilities and Provisions, never netted against Schedule nine Advances.
> 1 N: "Standard Asset provisions → Sch 5 (not netted from Sch 9) ✓" [F31]

N091a · Provisions confuse everyone, so slowly. A provision is money set aside today for a loss that may come.
> 1 S: three-homes picture building

N091b · Bad-loan provisions are subtracted inside Schedule nine. Standard asset provisions sit as a liability in Schedule five.
> 1 N: "NPA provisions → netted in Sch 9 · Standard asset provisions → Sch 5" [F22, F31]

N091c · And every year's charge for both goes in the profit account's own line, Provisions and Contingencies.
> 1 N: "Yearly charge → P&L 'Provisions & Contingencies'" [F38]


N092 · Open Form B, the Profit and Loss Account: two income schedules, two expense schedules, and one separate provisions line.
> 1 S: Form B layout (Sch 13, Sch 14 | Sch 15, Sch 16, Provisions) · M: node "P&L heads" [F33–F38]


N093 · Schedule thirteen is Interest Earned: interest and discount on advances, investment income, and interest on RBI or interbank funds.
> 1 N: "Sch 13 Interest Earned (accrual on Standard only; NPA cash basis)" [F33]


N094 · Schedule fourteen is Other Income: commission and brokerage, net profit on investment sale or revaluation, forex profit, and miscellaneous income.
> 1 N: "Sch 14 Other Income: fee, net inv. sale/reval, forex, PSLC sale" [F34]

N094a · Careful: interest earned on bonds is Schedule thirteen. Profit from selling or revaluing those bonds is Schedule fourteen.
> 1 C: "Bond interest → Sch 13 · bond sale / revaluation profit → Sch 14" [F33, F34]

N094b · And a fee you may not expect: escrow. Two people make a deal, the bank holds the money in between, and it pays only when the agreed condition is met. For that work the bank earns a fee, without giving any loan.
> 1 C: "Escrow agency: bank holds the money, releases it when the condition is met → fee income"


N095 · Schedule fifteen is Interest Expended: on deposits, borrowings and refinance. Even interest paid to a bond's seller for days since its last coupon goes here.
> 1 N: "Sch 15 Interest Expended · broken-period interest: expensed, not capitalised (Sch 15 Note 2)" [F35]


N096 · Schedule sixteen is Operating Expenses: staff costs, rent and municipal taxes, printing, advertisement, depreciation, audit fees, and insurance.
> 1 N: "Sch 16 Operating Expenses (12 sub-heads)" [F36]


N097 · Here is the biggest profit-account trap: putting Provisions and Contingencies inside Schedule sixteen, Operating Expenses.
> 1 C: trap card Wrong "Provisions inside Sch 16 Operating Expenses ✗"


N098 · No. Provisions and Contingencies, for NPAs, NPIs, meaning non-performing investments or bonds that stopped paying, and income tax, is its own line, outside Schedule sixteen.
> 1 C: trap card Right "Provisions & Contingencies = separate line outside Sch 16 ✓" · B: circle "outside" [F38]

N098a · It is still an expense, deducted before we reach net profit. Transfers to reserves come only after net profit.
> 1 N: "Provisions: deducted before net profit · appropriations after" [F38, F39]


N099 · Now five quick ones; say the schedule aloud. One: the premium paid to DICGC, the Deposit Insurance and Credit Guarantee Corporation.
> 1 S: P&L Drill item 1 "DICGC deposit insurance premium" · H: 4 s


N100 · Schedule sixteen, under Insurance. From April twenty twenty-six, the annual report must also say whether the premium was paid on time.
> 1 N: "1. DICGC premium → Sch 16(XI) Insurance ✓" [F37]


N101 · Item two: depreciation on bank buildings, including leasehold properties and non-banking assets.
> 1 S: P&L Drill item 2 "Depreciation incl. leasehold & non-banking assets" · H: 4 s


N102 · Schedule sixteen Operating Expenses under Depreciation on bank's property.
> 1 N: "2. Depreciation (incl. leasehold) → Sch 16(V) ✓" [F36]


N103 · Item three: net profit on sale of investments and net profit on revaluation of investments.
> 1 S: P&L Drill item 3 "Net profit on sale / revaluation of investments" · H: 4 s


N104 · Schedule fourteen Other Income, whereas provision for non-performing investments goes to Provisions and Contingencies.
> 1 N: "3. Inv. sale/reval → Sch 14 (NPI prov. → Provisions) ✓" [F34, F38]


N105 · Item four: printing publicity brochures, versus printing regular branch forms.
> 1 S: P&L Drill item 4 "Publicity printing vs branch forms" · H: 4 s


N106 · Both sit in Schedule sixteen, but publicity printing goes under Advertisement, while regular forms go under Printing and Stationery.
> 1 N: "4. Publicity printing → Sch 16(IV) · Forms → Sch 16(III) ✓" [F36]


N107 · Item five: provision for income tax, versus municipal property tax on a branch building.
> 1 S: P&L Drill item 5 "Income tax provision vs municipal tax" · H: 4 s


N108 · Municipal tax goes under Schedule sixteen Rent, Taxes and Lighting, while income tax goes to Provisions and Contingencies.
> 1 N: "5. Municipal tax → Sch 16(II) · Income tax → Provisions ✓" [F36, F38]


N109 · Never forget this on Form B: Provisions and Contingencies sit outside Schedule sixteen and are deducted separately before net profit.
> 1 C: takeaway bar "Sch 13 + 14 − Sch 15 − Sch 16 − Provisions = Net Profit" [F38, F39]

N109a · One ratio joins the two forms: return on assets, net profit divided by total assets, or the year's average if the question gives it, times one hundred. It sets the year's profit against the book value of the assets that earned it.
> 1 S: formula board "ROA = net profit ÷ total assets × 100" [F43]

N109b · Take only the balance-sheet total; guarantees in Schedule twelve sit below it and never go into the sum. July twenty twenty-four asked this twice, as the ratio that adjusts profit for the book value of assets.
> 1 C: trap card "Guarantees (Sch 12) never in the denominator" · badge "Asked Jul 2024 ×2" [F43]

N109c · A bank reads its borrowers' accounts too, so take three words from that side. Interest coverage: how many times can the profit pay the interest? It is profit before interest and tax, divided by the interest. A company earns sixty crore and pays thirty in interest. How many times?
> 1 B: "Interest coverage ratio = EBIT ÷ interest = 60 ÷ 30 = ?" · H: 6 s

N109d · Two times. Below one and a half, bankers start to worry. Below one, the profit does not even pay the interest.
> 1 G: "ICR = 2 times · below 1.5 = warning (common practice)"

N109e · Going concern: we write the accounts as if the company will go on working for years, and not close down. And ERP is enterprise resource planning, one software for the whole company: money, people, stock.
> 1 C: "Going concern = the business will continue for the foreseeable future · ERP = Enterprise Resource Planning (one system for the core business processes)"


## Close

N110 · Mixed check across the lesson: name the exact schedule for an overdue fixed deposit, a corporate debenture, and the DICGC premium.
> 1 S: Mixed Check card (3 items) · H: 6 s


N111 · Overdue fixed deposit is Schedule three, Demand Deposits; corporate debenture is Schedule eight, Investments; and the DICGC premium is Schedule sixteen.
> 1 N: "Sch 3(I) · Sch 8(I)(iv) · Sch 16(XI) ✓" [F26, F30, F37]

N111a · Now a full case, the kind the December papers set. Coastal Bank, all figures in crore rupees. Paid-up capital eight hundred, share premium and free reserves eighteen hundred, revaluation reserve four hundred.
> 1 S: case board "Coastal Bank (₹ cr): capital 800 · premium + free reserves 1,800 · revaluation 400"

N111b · Deposits forty-two thousand, borrowings four thousand, other liabilities and provisions one thousand, and that thousand already includes a hundred and fifty of standard asset provisions. Guarantees outstanding: sixty-five hundred. Intangible assets inside Other Assets: one hundred.
> 1 S: case board adds "deposits 42,000 · borrowings 4,000 · other liab. 1,000 (incl. std prov. 150) · guarantees 6,500 · intangibles 100"

N111c · Step one: what is Coastal Bank's balance-sheet total?
> 1 N: "Step 1: balance-sheet total?" · H: 14 s

N111d · Fifty thousand crore. Eight hundred, plus eighteen hundred, plus four hundred, plus forty-two thousand, plus four thousand, plus one thousand. The guarantees stay below the total, and the standard asset provision is already inside the one thousand, so it is not added again.
> 1 N: "800 + 1,800 + 400 + 42,000 + 4,000 + 1,000 = 50,000 ✓ · guarantees ✗ · std prov. inside"

N111e · Step two: what is Coastal Bank's net worth?
> 1 N: "Step 2: net worth?" · H: 8 s

N111f · Twenty-five hundred crore. Eight hundred plus eighteen hundred, minus the hundred of intangibles. The revaluation reserve stays out.
> 1 N: "800 + 1,800 − 100 = 2,500 ✓ · revaluation ✗" [F41]

N111g · Step three: on the right shelf, cash and RBI twenty-five hundred, banks fifteen hundred, investments thirteen thousand, fixed assets one thousand, other assets two thousand. Add those five up and subtract from the fifty-thousand-crore total: what are the advances?
> 1 N: "Step 3: cash 2,500 · banks 1,500 · inv. 13,000 · fixed 1,000 · other 2,000 → advances?" · H: 14 s

N111h · Thirty thousand crore. The five known shelves add to twenty thousand; fifty thousand minus twenty thousand leaves thirty thousand in Schedule nine.
> 1 N: "50,000 − 20,000 = 30,000 (Sch 9) ✓"

N111i · Before the map, five quick questions in the forms the recent papers use.
> 1 C: round title "Five questions · recent forms"

N111j · First: which ratio sets profit against the book value of a bank's assets, and which three norms limit balance-sheet growth?
> 1 N: "Q1: profit vs book value of assets? three growth norms?" · H: 5 s

N111k · Return on assets; and capital, liquidity and leverage.
> 1 N: "ROA · capital, liquidity, leverage ✓" [F43, F44]

N111l · Second, match two items to their place: credit card dues a customer has run up, and a guarantee the bank has given for a customer.
> 1 N: "Q2: credit card dues · guarantee given → where?" · H: 5 s

N111m · Credit card dues are advances in Schedule nine, unsecured. The guarantee sits below the total, in Schedule twelve.
> 1 N: "Card dues → Sch 9 unsecured · guarantee → Sch 12 ✓" [F42]

N111n · Third, spot the false statement among these three. Form A has no current versus non-current split. Schedule twelve sits below the total. Schedule twelve items are added to the balance-sheet total. Which one is false?
> 1 N: "Q3: which is NOT true?" · H: 6 s

N111o · The third. Schedule twelve sits below the total and is never added.
> 1 N: "3rd ✗: Sch 12 below the total, never added" [F10]

N111p · Fourth, no options: net profit four hundred and fifty crore, balance-sheet total thirty-six thousand crore, guarantees four thousand crore. What is the return on assets?
> 1 N: "Q4: profit 450 · total 36,000 · guarantees 4,000 → ROA?" · H: 12 s

N111q · One point two five per cent. Four fifty, divide, thirty-six thousand, multiply, one hundred. The guarantees play no part.
> 1 N: "450 ÷ 36,000 × 100 = 1.25 % ✓" [F43]

N111r · Fifth: Godavari Bank has paid-up capital six hundred, free reserves fourteen hundred, revaluation reserve three hundred, and accumulated losses two hundred, in crore. What is its net worth?
> 1 N: "Q5: Godavari: capital 600 · free res. 1,400 · reval. 300 · losses 200 → net worth?" · H: 8 s

N111s · Eighteen hundred crore. Six hundred plus fourteen hundred, minus the two hundred of losses; the revaluation reserve stays out.
> 1 N: "600 + 1,400 − 200 = 1,800 ✓" [F41]


N112 · Three main ideas stood out in today's class. Name all three to yourself before checking mine.
> 1 S: blank Mind Map D (two shelves centre, 3 empty branches) · H: 5 s


N113 · First, Form A and Form B under Section twenty-nine; second, the twelve balance-sheet schedules; third, the profit-account heads.
> 1 M: reveal full nodes "Form A/B" · "Components" · "P&L heads"


N115 · Before next time, sketch both shelves and the profit account with every schedule number, then mark NABARD refinance, standard asset provisions, and the income tax provision.
> 1 C: homework card "Draw Sch 1–16 (+17/18) · mark Refinance, Std Asset Prov., Income Tax prov." · C: "You can now (D1.1): Read Form A & Form B · Spot traps · Classify P&L"


N116 · And one question to carry into next class: when deposits are short-term and loans are long-term, how does a bank manage that mismatch?
> 1 S: preview card "Short deposits vs long loans — who manages the mismatch?"


N117 · That is a bank's balance sheet and profit account, shelf by shelf. Keep your sketch handy: next class, Divya asks how a bank lives with short deposits and long loans.
> 1 S: closing card with complete two-shelf + dotted-shelf visual