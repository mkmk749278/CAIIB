repo: CAIIB id: B12 rows: 28 covered_before: 11 partly_before: 10 missing_before: 7 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. PARTLY — N013, N018–N019 cover event type; missing dealer buy-versus-sell execution error label.
2. MISSING — Risks treasury evaluates before investing in a new forex trading platform.
3. PARTLY — N007, N010, N013 cover systems; missing explicit technology risk classification.
4. PARTLY — N057 covers BCP testing; missing explicit link that improper BCP causes operational risk.
5. COVERED — N008, N021, N023–N024 exclude strategic risk from operational risk (video claim wrong).
6. PARTLY — N015–N016, N051 cover operational risk percentages; missing option-less percentage recall drill.
7. COVERED — N012–N016 list all seven Basel event types and eight TSA business lines.
8. PARTLY — Duplicate of row 1; missing treasury buy-versus-sell execution error example.
9. COVERED — N007, N010, N013 classify internal processing system failures under operational risk.
10. PARTLY — N013, N018–N019 cover Execution, Delivery and Process Management; missing sell-for-buy example.
11. COVERED — N015–N016 give Payment and Settlement 18% and Agency Services 15% (difference 3%).
12. COVERED — N017, N021–N022, N058a–N058b map project finance to Commercial Banking (15%).
13. MISSING — Level 1 business-line mapping of Escrow Services to Agency Services.
14. COVERED — N016–N017, N022, N058b state Commercial Banking beta factor is 15%.
15. COVERED — N015, N017 state Corporate Finance beta factor is 18%.
16. MISSING — Duplicate of row 13; Escrow Services mapping to Agency Services absent.
17. COVERED — N011 lists legal liability first under effect-based operational risk classification.
18. COVERED — N007, N010 cover inadequate processes, human errors, systems, and external events.
19. MISSING — Quantitative RCSA formula sqrt(Probability x Impact x (1 - Control)) absent.
20. PARTLY — N007, N012 cover fraud and process failure; missing hacking and cyber risk.
21. COVERED — N007, N010 cover failed processes, people errors, systems, and external events.
22. PARTLY — Duplicate of row 3; missing explicit technology risk label under operational risk.
23. PARTLY — Duplicate of row 4; missing explicit link from improper BCP to operational risk.
24. PARTLY — N016, N054 state betas; missing TSA gross-income capital calculation walkthrough.
25. COVERED — N006–N064 cover operational risk; market and yield curve risk sit elsewhere.
26. MISSING — RBI Guidance Note operational disruption causes and poor-customer-service EXCEPT trap.
27. MISSING — Regulated Entities scope under RBI Guidance Note on Operational Risk Management.
28. MISSING — Trading and Sales Level 2 sub-activity mapping for market making.

