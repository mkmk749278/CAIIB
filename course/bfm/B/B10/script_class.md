# B10 · "Credit risk measured" · CLASS EDITION (script c1, with cue sheet)
* Status: c1, 2026-11-26. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain words; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B10 (v3 additions (1)–(7), no split). Course order v4: B09b → B10 → B11.
* Syllabus: B5.1 (General; credit risk management framework; organisation structure), B5.2 (Risk identification and measurement).
* Facts: B10_fact_sheet, rows cited as [F1]–[F41]. Sums: B10_numericals. Practice: B10_practice.
* Rule version (opening card): "RBI (Commercial Banks – Credit Risk Management) Directions, 2025 (updated 1 Oct 2026) · RBI Guidance Note on Credit Risk Management (12 Oct 2002) · RBI (Commercial Banks – Governance) Directions, 2025 (updated 1 Oct 2026) · RBI MD Interest Rate on Advances (updated 1 Oct 2025) · BCBS Credit Risk Principles (30 Apr 2025) & Basel Framework CRE32/CRE35 · ECL Directions 2026 & Credit Risk SA Directions 2026 (issued 27 Apr 2026, effective 1 Apr 2027: issued, coming) · as at 31 December 2026".
* Greeting / goodbye (new, checked against course/bfm/greetings.md): greeting "Good to see you back, everyone. Today we leave the dealing room and step to the credit desk."; goodbye "That's credit risk measured, from the boardroom down to the score. Rest well tonight, and I'll see you in the next class."
* Story: Two mid-corporate borrowers at a busy branch, both asking for a ₹20 crore term loan (all names, amounts, and ratios illustrative): Hosur Precision Tools (strong rating, 1% PD, 40% LGD) and Krishnapatnam Infra Builders (weaker rating, 5% PD, 60% LGD); plus listed manufacturer Southern Gears Ltd (₹100 crore assets) for the Altman Zed-score case.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: "R-M-C-B" (Risk Management Committee of the Board), "C-R-M-C" (Credit Risk Management Committee), "C-R-M-D" (Credit Risk Management Department), "C-R-O" (Chief Risk Officer), "C-R-F" (Credit-risk Rating Framework), "P-D", "L-G-D", "E-A-D", "E-L", "U-L", "I-R-B", "E-D-F", "R-A-R-O-C", "E-C-L", "E-B-I-T", "Zed-score" (Zed-score).
* Not in this video: Transaction-level controls, monitoring, SMA/NPA, LRM (next class); CRM, securitisation, credit derivatives (following class); SA risk-weight tables (earlier in this module).
* Length: 1,887 spoken words (119 lines, 0 lines over 25 words) + ~2.4 min of holds ≈ 14.9 min at 150 wpm.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: a four-tier governance pyramid in Ch. 1; a 9-rung rating ladder with migration arrows in Ch. 2; a loss bar split into EL (pricing/provisions) and UL (capital) in Ch. 3; a Zed-score thermometer with three zones in Ch. 4.


---

## Warm-up

N001 · Good to see you back, everyone. Today we leave the dealing room and step to the credit desk.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Credit risk measured"


N002 · First, last class's sum. Fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. One-day and four-day VaR?
> 1 S: homework card "₹50 cr · σ 1 % · 99 % → 1-day, 4-day VaR?" · H: 6 s


N003 · One-day: fifty, times one percent, times two point three three. One point one six five crore. Four-day: times the root of four, which is two. Two point three three crore.
> 1 S: keys "50 × 1 % × 2.33 = 1.165 · × √4 = 2.33" · 2 N: "1-day ₹1.165 cr · 4-day ₹2.33 cr ✓"


N004 · Good. Now one from earlier in this module. Under foundation I-R-B, who supplies L-G-D?
> 1 C: recall card "Foundation IRB: who supplies LGD?" · H: 3 s


N005 · The regulator. The bank estimates only P-D. Good, you remember.
> 1 N: "regulator supplies LGD ✓" [F23]


N006 · Today's unit matters. Expected loss, Altman's Zed-score and CreditMetrics come up again and again in recent papers.
> 1 N: "Exam signal: EL, Altman Z, CreditMetrics (Jun 2023, Dec 2024, Jun 2026)"


N007 · By the end, you'll map who runs credit risk in a bank, work out expected loss, and score a borrower.
> 1 N: "Goal: governance · rating · EL vs UL · models"

## Opening

N008 · Picture a mid-corporate branch on Monday morning. Two companies ask for a twenty crore term loan.
> 1 S: branch credit desk; two files "Hosur Precision Tools · ₹20 cr" and "Krishnapatnam Infra Builders · ₹20 cr" (illustrative)


