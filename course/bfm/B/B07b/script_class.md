# B07b · "Operational-risk capital and the full CRAR" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain Indian English; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B07 (v4 split: B07b = Operational-risk capital and the full CRAR; covers v3 depth additions 5, 7–10). Course order v4: B07 → B07b → B08.
* Syllabus: B3.10 (capital charge for operational risk), B6.4 (operational risk quantification, shared with B12), D2.2 (Pillar 1 minimum capital requirements: operational part and full CRAR).
* Facts: B07b_fact_sheet.md, rows cited as [F1]–[F31]. Sums: B07b_numericals.md (dual-verified in Python). Practice: B07b_practice.md.
* Rule version (opening card): "RBI (Commercial Banks – Prudential Norms on Capital Adequacy) Directions, 2025 · Sixth Amendment (18 May 2026, IFR removed) · Forthcoming Instructions 2025 & Second Amendment (23 Oct 2026, BIC × ILM coming 1 Apr 2027) · Credit SA, Market Risk SSA & CVA Directions 2026 (coming 1 Apr 2027) · BCBS OPE20, OPE25, OPE30 & CAP10 · as at 31 December 2026".
* Greeting / goodbye (new, verified unused in greetings.md): greeting "Hello everyone, welcome back to your study desk. Calculator beside you? Today we add the final risk bucket and test full C-R-A-R."; goodbye "All three risk buckets are in the jar and every ratio is checked. Rest well tonight, and I'll see you next class."
* Story: South Bank (illustrative). An RBI supervisory team writes three risk figures on the board and asks the finance team one blunt question: "Are you adequately capitalised?" All names, P&L figures, and capital numbers are illustrative and labelled so on screen.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; blank-map recall 5 s.
* Say it right: "C-R-A-R" (not "crar"); "R-W-A"; "B-I-A"; "T-S-A"; "A-M-A"; "B-I-C" and "I-L-M"; "C-E-T-one", "A-T-one", "C-C-B", "I-F-R"; "H-T-M" and "A-F-S"; "Schedule sixteen"; "twelve point five"; "eight thousand crore"; "two lakh forty thousand crore". Never speak lesson codes aloud.
* Not in this video: market-risk duration method and disallowances (previous class); full five-question capital case study, D-SIB surcharges, leverage ratio, dividend bands (next class); operational risk governance, event types, KRIs, RCSA (operational risk class).
* Length: 1,977 spoken words + ~2.3 min of holds ≈ 14.7 min at 150 wpm. Chapters: Warm-up & opening (~1.5 min) · Ch 1 Gross Income (~2.9 min) · Ch 2 BIA & multiplier (~2.9 min) · Ch 3 TSA, AMA & April 2027 SA (~3.4 min) · Ch 4 Full CRAR & guardrails (~3.3 min) · Close (~1.4 min).
* Cue-sheet legend: S scene · N note written on page · G glow · B board mark (circle/box/underline/strike) · M map node · C card · H hold.
* Stable pictures: Three RWA buckets (Credit, Market, Operational) pouring into one Total RWA jar, with the Capital Stack (CET1, AT1, Tier 2) standing beside it; Chapter 1 uses a Form B P&L strip; Chapter 2 uses a three-year Gross Income bar strip; Chapter 3 uses an eight-line beta table and a three-bucket rupee ladder; Chapter 4 brings the full jar and capital stack side by side.

---


## Warm-up & Opening Branch Moment

N001 · Hello everyone, welcome back to your study desk. Today we add the last risk bucket, and test the full C-R-A-R.
> 1 S: notebook page; opening rule-version card "as at 31 December 2026" on "welcome back" [F2, F30] · 2 N: title "Operational-Risk Capital & Full CRAR" on "final risk bucket"

N002 · Every sum today works on the eight keys of a basic calculator, so keep it beside you.
> 1 S: basic 8-function calculator icon on "basic calculator"

N003 · First, last class's sum. The market-risk capital charge was thirty-six crore. What's the market-risk R-W-A?
> 1 S: recall card "Market Risk Charge ₹36 cr → Market Risk RWA = ?" on "thirty-six crore" [F12] · H: 4 s

N004 · Four hundred and fifty crore. Thirty-six times twelve point five. A clean start.
> 1 N: "36 × 12.5 = ₹450 cr ✓" on "four hundred and fifty crore" [F12, F31]

N005 · One recall from our capital tiers class. With the Capital Conservation Buffer included, what is India's minimum C-E-T-one ratio?
> 1 C: recall card "Min CET1 + CCB in India = ?" on "minimum C-E-T-one" [F27] · H: 3 s

N006 · Eight percent. Five point five percent minimum plus two point five percent buffer. Keep that number close.
> 1 N: "5.5% + 2.5% = 8.0% ✓" on "Eight percent" [F27]

N007 · Why does today matter? Operational R-W-A and the full C-R-A-R came up in six of the last seven exam cycles, often as five-mark cases.
> 1 C: exam-signal badge "6 of 7 cycles · 5-mark cases" on "six of seven"

