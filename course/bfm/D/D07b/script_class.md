# D07b · "RAROC, risk-adjusted performance and EVA: the sums" · CLASS EDITION (script c2, with cue sheet)
* Status: c2, 2026-12-14: rewritten by Claude from the c1 Gemini draft (2026-11-24, never reviewed; kept as `script_class_c1.md`) with the past-question pass (pastq10: Gemini audit + edits checked by Claude). Content review: `course/bfm/_batches/review_pastq10.md`.
- **pq10 (2026-12-14) LOCKED: past-question pass, batch 10** (Gemini audit + edits checked by Claude; c2 full rewrite of the unreviewed c1 draft, whole script reviewed; `course/bfm/_batches/review_pastq10.md` 1 H / 7 M / 17 L fixed).
* Plan: course/bfm/D/plans_D.md §D07b (v4 split from D07). Course order v4: D07 → D07b → DR (Module D revision).
* Syllabus: D6.3 (economic capital and RAROC: the sums), with RAPM, risk-based pricing, CAPM, WACC and EVA.
* Facts: research/bfm/facts/D6.3_D07b.md, rows [F1]–[F28] (ids repaired at c2). D07's homework and RAROC / RORAC recall cite D07's fact sheet F30, F33.
* Rule version (opening card): "RBI (Commercial Banks – Interest Rates on Advances) Directions, 2025 (credit risk premium; CAPM for cost of equity, Annex) · RBI (Commercial Banks – Asset Liability Management) Directions, 2025 (earnings at risk) · as at 31 December 2026". Formulas are standard finance (sources in the fact sheet).
* Greeting / goodbye (new, checked against greetings.md): greeting "Hi, everyone. Capital got allocated last class; today every rupee of it has to earn its keep." goodbye "Return against risk, a fair price, and value after every cost: that completes Module D. The revision puts the whole map in one place."
* Story: South Bank, Bengaluru (illustrative; continues D05–D07). Sahana, now on the credit desk, has two fifty-crore loan proposals at the same rate; Mr. Venkat compares two treasury desks; the corporate desk's year for the closing case. All names and figures are illustrative.
* Confusion points (spoon-fed): (a) RAROC: take expected loss off the top, divide by economic capital, never by the loan (N013–N030); (b) same rate, different RAROC, and the price a risky loan needs (N031–N050); (c) equal rupee profit, unequal risk capital; the z-value (N051–N066); (d) EVA in rupees: the cost of capital multiplies capital, not profit; profit can be positive while EVA is negative (N067–N090).
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: RAROC said "ra-rock", RORAC "ro-rack", RAPM "R-A-P-M", EVA "E-V-A", CAPM "cap-M", WACC "wack"; short forms hyphenated (P-D, L-G-D, E-L, R-O-A, R-O-E, C-R-A-R, P-A-T); "z" said "zed". Spoken numbers in words; cards keep digits.
* Not in this video: EL / UL and capital aggregation, RAROC vs RORAC full forms (D07, recalled); MCLR and EBLR spreads (D06); earnings at risk in full (D05).
* Cue sheet: S scene · N note · G glow · B board mark · M map · C card · H hold. Picture: a RAROC fraction bar (risk-adjusted return over economic capital) against a hurdle line; two desks on scales; an EVA bar (profit minus capital charge).


---

## Warm-up

N001 · Bengaluru, South Bank's credit desk. Sahana has two loan files open, and both promise exactly the same interest rate.
> 0 C: rule-version card (Interest Rates on Advances Directions 2025 · ALM Directions 2025 · as at 31 Dec 2026) [F15, F22, F27] · 1 S: credit desk, two files


N001a · [warmly] Last lesson of Module D, everyone. Capital got allocated last class; today every rupee of it has to earn its keep.
> 1 S: notebook page; title "RAROC, risk-adjusted performance and EVA: the sums"


N002 · First, the homework. Desk capitals of thirty and forty crore, rho zero point five. Total capital?
> 1 C: homework card "30 and 40 · rho 0.5 → EC?" · 2 H: 8 s


N003 · Thirty squared, nine hundred; forty squared, sixteen hundred; two times zero point five times thirty times forty, twelve hundred. Three thousand seven hundred; square root, sixty point eight three crore.
> 1 C: keys "900 + 1600 + 1200 = 3700 · √ = 60.83" · 2 N: "EC = ₹60.83 cr (₹70 cr if simply added)" (D07 fact sheet F30)


