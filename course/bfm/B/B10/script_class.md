# B10 · "Credit risk measured" · CLASS EDITION (script c1, with cue sheet)
* Craft: 2026-12-18, live-lecture pass (Gemini, skill caiib-live-lecture-craft v2) checked by Claude; content review `course/bfm/_batches/craft_all/review_B2.md`, all fixes applied. **LOCKED (craft).**
* Status: c1, 2026-11-26. Standard style (course/spec/lesson_spec.md): one question per idea, one pause check per chapter, at most one light line per chapter, plain words; 12–15 min.
* Plan: course/bfm/B/plans_B.md §B10 (v3 additions (1)–(7), no split). Course order v4: B09b → B10 → B11.
* Syllabus: B5.1 (General; credit risk management framework; organisation structure), B5.2 (Risk identification and measurement).
* Facts: B10_fact_sheet, rows cited as [F1]–[F41]. Sums: B10_numericals. Practice: B10_practice.
* Rule version (opening card): "RBI (Commercial Banks – Credit Risk Management) Directions, 2025 (updated 1 Oct 2026) · RBI Guidance Note on Credit Risk Management (12 Oct 2002) · RBI (Commercial Banks – Governance) Directions, 2025 (updated 1 Oct 2026) · RBI MD Interest Rate on Advances (updated 1 Oct 2025) · BCBS Credit Risk Principles (30 Apr 2025) & Basel Framework CRE32/CRE35 · ECL Directions 2026 & Credit Risk SA Directions 2026 (issued 27 Apr 2026, effective 1 Apr 2027: issued, coming) · as at 31 December 2026".
* Greeting / goodbye (new, checked against course/bfm/greetings.md): greeting "Pull up a chair, everyone. Today we leave the dealing room and step to the credit desk."; goodbye "That's credit risk measured, from the boardroom down to the score. Rest well tonight, and I'll see you in the next class."
* Story: Two mid-corporate borrowers at a busy branch, both asking for a ₹20 crore term loan (all names, amounts, and ratios illustrative): Hosur Precision Tools (strong rating, 1% PD, 40% LGD) and Krishnapatnam Infra Builders (weaker rating, 5% PD, 60% LGD); plus listed manufacturer Southern Gears Ltd (₹100 crore assets) for the Altman Zed-score case.
* Holds: questions at least 3 s; one-step sums 8 s; "your turn" 15 s; map 5 s.
* Say it right: "R-M-C-B" (Risk Management Committee of the Board), "C-R-M-C" (Credit Risk Management Committee), "C-R-M-D" (Credit Risk Management Department), "C-R-O" (Chief Risk Officer), "C-R-F" (Credit-risk Rating Framework), "P-D", "L-G-D", "E-A-D", "E-L", "U-L", "I-R-B", "E-D-F", "R-A-R-O-C", "E-C-L", "E-B-I-T", "Zed-score" (Zed-score).
* Not in this video: Transaction-level controls, monitoring, SMA/NPA, LRM (next class); CRM, securitisation, credit derivatives (following class); SA risk-weight tables (earlier in this module).
* Length: 1,887 spoken words (119 lines, 0 lines over 25 words) + ~2.4 min of holds ≈ 14.9 min at 150 wpm.
* Cue sheet: S scene · N note · G glow · M map · C card · B board mark · H hold. Picture: a four-tier governance pyramid in Ch. 1; a 9-rung rating ladder with migration arrows in Ch. 2; a loss bar split into EL (pricing/provisions) and UL (capital) in Ch. 3; a Zed-score thermometer with three zones in Ch. 4.


---

## Warm-up

N001 · Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
> 0 C: rule-version card (as at 31 Dec 2026) · 1 S: notebook page; title "Credit risk measured"


N002 · First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR.
> 1 S: homework card "₹50 cr · σ 1 % · 99 % → 1-day, 4-day VaR?" · H: 12 s


N003 · One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
> 1 S: keys "50 × 1 % × 2.33 = 1.165 · × √4 = 2.33" · 2 N: "1-day ₹1.165 cr · 4-day ₹2.33 cr ✓"


