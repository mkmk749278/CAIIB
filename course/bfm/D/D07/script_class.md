# D07 · "Profit planning, the banking landscape and economic capital" · CLASS EDITION (script c2, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_D.md`, all fixes applied. **LOCKED (craft).**
* Status: c2, 2026-12-14: rewritten by Claude from the c1 Gemini draft (2026-11-24, never reviewed; kept as `script_class_c1.md`) with the past-question pass (pastq10: Gemini audit + edits checked by Claude). Content review: `course/bfm/_batches/review_pastq10.md`.
- **pq10 (2026-12-14) LOCKED: past-question pass, batch 10** (Gemini audit + edits checked by Claude; c2 full rewrite of the unreviewed c1 draft, whole script reviewed; `course/bfm/_batches/review_pastq10.md` 1 H / 7 M / 17 L fixed).
* Plan: course/bfm/D/plans_D.md §D07 (v4 split: D07 = profit planning, landscape, EL / UL, economic capital and aggregation, RAROC as an idea; D07b = RAROC sums, risk-based pricing, RAPM, CAPM / WACC / EVA). Course order v4: D06b → D07 → D07b.
* Syllabus: D6.1 (profit planning), D6.2 (risk aggregation and capital allocation), D6.3 concept half (economic vs regulatory capital; why RAROC).
* Facts: research/bfm/facts/D6.1-D6.3_D07.md, rows [F1]–[F35] (F33–F35 added in pastq10: RAROC / RORAC names and the two recalled properties: verify at review). D06b's homework cites D06b's fact sheet F22.
* Rule version (opening card): "Banking Regulation Act, 1949 (s. 17, s. 29, Third Schedule) · Financial Statements Directions, 2025 · Capital Adequacy Directions, 2025 · SFB Licensing Guidelines, 2025 and SFB PSL circular (20 Jun 2025) · Payments Banks Guidelines (2014; ₹2 lakh from 8 Apr 2021) · NaBFID Act, 2021 · as at 31 December 2026".
* Greeting / goodbye (new, checked against greetings.md): greeting "Hello, everyone. The rate story is done; today South Bank asks a bigger question: how much profit is good profit?" goodbye "Profit you can repeat, a loss curve with two halves, and capital that adds up by its square root. Next class, every rupee of it gets a return."
* Story: South Bank's planning meeting, Bengaluru (illustrative; continues D05–D06b). Mr. Venkat (treasury head) sits in; Sahana (new officer) asks. Two regions report the same profit: Guntur (steady interest and fees) and Vizag (half from one-time bond gains in a falling-rate year). A zonal office with two desks for the closing case. All names and figures are illustrative.
* Confusion points (spoon-fed): (a) treasury gains are not repeatable profit (N012–N020, N028–N029); (b) safe bonds and reckless lending both hurt the plan; the NPA double hit (N021–N027); (c) differentiated banks: what SFBs and Payments Banks may and may not do, and the old-versus-new PSL figure (N036–N048); (d) expected loss is a cost, capital is for unexpected loss (N052–N062); (e) capitals do not simply add: the square-root rule and the correlation (N066–N082).
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: short forms written hyphenated (S-F-B, P-S-L, A-N-B-C, C-E-O-B-E, C-R-A-R, N-P-A, A-I-F-I, P-D, E-A-D, L-G-D, R-O-A, R-O-E, E-L, U-L); say_it_right.py writes them plain. NaBFID said "Nab-fid"; ICAAP said "eye-cap"; RAROC said "ra-rock"; RORAC said "ro-rack"; "rho" for correlation.
* Not in this video: RAROC sums, hurdle rate, risk-based loan pricing, two-desk RAPM, CAPM, WACC and EVA (D07b); Pillar 1 RWA arithmetic (Module B); Third Schedule line drill (D01).
* Cue sheet: S scene · N note · G glow · B board mark · M map · C card · H hold. Picture: the P&L shelf with six levers (three income, three cost); a bank-models shelf; the loss curve (EL at the average, UL in the tail); two capital blocks joined by a "√" bridge.


---

## Warm-up