N004 · And one name from last class. RAROC or RORAC: in which is the return adjusted for risk?
> 1 C: card "Return adjusted: RAROC or RORAC?" · 2 H: 3 s


N005 · RAROC, risk-adjusted return on capital: expected loss comes off the return, then it is divided by economic capital. RORAC divides an ordinary return by risk-adjusted capital.
> 1 N: "RAROC: return adjusted ✓ · RORAC: capital adjusted" (D07 fact sheet F33)


## Opening · Two loans, one rate

N006 · Sahana's files. Two loans of fifty crore each, both at ten per cent, both with the same funding and running cost of seven per cent.
> 1 N: "Loan A ₹50 cr · Loan B ₹50 cr · both 10 % · cost 7 %" (illustrative)


N007 · Loan A goes to a strong double-A borrower. Loan B goes to a weaker double-B borrower.
> 1 S: two borrower cards "AA" and "BB"


N008 · Both seem to earn three per cent over cost. Are they equally good for the bank?
> 1 C: card "Same 10 %, same 3 % spread → equally good?" · 2 H: 4 s


N009 · Keep your answer; chapter two settles it with numbers.
> 1 N: goal bar "RAROC → Pricing for risk → Two desks → EVA"


## Chapter 1 · RAROC in three steps

N010 · Every RAROC follows three steps. One, measure the risk, from the spread of possible losses.
> 1 S: step 1 "Measure risk" [F4]


N011 · Two, allocate economic capital for that risk, at a confidence level and a horizon, say ninety-nine per cent over one year.
> 1 S: step 2 "Allocate economic capital (e.g. 99 %, 1 year)" [F4]


N012 · Three, measure performance: the risk-adjusted return divided by that capital.
> 1 S: step 3 "Measure: return ÷ capital" [F4]


N013 · The formula: revenue, minus costs, minus expected loss, all divided by economic capital.
> 1 B: box "RAROC = (Revenue − Costs − EL) ÷ Economic capital" [F5]


N014 · Some books write it shorter: expected profit over risk-adjusted capital. Three crore of expected profit on twenty crore of capital is fifteen per cent.
> 1 N: "Short form: expected profit ÷ risk-adjusted capital · 3 ÷ 20 = 15 %" [F5]


N015 · The meaning and formula of RAROC came in June twenty twenty-three.
> 1 C: past-exam badge "Jun 2023: RAROC meaning and formula"


N016 · The hurdle rate is the least return the bank accepts on capital, tied to its cost of equity. Above the hurdle, value is created; below it, value is destroyed.
> 1 B: hurdle line "RAROC > hurdle → value created · < hurdle → destroyed" [F8, F9]


N017 · Sum one. A hundred-crore loan earns eleven point five crore, and costs eight point two crore.
> 1 N: "Loan ₹100 cr · revenue ₹11.50 cr · costs ₹8.20 cr" (illustrative)


N018 · P-D, probability of default, one per cent; L-G-D, loss given default, fifty per cent. Economic capital, ten crore. Hurdle, fifteen per cent.
> 1 N: "PD 1 % · LGD 50 % · EC ₹10 cr · hurdle 15 %"


N019 · Expected loss first. Key in one hundred, times, one, per cent, times, fifty, per cent: zero point five crore.
> 1 C: keys "100 × 1 % × 50 % = 0.5" [F1]


N020 · Eleven point five minus eight point two minus zero point five: two point eight crore.
> 1 C: keys "11.5 − 8.2 − 0.5 = 2.8" [F5]


N021 · Divide by ten, times one hundred: twenty-eight per cent. Above the fifteen per cent hurdle, so the loan is accepted.
> 1 C: keys "2.8 ÷ 10 × 100 = 28" · 2 B: box "RAROC 28 % > 15 % → accept" [F5, F9]


N022 · Two slips. Leave out expected loss and you get thirty-three per cent. Divide by the loan, not the capital, and you get two point eight.
> 1 C: trap card "No EL → 33 % ✗ · ÷ loan → 2.8 % ✗ · 28 % ✓" [F6, F7]


N023 · Two more. Check crore against lakh before dividing. And ignore planted figures like the bank's C-R-A-R, its capital to risk-weighted assets ratio, or its total assets: RAROC uses the capital allocated to this risk.
> 1 C: trap card "crore vs lakh · CRAR and total assets are distractors · ÷ allocated EC" [F6]


N024 · Quick check. A bank lifts its R-O-E, return on equity, by cutting equity and borrowing more. Is its risk-adjusted performance better?
> 1 C: card "ROE up through more leverage → better risk-adjusted performance?" · 2 H: 3 s