N004 · One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD?
> 1 C: recall card "Foundation IRB: who supplies LGD?" · H: 4 s


N005 · The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
> 1 N: "regulator supplies LGD ✓" [F23]


N006 · Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
> 1 N: "Exam signal: EL, Altman Z, CreditMetrics (Jun 2023, Dec 2024, Jun 2026)"


N007 · By the end of tonight's class you will map who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower.
> 1 N: "Goal: governance · rating · EL vs UL · models"

## Opening

N008 · Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
> 1 S: branch credit desk; two files "Hosur Precision Tools · ₹20 cr" and "Krishnapatnam Infra Builders · ₹20 cr" (illustrative)


N009 · Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
> 1 N: "Hosur: PD 1%" · 2 N: "Krishnapatnam: PD 5%"


N011 · Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions?
> 1 S: two buttons "Bank capital" · "Pricing & provisions" · H: 4 s

## Chapter 1 · What credit risk is, where it lives, and who runs it

N012 · Keep that answer in mind; we test it once the numbers are on the board. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
> 1 S: chapter title "1 · What credit risk is & who runs it" · 2 C: card "Credit risk = loss from falling credit quality" [F1]


N013 · It is tempting to think credit risk lives only inside loans, yet that is incomplete.
> 1 C: trap card "'Credit risk = loans only' ✗" · 2 B: strike through "loans only"


N014 · Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
> 1 S: five-branch spoke diagram from "Credit risk" [F3, F4] · 2 N: "1. Direct lending"


N015 · Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
> 1 N: "2. Guarantees & LCs (non-fund)" [F3]


N016 · Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
> 1 N: "3. Treasury · 4. Settlement · 5. Cross-border" [F3]


N017 · Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
> 1 C: card "Component 1: Default risk (outright non-payment)" [F2]

N017a · In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
> 1 N: "Delayed instalments → credit risk signal"

N017b · For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
> 1 S: "Three textile borrowers 40 days late → flag"

N017c · Spotting credit risk from borrower repayment delays came up in past exams, including June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026"

N017d · In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
> 1 C: trap card "Payment delays = credit risk, not liquidity"


N018 · The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
> 1 C: card "Component 2: Downgrade / spread risk (value drop without default)" [F2] · 2 B: underline "without default"


N019 · Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
> 1 N: "CRMD 2025 para 6 → Guidance Note 2002 mandatory" [F4]


N020 · That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
> 1 N: "4 stages: identify → measure → monitor/control → mitigate" [F5] · 2 N: "3 blocks: Policy · Organisation · Systems" [F5]


N021 · Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
> 1 S: four-tier pyramid; top tier lights "Board of Directors" [F7]


N022 · The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
> 1 N: "Board: strategy, appetite, policy, aggregate limits" [F7]


N023 · Tier two is the Risk Management Committee of the Board, RMCB, which must have a majority of non-executive directors and meet at least quarterly with a quorum of three members. You met it in the market risk class; here is who sits on it.
> 1 S: tier 2 lights "RMCB (Board sub-committee)" [F8]


N024 · An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk.
> 1 N: "RMCB: independent chair · meets quarterly · coordinates CRMC & ALCO" [F8]


N025 · Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
> 1 S: tier 3 lights "CRMC (Executive committee)" [F10]


N026 · Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC?
> 1 C: trap card "Who sets prudential limits on large exposures?" · H: 4 s


N027 · The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
> 1 B: box "CRMC decides prudential limits" [F10]


N028 · Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
> 1 S: tier 4 lights "CRMD (independent dept)" · 2 N: "enforces limits · MIS · portfolio review" [F11]


N029 · RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
> 1 C: card "CRO: fixed tenure · no targets · no dual hatting · separated from sanction" [F12]


N030 · The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
> 1 N: "RMCB meets CRO quarterly alone" [F12] · 2 M: node "Credit risk: organisation"


N031 · Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk?
> 1 S: pause card "Ch. 1 check (1/3): performance guarantee → credit risk?" · H: 4 s


N032 · Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that?
> 1 N: "1. Yes (non-fund) ✓" [F3] · 2 S: card "2/3: bond value drops after downgrade" · H: 4 s