N008 · By the end, you'll work out gross income, operational R-W-A, and every capital ratio from scratch.
> 1 N: goal line "GI → Op RWA → Full CRAR" on "from scratch"

N009 · Picture South Bank again, with illustrative figures. Inspectors write three risk numbers on the board and ask: are you adequately capitalised?
> 1 S: whiteboard "South Bank (illustrative)" with three RWA buckets pouring into one jar on "three risk numbers" [F24]

N010 · Total C-R-A-R exceeds eleven point five percent, yet one officer says the bank still fails. Who is right?
> 1 C: split choice card "A: CRAR > 11.5% so pass · B: Could still fail" on "Who is right?" · H: 3 s

N011 · Is the officer wrong? Or do the layers inside capital tell a different story? Keep your guess. The last sum of today settles it.
> 1 S: board dims slightly, keeping the jar and empty third bucket visible on "chapter four"


---


## Chapter 1 · Gross Income Built from a P&L

N012 · Let's start with gross income, from a profit and loss account. But first, how do R-B-I's twenty twenty-five Directions define operational risk?
> 1 S: chapter title "1 · Gross Income from a P&L" on "Chapter one" · 2 N: term "Operational risk" written as spoken on "operational risk" [F1]

N013 · Loss from failed internal processes, people, systems, or external events. It includes legal risk, but excludes strategic and reputational risk.
> 1 N: "Processes · people · systems · external | + Legal | − Strategic, Reputational" on "legal risk" [F1]

N014 · Look at India's Pillar one approaches on thirty-one December twenty twenty-six. Credit uses Standardised Approach; market uses Standardised Duration Method.
> 1 C: "India on 31 Dec 2026" card: "Credit: SA · Market: Duration Method · Op Risk: BIA only" on "thirty-one December" [F3]

N015 · For operational risk, Basic Indicator Approach. B-I-A. Is India's sole mandatory Pillar one method. Neither T-S-A nor A-M-A is live here.
> 1 B: box around "BIA only (sole mandatory method)" on "sole mandatory" [F2]

N016 · B-I-A uses Gross Income. From J-A-I-I-B accounts, bank P&L takes net interest plus other income, less opex and provisions.
> 1 S: Form B P&L strip (NII + Other Income − Opex − Provisions = Net Profit) on "bank P&L" · 2 N: term "Gross Income (GI)" on "Gross Income" [F5]

N017 · Gross Income equals Net Interest Income plus Net Non-Interest Income, kept gross of provisions, write-offs, and all operating expenses.
> 1 N: "GI = NII + Net Non-Interest Income (gross of provisions & opex)" on "Net Interest Income" [F5, F6]

N018 · From Net Profit, add back Provisions and Contingencies including tax, add back Schedule sixteen Operating Expenses, then subtract six excluded items.
> 1 B: box "GI = Net Profit + Provisions & Tax + Opex (Sch 16) − 6 Exclusions" on "add back" [F8]

N019 · Here's a trap. Should outsourcing fees paid to vendors be deducted from gross income? Plenty of officers say yes. True or false?
> 1 C: trap prompt "Outsourcing fees paid: deduct or keep?" on "outsourcing fees" [F6] · H: 3 s

N020 · False. Gross Income stays gross of operating expenses including outsourcing fees paid, because outsourcing never erases operational risk.
> 1 C: side-by-side trap card "Wrong: deduct outsourcing fees | Right: keep inside Opex" on "stays gross" [F6]

N021 · The six exclusions, first three: prior-year provision reversals, profit on property disposal, and realised gains or losses on banking-book H-T-M securities.
> 1 N: "Exclude (1–3): prior prov. reversals · property disposal · HTM/AFS realised gains/losses" on "first three" [F7]

N022 · Next three exclusions: legal settlement income in the bank's favour, extraordinary or irregular items, and insurance income or claims.
> 1 N: "Exclude (4–6): legal settlements · extraordinary items · insurance income/claims" on "Next three" [F7]

N023 · One-off windfalls and insurance payouts do not show ongoing business scale, so R-B-I excludes them.
> 1 G: glow on the six exclusions list on "one-off windfalls" [F7]

N023a · Watch how examiners frame Gross Income traps: multi-statement questions often slip in outsourcing fees as a deduction, when outsourcing fees stay inside operating expenses while realised HTM gains and insurance claims are stripped out.
> 1 C: trap card "Outsourcing fees: not deducted · HTM gains, insurance claims: out"

N024 · Sum one for South Bank. Net profit one hundred and forty crore. Provisions and tax ninety. Operating expenses one hundred and seventy, including twelve crore of outsourcing fees.
> 1 S: calculator card "NP 140 · Prov 90 · Opex 170 (incl. 12 outsourcing)" on "one forty crore" [F31]