N025 · No. Leverage lifts R-O-E without charging for the extra risk. RAROC charges for it through capital.
> 1 N: "No ✓ · leverage inflates ROE · RAROC charges risk via EC" [F11, F12]


## Chapter 2 · Same rate, different return, and the right price

N026 · Back to Sahana's loans. Revenue, five crore each; cost, three and a half crore each. The hurdle is sixteen per cent.
> 1 N: "Revenue ₹5 cr · cost ₹3.5 cr · hurdle 16 %" (illustrative)


N027 · Loan A: expected loss zero point one crore, economic capital four crore. Loan B: expected loss zero point four, capital eight.
> 1 N: "A: EL 0.1 · EC 4 | B: EL 0.4 · EC 8"


N028 · Loan A. Five minus three point five minus zero point one: one point four. Over four: thirty-five per cent.
> 1 C: keys "5 − 3.5 − 0.1 = 1.4 · 1.4 ÷ 4 × 100 = 35" [F5]


N029 · Your turn: Loan B.
> 1 C: card "Loan B: RAROC?" · 2 H: 15 s


N030 · Five minus three point five minus zero point four: one point one. Over eight: thirteen point seven five per cent. Below the sixteen per cent hurdle.
> 1 C: keys "5 − 3.5 − 0.4 = 1.1 · 1.1 ÷ 8 × 100 = 13.75" · 2 N: "13.75 % < 16 % ✗" [F5, F9]


N031 · So the same ten per cent hides thirty-five against thirteen point seven five. The riskier loan has more expected loss on top and needs more capital below.
> 1 G: "35 %" vs "13.75 %" · 2 N: "Riskier: EL ↑ (numerator ↓) · EC ↑ (denominator ↑)" [F16]


N032 · Then what rate should Loan B carry? Four parts: funding cost, running cost, expected loss, and a charge for the capital it ties up.
> 1 B: box "Minimum rate = cost + EL % + (EC % × hurdle)" [F13, F14]


N033 · Loan B's capital is eight crore on fifty: sixteen per cent of the loan. Times the sixteen per cent hurdle: two point five six per cent.
> 1 C: keys "8 ÷ 50 × 100 = 16 · 16 × 16 ÷ 100 = 2.56" [F14]


N034 · Expected loss is zero point four on fifty: zero point eight per cent. Seven plus zero point eight plus two point five six: ten point three six per cent.
> 1 C: keys "0.4 ÷ 50 × 100 = 0.8 · 7 + 0.8 + 2.56 = 10.36" · 2 B: box "Minimum rate 10.36 %" [F14]


N035 · At ten per cent, Loan B is underpriced by thirty-six basis points.
> 1 N: "10.36 − 10.00 = 0.36 % = 36 bps short" [F14]


N036 · R-B-I's lending-rate rules say the same in their own words: the credit risk premium must reflect the borrower's rating and expected loss.
> 1 N: "Credit risk premium: from a rating / scoring model · reflects expected loss" [F15]


## Chapter 3 · Two desks, equal profit

N037 · Mr. Venkat has two treasury desks. Each made six crore this year. Did they perform equally?
> 1 S: two desks on a scale, each "₹6 cr" · 2 C: card "Equal profit → equal performance?" · 2 H: 3 s


N038 · Not until we see the risk. Risk-adjusted performance measurement, R-A-P-M, divides profit by the risk capital each desk needs.
> 1 B: box "RAPM = profit ÷ risk capital × 100" [F17, F19]


N039 · On a trading desk, risk capital is z, the confidence multiplier, times the position, times the volatility of its returns.
> 1 B: box "Risk capital = z × position × volatility" [F18]


N040 · z is one point six four five at ninety-five per cent, and two point three three at ninety-nine. Keep both in memory in case a question gives only the confidence level.
> 1 C: card "z: 95 % → 1.645 · 99 % → 2.33" [F20]


N041 · The foreign exchange desk: a two-hundred-crore book, six per cent volatility, ninety-nine per cent confidence.
> 1 N: "FX desk: ₹200 cr · σ 6 % · z 2.33" (illustrative)


N042 · Two hundred, times, six, per cent: twelve crore. Times two point three three: twenty-seven point nine six crore of risk capital.
> 1 C: keys "200 × 6 % = 12 · 12 × 2.33 = 27.96" [F18]