N001 · Bengaluru, South Bank's planning room. The year's results are on the table, two regional heads are waiting their turn, and both regions report the exact same profit: forty crore each.
> 0 C: rule-version card (BR Act s. 17, s. 29 · Financial Statements Directions 2025 · Capital Adequacy Directions 2025 · SFB Guidelines 2025 · Payments Banks Guidelines · NaBFID Act 2021 · as at 31 Dec 2026) [F2, F13, F16, F27] · 1 S: planning room, results on the table


N002 · Before we open those two folders, one quick warm-up from last class: a duration gap of one point five, rate-sensitive assets, RSA, six thousand crore, equity six hundred crore, and the standard two-hundred-basis-point shock. What is the per cent fall in equity?
> 1 C: homework card "MDG 1.5 · RSA 6,000 · equity 600 · +200 bps → % fall? outlier?" · 2 H: 8 s · H: 8 s


N003 · One point five times six thousand, times two per cent, is one hundred eighty crore. Divided by six hundred, that is thirty per cent. Past twenty, so an outlier.
> 1 C: keys "1.5 × 6000 × 2 % = 180 · 180 ÷ 600 × 100 = 30" · 2 N: "−30 % > 20 % → outlier ✓" (D06b fact sheet F22)


N004 · Now look at those two forty-crore regions. Guntur earned its forty crore on steady interest and fees. Vizag made half of its profit selling bonds when yields fell.
> 1 S: two region cards "Guntur ₹40 cr: interest + fees" · "Vizag ₹40 cr: half from bond sales" (illustrative)


N005 · Which forty crore would you put in next year's plan?
> 1 C: card "Same ₹40 cr: which one goes in next year's plan?" · 2 H: 4 s · H: 5 s


N006 · Keep that thought. The profit and loss account shows what a bank actually plans.
> 1 N: goal bar "Six levers → Bank models → EL vs UL → Capital that adds up"


## Chapter 1 · The six levers of profit

N007 · Under section twenty-nine of the Banking Regulation Act, every bank prepares its profit and loss account in Form B, which you built in the first class of this module.
> 1 S: P&L shelf "Form B" [F2]


N008 · Six levers sit on it. Three to grow: interest earned, schedule thirteen; fees and commission; and treasury gains. Both of the last two sit in schedule fourteen, other income.
> 1 S: P&L shelf, income side "Interest earned (Sch 13) · Fees and commission (Sch 14) · Treasury gains (Sch 14)" [F2, F3]


N009 · Three to control: interest paid, schedule fifteen; staff costs; and other operating expenses, both in schedule sixteen.
> 1 S: P&L shelf, cost side "Interest expended (Sch 15) · Staff costs (Sch 16) · Other operating expenses (Sch 16)" [F2, F3]


N010 · Is profit planning just pushing income up and cutting every cost?
> 1 C: card "Profit planning = maximise income, cut every cost?" · 2 H: 3 s · H: 5 s


N011 · No. The levers pull against each other, and chasing yield blindly adds risk. Profit planning means profit that lasts, at a level of risk the Board accepts.
> 1 B: box "Sustainable profit at an acceptable level of risk" [F4]


N012 · So, Vizag. Treasury gains move with interest rates. When yields rise, the same line turns into a loss on sale, shown as a deduction in schedule fourteen.
> 1 S: treasury line flips from "+ profit on sale" to "− loss on sale (deduction, Sch 14)" [F5]


N013 · That is why Guntur's steady interest and fees go in the core plan, and Vizag's bond gain does not.
> 1 G: "Guntur" · 2 N: "Core plan: repeatable spread and fees ✓ · one-time treasury gain ✗" [F4, F5]


N014 · A bank could play safe: lend little and hold extra Government securities beyond its SLR, the statutory liquidity ratio. What happens to profit?
> 1 C: card "Extra G-secs beyond SLR → profit?" · 2 H: 3 s · H: 5 s


N015 · Government securities carry zero credit risk weight, so they are safe and easy to sell. But they yield less than loans, so profit stays thin.
> 1 N: "G-secs: 0 % risk weight · safe, liquid · lower yield than loans" [F6]