N025 · Also inside the P&L: twenty-five crore realised H-T-M bond profit, fifteen crore insurance claim, and ten crore prior-year provision reversal.
> 1 N: "Exclusions: HTM gain 25 · Insurance claim 15 · Prior reversal 10" on "twenty-five crore" [F7, F31]

N026 · Key presses: one forty, plus ninety, plus one seventy, minus twenty-five, minus fifteen, minus ten, equals three hundred and fifty crore.
> 1 N: "140 + 90 + 170 − 25 − 15 − 10 = ₹350 cr ✓" on "three hundred fifty" [F8, F31]

N027 · Notice we left the twelve crore outsourcing fee inside one seventy. Gross Income is three hundred fifty crore.
> 1 B: box "GI = ₹350 cr" on "three hundred fifty" [F6, F31]

N028 · Two quick ones on gross income. One. Does operational risk include strategic risk? Two. Are realised H-T-M bond gains part of gross income?
> 1 S: pause card "Ch 1 Check (2 Qs)" on "Pause check" · H: 4 s

N029 · Answers: one, no. It includes legal risk, not strategic or reputational risk. Two, no. Banking-book realised security gains are excluded.
> 1 N: "1. No (legal only) · 2. No (excluded) ✓" on "Answers" [F1, F7]

N030 · So build gross income from net profit: add back provisions and operating expenses, then strip out the six exclusions.
> 1 S: chapter 1 summary strip dims to grey on "One thing to remember"


---


## Chapter 2 · Basic Indicator Approach and the 12.5 Multiplier

N031 · Now we turn gross income into operational R-W-A. But first. Do we subtract outsourcing fees paid when we work out gross income?
> 1 S: chapter title "2 · BIA and the 12.5 Multiplier" on "Chapter two" · 2 C: recall prompt "Outsourcing fees paid?" on "subtract outsourcing" [F6] · H: 3 s

N032 · No. Outsourcing fees stay inside operating expenses. Now, how does B-I-A convert Gross Income into a capital charge?
> 1 N: "Keep inside Opex ✓" on "stay inside" [F6]

N033 · Under B-I-A, the bank holds fifteen percent. Called alpha. Of average positive annual Gross Income over the last three completed years.
> 1 N: term "Alpha (α) = 15%" · 2 B: box "KBIA = [∑(positive GI × 15%)] ÷ n" on "fifteen percent" [F9]

N033a · The fifteen percent BIA alpha and three-year positive Gross Income rule have come up in every exam cycle since December twenty twenty-three.
> 1 C: badge "Asked: every cycle since Dec 2023"

N034 · Write this down: if any year has zero or negative Gross Income, drop that year from both numerator and denominator.
> 1 B: underline "DROP ≤ 0 years from BOTH numerator & denominator" on "Write this down" [F10]

N035 · It's a three-year average, so surely we still divide by three? Most people do. Let's test that on South Bank.
> 1 C: misconception card "Divide by 3 or by n?" on "divide by three" [F10] · H: 3 s

N036 · Three-year Gross Income is three fifty crore in year one, minus sixty crore in year two, and four fifty in year three.
> 1 S: 3-year bar strip "Y1: ₹350 cr · Y2: −₹60 cr · Y3: ₹450 cr" on "three fifty crore" [F31]

N037 · Year two is negative, so cross it out completely. Two positive years remain, so n equals two, not three.
> 1 B: strike through "Y2: −₹60 cr" · 2 N: "n = 2 (positive years only)" on "n equals two" [F10, F31]

N038 · Key presses: three fifty plus four fifty equals eight hundred. Divide by two: four hundred crore average Gross Income.
> 1 N: "350 + 450 = 800 ÷ 2 = ₹400 cr" on "four hundred crore" [F9, F31]

N039 · Multiply by alpha: four hundred times fifteen percent equals sixty crore. That's South Bank's operational risk capital charge.
> 1 N: "400 × 15% = ₹60 cr (KBIA)" on "sixty crore" [F9, F31]

N040 · Two classic wrong answers: dividing eight hundred by three gives forty crore; including minus sixty gives thirty-seven crore. Both fail.
> 1 C: error-analysis card "Wrong: ÷3 → ₹40 cr | incl. −60 → ₹37 cr | Right: ₹60 cr" on "Two classic wrong" [F10, F31]

N041 · Why drop negative years? A loss year should never shrink your capital cushion; if negative income distorts Pillar one, Pillar two applies.
> 1 N: "Loss year ≠ lower capital · Pillar 2 backup" on "Pillar two" [F10]

N041a · What if a data breach or major fraud pushes operational risk up? To protect capital adequacy, a bank strengthens internal controls and risk management systems, reduces operational RWA, or adds eligible capital.
> 1 N: "Op risk up → better controls · lower op RWA · more capital"

N042 · Now convert sixty crore capital charge into Operational Risk R-W-A. Multiply by twelve point five, or by one hundred divided by nine?
> 1 C: trap prompt "Charge → RWA: × 12.5 or × 100/9 (11.11)?" on "twelve point five" [F12] · H: 3 s