N009 · Hosur Precision Tools has a one per cent chance of default. Krishnapatnam Infra has five per cent.
> 1 N: "Hosur: PD 1%" · 2 N: "Krishnapatnam: PD 5%"


N010 · Same loan size, very different average expected losses. Here is my question.
> 1 G: both ₹20 cr labels glow


N011 · Should the bank cover that average loss from its capital, or from pricing and provisions? Make your choice.
> 1 S: two buttons "Bank capital" · "Pricing & provisions" · H: 3 s

## Chapter 1 · What credit risk is, where it lives, and who runs it

N012 · Let's start with what credit risk is. It's the chance of loss when a borrower's credit quality falls.
> 1 S: chapter title "1 · What credit risk is & who runs it" · 2 C: card "Credit risk = loss from falling credit quality" [F1]


N013 · Does credit risk live only in loans? That feels obvious. But it's wrong.
> 1 C: trap card "'Credit risk = loans only' ✗" · 2 B: strike through "loans only"


N014 · Under R-B-I's Guidance Note, credit risk arises in five places. Direct loans are only the first.
> 1 S: five-branch spoke diagram from "Credit risk" [F3, F4] · 2 N: "1. Direct lending"


N015 · Second, non-fund guarantees and L-Cs, if they crystallise and the customer fails to pay.
> 1 N: "2. Guarantees & LCs (non-fund)" [F3]


N016 · Third, treasury counterparties. Fourth, securities settlement failures. Fifth, cross-border transfer restrictions by a sovereign.
> 1 N: "3. Treasury · 4. Settlement · 5. Cross-border" [F3]


N017 · Credit risk has two components. First is default risk: outright failure to pay principal or interest.
> 1 C: card "Component 1: Default risk (outright non-payment)" [F2]

N017a · In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk before outright default happens, because cash-flow strain weakens repayment capacity.
> 1 N: "Delayed instalments → credit risk signal"

N017b · For example, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for formal default.
> 1 S: "Three textile borrowers 40 days late → flag"

N017c · Identifying credit risk from borrower repayment delays and loan-level risk came up in past exams, in June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026"

N017d · Watch how the examiner frames this in a risk-report case: delayed repayments are buried alongside liquidity or market numbers, so link borrower payment delays directly to credit risk, not liquidity or operational risk.
> 1 C: trap card "Payment delays = credit risk, not liquidity"


N018 · Second is credit-spread or downgrade risk: value drops when credit quality weakens, even without default.
> 1 C: card "Component 2: Downgrade / spread risk (value drop without default)" [F2] · 2 B: underline "without default"


N019 · R-B-I's twenty twenty-five Credit Risk Directions require every commercial bank to follow the two thousand two Guidance Note.
> 1 N: "CRMD 2025 para 6 → Guidance Note 2002 mandatory" [F4]


N020 · Its framework has four stages. Identify, measure, monitor, mitigate. Built on Policy, Organisation, and Systems.
> 1 N: "4 stages: identify → measure → monitor/control → mitigate" [F5] · 2 N: "3 blocks: Policy · Organisation · Systems" [F5]


N021 · Now look at the four-tier organisation pyramid. At the top sits the Board of Directors.
> 1 S: four-tier pyramid; top tier lights "Board of Directors" [F7]


N022 · The Board approves credit strategy, risk appetite, comprehensive policy, and aggregate limits. Senior management implements them.
> 1 N: "Board: strategy, appetite, policy, aggregate limits" [F7]


N023 · Tier two is the Risk Management Committee of the Board, or R-M-C-B, with a majority of non-executive directors.
> 1 S: tier 2 lights "RMCB (Board sub-committee)" [F8]


N024 · An independent director chairs R-M-C-B. It meets quarterly and coordinates credit, market, and operational risk.
> 1 N: "RMCB: independent chair · meets quarterly · coordinates CRMC & ALCO" [F8]


N025 · Tier three is the executive Credit Risk Management Committee, or C-R-M-C, headed by the Chairman, C-E-O, or Executive Director.
> 1 S: tier 3 lights "CRMC (Executive committee)" [F10]


N026 · Watch this classic exam trap. Who decides prudential limits on large credit exposures. Credit Department, or C-R-M-C?
> 1 C: trap card "Who sets prudential limits on large exposures?" · H: 3 s


N027 · C-R-M-C. Not the Credit Department. C-R-M-C decides sanction delegation and prudential limits within Board policy.
> 1 B: box "CRMC decides prudential limits" [F10]