N016 · Now the opposite: lend recklessly, and the bad loans hit twice.
> 1 S: two hammers on the P&L shelf


N017 · First, interest on an NPA, a non-performing asset, stops being booked. Second, provisions are charged before net profit, cutting profit and Tier one capital.
> 1 N: "NPA double hit: (1) interest recognition stops (2) provisions above the line → profit ↓, Tier 1 ↓" [F7]


N018 · And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
> 1 N: "Net unsecured NPA: risk weight up to 150 % (provisions < 20 %)" [F7; Capital Adequacy Directions 2025, NPA risk weights]


N019 · One rule builds capital from profit. The Banking Regulation Act asks for twenty per cent of net profit to the reserve fund; RBI asks commercial banks for at least twenty-five per cent to the statutory reserve.
> 1 C: card "BR Act s. 17(1): 20 % · RBI: at least 25 % to Statutory Reserve" [F8]


N020 · Examiners offer twenty as the RBI figure. Twenty is the Act's minimum; twenty-five is what RBI asks of commercial banks.
> 1 C: trap card "20 % = Act's minimum · RBI asks 25 %" [F8]


N021 · Quick check. A net loss on selling investments: where does it show in Form B?
> 1 C: card "Net loss on sale of investments → where in Form B?" · 2 H: 3 s · H: 5 s


N022 · As a deduction in schedule fourteen, other income. And provisions sit above the line, before net profit.
> 1 N: "Deduction in Sch 14 ✓ · provisions above the line" [F5, F7] · 2 M: node "Six levers of profit"


## Chapter 2 · Who competes for that profit

N023 · To see how Indian banks got here, look back to the Narasimham Committee reforms, the first in nineteen ninety-one and the second in nineteen ninety-eight.
> 1 S: timeline "1991 Narasimham I · 1998 Narasimham II" [F11]


N024 · They cut the money locked away: SLR came down from thirty-eight and a half per cent, and CRR, the cash reserve ratio, from fifteen. Interest rates were freed, and prudential norms came in.
> 1 N: "SLR from 38.5 % · CRR from 15 % · rates deregulated · prudential norms · new private banks" [F11]


N025 · Today, universal banks share the field with differentiated banks: small finance banks and payments banks.
> 1 S: bank-models shelf "Universal · Small finance bank · Payments bank · DFI" [F12]


N026 · A small finance bank, an SFB, serves small businesses, small and marginal farmers, and micro units. It must keep a capital ratio of at least fifteen per cent.
> 1 C: card "SFB: small business, small farmers, micro units · CRAR ≥ 15 %" [F12, F13]


N027 · Its minimum paid-up equity is now three hundred crore, up from two hundred. An urban co-operative bank converting starts at one hundred fifty and reaches three hundred within five years.
> 1 N: "SFB equity ₹300 cr (was ₹200 cr) · UCB route ₹150 cr → ₹300 cr in 5 years" [F13]


N028 · From twenty twenty-five twenty-six, its priority sector target fell from seventy-five per cent to sixty per cent of ANBC, adjusted net bank credit, or the off-balance-sheet equivalent, whichever is higher.
> 1 C: card "SFB PSL: 75 % → 60 % of ANBC or CEOBE, whichever higher (from FY 2025-26)" [F14]


N029 · Old and new figures sit side by side in the options. Seventy-five is the old one; sixty is today's.
> 1 C: trap card "75 % ✗ (old) · 60 % ✓ (today)" [F14]

N029a · Since we are on priority sector: the loan sizes that count were raised, and papers like the amounts. A school building, up to eight crore; it was five. A hospital in a smaller town, twelve crore. An education loan, twenty-five lakh; it was twenty.
> 1 C: "PSL today: education ₹25 lakh (old 20) · school, drinking water, sanitation ₹8 crore (old 5) · health care in Tier II–VI centres ₹12 crore"

N029b · Solar power: ten lakh for one household, thirty-five crore for a company that makes it.
> 1 N: "Renewable energy: household ₹10 lakh · power generator ₹35 crore"

N029c · And a bank that misses its target puts the missing money into a fund with NABARD, the RIDF. Is the D for Development, or for Deployment?
> 1 C: "RIDF: Rural Infrastructure D… Fund?" · H: 5 s