N043 · Always multiply by twelve point five. Even though India's minimum C-R-A-R is nine percent, R-B-I and Basel prescribe twelve point five.
> 1 C: side-by-side trap card "Wrong: × 100/9 (11.11) → ₹666.67 cr | Right: × 12.5 → ₹750 cr" on "twelve point five" [F12, F31]

N043a · Watch the multiplier trap: the factor is twelve point five, never one hundred over nine, which is eleven point one one, even though India's minimum CRAR is nine percent. Options often show both.
> 1 C: trap card "12.5 ✓ · 11.11 ✗"

N044 · Key presses: sixty times twelve point five equals seven hundred fifty crore. That fills the third R-W-A bucket on our board.
> 1 N: "60 × 12.5 = ₹750 cr Op RWA ✓" on "seven hundred fifty" [F12, F31] · 2 M: map node "Operational RWA" appears on Branch 4

N045 · Two quick ones. One. What is alpha under B-I-A? Two. If one year has zero gross income, is n three, or two?
> 1 S: pause card "Ch 2 Check (2 Qs)" on "Pause check" · H: 4 s

N046 · Answers: one, fifteen percent. Two, n equals two. Both zero and negative years drop from numerator and denominator.
> 1 N: "1. 15% · 2. n = 2 (zero & negative dropped) ✓" on "Answers" [F9, F10]

N047 · So under B-I-A, drop zero or negative years from both the top and the bottom, then multiply by twelve point five.
> 1 S: chapter 2 notes dim to grey on "One thing to remember"


---


## Chapter 3 · TSA Business Lines, AMA, and the Coming April 2027 Standardised Approach

N048 · Now T-S-A, A-M-A, and the April twenty twenty-seven shift. But first: which multiplier turns an operational capital charge into R-W-A?
> 1 S: chapter title "3 · TSA, AMA & Coming 1 Apr 2027 SA" on "Chapter three" · 2 C: recall prompt "Charge → RWA factor?" on "which multiplier" [F12] · H: 3 s

N049 · Twelve point five. Never eleven point one one. Although India uses B-I-A today, the exam still tests Basel two's T-S-A.
> 1 N: "× 12.5 ✓" on "Twelve point five" [F12] · 2 N: term "The Standardised Approach (TSA)" on "T-S-A" [F2, F13]

N050 · T-S-A splits bank activities into eight business lines across three beta rates: eighteen percent, fifteen percent, and twelve percent.
> 1 S: 3-column beta table (18% | 15% | 12%) on "eight business lines" [F13]

N050a · TSA business lines and their twelve, fifteen, and eighteen percent beta factors have come up in five cycles, from December twenty twenty-three to December twenty twenty-six.
> 1 C: badge "Asked: Dec 2023 → Dec 2026"

N050b · Alongside the eight business lines, Basel classifies operational risk losses into seven event types: internal fraud, external fraud, employment practices and workplace safety, clients products and business practices, damage to physical assets, business disruption and system failures, and execution delivery and process management.
> 1 N: "Seven event types" (list)

N051 · Eighteen percent. The highest risk trio: Corporate Finance, Trading and Sales, and Payment and Settlement. Three lines, all eighteen percent.
> 1 N: "18%: Corp Finance · Trading & Sales · Payment & Settlement" on "Corporate Finance" [F14]

N052 · Fifteen percent. The middle pair: Commercial Banking and Agency Services. Just two lines sit at fifteen percent.
> 1 N: "15%: Commercial Banking · Agency Services" on "Commercial Banking" [F15]

N053 · Twelve percent. The retail and fund trio: Retail Banking, Asset Management, and Retail Brokerage. Three plus two plus three equals eight.
> 1 N: "12%: Retail Banking · Asset Mgmt · Retail Brokerage" on "Retail Banking" [F16]

N053a · Examiners also map branch activities to these eight lines: escrow accounts and corporate agency mandates sit in Agency Services at fifteen percent, mergers and underwriting sit in Corporate Finance at eighteen percent, and clearing and settlement sit in Payment and Settlement at eighteen percent.
> 1 N: "Escrow, agency → Agency 15 % · M&A → Corp Finance 18 % · clearing → Payment 18 %"

N053b · Corporate, project, and export lending sit in Commercial Banking at fifteen percent, while retail loans, deposits, and cards sit in Retail Banking at twelve percent.
> 1 N: "Corporate lending → Commercial 15 % · retail → Retail 12 %"

N054 · Mapping exception: any activity that cannot be mapped to a business line goes to the highest beta. Eighteen percent.
> 1 N: "Unmappable activity → 18% (highest)" on "eighteen percent" [F18]

N054a · Watch for without-option questions that ask for a single beta or the gap between two lines, such as Corporate Finance at eighteen percent minus Retail Banking at twelve percent giving six percentage points.
> 1 S: "18 − 12 = 6 points"

