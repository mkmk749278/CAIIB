# BR · Module B Revision Class · Part 2 (Line-by-Line Provenance, Sums Worked Twice, Old vs. New Rules & Blind Listening)

## 1. Script Checker Output (script_check.py)

97 lines, 2489 spoken words, average 26 a line, 0 lines over 60 words

PASS



## 2. Line-by-Line Provenance (Every Fact Line Mapped to module_B_spoken_1..4.md)

  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  **BR Line**             **Source Class & Line ID(s)**                            **Fact / Rule Covered**
  ----------------------- -------------------------------------------------------- ---------------------------------------------------------------------------------------------------------------------------------------------
  N002--N004              B14b N039--N045, N048e, N062, N071                       7 BLR returns via CIMS: BLR-3 & BLR-7 quarterly within 21 days; BLR-1, 2 (\>1%), 4 (5% currency), 5, 6 monthly within 15 days

  N005                    B01 N001--N002; B08 N009; B09 N005; B12 N001; B13 N005   Godavari Bank single-day story across credit, market (Kiran), operational outage, and depositor liquidity run

  N007--N008              B01 N022--N029, N034--N037; B10 N058--N060               Expected loss (pricing & provisions) vs Unexpected loss (bank capital)

  N009                    B01 N134, N146; B07 N018                                 Old AFS in trading book vs current rule (only HFT in trading book; AFS in banking book)

  N010                    B02 N038, N069                                           Governance tree: Board sets appetite, committees run limits, CRO independent of business

  N011                    B02 N132                                                 Old static snapshot (stock) supervision vs RBI Risk-Based Supervision (forward-looking flow)

  N012--N013              B03 N029--N033, N049                                     Variance (squared units, no root) vs Standard Deviation (square root, real units)

  N014                    B03 N092; B09b N003, N053                                Volatility scales with square root of time (√t first)

  N015                    B09b N045, N045a                                         Normal one-tailed z-scores: 99% = 2.33, 95% = 1.65

  N016--N018              B04 N001--N003; B04b N007, N021, N047a, N050             1974 Bankhaus Herstatt failure; Pillar 2 mirrors: ICAAP (bank, all material risks) vs SREP (RBI, Pillar 2 add-on)

  N019                    B04 N064--N065; B05 N021                                 1996 Market Risk Amendment Tier 3 short-term subordinated debt eliminated by Basel III

  N020                    B04b N062                                                Pillar 3 market discipline; narrow proprietary/confidential exception with general info & reasons

  N021--N022              B05 N027, N031--N032, N036, N045                         India minimums (5.5% CET1, 7% Tier 1, 9% CRAR) + 2.5% CCB in CET1 = 11.5% full bar; conservation tap on dividends

  N023                    B05 N033                                                 Basel global floor 8% (10.5% w/ CCB) vs RBI India floor 9% (11.5% w/ CCB)

  N024                    B05 N013                                                 Tier 1 (going-concern) vs Tier 2 (gone-concern, liquidation only)

  N025                    B05 N018--N020                                           Revaluation reserves 55% discount (45% counts); goodwill & losses deducted from CET1

  N026                    B05 N079                                                 Investment Fluctuation Reserve (IFR) discontinued from 18 May 2026

  N027--N028              B06 N012--N013                                           Corporate risk weights: BB & below 150% vs Unrated 100%

  N029                    B06 N017                                                 Nov 2023 extra 25% NBFC weight lifted; NBFCs follow normal corporate rating table today

  N030                    B06 N027, N039                                           Consumer credit / personal loans at 125% (outside 75% regulatory retail)

  N031                    B06 N008, N060                                           State Govt loan 0% vs State-guaranteed 20%; Financial guarantee 100% CCF vs Bid/Performance bond 50%

  N032--N033              B07 N069; B07b N033; B08 N008, N011                      Old Basel I ÷ 9% (× 11.11) vs current RBI multiplier × 12.5 for market & operational risk charges

  N034                    B07b N026, N033                                          Current BIA: 15% of positive 3-year average gross income, dropping \<= 0 years

  N035                    B07b N046, N083; B12 N052                                Basel III Standardised Approach replaces BIA from 1 April 2027

  N036--N040              B08 N008--N011, N032                                     Sum 1: CRAR with all 3 charges using × 12.5 method

  N041--N042              B09 N014--N016                                           Derivative credit exposure = positive MTM (counterparty owes you); busts old negative-MTM slip

  N043                    B09 N020; B09b N016, N094                                Nov 2025 RBI Market Risk Guidance Note repealed 2002 Note; FRTB replaces 99% VaR with Expected Shortfall

  N044--N047              B09b N043, N046--N048, N053--N054                        Sum 2: Single-position VaR (Position × vol × z × √t)

  N048                    B09b N089--N092, N105                                    Back-testing over 250 trading days at 99% 1-day VaR: Green 0--4 (×3), Yellow 5--9 (+0.40 to +0.85), Red 10+ (×4)

  N049--N051              B11 N062--N064a, N077                                    LEF: 20% single (25% exceptional Board) & 25% connected group of Tier 1 capital (replaces old 15% / 40% of total capital)

  N052--N054              B10 N061--N062b, N068--N070                              Sum 3: EL = PD × LGD × EAD, where LGD = 1 − Recovery Rate

  N055                    B11b N026--N028, N040                                    Securitisation MRR: 5% (\<= 24m or any RMBS) vs 10% (\> 24m or bullet principal)

  N056--N057              B11b N043, N046, N056, N059                              2026 credit derivative rules allow both CDS & TRS (vs earlier single-name CDS only); CDS vs TRS contrast

  N058--N059              B12 N006, N008, N009c, N021                              Operational risk boundary: legal risk inside; strategic & reputational risk excluded

  N060                    B07b N036, N088; B12 N014--N016a                         8 business line betas (3-2-3 pattern): 18% (3), 15% (2), 12% (3)

  N061                    B12 N058j                                                RTO (max acceptable downtime) vs RPO (max acceptable age of data loss)

  N062--N063              B14 N003, N018c; B14b N003, N019c, N059                  LCR (30-day survival \>= 100%) vs NSFR (1-year structural stability \>= 100%)

  N064                    B13 N007--N008                                           Solvency (assets \> liabilities) vs Liquidity (cash right now without fire-sale losses)

  N065                    B13 N010--N012d                                          Operational liquidity channels: Funding (deposits/rollover), Time (late loan inflows), Call (invoked guarantees)

  N066--N067              B14 N038--N040, N047b, N047j, N058                       1 Apr 2026 LCR shifts: digital retail +2.5% (7.5% / 12.5%); non-financial wholesale 100% → 40%; pledged non-callable FD treated as callable

  N068--N071              B14 N008, N018a--N018c, N047g--N047i                     Sum 4: LCR with 75% inflow cap

  N072                    B14b N062g, N069b                                        LCR counts excess CRR only vs NSFR assigns 0% RSF to all CRR

  N074--N075              B05 N015--N017                                           Mixed Q1: Tier 2 bond 2.5 years left → 60% knocked off (40% counts)

  N076--N077              B06 N072; B11b N010a, N010g                              Mixed Q2: 8% extra currency-mismatch haircut on FX collateral

  N078--N079              B07 N017--N018, N094                                     Mixed Q3: FX & gold market-risk capital across whole bank

  N080--N081              B09 N010, N010a                                          Mixed Q4: Alternate name for market risk = Price risk

  N082--N083              B10 N004--N005                                           Mixed Q5: Foundation IRB --- regulator supplies LGD; bank estimates PD

  N084--N085              B10 N091--N091a, N108g                                   Mixed Q6: Altman Z-score built for listed manufacturing firms, never retail borrowers

  N086--N087              B11 N036--N037, N050                                     Mixed Q7: Stock statement max age = 3 months (4 months = irregular)

  N088--N089              B11 N018--N019, N048--N048a, N095o                       Mixed Q8: Monthly CRILC SMA & 20-digit LEI start at ₹5 crore (₹3 crore is RFA)

  N090--N091              B13b N031--N032; B14 N004                                Mixed Q9: 4 SLS cumulative negative mismatch caps = 5%, 10%, 15%, 20%

  N092--N093              B14 N024a, N032--N033, N055, N062l                       Mixed Q10: Combined MSF (2%) + FALLCR (16%) = 18% NDTL; FALLCR rate = LAF Repo + 200 bps
  ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## 3. Four Sums Worked Twice (Basic 8-Function Calculator: + − × ÷ % √, No Brackets)