N029d · Development. Rural Infrastructure Development Fund. Deployment is the wrong option they plant.
> 1 G: "RIDF = Rural Infrastructure Development Fund"


N030 · And at least half its loan book must be loans of up to twenty-five lakh per borrower.
> 1 N: "≥ 50 % of loans: up to ₹25 lakh per borrower" [F15]

N030a · Can a small finance bank become a universal bank? Yes, if it applies. RBI wrote the conditions again on the third of December, twenty twenty-six.
> 1 C: "SFB → universal bank: voluntary, by application · 3 Dec 2026"

N030b · Five good years as a scheduled bank. Profit in the last two years. In both of them, gross NPA not above three per cent, and net NPA not above one. Its shares are listed.
> 1 C: "5 years scheduled, good record · net profit 2 years · GNPA ≤ 3 % · NNPA ≤ 1 % · listed" [Universal Banks Licensing Amendment 2026, para 56]

N030c · And size: a net worth of one thousand crore, and average total assets of fifty thousand crore over the last four quarters.
> 1 C: "Net worth ≥ ₹1,000 crore · average total assets ≥ ₹50,000 crore (last 4 quarters)" [para 56(2)]

N031 · A payments bank needs one hundred crore of equity, a fifteen per cent capital ratio, and a leverage ratio of at least three per cent. For this bank, that means net worth divided by what it owes to outsiders.
> 1 C: card "Payments bank: ₹100 cr equity · CRAR 15 % · leverage ≥ 3 % = net worth ÷ outside liabilities" [F16]


N032 · It takes only current and savings deposits, up to two lakh per customer. It cannot lend, and it cannot issue credit cards.
> 1 C: card "Demand deposits only · ≤ ₹2 lakh per customer · no lending · no credit cards" [F17]


N033 · After CRR, at least seventy-five per cent of its deposits go into Government securities of up to one year.
> 1 N: "≥ 75 % of demand deposits → SLR G-secs / T-Bills ≤ 1 year · ≤ 25 % in deposits with banks" [F18]


N034 · Which of these may a payments bank do: give a gold loan, issue a credit card, or open a savings account?
> 1 C: card "Payments bank may: gold loan? credit card? savings account?" · 2 H: 4 s · H: 5 s


N035 · Only the savings account. The other two are lending.
> 1 N: "Savings account ✓ · gold loan ✗ · credit card ✗" [F17]


N036 · That covers small finance and payments banks. Next, for long-term infrastructure, Parliament set up Nab-fid, the National Bank for Financing Infrastructure and Development, under a twenty twenty-one Act.
> 1 C: names-first card "NaBFID: NaBFID Act, 2021 · infrastructure finance" [F19]


N037 · It is one of five all-India financial institutions regulated by RBI, alongside EXIM Bank, NABARD, the National Housing Bank, and SIDBI, the Small Industries Development Bank of India. Its authorised capital is one lakh crore.
> 1 N: "Five AIFIs: EXIM · NABARD · NHB · SIDBI · NaBFID · authorised capital ₹1 lakh cr" [F20]


N038 · Does Nab-fid take fixed deposits from the public, like a commercial bank?
> 1 C: card "NaBFID: retail public deposits?" · 2 H: 3 s · H: 5 s


N039 · No. It raises money through bonds and loans from Government, banks and institutions, never deposits from the public.
> 1 N: "Bonds, debentures, institutional loans ✓ · retail public deposits ✗ (s. 17)" [F21]


N040 · And for scale, on the first of April twenty twenty, ten public sector banks merged into four, leaving twelve.
> 1 N: "1 Apr 2020: 10 PSBs → 4 · 12 PSBs today" [F22] · 2 M: node "Bank models → SFB · payments bank · NaBFID"


## Chapter 3 · Expected loss, unexpected loss, and capital

N041 · Now step back to South Bank's loan book and its risk. Every loan book loses something on average each year, and that average is the expected loss, EL.
> 1 S: loss curve, a marker at the average "EL" [F24]


