# D06 · "Interest rate risk 2: duration gap, MCLR and EBLR" · CLASS EDITION (script c2, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_D.md`, all fixes applied. **LOCKED (craft).**
* Status: c2, 2026-12-14: rewritten by Claude from the c1 Gemini draft (2026-11-24, never reviewed; kept as `script_class_c1.md`) with the past-question pass (pastq10: Gemini audit + edits checked by Claude). Content review: `course/bfm/_batches/review_pastq10.md`.
- **pq10 (2026-12-14) LOCKED: past-question pass, batch 10** (Gemini audit + edits checked by Claude; c2 full rewrite of the unreviewed c1 draft, whole script reviewed; `course/bfm/_batches/review_pastq10.md` 1 H / 7 M / 17 L fixed).
* Plan: course/bfm/D/plans_D.md §D06 (v4 split: D06 = duration gap, change in equity, Base Rate, MCLR, EBLR, case; D06b = strategies, controls, IRRBB). Course order v4: D05 → D06 → D06b.
* Syllabus: D5.2 (measurement: the duration part); loan pricing benchmarks (Base Rate, MCLR, EBLR) placed under D5 interest-rate topics on recalled exam evidence.
* Facts: research/bfm/facts/D5.2_D06.md, rows [F1]–[F32] (ids repaired at c2; F31–F32 added in pastq10). Policy rate: repo 6.00 % after the MPC of 2–4 Dec 2026 (research/bfm/regulatory_updates.md row 120). D05's homework cites D05's fact sheet F20.
* Rule version (opening card): "RBI (Commercial Banks – Asset Liability Management) Directions, 2025 (28 Nov 2025) · RBI (Commercial Banks – Interest Rates on Advances) Directions, 2025 (28 Nov 2025; amended w.e.f. 1 Oct 2025) · EMI reset rules (updated 1 Oct 2025) · Draft Interest Rates on Loans and Advances Directions, 2026: draft only · policy repo 6.00 % (MPC, 2–4 Dec 2026) · as at 31 December 2026".
* Greeting / goodbye (new, checked against greetings.md): greeting "Back on the treasury floor, everyone. Mr. Venkat promised a number on net worth, and he has it ready." (picks up D05's goodbye); goodbye "A rate move now has two price tags: one on net worth, one on every floating loan. Next, Mr. Venkat decides what to do about them."
* Story: South Bank's treasury floor, Bengaluru (illustrative; continues D05). Mr. Venkat (treasury head) and Sahana (new officer from the Guntur branch). The real December 2026 repo rise is the trigger; two illustrative Guntur borrowers: Mrs. Lakshmi (home loan on the repo-linked EBLR, quarterly reset) and Nellore Rice Mills (term loan on one-year MCLR, annual reset). Coastal Bank (illustrative rival) for the closing case. All names, amounts, durations and spreads are illustrative.
* Confusion points (spoon-fed): (a) the weight: liability duration is multiplied by liabilities over assets, never plain MDA − MDL; exam cases may give total assets and total liabilities instead (N022–N032); (b) sign and units of the equity change: positive gap + rate rise = net worth falls; 150 bps = 1.5 %, not 15 (N035–N047); (c) economic value, not an accounting loss (N048–N049); (d) which benchmark, which period, which reset: BPLR → Base Rate → MCLR → EBLR (N056–N061); (e) why an EBLR loan moves within three months and an MCLR loan waits for its reset (N080–N089).
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: short forms written hyphenated (M-D-A, M-D-L, M-D-G, M-D-O-E, M-V-E, R-S-A, R-S-L, D-G-A, N-I-I, B-P-L-R, M-C-L-R, E-B-L-R, C-R-R, F-B-I-L, E-M-I); say_it_right.py writes them plain. Basis points spoken in full (cards may keep bps).
* Not in this video: six sources of IRR, repricing gap, ΔNII, NIM, earnings at risk, the outlier test in full (D05: recalled here in one line); hedging strategies, gap strategy matrix, controls, IRRBB (D06b); bond duration derivation and convexity (C06).
* Cue sheet: S scene · N note · G glow · B board mark · M map · C card · H hold. Picture: the balance-sheet see-saw (assets left, liabilities right, net worth as the cushion) for chapters 1–2; the rate-transmission dial (repo → benchmark → loan rate) for chapters 3–4.


---

## Warm-up

N001 · Bengaluru, South Bank's treasury floor, first week of December twenty twenty-six. RBI's Monetary Policy Committee has just raised the repo rate by half a per cent, to six per cent, and Mr. Venkat has two urgent questions on his screen.
> 0 C: rule-version card (ALM Directions 2025 · Interest Rates on Advances Directions 2025, amended 1 Oct 2025 · repo 6.00 % after MPC 2–4 Dec 2026 · as at 31 Dec 2026) [F1, F13, F24] · 1 S: treasury floor, Mr. Venkat at a wide screen


N002 · First, a quick warm-up from last class: rate-sensitive assets, RSA, three thousand two hundred crore; rate-sensitive liabilities, RSL, four thousand crore; rates fall one per cent. Pause if you want to work it out: what is the repricing gap?
> 1 C: homework card "RSA ₹3,200 cr · RSL ₹4,000 cr · Δr −1 % → Gap? ΔNII?" · 2 H: 8 s · H: 8 s


N003 · Minus eight hundred crore: three thousand two hundred minus four thousand. More liabilities reprice than assets.
> 1 C: keys "3200 − 4000 = −800" · 2 B: box "Gap = −₹800 cr" (D05 fact sheet F17)


N004 · And the change in net interest income, NII: minus eight hundred times minus one per cent gives plus eight crore. A negative gap gains when rates fall.
> 1 C: keys "800 × 1 % = 8" · 2 N: "(−) × (−) → ΔNII = +₹8 cr ✓" (D05 fact sheet F20)


N005 · One more from the bond classes. Market yields rise. What happens to a bond's price, and which bond falls more?
> 1 C: card "Yields ↑ → price? Which bond falls more?" · 2 H: 4 s · H: 5 s


N006 · The price falls, and the bond with the longer duration falls more. Keep that see-saw in mind; today a whole bank sits on it.
> 1 S: see-saw "yield ↑ · price ↓ · longer duration → bigger fall"


## Opening · One rate rise, two questions

N007 · Now look at Mr. Venkat's first question after that half-per-cent repo hike: what this rate rise does to the economic value of South Bank itself, its net worth.
> 1 N: "MPC, 2–4 Dec 2026: repo 5.50 % → 6.00 %" [F24]


N008 · His second question comes from Sahana at Bengaluru branch, where two borrowers have already called to ask when their loan rates go up.
> 1 S: see-saw with "Net worth?" in the middle


N010 · Mrs. Lakshmi's home loan follows the repo rate. Nellore Rice Mills has a term loan on South Bank's own one-year marginal cost of funds based lending rate, MCLR. Whose rate moves first?
> 1 C: card "Repo-linked home loan vs one-year MCLR term loan: whose rate moves first?" · 2 H: 4 s · H: 5 s


N011 · Keep your guess. We solve the net worth question first, and the two borrowers get their answer in chapter four.
> 1 N: goal bar "Duration gap → Change in net worth → Benchmarks → Two borrowers"


## Chapter 1 · From profit to net worth: the duration gap

N012 · Last class measured this year's profit, with the repricing gap. That is the earnings view.
> 1 M: Module D map, branch "Interest rate risk" with "Earnings view: gap, NII" filled [F1]


N013 · Today we take the economic value view: what the bank is worth at today's rates. Its tool is duration gap analysis, DGA.
> 1 M: add node "Economic value view: DGA → MVE" [F1]


N014 · RBI asks every commercial bank to run both the repricing gap and the duration gap on its whole balance sheet, branches abroad included.
> 1 N: "Both TGA and DGA · global balance sheet (domestic + overseas)" [F1, F2]


N014a · And any currency that is five per cent or more of the bank's assets or liabilities gets its own separate analysis.
> 1 N: "Currency ≥ 5 % of assets or liabilities → its own DGA / TGA" [F2]


N015 · December twenty twenty-three asked which method RBI uses for the sensitivity of the market value of equity. Duration gap analysis.
> 1 C: past-exam badge "Dec 2023: method for MVE sensitivity → DGA"


N016 · In statement questions the examiner swaps the two. Earnings and NII belong to the repricing gap. Net worth and market value of equity, MVE, belong to the duration gap.
> 1 C: trap card "NII → repricing gap (TGA) · MVE → duration gap (DGA) · swapped ✗" [F1]


N017 · The measuring stick is modified duration: roughly how many per cent a value changes when rates move one per cent, a hundred basis points.
> 1 C: names-first card "Modified duration = approx. % change in value for a 1 % rate move" [F3]


N018 · A bond with a modified duration of four loses about four per cent of its value if rates rise one per cent.
> 1 N: "MD 4 → rates +1 % → value ≈ −4 %" (illustrative) [F3]


N019 · From the bond class: modified duration is Macaulay duration, the cash-flow-weighted average time to get your money back, divided by one plus the yield.
> 1 N: "MD = Macaulay D ÷ (1 + y)" [F3]


N020 · Now put the bank on the see-saw. On the left sit its assets, with their average modified duration: MDA, the modified duration of assets.
> 1 S: see-saw, left pan "Assets · MDA" [F4]


N021 · On the right sit its liabilities, with MDL, the modified duration of liabilities. Rate-sensitive items off the balance sheet, like interest rate swaps that trade fixed interest for floating, join the side they belong to.
> 1 S: right pan "Liabilities · MDL" · 2 N: "+ rate-sensitive off-balance-sheet items on their side" [F4]


N022 · So is the duration gap simply MDA minus MDL?
> 1 C: card "Duration gap = MDA − MDL?" · 2 H: 3 s · H: 5 s


N023 · Not quite. Liabilities are smaller than assets, because net worth fills the rest. So liability duration is first weighted by RSL divided by RSA.
> 1 S: see-saw, right pan smaller, gap filled by "Net worth" · 2 B: underline "weighted by RSL ÷ RSA" [F5]


N024 · Duration gap equals MDA minus RSL over RSA times MDL. RBI calls it the modified duration gap, MDG.
> 1 B: box "MDG = MDA − (RSL ÷ RSA) × MDL" [F5]


N025 · South Bank's figures: RSA ten thousand crore, MDA three point two zero years; RSL nine thousand crore, MDL one point five zero years.
> 1 N: "RSA ₹10,000 cr · MDA 3.20 y · RSL ₹9,000 cr · MDL 1.50 y · net worth ₹1,000 cr" (illustrative)


N026 · Key in nine thousand, divide, ten thousand: zero point nine. Times one point five zero: one point three five.
> 1 C: keys "9000 ÷ 10000 = 0.9 × 1.50 = 1.35"


N027 · Three point two zero minus one point three five: one point eight five years. That is South Bank's duration gap.
> 1 C: keys "3.20 − 1.35 = 1.85" · 2 B: box "MDG = 1.85 years" [F5]


N028 · Skip that weight and you get one point seven zero. That wrong answer is always waiting among the options.
> 1 C: trap card "3.20 − 1.50 = 1.70 ✗ (weight skipped) · 1.85 ✓" [F5]


N029 · Some exam cases print total assets and total liabilities instead. Then the weight is total liabilities over total assets; the method is the same.
> 1 N: "Case gives total assets (A) and liabilities (L) → weight = L ÷ A · DGAP = DA − (L ÷ A) × DL" [F31]


N030 · Total assets fifteen hundred crore, liabilities thirteen hundred fifty, asset duration two years, liability duration one and a half.
> 1 N: "A ₹1,500 cr · L ₹1,350 cr · DA 2.0 y · DL 1.5 y" [F31]


N031 · Thirteen fifty over fifteen hundred: zero point nine. Times one and a half: one point three five. Two minus one point three five: zero point six five years.
> 1 C: keys "1350 ÷ 1500 = 0.9 × 1.5 = 1.35 · 2 − 1.35 = 0.65" · 2 N: "DGAP = 0.65 y" [F31]


N032 · The duration gap formula, with its weight, came more than once in the June twenty twenty-six papers. When a case printed both, with total assets and liabilities next to the durations, the recalled key used total liabilities over total assets.
> 1 C: past-exam badge "Jun 2026: D-Gap formula and cases" · 2 N: "Both printed + durations given with total A / L → recalled key used L ÷ A" [F31]


N033 · Your turn. RSA eight thousand crore, MDA two point eight zero; RSL seven thousand two hundred, MDL one point two zero. What is the duration gap? Work it on your own first; the pause button is yours.
> 1 C: card "RSA 8,000 · MDA 2.80 · RSL 7,200 · MDL 1.20 → MDG?" · 2 H: 15 s · H: 12 s


N034 · One point seven two years. Seven thousand two hundred over eight thousand is zero point nine; times one point two zero, one point zero eight; two point eight zero minus that.
> 1 C: keys "7200 ÷ 8000 = 0.9 × 1.20 = 1.08 · 2.80 − 1.08 = 1.72" · 2 N: "MDG = 1.72 y ✓ · 1.60 if the weight is skipped ✗" [F5]


## Chapter 2 · What the gap does to net worth

N035 · South Bank's gap is plus one point eight five: its assets last longer than its liabilities. When rates rise, does net worth rise or fall?
> 1 C: card "MDG +1.85 · rates ↑ → net worth?" · 2 H: 3 s · H: 5 s


N036 · It falls. Long assets lose more value than short liabilities, so the cushion between them, the equity, shrinks.
> 1 S: see-saw tips: assets pan drops more than liabilities; cushion "Net worth" thins [F6]


N037 · RBI's formula: the change in equity equals minus the duration gap, times RSA, times the change in rate.
> 1 B: box "ΔE = −MDG × RSA × Δi" [F6]


N038 · Equity here means net worth. The rate change goes in as a per cent: two hundred basis points is two per cent.
> 1 N: "E = net worth · Δi: 200 bps = 2 %" [F6]


N039 · Try the standard shock, two hundred basis points up. One point eight five times ten thousand, times two per cent, gives three hundred seventy.
> 1 C: keys "1.85 × 10000 × 2 % = 370" [F6]


N040 · With the minus sign, South Bank's net worth loses three hundred seventy crore of value. Out of one thousand crore, that is thirty-seven per cent.
> 1 B: box "ΔE = −₹370 cr · 370 ÷ 1000 = 37 %" [F6]


N041 · A second route gives the same answer. Modified duration of equity, MDOE, is the duration gap times leverage, where leverage is RSA divided by equity.
> 1 B: box "MDOE = MDG × (RSA ÷ Equity)" [F7]


N042 · Ten thousand divided by one thousand gives leverage of ten. One point eight five times ten is eighteen point five, and times two per cent gives thirty-seven per cent again.
> 1 C: keys "10000 ÷ 1000 = 10 · 1.85 × 10 = 18.5 · 18.5 × 2 = 37" · 2 N: "Both routes: −37 % ✓" [F7]


N043 · So for a per cent answer, take minus MDOE times the rate change. For rupees, take that per cent of net worth.
> 1 N: "% ΔMVE = −MDOE × Δi · ₹ ΔE = that % × equity" [F32]


N044 · Exams often shorten it to MDE, modified duration of equity. If the case gives total assets, leverage is total assets over equity, and the steps do not change.
> 1 N: "MDE = DGAP × (total assets ÷ equity)" [F31, F32]


N045 · Say MDE is nine point four five and rates rise one hundred fifty basis points. Nine point four five times one point five gives fourteen point one seven five, rounded to fourteen point one eight per cent down.
> 1 C: keys "9.45 × 1.5 = 14.175 ≈ 14.18" · 2 N: "MVE ≈ −14.18 %" [F32]


N046 · Watch two slips. One hundred fifty basis points is one point five per cent, never fifteen. And check the direction: a rate fall with a positive gap lifts net worth.
> 1 C: trap card "150 bps = 1.5 % ✓ · 15 % ✗ · +gap & rates ↓ → MVE ↑" [F6, F32]


N047 · Five-mark cases chaining the gap, leverage, MDE and the rupee hit to equity came in the June twenty twenty-six papers.
> 1 C: past-exam badge "Jun 2026: five-mark DGAP → leverage → MDE → ΔE cases"


N048 · Does that three-hundred-seventy-crore fall hit South Bank's profit and loss account this year?
> 1 C: card "−₹370 cr: a loss in this year's P&L?" · 2 H: 3 s · H: 5 s


N049 · No. The banking book is held at cost, not marked to market, meaning not revalued daily to market prices. This is a fall in economic value, not an accounting loss.
> 1 N: "No ✓ · economic impact on value, not an accounting loss" [F9]


N050 · You met the outlier line last class: a two-hundred-basis-point shock that cuts the banking book's value by more than twenty per cent of net worth.
> 1 C: card "Outlier: 200 bps shock → banking-book value falls > 20 % of MVE" [F10]


N051 · RBI allows book values for a simple version, though market values are better. Where an item's duration is not worked out, the middle of its time bucket stands in.
> 1 N: "Book values allowed (market better) · bucket mid-point as proxy maturity" [F8, F11]


N052 · One limit to remember. Modified duration is a straight-line estimate, good for small, parallel rate moves. Big shocks, yield-curve twists, and early loan repayments slip past it.
> 1 C: card "MD misses: big shocks (convexity) · curve twists · prepayments" [F12]


N053 · Quick check. A positive duration gap, and rates fall. What happens to net worth?
> 1 C: card "+MDG · rates ↓ → MVE?" · 2 H: 3 s · H: 5 s


N054 · It rises. Asset values climb more than liability values.
> 1 N: "MVE ↑ ✓" [F6]


## Chapter 3 · How a repo move reaches a borrower

N055 · Now Sahana's borrowers. How fast a rate move reaches a loan depends on its benchmark: the reference rate the loan is priced over.
> 1 S: rate dial "Repo → benchmark → loan rate" [F13]


N056 · A floating rate is the benchmark plus a spread. And no loan linked to a benchmark may be priced below it.
> 1 B: box "Loan rate = benchmark + spread · never below the benchmark" [F13]


N057 · Four benchmarks, in order. BPLR, the benchmark prime lending rate, ran for loans up to June twenty ten. Only old loans still sit on it.
> 1 S: timeline, first block "BPLR · to 30 Jun 2010 · legacy loans only" [F14]


N058 · Base Rate, from July twenty ten to March twenty sixteen. One base rate per bank, reviewed at least every quarter.
> 1 S: timeline, second block "Base Rate · 1 Jul 2010 – 31 Mar 2016 · one per bank · review ≥ quarterly" [F15]


N059 · MCLR, the marginal cost of funds based lending rate, came for floating rupee loans from April twenty sixteen.
> 1 S: timeline, third block "MCLR · from 1 Apr 2016" [F16]


N060 · And EBLR, the external benchmark based lending rate, started from October twenty nineteen for retail and small business loans.
> 1 S: timeline, fourth block "EBLR · from 1 Oct 2019 (retail, MSE) · 1 Apr 2020 (medium)" [F23]


N061 · A floating loan sanctioned in May twenty fifteen. Which benchmark priced it?
> 1 C: card "Floating loan, May 2015 → benchmark?" · 2 H: 4 s · H: 5 s


N061a · The Base Rate. It ran from July twenty ten until MCLR took over in April twenty sixteen.
> 1 N: "Base Rate ✓" [F15]


N062 · MCLR has four parts: marginal cost of funds; negative carry on CRR, the cash reserve ratio; operating costs; and a tenor premium.
> 1 C: names-first card "MCLR = MCF + negative carry on CRR + operating costs + tenor premium" · 2 M: node "MCLR: four parts" [F16]


N063 · Marginal cost of funds weights the cost of borrowings at ninety-two per cent and the return on net worth at eight.
> 1 B: box "MCF = 92 % × cost of borrowings + 8 % × return on net worth" [F17]


N064 · That eight per cent matches the common equity a bank holds with its conservation buffer: five and a half plus two and a half per cent.
> 1 N: "8 % = CET1 5.5 % + capital conservation buffer 2.5 %" [F17]


N065 · Cash kept with RBI as CRR earns nothing, and only the remaining ninety-seven rupees out of every hundred can be lent out, so the bank adds a negative carry: required CRR times the marginal cost of funds, divided by one minus CRR.
> 1 B: box "Negative carry = CRR × MCF ÷ (1 − CRR)" [F18]


N066 · Operating costs leave out services charged separately. The tenor premium pays for a longer commitment, and it is the same for every kind of loan.
> 1 N: "Operating costs: not services charged separately · tenor premium: uniform across loan types" [F19]


N067 · Banks publish MCLR every month for five periods: overnight, one month, three months, six months, and one year.
> 1 N: "Monthly · overnight, 1 m, 3 m, 6 m, 1 y" [F20]


N068 · On top sits a spread: business strategy plus a credit risk premium, neither below zero.
> 1 N: "Spread = business strategy + credit risk premium · neither negative" [F21]


N069 · For an existing borrower, the spread can rise only if the borrower's credit profile worsens, after a full review. Market moves are no reason.
> 1 C: trap card "Raise an existing borrower's spread: only on credit deterioration ✓ · market rates rose ✗" [F21]


N070 · The reset period is one year or less, matching the MCLR period. The rate on the first disbursement date holds until the next reset.
> 1 N: "Reset ≤ 1 year = MCLR tenor · rate fixed at first disbursement till next reset" [F22]


N071 · That wraps up MCLR. Because MCLR follows each bank's own funding costs, RBI's moves reached borrowers slowly, and that is why EBLR came.
> 1 S: dial: MCLR needle lags the repo needle


N072 · All floating personal and retail loans, and floating loans to micro and small enterprises, from October twenty nineteen; medium enterprises from April twenty twenty.
> 1 N: "EBLR compulsory: floating retail / personal · MSE (1 Oct 2019) · medium (1 Apr 2020)" [F23]


N073 · Four external benchmarks are allowed: the repo rate, the three-month or six-month Treasury Bill yield, or another market rate published by FBIL, Financial Benchmarks India.
> 1 C: card "Repo · 3-month T-Bill · 6-month T-Bill · other FBIL rate" [F24]


N074 · One benchmark for one loan category in a bank, and a reset at least once in three months. Not daily, not yearly.
> 1 B: box "One benchmark per category · reset at least once in 3 months" · 2 C: trap card "daily ✗ · yearly ✗" [F24, F25]


N075 · The credit risk premium changes only on a big change in the borrower's credit assessment. Other parts of the spread change once in three years.
> 1 N: "Credit risk premium: only on substantial change · other spread parts: once in 3 years" [F26]


N076 · Since October twenty twenty-five, a bank may cut those other parts earlier, to keep a customer.
> 1 N: "From 1 Oct 2025: may reduce other spread parts before 3 years (retention)" [F26]


N077 · Some loans need no benchmark at all: loans against the customer's own deposits, loans to the bank's own staff, and fixed-rate loans above three years, among others.
> 1 C: card "Exempt: own-deposit loans · staff loans · fixed rate > 3 years · Government schemes · restructuring WCTL / FITL" [F28]


N078 · At a reset on a personal loan paid by EMI, equated monthly instalments, the borrower chooses a higher EMI, a longer tenor, both, or prepaying, so unpaid interest never keeps piling onto principal.
> 1 N: "Choices: higher EMI · longer tenor · both · prepay · no negative amortisation" [F29]


N078a · Offering a switch to a fixed rate at reset became optional from October twenty twenty-five.
> 1 N: "Fixed-rate switch at reset: optional from 1 Oct 2025" [F29]


N079 · Old MCLR or base rate borrowers may move to EBLR, paying only reasonable costs, at the rate a new loan of that kind would get.
> 1 N: "Switch to EBLR: no fee beyond reasonable costs · same rate as a new loan" [F27]


N079a · In August twenty twenty-six, RBI proposed simpler rules for loan rates. That is a draft only; today's rules stand.
> 1 N: "Draft Interest Rates on Loans and Advances Directions, 2026: draft only" [F30]


## Chapter 4 · The two borrowers, and one full case

N080 · Back to the opening question. Mrs. Lakshmi's home loan is the repo rate plus a spread of two point six five per cent, reset every quarter.
> 1 S: Mrs. Lakshmi's loan card "Repo + 2.65 % · quarterly reset" (illustrative)


N081 · Repo was five point five zero, so she paid eight point one five. Now repo is six: eight point six five per cent from her next reset, within three months.
> 1 C: keys "5.50 + 2.65 = 8.15 · 6.00 + 2.65 = 8.65" · 2 N: "+0.50 % within 3 months" [F24, F25]


N082 · Nellore Rice Mills is on South Bank's one-year MCLR. Borrowings cost South Bank six point two zero per cent; return on net worth, twelve.
> 1 N: "Cost of borrowings 6.20 % · return on net worth 12 %" (illustrative)


N083 · Follow the keys: six point two, times, ninety-two, per cent: five point seven zero four. Twelve, times, eight, per cent: zero point nine six. Add them for a marginal cost of funds of six point six six four.
> 1 C: keys "6.2 × 92 % = 5.704 · 12 × 8 % = 0.96 · 5.704 + 0.96 = 6.664" [F17]


N084 · With CRR at three per cent, negative carry is three times six point six six four, divided by ninety-seven, which rounds to zero point two one.
> 1 C: keys "3 × 6.664 = 19.992 ÷ 97 = 0.206" [F18]


N085 · Add operating costs, zero point five five, and the tenor premium, zero point three zero. One-year MCLR is seven point seven two per cent.
> 1 C: keys "6.664 + 0.206 + 0.55 + 0.30 = 7.72" · 2 B: box "1-year MCLR = 7.72 %" [F16, F19]


N086 · The loan was first disbursed on the first of April at seven point seven two plus a spread of one point two eight: nine per cent.
> 1 N: "Disbursed 1 Apr · 7.72 + 1.28 = 9.00 %" [F22]


N087 · Even if South Bank raises its MCLR this month, Nellore Rice Mills stays at nine per cent until its reset next April.
> 1 S: calendar, rate locked "9.00 % till 1 Apr reset" [F22]


N088 · So repo-linked loans feel RBI's move within three months, while MCLR loans wait for their reset date.
> 1 G: "within 3 months" vs "next reset" · 2 M: node "EBLR: reset ≤ 3 months · MCLR: reset ≤ 1 year" [F22, F25]


N089 · Now one full case, the way today's papers set it: every middle figure is yours to find.
> 1 S: case folder "Coastal Bank (illustrative)"


N089a · Coastal Bank: total assets two thousand five hundred crore, total liabilities two thousand two hundred fifty. Asset duration three point four zero years, liability duration one point six zero. Rates rise one hundred fifty basis points.
> 1 N: "A ₹2,500 cr · L ₹2,250 cr · DA 3.40 · DL 1.60 · Δi +150 bps (equity not given)" [F31]


N089b · Step one: find equity and the liability weight.
> 1 C: step card "1. Equity? Weight L ÷ A?" · 2 H: 5 s · H: 8 s


N089c · Two thousand five hundred minus two thousand two hundred fifty: equity two hundred fifty crore. Two thousand two hundred fifty over two thousand five hundred: zero point nine.
> 1 C: keys "2500 − 2250 = 250 · 2250 ÷ 2500 = 0.9" [F31]


N089d · Step two: find the duration gap. Give the keys a go yourself before I go on.
> 1 C: step card "2. DGAP?" · 2 H: 6 s · H: 12 s


N089e · Zero point nine times one point six zero: one point four four. Three point four zero minus one point four four: one point nine six years. One point eight zero means the weight was skipped.
> 1 C: keys "0.9 × 1.60 = 1.44 · 3.40 − 1.44 = 1.96" · 2 N: "DGAP = 1.96 y ✓ · 1.80 ✗" [F31]


N089f · Step three: find leverage and MDE.
> 1 C: step card "3. Leverage? MDE?" · 2 H: 5 s · H: 8 s


N089g · Two thousand five hundred over two hundred fifty gives leverage ten. One point nine six times ten gives MDE nineteen point six.
> 1 C: keys "2500 ÷ 250 = 10 · 1.96 × 10 = 19.6" [F31, F32]


N089h · Step four: find the per cent change in equity value.
> 1 C: step card "4. % change in MVE at +150 bps?" · 2 H: 5 s · H: 8 s


N089i · Nineteen point six times one point five: twenty-nine point four. A positive gap and a rise: equity value falls twenty-nine point four per cent.
> 1 C: keys "19.6 × 1.5 = 29.4" · 2 N: "MVE −29.40 %" [F32]


N089j · Step five: find the fall in rupees, and check it a second way. Try it on the calculator; stop the video if you need longer.
> 1 C: step card "5. ₹ change in equity? Cross-check" · 2 H: 6 s · H: 14 s


N089k · Two hundred fifty times twenty-nine point four per cent is seventy-three point five crore down. Check: one point nine six times two thousand five hundred, times one point five per cent, gives the same seventy-three point five.
> 1 C: keys "250 × 29.4 % = 73.5 · 1.96 × 2500 × 1.5 % = 73.5" · 2 B: box "ΔE = −₹73.50 cr" [F6, F32]


N089l · If this were its banking book, at the two-hundred-basis-point shock, nineteen point six times two is thirty-nine point two per cent, past the twenty per cent outlier line. Still a fall in value, not a booked loss.
> 1 C: card "19.6 × 2 = 39.2 % > 20 % → outlier · economic, not accounting" [F9, F10]


## Close

N090 · Now seven questions the way past papers put them: a which-is-not, numericals with no options, a short case, and statements to judge.
> 1 C: round card "Past-paper round · 7 questions" · H: 3 s


N091 · First, four statements on duration gap analysis. One: it measures economic value. Two: it weights liability duration. Three: it captures big shocks and early repayments well. Four: a positive gap means net worth falls when rates rise. Which one is not true?
> 1 C: card "NOT true of DGA? (a) economic value (b) weights liability duration (c) captures convexity & prepayments (d) +gap: rates ↑ → MVE ↓" · 2 H: 6 s · H: 8 s


N092 · The third. Modified duration holds for small, parallel moves; it misses big shocks and early repayments.
> 1 N: "(c) ✓ not true" [F12]


N093 · Second, no options. Total assets four thousand crore, total liabilities three thousand six hundred, asset duration two point five zero, liability duration one point two zero. Pause if you want to key it in: what is the duration gap?
> 1 C: card "A 4,000 · L 3,600 · DA 2.50 · DL 1.20 → DGAP? (no options)" · 2 H: 10 s · H: 12 s


N094 · One point four two years. Three thousand six hundred over four thousand, zero point nine; times one point two zero, one point zero eight; two point five zero minus that.
> 1 C: keys "3600 ÷ 4000 = 0.9 × 1.20 = 1.08 · 2.50 − 1.08 = 1.42" [F31]


N095 · Third, no options. MDE is eight point four zero, and rates jump one hundred twenty-five basis points. Pause if you want to key it in: what is the per cent fall in equity value?
> 1 C: card "MDE 8.40 · +125 bps → % fall in MVE? (no options)" · 2 H: 8 s · H: 12 s


N096 · Ten point five per cent. One hundred twenty-five basis points is one point two five per cent, and eight point four times one point two five is ten point five.
> 1 C: keys "8.4 × 1.25 = 10.5" · 2 N: "MVE −10.50 % ✓" [F32]


N097 · Fourth, a short case. Total assets sixteen hundred crore, liabilities fourteen hundred, duration gap one point five zero. Rates fall one hundred basis points. Pause if you want to work it out: what is the rupee change in equity?
> 1 C: card "A 1,600 · L 1,400 · DGAP 1.50 · Δi −100 bps → ₹ ΔE?" · 2 H: 10 s · H: 14 s


N098 · Plus twenty-four crore. Equity is two hundred, leverage eight, MDE twelve, so a one per cent fall lifts equity twelve per cent, or twenty-four crore.
> 1 C: keys "1600 − 1400 = 200 · 1600 ÷ 200 = 8 · 1.5 × 8 = 12 · 200 × 12 % = 24" · 2 N: "ΔE = +₹24 cr ✓" [F31, F32]


N099 · Fifth, three statements. One: MCLR has four parts, negative carry on CRR among them. Two: EBLR loans reset at least once in three months. Three: a bank may never cut other EBLR spread parts before three years. Which are correct?
> 1 C: card "(i) MCLR four parts incl. negative carry (ii) EBLR reset ≤ 3 months (iii) other spread never cut before 3 years" · 2 H: 6 s · H: 8 s


N100 · The first two. Since October twenty twenty-five, other spread parts may be cut early to keep a customer.
> 1 N: "(i) ✓ (ii) ✓ (iii) ✗" [F16, F25, F26]


N101 · Sixth. Which of these must be priced over an external benchmark? A fixed-rate loan for five years, a loan against the customer's own deposit, a floating-rate loan to a medium enterprise, or a loan to a staff member?
> 1 C: card "External benchmark needed: fixed 5-year · own-deposit loan · floating loan to a medium enterprise · staff loan?" · 2 H: 5 s · H: 8 s


N102 · The floating loan to the medium enterprise, on an external benchmark since April twenty twenty. The other three are exempt.
> 1 N: "Medium enterprise floating loan ✓ (EBLR from 1 Apr 2020) · others exempt" [F23, F28]


N103 · Seventh. Which is not a period for which MCLR must be published: overnight, three months, one year, or three years?
> 1 C: card "NOT a mandatory MCLR tenor: overnight · 3 m · 1 y · 3 y?" · 2 H: 5 s · H: 6 s


N104 · Three years. The five required are overnight, one month, three months, six months and one year; longer ones are optional.
> 1 N: "3 years ✓ (optional) · required: overnight, 1 m, 3 m, 6 m, 1 y" [F20]


N105 · Four things went up on the board today. Say each one aloud before I point to it.
> 1 M: rate-risk branch with 4 empty boxes · 2 H: 5 s · H: 5 s


N106 · Duration gap with its liability weight; the change in equity in per cent and rupees; MCLR's four parts and yearly reset; and EBLR's external benchmark with its three-month reset.
> 1 M: fill "DGAP · ΔE / MDE · MCLR · EBLR" · 2 C: card "You can now: find the duration gap · price a rate shock on net worth · build an MCLR · say when a loan rate moves"


N107 · Before next class, try this practice sum: RSA five thousand crore, MDA three years; RSL four thousand crore, MDL one year. Find the duration gap, and the change in equity if rates rise one per cent.
> 1 C: homework card "RSA 5,000 · MDA 3 · RSL 4,000 · MDL 1 · Δi +1 % → MDG? ΔE?" [F5, F6]


N108 · And for next class: South Bank's gap is too wide. Should it reshape its balance sheet, or hedge with derivatives?
> 1 C: preview card "Gap too wide → reshape or hedge?" · H: 4 s


N109 · A rate move now carries two price tags: one on net worth, and one on every floating loan. In the next OfficerOS class, Mr. Venkat decides what to do about them.
> 1 S: notebook closes