### Sum 1 (N036--N040): Full CRAR with All Three Charges

-   **Given:** Credit RWA = ₹8,000 cr; Market-risk charge = ₹64 cr; Operational-risk charge = ₹96 cr; Eligible Capital = ₹1,200 cr.

-   **Run 1 (Forward):**

    -   64 + 96 = 160 (total market + op charges)

    -   160 × 12.5 = 2,000 (market + op RWA)

    -   8,000 + 2,000 = 10,000 (Total RWA)

    -   1,200 ÷ 10,000 × 100 = 12% (clears India\'s 11.5% bar)

-   **Run 2 (Independent check --- convert each charge separately):**

    -   Market RWA: 64 × 12.5 = 800

    -   Op RWA: 96 × 12.5 = 1,200

    -   Total RWA: 8,000 + 800 + 1,200 = 10,000

    -   Required capital at 12%: 10,000 × 12 % = 1,200 → matches ₹1,200 cr. Verified.

### Sum 2 (N044--N047): Single-Position VaR + 9-Day Scaling

-   **Given:** Bonds = ₹50 cr; daily volatility = 1%; 99% confidence z = 2.33; holding period = 9 days.

-   **Run 1 (Forward):**

    -   50 × 1 % = 0.50 cr (1 SD)

    -   0.50 × 2.33 = 1.165 cr (1-day VaR)

    -   9, press √ = 3; 1.165 × 3 = 3.495 cr (9-day VaR)

-   **Run 2 (Cross-check):**

    -   3.495 ÷ 3 = 1.165 cr (1-day VaR)

    -   1.165 ÷ 2.33 = 0.50 cr; 0.50 ÷ 50 × 100 = 1% volatility. Verified.

### Sum 3 (N052--N054): Expected Loss with Recovery-Rate Trap

-   **Given:** EAD = ₹40 cr; PD = 3%; Recovery rate = 60%.

-   **Run 1 (Forward):**

    -   LGD = 100 − 60 = 40%

    -   40 × 3 % = 1.2 cr

    -   1.2 × 40 % = 0.48 cr = **₹48 lakh**

-   **Run 2 (Cross-check in lakh):**

    -   40 cr = 4,000 lakh; 4,000 × 3 % = 120 lakh; 120 × 40 % = 48 lakh. Verified.

### Sum 4 (N068--N071): LCR with 75% Inflow Cap

-   **Given:** HQLA = ₹360 cr; 30-day gross outflows = ₹1,200 cr; expected inflows = ₹1,000 cr.

-   **Run 1 (Forward):**

    -   Inflow cap: 1,200 × 75 % = 900 cr (1,000 \> 900, so cap at 900 cr)

    -   Net cash outflows: 1,200 − 900 = 300 cr

    -   LCR: 360 ÷ 300 × 100 = 120%

-   **Run 2 (Cross-check --- 25% minimum net outflow shortcut):**

    -   When inflows hit the 75% cap, net outflows = 25% of gross outflows: 1,200 × 25 % = 300 cr.

    -   300 × 120 % = 360 cr → matches HQLA. Verified.

## 4. List of 14 Old vs. New Rules Woven Into Their Branches

1.  **Branch 1 (N009):** AFS bonds in trading book (old) → Only HFT in trading book today; AFS sits in banking book.

2.  **Branch 1 (N011):** Static snapshot / stock supervision (old) → RBI Risk-Based Supervision as a forward-looking flow.

3.  **Branch 3 (N019):** 1996 Tier 3 short-term subordinated debt for market risk (old) → Eliminated completely under Basel III.

4.  **Branch 4 (N023):** Basel global floor 8% / 10.5% with CCB → RBI India floor 9% / 11.5% with CCB.

5.  **Branch 4 (N026):** Investment Fluctuation Reserve (IFR) → Discontinued from 18 May 2026.

6.  **Branch 5 (N029):** Nov 2023 +25 percentage point NBFC surcharge → Lifted; NBFCs follow normal corporate rating table today.

7.  **Branch 5 (N030):** Personal loans / consumer credit → 125% risk weight (outside 75% regulatory retail) since Nov 2023.

8.  **Branch 6 (N033):** Old Basel I ÷ 9% (× 11.11) RWA conversion → Today\'s RBI rule: Capital Charge × 12.5.

9.  **Branch 6 (N035):** Current 15% BIA for operational risk → Replaced by Basel III Standardised Approach from 1 April 2027.

10. **Branch 7 (N042):** Old textbook slip saying derivative credit risk arises on negative MTM → Positive MTM means counterparty owes you.

11. **Branch 7 (N043):** Old 2002 RBI Market Risk Note → Repealed by Nov 2025 RBI Guidance Note; globally FRTB replaces 99% VaR with Expected Shortfall.

12. **Branch 8 (N050--N051):** Old 15% single / 40% group of total capital funds → LEF: 20% single / 25% connected group of Tier 1 capital.

13. **Branch 8 (N056):** Earlier single-name CDS only → 2026 RBI rules allow both CDS and Total Return Swaps (TRS).

14. **Branch 10 (N066--N067):** Pre-Apr 2026 LCR run-offs (5% / 10% retail, 100% non-financial wholesale) → 1 Apr 2026: digital retail 7.5% / 12.5%, non-financial wholesale 40%, pledged non-callable FD treated as callable.

## 5. Blind Listening as a Tired Officer

-   **Clarity: 9 / 10.** Every short form (BLR, LCR, NSFR, ICAAP, SREP, CRAR, VaR, EAD, PD, LGD, MRR, CDS, TRS, RTO, RPO, FALLCR, MSF) is unpacked on first use or paired with its plain-English meaning. No external facts leaked in; every number traces to a locked Module B line.

-   **Flow: 9 / 10.** Godavari Bank\'s single bad morning-to-afternoon arc keeps all ten branches connected rather than feeling like ten disconnected chapters. All 10 Final Mixed Round questions (N074--N093) test fresh high-yield marks without repeating a single branch opening question or sum.

-   **Places a tired officer would naturally pause:**

    -   N036 (Sum 1 CRAR): 20 s hold gives enough time to add 64 + 96 and multiply by 12.5 without rushing.

    -   N044 (Sum 2 VaR): 20 s hold lets the officer press 50 × 1% × 2.33 and then √9 = 3.

    -   N052 (Sum 3 Expected Loss): 15 s hold lets the officer catch the 100 − 60 = 40% LGD flip before multiplying.

    -   N068 (Sum 4 LCR): 20 s hold lets the officer catch the 75% inflow cap (900 cr) before dividing.

    -   N094 (Final recall): 25 s hold lets the officer mentally walk all ten branches before hearing the illuminated list.