N042 · Expected loss equals PD, the probability of default, times EAD, the exposure at default, times LGD, the loss given default.
> 1 B: box "EL = PD × EAD × LGD" [F24]


N043 · Take a book of two hundred crore, a one per cent chance of default, and forty per cent lost if it defaults.
> 1 N: "EAD ₹200 cr · PD 1 % · LGD 40 %" (illustrative) [F24]


N044 · Two hundred times one per cent is two. Times forty per cent gives zero point eight crore, which is eighty lakh.
> 1 C: keys "200 × 1 % = 2 × 40 % = 0.8" · 2 N: "EL = ₹0.80 cr = ₹80 lakh" [F24]


N045 · Is bank capital kept to absorb expected loss?
> 1 C: card "Capital absorbs expected loss?" · 2 H: 3 s · H: 5 s


N046 · No. Expected loss is a cost of doing business. Loan pricing and provisions cover it, never capital.
> 1 B: box "EL → pricing and provisions" [F24]


N047 · In a bad year, losses spike far above the average. That tail is the unexpected loss, UL, and capital exists to absorb it, up to a chosen confidence level.
> 1 S: loss curve tail shaded "UL → capital (e.g. 99.9 %)" [F25]


N048 · Examiners swap the two in statement questions, or say capital covers expected loss. Remember: pricing and provisions cover EL; capital covers UL.
> 1 C: trap card "Capital for EL ✗ · EL → pricing / provisions · UL → capital ✓" [F24, F25]


N049 · Risk is the spread of losses around EL. Two books with the same EL can need very different capital.
> 1 N: "Risk = variability around EL · same EL ≠ same UL" [F26]


N050 · Large corporate loans tied to one business cycle fall together; many small retail loans do not. The corporate book has the wider tail.
> 1 S: two curves "Corporate: wide tail · Retail: narrow tail" [F26]


N051 · Two capital numbers are easy to mix up. Regulatory capital is RBI's floor: nine per cent CRAR, the capital to risk-weighted assets ratio, plus the two and a half per cent capital conservation buffer, eleven and a half in all.
> 1 C: card "Regulatory capital: CRAR 9 % + CCB 2.5 % = 11.5 %" [F27]


N052 · Economic capital is the bank's own estimate of what it needs to absorb unexpected losses across all its material risks. The two are not the same number.
> 1 C: card "Economic capital: bank's own estimate for UL across all risks ≠ regulatory floor" [F27, F28]


N053 · Return on assets, ROA, and return on equity, ROE, ignore this link between risk and capital.
> 1 N: "ROA, ROE: no risk adjustment" [F35]

N053a · Both are quick sums. Net profit fifteen crore, total assets fifteen hundred, equity one hundred fifty. What are ROA and ROE?
> 1 C: "Net profit 15 · average assets 1,500 · equity 150 · ROA = ? · ROE = ?" · H: 8 s

N053b · Fifteen by fifteen hundred is one per cent. Fifteen by one hundred fifty is ten per cent.
> 1 B: calculator "15 ÷ 1,500 = 1 % · 15 ÷ 150 = 10 %"

N053c · Assets are ten times equity here, so ROE is ten times ROA. That is leverage at work.
> 1 C: "ROE = ROA × (assets ÷ equity)"

N054 · That is why banks use RAROC, risk-adjusted return on capital: a return measured against the capital that the risk needs.
> 1 C: names-first card "RAROC = Risk-Adjusted Return on Capital" [F33]


N055 · Do not mix it with RORAC, return on risk-adjusted capital. RAROC takes expected loss off the return, then divides by economic capital. RORAC divides an ordinary return by risk-adjusted capital. The family name for such measures is RAPM, risk-adjusted performance measurement.
> 1 C: trap card "RAROC: (return − EL) ÷ economic capital · RORAC: plain return ÷ risk-adjusted capital" [F33]


N056 · Papers ask the full forms and that difference.
> 1 C: past-exam badge "Jun 2023: RAROC vs RORAC full forms"


N057 · Two statements about RAROC came in several shifts of one exam. It puts every business line on an equal footing, and it matches revenue, cost and risk over one period.
> 1 C: past-exam badge "Jul 2024 (several shifts): RAROC statements" · 2 N: "Equal footing for all business lines · revenue, cost and risk matched over one period" [F34]