N028 · Tier four is the Credit Risk Management Department, or C-R-M-D, independent of Credit Administration. It measures risk and enforces limits.
> 1 S: tier 4 lights "CRMD (independent dept)" · 2 N: "enforces limits · MIS · portfolio review" [F11]


N029 · Credit risk must stay separated from credit sanction. The Chief Risk Officer has a fixed tenure and no business targets.
> 1 C: card "CRO: fixed tenure · no targets · no dual hatting · separated from sanction" [F12]


N030 · If the C-R-O reports to the M-D, R-M-C-B meets the C-R-O quarterly without the M-D present.
> 1 N: "RMCB meets CRO quarterly alone" [F12] · 2 M: node "Credit risk: organisation"


N031 · Three questions on the set-up. One. A bank issues a performance guarantee. Does that carry credit risk?
> 1 S: pause card "Ch. 1 check (1/3): performance guarantee → credit risk?" · H: 3 s


N032 · Yes, upon crystallisation. Two: a corporate bond falls after a downgrade without default. Which component?
> 1 N: "1. Yes (non-fund) ✓" [F3] · 2 S: card "2/3: bond value drops after downgrade" · H: 3 s


N033 · Downgrade or credit-spread risk. Three, and this one catches people. Can the C-R-O also serve as Chief Financial Officer?
> 1 N: "2. Downgrade / spread risk ✓" [F2] · 2 S: card "3/3: CRO + CFO dual role?" · H: 3 s


N034 · No. R-B-I strictly bars dual hatting for the C-R-O.
> 1 N: "3. No — dual hatting barred ✓" [F12]


N035 · So credit risk reaches beyond loans, and the C-R-M-C sets prudential limits while the C-R-M-D enforces them.
> 1 C: summary bar "Beyond loans · Board → RMCB → CRMC (limits) → CRMD (enforces)"

## Chapter 2 · Identifying and rating the borrower

N036 · Now, how a bank spots credit risk. But first: who approves the credit risk appetite? The Board, or the C-R-M-C?
> 1 S: chapter title "2 · Identifying & rating the borrower" · 2 C: recall card "Who approves credit risk appetite?" · H: 3 s


N037 · The Board. Now, how does a bank identify credit risk before sanctioning a loan?
> 1 N: "Board approves appetite ✓" [F7]


N038 · Five tools work together: independent appraisal, K-Y-C, financials, Credit Information Reports from bureaus, and industry plus concentration checks.
> 1 S: five-item checklist "Appraisal · KYC · Financials · CIR (CIC) · Industry & concentration" [F14]


N039 · Appraisal is the bank's own; it can't lean on a consultant's report. And bureau score cut-offs are bank illustrations, not R-B-I norms.
> 1 C: trap card "Bureau score cut-offs = bank illustration, NOT RBI norm" [F14, F15]


N040 · Next is the Credit-risk Rating Framework, or C-R-F. Instead of "good" or "bad", it assigns a risk grade.
> 1 S: 9-rung rating ladder "1 (lowest risk) to 9 (highest risk)" [F16, F17]


N041 · R-B-I advises a scale distinct from external triple-A grades. Say, one to nine. To avoid confusion.
> 1 N: "1–5 acceptable · 6–9 unacceptable (illustrative)" [F17]


N042 · Which exposures should be rated: only large corporate loans, or all exposures?
> 1 C: question card "Rate large loans only, or all exposures?" · H: 3 s


N043 · All exposures. Smaller long-tenure loans erode too. And whoever assigns the rating cannot give final approval.
> 1 N: "All exposures rated · assignment ≠ approval" [F17, F18]


N044 · Corporate rating weighs four parameter families: financial, business, industry, and management risk.
> 1 S: four-box grid "Financial · Business · Industry · Management" [F19]


N045 · Financial risk checks ratios like the D-S-C-R, the debt service coverage ratio. Management risk checks integrity, track record, and governance.
> 1 N: "Financial: ratios · Management: integrity & governance" [F19]


N046 · Now compare rating with scoring. Which one is used standalone for high-volume retail loans?
> 1 C: split card "Corporate Rating vs Retail Scoring" · H: 3 s


N047 · Credit scoring. Retail and small business use statistical scorecards; large corporates use rating plus qualitative judgement.
> 1 N: "Retail → scoring (statistical) · Corporate → rating (ratios + judgement)" [F21]


N048 · Banks use segment-wise models. Real estate needs its own. And track rating migration across grades over time.
> 1 S: arrows moving up and down the 9-rung ladder "Rating migration" [F20, F22]


