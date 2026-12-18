id: B10
clarity_before: 7   flow_before: 6   live_feel_before: 6   remember_before: 7
clarity_after: 9    flow_after: 9    live_feel_after: 9    remember_after: 9
stops_left: 0
verdict: PASS

## Hooks
- N035: Credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade; the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.
- N054: Rate all exposures on an internal scale distinct from external agency grades, separate who assigns a rating from who approves it, weigh financial, business, industry, and management risk for corporates, use credit scoring standalone for retail, and track migration.
- N083: Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF; pricing and provisions absorb Expected Loss, while bank capital absorbs Unexpected Loss.
- N108: CreditMetrics tracks rating migration through a transition matrix, KMV treats equity as a call option for Distance to Default, and Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.

## Edits
```edits
N001 | Tonight we leave the dealing floor behind and walk straight to the credit desk, where the largest slice of any Indian bank's risk sits.
N002 | First, check the short sum from last class: fifty crore of bonds, daily volatility one percent, ninety-nine percent confidence. Take a moment to work out the one-day VaR and the four-day VaR. [hold 12s]
N003 | One-day VaR is fifty times one percent times two point three three, which gives one point one six five crore. Four-day VaR multiplies by the square root of four, which is two, giving two point three three crore.
N004 | One quick bridge from our Basel classes: under the Foundation Internal Ratings-Based approach, Foundation IRB, who supplies Loss Given Default, LGD? [hold 4s]
N005 | The regulator supplies LGD, while the bank estimates only Probability of Default, PD.
N006 | Tonight's unit carries heavy exam weight: Expected Loss sums, Altman's Zed-score, and CreditMetrics show up repeatedly in recent papers.
N007 | By the end of tonight's class you will map who governs credit risk inside a bank, calculate Expected Loss across different facilities, and score a corporate borrower.
N008 | Picture a mid-corporate branch on Monday morning where two companies each request a twenty-crore term loan.
N009 | Hosur Precision Tools carries a one percent chance of default, while Krishnapatnam Infra carries a five percent chance.
N010 | DELETE
N011 | Same twenty-crore loan size, yet very different average expected losses. Should the bank cover that average expected loss from its capital, or from loan pricing and provisions? [hold 4s]
N012 | Hold that answer for a few minutes; we will test it directly once we open the numbers. First, credit risk is the possibility of loss when a borrower's or counterparty's credit quality deteriorates.
N013 | It is tempting to think credit risk lives only inside loans, yet that is incomplete.
N014 | Under RBI's Guidance Note on Credit Risk Management, credit risk arises in five places, and direct lending is only the first.
N015 | Second is non-fund facilities, guarantees and letters of credit, when they crystallise, meaning the bank has to pay out and the customer fails to reimburse.
N016 | Third is treasury operations when a counterparty stops paying; fourth is securities trading when settlement fails; and fifth is cross-border exposures when a sovereign restricts foreign-currency transfers.
N017 | Credit risk has two distinct components. First is default risk: outright inability or unwillingness to pay principal or interest.
N017a | In a bank's quarterly risk report, even delayed repayments or overdue instalments from large borrowers signal credit risk well before formal default, because cash-flow strain weakens repayment capacity.
N017b | For instance, if three large textile borrowers delay their term-loan instalments by forty days, the branch flags rising credit risk immediately rather than waiting for non-performing asset status.
N017c | Spotting credit risk from borrower repayment delays came up in past exams, including June twenty twenty-six.
N017d | In a multi-risk report case, delayed borrower instalments often sit beside liquidity or market numbers; link payment delays straight to credit risk, not liquidity or operational risk.
N018 | The second component is credit-spread or downgrade risk: portfolio value drops because credit quality weakens or is perceived to weaken, even without an outright default.
N019 | Under RBI's twenty twenty-five Credit Risk Management Directions, updated first October twenty twenty-six, every commercial bank must strictly follow RBI's twelve October two thousand two Guidance Note on Credit Risk Management.
N020 | That framework runs across four stages, identify, measure, monitor and control, and mitigate, resting on three building blocks: Policy and Strategy, Organisational Structure, and Operations and Systems.
N021 | Now trace the four-tier governance pyramid from the top down. At the apex sits the Board of Directors.
N022 | The Board holds overall responsibility, approves the credit risk strategy, risk appetite, comprehensive policy, and aggregate limits, while senior management implements them.
N023 | Tier two is the Risk Management Committee of the Board, RMCB, which must have a majority of non-executive directors and meet at least quarterly with a quorum of three members.
N024 | An independent director chairs the RMCB, and it coordinates integrated risk management across credit, market, and operational risk. If the Board ever rejects an RMCB recommendation, it must record its reasons in writing for auditors.
N025 | Tier three is the executive Credit Risk Management Committee, CRMC, headed by the Chairman, CEO, or Executive Director, alongside the heads of Credit, Treasury, Credit Risk Management Department, and the Chief Economist.
N026 | Watch this classic governance trap: who decides prudential limits on large credit exposures, the Credit Department, or the CRMC? [hold 4s]
N027 | The CRMC, never the Credit Department. The CRMC implements Board policy, recommends rating standards, and decides delegation of sanction powers and prudential limits on large credit exposures.
N028 | Tier four is the Credit Risk Management Department, CRMD, strictly independent of the Credit Administration Department. Notice the one-letter anchor: CRMC ends in C for Committee, the executives who set prudential limits; CRMD ends in D for Department, the independent risk staff who measure risk, enforce limits, design rating systems, and run loan reviews.
N029 | RBI mandates strict separation between credit risk management and credit sanction. Under the twenty twenty-five Governance Directions, the Chief Risk Officer, CRO, holds a fixed tenure with Board approval and carries zero business targets.
N030 | The CRO reports directly to the MD and CEO or to the RMCB; if reporting to the MD and CEO, the RMCB meets the CRO quarterly without the MD and CEO present.
N031 | Test yourself on three quick governance scenarios. One: if a bank issues a performance guarantee, does that carry credit risk? [hold 4s]
N032 | Yes, if the guarantee crystallises and the customer fails to pay. Two: a corporate bond loses value after a rating downgrade with no default. Which component of credit risk is that? [hold 4s]
N033 | Downgrade or credit-spread risk. Three: can a bank's Chief Risk Officer also serve as Chief Financial Officer or Head of Internal Audit? [hold 4s]
N034 | No. RBI strictly prohibits dual hatting for the CRO.
N035 | Anchor this first block cleanly: credit risk spans loans, guarantees, treasury, settlements, and cross-border transfers, through default or downgrade; the Board sets appetite, RMCB coordinates, CRMC sets prudential limits, CRMD enforces independently, and the CRO never wears a second hat.
N036 | Now let us step from governance into how a bank spots credit risk before sanction. First, who approves the bank's credit risk appetite, the Board, or the CRMC? [hold 4s]
N037 | The Board approves risk appetite, while the CRMC implements policy. Before sanctioning any loan, a bank identifies credit risk using five tools.
N038 | Five tools work together: independent credit appraisal, rigorous KYC, audited financials checking promoter equity quality, Credit Information Reports from credit bureaus, and industry plus concentration checks.
N039 | Appraisal must be the bank's own, never outsourced blindly to a borrower's consultant. And while banks fix Board-approved consumer-credit sub-limits and mandate bureau checks, specific score cut-offs like seven hundred or seven fifty are bank-internal illustrations, not RBI regulatory floors.
N040 | Next comes the Credit-risk Rating Framework, CRF. Instead of crude good-or-bad labels, it assigns a summary grade used for credit selection, pricing, portfolio analysis, monitoring, and measuring aggregate risk.
N041 | RBI advises using an internal scale distinct from external agency grades like triple-A, for example numeric one to nine where one is safest, so nobody confuses internal and external ratings.
N042 | Quick check on scope: should a bank rate only large corporate loans, or all credit exposures? [hold 4s]
N043 | All exposures, because smaller long-tenure loans can also suffer serious credit erosion. And while front-office staff may assign an initial rating, final approval and monitoring must stay with independent risk staff.
N044 | For corporate borrowers, a rating model weighs four parameter families: financial risk, business risk, industry risk, and management risk.
N045 | Financial risk checks ratios like debt-to-equity and debt service coverage ratio, DSCR; business and industry risk look at market position and cyclicality; and management risk checks integrity, track record, and succession.
N046 | Now compare credit rating with credit scoring: which one is used standalone for high-volume retail and small-business loans? [hold 4s]
N047 | Credit scoring. Retail and small-business lending relies on statistical scorecards, whereas large corporate lending combines quantitative ratios with qualitative business, industry, and management judgement.
N048 | Peculiar sectors like real-estate developers, finance companies, and project finance need separate segment-wise rating models. Banks also track rating migration, meaning how borrowers upgrade or downgrade across grades over time.
N049 | Overall, banks measure credit risk through three routes: internal credit ratings, external agency ratings under the Standardised Approach, and regulatory IRB parameters, PD, LGD, Exposure at Default or EAD, and maturity.
N050 | Check three rating distinctions before we move to numbers. One: name the four corporate rating-parameter families. [hold 5s]
N051 | Financial, business, industry, and management risk. Two: what is the term for tracking borrowers moving from grade two down to grade five over time? [hold 4s]
N052 | Rating migration. Three: can the relationship manager who sourced a corporate loan also give final approval to its risk rating? [hold 4s]
N053 | No, assigning and approving ratings must always be segregated.
N054 | Keep this second rule steady: rate all exposures on an internal scale distinct from external agency grades, separate who assigns a rating from who approves it, weigh financial, business, industry, and management risk for corporates, use credit scoring standalone for retail, and track migration.
N055 | Now let us open the quantitative numbers. One fast check before we do: should a steel manufacturer and a real-estate developer share the exact same rating model? [hold 4s]
N056 | No, peculiar sectors need their own segment-wise models. Now return to our opening Monday-morning question about Hosur Precision Tools and Krishnapatnam Infra.
N057 | If you guessed that bank capital covers the average expected loss, you just spotted the single biggest exam trap in this unit.
N058 | Average forecast credit loss is called Expected Loss, EL, and banks treat it as a normal cost of doing business.
N059 | Expected Loss is covered by loan pricing, through the interest spread, and by provisions, never by capital.
N060 | Peak tail losses that spike far above Expected Loss are Unexpected Loss, UL, and that is what bank capital absorbs.
N061 | Here is the core formula in plain words: Expected Loss equals Probability of Default, PD, times Loss Given Default, LGD, times Exposure at Default, EAD.
N062 | PD is the one-year likelihood that a borrower defaults. LGD is the percentage of exposure lost if default happens, which equals one minus the recovery rate.
N062a | Both the full forms of PD, LGD, and EAD and the Expected Loss calculation appeared in June twenty twenty-three and June twenty twenty-six.
N062b | Watch two common slips on option-less Expected Loss sums: multiplying by the recovery rate directly instead of one minus recovery, and mixing up crore and lakh in the final answer.
N063 | EAD is the rupee amount exposed at default: drawn on-balance-sheet balance plus any undrawn commitment multiplied by its credit conversion factor, CCF.
N064 | Let us solve Hosur Precision Tools first: EAD twenty crore, PD one percent, LGD forty percent.
N065 | Press twenty, times, one percent, times, forty percent, equals zero point zero eight crore, or eight lakh rupees.
N066 | Now Krishnapatnam Infra: EAD twenty crore, PD five percent, LGD sixty percent. Press twenty, times, five percent, times, sixty percent.
N067 | Zero point six zero crore, or sixty lakh rupees, seven and a half times higher on the exact same loan size, which is why Krishnapatnam pays a higher credit risk premium.
N068 | Your turn on a classic trap: EAD is fifty crore, PD is two percent, and the recovery rate is sixty-five percent. Compute Expected Loss. [hold 10s]
N069 | Zero point three five crore, or thirty-five lakh rupees. Because recovery is sixty-five percent, LGD is one hundred minus sixty-five, which is thirty-five percent.
N070 | If you landed on sixty-five lakh, you multiplied by the recovery rate itself. Always subtract recovery from one hundred percent first.
N071 | Now suppose a branch portfolio holds three loans whose individual Expected Losses are zero point two four crore, zero point four five crore, and zero point three six crore.
N072 | Add them straight across: zero point two four plus zero point four five plus zero point three six equals one point zero five crore.
N073 | Portfolio Expected Loss is always the simple sum of individual Expected Losses; correlation matters for Unexpected Loss, never for Expected Loss.
N073a | Now work one full branch case in today's exam style across three facilities for a single borrower, Krishna Polymers Limited, where you compute EAD and LGD before finding Expected Loss.
N073b | Krishna Polymers holds three facilities at your branch: a term loan, a cash credit limit with an undrawn slice, and a performance guarantee. We will take each facility's numbers one at a time.
N073c | DELETE
N073d | DELETE
N073e | Step one, term-loan Expected Loss: forty crore fully drawn, PD two percent, recovery sixty percent so LGD is forty percent. Work forty times two percent times forty percent. [hold 8s]
N073f | Zero point three two crore, or thirty-two lakh rupees.
N073g | Step two, cash-credit EAD: fifteen crore drawn plus twenty-five crore undrawn at a twenty percent CCF. What is the total EAD? [hold 8s]
N073h | Twenty-five times twenty percent is five crore; add fifteen drawn, giving twenty crore EAD.
N073i | Now find cash-credit Expected Loss on that twenty crore EAD at PD two percent and LGD forty percent. [hold 6s]
N073j | Zero point one six crore, or sixteen lakh rupees.
N073k | Step three, performance-guarantee EAD: thirty crore face value at a fifty percent CCF. What is the EAD? [hold 6s]
N073l | Fifteen crore.
N073m | With fifty percent recovery, guarantee LGD is fifty percent. Now find guarantee Expected Loss on fifteen crore EAD at PD two percent and LGD fifty percent. [hold 8s]
N073n | Zero point one five crore, or fifteen lakh rupees.
N073o | Step four, add all three Expected Losses, thirty-two lakh plus sixteen lakh plus fifteen lakh, for Krishna Polymers' total Expected Loss. [hold 6s]
N073p | Zero point six three crore, or sixty-three lakh rupees.
N073q | Notice how EAD shifts by facility before you touch Expected Loss: term loans use drawn balance, working capital adds undrawn times CCF, and guarantees convert face value via CCF.
N074 | Under RBI's Interest Rate on Advances Directions, the credit risk premium in a loan's interest spread reflects borrower rating, Expected Loss, and collateral.
N075 | Important borrower-protection rule: a bank cannot raise an existing borrower's credit risk premium simply because market costs rise; it may raise the credit spread only when that borrower's credit risk profile actually deteriorates, backed by a full risk-profile review.
N076 | Under RAROC, Risk-Adjusted Return on Capital, banks also price for Unexpected Loss economic capital against a minimum hurdle rate, which we will build in detail in the profitability classes.
N077 | Note one regulatory timeline: on twenty-seven April twenty twenty-six, RBI issued its three-stage Expected Credit Loss, ECL, provisioning Directions and its revised Basel Three Credit Risk Standardised Directions.
N078 | Both take effect on first April twenty twenty-seven, so as at thirty-first December twenty twenty-six they are issued and coming, while current asset-classification and capital rules still govern.
N079 | Run three fast checks on Expected Loss. One: what absorbs Unexpected Loss, provisions, or bank capital? [hold 4s]
N080 | Bank capital. Two: EAD is ten crore, PD is three percent, and LGD is fifty percent. What is Expected Loss in lakh? [hold 8s]
N081 | Fifteen lakh rupees. Three: can a bank raise an existing borrower's credit risk premium just because the bank's own funding costs went up? [hold 4s]
N082 | No; credit risk premium rises only when the borrower's own credit risk profile deteriorates, supported by a full review.
N083 | Carry this third rule with you: Expected Loss is PD times LGD times EAD, where LGD is one minus recovery and EAD adds undrawn commitments times CCF; pricing and provisions absorb Expected Loss, while bank capital absorbs Unexpected Loss.
N084 | Now let us meet the three classic credit-risk models that exams love. Warm up with one number: if recovery rate is seventy percent, what is LGD? [hold 4s]
N085 | Thirty percent. Now look closely at CreditMetrics, Moody's KMV structural default model, and Altman's Zed-score.
N086 | First is CreditMetrics, developed by JP Morgan in nineteen ninety-seven, a mark-to-market portfolio credit-risk model.
N086a | Identifying CreditMetrics as JP Morgan's model appeared in June twenty twenty-three and June twenty twenty-six.
N086b | Watch a favourite statement trap: examiners sometimes attach the equity-as-a-call-option idea to CreditMetrics, when that belongs to KMV.
N087 | CreditMetrics does not wait for outright default. It starts with a transition matrix showing one-year probabilities of migrating across rating grades, covering upgrades, downgrades, and default.
N088 | It revalues each future rating state using forward credit spreads, meaning projected extra yields for riskier grades, then aggregates portfolio risk using correlations of rating migrations across borrowers.
N089 | Second is the KMV model, built on Robert Merton's nineteen seventy-four structural framework, which treats a company's equity as a call option on its underlying assets.
N090 | Using share-price value and volatility, KMV calculates Distance to Default and maps it to an Expected Default Frequency, EDF, measuring how far firm asset value sits above the debt threshold, called the default point, where default triggers.
N091 | Third is Edward Altman's Zed-score from nineteen sixty-eight, a multiple discriminant analysis statistical model built for listed manufacturing companies.
N091a | It combines five financial ratios to score companies, never individual retail borrowers. In Altman's original test it flagged failing firms correctly about ninety-five percent of the time one year before failure and about seventy-two percent two years before.
N092 | Watch the direction trap: a high Zed-score is not like a high fever; it means the exact opposite.
N093 | Because every weight in the formula is positive, a higher Zed-score means healthier ratios and lower default risk.
N094 | Memorise the three zones cleanly: above two point nine nine is the Safe Zone; one point eight one to two point nine nine is the Grey Zone; and below one point eight one is the Distress Zone.
N094a | Examiners love reversing that sign in statement questions, claiming a higher Zed-score signals higher default risk; higher always means safer.
N095 | Build the five-ratio formula one pair at a time: one point two times X one, which is working capital over total assets; plus one point four times X two, retained earnings over total assets.
N095a | Next carries the heaviest weight: three point three times X three, which is EBIT, earnings before interest and tax, over total assets.
N096 | Then zero point six times X four, market value of equity over book value of total liabilities; and one point zero times X five, sales over total assets.
N097 | Keep two variants in mind: private manufacturers use Zed-prime with book equity in X four, and non-manufacturers use Zed-double-prime, which drops X five.
N098 | Let us score Southern Gears Limited, a listed manufacturer with one hundred crore in total assets.
N099 | Its first three ratios as decimals are: X one zero point one five, X two zero point two zero, and X three zero point one zero.
N099a | X four is market equity sixty over liabilities fifty, which equals one point two zero; and X five, sales over assets, is one point one zero.
N100 | Multiply the first three in order: one point two times zero point one five is zero point one eight; one point four times zero point two zero is zero point two eight; and three point three times zero point one zero is zero point three three.
N100 + | Now the last two: zero point six times one point two zero is zero point seven two, and one point zero times one point one zero is one point one zero.
N101 | Adding those five terms gives a Zed-score of two point six one. Which zone does Southern Gears fall into? [hold 5s]
N102 | The Grey Zone, sitting between one point eight one and two point nine nine: not in distress yet, yet needing close monitoring.
N103 | Watch the commonest calculator slip: entering fifteen instead of zero point one five for X one inflates the score wildly. Always enter ratios X one through X five as decimals.
N104 | Check three model details while they are fresh. One: which model uses a transition matrix to capture rating upgrades, downgrades, and default? [hold 4s]
N105 | CreditMetrics. Two: which ratio carries the heaviest weight in Altman's Zed-score? [hold 4s]
N106 | X three, EBIT over total assets, weighted at three point three. Three: if a company's Zed-score is one point six zero, which zone is it in? [hold 4s]
N107 | The Distress Zone, since one point six zero is below one point eight one.
N108 | Lock this fourth rule down: CreditMetrics tracks rating migration through a transition matrix, KMV treats equity as a call option for Distance to Default, and Altman's five-ratio Zed-score puts higher scores in the safe zone above two point nine nine and distress below one point eight one.
N108a | Take a quick breath; now six fresh exam-style questions. Question one, no options: a term loan has EAD of eighty crore, PD of four percent, and a recovery rate of seventy-five percent. Find Expected Loss in lakh rupees. [hold 12s]
N108b | Eighty lakh rupees. LGD is one hundred minus seventy-five, which is twenty-five percent; eighty times four percent times twenty-five percent equals zero point eight zero crore, or eighty lakh.
N108c | Question two, three brief statements. One: JP Morgan built CreditMetrics. Two: CreditMetrics ignores downgrades and counts only default. Three: KMV treats equity as a call option on assets. Which ones are right? [hold 12s]
N108d | Statements one and three only. CreditMetrics is a mark-to-market model that captures upgrades, downgrades, and default through a transition matrix.
N108e | Question three: which of these four is not a credit-risk source under RBI's Guidance Note: direct loans, crystallised guarantees, treasury counterparty default, or a bond price drop caused purely by a general interest-rate hike? [hold 6s]
N108f | A bond price drop caused purely by a general interest-rate hike, which is market interest-rate risk rather than credit risk.
N108g | Question four: how many ratios does Altman's Zed-score use, and is it built for individual retail borrowers? [hold 5s]
N108h | Five ratios, and no: it scores companies from their financial statements and market value, not individuals.
N108i | Question five, no options: a cash credit facility has thirty crore drawn, twenty crore undrawn at a fifty percent CCF, PD of three percent, and LGD of fifty percent. Pause the video if you need a moment, and find Expected Loss in lakh rupees. [hold 15s]
N108j | Sixty lakh rupees. EAD is thirty drawn plus half of twenty, which is forty crore; forty times three percent times fifty percent equals zero point six zero crore, or sixty lakh.
N108k | Question six, spot the one false line: higher Altman Zed means lower risk; EBIT over assets has the top weight of three point three; bank capital covers Expected Loss; pricing and provisions cover Expected Loss. Which one is false? [hold 10s]
N108l | Bank capital covers Expected Loss is false: bank capital absorbs Unexpected Loss, while pricing and provisions absorb Expected Loss.
N109 | One final tie-breaker before we close the folder: a credit conversion factor changes which of the three, PD, LGD, or EAD? [hold 4s]
N110 | EAD, by turning undrawn commitments into exposure.
N111 | DELETE
N112 | Before we close the credit desk tonight, land the four big ideas calmly.
N113 | Governance keeps risk independent from sanction, with CRMC setting prudential limits, CRMD enforcing them, and an independent CRO; rating covers all exposures on an internal scale, keeping scoring for retail.
N113 + | In numbers, pricing and provisions cover Expected Loss while capital covers Unexpected Loss; and among the models, CreditMetrics tracks migration, KMV reads equity as a call option, and higher Altman Zed-scores mean safer firms.
N114 | With those four pillars in place, you can map credit governance, separate rating from scoring, compute Expected Loss across facilities, and interpret Altman's Zed-score cleanly.
N115 | One short calculation to try before next class: find Altman's Zed-score and its zone for these five decimal ratios: X one zero point zero five, X two zero point one zero, X three zero point zero five, X four zero point five zero, and X five zero point nine zero.
N116 | Next class we move from measuring credit risk to controlling it after sanction, opening loan files six months later to spot early warning signals before an account turns bad.
N117 | That wraps up credit governance, Expected Loss, and credit models. Rest up tonight, try that short Zed-score sum, and next class we open the post-sanction loan files.
```

