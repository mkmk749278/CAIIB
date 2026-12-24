# CAIIB ABFM — Proof Audit (`ABFM_PROOF_B2`: B1.1–B3.8)

## Summary

- **Total questions audited:** **206** (`B1.1-11` to `B3.8-3`, exact 1-to-1 match with `questions_1.csv`)
- **Verdicts:**
  - **YES:** 173 (84.0%)
  - **PARTLY:** 18 (8.7%)
  - **NO:** 12 (5.8%)
  - **GARBLED:** 3 (1.5%)
- **New deduplicated facts added (Table 2, in `from_gemini_part2.md`):** **18** rows covering every `PARTLY` and `NO` gap, with verbatim quotes from opened primary/reference sources (`not opened` where no primary text was opened).
- **Files in this handoff:**
  - `from_gemini.md` (this file): Summary + Table 1 Part 1 (rows 1–107: `B1.1-11` to `B2.3-17`)
  - `from_gemini_part2.md`: Table 1 Part 2 (rows 108–206: `B2.4-14` to `B3.8-3`) + Table 2 (New Facts CSV, 18 rows)

### Printed Answers Found Wrong (14 questions)

- `B1.6-7`: no (PNCPS/PDI in AT1 limit is 1.5% of RWAs, not 2%)
- `B1.6-10`: no (printed 'Euro-dollar bonds' is wrong; INR bonds overseas are Masala bonds)
- `B2.2-14`: no (1.08 right; 1.021 and 2 wrong)
- `B2.2-19`: no (6.67% wrong; 1.5x10%=15%)
- `B2.4-14`: no (1.6 right; other merged variants wrong)
- `B2.4-15`: no (printed says Contrib/Sales excluded)
- `B2.4-16`: no (num 2 right; C/EBT formula wrong)
- `B2.4-18`: no (2 right; Option C: 3 wrong)
- `B2.4-19`: no (66.56% wrong; +21.33% right)
- `B2.5-38`: no (mixed unrelated answers 0.765/1.21/1.22 with correct DCL=3 and 15%)
- `B2.5-39`: no (mixed unrelated answers 1.22/1.216 with correct DCL=2)
- `B2.5-60`: no (PD must be grossed up PD/(1-t), not PD*(1-t))
- `B2.5-75`: no (DOL is C/EBIT, not C/EBT)
- `B2.5-79`: no (speech slip gave 84*84/70 instead of 140/70=2.0)

### Sub-topic Coverage (Ranked Weakest to Strongest by PARTLY + NO Rate)

| Sub-topic | Total | YES | PARTLY | NO | GARBLED | Gap (PARTLY+NO) |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: |
| B3.8 | 2 | 0 | 0 | 2 | 0 | 2/2 (100.0%) |
| B3.1 | 9 | 2 | 4 | 3 | 0 | 7/9 (77.8%) |
| B3.2 | 10 | 6 | 2 | 2 | 0 | 4/10 (40.0%) |
| B1.6 | 5 | 3 | 1 | 1 | 0 | 2/5 (40.0%) |
| B1.3 | 8 | 6 | 1 | 1 | 0 | 2/8 (25.0%) |
| B1.4 | 5 | 4 | 1 | 0 | 0 | 1/5 (20.0%) |
| B1.1 | 11 | 8 | 0 | 2 | 1 | 2/11 (18.2%) |
| B2.2 | 30 | 25 | 4 | 0 | 1 | 4/30 (13.3%) |
| B2.4 | 29 | 26 | 3 | 0 | 0 | 3/29 (10.3%) |
| B2.1 | 22 | 19 | 2 | 0 | 1 | 2/22 (9.1%) |
| B2.3 | 13 | 12 | 0 | 1 | 0 | 1/13 (7.7%) |
| B1.2 | 3 | 3 | 0 | 0 | 0 | 0/3 (0.0%) |
| B1.5 | 10 | 10 | 0 | 0 | 0 | 0/10 (0.0%) |
| B2.5 | 47 | 47 | 0 | 0 | 0 | 0/47 (0.0%) |
| B3.3 | 1 | 1 | 0 | 0 | 0 | 0/1 (0.0%) |
| B3.7 | 1 | 1 | 0 | 0 | 0 | 0/1 (0.0%) |