N049 · Credit risk measurement follows three routes: internal rating, external agency ratings, and regulatory R-W-A under Standardised or I-R-B.
> 1 C: card "3 routes: Internal CRF · External ECAI · Regulatory RWA (SA / IRB)" [F23] · 2 M: node "Credit risk: rating"


N050 · Three questions on rating. One. Name the four corporate rating-parameter families.
> 1 S: pause card "Ch. 2 check (1/3): four rating families?" · H: 3 s


N051 · Financial, business, industry, and management. Two: tracking borrowers moving from grade two to grade five is called what?
> 1 N: "1. Financial, business, industry, management ✓" [F19] · 2 S: card "2/3: grade 2 → grade 5 tracking?" · H: 3 s


N052 · Rating migration. Three, and this one catches people. Can the relationship manager who brings in a loan approve its final risk rating?
> 1 N: "2. Rating migration ✓" [F22] · 2 S: card "3/3: RM approves own rating?" · H: 3 s


N053 · No. Assigning and approving ratings must be segregated.
> 1 N: "3. No — segregated ✓" [F18]


N054 · So rate all exposures across four families, keep scoring for retail, and track migration.
> 1 C: summary bar "All exposures · 4 families · Rating ≠ Scoring · Track migration"

## Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing

N055 · Now the numbers. But first: do a steel plant and a real-estate developer share one rating model?
> 1 S: chapter title "3 · EL, UL & Risk-Based Pricing" · 2 C: recall card "Same rating model for steel & real estate?" · H: 3 s


N056 · No. Sectors that behave differently need their own models. Now back to the opening question about Hosur and Krishnapatnam.
> 1 N: "Segment-wise models ✓" [F20]


N057 · If you said capital covers the average loss, you've hit the biggest exam trap in this unit.
> 1 C: trap card "'Capital covers Expected Loss' ✗" · 2 B: strike through "Expected Loss"


N058 · Average forecast loss is Expected Loss, or E-L. Banks treat E-L as a routine business cost.
> 1 S: loss distribution bar; left shaded block "Expected Loss (EL)" [F28]


N059 · E-L is covered by loan pricing and provisions. Not capital.
> 1 N: "EL → Pricing + Provisions" [F28] · 2 B: box "Pricing + Provisions"


N060 · Peak losses spiking above E-L are Unexpected Loss, or U-L. Bank capital absorbs U-L.
> 1 S: right tail block lights "Unexpected Loss (UL) → Bank Capital" [F28]


N061 · Write this down. Expected Loss equals P-D times L-G-D times E-A-D.
> 1 C: formula card "EL = PD × LGD × EAD" [F27] · 2 B: underline "PD × LGD × EAD"


N062 · P-D, or Probability of Default, is the one-year chance of default. L-G-D, or Loss Given Default, is the loss percentage if default occurs: one minus recovery rate.
> 1 N: "PD = 1-yr default % · LGD = 1 − Recovery Rate" [F24, F25]

N062a · The full forms of P-D, L-G-D, and E-A-D and the Expected Loss formula came up in past exams in June twenty twenty-three and June twenty twenty-six.
> 1 C: badge "Asked: Jun 2023 · Jun 2026"

N062b · Watch two frequent traps on option-less Expected Loss numericals: multiplying by recovery rate or one minus L-G-D instead of L-G-D, and mixing up crore and lakh in the final answer.
> 1 C: trap card "× LGD, not recovery rate · crore vs lakh"


N063 · E-A-D is rupee exposure at default: drawn balance plus undrawn commitment times credit conversion factor.
> 1 N: "EAD = drawn + undrawn × CCF" [F26]


N064 · Let's solve Hosur Precision Tools in full. E-A-D twenty crore, P-D one per cent, L-G-D forty per cent.
> 1 S: calculator display; data "Hosur: EAD ₹20 cr · PD 1% · LGD 40% (illustrative)"


N065 · Press twenty, times one per cent, times forty per cent, equals. Zero point zero eight crore. Eight lakh.
> 1 N: "Keys: 20 × 1 % × 40 % = 0.08 → ₹0.08 cr (₹8 lakh)" [F27]


N066 · Now Krishnapatnam Infra: twenty crore, P-D five per cent, L-G-D sixty per cent. Press twenty, times five per cent, times sixty per cent.
> 1 N: "Keys: 20 × 5 % × 60 % = 0.60 → ₹0.60 cr (₹60 lakh)" [F27]