N043 · Six over twenty-seven point nine six, times one hundred: twenty-one point four six per cent.
> 1 C: keys "6 ÷ 27.96 × 100 = 21.46" · 2 N: "FX RAPM 21.46 %" [F19]


N044 · Your turn: the bond desk. One hundred fifty crore, twelve per cent volatility, the same six crore profit, the same confidence.
> 1 C: card "Bond desk: ₹150 cr · σ 12 % · ₹6 cr · z 2.33 → RAPM?" · 2 H: 15 s


N045 · One hundred fifty times twelve per cent: eighteen. Times two point three three: forty-one point nine four. Six over that: fourteen point three one per cent.
> 1 C: keys "150 × 12 % = 18 · 18 × 2.33 = 41.94 · 6 ÷ 41.94 × 100 = 14.31" [F18, F19]


N046 · Skip z and the bond desk shows thirty-three point three three per cent, two point three three times too high.
> 1 C: trap card "No z → 33.33 % ✗ · 14.31 % ✓" [F18]


N047 · Same rupee profit, but the foreign exchange desk earned more per rupee of risk capital.
> 1 G: "21.46 % vs 14.31 %" [F17]


N048 · Quick check. A desk's volatility doubles; profit and position stay the same. Its R-A-P-M?
> 1 C: card "Volatility × 2 → RAPM?" · 2 H: 3 s


N049 · Halves. Risk capital doubles below the line.
> 1 N: "RAPM ÷ 2 ✓" [F19]


## Chapter 4 · EVA: value after every cost

N050 · RAROC is a per cent. Economic value added, E-V-A, is a rupee figure: profit after tax, minus capital times the cost of capital.
> 1 B: box "EVA = PAT − (capital × cost of capital)" [F24]


N051 · The cost of capital multiplies the capital, never the profit. Profit sixty crore, capital twenty, cost ten per cent: E-V-A is sixty minus two, fifty-eight.
> 1 C: keys "20 × 10 % = 2 · 60 − 2 = 58" · 2 C: trap card "10 % of profit → 54 ✗ · 10 % of capital → 58 ✓" [F24, F25]


N052 · Short E-V-A numericals came in July twenty twenty-four and again in December twenty twenty-six.
> 1 C: past-exam badge "Jul 2024 · Dec 2026: EVA numericals"


N053 · Where does the cost of capital come from? Two quick refreshers. The cost of equity, by C-A-P-M, the capital asset pricing model.
> 1 C: names-first card "CAPM: cost of equity" [F21]


N054 · Cost of equity is the risk-free rate, plus beta times the market return minus the risk-free rate.
> 1 B: box "Ke = Rf + β × (Rm − Rf)" [F21]


N055 · R-B-I's lending-rate directions themselves name C-A-P-M as a way for a bank to set its cost of equity.
> 1 N: "Interest Rates on Advances Directions, Annex: CAPM for cost of equity" [F22]


N056 · Then the weighted average cost of capital, W-A-C-C, blends equity and debt, with debt after tax: debt interest saves tax, equity returns do not.
> 1 B: box "WACC = We × Ke + Wd × Kd × (1 − t)" [F23]


N057 · A bank with one thousand crore of capital. Risk-free seven per cent, market thirteen, beta one point two five.
> 1 N: "Capital ₹1,000 cr · Rf 7 % · Rm 13 % · β 1.25" (illustrative)


N058 · Thirteen minus seven: six. Times one point two five: seven point five. Plus seven: cost of equity fourteen point five per cent.
> 1 C: keys "13 − 7 = 6 × 1.25 = 7.5 + 7 = 14.5" [F21]


N059 · Equity forty per cent, debt sixty, debt cost eight per cent before tax, tax twenty-five per cent. Eight times zero point seven five: six per cent after tax.
> 1 C: keys "8 × 0.75 = 6" [F23]


N060 · Zero point four times fourteen point five: five point eight. Zero point six times six: three point six. W-A-C-C: nine point four per cent.
> 1 C: keys "0.4 × 14.5 = 5.8 · 0.6 × 6 = 3.6 · 5.8 + 3.6 = 9.4" · 2 B: box "WACC 9.40 %" [F23]


N061 · Your turn. Operating profit after tax, before interest, eighty-five crore on that thousand crore. E-V-A?
> 1 C: card "NOPAT ₹85 cr · capital ₹1,000 cr · WACC 9.4 % → EVA?" · 2 H: 15 s