N033 · Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit?
> 1 N: "2. Downgrade / spread risk ✓" [F2] · 2 S: card "3/3: CRO + CFO dual role?" · H: 4 s


N034 · No. RBI strictly prohibits dual hatting for the CRO.
> 1 N: "3. No — dual hatting barred ✓" [F12]


N035 · Credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade. And from top to bottom: the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.
> 1 C: summary bar "Beyond loans · Board → RMCB → CRMC (limits) → CRMD (enforces)"

## Chapter 2 · Identifying and rating the borrower

N036 · Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC?
> 1 S: chapter title "2 · Identifying & rating the borrower" · 2 C: recall card "Who approves credit risk appetite?" · H: 4 s


N037 · The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
> 1 N: "Board approves appetite ✓" [F7]


N038 · Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
> 1 S: five-item checklist "Appraisal · KYC · Financials · CIR (CIC) · Industry & concentration" [F14]


N039 · Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
> 1 C: trap card "Bureau score cut-offs = bank illustration, NOT RBI norm" [F14, F15]


N040 · Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
> 1 S: 9-rung rating ladder "1 (lowest risk) to 9 (highest risk)" [F16, F17]


N041 · RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
> 1 N: "1–5 acceptable · 6–9 unacceptable (illustrative)" [F17]


N042 · Quick check on scope: should a bank rate only large corporate loans, or all credit exposures?
> 1 C: question card "Rate large loans only, or all exposures?" · H: 4 s


N043 · All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
> 1 N: "All exposures rated · assignment ≠ approval" [F17, F18]


N044 · For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
> 1 S: four-box grid "Financial · Business · Industry · Management" [F19]


N045 · Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
> 1 N: "Financial: ratios · Management: integrity & governance" [F19]


N046 · Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans?
> 1 C: split card "Corporate Rating vs Retail Scoring" · H: 4 s


N047 · Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
> 1 N: "Retail → scoring (statistical) · Corporate → rating (ratios + judgement)" [F21]


N048 · Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
> 1 S: arrows moving up and down the 9-rung ladder "Rating migration" [F20, F22]


N049 · Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
> 1 C: card "3 routes: Internal CRF · External ECAI · Regulatory RWA (SA / IRB)" [F23] · 2 M: node "Credit risk: rating"


N050 · Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families.
> 1 S: pause card "Ch. 2 check (1/3): four rating families?" · H: 5 s


N051 · Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time?
> 1 N: "1. Financial, business, industry, management ✓" [F19] · 2 S: card "2/3: grade 2 → grade 5 tracking?" · H: 4 s


N052 · Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating?
> 1 N: "2. Rating migration ✓" [F22] · 2 S: card "3/3: RM approves own rating?" · H: 4 s


N053 · No, assigning and approving ratings must always be segregated.
> 1 N: "3. No — segregated ✓" [F18]


N054 · So rate all exposures on an internal scale, distinct from external agency grades, and separate who assigns a rating from who approves it. For corporates, weigh financial, business, industry, and management risk. For retail, use credit scoring standalone. And track migration.
> 1 C: summary bar "All exposures · 4 families · Rating ≠ Scoring · Track migration"

## Chapter 3 · Expected Loss, Unexpected Loss, and Risk-Based Pricing

N055 · Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model?
> 1 S: chapter title "3 · EL, UL & Risk-Based Pricing" · 2 C: recall card "Same rating model for steel & real estate?" · H: 4 s


N056 · No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
> 1 N: "Segment-wise models ✓" [F20]


N057 · If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
> 1 C: trap card "'Capital covers Expected Loss' ✗" · 2 B: strike through "Expected Loss"


N058 · Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
> 1 S: loss distribution bar; left shaded block "Expected Loss (EL)" [F28]


N059 · Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
> 1 N: "EL → Pricing + Provisions" [F28] · 2 B: box "Pricing + Provisions"


N060 · Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
> 1 S: right tail block lights "Unexpected Loss (UL) → Bank Capital" [F28]


N061 · Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
> 1 C: formula card "EL = PD × LGD × EAD" [F27] · 2 B: underline "PD × LGD × EAD"