N067 · Sixty lakh. Over seven times higher, on the same loan size. So Krishnapatnam pays a higher credit risk premium.
> 1 G: ₹60 lakh vs ₹8 lakh side by side


N068 · Your turn. E-A-D fifty crore, P-D two per cent, recovery rate sixty-five per cent. Compute E-L.
> 1 S: try card "EAD ₹50 cr · PD 2% · Recovery Rate 65% → EL = ?" · H: 15 s


N069 · Thirty-five lakh, or zero point three five crore. Recovery is sixty-five per cent, so L-G-D is thirty-five per cent.
> 1 N: "LGD = 100 − 65 = 35% · Keys: 50 × 2 % × 35 % = ₹0.35 cr" [F25, F27]


N070 · If you got sixty-five lakh, you used recovery rate directly. Always subtract recovery from one hundred first.
> 1 C: trap card "Wrong: ₹0.65 cr (used RR) ✗ · Right: ₹0.35 cr (used LGD = 1 − RR) ✓"


N071 · Now a three-loan portfolio. Individual E-Ls are zero point two four, zero point four five, and zero point three six crore.
> 1 S: portfolio table "L1 ₹0.24 cr + L2 ₹0.45 cr + L3 ₹0.36 cr (illustrative)"


N072 · Add them on your calculator. Total portfolio E-L is one point zero five crore.
> 1 N: "Keys: 0.24 + 0.45 + 0.36 = ₹1.05 cr" [F27]


N073 · Portfolio E-L simply adds up. Correlation matters for Unexpected Loss, not Expected Loss.
> 1 N: "Portfolio EL = simple sum (no correlation needed)" [F27]

N073a · Now let's work a full branch case in today's exam style across three different loan types, where you derive intermediate figures first.
> 1 C: title card "Case: Krishna Polymers, three facilities"

N073b · Krishna Polymers Limited holds three facilities at your branch. Facility one is a forty crore term loan, fully drawn, P-D two per cent, recovery rate sixty per cent.
> 1 N: "TL 40 · PD 2 % · recovery 60 %"

N073c · Facility two is a cash credit limit with fifteen crore drawn, twenty-five crore undrawn at a twenty per cent credit conversion factor, P-D two per cent, recovery rate sixty per cent.
> 1 N: "CC 15 drawn + 25 undrawn × 20 % CCF"

N073d · Facility three is a thirty crore performance guarantee at a fifty per cent credit conversion factor, P-D two per cent, recovery rate fifty per cent.
> 1 N: "PG 30 × 50 % CCF · recovery 50 %"

N073e · Step one, term loan Expected Loss. First find L-G-D: press one hundred, minus sixty, equals forty per cent. Now press forty, times two percent, times forty percent, equals.
> 1 C: card "Step 1: term loan EL?" · H: 6 s

N073f · Zero point three two crore, or thirty-two lakh.
> 1 S: "40 × 2 % × 40 % = 0.32"

N073g · Step two, cash credit E-A-D. Convert the undrawn portion first: press twenty-five, times twenty percent, equals five crore, plus fifteen drawn, equals.
> 1 C: card "Step 2: CC EAD?" · H: 6 s

N073h · Twenty crore E-A-D.
> 1 S: "5 + 15 = 20"

N073i · Now cash credit Expected Loss: press twenty, times two percent, times forty percent, equals.
> 1 C: card "CC EL?" · H: 6 s

N073j · Zero point one six crore, or sixteen lakh.
> 1 S: "0.16"

N073k · Step three, performance guarantee E-A-D. Press thirty, times fifty percent, equals.
> 1 C: card "Step 3: guarantee EAD?" · H: 5 s

N073l · Fifteen crore.
> 1 S: "15"

N073m · Guarantee L-G-D is one hundred minus fifty, which is fifty per cent. Now press fifteen, times two percent, times fifty percent, equals.
> 1 C: card "Guarantee EL?" · H: 6 s

N073n · Zero point one five crore, or fifteen lakh.
> 1 S: "15 × 2 % × 50 % = 0.15"

N073o · Step four, total borrower Expected Loss across all three facilities. Press zero point three two, plus zero point one six, plus zero point one five, equals.
> 1 C: card "Step 4: total EL?" · H: 5 s

N073p · Zero point six three crore, or sixty-three lakh.
> 1 S: "0.63 cr = 63 lakh"

N073q · Notice how each facility type changes E-A-D before you ever touch the Expected Loss formula: term loans use drawn balance, working capital adds undrawn times C-C-F, and guarantees convert face value via C-C-F.
> 1 N: "EAD differs by facility type"