N062 · One thousand times nine point four per cent: ninety-four crore charge. Eighty-five minus ninety-four: minus nine crore.
> 1 C: keys "1000 × 9.4 % = 94 · 85 − 94 = −9" · 2 N: "EVA = −₹9 cr" [F24, F25]


N063 · Eighty-five crore of profit, yet nine crore of value destroyed. Accounting profit charges only for debt; E-V-A charges for equity too.
> 1 N: "Profit counts debt cost only · EVA counts debt + equity" [F25]


N064 · Match the pieces. With the weighted cost of all capital, use profit before interest. If the profit given is already after interest, charge only the equity, at its cost.
> 1 N: "WACC × all capital ↔ profit before interest (NOPAT) · profit after interest ↔ equity × Ke" [F24]


N065 · One contrast exams like: earnings at risk is this year's possible rupee loss in N-I-I, net interest income, from rate moves. RAROC is return on economic capital, in per cent.
> 1 C: card "EaR: 1-year ₹ NII loss from rate moves · RAROC: % return on EC" [F27, F28]


N066 · Quick check. A loan's RAROC exactly equals its hurdle. Its E-V-A?
> 1 C: card "RAROC = hurdle → EVA?" · 2 H: 3 s


N067 · Zero, when E-V-A is charged on that loan's capital at the hurdle rate: the return just covers the capital charge.
> 1 N: "EVA = 0 ✓" [F26]


## Close

N068 · Now one full case, the way today's papers set it. South Bank's corporate desk.
> 1 S: case folder "Corporate desk (illustrative)"


N068a · Capital eight hundred crore, half equity, half debt. The bank's C-R-A-R is twelve per cent. The desk's operating profit after tax, before interest, eighty-six crore.
> 1 N: "Capital ₹800 cr · 50 / 50 · CRAR 12 % (distractor) · NOPAT ₹86 cr"


N068b · Risk-free six per cent, market twelve, beta one point two. Debt costs ten per cent before tax; tax is thirty per cent.
> 1 N: "Rf 6 % · Rm 12 % · β 1.2 · Kd 10 % · t 30 %"


N068c · Step one: the cost of equity.
> 1 C: step card "1. Ke?" · 2 H: 6 s


N068d · Twelve minus six: six. Times one point two: seven point two. Plus six: thirteen point two per cent. The twelve per cent C-R-A-R plays no part.
> 1 C: keys "12 − 6 = 6 × 1.2 = 7.2 + 6 = 13.2" · 2 N: "Ke 13.2 % · CRAR ignored" [F21]


N068e · Step two: debt after tax, and the W-A-C-C.
> 1 C: step card "2. Kd after tax? WACC?" · 2 H: 8 s


N068f · Ten times zero point seven: seven per cent. Half of thirteen point two, six point six; half of seven, three point five. W-A-C-C ten point one per cent.
> 1 C: keys "10 × 0.7 = 7 · 0.5 × 13.2 = 6.6 · 0.5 × 7 = 3.5 · 6.6 + 3.5 = 10.1" [F23]


N068g · Step three: the desk's E-V-A.
> 1 C: step card "3. EVA?" · 2 H: 6 s


N068h · Eight hundred times ten point one per cent: eighty point eight crore. Eighty-six minus eighty point eight: plus five point two crore. Value created.
> 1 C: keys "800 × 10.1 % = 80.8 · 86 − 80.8 = 5.2" · 2 N: "EVA +₹5.20 cr" [F24]


N068i · Step four: a new loan of one hundred twenty crore earns thirteen point two crore, costs nine point six. P-D one and a half per cent, L-G-D forty, capital fifteen crore. The hurdle is the cost of equity. Accept?
> 1 C: step card "4. ₹120 cr loan: revenue 13.2 · costs 9.6 · PD 1.5 % · LGD 40 % · EC 15 · hurdle 13.2 % → RAROC?" · 2 H: 12 s


N068j · Expected loss: one hundred twenty, times one and a half per cent, times forty per cent, zero point seven two. Thirteen point two minus nine point six minus zero point seven two: two point eight eight.
> 1 C: keys "120 × 1.5 % × 40 % = 0.72 · 13.2 − 9.6 − 0.72 = 2.88" [F1, F5]


N068k · Over fifteen: nineteen point two per cent, six points above the hurdle. Accept.
> 1 C: keys "2.88 ÷ 15 × 100 = 19.2" · 2 N: "19.2 % > 13.2 % → accept" [F9]


N069 · Now seven questions the way past papers put them: sums with no options, a which-is-not, and statements to judge.
> 1 C: round card "Past-paper round · 7 questions"