N058 · And more than once they asked why RAROC beats ROA, ROE, or return on capital: because it accounts for the risk taken to earn the return.
> 1 C: past-exam badge "Jul & Dec 2024: why RAROC beats ROA / ROE / ROC" [F35]


N059 · A quick picture. Corporate earns twelve crore on one hundred crore of capital; retail earns nine crore on fifty. Profit favours corporate; per rupee of capital, retail earns eighteen paise to corporate's twelve.
> 1 C: card "Corporate 12 ÷ 100 = 12 % · Retail 9 ÷ 50 = 18 %" (illustrative) [F35]


N060 · The full RAROC sums come next class.
> 1 M: node "RAROC → next class"


## Chapter 4 · Capital that adds up by its square root

N061 · South Bank measures economic capital separately for corporate lending and retail lending. Can it just add the two?
> 1 S: two capital blocks "Corporate" and "Retail" · 2 C: card "Add them?" · 2 H: 3 s · H: 5 s


N062 · Only if both always hit their worst losses together: a correlation, rho, of plus one. Otherwise the total is smaller.
> 1 N: "Simple sum only if rho = +1" [F30]


N063 · To combine them properly, the bank first uses the same horizon and confidence level for both, then allows for the correlation between them.
> 1 N: "Same horizon + same confidence level → then correlation" [F29]


N064 · Think of it like a right-angled triangle when risks are unrelated: square each capital, add them, add two times rho times the first times the second for the overlap, and take the square root.
> 1 B: box "EC = √(EC₁² + EC₂² + 2 × ρ × EC₁ × EC₂)" [F30]


N065 · Corporate needs sixty crore, retail eighty. With rho plus one, sixty plus eighty: one hundred forty crore.
> 1 C: keys "60 + 80 = 140" (illustrative) [F30]


N066 · Now rho zero; the last term drops out. Sixty times sixty, three thousand six hundred. Eighty times eighty, six thousand four hundred.
> 1 C: keys "60 × 60 = 3600 · 80 × 80 = 6400" [F30]


N067 · Add them to get ten thousand. Take the square root: one hundred crore.
> 1 C: keys "3600 + 6400 = 10000 · √ = 100" · 2 B: box "EC = ₹100 cr" [F30]


N068 · One hundred forty minus one hundred: forty crore saved. That is the diversification benefit.
> 1 B: box "Diversification benefit = ₹40 cr" [F30]


N069 · Two slips: forgetting the square root key, and averaging sixty and eighty to get seventy.
> 1 C: trap card "No √ ✗ · average 70 ✗ · √ ✓" [F30]


N070 · Now the two books overlap in the same sectors, and rho rises to zero point five. Profit stays the same.
> 1 N: "rho 0.5 · same profit" [F31]


N071 · Two times zero point five times sixty times eighty is four thousand eight hundred. Add that to ten thousand for fourteen thousand eight hundred. Take the square root: one hundred twenty-one point six six crore.
> 1 C: keys "2 × 0.5 × 60 × 80 = 4800 · 10000 + 4800 = 14800 · √ = 121.66" [F30, F31]


N072 · Same profit, yet concentration pushed capital from one hundred to one hundred twenty-one point six six.
> 1 G: "100 → 121.66" · 2 N: "Concentration → correlation ↑ → capital ↑" [F31]


N073 · And in a stress test, banks often drop the benefit altogether and simply add, because in a crisis correlations jump.
> 1 N: "Stress test: assume additive (benefit dropped)" [F30]


N074 · Your turn. Agriculture needs thirty crore, MSME lending, to micro, small and medium enterprises, needs forty crore, with rho zero. What is total capital?
> 1 C: card "30 and 40 · rho 0 → EC?" · 2 H: 15 s · H: 10 s


N075 · Fifty crore. Nine hundred plus sixteen hundred is two thousand five hundred, and its square root is fifty. Twenty crore saved.
> 1 C: keys "900 + 1600 = 2500 · √ = 50" · 2 N: "EC = ₹50 cr · benefit ₹20 cr ✓" [F30]