**Weakest sub-topics needing fact additions:**

1. **`B3.8` (100.0% gap — 2/2 NO):** Gross Profit Margin Ratio and Project Cost Efficiency (%) formulas missing from `facts_1.csv`.
2. **`B3.1` (77.8% gap — 7/9 PARTLY/NO):** `facts_1.csv` stops at `B3.8f7`, omitting `B3.9` capital budgeting techniques (NPV, ARR, Payback, PI, TVM PV/FV) and explicit investment-vs-bank loan appraisal contrast.
3. **`B3.2` (40.0% gap — 4/10 PARTLY/NO):** TVM compounding/discounting (`FV`, `PV`) and NPV formulas missing.
4. **`B1.6` (40.0% gap — 2/5 PARTLY/NO):** RBI Basel III PNCPS 1.5% RWA AT1 cap and Masala Bonds vs Euro-dollar Bonds missing.
5. **`B1.3` (25.0% gap — 2/8 PARTLY/NO):** Companies Act s. 42 private placement rules and RBI Basel III PNCPS criteria missing.
6. **`B1.4` (20.0% gap — 1/5 PARTLY):** RBI restructuring/WCTL conversion time period missing.
7. **`B1.1` (18.2% gap — 2/11 NO):** Josephson Institute 7-step / 6-pillar ethics model (`B6.4`, mismapped to `B1.1`) missing.
8. **`B2.2` (13.3% gap — 4/30 PARTLY) & `B2.4` (10.3% gap — 3/29 PARTLY):** Profit-Volume (`P/V`) ratio = Contribution / Sales formula missing; `Kr = Ke(1-tp)(1-b)` brokerage term missing.

---