N062 · PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
> 1 N: "PD = 1-yr default % · LGD = 1 − Recovery Rate" [F24, F25]

N062a · Both the full forms of PD, LGD, and EAD and the Expected Loss calculation appeared in June twenty twenty-three and June twenty twenty-six.
> 1 C: badge "Asked: Jun 2023 · Jun 2026"

N062b · Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
> 1 C: trap card "× LGD, not recovery rate · crore vs lakh"


N063 · EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
> 1 N: "EAD = drawn + undrawn × CCF" [F26]


N064 · Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
> 1 S: calculator display; data "Hosur: EAD ₹20 cr · PD 1% · LGD 40% (illustrative)"


N065 · Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
> 1 N: "Keys: 20 × 1 % × 40 % = 0.08 → ₹0.08 cr (₹8 lakh)" [F27]


N066 · Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
> 1 N: "Keys: 20 × 5 % × 60 % = 0.60 → ₹0.60 cr (₹60 lakh)" [F27]


N067 · Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
> 1 G: ₹60 lakh vs ₹8 lakh side by side


N068 · Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss.
> 1 S: try card "EAD ₹50 cr · PD 2% · Recovery Rate 65% → EL = ?" · H: 10 s


N069 · Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
> 1 N: "LGD = 100 − 65 = 35% · Keys: 50 × 2 % × 35 % = ₹0.35 cr" [F25, F27]


N070 · If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
> 1 C: trap card "Wrong: ₹0.65 cr (used RR) ✗ · Right: ₹0.35 cr (used LGD = 1 − RR) ✓"


N071 · Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
> 1 S: portfolio table "L1 ₹0.24 cr + L2 ₹0.45 cr + L3 ₹0.36 cr (illustrative)"


N072 · Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
> 1 N: "Keys: 0.24 + 0.45 + 0.36 = ₹1.05 cr" [F27]


N073 · Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
> 1 N: "Portfolio EL = simple sum (no correlation needed)" [F27]

N073a · Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
> 1 C: title card "Case: Krishna Polymers, three facilities"

N073b · Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
> 1 N: "TL 40 · PD 2 % · recovery 60 %"

N073e · Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent.
> 1 C: card "Step 1: term loan EL?" · H: 8 s

N073f · Zero point three two crore, or thirty-two lakh rupees.
> 1 S: "40 × 2 % × 40 % = 0.32"

N073g · Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD?
> 1 C: card "Step 2: CC EAD?" · H: 8 s

N073h · Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
> 1 S: "5 + 15 = 20"

N073i · Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent.
> 1 C: card "CC EL?" · H: 6 s

N073j · Zero point one six crore, or sixteen lakh rupees.
> 1 S: "0.16"

N073k · Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD?
> 1 C: card "Step 3: guarantee EAD?" · H: 6 s

N073l · Fifteen crore.
> 1 S: "15"

N073m · With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent.
> 1 C: card "Guarantee EL?" · H: 8 s

N073n · Zero point one five crore, or fifteen lakh rupees.
> 1 S: "15 × 2 % × 50 % = 0.15"

N073o · Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss.
> 1 C: card "Step 4: total EL?" · H: 6 s

N073p · Zero point six three crore, or sixty-three lakh rupees.
> 1 S: "0.63 cr = 63 lakh"

N073q · Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
> 1 N: "EAD differs by facility type"


N074 · Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
> 1 C: card "Risk-based pricing: Benchmark + Spread (credit risk premium from rating & EL)" [F30]


N075 · Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
> 1 N: "Spread increase allowed ONLY on credit deterioration" [F30]


N076 · Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
> 1 N: "RAROC: return adjusted for UL capital vs hurdle rate" [F31]


N077 · Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
> 1 C: card "ISSUED, COMING (1 Apr 2027): 3-stage ECL (PD/LGD/EAD) & new Credit Risk SA" [F39, F40]


N078 · Both take effect on first April twenty twenty-seven. A May or June twenty twenty-seven paper follows the rules of the thirty-first of December twenty twenty-six, so these are issued and coming, while current asset-classification and capital rules still govern.
> 1 N: "Rule date 31 Dec 2026: IRACP 2025 & CA 2025 still govern" [F39, F40] · 2 M: node "Credit risk: EL/UL"