N076 · In the rules, this sits in Pillar two, the supervisory review: every bank keeps a Board-approved eye-cap, its internal capital adequacy assessment process, reviewed at least once a year. It covers risks beyond Pillar one's minimum capital and allocates capital by each line's risk, not its size.
> 1 C: card "ICAAP: Board-approved · reviewed ≥ yearly · Pillar 2 · risks beyond Pillar 1 · capital by risk, not size" [F32]


N077 · Quick check. As rho moves towards plus one, does the diversification benefit grow or shrink?
> 1 C: card "rho → +1: benefit grows or shrinks?" · 2 H: 3 s · H: 5 s


N078 · It shrinks to nothing, because the losses arrive together.
> 1 N: "Shrinks to zero ✓" [F30] · 2 M: node "Aggregation → square root"


## Close

N079 · Now a zonal office with two lending desks, and one figure that has no business being there. Find it.
> 1 S: case folder "Zonal office (illustrative)"


N079a · Desk A, corporate: exposure five hundred crore, PD two per cent, LGD fifty per cent, economic capital forty-five crore. Desk B, retail: four hundred crore, PD one and a half per cent, LGD forty per cent, capital sixty crore. Plus one hundred crore in Government securities.
> 1 N: "A: EAD 500 · PD 2 % · LGD 50 % · EC 45 | B: EAD 400 · PD 1.5 % · LGD 40 % · EC 60 | G-secs 100 (0 % RW)" [F24, F30]


N079b · Step one: find total expected loss.
> 1 C: step card "1. EL of A + B?" · 2 H: 12 s · H: 14 s


N079c · Leave the Government securities out, as their default risk is zero. Desk A: five hundred times two per cent times fifty per cent is five crore. Desk B: four hundred times one and a half per cent times forty per cent is two point four. Total: seven point four crore.
> 1 C: keys "500 × 2 % × 50 % = 5 · 400 × 1.5 % × 40 % = 2.4 · 5 + 2.4 = 7.4" · 2 N: "EL = ₹7.40 cr (pricing and provisions)" [F24]


N079d · Step two: pause the video to key in the square root: find total capital at rho zero, and the diversification benefit.
> 1 C: step card "2. EC at rho 0? Benefit?" · 2 H: 12 s · H: 12 s


N079e · Forty-five squared is two thousand twenty-five; sixty squared is three thousand six hundred. Sum: five thousand six hundred twenty-five; square root: seventy-five crore. One hundred five minus seventy-five gives thirty crore saved.
> 1 C: keys "2025 + 3600 = 5625 · √ = 75 · 105 − 75 = 30" [F30]


N079f · Step three: a slowdown lifts rho to zero point five. Pause if you want to key in the square root: how much more capital does the zonal office need?
> 1 C: step card "3. rho 0.5 → extra capital?" · 2 H: 15 s · H: 14 s


N079g · Two times zero point five times forty-five times sixty is two thousand seven hundred. Add to five thousand six hundred twenty-five for eight thousand three hundred twenty-five; square root: ninety-one point two four crore. That is sixteen point two four crore more.
> 1 C: keys "2 × 0.5 × 45 × 60 = 2700 · 5625 + 2700 = 8325 · √ = 91.24 · 91.24 − 75 = 16.24" [F30, F31]


N079h · Step four: to compare the two desks fairly once capital is allocated, should you use ROA, ROE, or RAROC?
> 1 C: step card "4. Fair comparison: ROA, ROE or RAROC?" · 2 H: 4 s · H: 5 s


N079i · RAROC: each desk's return against the capital its risk needs.
> 1 N: "RAROC ✓" [F35]


N080 · Seven questions before the map: full forms, statements, a which-is-not, and sums with no options.
> 1 C: round card "Past-paper round · 7 questions" · H: 3 s


N081 · First, a full-form check. Which full form is wrong: RAROC as risk-adjusted return on capital, RORAC as return on risk-adjusted capital, or RAPM as risk-adjusted pricing model?
> 1 C: card "Wrong full form: RAROC · RORAC · RAPM = risk-adjusted pricing model?" · 2 H: 5 s · H: 6 s