N055 · Now the sharpest B-I-A versus T-S-A trap. Under T-S-A, what happens when a whole year's combined charge across eight lines is negative?
> 1 C: trap prompt "TSA negative year total: drop from denominator?" on "combined charge" [F17] · H: 3 s

N056 · Most people guess: drop it, as in B-I-A. No. Negative lines offset positive lines within the year. A negative year becomes zero, and the denominator stays three.
> 1 C: side-by-side trap card "BIA: drop ≤0 from BOTH | TSA: year floor = 0, denominator stays 3" on "denominator stays three" [F10, F17]

N057 · A T-S-A drill, and you do more of it. Retail banking two hundred at twelve percent. Commercial banking one hundred and twenty at fifteen percent. Trading and sales one hundred at eighteen percent.
> 1 S: calculator card "Retail 200×12% · Comm 120×15% · T&S 100×18% · CorpFin −50×18%" on "Retail Banking" [F14, F15, F16, F31]

N058 · Add one twist: Corporate Finance is minus fifty crore at eighteen percent. Take eight seconds to find the year's total charge.
> 1 N: "24 + 18 + 18 − 9 = ?" on "minus fifty crore" [F17, F31] · H: 8 s

N059 · Twenty-four plus eighteen plus eighteen minus nine equals fifty-one crore. Corporate Finance's minus nine offset the positive lines in that year.
> 1 N: "24 + 18 + 18 − 9 = ₹51 cr ✓" on "fifty-one crore" [F17, F31]

N059a · To turn a TSA capital charge into Operational RWA, apply the same twelve point five multiplier, so fifty-one crore times twelve point five equals six hundred and thirty-seven point five crore.
> 1 S: "51 × 12.5 = 637.5"

N060 · Quick pointer to A-M-A, Advanced Measurement Approach: internal model with supervisory approval, ninety-nine point nine percent confidence over one year, and four data elements.
> 1 C: pointer card "AMA (detail in Op Risk class): 99.9%/1-yr · 4 elements · 20% ins. cap · not live" on "ninety-nine point nine" [F19]

N061 · Insurance relief under A-M-A is capped at twenty percent. We cover A-M-A's four elements fully in our operational risk class.
> 1 N: "AMA insurance cap = 20% (not live in India)" on "twenty percent" [F19]

N061a · Also watch NOT or EXCEPT traps on the three legacy Basel II operational risk approaches, BIA, TSA, and AMA,: examiners routinely plant Foundation Internal Ratings-Based Approach, or F-IRB, as the wrong option because F-IRB is a credit risk method.
> 1 C: trap card "F-IRB = credit risk, not op risk"

N062 · Now the major update. Issued, coming one April twenty twenty-seven. R-B-I replaces B-I-A with one Basel three Standardised Approach, no parallel run.
> 1 C: "ISSUED, COMING 1 APR 2027" card: "Basel III SA: ORC = BIC × ILM (replaces BIA, no parallel run)" on "one April twenty twenty-seven" [F4, F20]

N063 · The formula is B-I-C times I-L-M. Business Indicator sums Interest-Lease-Dividend, Services, and Financial components, averaged over three years.
> 1 N: "BI = ILDC + SC + FC · ORC = BIC × ILM · Op RWA = ORC × 12.5" on "B-I-C times I-L-M" [F20, F21]

N064 · Know R-B-I's rupee buckets, not euro buckets: up to eight thousand crore at twelve percent; up to two lakh forty thousand crore at fifteen.
> 1 S: 3-bucket rupee ladder "≤₹8,000 cr: 12% | >₹8,000–₹2,40,000 cr: 15% | >₹2,40,000 cr: 18%" on "eight thousand crore" [F22]

N065 · Bucket three above two lakh forty thousand crore attracts eighteen percent. Bucket one sets I-L-M to one; Buckets two and three use ten-year net losses.
> 1 N: "Bucket 3 >₹2,40,000 cr: 18% · Bkt 1 ILM=1 · Bkt 2–3: 10-yr (min 5-yr) ≥₹1,00,000" on "eighteen percent" [F22, F23]

N066 · Note that Credit S-A, Market Risk S-S-A, C-V-A, and this operational approach are all issued, coming one April twenty twenty-seven.
> 1 C: "1 Apr 2027 Package" strip: "Credit SA · Market SSA · CVA (BA-CVA) · Op Risk (BIC×ILM)" on "one April twenty twenty-seven" [F4]

N067 · Two questions on T-S-A and what's coming. One. What beta applies to agency services under T-S-A? Two. What is R-B-I's bucket one rupee ceiling for twenty twenty-seven?
> 1 S: pause card "Ch 3 Check (2 Qs)" on "Pause check" · H: 4 s

N068 · Answers: one, fifteen percent. Paired with Commercial Banking. Two, eight thousand crore rupees at twelve percent, with I-L-M equal to one.
> 1 N: "1. 15% (Agency Services) · 2. ≤₹8,000 cr (12%, ILM=1) ✓" on "Answers" [F15, F22, F23]

