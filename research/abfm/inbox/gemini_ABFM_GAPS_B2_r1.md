# ABFM_GAPS_B2 — Second-Examiner Re-Audit (All 93 Questions)

## Summary

- **Total questions re-audited from zero**: 93 (`B1.1-13` to `B6.3-29`) against 384 updated facts (`facts_1.csv` + `facts_2.csv`).
- **Verdict counts**:
  - **YES**: 91 (91 of 93 prior gaps are now fully closed!)
  - **PARTLY**: 2
  - **NO**: 0
  - **GARBLED**: 0
- **New facts added (Table 2)**: 2 facts closing the 2 remaining `PARTLY` gaps (`B1.4` RBI June 7, 2019 Prudential Framework resolution timeline; `B1.1` Board resolution + SEBI LODR Reg 28 in-principle exchange approval), both with verbatim quotes from opened official sources.

### Printed Answers Found Wrong (5)

- **B1.6-10**: no (printed Euro-dollar bonds; actual Masala bonds)
- **B3.9-85**: no (printed 5.17; actual 5.71 years)
- **B4.3-32**: no (printed 7.95%; actual 7.94%)
- **B4.3-33**: no (printed 9.83%/10%; actual 9.91%)
- **B4.3-34**: no (printed 7.95%; actual 7.94%)

### Remaining Weak Sub-Topics (Only 2 `PARTLY` Gaps Left)

- **B1.4**: 1 of 1 questions still have gaps (0 NO, 1 PARTLY)
- **B2.1**: 1 of 2 questions still have gaps (0 NO, 1 PARTLY)

---