N082 · RAPM. It stands for risk-adjusted performance measurement, and you will work it with numbers next class.
> 1 N: "RAPM ✗ = risk-adjusted performance measurement" [F33]


N083 · Second, three statements about RAROC. One: it treats all business lines on an equal footing. Two: it matches revenue, cost, and risk over a period. Three: a desk with higher RAROC but lower rupee profit can still be the better desk. Which are correct?
> 1 C: card "(i) equal footing (ii) revenue, cost, risk matched (iii) higher RAROC, lower profit, still better" · 2 H: 6 s · H: 8 s


N084 · All three. Return is judged against the capital its risk needs, not by rupee size.
> 1 N: "(i) ✓ (ii) ✓ (iii) ✓" [F34, F35]


N085 · Third. Which is not permitted for a payments bank: demand deposits up to two lakh, seventy-five per cent in short Government securities, or credit cards for salaried customers?
> 1 C: card "NOT permitted: (a) deposits ≤ ₹2 lakh (b) 75 % in short G-secs (c) credit cards" · 2 H: 5 s · H: 6 s


N086 · The credit cards. A payments bank cannot lend.
> 1 N: "(c) ✓" [F17]


N087 · Fourth, no options. Exposure fifty crore, PD two per cent, LGD sixty per cent. What is the expected loss, in lakh?
> 1 C: card "EAD ₹50 cr · PD 2 % · LGD 60 % → EL in lakh? (no options)" · 2 H: 10 s · H: 10 s


N088 · Sixty lakh. Fifty times two per cent is one crore; times sixty per cent is zero point six crore, which is sixty lakh.
> 1 C: keys "50 × 2 % = 1 × 60 % = 0.6 cr = ₹60 lakh" [F24]


N089 · Fifth, no options. Desk X needs fifty crore of capital, desk Y one hundred twenty, rho zero. What is total capital?
> 1 C: card "50 and 120 · rho 0 → EC? (no options)" · 2 H: 12 s · H: 10 s


N090 · One hundred thirty crore. Two thousand five hundred plus fourteen thousand four hundred is sixteen thousand nine hundred; its square root, one hundred thirty. Forty saved.
> 1 C: keys "2500 + 14400 = 16900 · √ = 130" [F30]


N091 · Sixth. What is a small finance bank's priority sector target today?
> 1 C: card "SFB PSL target today?" · 2 H: 4 s · H: 6 s


N092 · Sixty per cent of ANBC or the off-balance-sheet equivalent, whichever is higher. Seventy-five was the old figure.
> 1 N: "60 % ✓ · 75 % old" [F14]


N093 · Seventh. A borrower turns NPA mid-year. Does interest keep being booked, and where does a net loss on bond sales go?
> 1 C: card "NPA: keep booking interest? Net loss on bond sale → where?" · 2 H: 6 s · H: 6 s


N094 · Booking stops on the NPA. The bond loss is a deduction in schedule fourteen, other income.
> 1 N: "Interest recognition stops ✓ · deduction in Sch 14 ✓" [F5, F7]


N095 · Four ideas went up on today's board. Say all four out loud before they light up.
> 1 M: branch with 4 empty boxes · 2 H: 5 s · H: 5 s


N096 · Six levers and sustainable profit; the bank models and their limits; expected loss against unexpected loss; and capital that adds up by its square root.
> 1 M: fill "Six levers · Bank models · EL vs UL · Aggregation" · 2 C: card "You can now: judge a profit plan · place each bank model · price EL · add economic capital"


N097 · Before next class, try this practice sum: desk capitals of thirty and forty crore, with rho zero point five. Find total capital.
> 1 C: homework card "30 and 40 · rho 0.5 → EC?" [F30]


N098 · And for next class: once capital is allocated to a business line, how do we test whether its profit beats the hurdle?
> 1 C: preview card "Allocated capital → does profit beat the hurdle?" · H: 4 s


N099 · Profit you can repeat, a loss curve with two halves, and capital that adds up by its square root. Next class, every rupee of that capital has to earn a return.
> 1 S: notebook closes