N074 · Under R-B-I's Interest Rate on Advances Directions, the credit risk premium reflects rating, E-L, and collateral.
> 1 C: card "Risk-based pricing: Benchmark + Spread (credit risk premium from rating & EL)" [F30]


N075 · Banks cannot raise an existing borrower's credit spread unless credit quality deteriorates, backed by a full review.
> 1 N: "Spread increase allowed ONLY on credit deterioration" [F30]


N076 · Under R-A-R-O-C pricing, risk-adjusted return on capital, banks also charge for U-L economic capital against a hurdle rate. The method itself comes in Module D.
> 1 N: "RAROC: return adjusted for UL capital vs hurdle rate" [F31]


N077 · One update: R-B-I issued Expected Credit Loss Directions and revised Credit Risk Standardised Directions in April twenty twenty-six.
> 1 C: card "ISSUED, COMING (1 Apr 2027): 3-stage ECL (PD/LGD/EAD) & new Credit Risk SA" [F39, F40]


N078 · Both start on one April twenty twenty-seven. As at thirty-one December twenty twenty-six, they are issued and coming.
> 1 N: "Rule date 31 Dec 2026: IRACP 2025 & CA 2025 still govern" [F39, F40] · 2 M: node "Credit risk: EL/UL"


N079 · Three questions on expected loss. One. What absorbs unexpected loss: provisions, or capital?
> 1 S: pause card "Ch. 3 check (1/3): UL absorbed by?" · H: 3 s


N080 · Capital. Two: E-A-D ten crore, P-D three per cent, L-G-D fifty per cent. What is E-L?
> 1 N: "1. Capital ✓" [F28] · 2 S: card "2/3: ₹10 cr · PD 3% · LGD 50%" · H: 8 s


N081 · Fifteen lakh. Three, and this one catches people. Can a bank raise an existing borrower's credit spread when market costs rise?
> 1 N: "2. ₹0.15 cr (₹15 lakh) ✓" [F27] · 2 S: card "3/3: hike credit spread on market cost?" · H: 3 s


N082 · No. Credit risk premium rises only when the borrower's credit profile deteriorates.
> 1 N: "3. No — only on credit deterioration ✓" [F30]


N083 · So expected loss is P-D times L-G-D times E-A-D, covered by pricing and provisions, and capital covers the unexpected loss.
> 1 C: summary bar "EL = PD × LGD × EAD (pricing/provisions) · UL (capital)"

## Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score

N084 · Now the models. But first: if the recovery rate is seventy per cent, what is L-G-D?
> 1 S: chapter title "4 · Models: CreditMetrics, KMV, Altman Z" · 2 C: recall card "Recovery 70% → LGD = ?" · H: 3 s


N085 · Thirty per cent. Now, three credit risk models appear frequently on the exam.
> 1 N: "LGD = 30% ✓" [F25]


N086 · First is CreditMetrics, by J-P Morgan in nineteen ninety-seven. It is a mark-to-market portfolio model.
> 1 C: card "CreditMetrics (J.P. Morgan, 1997): mark-to-market rating migration" [F32]

N086a · Identifying CreditMetrics as J-P Morgan's model came up in past exams, in June twenty twenty-three and June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026"

N086b · In multi-statement and NOT questions, examiners often swap model mechanics. Attributing equity-as-a-call-option to CreditMetrics when that belongs to K-M-V.
> 1 C: trap card "Equity as call option = KMV, not CreditMetrics"


N087 · CreditMetrics does not wait for default. It uses a transition matrix of rating migrations. Upgrades, downgrades, and default.
> 1 S: transition matrix grid + arrows "Rating migration → forward spreads → portfolio correlation" [F33]


N088 · It revalues each future rating using forward spreads, then aggregates portfolio risk using migration correlations.
> 1 N: "3 steps: transition matrix · spread valuation · correlation" [F33]


N089 · Second, in one line, is K-M-V, built on Merton. It treats equity as a call option on firm assets.
> 1 C: card "KMV / Merton: equity = call option on assets → Distance to Default → EDF" [F34]


N090 · From share volatility, K-M-V computes Distance to Default and maps it to Expected Default Frequency, or E-D-F.
> 1 N: "Default if asset value < default point" [F34]


N091 · Third is Edward Altman's Zed-score from nineteen sixty-eight. A statistical model for listed manufacturing firms.
> 1 S: Zed-score thermometer with three coloured zones [F35, F37]