```
N009 + | Technology risk, cyber attacks, and hacking also fall squarely inside operational risk because they stem from system vulnerabilities or external intrusions. [FACT?]
N009 + | When a treasury desk evaluates a new forex trading platform, it must assess operational risk alongside credit risk and market risk before investing. [FACT?]
N009 + | Watch the strategic-risk trap: examiners sometimes plant strategic risk inside operational risk options, so remember Basel excludes both strategic and reputational risk.
N013 + | Under Execution, Delivery, and Process Management, a classic branch and treasury example is an execution error: a dealer instructed to buy 100 US dollars from a customer mistakenly enters a sell order in the system. [FACT?]
N013 + | Because the mistake happens during trade entry and order execution, the error category is execution error, not external fraud or market risk. [FACT?]
N013 + | This treasury buy-versus-sell execution error has come up in past exams in June 2026.
N016 + | Know the key sub-activities sitting on those shelves: Trading and Sales at 18 percent includes market making, proprietary positions, sales, and treasury. [FACT?]
N016 + | Agency Services at 15 percent includes escrow services, custody, corporate agency, and corporate trust. [FACT?]
N016 + | Examiners often test these betas without options or ask for the difference between two lines, such as Payment and Settlement at 18 percent minus Agency Services at 15 percent giving 3 percent.
N016 + | Business-line betas and sub-activity mappings like project finance, escrow services, and market making have come up in past exams in December 2023, June 2025, and December 2025.
N027 + | Know who falls under RBI's Guidance Note on Operational Risk Management and Operational Resilience: all commercial banks including small finance banks, payments banks, RRBs, and local area banks, plus cooperative banks, All India Financial Institutions, and NBFCs including Housing Finance Companies. [FACT?]
N027 + | Under this Guidance Note, operational disruptions arise from events like cyber attacks, technology failures, natural disasters, pandemics, fraud, or third-party vendor failures. [FACT?]
N027 + | Watch the EXCEPT trap: routine poor customer service is not classified as an operational disruption event under this resilience framework. [FACT?]
N027 + | Scope and disruption-cause EXCEPT questions on RBI's Guidance Note have come up in past exams in December 2024.
N039 + | Some RCSA scorecards quantify estimated residual operational risk as the square root of Probability times Impact times open bracket 1 minus Control Effectiveness close bracket. [FACT?]
N039 + | For example, if Probability is 5, Financial Impact is 8, and Internal Control Effectiveness is 55 percent, first find 1 minus 0.55 equals 0.45. [FACT?]
N039 + | Next multiply 5 times 8 times 0.45 to get 18, and take the square root of 18 to get 4.24.
N039 + | Watch the formula trap: always subtract control effectiveness from 1 before multiplying, because stronger controls reduce residual risk rather than raise it.
N054 + | Under TSA, you multiply each business line's gross income by its beta of 12, 15, or 18 percent, sum across all eight lines for each year, and average over three years. [FACT?]
N054 + | Watch the negative-year difference: BIA drops a negative gross-income year from both numerator and denominator, whereas TSA replaces a negative total annual capital charge with zero in the numerator while keeping 3 in the denominator. [FACT?]
N054 + | When converting operational risk capital charge into risk-weighted assets, RBI's 9 percent rule divides capital charge by 0.09, whereas global Basel's 8 percent rule multiplies by 12.5. [FACT?]
N054 + | Operational risk capital approaches and business-line beta calculations on gross income have come up in past exams in December 2023, June 2025, and June 2026.
N057 + | If a bank's Business Continuity Plan is improper or untested, the resulting risk is operational risk, because failed recovery controls prevent critical services from running during an outage. [FACT?]
N057 + | Watch the trap: do not label an improper BCP as strategic risk or liquidity risk; it sits squarely inside operational risk.
N060 + | Now let's solve a four-step bank case in today's exam style, where you derive intermediate figures first.
N060 + | A regional bank reports Gross Income of 240 crore in Year 1, negative 30 crore in Year 2, and 300 crore in Year 3.
N060 + | Year 3's 300 crore Gross Income comes from three lines: Commercial Banking 160 crore, Trading and Sales 80 crore, and Retail Banking 60 crore.
N060 + | Separately, a branch scores a payment outage at Probability 8, Impact 9, and Control Effectiveness 50 percent.
N060 + | Step one: find the BIA operational risk capital charge. Remember to exclude the negative Year 2 from both sum and count. [hold 5s]
N060 + | Key in 240 plus 300 equals 540, divided by 2 equals 270 crore average positive gross income, times 15 percent equals 40.5 crore.
N060 + | Step two: convert that 40.5 crore capital charge to Operational Risk RWA under RBI's 9 percent rule, and compare with global Basel's 8 percent rule. [hold 5s]
N060 + | Key in 40.5 divided by 0.09 equals 450 crore under RBI; under global Basel, 40.5 times 12.5 equals 506.25 crore.
N060 + | Step three: find Year 3's TSA capital charge across the three lines using 15 percent for Commercial Banking, 18 percent for Trading and Sales, and 12 percent for Retail Banking. [hold 5s]
N060 + | Key in 160 times 15 percent equals 24, 80 times 18 percent equals 14.4, and 60 times 12 percent equals 7.2; 24 plus 14.4 plus 7.2 equals 45.6 crore.
N060 + | Step four: compute the branch's RCSA residual risk score using the square root of Probability times Impact times open bracket 1 minus Control close bracket. [hold 5s]
N060 + | Key in 1 minus 0.50 equals 0.50, then 8 times 9 times 0.50 equals 36, then press square root to get 6.
N064 + | Now let's run a seven-question past-exam round. Question one: a forex dealer instructed to sell 250,000 euros mistakenly enters a buy order in the system; name the error type and Basel event category. [hold 4s]
N064 + | Execution error under Execution, Delivery, and Process Management, because reversing a trade direction is an internal order-execution failure.
N064 + | Question two: which statements are correct? One: technology risk and cyber hacking fall under operational risk. Two: strategic risk is part of Basel's operational risk definition. Three: an untested BCP creates operational risk. [hold 5s]
N064 + | Statements one and three only, because Basel explicitly excludes strategic and reputational risk from operational risk.
N064 + | Question three: under RBI's Guidance Note on Operational Risk Management and Operational Resilience, operational disruptions arise from all of the following EXCEPT cyber attacks, third-party vendor failure, natural disasters, or routine poor customer service. [hold 4s]
N064 + | Routine poor customer service, because operational resilience addresses severe disruption events rather than everyday service-quality complaints.
N064 + | Question four, typed answer with no options: under Basel's Standardised Approach for Operational Risk, what is the difference in percentage points between the beta for Corporate Finance and the beta for Retail Brokerage? [hold 4s]
N064 + | 6 percent, because Corporate Finance carries an 18 percent beta and Retail Brokerage carries a 12 percent beta.
N064 + | Question five: a bank earns fee income from Escrow Services and Proprietary Market Making; which two Level 1 business lines and beta weights apply? [hold 5s]
N064 + | Agency Services at 15 percent for Escrow Services, and Trading and Sales at 18 percent for Market Making.
N064 + | Question six, typed answer with no options: a branch scores a cash process at Probability 4, Impact 9, and Control Effectiveness 75 percent; find the estimated operational risk level using the RCSA square-root formula. [hold 5s]
N064 + | 3, because 1 minus 0.75 equals 0.25, 4 times 9 times 0.25 equals 9, and the square root of 9 is 3.
N064 + | Question seven: under RBI's Guidance Note on Operational Risk Management and Operational Resilience, which entities are covered? One: commercial and cooperative banks. Two: All India Financial Institutions. Three: NBFCs including Housing Finance Companies. [hold 4s]
N064 + | All three, because RBI's Guidance Note applies across all these Regulated Entities.
```