## Table 1 — Question Audit (All 93 Rows, `B1.1-13` to `B6.3-29`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
B1.1-13,YES,"Josephson Institute ethical decision-making model uses 7 steps (Stop and Think, Clarify Goals, Determine Facts, Develop Options, Consider Consequences, Choose, Monitor and Modify) filtered through the Six Pillars of Character (Trustworthiness, Respect, Responsibility, Fairness, Caring, Citizenship).",B6.4f8 B6.4f10,,B6.4,not given
B1.1-14,YES,"7 steps and 6 Pillars of Character (Trustworthiness, Respect, Responsibility, Fairness, Caring, Citizenship).",B6.4f10 B6.4f8,,B6.4,yes
B1.3-5,YES,"Companies Act covers s.42 private placement (max 200 persons/FY excl QIBs/ESOP, no public ads, Form PAS-3), s.43 share kinds, s.47 voting rights (2-year unpaid dividend trigger), and s.55 redemption (max 20 yrs normal, 30 yrs infrastructure with min 10%/yr from year 21, CRR).",B1.3f13 B1.1f2 B1.3f3 B1.3f10 B1.3f2 B1.3f4 B1.3f5 B1.3f6 B1.3f11,,,yes
B1.3-9,YES,"RBI Basel III requires PNCPS to be issued directly by bank/AIFI, fully paid in INR, perpetual with no put option (call >=5 yrs), and PNCPS+PDI in AT1 capped at 1.5% of RWAs (excess may count in Tier 2).",B1.6f16,,,not given
B1.4-13,PARTLY,"WCTL carves out the irregular portion of cash credit into a fixed-schedule term loan (B1.4f13, B1.4f17); the old 90-day limit no longer applies.",B1.4f13 B1.4f17,"Missing current RBI June 7, 2019 Prudential Framework resolution timeline: 30-day Review Period + 180-day RP implementation window (20% extra provision after 180 days, +15% after 365 days).",,not given
B1.6-7,YES,"Option C is incorrect: under RBI Basel III norms, PNCPS plus PDI in Additional Tier 1 (AT1) capital cannot exceed 1.5% of RWAs (not 2%); excess may qualify as Tier 2 subject to limits.",B1.6f16,,,yes
B1.6-10,YES,"INR-denominated bonds issued overseas by Indian resident entities are Masala bonds (monitored under ECB framework since Oct 3, 2017), not Euro-dollar bonds (USD-denominated outside the US).",B1.6f17,,,no (printed Euro-dollar bonds; actual Masala bonds)
B2.1-31,PARTLY,Companies Act s.62(1)(b)-(c) requires a Special Resolution (and registered valuer report for preferential allotment; ordinary resolution for private-company ESOP).,B1.1f5 B1.1f22,Missing explicit Board of Directors resolution step and SEBI (LODR) Regulation 28 in-principle stock exchange approval requirement before issuing securities by a listed entity.,B1.1,yes
B2.1-32,YES,"ICR = EBIT / Interest measures interest-servicing ability (B2.1f2, B2.1f7); relative P/E valuation compares Price/EPS against peers or historical averages (C3.2f1, C3.2f4, C3.2f12).",B2.1f2 B2.1f7 C3.2f1 C3.2f4 C3.2f12,,C3.2,not given
B2.2-14,YES,Contribution = 40L x 50% = 20L; EBIT = 20L - 12L = 8L; Interest = 6L x 10% = 0.6L; EBT = 7.4L; DFL = 8 / 7.4 = 1.0811 (~1.08).,B2.4f9 B2.2f1 B2.1f6,,,yes
B2.2-21,YES,"Compute Contribution = Sales x P/V ratio, EBIT = Contribution - FC, EBT = EBIT - Interest, then DFL = EBIT / EBT (or EBIT / [EBIT - I - PD/(1-t)]).",B2.4f9 B2.2f1 B2.1f6,,,not given
B2.2-25,YES,"Under Indian textbook/ICAI convention, cost of retained earnings adjusted for personal dividend tax tp and brokerage b is Kr = Ke(1 - tp)(1 - b) (or Ke(1 - tp) when b = 0).",B1.2f11 B1.2f5 C2.1f33,,B1.2,not given
B2.2-32,YES,EBIT = 150L - 50L = 100L; EBT = 100L - 20L = 80L; DFL = 100 / 80 = 1.25.,B2.4f9 B2.2f1 B2.1f6,,,yes
B2.3-11,YES,"APT gives E(R_i) = Rf + sum(beta_ik x lambda_k) assuming no arbitrage and diversifiable idiosyncratic risk; with ungarbled betas 0.6, 0.8, gold -3.5%, Sensex 1.3: 3 + 2.4 + 1.6 - 3.5 + 11.7 = 15.2%.",B4.9f1 B4.9f3 B4.9f5 B4.9f9,,B4.9,yes
B2.4-18,YES,"Contribution = 1,00,000 x 50% = 50,000; EBIT = 50,000 - 25,000 = 25,000; DOL = 50,000 / 25,000 = 2 (verified via 1/MOS = 1/0.5 = 2).",B2.4f9 B2.4f1 B2.4f2,,,yes
B2.4-23,YES,"Compute Contribution = Sales x P/V ratio, EBIT = Contribution - Fixed Cost, then DOL = Contribution / EBIT (also equals 1 / Margin of Safety ratio).",B2.4f9 B2.4f1 B2.4f2,,,not given
B2.4-29,YES,Contribution = 40L x 50% = 20L; EBIT = 8L; Interest = 0.6L; EBT = 7.4L; DFL = 8 / 7.4 = 1.0811 (~1.08).,B2.4f9 B2.2f1 B2.1f6,,B2.2,yes
B3.1-2,YES,"NPV = sum[CF_t/(1+r)^t] - Outlay (accept if >0); ARR = (Avg Annual PAT / Initial or Avg Investment) x 100, using accounting profit and ignoring TVM.",B3.9f3 B3.9f29 B3.9f2 B3.9f23 B3.9f28 B3.9f30,,B3.9,not given
B3.1-4,YES,"PI > 1 means PV of future cash inflows exceeds initial investment outlay (equivalently NPV > 0), so the project should be accepted.",B3.9f5 B3.9f14 B3.9f19 B3.9f32,,B3.9,yes
B3.1-5,YES,PAT (assuming zero tax) = 2L - 1L = 1L; ARR on initial investment = 1L / 5L = 20% (or 40% on average investment of 2.5L if scrap = 0).,B3.9f2 B3.9f23 B3.9f28 B3.9f30,,B3.9,yes
B3.1-6,YES,False statement: simple Payback Period ignores the time value of money (only Discounted Payback accounts for TVM) and ignores post-payback cash flows.,B3.9f1 B3.9f31 B3.9f34,,B3.9,yes
B3.1-7,YES,PAT = 1.5L x (1 - 0.5) = 0.75L; CFAT = 0.75L + 1L dep = 1.75L; Payback = 10L / 1.75L = 5.7143 (~5.71 years).,B3.9f1 B3.9f31 B3.2f2 B3.2f13,,B3.9,yes
B3.1-9,YES,"PV of a single future cash flow is CF / (1 + r)^n = CF x PVIF(r, n), where r is the discount rate and n is the number of compounding periods.",B3.9f33 B3.9f35,,B3.9,not given
B3.1-10,YES,"Investment appraisal (company) assesses profit/wealth creation via NPV/IRR; loan appraisal (bank) assesses creditworthiness, repayment safety, DSCR, CIBIL, and collateral.",B3.1f9,,,yes
B3.2-6,YES,Compounding for 2 years (end of Y1 to end of Y3): FV = 110 x (1.06)^2 = Rs 123.596 crore (~Rs 123.60 crore).,B3.9f33 B3.9f35,,B3.9,yes
B3.2-7,YES,"Total Y0 outflow = 20L + 2L WC = 22L; PV of inflows at 12% = 5,35,714 + 6,37,755 + 7,11,780 + 5,08,414 = 23,93,664; NPV = 23,93,664 - 22,00,000 = Rs 1,93,664 (accept).",B3.9f3 B3.9f29 B3.2f6 B3.2f8 B3.2f13,,,yes
B3.2-11,YES,"NPV uses incremental after-tax CFAT = PAT + Depreciation, deducts initial working capital at t=0, and adds terminal WC recovery plus after-tax salvage value at t=n.",B3.9f3 B3.9f29 B3.2f1 B3.2f2 B3.2f6 B3.2f8 B3.2f13,,,not given
B3.2-14,YES,PV = 67.2 / (1.20)^2 = Rs 46.67 crore exact (or 67.2 x 0.694 = Rs 46.64 crore using 3-decimal table factor).,B3.9f33 B3.9f35,,B3.9,yes
B3.8-2,YES,"Net Sales = 5,00,000 - 20,000 = 4,80,000; Gross Profit = 4,80,000 - 3,00,000 = 1,80,000; GP Ratio = (1,80,000 / 4,80,000) x 100 = 37.5%.",B3.8f8,,,yes
B3.8-3,YES,Cost Efficiency % = (Allowable Cost / Actual Cost) x 100 = (62.5 / 57.5) x 100 = 108.70% (>100% is favourable / under budget).,B3.8f9,,,yes
B3.9-63,YES,Payback = Outlay / Annual CFAT (even CFs) or Base Year + (Unrecovered Outlay / Next Year CF) for uneven CFs; accept if <= cutoff. Payback Reciprocal = 1 / Payback.,B3.9f1 B3.9f31 B3.9f34,,,not given
B3.9-72,YES,"Cumulative inflows reach 480 cr at Year 6 (unrecovered = 20 cr); Payback = 6 + (20 / 50) = 6.4 years (0.4 yr = 4.8 months), which passes the 7-year cutoff.",B3.9f34,,,yes
B3.9-74,YES,"Core TVM formulas cover single-flow FV/PV, ordinary annuity PVIFA/FVIFA, Effective Annual Rate (1+r/m)^m - 1, and perpetuity PV = CF / r.",B3.9f33 B3.9f35,,,not given
B3.9-80,YES,"Using stated NPVs (+1,20,000 at 10%, -80,000 at 15%), interpolation gives 10 + [1,20,000 / 2,00,000] x 5 = 13.00%. Note: true NPVs of 3L/yr for 5 yrs on 10L are +1,37,236 at 10% and +5,647 at 15% (exact IRR = 15.24%).",B3.9f36,,,yes
B3.9-82,YES,"IRR is the rate where NPV = 0, solved via linear interpolation: r_L + [NPV_L / (NPV_L - NPV_H)] x (r_H - r_L); accept if IRR > WACC.",B3.9f4 B3.9f17 B3.9f36,,,not given
B3.9-85,YES,PAT = 3L x (1 - 0.5) = 1.5L; CFAT = 1.5L + 2L dep = 3.5L; Payback = 20L / 3.5L = 5.7143 (~5.71 years).,B3.9f1 B3.9f31 B3.2f2 B3.2f13,,,no (printed 5.17; actual 5.71 years)
B3.9-97,YES,"DCL = DOL x DFL = Contribution / EBT (B2.5f1, B2.5f2, B2.5f9); DFL = EBIT / EBT (B2.2f1); ROI/ROCE = Net Return/Cost or EBIT/Capital Employed (B3.9f25, B3.9f37).",B2.5f1 B2.5f2 B2.5f9 B2.2f1 B2.2f3 B3.9f25 B3.9f27 B3.9f37,,B2.5,not given
B3.9-102,YES,DuPont ROI = Net Profit Margin x Asset/Investment Turnover = (Net Profit / Sales) x (Sales / Investment); 3-step ROE multiplies by Equity Multiplier (Assets / Equity).,B3.9f37 B2.1f12,,,not given
B3.9-104,YES,NPV = sum[CFAT_t / (1+r)^t] - Initial Outlay where CFAT = PAT + Depreciation; accept if NPV > 0.,B3.9f3 B3.9f29 B3.2f2 B3.2f13,,,yes
B3.9-106,YES,Even CF: Outlay / CFAT; Uneven CF: Base year + (Unrecovered / Next CF); CFAT = PAT + Dep. Limitations: ignores TVM and post-payback cash flows.,B3.9f1 B3.9f31 B3.9f34 B3.2f2 B3.2f13,,,yes
B3.9-107,YES,ROCE = (EBIT / Capital Employed) x 100; project ROI = (Net Return / Cost of Investment) x 100.,B3.9f25 B3.9f27 B3.9f37,,,yes
B3.9-109,YES,"NPV cash flows use CFAT = PAT + Dep, treat initial working capital as Y0 outflow and terminal recovery as Yn inflow, and include after-tax salvage value = Salvage - t(Salvage - BV).",B3.2f1 B3.2f2 B3.2f6 B3.2f8 B3.2f13 B3.9f3 B3.9f29,,,not given
B3.9-111,YES,Payback uses Outlay / Annual CFAT (even) or Base year + Unrecovered / Next CF (uneven); accept if Payback <= maximum acceptable cutoff.,B3.9f1 B3.9f31 B3.9f34,,,not given
B3.9-114,YES,"Payback period formulas cover even CF (Outlay / CFAT), uneven CF interpolation, CFAT = PAT + Dep, and Payback Reciprocal; source question omits input figures.",B3.9f1 B3.9f31 B3.9f34 B3.2f13,,,not given
B3.9-117,YES,"Complete NPV case-study cash flow steps cover CFAT = PAT + Dep, Y0 working capital outflow, terminal WC recovery, and after-tax salvage value.",B3.9f3 B3.9f29 B3.2f1 B3.2f2 B3.2f6 B3.2f8 B3.2f13,,,not given
B3.9-119,YES,Contribution = 500L x 50% = 250L; PBDT = 250L - 50L = 200L; PBT = 200L - 60L dep = 140L; PAT = 140L x 0.70 = 98L; CFAT = 98L + 60L = 158L; Payback = 300 / 158 = 1.8987 (~1.90 yrs).,B2.4f9 B3.2f2 B3.2f13 B3.9f1 B3.9f31,,,yes
B3.9-122,YES,"IRR is the discount rate where NPV=0; it is a purely internal metric determined solely by the project's cash-flow magnitudes, timing, and duration (independent of external WACC).",B3.9f4 B3.9f36 B3.9f9,,,not given
B3.9-123,YES,"NPV = Sum[CF_t/(1+r)^t] - Initial Outlay (accept >0) and PI = PV of Inflows / Initial Outlay (accept >1), using incremental CFAT = PAT + Depreciation plus WC changes and after-tax salvage.",B3.9f3 B3.9f5 B3.9f14 B3.2f1 B3.2f13,,,not given
B3.9-125,YES,"Payback Period = Initial Investment / Annual Net Cash Inflow, where Annual Net Cash Inflow (CFAT) = PAT + Depreciation.",B3.9f1 B3.9f31 B3.2f2 B3.2f13,,,yes
B3.9-126,YES,"NPV discounts incremental CFAT (= PAT + Depreciation, plus WC recovery and after-tax salvage) using PVIF = 1/(1+r)^n or PVIFA = [1-(1+r)^-n]/r and subtracts initial outlay.",B3.9f3 B3.9f35 B3.2f2 B3.2f13,,,not given
B3.9-129,YES,"Payback = Outlay/Annual CF for even flows or Base Year + Unrecovered Outlay/Next Year CF for uneven flows; accept if <= cutoff (shorter preferred), ignoring TVM and post-payback flows.",B3.9f1 B3.9f31 B3.9f34,,,not given
B3.9-131,YES,ROI = (Net Return / Investment) x 100; DuPont decomposes it as Net Profit Margin x Asset/Investment Turnover = (Net Profit/Sales) x (Sales/Investment).,B3.9f25 B3.9f27 B3.9f37,,,not given
B3.9-132,YES,Even flows use Initial Investment / Annual CF; uneven flows use Base Year (last year with cumulative CF < outlay) + (Unrecovered Outlay / Next Year CF).,B3.9f1 B3.9f34,,,yes
B3.9-136,YES,"Decision rule: select the project with the shorter payback period (accept if Payback <= maximum cutoff), so 5 years beats 7 years.",B3.9f1 B3.9f34,,,yes
B3.9-140,YES,"Cumulative CFs are 18, 41, 70, 104 lakh; unrecovered after Y3 is 78 - 70 = 8 lakh, so Payback = 3 + 8/34 = 3.24 years (3.2353).",B3.9f34,,,yes
B3.9-144,YES,Contribution = 500 - 250 = 250; PBT = 250 - 50 - 60 = 140; Tax = 42; PAT = 98; CFAT = 98 + 60 = 158 lakh; Payback = 300/158 = 1.90 years (1.8987).,B3.9f1 B3.2f2 B3.2f13,,,yes
B3.9-147,YES,Payback Period is the time required to recover the initial investment from future cash inflows; shorter payback periods are preferred over longer ones (<= cutoff).,B3.9f1 B3.9f31 B3.9f34,,,yes
B3.9-150,YES,"Cumulative CFs reach 480 cr by Y6; unrecovered is 20 cr, so Payback = 6 + 20/50 = 6.4 years (6 yrs 4.8 months), passing the 7-year cutoff.",B3.9f34,,,yes
B3.9-154,YES,Payback Period measures time to recover the initial outlay from cash inflows; accept projects with shorter payback periods (<= maximum acceptable cutoff).,B3.9f1 B3.9f34,,,yes
B3.9-155,YES,"New Debt = 800 - 200 = 600 cr at 9%, Equity = 4,600 cr at 15%, V = 5,200 cr; WACC (no tax adjustment) = (600/5200)*9% + (4600/5200)*15% = 14.31% (14.3077%).",C2.1f1 C2.1f27,,C2.1,yes
B4.1-3,YES,"Primary laws are FEMA, 1999 (ECBs/foreign investments) and Income-tax Act, 2025 (effective 1 Apr 2026, replacing Income-tax Act, 1961 for direct tax); not Factories Act or SEBI.",B4.1f9,,,yes
B4.2-17,YES,"Repatriable 3L/yr for 4 yrs at 10% = 9,50,960 plus blocked 8L released end of Y4 (8L / 1.10^4 = 5,46,411) = Rs 14,97,370 (14,97,370.40).",B4.2f13 B3.9f35,,,yes
B4.3-8,YES,Using multiplicative RADR (1 + R_a) = (1 + R_f)(1 + R_p): (1.06)(1.09) - 1 = 15.54%.,B4.3f8,,,yes
B4.3-9,YES,Fisher linear approximation: r_f ≈ r_h + (pi_f - pi_h) = 10% + (7% - 4%) = 13.00% (exact multiplicative IFE gives 13.17%).,B4.3f9 B4.3f1,,,yes
B4.3-10,YES,"Extract (1 + R_p) = (1 + R_home)/(1 + R_f,home) then apply R_foreign = (1 + R_f,foreign)(1 + R_p) - 1; example (1.11/1.07)*1.06 - 1 = 9.96%.",B4.3f8,,,not given
B4.3-13,YES,Home Currency converts foreign CFs at forward/spot rates and discounts at home rate; Foreign Currency discounts at foreign rate and converts at S_0; uneven-CF payback uses interpolation.,B4.2f2 B4.2f5 B4.2f6 B3.9f3 B3.9f34,,B4.2,not given
B4.3-17,YES,"Home Currency Approach converts foreign CFs to home currency at expected forward/spot rates, discounts at home rate for NPV, and uses cumulative interpolation for uneven-CF payback.",B4.2f2 B4.2f5 B3.9f3 B3.9f34,,B4.2,not given
B4.3-26,YES,Cross-country RADR uses (1 + RADR) = (1 + Rf)(1 + RP): extract (1 + RP) in home country and compound with the target country's Rf.,B4.3f8,,,not given
B4.3-27,YES,RADR adds a risk premium to Rf (additively k = Rf + RP or multiplicatively (1 + RADR) = (1 + Rf)(1 + RP)) to discount unadjusted risky cash flows.,B4.3f8 B5.9f2 B5.9f5 B5.9f11,,,not given
B4.3-29,YES,Step 1: 1 + RP = 1.12/1.07 = 1.046729 (RP = 4.67%); Step 2: US RADR = 1.05 x 1.046729 - 1 = 9.91% (9.9065%).,B4.3f8,,,not given
B4.3-32,YES,Multiplicative RADR: (1 + 0.05)(1 + 0.028) - 1 = 1.05 x 1.028 - 1 = 0.0794 = 7.94%.,B4.3f8,,,no (printed 7.95%; actual 7.94%)
B4.3-33,YES,"1 + RP = 1.12/1.07 = 1.046729; US RADR = 1.05 x 1.046729 - 1 = 9.91% (9.9065%, rounding to 10% at integer precision).",B4.3f8,,,no (printed 9.83%/10%; actual 9.91%)
B4.3-34,YES,Multiplicative RADR: (1 + 0.05)(1 + 0.028) - 1 = 7.94%.,B4.3f8,,,no (printed 7.95%; actual 7.94%)
B4.7-1,YES,No figures are recalled; expected return is computed via E(R) = Sum(p_i x R_i) (with total home-currency return (1+R_h) = (1+R_f)(1+e)).,B4.7f8 B4.7f1,,,not given
B4.7-2,YES,"Equity holders hold a residual claim paid after debenture holders receive contractual interest/principal, so they bear higher risk and expect higher returns.",B1.1f23 B1.1f1 B1.1f10,,B1.1,yes
B4.10-2,YES,"Hybrid host+home financing diversifies exchange-rate, interest-rate, and political risks while capturing cross-market funding arbitrage.",B4.10f8,,,yes
B4.12-1,YES,Payback Period recovers initial outlay from cash inflows (using base-year + unrecovered/next CF for uneven flows) and is applied to parent-viewpoint cross-border CFs.,B3.9f1 B3.9f34 B4.1f1 B4.2f2,,B3.9,not given
B5.1-2,YES,"Multiplicative RADR: 1 + RADR = (1 + Rf)(1 + RP), so RADR = (1 + Rf)(1 + RP) - 1.",B5.9f11 B5.9f2 B5.9f5,,B5.9,yes
B5.1-5,YES,Apply RADR multiplicatively as (1 + Rf)(1 + RP) - 1 (or additively Rf + RP) and discount unadjusted expected cash flows at RADR.,B5.9f11 B5.9f5 C2.1f26,,B5.9,not given
B5.7-2,YES,Corporate-risk RADR decomposes into k = R_f + n + dk (risk-free rate + normal firm risk adjustment n + differential project risk adjustment dk).,B5.7f8 B5.7f1 B5.7f2,,,not given
B5.9-4,YES,"Multiplicative RADR: 1 + Required Rate = (1 + RP)(1 + Rf), i.e., RADR = (1 + Rf)(1 + RP) - 1.",B5.9f11 B5.9f5 B4.3f8,,,not given
B6.1-48,YES,Marginal costing is the decision-making technique that correlates variable cost with units produced and treats fixed costs as period costs.,B6.1f16,,,yes
B6.1-59,YES,Marginal cost is the additional variable cost incurred for each additional unit produced; marginal costing charges only variable costs to product units.,B6.1f16,,,yes
B6.2-10,YES,"Relevant costs are future differential cash flows; sunk costs are irrelevant, while opportunity costs (non-cash benefits foregone) are always relevant.",B6.2f1 B6.2f3 B6.2f5 B6.2f12,,,not given
B6.2-12,YES,Opportunity cost is the non-cash value/benefit of the next best alternative foregone when choosing one course of action.,B6.2f12,,,yes
B6.2-13,YES,Opportunity cost requires no cash payment and represents the potential benefit or income given up by choosing one alternative over another.,B6.2f12,,,yes
B6.2-16,YES,Alternative cost is another name for Opportunity Cost: the non-cash potential benefit foregone from the next best alternative.,B6.2f12,,,not given
B6.2-20,YES,The potential benefit foregone when choosing one alternative over another is called Opportunity Cost.,B6.2f12,,,yes
B6.2-23,YES,Opportunity cost is the current resale value foregone (Rs 80 lakh); the Rs 50 lakh historical purchase price is a sunk cost and irrelevant.,B6.2f12 B6.2f5,,,yes
B6.3-19,YES,"Activity Rate = Cost Pool / Total Cost Driver Units; Resource Cost Drivers assign resources to activities, while Activity Cost Drivers assign activity pools to cost objects.",B6.3f2 B6.3f4 B6.3f16,,,yes
B6.3-20,YES,"A Cost Object is any product, service, customer, or department whose cost is measured; a Cost Driver is the factor causing an activity's cost to change.",B6.3f2 B6.3f16,,,yes
B6.3-27,YES,"Foundational ABC components are Activities, Cost Pools, Cost Drivers, and Cost Objects; 'Cost benefit' is NOT a component of ABC.",B6.3f16,,,yes
B6.3-29,YES,"Foundational ABC components are Activities, Cost Pools, Cost Drivers, and Cost Objects; 'Cost benefit' is NOT a component of ABC.",B6.3f16,,,yes
```

---

## Table 2 — New Facts to Add (2 rows)

```
syllabus_id,point,kind,source,quote,other_version,trap
B1.4,"Under RBI's Prudential Framework for Resolution of Stressed Assets Directions, 2019 (dated June 7, 2019), once a borrower defaults, lenders get a 30-day Review Period to decide the resolution strategy (and sign an ICA), followed by 180 days from the end of the Review Period to implement the Resolution Plan (RP); delayed implementation triggers 20% additional provisioning after 180 days and another 15% (35% total) after 365 days from Review Period start.",rule,"RBI Notification RBI/2018-19/203 dated June 7, 2019 (https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11580)",lenders shall undertake a prima facie review of the borrower account within thirty days from such default (“Review Period”). ... RP shall be implemented within 180 days from the end of Review Period.,"Older pre-2019 restructuring/JLF/CDR circulars used a 90-day timeline (repealed by the June 7, 2019 Directions).",Do not cite the repealed 90-day restructuring limit or JLF framework as current law; ICA requires 75% by value and 60% by number.
B1.1,"Before issuing new securities, a listed entity must pass a Board resolution, obtain required shareholders' approval (e.g., Special Resolution under s.62(1)(b)-(c) of Companies Act, 2013 for ESOP/preferential issues), and obtain prior in-principle approval from recognised stock exchange(s) under Regulation 28(1) of SEBI (LODR) Regulations, 2015 (exempt where an NOC is already obtained under Regulation 37 for a scheme of arrangement).",rule,"SEBI (LODR) Regulations, 2015, Regulation 28 (https://ca2013.com/lodr-regulation-28/)","The listed entity, before issuing securities, shall obtain an 'in-principle' approval ... from recognised stock exchange(s)","For unlisted companies, only Companies Act approvals (Board/shareholders) apply; SEBI LODR Reg 28 does not apply.",Do not confuse in-principle approval before issue (Reg 28) with final listing and trading permission after allotment.
```