N079 · Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital?
> 1 S: pause card "Ch. 3 check (1/3): UL absorbed by?" · H: 4 s


N080 · Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh?
> 1 N: "1. Capital ✓" [F28] · 2 S: card "2/3: ₹10 cr · PD 3% · LGD 50%" · H: 8 s


N081 · Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up?
> 1 N: "2. ₹0.15 cr (₹15 lakh) ✓" [F27] · 2 S: card "3/3: hike credit spread on market cost?" · H: 4 s


N082 · No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
> 1 N: "3. No — only on credit deterioration ✓" [F30]


N083 · Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF. Pricing and provisions absorb Expected Loss; bank capital absorbs Unexpected Loss.
> 1 C: summary bar "EL = PD × LGD × EAD (pricing/provisions) · UL (capital)"

## Chapter 4 · Credit Risk Models: CreditMetrics, KMV, and Altman Z-Score

N084 · Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD?
> 1 S: chapter title "4 · Models: CreditMetrics, KMV, Altman Z" · 2 C: recall card "Recovery 70% → LGD = ?" · H: 4 s


N085 · Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
> 1 N: "LGD = 30% ✓" [F25]


N086 · First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
> 1 C: card "CreditMetrics (J.P. Morgan, 1997): mark-to-market rating migration" [F32]

N086a · Identifying CreditMetrics as JP Morgan's model appeared in June twenty twenty-three and June twenty twenty-six.
> 1 C: badge "Asked: Jun 2026"

N086b · Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
> 1 C: trap card "Equity as call option = KMV, not CreditMetrics"


N087 · CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
> 1 S: transition matrix grid + arrows "Rating migration → forward spreads → portfolio correlation" [F33]


N088 · It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
> 1 N: "3 steps: transition matrix · spread valuation · correlation" [F33]


N089 · Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
> 1 C: card "KMV / Merton: equity = call option on assets → Distance to Default → EDF" [F34]


N090 · Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
> 1 N: "Default if asset value < default point" [F34]

N090a · A fourth name sometimes stands in the options: CreditRisk Plus, from Credit Suisse, in nineteen ninety-seven. It looks only at default, like an insurance company counts accidents. Downgrades do not interest it.
> 1 C: "CreditRisk+ · Credit Suisse 1997 · default only"

N091 · Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
> 1 S: Zed-score thermometer with three coloured zones [F35, F37]

N091a · It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
> 1 N: "5 ratios · companies, not individuals · objective" · 2 C: card "Altman 1968: ~95 % one year before · ~72 % two years before" [F37]


N092 · Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
> 1 C: trap card "'High Zed-score = high risk' ✗ · High Zed-score = SAFER ✓" [F37] · 2 B: strike through "high risk"


N093 · Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
> 1 N: "Z > 2.99 Safe · 1.81–2.99 Grey · < 1.81 Distress" [F37]


N094 · Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
> 1 G: three thermometer bands glow in sequence [F37]

N094a · Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
> 1 C: trap card "Higher Z = safer"


N095 · Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
> 1 C: formula card "Z = 1.2 X1 + 1.4 X2 + 3.3 X3 + 0.6 X4 + 1.0 X5 (orig. 0.999)" [F35]


N095a · Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
> 1 G: second half of formula card glows [F35]


N096 · Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
> 1 N: "X1 WC/TA · X2 RE/TA · X3 EBIT/TA (highest weight 3.3)" [F36]


N097 · Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
> 1 N: "X4 MVE/TL · X5 Sales/TA · Z' private · Z'' non-mfg" [F36, F38]


N098 · Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
> 1 S: case card "Southern Gears Ltd · Total Assets ₹100 cr (illustrative): WC ₹15 · RE ₹20 · EBIT ₹10 · MVE ₹60 · TL ₹50 · Sales ₹110"


N099 · Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
> 1 N: "X1=0.15 · X2=0.20 · X3=0.10"


N099a · X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
> 1 N: "X4=1.20 · X5=1.10"