N070 · One, with no options. Profit after tax one hundred forty crore, capital two hundred fifty, cost of capital twelve per cent. E-V-A?
> 1 C: card "PAT 140 · capital 250 · k 12 % → EVA? (no options)" · 2 H: 6 s


N071 · One hundred ten crore. The charge is two hundred fifty times twelve per cent, thirty.
> 1 C: keys "250 × 12 % = 30 · 140 − 30 = 110" [F24]


N072 · Two, with no options. An eighty-crore loan earns nine point two crore, costs six point four. P-D two per cent, L-G-D fifty, capital eight crore. RAROC?
> 1 C: card "₹80 cr · revenue 9.2 · costs 6.4 · PD 2 % · LGD 50 % · EC 8 → RAROC?" · 2 H: 8 s


N073 · Twenty-five per cent. Expected loss zero point eight; return two; two over eight.
> 1 C: keys "80 × 2 % × 50 % = 0.8 · 9.2 − 6.4 − 0.8 = 2 · 2 ÷ 8 × 100 = 25" [F5]


N074 · Three. Which is not true? RAROC takes off expected loss. RAROC divides by allocated capital. More leverage improves RAROC just as it improves R-O-E. RAROC below the hurdle destroys value.
> 1 C: card "NOT true: (a) EL deducted (b) ÷ allocated EC (c) leverage improves RAROC like ROE (d) below hurdle destroys value" · 2 H: 6 s


N075 · The third. Leverage flatters R-O-E; RAROC charges for the risk.
> 1 N: "(c) ✓ not true" [F11, F12]


N076 · Four. Which are correct about E-V-A? It is a rupee figure. Positive profit means positive E-V-A. It charges for both debt and equity.
> 1 C: card "(i) rupee figure (ii) profit > 0 → EVA > 0 (iii) charges debt and equity" · 2 H: 6 s


N077 · One and three. Profit can be positive while E-V-A is negative.
> 1 N: "(i) ✓ (iii) ✓ · (ii) ✗" [F25]


N078 · Five, with no options. Funding cost six point five per cent, running cost one point one, expected loss zero point six, capital twelve per cent of the loan, hurdle fifteen. The minimum rate?
> 1 C: card "6.5 + 1.1 + 0.6 + (12 % × 15 %) → minimum rate?" · 2 H: 8 s


N079 · Ten per cent. The capital charge is twelve times fifteen over one hundred, one point eight.
> 1 C: keys "12 × 15 ÷ 100 = 1.8 · 6.5 + 1.1 + 0.6 + 1.8 = 10" [F14]


N080 · Six. An equity desk: one hundred crore, eight per cent volatility, profit four point nine five crore, z one point six five. R-A-P-M?
> 1 C: card "₹100 cr · σ 8 % · profit 4.95 · z 1.65 → RAPM?" · 2 H: 8 s


N081 · Thirty-seven and a half per cent. Risk capital, thirteen point two crore; four point nine five over that.
> 1 C: keys "100 × 8 % × 1.65 = 13.2 · 4.95 ÷ 13.2 × 100 = 37.5" [F18, F19]


N082 · Seven. Risk-free six and a half per cent, market eleven and a half, beta one point four. Equity thirty per cent, debt seventy at nine per cent, tax thirty. W-A-C-C?
> 1 C: card "Rf 6.5 · Rm 11.5 · β 1.4 · 30 / 70 · Kd 9 · t 30 → WACC?" · 2 H: 10 s


N083 · Eight point four six per cent. Cost of equity thirteen point five; debt after tax six point three; four point zero five plus four point four one.
> 1 C: keys "6.5 + 1.4 × 5 = 13.5 · 9 × 0.7 = 6.3 · 0.3 × 13.5 = 4.05 · 0.7 × 6.3 = 4.41 · 8.46" [F21, F23]


N084 · Three boxes on today's branch are empty. Say what goes in each before they fill.
> 1 M: branch with 3 empty boxes · 2 H: 5 s


N085 · RAROC: three steps, expected loss off the top, capital below, against the hurdle, and the price a risky loan needs. R-A-P-M: profit over z-scaled risk capital. E-V-A: profit minus capital times its cost.
> 1 M: fill "RAROC · RAPM · EVA" · 2 C: card "You can now: work a RAROC · price a loan for risk · compare two desks · find EVA"



N086 · [warmly] Return against risk, a fair price, and value after every cost: that completes Module D. The revision puts the whole map in one place.
> 1 S: notebook closes