## Facts to check
none

## Numbers checked
- HW 1-day VaR (crore): 1.165 (checked twice, right)
- HW 4-day VaR (crore): 2.33 (checked twice, right)
- Hosur EL (crore): 0.08 (checked twice, right)
- Hosur EL (lakh): 8.0 (checked twice, right)
- Krishnapatnam EL (crore): 0.6 (checked twice, right)
- Krishnapatnam EL (lakh): 60.0 (checked twice, right)
- Krishnapatnam / Hosur ratio: 7.5 (checked twice, right)
- Student LGD (%): 35.0 (checked twice, right)
- Student EL (crore): 0.35 (checked twice, right)
- Student EL (lakh): 35.0 (checked twice, right)
- Wrong recovery-rate EL (lakh): 65.0 (checked twice, right)
- Portfolio EL sum (crore): 1.05 (checked twice, right)
- KP Term Loan LGD (%): 40.0 (checked twice, right)
- KP Term Loan EL (crore): 0.32 (checked twice, right)
- KP CC Undrawn conv (crore): 5.0 (checked twice, right)
- KP CC EAD (crore): 20.0 (checked twice, right)
- KP CC EL (crore): 0.16 (checked twice, right)
- KP BG EAD (crore): 15.0 (checked twice, right)
- KP BG LGD (%): 50.0 (checked twice, right)
- KP BG EL (crore): 0.15 (checked twice, right)
- KP Total EL (crore): 0.63 (checked twice, right)
- KP Total EL (lakh): 63.0 (checked twice, right)
- Quick check EL (lakh): 15.0 (checked twice, right)
- Recovery 70% -> LGD (%): 30.0 (checked twice, right)
- SG 1.2*X1: 0.18 (checked twice, right)
- SG 1.4*X2: 0.28 (checked twice, right)
- SG 3.3*X3: 0.33 (checked twice, right)
- SG X4: 1.2 (checked twice, right)
- SG 0.6*X4: 0.72 (checked twice, right)
- SG 1.0*X5: 1.1 (checked twice, right)
- SG Total Z: 2.61 (checked twice, right)
- Q1 LGD (%): 25.0 (checked twice, right)
- Q1 EL (lakh): 80.0 (checked twice, right)
- Q5 EAD (crore): 40.0 (checked twice, right)
- Q5 EL (lakh): 60.0 (checked twice, right)
- Teaser Z: 1.565 (checked twice, right)

## Self-audit
- ALL-CAPS ordinary words: 0
- Long dashes: 0
- Exclamation marks: 0 (across 3908 words; limit <= 12 per 3,000 words)
- Hype or invented claims: 0
- Spoken lesson codes: 0
- Template phrases: 0
- Numbered hook labels: 0
- `[hold]` inside a sentence: 0
- Questions to the student: 27; questions ending with `[hold Ns]`: 27 (total holds: 36)
- Hooks: 4, plain and true, none borrowed from another lesson
- Facts: every number and rule in edited lines appears in the original line or in `B10_facts.md`; 0 `[FACT?]` tags
- Opening: opens directly at the credit desk (no welcome-back), answers previous homework in N002-N003, does not replay itself 5 lines later
- Final spoken lines: 156 (3908 words)