N069 · So T-S-A keeps three in the denominator on negative years, and B-I-C times I-L-M starts in April twenty twenty-seven.
> 1 S: chapter 3 notes dim to grey on "One thing to remember"


---


## Chapter 4 · Total RWA, Full CRAR, and Capital Guardrails

N070 · Now we pour all three buckets into the jar and check the full C-R-A-R. But first: which three T-S-A lines carry an eighteen percent beta?
> 1 S: chapter title "4 · Total RWA & Full CRAR" on "Chapter four" · 2 C: recall prompt "Three 18% TSA lines?" on "eighteen percent" [F14] · H: 3 s

N071 · Corporate finance, trading and sales, and payment and settlement. Now bring back South Bank's whiteboard and its capital stack.
> 1 S: Total RWA jar (Credit + Market + Op) beside Capital Stack (CET1, AT1, Tier 2) on "South Bank" [F14, F24]

N072 · Total R-W-A equals Credit R-W-A plus Market R-W-A plus Operational R-W-A. Every capital ratio divides a capital tier by this same Total R-W-A.
> 1 B: box "Total RWA = Credit RWA + Market RWA + Op RWA" on "Total R-W-A" [F24]

N072a · Examiners often mix units in one prompt by giving Credit RWA alongside Market Risk and Operational Risk capital charges: use Total RWA equals Credit RWA plus twelve point five times the sum of Market Risk capital charge and Operational Risk capital charge. Never add a raw capital charge directly to Credit RWA.
> 1 S: formula board "Total RWA = credit RWA + 12.5 × (market + op charge)"

N073 · Check all three ratios with the two point five percent C-C-B: C-E-T-one at least eight, Tier one nine point five, total C-R-A-R eleven point five.
> 1 N: "With CCB (2.5% CET1): CET1 ≥ 8.0% · Tier 1 ≥ 9.5% · CRAR ≥ 11.5%" on "eleven point five" [F27]

N073a · Full CRAR, CET1 with CCB, and AT1 capital from Total RWA have come up in past exams in December twenty twenty-three, June twenty twenty-five, and June twenty twenty-six.
> 1 C: badge "Asked: Dec 2023 · Jun 2025 · Jun 2026"

N074 · Clear three outdated traps before calculating. First: Tier three capital is gone under Basel three; only C-E-T-one, A-T-one, and Tier two exist.
> 1 C: trap card 1 "Tier 3 is GONE · Only CET1, AT1, Tier 2 exist" on "Tier three" [F25]

N075 · Second: within the nine percent minimum C-R-A-R, Tier two caps at two percent of R-W-A. Not the old "hundred percent of Tier one" rule.
> 1 C: trap card 2 "Tier 2 max 2.0% within 9% min · Gen. provisions ≤ 1.25% Credit RWA" on "two percent" [F28, F29]

N076 · Third, a fresh May twenty twenty-six rule: R-B-I's Sixth Amendment on eighteen May twenty twenty-six removed Investment Fluctuation Reserve from commercial banks' Tier two capital.
> 1 C: trap card 3 "18 May 2026: IFR REMOVED from commercial banks' Tier 2!" on "eighteen May twenty twenty-six" [F30]

N077 · If an exam sum slips I-F-R into a commercial bank's sheet, leave it out of Tier two.
> 1 B: strike through "IFR" in Tier 2 stack on "leave it out" [F30]

N078 · Your turn now. Fifteen seconds. South Bank has credit R-W-A seven thousand eight hundred and fifty, market R-W-A one thousand four hundred, and operational R-W-A seven hundred and fifty crore.
> 1 S: Your Turn card "RWAs: Credit 7,850 · Market 1,400 · Op 750 (Total = ?)" on "seven thousand eight fifty" [F24, F31]

N079 · Capital is C-E-T-one eight hundred and twenty, A-T-one one hundred and thirty, eligible Tier two two hundred and twenty, plus twenty crore of I-F-R. Check all three ratios, and the surplus.
> 1 N: "CET1 820 · AT1 130 · Tier 2 220 · (IFR 20 — ignore!)" on "eight twenty" [F30, F31] · H: 15 s

N080 · Check your calculator. Total R-W-A: seven thousand eight fifty plus one thousand four hundred plus seven fifty equals ten thousand crore.
> 1 N: "7850 + 1400 + 750 = ₹10,000 cr Total RWA ✓" on "ten thousand crore" [F24, F31]

N081 · C-E-T-one ratio: eight twenty divided by ten thousand times hundred equals eight point two zero percent. Passes eight percent.
> 1 N: "CET1 = 820 ÷ 10000 = 8.20% (≥ 8.0% ✓)" on "eight point two zero" [F27, F31]

N082 · Tier one capital: eight twenty plus one thirty equals nine fifty crore. Nine point five zero percent, right on the nine point five line.
> 1 N: "Tier 1 = 950 ÷ 10000 = 9.50% (≥ 9.5% ✓)" on "nine point five zero" [F27, F31]