N100 · Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
> 1 N: "Keys: 0.18 + 0.28 + 0.33 + 0.72 + 1.10 = 2.61" [F35]

N100a · Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
> 1 N: "Now the last two zero"


N101 · Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into?
> 1 G: pointer lands at 2.61 on thermometer · H: 5 s


N102 · The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
> 1 N: "2.61 → Grey Zone (1.81–2.99)" [F37]


N103 · Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
> 1 C: trap card "Use decimals (0.15) with 1.2, 1.4, 3.3, 0.6 — NOT 15" [F35] · 2 M: node "Credit risk: models"


N104 · Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default?
> 1 S: pause card "Ch. 4 check (1/3): transition matrix model?" · H: 4 s


N105 · CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score?
> 1 N: "1. CreditMetrics ✓" [F32, F33] · 2 S: card "2/3: highest weight ratio in Zed-score?" · H: 4 s


N106 · X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in?
> 1 N: "2. X3 (EBIT/TA, 3.3) ✓" [F36] · 2 S: card "3/3: Z = 1.60 → zone?" · H: 4 s


N107 · The Distress Zone, since one point six zero is below one point eight one.
> 1 N: "3. Distress Zone (< 1.81) ✓" [F37]


N108 · Three models, three ideas. CreditMetrics tracks rating migration through a transition matrix. KMV treats equity as a call option for Distance to Default. And Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
> 1 C: summary bar "CreditMetrics = migration · KMV = call option · Altman Zed = higher is safer"

N108a · Six fresh questions now, set the way the paper sets them. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees.
> 1 C: title card "Past-exam round" · 2 C: "Q1: EAD 80 · PD 4 % · recovery 75 %" · H: 12 s

N108b · Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
> 1 S: answer "✓ 80 lakh"

N108c · Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right?
> 1 C: card "Q2: model statements" · H: 12 s

N108d · Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
> 1 S: answer "✓ 1 and 3"

N108e · Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike?
> 1 C: card "Q3: NOT a credit risk source?" · H: 6 s

N108f · A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
> 1 S: answer "✓ general rate hike"

N108g · Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers?
> 1 C: card "Q4: Zed-score: how many ratios? individuals?" · H: 5 s

N108h · Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
> 1 S: answer "✓ 5 ratios · companies only"

N108i · Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. What is the expected loss, in lakh rupees?
> 1 C: card "Q5: CC 30 + 20 × 50 % · PD 3 % · LGD 50 %" · H: 15 s

N108j · Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
> 1 S: answer "✓ 60 lakh"

N108k · Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false?
> 1 C: card "Q6: EXCEPT" · H: 10 s

N108l · Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
> 1 S: answer "✓ capital covers EL ✗ (it covers UL)"

## Close

N109 · One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD?
> 1 C: mixed check "1. CCF changes PD, LGD or EAD?" · H: 4 s


N110 · EAD, by turning undrawn commitments into exposure.
> 1 N: "1. EAD ✓" · 2 S: card "2. Prudential limits: CRMC or Credit Dept?" · H: 3 s


N112 · The credit desk in four boxes. You start: who governs credit risk, from the top down?
> 1 N: "3. KMV ✓" [F34] · 2 S: blank mind map with 4 empty boxes · H: 6 s


N113 · Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
> 1 M: all 4 nodes fill: "Credit risk: organisation · rating · EL/UL · models"

N113a · In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
> 1 N: "In numbers pricing and provisions"


N114 · With those four pillars in place, you can map credit governance, separate rating from scoring, compute Expected Loss across facilities, and interpret Altman's Zed-score cleanly.
> 1 C: "You can now" card (B5.1 & B5.2)


N115 · One short calculation to try before next class: find Altman's Zed-score and its zone for these five decimal ratios: X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
> 1 C: homework card "X1=0.05 · X2=0.10 · X3=0.05 · X4=0.50 · X5=0.90 → Z & zone?"


N116 · Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
> 1 S: preview card "Next class: Credit risk controlled, monitoring & LRM"


N117 · You can now measure a borrower before he defaults. Leave that Zed-score sum on your desk for the morning; next class, we open the files after the loan is given.
> 1 S: closing card; map stays visible