## Facts to add

- Technology risk, cyber attacks, and hacking fall under operational risk.
- Evaluating a new forex trading platform requires assessing credit risk, market risk, and operational risk.
- A treasury dealer entering a sell order instead of a buy order is an execution error under Execution, Delivery, and Process Management.
- Under Basel TSA, Trading and Sales (18%) includes market making, proprietary positions, sales, and treasury; Agency Services (15%) includes escrow services, custody, corporate agency, and corporate trust.
- RBI's Guidance Note on Operational Risk Management and Operational Resilience applies to commercial banks (including SFBs, PBs, RRBs, LABs), cooperative banks, AIFIs, and NBFCs including HFCs.
- Under RBI's Guidance Note, operational disruptions arise from cyber attacks, technology failures, natural disasters, pandemics, fraud, or third-party vendor failures, and exclude routine poor customer service.
- Quantitative RCSA residual risk formula: sqrt(Probability x Impact x (1 - Control Effectiveness)).
- TSA capital calculation sums beta x gross income across 8 lines and averages over 3 years (replacing negative total years with zero in the numerator while keeping 3 in the denominator, unlike BIA which drops negative years from both).
- Converting operational risk capital charge to RWA uses division by 0.09 under RBI (9% CRAR) versus multiplication by 12.5 under BCBS (8% CRAR).
- An improper or untested Business Continuity Plan (BCP) gives rise to operational risk.

## Facts to check

- Row 5 (`2026-06`, `https://youtu.be/tIChzkC2rNw` `[3:24]`): The video speaker claimed Strategic Risk falls under Operational Risk. This is incorrect under Basel and RBI definitions, which explicitly exclude strategic risk and reputational risk from operational risk (strategic risk is covered under Pillar 2).
- Script `N026`: States RBI's Guidance Note on Operational Risk Management and Operational Resilience was "updated October twenty twenty-six". Verify whether RBI actually updated the April 30, 2024 Guidance Note in October 2026, or if October 2026 applies only to the Basel III Standardised Approach operational risk capital amendment in `N052`.

## Numbers checked

- Row 11 TSA beta difference (Payment and Settlement minus Agency Services): `18% - 15% = 3%`; check 2: `15 + 3 = 18`.
- Row 19 recall RCSA verification: `6 x 6 x (1 - 0.40) = 36 x 0.60 = 21.6`, `sqrt(21.6) = 4.6476 -> 4.65`; check 2: `4.6476 x 4.6476 = 21.600`.
- N039 worked example RCSA (`P = 5, I = 8, C = 55%`): `1 - 0.55 = 0.45`, `5 x 8 x 0.45 = 40 x 0.45 = 18`, `sqrt(18) = 4.2426 -> 4.24`; check 2: `4.2426 x 4.2426 = 17.9997 ≈ 18`.
- N060 Case Step 1 (BIA capital charge): Positive years `240 + 300 = 540`, `540 / 2 = 270`, `270 x 0.15 = 40.5` crore; check 2: `10% of 270 = 27`, `5% = 13.5`, `27 + 13.5 = 40.5`.
- N060 Case Step 2 (Operational Risk RWA): RBI 9% -> `40.5 / 0.09 = 450` crore (check 2: `450 x 0.09 = 40.5`); BCBS 8% -> `40.5 x 12.5 = 506.25` crore (check 2: `506.25 x 0.08 = 40.5`).
- N060 Case Step 3 (Year 3 TSA capital charge): `160 x 0.15 = 24.0`, `80 x 0.18 = 14.4`, `60 x 0.12 = 7.2`, sum `24.0 + 14.4 + 7.2 = 45.6` crore; check 2: `(240 + 144 + 72) / 10 = 456 / 10 = 45.6`.
- N060 Case Step 4 (Branch RCSA): `1 - 0.50 = 0.50`, `8 x 9 x 0.50 = 72 x 0.50 = 36`, `sqrt(36) = 6`; check 2: `6 x 6 = 36`.
- N064 Round Q4 (Beta difference): Corporate Finance `18%` minus Retail Brokerage `12%` = `6%`; check 2: `12 + 6 = 18`.
- N064 Round Q6 (RCSA): `1 - 0.75 = 0.25`, `4 x 9 x 0.25 = 36 x 0.25 = 9`, `sqrt(9) = 3`; check 2: `3 x 3 = 9`.