N083 · Ignore the twenty crore I-F-R: total capital is nine fifty plus two twenty, one thousand one hundred seventy crore. C-R-A-R eleven point seven zero percent.
> 1 N: "Total Cap = 1,170 (no IFR) → CRAR = 11.70% (≥ 11.5% ✓)" on "eleven point seven zero" [F27, F30, F31]

N084 · Required capital at eleven point five percent is one thousand one hundred and fifty crore, leaving a twenty crore surplus. South Bank is adequately capitalised.
> 1 B: box "Surplus = 1,170 − 1,150 = ₹20 cr · PASS ✓" on "twenty crore surplus" [F27, F31] · 2 M: map node "Full CRAR" appears on Branch 4

N085 · Now the officer's point from the start. Even if C-R-A-R beats eleven point five percent, C-E-T-one below eight percent still fails. Always check all three layers.
> 1 G: glow on all three ratio checks on "Remember my opening question?" [F27]

N085a · Now try a full exam-style branch case where you derive every intermediate figure before checking capital adequacy.
> 1 C: title card "Case: Coastal Bank"

N085b · Coastal Bank reports Credit RWA twelve thousand seven hundred crore and Market Risk capital charge sixty-four crore. Three-year Gross Income is six hundred crore in year one, minus one hundred and twenty crore in year two, and one thousand crore in year three. Capital held is CET1 one thousand one hundred and seventy crore, AT1 two hundred and seventy crore and eligible Tier two three hundred crore.
> 1 N: "Credit RWA 12,700 · market charge 64 · GI 600 / −120 / 1,000 · CET1 1,170 · AT1 270 · T2 300"

N085c · Step one: find the BIA operational risk capital charge. Drop negative year two, add six hundred plus one thousand, divide by two, then multiply by fifteen percent.
> 1 C: card "Step 1: BIA charge?" · H: 6 s

N085d · Six hundred plus one thousand equals one thousand six hundred; divided by two equals eight hundred crore average Gross Income; eight hundred times fifteen percent equals one hundred and twenty crore operational risk capital charge.
> 1 S: "1,600 ÷ 2 = 800 × 15 % = 120"

N085e · Step two: convert both Market and Operational capital charges to RWA using twelve point five, and find Total RWA.
> 1 C: card "Step 2: total RWA?" · H: 6 s

N085f · Market RWA is sixty-four times twelve point five equals eight hundred crore. Operational RWA is one hundred and twenty times twelve point five equals one thousand five hundred crore. Total RWA is twelve thousand seven hundred plus eight hundred plus one thousand five hundred equals fifteen thousand crore.
> 1 S: "800 + 1,500 + 12,700 = 15,000"

N085g · Step three: check the CET1 ratio against the eight percent CET1 plus CCB floor, and find any surplus or shortfall in rupees.
> 1 C: card "Step 3: CET1 vs 8 %?" · H: 6 s

N085h · One thousand one hundred and seventy divided by fifteen thousand times one hundred equals seven point eight zero percent. Required CET1 with CCB is fifteen thousand times eight percent equals one thousand two hundred crore, leaving a thirty crore CET1 shortfall.
> 1 S: "7.80 % · need 1,200 · short 30"

N085i · Step four: check Tier one against nine point five percent and Total CRAR against eleven point five percent.
> 1 C: card "Step 4: Tier 1, CRAR?" · H: 6 s

N085j · Tier one is one thousand one hundred and seventy plus two hundred and seventy equals one thousand four hundred and forty crore; one thousand four hundred and forty divided by fifteen thousand times one hundred equals nine point six zero percent, which passes nine point five percent.
> 1 S: "Tier 1 9.60 % ✓"

N085k · Total capital is one thousand four hundred and forty plus three hundred equals one thousand seven hundred and forty crore; one thousand seven hundred and forty divided by fifteen thousand times one hundred equals eleven point six zero percent, which beats eleven point five percent, yet Coastal Bank still fails because CET1 is thirty crore short of eight percent.
> 1 S: "CRAR 11.60 % ✓ · still fails on CET1"

N086 · Two questions on the jar. One. Does I-F-R count in a commercial bank's Tier two capital? Two. What caps general provisions in Tier two?
> 1 S: pause card "Ch 4 Check (2 Qs)" on "Pause check" · H: 4 s

N087 · Answers: one, no. Removed on eighteen May twenty twenty-six. Two, one point two five percent of total Credit R-W-A.
> 1 N: "1. No (removed 18 May 2026) · 2. 1.25% of Credit RWA ✓" on "Answers" [F29, F30]

N088 · So check C-E-T-one, Tier one and total C-R-A-R separately, with no Tier three and no I-F-R.
> 1 S: chapter 4 notes dim to grey on "One thing to remember"


---


## Close