N091a · It uses five ratios, and it is an objective, statistical score for companies, not individuals. In Altman's own test it flagged failing firms correctly about ninety-five percent of the time one year before failure, and about seventy-two percent two years before.
> 1 N: "5 ratios · companies, not individuals · objective" · 2 C: card "Altman 1968: ~95 % one year before · ~72 % two years before" [F35] (coaching keys say '12 months': teach the paper's one-to-two-year figures)


N092 · Does a high Zed-score mean high risk, like a high fever? Many think so. It's the exact opposite.
> 1 C: trap card "'High Zed-score = high risk' ✗ · High Zed-score = SAFER ✓" [F37] · 2 B: strike through "high risk"


N093 · Every weight is positive, so a higher score means healthier ratios and lower default risk.
> 1 N: "Z > 2.99 Safe · 1.81–2.99 Grey · < 1.81 Distress" [F37]


N094 · Above two point nine nine is Safe. One point eight one to two point nine nine is Grey. Below one point eight one is Distress.
> 1 G: three thermometer bands glow in sequence [F37]

N094a · Watch the direction trap in statement questions: examiners sometimes state that a higher Zed-score indicates higher default risk, when higher actually means safer.
> 1 C: trap card "Higher Z = safer"


N095 · The formula: one point two X-one, plus one point four X-two, plus three point three X-three.
> 1 C: formula card "Z = 1.2 X1 + 1.4 X2 + 3.3 X3 + 0.6 X4 + 1.0 X5 (orig. 0.999)" [F35]


N095a · Plus zero point six X-four, plus one point zero X-five.
> 1 G: second half of formula card glows [F35]


N096 · X-one is working capital over assets; X-two, retained earnings over assets; X-three, E-B-I-T, earnings before interest and tax, over assets. Heaviest weight, three point three.
> 1 N: "X1 WC/TA · X2 RE/TA · X3 EBIT/TA (highest weight 3.3)" [F36]


N097 · X-four is equity market value over total liabilities; X-five, sales over assets. Private firms use Zed-prime; non-manufacturers, Zed-double-prime.
> 1 N: "X4 MVE/TL · X5 Sales/TA · Z' private · Z'' non-mfg" [F36, F38]


N098 · Let's score Southern Gears Limited, a listed manufacturer with one hundred crore in assets.
> 1 S: case card "Southern Gears Ltd · Total Assets ₹100 cr (illustrative): WC ₹15 · RE ₹20 · EBIT ₹10 · MVE ₹60 · TL ₹50 · Sales ₹110"


N099 · Ratios as decimals: X-one zero point one five, X-two zero point two zero, X-three zero point one zero.
> 1 N: "X1=0.15 · X2=0.20 · X3=0.10"


N099a · X-four is sixty over fifty, one point two zero. X-five is one point one zero.
> 1 N: "X4=1.20 · X5=1.10"


N100 · Multiply each on your calculator: zero point one eight, zero point two eight, zero point three three, zero point seven two, one point one zero.
> 1 N: "Keys: 0.18 + 0.28 + 0.33 + 0.72 + 1.10 = 2.61" [F35]


N101 · Zed equals two point six one. Which zone does Southern Gears fall into?
> 1 G: pointer lands at 2.61 on thermometer · H: 3 s


N102 · The Grey Zone. Between one point eight one and two point nine nine. Not failing yet, but it needs closer scrutiny.
> 1 N: "2.61 → Grey Zone (1.81–2.99)" [F37]


N103 · Watch the commonest mistake: typing fifteen instead of zero point one five with the one point two weight. Always use decimals.
> 1 C: trap card "Use decimals (0.15) with 1.2, 1.4, 3.3, 0.6 — NOT 15" [F35] · 2 M: node "Credit risk: models"


N104 · Three questions on the models. One. Which model uses a transition matrix to capture downgrades and defaults?
> 1 S: pause card "Ch. 4 check (1/3): transition matrix model?" · H: 3 s


N105 · CreditMetrics. Two: which ratio carries the highest weight in Altman's Zed-score?
> 1 N: "1. CreditMetrics ✓" [F32, F33] · 2 S: card "2/3: highest weight ratio in Zed-score?" · H: 3 s


N106 · X-three, E-B-I-T over assets, at three point three. Three. Zed equals one point six zero. Which zone?
> 1 N: "2. X3 (EBIT/TA, 3.3) ✓" [F36] · 2 S: card "3/3: Z = 1.60 → zone?" · H: 3 s


N107 · Distress Zone, below one point eight one.
> 1 N: "3. Distress Zone (< 1.81) ✓" [F37]


N108 · So CreditMetrics tracks migration, K-M-V uses equity as an option, and a higher Altman Zed means safer.
> 1 C: summary bar "CreditMetrics = migration · KMV = call option · Altman Zed = higher is safer"

N108a · Past-exam round, six fresh questions. Question one, no options: a term loan has E-A-D of eighty crore, P-D of four per cent, and recovery rate of seventy-five per cent. Type Expected Loss in lakh.
> 1 C: title card "Past-exam round" · 2 C: "Q1: EAD 80 · PD 4 % · recovery 75 %" · H: 10 s

N108b · Eighty lakh. L-G-D is twenty-five per cent, so eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
> 1 S: answer "✓ 80 lakh"

N108c · Question two, statements one, two, and three. One: CreditMetrics was developed by J-P Morgan. Two: CreditMetrics captures only outright default, not downgrades. Three: K-M-V treats equity as a call option on firm assets. Which are correct?
> 1 C: card "Q2: model statements" · H: 8 s

N108d · Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
> 1 S: answer "✓ 1 and 3"

N108e · Question three, NOT question. Which is NOT a credit risk source under R-B-I's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
> 1 C: card "Q3: NOT a credit risk source?" · H: 7 s

N108f · A general interest-rate hike. That is market interest-rate risk, whereas the other three arise from borrower or counterparty credit risk.
> 1 S: answer "✓ general rate hike"

N108g · Question four. How many ratios does the Zed-score use, and is it built for individual borrowers?
> 1 C: card "Q4: Zed-score: how many ratios? individuals?" · H: 5 s

N108h · Five ratios, and no. It scores companies, from their accounts and market value, not individual borrowers.
> 1 S: answer "✓ 5 ratios · companies only"

N108i · Question five, no options. A cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty per cent credit conversion factor, P-D of three per cent, and L-G-D of fifty per cent. Type Expected Loss in lakh.
> 1 C: card "Q5: CC 30 + 20 × 50 % · PD 3 % · LGD 50 %" · H: 12 s

N108j · Sixty lakh. E-A-D is thirty plus ten, which is forty crore, and forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
> 1 S: answer "✓ 60 lakh"

N108k · Question six, EXCEPT question. All are true EXCEPT one: a higher Altman Zed-score means lower default risk; E-B-I-T over assets carries the highest weight at three point three; bank capital covers Expected Loss; and pricing plus provisions cover Expected Loss.
> 1 C: card "Q6: EXCEPT" · H: 8 s

N108l · Bank capital covers Expected Loss is false. Bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
> 1 S: answer "✓ capital covers EL ✗ (it covers UL)"

## Close

N109 · Now mix them, the exam way. One. A borrower's recovery rate is eighty percent. What L-G-D goes into the formula?
> 1 C: mixed check "1. Recovery 80 % → LGD?" · H: 3 s


N110 · Twenty percent. Two: who sets prudential limits on large exposures. C-R-M-C or Credit Department?
> 1 N: "1. LGD = 100 − 80 = 20 % ✓" · 2 S: card "2. Prudential limits: CRMC or Credit Dept?" · H: 3 s


N111 · C-R-M-C. Three: which model treats equity as a call option on firm assets?
> 1 N: "2. CRMC ✓" [F10] · 2 S: card "3. Equity as call option?" · H: 3 s


N112 · K-M-V. Now the mind map. Name the four credit-risk nodes before I reveal them.
> 1 N: "3. KMV ✓" [F34] · 2 S: blank mind map with 4 empty boxes · H: 5 s


N113 · Organisation, Rating, E-L and U-L, and Models. That completes today's branch of your Module B map.
> 1 M: all 4 nodes fill: "Credit risk: organisation · rating · EL/UL · models"


N114 · You can now map credit governance, distinguish rating from scoring, compute Expected Loss, and apply Altman's Zed-score.
> 1 C: "You can now" card (B5.1 & B5.2)


N115 · Homework for tonight. Work out Zed for these five ratios, and name its zone. X-one, point zero five. X-two, point one zero. X-three, point zero five. X-four, point five zero. X-five, point nine zero.
> 1 C: homework card "X1=0.05 · X2=0.10 · X3=0.05 · X4=0.50 · X5=0.90 → Z & zone?"


N116 · Next class, we control credit risk. A reviewer opens a loan file six months after sanction. What warning signs come first?
> 1 S: preview card "Next class: Credit risk controlled, monitoring & LRM"


N117 · That's credit risk measured, from the boardroom down to the score. Enjoy your evening, and we'll open the loan files next class.
> 1 S: closing card; map stays visible