## Table 1 (Part 1 of 2 — Rows 1 to 107: `B1.1-11` to `B2.3-17`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
B1.1-11,YES,Equity share capital (no fixed obligation; boosts net worth & borrowing capacity; allows dilution),B1.1f1 B1.1f10,,,yes
B1.1-12,YES,False statement: cost of raising equity is much lower than other securities (equity is costliest),B1.1f1 B1.1f7 B1.1f10,,,yes
B1.1-13,NO,Josephson Institute ethical decision-making model (7-step path & Six Pillars of Character),,Full Josephson Institute 7-step model & 6 Pillars of Character,B6.4,not given
B1.1-14,NO,"7 steps and 6 pillars of character (Trustworthiness, Respect, Responsibility, Fairness, Caring, Citizenship)",,Josephson Institute 7 steps & 6 Pillars of Character,B6.4,yes
B1.1-15,GARBLED,Cannot be answered as stated,,"No section, provision, or question asked (bare 'Companies Act')",,not given
B1.1-16,YES,"Section 52: share premium goes to Securities Premium Account; restricted uses only, never cash dividend",B1.1f17,,,yes
B1.1-17,YES,WACC = (0.50*14%)+(0.10*10%)+(0.40*7%) = 7%+1%+2.8% = 10.8% (check: (700+100+280)/100 = 10.8%),B1.1f11 B1.6f2,,,yes
B1.1-18,YES,Debt-to-Equity Ratio = Total (or Long-Term) Debt / Shareholders' Equity,B2.1f13,,B2.1,not given
B1.1-19,YES,Ke=6%+1.5*(12%-6%)=15%; Kd(AT)=9%*(1-0.30)=6.3%; WACC=0.6*15%+0.4*6.3%=9%+2.52%=11.52%,B1.1f8 B1.1f11 B1.4f3 B1.6f2,,,yes
B1.1-20,YES,Option A: higher financial risk due to residual claim on profits,B1.1f1 B1.1f10,,,yes
B1.1-21,YES,"New debt=600 cr; V=5,200 cr; WACC=(600*0.09+4600*0.15)/5200=744/5200=14.3077% (14.31%)",B1.1f11 B1.6f2,,,yes
B1.2-4,YES,"Net profit, depreciation/amortisation, tax rate, dividend payout policy, lender dividend covenants",B1.2f7 B1.2f9,,,not given
B1.2-5,YES,"Internal accruals (zero flotation cost, no dilution/covenants, agency risk if undisciplined)",B1.2f1 B1.2f6 B1.2f8,,,yes
B1.2-6,YES,"Retained earnings, free/general reserves (s.2(43)), depreciation (non-cash tax shield), provisions",B1.2f1 B1.2f3 B1.2f7 B1.2f9,,,not given
B1.3-5,PARTLY,"s.43 kinds, s.47 2-yr unpaid voting rights, s.55 max 20 yrs (30 yrs infra); s.42 missing",B1.1f2 B1.3f2 B1.3f4 B1.3f5 B1.3f6 B1.3f10 B1.3f11,"Companies Act s.42 private placement rules (max 200 persons/FY, no public ads, PAS-3)",,yes
B1.3-6,YES,Total outflow = Rs 80 cr + (5% of 80 = Rs 4 cr) + Rs 4 cr accrued dividend = Rs 88 crore,B1.3f11,,,yes
B1.3-7,YES,"Preference share capital (fixed dividend, priority, no profit = no compulsion, hybrid)",B1.3f1 B1.3f3 B1.3f7,,,yes
B1.3-8,YES,Option B: redeemed after specified period or earlier (may include call option),B1.3f9 B1.3f12,,,yes
B1.3-9,NO,"PNCPS as AT1 capital under RBI Basel III norms (perpetual, non-cumulative, 1.5% RWA cap)",,"RBI Basel III PNCPS criteria, AT1 1.5% RWA cap, call option >=5 yrs, Tier 2 excess",B1.6,not given
B1.3-10,YES,s.47(2) 2nd proviso: voting rights on all resolutions if dividend unpaid >=2 years,B1.3f3 B1.3f10,,,yes
B1.3-11,YES,B: 2 years or more,B1.3f10,,,yes
B1.3-12,YES,20 years (irredeemable barred; up to 30 years for infrastructure under s.55(2) proviso),B1.3f2 B1.3f4 B1.3f5,,,yes
B1.4-9,YES,"Term loan (fixed interest, EMIs, moratorium, collateral, covenants, no dilution)",B1.4f1 B1.4f4 B1.4f6 B1.4f7,,,yes
B1.4-10,YES,B: EBIT / interest expenses,B2.1f2 B2.1f7,,,yes
B1.4-11,YES,EBIT = 30L - 22L = 8L; ICR = 8L / 2L = 4 times (C),B2.1f2,,,yes
B1.4-12,YES,Incorrect benefit: heavy borrowing is always rated above low/no borrowing,B1.4f7 B1.6f1 B2.1f10,,,yes
B1.4-13,PARTLY,WCTL carves out irregular/hardcore CC into scheduled term repayment; time period missing,B1.4f12 B1.4f13,"RBI restructuring/WCTL conversion time period (e.g., 90-day resolution timeline)",,not given
B1.5-13,YES,"Bare topic: covered (s.2(30), s.71 voting bar, trustee >500, DRR 0%/10%, secured max 10/30 yrs)",B1.5f1 B1.5f2 B1.5f3 B1.5f4 B1.5f5 B1.5f6 B1.5f14 B1.5f15,,,not given
B1.5-14,YES,"SLM=(Cost-Salvage)/Life; Bond Price P0 = C*PVIFA(r,n)+RV*PVIF(r,n)",B1.5f9 B1.5f13 B3.2f9 B3.2f11,,,not given
B1.5-15,YES,"Debentures (fixed interest, secured/unsecured, convertibility/call/put, tax-deductible)",B1.4f3 B1.5f1 B1.5f2 B1.5f4 B1.5f10,,,yes
B1.5-16,YES,"P0 = C*PVIFA(r,n)+RV*PVIF(r,n); Coupon>YTM premium, <YTM discount, =YTM par",B1.5f9 B1.5f13,,,not given
B1.5-17,YES,C: Statements 2 and 3 only (holders are creditors; fixed interest; can be secured or unsecured),B1.5f1 B1.5f2,,,yes
B1.5-18,YES,s.71: no voting rights; trustee >500 persons; DRR 0% listed/NBFC; secured max 10/30 yrs,B1.5f4 B1.5f5 B1.5f6 B1.5f14 B1.5f15,,,yes
B1.5-19,YES,Bare topic: covered by core debenture facts,B1.5f1 B1.5f2 B1.5f3 B1.5f4 B1.5f5 B1.5f6 B1.5f14 B1.5f15,,,not given
B1.5-20,YES,Option D: debentures do NOT carry voting rights (s.71(2)),B1.5f1 B1.5f14,,,yes
B1.5-21,YES,Option C: issuer's right to buy back/redeem debentures before maturity,B1.5f10,,,yes
B1.5-22,YES,Option C: company option to repay principal before due date at a fixed price,B1.5f10,,,yes
B1.6-6,YES,Debt-to-Equity Ratio = Total (or Long-Term) Debt / Shareholders' Equity,B2.1f13,,B2.1,not given
B1.6-7,PARTLY,"Incorrect statement is C: PNCPS+PDI in AT1 is capped at 1.5% of RWAs, NOT 2%",B1.6f15,RBI Basel III PNCPS 1.5% RWA cap in AT1 and Tier 2 treatment of excess,,"no (PNCPS/PDI in AT1 limit is 1.5% of RWAs, not 2%)"
B1.6-8,YES,Option C: Both true (MM 1958 no-tax irrelevance; Trade-off balances tax shield vs distress),B1.6f3 B1.6f4,,,yes
B1.6-9,YES,Option D: stop increasing debt beyond the value-maximising point,B1.6f4 B1.6f7,,,yes
B1.6-10,NO,Masala bonds (INR-denominated bonds issued overseas by Indian entities),,Masala bonds definition vs Euro-dollar bonds (USD outside US); RBI ECB harmonization,,no (printed 'Euro-dollar bonds' is wrong; INR bonds overseas are Masala bonds)
B2.1-19,YES,ICR = EBIT / Interest,B2.1f2 B2.1f7,,,yes
B2.1-20,YES,Financial leverage (fixed financial charge) vs operating leverage (fixed operating cost),B2.1f1 B2.1f3 B2.3f1 B2.3f3,,,not given
B2.1-21,YES,Fixed financial charge (interest) causes EBIT swings to magnify EPS/PBT,B2.1f1 B2.1f3 B2.1f4,,,yes
B2.1-22,YES,High debt increases ROE/EPS via trading on equity but raises financial risk,B2.1f1 B2.1f4 B2.1f10,,,yes
B2.1-23,YES,EBIT=10L-7L-2L=1L; Int=5L*10%=0.5L; EBT=0.5L; DFL=1L/0.5L=2 (B),B2.1f6,,,yes
B2.1-24,YES,EBIT=21L; Int=0.45L; EBT=20.55L; DFL=2100000/2055000=1.021898 (opt B truncates to 1.021),B2.1f6 B2.2f1,,,yes (minor truncation: 1.0219 vs 1.021)
B2.1-25,YES,ICR = EBIT / Interest; EBIT = Contribution - Fixed Cost,B2.1f2 B2.3f1,,,not given
B2.1-26,YES,Financial leverage (below financial breakeven has positive EBIT but negative EBT/EPS),B2.1f4 B2.2f6 B2.2f7,,,yes
B2.1-27,GARBLED,Cannot be answered as stated,,No figures or exact question wording recalled (bare 'Question on EBIT'),,not given
B2.1-28,YES,"Retained earnings, depreciation, provisions, reserves",B1.2f1 B1.2f7 B1.2f9,,B1.2,not given
B2.1-29,YES,Bare topic: covered by core financial leverage facts,B2.1f1 B2.1f3 B2.1f4 B2.1f6 B2.1f8 B2.1f9,,,not given
B2.1-30,YES,"Equity shares: residual ownership, voting/DVR, no fixed dividend, highest Ke",B1.1f1 B1.1f2 B1.1f3 B1.1f4 B1.1f10,,B1.1,not given
B2.1-31,PARTLY,s.62(1) covers rights/ESOP/preferential; statutory approvals missing,B1.1f5,Companies Act s.62(1)(b)-(c) Special Resolution & Board/SEBI approval requirements,B1.1,yes
B2.1-32,PARTLY,ICR = EBIT/Interest covered; relative P/E valuation missing,B2.1f2 B2.1f7,Relative P/E valuation multiple (Module C3.2),C3.2,not given
B2.1-33,YES,Equity Multiplier = Assets/Equity = 1 + D/E (3rd factor in 3-step DuPont ROE; not DFL itself),B2.1f12,,,not given
B2.1-34,YES,EBIT / EBT (or %ΔEPS / %ΔEBIT),B2.1f6 B2.1f11 B2.2f1,,,yes
B2.1-35,YES,EBIT = 30L - 22L = 8L; ICR = 8L / 2L = 4 times (Option C),B2.1f2,,,yes
B2.1-36,YES,Option A: ability of EBIT to cover interest expenses,B2.1f2 B2.1f7,,,yes
B2.1-37,YES,Option B: EBIT / Interest expenses,B2.1f2 B2.1f7,,,yes
B2.1-38,YES,"Increases DFL and DCL; no effect on DOL (fixed interest is financing, not operating)",B2.1f1 B2.2f1 B2.3f1 B2.5f1,,,yes
B2.1-39,YES,ICR = 90 / 30 = 3 times (Option C),B2.1f2,,,yes
B2.1-40,YES,Option A: ability to cover interest expense with EBIT,B2.1f2 B2.1f7,,,yes
B2.2-14,PARTLY,1.08 (C=20L EBIT=8L I=0.6L EBT=7.4L),B2.2f1 B2.1f6,P/V ratio = Contribution/Sales,,no (1.08 right; 1.021 and 2 wrong)
B2.2-15,GARBLED,Cannot solve,B2.2f1,Sales FC share-cap garbled; 200L deb uncertain,,not given
B2.2-16,YES,2 (20%/10%),B2.2f1 B2.2f3,,,yes
B2.2-17,YES,PAT/N (with no PD),B2.1f9,,B2.1,yes
B2.2-18,YES,1.5 times (12/8),B2.2f1 B2.1f6,,,yes
B2.2-19,YES,15% EBT rise (DFL=1.5 x 10%),B2.2f1 B2.2f3 B2.2f8,,,no (6.67% wrong; 1.5x10%=15%)
B2.2-20,YES,2 times (40%/20%),B2.2f1 B2.2f3,,,yes
B2.2-21,PARTLY,C=SxP/V; EBIT=C-FC; DFL=EBIT/EBT,B2.2f1,P/V ratio = Contribution/Sales,,not given
B2.2-22,YES,DFL,B2.2f1 B2.2f3,,,yes
B2.2-23,YES,ICR=EBIT/Interest,B2.1f2 B2.1f7,,B2.1,not given
B2.2-24,YES,DFL=EBIT/EBT,B2.2f1 B2.1f6,,,yes
B2.2-25,PARTLY,Kr=Ke(1-tp)(1-b) or Ke(1-tp)/(1-tc),B1.2f1 B1.2f5,Explicit Kr=Ke(1-tp)(1-b) brokerage term,B1.2,not given
B2.2-26,YES,DFL,B2.2f1 B2.2f3,,,yes
B2.2-27,YES,2 times (C=12L EBIT=2L I=1L EBT=1L),B2.2f1 B2.1f6,,,yes
B2.2-28,YES,ICR=EBIT/Interest (8.33x w/ 6L/0.72L),B2.1f2 B2.1f7,,B2.1,yes
B2.2-29,YES,8.33 (EBIT=6L / I=0.72L),B2.1f2 B2.1f7,,B2.1,yes
B2.2-30,YES,ICR=EBIT/Interest,B2.1f2 B2.1f7,,B2.1,yes
B2.2-31,YES,EBIT/EBT or %dEPS/%dEBIT,B2.2f1 B2.2f3,,,yes
B2.2-32,PARTLY,1.25 (EBIT=100L / EBT=80L),B2.2f1 B2.1f6,P/V ratio = Contribution/Sales,,yes
B2.2-33,YES,If EBIT=0 & EBT=0 then I=0; FBEP=I+PD/(1-t),B2.2f2 B2.2f6 B2.1f6,,,not given
B2.2-34,YES,DFL>1 positive fin lev; <0 below FBEP,B2.2f2 B2.2f5 B2.2f7,,,yes
B2.2-35,YES,ICR=EBIT/Interest,B2.1f2 B2.1f7,,B2.1,not given
B2.2-36,YES,1.33 (96/72),B2.2f1 B2.1f6,,,yes
B2.2-37,YES,DFL=EBIT/EBT,B2.2f1 B2.1f6,,,yes
B2.2-38,YES,2 (20%/10%),B2.2f1 B2.2f3,,,yes
B2.2-39,YES,1.5 (90/60),B2.2f1 B2.1f6,,,yes
B2.2-40,YES,1.25 (50/40),B2.2f1 B2.1f6,,,yes
B2.2-41,YES,B: below break-even w/ negative EPS,B2.2f2 B2.2f6 B2.2f7,,,yes
B2.2-42,YES,DFL & DCL rise; DOL unaffected,B2.2f5 B2.3f3 B2.5f2,,,yes
B2.2-43,YES,Option B: %dEPS/%dEBIT sensitivity,B2.2f1 B2.2f3,,,yes
B2.3-5,YES,Operating leverage,B2.3f1 B2.3f6,,,yes
B2.3-6,YES,Option C: Operating leverage,B2.3f1 B2.3f6,,,yes
B2.3-7,YES,3 (C=3L / EBIT=1L),B2.3f9 B2.4f1,,,yes
B2.3-8,YES,1.19 (C=25L / EBIT=21L),B2.3f9 B2.4f1,,,yes
B2.3-9,YES,DOL=Contribution/EBIT,B2.3f9 B2.4f1,,,not given
B2.3-10,YES,Fixed operating cost magnifies EBIT,B2.3f1 B2.3f3 B2.3f5 B2.3f6,,,not given
B2.3-11,NO,APT E(R)=Rf+sum(beta_k*RP_k); caption garbled,,APT model formula & assumptions,B4.9,not given
B2.3-12,YES,Operating leverage concepts/risks,B2.3f1 B2.3f2 B2.3f3 B2.3f5 B2.3f7 B2.3f8,,,not given
B2.3-13,YES,Compare firms via DOL=C/EBIT,B2.3f1 B2.3f9 B2.4f1 B2.4f6,,,not given
B2.3-14,YES,Contribution/EBIT (%dEBIT/%dSales),B2.3f9 B2.4f1,,,yes
B2.3-15,YES,B: High operating leverage,B2.3f1 B2.3f6 B2.4f6,,,yes
B2.3-16,YES,High operating leverage,B2.3f1 B2.3f6 B2.4f6,,,yes
B2.3-17,YES,Alpha higher operating risk/leverage,B2.3f6 B2.3f7 B2.4f6,,,yes
```