N089 · Now three traps mixed together. One. A B-I-A year with zero gross income. Divide by two or three? Two. A T-S-A year with a negative total. Divide by two or three?
> 1 S: mixed-check card "1. BIA zero GI → ÷? · 2. TSA neg year → ÷? · 3. Op RWA factor?" on "Mixed check" · H: 5 s

N090 · Three: operational capital charge to R-W-A. Twelve point five or eleven point one one? Answers: two for B-I-A, three for T-S-A, and twelve point five.
> 1 N: "1. ÷2 (BIA) · 2. ÷3 (TSA) · 3. ×12.5 ✓" on "Answers" [F10, F12, F17]

N090a · Past-exam round, six rewritten questions. One, no options: three years of Gross Income are five hundred and twenty crore, zero, and four hundred and forty crore. Find the BIA capital charge and Operational RWA.
> 1 C: title card "Past-exam round · 6 questions" · 2 C: "Q1: GI 520 / 0 / 440" · H: 8 s

N090b · Seventy-two crore charge and nine hundred crore Operational RWA: drop zero, average five hundred and twenty plus four hundred and forty divided by two equals four hundred and eighty, times fifteen percent equals seventy-two, times twelve point five equals nine hundred.
> 1 S: answer "✓ 72 · 900"

N090c · Two, multi-statement: I. Outsourcing fees paid are deducted from Gross Income. II. Realised banking-book HTM gains are excluded from Gross Income. III. Insurance claim receipts are excluded from Gross Income. Which statements are correct?
> 1 C: card "Q2: Gross Income statements" · H: 6 s

N090d · Statements II and III only: outsourcing fees stay inside operating expenses and are never deducted from Gross Income.
> 1 S: answer "✓ II and III"

N090e · Three, no options: under TSA, what is the difference in percentage points between the beta factor for Payment and Settlement and the beta factor for Asset Management?
> 1 C: card "Q3: Payment vs Asset Mgmt beta gap?" · H: 5 s

N090f · Six percentage points: Payment and Settlement carries eighteen percent and Asset Management carries twelve percent.
> 1 S: answer "✓ 6 points"

N090g · Four, branch scenario: a bank earns fee income from escrow accounts and corporate agency services. Which TSA business line and beta factor apply?
> 1 C: card "Q4: escrow and agency fees?" · H: 5 s

N090h · Agency Services at fifteen percent beta, paired with Commercial Banking in the middle tier.
> 1 S: answer "✓ Agency Services 15 %"

N090i · Five, NOT question: which of these is NOT one of the three legacy Basel II operational risk approaches: BIA, TSA, F-IRB, or AMA?
> 1 C: card "Q5: NOT an op-risk approach?" · H: 5 s

N090j · F-IRB, because Foundation Internal Ratings-Based Approach is a credit risk method, and remember AMA is withdrawn under Basel III finalisation.
> 1 S: answer "✓ F-IRB"

N090k · Six, no options: Credit RWA is eight thousand crore, Market Risk capital charge is one hundred and sixty crore, and Operational Risk capital charge is two hundred and forty crore. Using twelve point five, find Total RWA.
> 1 C: card "Q6: credit 8,000 · charges 160 + 240" · H: 8 s

N090l · Thirteen thousand crore: one hundred and sixty plus two hundred and forty equals four hundred crore combined charge, times twelve point five equals five thousand crore, plus eight thousand crore Credit RWA equals thirteen thousand crore.
> 1 S: answer "✓ 13,000"

N091 · Now the mind map. Name today's two new nodes, and the three ratios inside the second one.
> 1 S: blank Mind Map B Branch 4 with two empty boxes on "blank Module B" · H: 5 s

N092 · Operational R-W-A. Gross Income, B-I-A fifteen percent, twelve point five, T-S-A, coming B-I-C. And Full C-R-A-R: eight, nine point five, eleven point five.
> 1 M: completed Mind Map B Branch 4 reveals both nodes in full on "Operational R-W-A" [F9, F12, F20, F27]

N093 · You can now handle operational risk capital, operational risk quantification, and full C-R-A-R checks under rules as at thirty-one December twenty twenty-six.
> 1 C: "You can now" card: "B3.10 · B6.4 (quantification) · D2.2 (Op RWA & CRAR) · as at 31 Dec 2026" on "You can now"

N094 · Homework for tonight. Three years of gross income: two hundred and forty crore, zero, and three hundred and sixty crore. Find the B-I-A charge and the operational R-W-A.
> 1 C: homework card "GI: ₹240 cr, ₹0 cr, ₹360 cr → Find KBIA & Op RWA" on "two forty crore" [F9, F10, F12, F31]

N095 · Next class, we work a full exam case study, and see what happens when R-W-A jumps twenty-five percent overnight.
> 1 C: preview card "Next class: 5-question Capital Adequacy case study + Leverage Ratio" on "Next class"

N096 · All three risk buckets are in the jar, and every ratio is checked. Well done; the full case is waiting next class.
> 1 S: notebook closes gently; Mind Map B Branch 4 complete on "All three risk buckets"
