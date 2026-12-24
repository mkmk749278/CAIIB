# CAIIB · ABFM_GAPS_C2 — Second-Examiner Re-Test Fact-Proof Audit

## Summary
- **Total questions audited**: 161 (`C1.1-23` through `C6.5-16`), tested from zero against all 414 facts in `facts_1.csv`–`facts_3.csv` (`B3.3f1`–`C6.5f11`).
- **Verdict counts**:
  - **YES**: 113
  - **PARTLY**: 47
  - **NO**: 0
  - **GARBLED**: 1 (`C4.10-2` — `'blood geon view'` confounds Damodaran's Bludgeon View under `C3.4` with cyclical firm valuation / Benjamin Graham)
- **Printed answer check (`printed_answer_ok`)**:
  - `yes`: 69 | `partly`: 9 | `no`: 3 | `n/a`: 80
- **Existing fact-bank typo flagged**: `C3.3f12` places `(1−t)` in the denominator of `EV/EBIT`; `C3.3f14` has the correct forward form `EV/EBIT = (1-t)(1-RIR)/(WACC-g)`.
- **Validation**: 161/161 exact QID order, 0 invalid FIDs, 0 invalid `right_id`s, 19 deduplicated new fact rows (0 invalid `syllabus_id`s).

### Printed Answers Found Wrong (`no` — 3)
- **C3.2-74**: P/E = Price / EPS (printed "Price / Equity" is WRONG); fundamental P/E uses payout (1-b), r, and g=ROE*b. P/B = Price / Book value per share; fundamental leading P/B = ROE*(1-b)/(K
- **C3.3-49**: Correct EV/EBITDA = (1 - D&A/EBITDA)*(1 - t)*(1 - g/ROIC)/(WACC - g) [C3.3f15]; EV/EBIT = (1-t)*(1-RIR)/(WACC-g) [C3.3f14]. Printed caption formula ROIC*(1-g)*(1-1-DA)/(ROIC*WACC-g
- **C3.3-55**: Fundamental EV/EBITDA formula is (1 - D&A/EBITDA)*(1-t)*(1 - g/ROIC)/(WACC - g) [C3.3f15]. The caption formula (ROIC - g - D&A - tax)/[(WACC - g)*ROIC] is invalid, and D&A/EBITDA,

### Printed Answers Found Partly Wrong / Conflicting (`partly` — 9)
- **C1.2-14**: Preference dividend arrears = 100 cr × 9% × 2 yrs = Rs 18 cr. Net assets for equity = 850 - 350 (outside liabilities) - 100 (pref capital) - 18 (div arrears) = Rs 382 cr. Value per
- **C3.2-22**: Using leading payout form (C3.2f13): P/B = [ROE × Payout Ratio] / (Ke - g) = (0.20 × 0.80) / (0.15 - 0.08) = 0.16 / 0.07 = 2.2857 ≈ 2.29 (Option B). Earlier printed value 1.6 is wr
- **C3.3-21**: Implied Target EV = Target EBITDA * Comparable EV/EBITDA = Rs 120 cr * 8.5 = Rs 1,020 crore (Option B). Option A (Rs 870 cr) wrongly subtracts net debt Rs 150 cr from EV, which yie
- **C3.3-46**: All multiple formulas are present. Given EV=390, Debt=300, Cash=10 -> MCap=100; EV/EBITDA=390/50=7.8x (OK); P/S=100/500=0.20x (OK). However, EV/BV=1 implies BV IC=390 -> BV Equity=
- **C4.3-4**: Real estate equity owns property directly/JVs with return from rent/cap-rate cycles and appreciation, while corporate PE targets operational control and exit value; both are illiqu
- **C5.3-1**: Companies Act 2013 s. 230(6) requires dual approval: majority in number AND 75% in value of creditors/members voting. Additionally, SEBI Master Circular (SEBI/HO/CFD/POD-2/P/CIR/20
- **C5.7-24**: A poison put is a pre-offer bond covenant giving bondholders the right to demand immediate repayment (put the bonds back) upon a change of control, deterring leveraged hostile take
- **C6.4-10**: Under Income-tax Act, 2025 s. 70 (old s. 47) & s. 2, tax-neutral amalgamation requires: ALL assets/liabilities transferred, Indian amalgamated company, and >=75% in value of shareh
- **C6.4-18**: Same as C6.4-10: Indian statutory test under IT Act 2025 s. 70 (old s. 47) & s. 2 requires 100% asset/liability transfer, Indian amalgamated company, and >=75% in value shareholder

### Weakest Sub-Topics (PARTLY / NO / GARBLED out of total tested)
- **C3.3**: 10/32 not YES
- **C5.7**: 10/15 not YES
- **C5.1**: 4/6 not YES
- **C5.12**: 4/6 not YES
- **C1.1**: 2/10 not YES
- **C3.4**: 2/2 not YES
- **C4.1**: 2/2 not YES
- **C4.3**: 2/2 not YES
- **C4.9**: 2/8 not YES
- **C2.3**: 1/1 not YES

---

## Proof Table (Rows 1–85 of 161)

```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
C1.1-23,YES,"Asset-Liability Approach = Total Assets - Outside/Current Liabilities = 850 - 150 = Rs 700 cr. Investor Claim Approach (book value) = Share Capital + Reserves & Surplus + Long-Term Loans = 40 + 180 + 480 = Rs 700 cr. Stock & Debt Approach (market value) = MV Equity + MV Debt = 320 + 460 = Rs 780 cr. Option A (700 cr, 700 cr, 780 cr) is correct.",C1.1f16,,,yes
C1.1-27,PARTLY,"C1.1f17 names IVS 102 Bases of Value (effective 31 Jan 2025): Market Value, Equitable Value, Investment Value, Synergistic Value, Liquidation Value (and C1.2f3/C1.2f4 cover replacement cost and liquidation value).",C1.1f17 C1.2f3 C1.2f4,"Missing explicit definitions distinguishing Equitable Value, Investment Value, Synergistic Value, Going-Concern Value, Salvage Value, and Insurable Value (plus one example/use case each).",,n/a
C1.1-28,PARTLY,"Financial forecasting links sales projections to production, operating expenses, working-capital needs, CapEx, and cash budgets across short- (<1 yr), medium- (1-5 yr), and long-term (>5 yr) horizons (Module B3, not C1). B3.3 facts cover pro forma statements, CCC, ±35%/±15%/±5% cost estimation, top-down/bottom-up/ZBB, SMA/WMA, and the hedging principle.",B3.3f1 B3.3f2 B3.3f3 B3.3f4 B3.3f9 B3.3f12 B3.3f13 B3.3f14 B3.3f15,"Missing the explicit percentage-of-sales Additional Funds Needed (AFN) equation AFN = (A*/S0)ΔS - (L*/S0)ΔS - M*S1*(RR) and a worked example showing how sales growth drives spontaneous liabilities, retained earnings, and external funding needs.",B3.3,n/a
C1.1-29,YES,"Book-value Investor Claim Approach = Share Capital + Reserves & Surplus + Secured Loans + Unsecured Long-Term Loans. By the balance-sheet identity it equals the Asset-Liability Approach (Total Assets - Current/Outside Liabilities), distinct from the market-value Stock & Debt Approach (MV Equity + MV Debt).",C1.1f16,,,n/a
C1.1-34,YES,"Caption ""बल्जऑन व्यू"" transcribes Damodaran's Bludgeon View (C3.4f8, C3.4f13) / blended-triangulated view (C1.1f18): valuing a company using multiple suitable valuation methods simultaneously and averaging or displaying the resulting range (""football field"") rather than relying on a single method.",C1.1f18 C3.4f8 C3.4f13,,C3.4,yes
C1.1-35,YES,"General company valuation compares Cost/Asset (NAV = Assets - Liabilities), Market (peer EV/EBITDA multiple minus Net Debt), and Income (DCF minus Net Debt) approaches (worked side-by-side in C1.1f15: Rs 500 cr, Rs 600 cr, Rs 700 cr), reconciles via a blended/football-field view (C1.1f18), and in Indian share valuation uses Fair Value = (NAV + Yield Value)/2 (C1.1f20).",C1.1f15 C1.1f18 C1.1f20,,,n/a
C1.1-37,YES,"Rearranging ROI = Yield / Cost gives Cost = Yield / ROI (using decimal form for ROI), analogous to perpetuity capitalization Value = Cash Flow / Required Yield.",C1.1f19,,,yes
C1.1-38,YES,"Under the Indian ICAI/academic share valuation convention, Fair Value per share = (Net Asset Value + Yield Value) / 2. (Distinct from Ind AS 113 exit-price fair value.)",C1.1f20,,,yes
C1.1-40,YES,"Option C: Fair value. Under Ind AS 103 (Business Combinations), non-common-control M&A transactions use the Acquisition Method and measure consideration transferred and identifiable net assets at acquisition-date fair value (common-control combinations use Pooling of Interests at carrying value per Appendix C, C6.3f6).",C6.3f5 C6.3f6 C6.5f1 C6.5f2 C6.5f3,,C6.5,yes
C1.1-41,YES,"Option C: Averaging estimates across valuation methods. Caption ""बल्जन व्यू"" refers to Damodaran's Bludgeon View (C3.4f8, C3.4f13) / blended-triangulated view (C1.1f18): running multiple valuation methods (DCF, EV/EBITDA, etc.) and averaging or displaying the resulting range.",C1.1f18 C3.4f8 C3.4f13,,C3.4,yes
C1.2-11,YES,"Midpoint of accumulated interest range (Rs 75 cr to Rs 100 cr) = (75 + 100) / 2 = Rs 87.5 cr. Total value = 2,500 + 87.5 = Rs 2,587.5 cr. Redemption value per share = 2,587.5 / 25 = Rs 103.50 (Option C).",C1.2f14,,,yes
C1.2-13,YES,"Plant and machinery is NOT an intangible fixed asset; it is tangible PPE under Ind AS 16. Under Ind AS 38, an intangible asset is an identifiable non-monetary asset without physical substance (e.g., patents, licenses, software).",C4.1f11 C4.1f12,,C4.1,yes
C1.2-14,YES,Preference dividend arrears = 100 cr × 9% × 2 yrs = Rs 18 cr. Net assets for equity = 850 - 350 (outside liabilities) - 100 (pref capital) - 18 (div arrears) = Rs 382 cr. Value per equity share = 382 / 15 = Rs 25.4667 (rounds to Rs 25.47; printed Option B truncates to 25.46).,C1.2f4 C1.2f14,,,partly
C1.2-15,YES,Asset-Liability = 850 - 150 = Rs 700 cr; Investor Claim = 40 + 180 + 480 = Rs 700 cr; Stock & Debt = 320 + 460 = Rs 780 cr. Option A is correct.,C1.1f16,,,yes
C1.2-16,YES,"C1.1f16 states the Asset-Liability Approach (Total Assets - Current/Outside Liabilities), book-value Investor Claim Approach (Share Capital + Reserves & Surplus + Secured & Unsecured LT Loans), and market-value Stock & Debt Approach (MV Equity + MV Debt).",C1.1f16,,,n/a
C1.2-17,YES,"Investor Claim Approach (book value) = Share Capital + Reserves & Surplus + Secured Loans + Unsecured Long-Term Loans, equal to Total Assets - Current/Outside Liabilities.",C1.1f16,,,n/a
C1.2-19,YES,Book-value Investor Claim = Share Capital + Reserves & Surplus + Secured Loans + Unsecured Loans = 60 + 40 + 50 + 20 = Rs 170 crore.,C1.1f16,,,yes
C1.4-6,YES,Option A: Based on the Principle of Substitution (a rational buyer will not pay more for a property than the cost of an equally desirable comparable substitute). C1.4f10 notes both the real estate/CAIIB framing and IVS 103 pairing.,C1.4f10 C1.1f13,,,yes
C1.4-13,YES,"Option A: Direct Comparison Approach values an asset using recent sales of comparable properties, grounded in the Principle of Substitution in real estate/CAIIB appraisal texts.",C1.4f10 C1.4f1,,,yes
C1.5-12,YES,"NOPLAT = EBIT - Adjusted Taxes (+ change in deferred taxes), where Adjusted Taxes = Reported Income Tax Provision + Tax Shield on Interest Expense (Int × T) + tax shield on non-operating expense - Tax on Non-Operating Income (Non-Op Income × T). C2.1f28 and C2.1f31 give the exact sign rule (note: older C2.1f24 wording ""+ Taxes on Non-Operating Items"" is ambiguous; rely on C2.1f28/C2.1f31).",C2.1f4 C2.1f24 C2.1f28 C2.1f31,,C2.1,n/a
C1.6-2,YES,EBIT = PBT + Interest - Non-Operating Income = 120 + 20 - 40 = Rs 100. Adjusted Tax on EBIT = Tax Provision + (Interest × 30%) - (Non-Op Income × 30%) = 40 + 6 - 12 = Rs 34. NOPAT = 100 - 34 = Rs 66 (Option D). Cross-check: EBIT(1-t) - (40 - 36) = 70 - 4 = 66.,C2.1f28 C2.1f31,,C2.1,yes
C2.1-34,YES,"Option (B): it is independent/identifiable and generates identifiable future cash flows (e.g., patented technology earning royalty). Explicitly stated in C4.1f11.",C4.1f11,,C4.1,yes
C2.1-35,YES,Individual/personal investor tax rate on interest income is NOT factored into WACC. WACC uses only the corporation's marginal corporate tax rate to compute after-tax Kd × (1 - T).,C2.1f29,,,yes
C2.1-56,YES,"Average Invested Capital = (800 + 1,000) / 2 = Rs 900 cr. ROIC = NOPLAT / Average IC = 120 / 900 = 13.33% (Option B). (Beginning-of-period IC would give 15%, ending 12%; C2.1f30 explicitly covers both conventions.)",C2.1f4 C2.1f30,,,yes
C2.1-61,YES,EBIT = 120 + 20 - 40 = Rs 100 cr. Tax on EBIT = 40 + (20 × 0.30) - (40 × 0.30) = 40 + 6 - 12 = Rs 34 cr. NOPAT = 100 - 34 = Rs 66 cr (Option A).,C2.1f28 C2.1f31,,,yes
C2.1-63,YES,Opening Operating IC = 160 + 90 = Rs 250 cr. Closing Operating IC = 176 + 99 = Rs 275 cr. Net Investment = Closing IC - Opening IC = 275 - 250 = Rs 25 cr (Option D).,C2.1f32,,,yes
C2.1-64,YES,FCF = NOPAT - Net Investment = 75 - 25 = Rs 50 crore (Option A).,C2.1f32,,,yes
C2.1-66,YES,"D1 = 15 × 0.60 = Rs 9. Under Gordon DDM: Ke = (9/90) + 0.08 = 18.00%. With personal tax tp = 20% (Indian textbook/ICAI rule, C2.1f33): Kr = 18% × (1 - 0.20) = 14.40%. WACC = 0.30(7.525%) + 0.15(14.40%) + 0.55(18.00%) = 2.2575% + 2.16% + 9.90% = 14.3175% ≈ 14.32%. (Alternative E/P check: Ke = 15/90 = 16.67%, Kr = 13.33%, WACC = 13.42%.)",C2.1f27 C2.1f33,,,yes
C2.1-69,YES,ROIC = NOPAT / Average Invested Capital = 24 / 160 = 0.15 = 15% (Option C).,C2.1f4 C2.1f30,,,yes
C2.2-25,YES,Using the stable-leverage FCFE shortcut: FCFE0 = EPS - (1 - DR)(CapEx - Dep + ΔWC) = 30 - (1 - 0.40)(15 - 10 + 5) = 30 - 6 = Rs 24. (Check via +Net Borrowing: 30 + 10 - 15 - 5 + 0.40×10 = 24.) FCFE1 = 24 × 1.06 = Rs 25.44. P0 = 25.44 / (0.12 - 0.06) = Rs 424.,C2.2f10 C2.3f4,,,yes
C2.3-14,PARTLY,"C2.3f12 gives the multi-stage DCF formula with TV_n discounted by (1+r)^n, C1.5f9 gives a worked 3-year FCFF DCF example, C2.4f7 gives Two-Stage DDM, and C2.4f8 gives the H-Model formula P0 = [D0(1+gn) + D0×H×(ga-gn)] / (Ke-gn) where 2H is total transition length.",C1.5f9 C2.3f12 C2.4f7 C2.4f8,Missing a worked H-Model numerical explicitly showing 2H = 6-year transition => half-life H = 3 years (and pairing with a worked two-stage DCF numerical in C2.3).,,n/a
C2.4-30,YES,"C2.4f14 clarifies that the non-standard exam phrasing ""double-factor DDM"" refers to the Two-Stage DDM (C2.4f7) or H-Model (C2.4f8) combining normal growth g_n and excess growth (g_a - g_n). Printed answer ""Two-stage model"" aligns.",C2.4f7 C2.4f8 C2.4f14,,,yes
C2.4-78,YES,"H-Model (Fuller & Hsia, 1984): P0 = [D0(1+gn) + D0×H×(ga-gn)] / (Ke-gn), where H = half-life of the 2H-year linear growth decline. Assumes dividend payout ratio and cost of equity stay constant throughout all growth phases; therefore unsuitable for firms paying little or no dividends.",C2.4f8 C2.4f12 C2.4f15,,,n/a
C2.5-2,YES,CAIIB stage-selection rule of thumb (C2.5f8): single-stage Gordon DDM for mature firms near economy/GDP growth; two-stage DDM for moderate/mid-level growth firms (~8-10% above economy rate); three-stage DDM for very high-growth/young firms.,C2.5f8,,,yes
C2.5-3,YES,"Option C: Statements 1 and 2 are correct; Statement 3 is wrong. Under the H-Model (C2.4f15), payout ratio and Ke stay constant across all growth phases (1) and growth declines linearly over 2H periods rather than dropping abruptly (2); it is NOT suitable for firms paying little or no dividends (3).",C2.4f8 C2.4f15,,C2.4,yes
C3.1-24,YES,"All named multiples are covered with formulas, components, and drivers: P/E (C3.2f1), P/B (C3.2f2), P/S (C3.2f3), EV definition (C3.3f1), EV/EBITDA (C3.3f5, C3.3f15), EV/Sales (C3.3f11, C3.3f12), and EV/BV (C3.3f13, C3.3f21).",C3.2f1 C3.2f2 C3.2f3 C3.3f1 C3.3f5 C3.3f11 C3.3f12 C3.3f15 C3.3f21,,,n/a
C3.1-27,YES,"P/E (C3.2f1), P/B (C3.2f2), and EV/EBITDA definition, formula, fundamental driver, and comps application (C3.3f1, C3.3f2, C3.3f15, C3.3f17) are fully covered.",C3.2f1 C3.2f2 C3.3f1 C3.3f2 C3.3f15 C3.3f17,,,n/a
C3.1-29,YES,"Option A is NOT appropriate: P/E requires stable positive earnings and is distorted by heavy non-cash depreciation charges. P/B for banks (B), EV/EBITDA for airlines/telecom/refineries (C), and EV/Sales for young unprofitable firms (D) are all appropriate per C3.4f11.",C3.4f11,,C3.4,yes
C3.1-30,YES,"Relative valuation compares peer multiples (C3.1f1): EV/EBITDA (C3.3f15, C3.3f17) and EV/BV = (MV Equity + MV Debt) / (BV Equity + BV Debt) (or EV / Invested Capital) (C3.3f13, C3.3f21).",C3.1f1 C3.3f13 C3.3f15 C3.3f21,,,n/a
C3.2-20,YES,"Using the leading payout form (C3.2f13): P/B = [ROE × Payout Ratio] / (r - g) = (0.25 × 0.50) / (0.18 - 0.15) = 0.125 / 0.03 = 4.1667 ≈ 4.17 (Option B). Note: sustainable g = 0.25 × 0.50 = 12.5% != 15%, so (ROE - g)/(r - g) = 3.33 diverges.",C3.2f13,,,yes
C3.2-22,YES,Using leading payout form (C3.2f13): P/B = [ROE × Payout Ratio] / (Ke - g) = (0.20 × 0.80) / (0.15 - 0.08) = 0.16 / 0.07 = 2.2857 ≈ 2.29 (Option B). Earlier printed value 1.6 is wrong (sustainable g = 0.20 × 0.20 = 4% != 8%; (ROE-g)/(Ke-g) = 1.71; wrong 1-payout form = 0.57).,C3.2f13,,,partly
C3.2-23,YES,"Covers P/E (C3.2f1), P/B definition (C3.2f2), P/B payout & trailing formulas (C3.2f13), and Basic EPS under Ind AS 33 (C3.2f14).",C3.2f1 C3.2f2 C3.2f13 C3.2f14,,,n/a
C3.2-25,YES,Number of equity shares = 1.20 cr / Rs 10 = 0.12 cr (12 lakh shares). Basic EPS = 2.40 cr / 0.12 cr = Rs 20 (Option C).,C3.2f14,,,yes
C3.2-26,YES,"Fundamental equity multiples covered: P/E (C3.2f1, C3.2f4, C3.2f16), P/B payout form ROE(1-b)/(r-g) (C3.2f13), and P/S = [NPM × Payout × (1+g)] / (Ke - g) (C3.2f7, C3.2f16).",C3.2f1 C3.2f7 C3.2f13 C3.2f16,,,n/a
C3.2-31,YES,"Basic EPS = Net Profit Available to Equity Shareholders / Number of Equity Shares = 2,500 cr / 25 cr = Rs 100 per share (Option C).",C3.2f14,,,yes
C3.2-33,YES,"Basic EPS under Ind AS 33 = (PAT - after-tax preference dividends) / Weighted average ordinary equity shares (C3.2f14), linked to valuation via P/E = Market Price per Share / EPS (C3.2f1, C3.2f12).",C3.2f1 C3.2f12 C3.2f14,,,n/a
C3.2-34,YES,"Fundamental equity multiples: P/E = (1-b)/(r - ROE×b) (C3.2f1, C3.2f4, C3.2f16), P/B = ROE(1-b)/(r-g) (C3.2f13), and P/S = NPM(1+g)(1-b)/(r-g) (C3.2f7, C3.2f16).",C3.2f1 C3.2f7 C3.2f13 C3.2f16,,,n/a
C3.2-35,YES,Basic EPS under Ind AS 33 = (PAT - after-tax preference dividends) / Weighted average ordinary equity shares outstanding (C3.2f14).,C3.2f14,,,n/a
C3.2-36,YES,"Option C: ""book value reflects intangible assets such as brand equity and human capital"" is NOT an advantage of P/B — it is a major limitation because accounting book value omits internally generated intangibles. BVPS stability, usability with negative EPS, and Fama-French empirical link are all listed advantages in C3.2f15.",C3.2f15,,,yes
C3.2-39,YES,Step 1: EPS = PAT / Number of Shares = 50 cr / 5 cr = Rs 10 (C3.2f14). Step 2: Price = P/E × EPS = 12 × 10 = Rs 120 (C3.2f12).,C3.2f12 C3.2f14,,,yes
C3.2-43,YES,"P/E (C3.2f1), P/B payout formula (C3.2f13), and P/S = Market Cap / Total Revenue (C3.2f3, C3.2f7, C3.2f16) are all covered.",C3.2f1 C3.2f3 C3.2f7 C3.2f13 C3.2f16,,,n/a
C3.2-47,YES,"P/E, P/B (including ROE(1-b)/(r-g) payout form), and P/S formulas are all covered in C3.2f1, C3.2f3, C3.2f7, C3.2f13, C3.2f16.",C3.2f1 C3.2f3 C3.2f7 C3.2f13 C3.2f16,,,n/a
C3.2-49,YES,"Preference dividend = 5,00,000 × 10% = Rs 50,000. Basic EPS = (20,00,000 - 50,000) / 4,00,000 = 19,50,000 / 4,00,000 = Rs 4.875 ≈ Rs 4.88.",C3.2f14,,,yes
C3.2-50,YES,"P/B definition (C3.2f2), link to ROE and Ke (C3.2f6), payout form ROE(1-b)/(r-g) and trailing form (C3.2f13), and advantages/limitations (C3.2f15) are all covered.",C3.2f2 C3.2f6 C3.2f13 C3.2f15,,,n/a
C3.2-52,YES,Basic EPS = (PAT - Preference Dividend) / Equity Shares = (18 Cr - 3 Cr) / 0.50 Cr = Rs 30. P/E multiple = MPS / EPS = 450 / 30 = 15 times. Check: MCap (225 Cr) / Earnings to equity (15 Cr) = 15x.,C3.2f14 C3.2f1,,,yes
C3.2-64,YES,Justified leading P/E = (1-b)/(Ke - ROE*b) [trailing multiplies by (1+g)]; leading P/B = ROE*(1-b)/(Ke - g) [trailing multiplies by (1+g)]; trailing P/S = NPM*(1-b)*(1+g)/(Ke - g).,C3.2f4 C3.2f13 C3.2f7 C3.2f16,,,n/a
C3.2-69,YES,Justified P/E = (1-b)/(r - ROE*b); P/B = ROE*(1-b)/(r - g) [note caption typo writes retention b instead of payout (1-b)]; P/S = NPM*(1+g)*(1-b)/(r - g).,C3.2f4 C3.2f13 C3.2f7 C3.2f16,,,n/a
C3.2-72,YES,"P/B = MPS / BVPS; justified P/B = (ROE - g)/(Ke - g) = ROE*(1-b)/(Ke - g) when g = ROE*b. Advantages: BVPS is more stable than EPS, usable when EPS is negative, low P/B linked to higher long-term returns (Fama-French). Limitation: omits brand/intangibles.",C3.2f2 C3.2f6 C3.2f13 C3.2f15,,,n/a
C3.2-74,YES,"P/E = Price / EPS (printed ""Price / Equity"" is WRONG); fundamental P/E uses payout (1-b), r, and g=ROE*b. P/B = Price / Book value per share; fundamental leading P/B = ROE*(1-b)/(Ke - g).",C3.2f1 C3.2f4 C3.2f2 C3.2f6 C3.2f13,,,no
C3.2-79,YES,"Option C is NOT an advantage: accounting book value omits internally generated intangibles like brand equity and human capital. True advantages: stability vs EPS, usable when EPS is negative, empirical link between low P/B and higher long-term returns.",C3.2f15 C3.2f2,,,yes
C3.3-18,YES,All four fundamental EV multiple formulas are covered: EV/EBITDA = (1 - D&A/EBITDA)*(1-t)*(1 - g/ROIC)/(WACC - g); EV/BV = (ROIC - g)/(WACC - g); EV/Sales = After-tax Operating Margin*(1 - RIR)*(1+g)/(WACC - g); EV/FCFF = 1/(WACC - g).,C3.3f15 C3.3f18 C3.3f11 C3.3f12 C3.3f14,,,n/a
C3.3-19,YES,Stable-growth forward EV/EBIT = (1 - t)*(1 - RIR)/(WACC - g) per C3.3f14 (equivalently (1-t)*(1 - g/ROIC)/(WACC-g)). Note C3.3f12 contains a typo placing (1-t) in the denominator.,C3.3f14 C3.3f6,,,yes
C3.3-20,YES,Forward EV/EBIT = (1 - 0.25)*(1 - 0.60)/(0.10 - 0.08) = 0.75 * 0.40 / 0.02 = 15. Check: EBIT=100 -> NOPAT=75 -> Reinv=45 -> FCFF=30 -> EV=30/0.02=1500 -> EV/EBIT=15.,C3.3f14,,,yes
C3.3-21,YES,"Implied Target EV = Target EBITDA * Comparable EV/EBITDA = Rs 120 cr * 8.5 = Rs 1,020 crore (Option B). Option A (Rs 870 cr) wrongly subtracts net debt Rs 150 cr from EV, which yields Equity Value, not EV.",C3.3f17 C3.3f1,,,partly
C3.3-22,PARTLY,EV/Sales is preferred over P/S across peers with different leverage; companion variable is after-tax operating margin; steady-state EV/Sales = After-tax Operating Margin*(1 - RIR)*(1+g)/(WACC - g).,C3.3f7 C3.3f11 C3.3f12,Missing explicit raw ratio definition EV/Sales = Enterprise Value / Total Revenue and a worked numerical example.,,n/a
C3.3-23,YES,Fundamental EV/EBITDA = (1 - D&A/EBITDA)*(1-t)*(1 - g/ROIC)/(WACC - g) [C3.3f15]; fundamental EV/BV (Invested Capital) = (ROIC - g)/(WACC - g) [C3.3f18].,C3.3f15 C3.3f18 C3.3f13 C3.3f21,,,n/a
C3.3-24,PARTLY,EV/BV = EV / Invested Capital (BV Equity + BV Debt - Cash when EV nets cash); fundamental stable-growth formula = (ROIC - g)/(WACC - g). Avoid cash-netting mismatch between numerator and denominator.,C3.3f8 C3.3f13 C3.3f18 C3.3f21,Missing a worked numerical example of EV/Book Value (both raw ratio EV / Invested Capital and fundamental (ROIC-g)/(WACC-g)).,,n/a
C3.3-26,YES,"EV = EBITDA * EV/EBITDA = Rs 500 cr * 8.5 = Rs 4,250 crore. Because Rs 4,250 cr exceeds the conditional acquisition ceiling of Rs 4,200 cr by Rs 50 cr, the acquisition should not proceed (Option C).",C3.3f17 C3.3f5,,,yes
C3.3-28,YES,Stable-growth EV/EBITDA formula: (1 - D&A/EBITDA)*(1 - t)*(1 - g/ROIC)/(WACC - g). Do not subtract tax rate and D&A directly from (ROIC - g).,C3.3f15,,,n/a
C3.3-29,YES,Both fundamental formulas are covered (EV/EBITDA in C3.3f15; EV/BV = (ROIC-g)/(WACC-g) in C3.3f18) along with companion variables (ROIC/margin drives EV/EBITDA; ROIC-WACC drives EV/BV).,C3.3f15 C3.3f18 C3.1f6 C3.3f8,,,n/a
C3.3-30,PARTLY,"EV = Market Cap + Total Debt + Preferred Stock + Minority Interest - Cash & Cash Equivalents, representing takeover value of operating assets. Minority interest is added for consolidation alignment; cash is deducted.",C3.3f1 C3.3f3 C3.3f4 C3.3f16,"Missing a worked numerical EV example and EV edge cases (negative EV when cash > MCap + Debt, subtracting equity-method cross-holdings/associates, adding lease liabilities under Ind AS 116).",,n/a
C3.3-31,YES,EV/EBITDA = (1 - D&A/EBITDA)*(1-t)*(1 - g/ROIC)/(WACC - g); EV/BV = (ROIC - g)/(WACC - g).,C3.3f15 C3.3f18,,,n/a
C3.3-32,PARTLY,EV/EBIT = (1-t)*(1-RIR)/(WACC-g) and is better when capital intensity/depreciation differ materially; EV/EBITDA = (1-D&A/EBITDA)*(1-t)*(1-g/ROIC)/(WACC-g) ignores depreciation/tax-policy differences.,C3.3f14 C3.3f15 C3.3f6 C3.3f5,Missing a worked side-by-side numerical comparison of EV/EBIT vs EV/EBITDA.,,n/a
C3.3-33,YES,Option B is true: cash must be deducted from firm value in EV/EBITDA because interest income from cash is excluded from EBITDA; otherwise EV/EBITDA is overstated.,C3.3f16 C3.3f3,,,yes
C3.3-34,PARTLY,"EV/EBITDA is capital-structure neutral, deducts cash because interest income is excluded from EBITDA, suits mature capital-intensive firms, and has fundamental formula (1-D&A/EBITDA)*(1-t)*(1-g/ROIC)/(WACC-g).",C3.3f2 C3.3f5 C3.3f15 C3.3f16 C3.3f19,Missing a worked numerical example of EV/EBITDA.,,n/a
C3.3-35,YES,EV/EBITDA = (1 - 0.09)*(1 - 0.30)*(1 - 0.11/0.20)/(0.13 - 0.11) = 0.91 * 0.70 * 0.45 / 0.02 = 0.28665 / 0.02 = 14.3325 ≈ 14.33 (Option B).,C3.3f15,,,yes
C3.3-36,YES,"Relative valuation compares standardized multiples across comparable peers controlling for risk, growth, and cash flow (C3.1f1-f4). Covers P/E, P/B, P/S definitions & fundamental formulas (C3.2) and EV/EBITDA (C3.3).",C3.1f1 C3.1f3 C3.1f4 C3.2f1 C3.2f2 C3.2f3 C3.2f13 C3.2f16 C3.3f5 C3.3f15,,C3.1,n/a
C3.3-37,YES,"Most suitable for stable, mature, capital-intensive companies whose bulk of infrastructure investment is already made (not high-growth/volatile-FCF or negative-EBITDA startups).",C3.3f19 C3.4f3,,,yes
C3.3-38,PARTLY,EV/EBITDA is a non-DCF capital-structure-neutral multiple; deducts cash (interest income excluded from EBITDA); suits mature capital-intensive firms; formula (1-D&A/EBITDA)*(1-t)*(1-g/ROIC)/(WACC-g).,C3.3f2 C3.3f5 C3.3f15 C3.3f16 C3.3f19,Missing a worked numerical example of EV/EBITDA.,,n/a
C3.3-39,PARTLY,EV = MCap + Debt + Pref + MI - Cash; fundamental DCF link from EV/FCFF = 1/(WACC-g) implies EV = FCFF_1/(WACC - g) in stable growth.,C3.3f1 C3.3f3 C3.3f14,Missing a worked numerical example showing EV = FCFF_1/(WACC - g) and linking it to market-value EV.,,n/a
C3.3-41,YES,"EV/EBITDA is generally more stable than EV/FCF because lumpy growth CapEx and working-capital swings make FCF volatile or negative, though EBITDA omits CapEx requirements.",C3.3f20,,,yes
C3.3-42,YES,"Relative valuation estimates an asset's value by comparing standardized price multiples (EV/Sales, EV/EBITDA, P/E) of similar/comparable firms, following Damodaran's 4 steps: define consistently, describe distribution, analyze fundamentals, apply controlling for differences.",C3.1f1 C3.1f2 C3.1f3 C3.1f10,,C3.1,yes
C3.3-44,PARTLY,"EV/Sales aligns firm-wide EV with firm-wide sales (preferred over P/S when leverage differs); fundamental formula uses after-tax operating margin, RIR, g, and WACC.",C3.3f7 C3.3f11 C3.3f12,Missing explicit raw ratio definition EV/Sales = Enterprise Value / Total Revenue and a worked numerical example.,,n/a
C3.3-45,YES,"Option C: Stable, mature companies deriving most value from existing assets (bulk of infrastructure investment already made); excludes volatile-FCF/high-CapEx and negative-EBITDA startups.",C3.3f19 C3.4f3,,,yes
C3.3-46,YES,"All multiple formulas are present. Given EV=390, Debt=300, Cash=10 -> MCap=100; EV/EBITDA=390/50=7.8x (OK); P/S=100/500=0.20x (OK). However, EV/BV=1 implies BV IC=390 -> BV Equity=100 -> P/B=1.0 (contradicts printed P/B=0.6) and with ROE=12%, NI=12 -> P/E=8.33x (contradicts printed P/E=50).",C3.2f1 C3.2f2 C3.2f3 C3.2f4 C3.2f7 C3.2f13 C3.3f1 C3.3f15 C3.3f18 C3.3f21,,,partly
```
