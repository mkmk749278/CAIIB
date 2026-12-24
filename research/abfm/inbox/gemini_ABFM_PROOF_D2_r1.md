# CAIIB ABFM — Proof Audit (`ABFM_PROOF_D2`: D1.1–D2.8)

## Summary

- **Total questions audited:** **213** (`D1.1-3` to `D2.8-68`, exact 1-to-1 match with `questions_1.csv`)
- **Verdicts:**
  - **YES:** 143 (67.1%)
  - **PARTLY:** 44 (20.7%)
  - **NO:** 20 (9.4%)
  - **GARBLED:** 6 (2.8%)
- **New deduplicated facts added (Table 2, in `from_gemini_part2.md`):** **26** rows covering every `PARTLY` and `NO` gap, with verbatim quotes from opened primary/reference sources (`not opened` where no primary text was opened).
- **Files in this handoff:**
  - `from_gemini.md` (this file): Summary + Table 1 Part 1 (rows 1–107: `D1.1-3` to `D1.7-15`)
  - `from_gemini_part2.md`: Table 1 Part 2 (rows 108–213: `D1.7-16` to `D2.8-68`) + Table 2 (New Facts CSV, 26 rows)

### Printed Answers Found Wrong or Outdated (26 questions)

- `D1.3-25`: no (caption unclear; cap is 1.5% of RWA for PNCPS+PDI in AT1
- `D1.3-31`: no (denominator is RWAs
- `D1.3-35`: no (Sec 42 is private placement of securities
- `D1.4-12`: no (SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP
- `D1.4-20`: no (outdated pre-2022 rule; current SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP)
- `D1.4-26`: no (current SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP
- `D1.5-20`: no (should not use '2-month bottom price' Rs 750; SEBI ICDR Reg. 164 uses higher of 90-trading-day and 10-trading-day VWAP)
- `D1.7-13`: no (printed note says 'Maximum value of warrant' instead of intrinsic/minimum value)
- `D2.1-25`: no (SISFS Rs 20L/Rs 50L applies to all eligible DPIIT-recognized startups, not only women/SC/ST entrepreneurs)
- `D2.2-29`: no (stale 2019 limit Rs 100 cr; raised to Rs 200 cr regular / Rs 300 cr Deep Tech on 04 Feb 2026)
- `D2.8-26`: no (stale pre-09-09-2025 limits: Rs 25 lakh min inv, Rs 2 cr individual, Rs 10 cr corporate)
- `D2.8-27`: no (Rs 25 lakh is old pre-09-09-2025 rule; now no minimum investment)
- `D2.8-33`: no (Category I AIF correct, but Rs 25 lakh min contribution is old pre-09-09-2025 rule)
- `D2.8-36`: no (stale pre-09-09-2025 Rs 2 cr + Rs 25 lakh rule)
- `D2.8-40`: no (2 crore is old pre-09-09-2025 rule; replaced by Accredited Investor test)
- `D2.8-45`: no (Rs 2 crore is old pre-09-09-2025 rule; replaced by Accredited Investor test)
- `D2.8-46`: no (Rs 10 crore is old pre-09-09-2025 rule; today body corporate AI needs Rs 50 crore)
- `D2.8-47`: no (Rs 2 cr / Rs 10 cr are old pre-09-09-2025 limits)
- `D2.8-48`: no (Rs 25 lakh is old pre-09-09-2025 rule; now no minimum)
- `D2.8-49`: no (Rs 2 crore is old pre-09-09-2025 rule)
- `D2.8-50`: no (Rs 2 crore is old pre-09-09-2025 rule)
- `D2.8-51`: no (both caption Rs 1 cr and old Rs 10 cr are wrong today; body corporate AI needs Rs 50 cr)
- `D2.8-53`: no (old pre-09-09-2025 rule; replaced by Accredited Investor criteria)
- `D2.8-54`: no (Rs 25 lakh is old pre-09-09-2025 rule; now no minimum)
- `D2.8-58`: no (Rs 2 crore is old pre-09-09-2025 rule)
- `D2.8-68`: no (Option B is right, but speaker Rs 2 cr and note Rs 10 cr are wrong today; body corporate AI needs Rs 50 cr)

*(Additional legacy terminology notes: `D2.1-36` and `D2.1-37` still cite old Section 80-IAC / "assessment years" — replaced by Section 140 / "tax years" under the Income-tax Act, 2025 from 1 April 2026, though the Rs 100 crore cap and 3-of-10-year holiday remain unchanged.)*

### Sub-topic Coverage (Ranked Weakest to Strongest by PARTLY + NO Rate)

| Sub-topic | Total | YES | PARTLY | NO | GARBLED | Gap (PARTLY+NO) |
| :---- | ----: | ----: | ----: | ----: | ----: | ----: |
| D1.12 | 3 | 0 | 0 | 3 | 0 | 3/3 (100.0%) |
| D2.3 | 2 | 0 | 1 | 1 | 0 | 2/2 (100.0%) |
| D2.7 | 1 | 0 | 1 | 0 | 0 | 1/1 (100.0%) |
| D1.7 | 11 | 4 | 6 | 0 | 1 | 6/11 (54.5%) |
| D2.8 | 46 | 24 | 19 | 3 | 0 | 22/46 (47.8%) |
| D1.3 | 27 | 17 | 8 | 1 | 1 | 9/27 (33.3%) |
| D1.5 | 24 | 17 | 2 | 5 | 0 | 7/24 (29.2%) |
| D1.4 | 21 | 15 | 3 | 3 | 0 | 6/21 (28.6%) |
| D1.2 | 5 | 4 | 0 | 1 | 0 | 1/5 (20.0%) |
| D2.1 | 23 | 17 | 2 | 2 | 2 | 4/23 (17.4%) |
| D2.2 | 16 | 13 | 2 | 0 | 1 | 2/16 (12.5%) |
| D1.1 | 10 | 9 | 0 | 1 | 0 | 1/10 (10.0%) |
| D1.11 | 10 | 10 | 0 | 0 | 0 | 0/10 (0.0%) |
| D1.6 | 6 | 6 | 0 | 0 | 0 | 0/6 (0.0%) |
| D2.6 | 8 | 7 | 0 | 0 | 1 | 0/8 (0.0%) |

**Weakest sub-topics needing fact additions:**

1. **`D1.12` (100.0% gap — 3/3 NO):** Collared Floating Rate Notes (floor + cap) completely absent from `facts_1.csv`.
2. **`D2.7` (100.0% gap — 1/1 PARTLY):** Section 140 (formerly s. 80-IAC) Rs 100 crore turnover ceiling not stated explicitly (critical 2026 trap vs DPIIT's Rs 200 crore recognition cap).
3. **`D2.3` (100.0% gap — 2/2 PARTLY/NO):** Independent critical-success-factor probability formula (\$p^n\$) missing.
4. **`D1.7` (54.5% gap — 6/11 PARTLY):** Black-Scholes closed-form call/put formula missing (`facts_1.csv` lists only inputs + dilution factor).
5. **`D2.8` (47.8% gap — 22/46 PARTLY/NO):** Post-09-09-2025 SEBI AIF Angel Fund amendments missing Reg. 19D(2) removal of Rs 25 lakh floor, Rs 50 crore body corporate Accredited Investor threshold (old Rs 10 cr), Rs 2.5 cr financial-assets leg, lock-in periods (1 yr / 6 mo), and VC vs PE / Maturity stage definitions.
6. **`D1.3` (33.3% gap — 9/27 PARTLY/NO):** RBI Basel III PNCPS 1.5% RWA AT1 cap, no put option, dividend discretion, and Companies Act ss. 42 & 62 missing.
7. **`D1.5` (29.2% gap — 7/24 PARTLY/NO):** Legacy SEBI DIP 18/36-month conversion & credit-rating rules, SEBI ICDR Reg. 164 pricing, Companies Act s. 2(30) & s. 71(5) >500 threshold, and redemption premium accounting missing.

---

## Table 1 (Part 1 of 2 — Rows 1 to 107: `D1.1-3` to `D1.7-15`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
D1.1-3,YES,C - strict definition as either equity or debt (hybrids blend both debt and equity features),D1.1f1 D1.1f3 D1.1f5,,,yes
D1.1-4,YES,all of the above,D1.1f1 D1.1f3 D1.1f4,,,yes
D1.1-5,YES,all of the above,D1.1f6 D1.1f7,,,yes
D1.1-6,YES,"Section 43(b) defines preference share capital as carrying a preferential right to dividend (fixed amount/rate) and preferential repayment of capital on winding-up (ahead of equity, behind creditors)",D1.3f1,,D1.3,not given
D1.1-7,YES,"ETF (convertible bond, preferred stock, and CDO are hybrid/structured products)",D1.2f1,,D1.2,yes
D1.1-8,YES,"Bare topic on hybrid financing; facts cover definition, Damodaran 5-question test, and issuer/investor advantages & disadvantages",D1.1f1 D1.1f2 D1.1f3 D1.1f4 D1.1f5 D1.1f6 D1.1f7,,,not given
D1.1-9,YES,Bare case-study prompt on hybrid financing debt-equity features; covered by facts,D1.1f1 D1.1f2 D1.1f3 D1.1f4 D1.1f5 D1.1f6 D1.1f7,,,not given
D1.1-10,YES,"Options omitted; facts list all key advantages (lower cash coupon, deferred dilution, downside floor + upside) and disadvantages (complex valuation, overhang risk, lower yield, call risk, subordination)",D1.1f3 D1.1f4 D1.1f5 D1.1f6 D1.1f7,,,not given
D1.1-11,NO,Green Shoe Option (SEBI ICDR Reg 57): over-allotment option allowing the stabilising agent to borrow/over-allot up to 15% of IPO size for post-listing price stabilisation for up to 30 days,,"Green Shoe Option definition, 15% over-allotment cap, 30-day stabilisation window, and stabilising agent role (SEBI ICDR Reg 57)",,yes
D1.1-12,YES,"Difficult assessment (complex valuation is a disadvantage, not an advantage)",D1.1f1 D1.1f5 D1.1f6,,,yes
D1.2-6,YES,Combination of securities (debt and equity features),D1.1f1 D1.2f1,,,yes
D1.2-7,YES,Option D: Exchange-traded fund (ETF),D1.2f1,,,yes
D1.2-8,NO,"Mutual funds (pooled investment vehicle regulated under SEBI (Mutual Funds) Regulations, 1996)",,"Mutual funds definition and regulatory overview (SEBI Mutual Funds Regulations, 1996); outside D1.2 hybrid securities",,not given
D1.2-9,YES,The security with a conversion option (convertible debenture/preference share),D1.1f1 D1.2f1 D1.2f3,,,yes
D1.2-10,YES,Bare case-study prompt on hybrid finance; facts cover all core categories and features,D1.1f1 D1.2f1 D1.2f2 D1.2f3 D1.2f4 D1.2f5 D1.2f7,,,not given
D1.3-21,YES,Section 47(2): gets voting rights on all resolutions when dividend is unpaid for 2 years or more (applies to both cumulative and non-cumulative preference shares),D1.3f4 D1.3f13,,,yes
D1.3-22,YES,All statements are true (subject to Sec 47(2) exception when dividend unpaid >= 2 years),D1.2f2 D1.3f1 D1.3f4,,,yes
D1.3-23,PARTLY,"Bare PNCPS question; Indian banks only, INR, perpetual, call option after min 5 yrs, FII 49% (10% indiv) / NRI 24% (5% indiv)",D1.3f8 D1.3f9,"Missing AT1 capital cap (1.5% of RWAs for PNCPS+PDI; excess to Tier 2 up to 2% of RWAs), no put option, and dividend discretion",,not given
D1.3-24,YES,Within 20 years (exception: >20 up to 30 years for Schedule VI infrastructure projects),D1.3f2 D1.3f10,,,yes
D1.3-25,PARTLY,Statement claiming PNCPS cannot exceed 2% of RWA in AT1 is incorrect: cap is 1.5% of RWAs (for PNCPS + PDI together within min 7% Tier 1); excess may count in Tier 2 if < 2% of RWAs,D1.3f8,Missing exact 1.5% of RWAs AT1 limit for PNCPS+PDI and Tier 2 excess rule (2% of RWAs within 9% CRAR),,no (caption unclear; cap is 1.5% of RWA for PNCPS+PDI in AT1
D1.3-26,PARTLY,AT1 (Tier 1): 1.5% of RWAs (PNCPS + PDI together within min 7% Tier 1); excess PNCPS/PDI may be reckoned in Tier 2 if Tier 2 < 2% of RWAs (within min 9% CRAR),D1.3f8,Missing exact 1.5% of RWAs AT1 limit and Tier 2 excess rule (up to 2% of RWAs within 9% CRAR),,yes
D1.3-27,YES,Cumulative preference shares,D1.3f5,,,yes
D1.3-28,YES,102.54 (Option B); PV = 8/1.1 + 8/1.1^2 + 118/1.1^3 = 7.2727 + 6.6116 + 88.6551 = 102.5394,D1.3f6,,,yes
D1.3-29,YES,Bare topic on preference shares; covered by facts D1.3f1–D1.3f13,D1.3f1 D1.3f2 D1.3f3 D1.3f4 D1.3f5 D1.3f6 D1.3f7 D1.3f8 D1.3f9 D1.3f10 D1.3f12 D1.3f13,,,not given
D1.3-30,GARBLED,"Cannot answer — no specific question, rule, or topic beyond 'SEBI'",,"No question text, options, or specific SEBI topic provided",,not given
D1.3-31,PARTLY,"1.5% of RWAs (for PNCPS + PDI together in AT1 within min 7% Tier 1), NOT 1.5% of Tier 1 capital",D1.3f8,Missing exact 1.5% of RWAs AT1 cap for PNCPS+PDI,,no (denominator is RWAs
D1.3-32,YES,"Section 55 of Companies Act, 2013 (issue and redemption of preference shares; no irredeemable shares; 20 yr / 30 yr infra cap; CRR)",D1.3f2 D1.3f3 D1.3f10 D1.3f12,,,yes
D1.3-33,YES,Participating get extra share in surplus profits/assets; non-participating get fixed rate only (default presumption is non-participating),D1.3f5,,,not given
D1.3-34,PARTLY,"Sec 55 = issue & redemption of preference shares; Sec 62 = further issue of share capital (rights issue, ESOP, preferential allotment)",D1.3f2 D1.3f3 D1.3f10 D1.3f12,"Missing Companies Act 2013 Section 62 (further issue of share capital / rights issue, ESOP, preferential allotment)",,yes
D1.3-35,NO,"Section 42 of Companies Act, 2013 deals with offer or invitation for subscription of securities on private placement (select group up to 200 persons/FY excl. QIBs/ESOP)",,"Companies Act 2013 Section 42 (private placement rules, limit of 200 persons/FY, 60-day allotment, Form PAS-4/PAS-3)",,no (Sec 42 is private placement of securities
D1.3-36,YES,Section 43 deals with kinds of share capital (equity and preference); Section 43(b) defines preference share capital,D1.3f1,,,yes
D1.3-37,YES,20 years for normal preference shares; >20 years up to 30 years for Schedule VI infrastructure projects,D1.3f2 D1.3f10,,,yes
D1.3-38,PARTLY,"PNCPS: no maturity (perpetual), Indian banks only in INR, call option after min 5 years with RBI approval, no put option",D1.3f8 D1.3f9,Missing explicit statement that PNCPS shall not be issued with a 'put option' and 1.5% RWA AT1 cap,,not given
D1.3-39,YES,"Bare case study on preference shares referencing statutory sections; covered by Sec 43, 45, 47, 55 facts",D1.3f1 D1.3f2 D1.3f3 D1.3f4 D1.3f10 D1.3f11 D1.3f12 D1.3f13,,,not given
D1.3-40,YES,Option B: Shares with fixed maturity date that are redeemed at maturity (no voting rights),D1.2f2 D1.3f2 D1.3f5,,,yes
D1.3-41,PARTLY,"Option C (2% limit statement is incorrect; AT1 limit for PNCPS+PDI is 1.5% of RWAs, 2% is Tier 2 cap)",D1.3f8,Missing exact 1.5% of RWAs AT1 limit for PNCPS+PDI and Tier 2 excess rule,,yes
D1.3-42,YES,Option B: Issued on condition that the company will redeem them after a specified period,D1.3f2 D1.3f5,,,yes
D1.3-43,YES,C (Rs 120): P0 = D / r = 12 / 0.10 = 120 (note: Indian non-bank companies barred from issuing irredeemable pref shares under s. 55(1)),D1.3f6 D1.3f2,,,yes
D1.3-44,YES,Option B: issued on condition that company will redeem after a specific period,D1.3f2 D1.3f5,,,yes
D1.3-45,PARTLY,"Option B (must have maturity date, step-ups, and redemption incentives) is NOT a condition",D1.3f8 D1.12f1,Missing explicit PNCPS rules on fixed/floating dividend rate and full bank discretion to cancel dividend,,yes
D1.3-46,YES,"Covered: cumulative/non-cumulative, redeemable/irredeemable (barred u/s 55(1)), participating/non-participating, convertible/non-convertible",D1.3f2 D1.3f5,,,not given
D1.3-47,YES,"2 years (under Companies Act 2013 s. 47(2), applies to both cumulative and non-cumulative preference shares)",D1.3f4 D1.3f13,,,yes
D1.4-9,PARTLY,"(B) 100% upfront payment is incorrect (SEBI requires 25% upfront, balance within 18 months)",D1.4f1 D1.4f3,Missing SEBI ICDR Reg 164 historical pricing formula referenced in option D (90/10 trading days VWAP),,yes
D1.4-10,YES,Company can repay principal before the due date (call provision),D1.5f3,,D1.5,yes
D1.4-11,PARTLY,Collared Floating Rate Note (Collared FRN) — has both a floor (minimum) and a cap (maximum) coupon,D1.2f8,Missing definition of Collared FRN (FRN with both a floor and a cap),D1.12,yes
D1.4-12,NO,SEBI ICDR Reg 164(1): higher of 90 trading days VWAP or 10 trading days VWAP preceding the relevant date (old rule: higher of 26 weeks or 2 weeks avg weekly high-low),,SEBI ICDR Reg 164 minimum pricing formula for preferential allotment of warrants/equity shares,,no (SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP
D1.4-13,YES,"Right, but not obligation, to buy shares at a fixed price",D1.2f4 D1.4f1,,,yes
D1.4-14,PARTLY,Bare 5-mark case study on warrants; core mechanics covered,D1.4f1 D1.4f2 D1.4f3 D1.4f4 D1.4f5 D1.4f6 D1.4f7 D1.4f8,Missing SEBI ICDR Reg 164 preferential allotment floor price formula (90/10 trading days VWAP),,not given
D1.4-15,YES,Bare topic on preference shares and warrants; covered by D1.3 and D1.4 facts,D1.3f1 D1.3f2 D1.3f4 D1.3f5 D1.4f1 D1.4f3 D1.4f4 D1.4f5,,,not given
D1.4-16,YES,Bare topic on warrants; covered by D1.4f1–D1.4f8,D1.4f1 D1.4f2 D1.4f3 D1.4f4 D1.4f5 D1.4f6 D1.4f7 D1.4f8,,,not given
D1.4-17,YES,"Bare topic on debentures and warrants; covered by D1.4, D1.5, D1.6 facts",D1.4f1 D1.4f2 D1.4f4 D1.5f1 D1.6f1 D1.6f2,,,not given
D1.4-18,YES,25% upfront payment (balance 75% within 18 months),D1.4f3 D1.4f7,,,yes
D1.4-19,YES,Warrant holders have no dividend/voting rights until exercise; 25% prepaid amount is forfeited if warrant is not exercised within 18 months,D1.4f3 D1.4f5,,,yes
D1.4-20,NO,Current rule (SEBI ICDR Reg 164(1)): higher of 90 trading days VWAP or 10 trading days VWAP preceding relevant date (printed answer D reflects the old pre-2022 rule: higher of 26 weeks or 2 weeks avg weekly high-low),,SEBI ICDR Reg 164 preferential allotment floor price benchmark (current 90/10 trading days VWAP vs old 26w/2w),,no (outdated pre-2022 rule; current SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP)
D1.4-21,YES,A: Warrants give the holder the right to buy equity shares at a future date at a predetermined price,D1.2f4 D1.4f1,,,yes
D1.4-22,YES,Bare topic on warrants; covered by D1.4f1–D1.4f8,D1.4f1 D1.4f2 D1.4f3 D1.4f4 D1.4f5 D1.4f6 D1.4f7 D1.4f8,,,not given
D1.4-23,YES,"Right to buy (no obligation), issued by company, causes equity dilution on exercise",D1.4f1 D1.4f8,,,yes
D1.4-24,YES,Warrant acts as a sweetener enabling company to pay lower coupon; investor gets debt interest plus equity upside; fresh cash enters company on exercise while host debt stays,D1.2f4 D1.4f2 D1.4f4 D1.9f1,,,yes
D1.4-25,YES,Predetermined exercise/strike price fixed at the time of issue,D1.4f1 D1.4f3,,,yes
D1.4-26,NO,Current rule (SEBI ICDR Reg 164(1)): higher of 90 trading days VWAP or 10 trading days VWAP preceding relevant date (not avg of high/low over 2 weeks/2 months),,SEBI ICDR Reg 164 floor price formula for warrants (90/10 trading days VWAP vs old 26w/2w avg high-low),,no (current SEBI ICDR Reg 164 uses higher of 90 or 10 trading days VWAP
D1.4-27,YES,"Gives right, not obligation, to buy shares in the future; often attached as sweetener",D1.2f4 D1.4f1 D1.4f2,,,yes
D1.4-28,YES,"Exercising a warrant increases outstanding equity shares (creates new shares & brings fresh cash), whereas exercising a call option trades existing shares with zero dilution",D1.2f4 D1.4f1 D1.4f8,,,yes
D1.4-29,YES,Option C: exercising warrants results in issuance of new shares (dilution),D1.4f1 D1.4f8,,,yes
D1.5-9,YES,Conversion Price = Face Value / Conversion Ratio = 500 / 20 = Rs 25. Double-check: 20 x 25 = Rs 500 (market price Rs 520 is ignored; 520/20 = Rs 26 would be conversion parity price).,D1.5f1 D1.8f2,,,yes
D1.5-10,YES,"Bare topic covered by convertible debenture features: definition, FCD/PCD/CCD/OCD variants, call/put features, DRR rules, conversion parity/premium, s. 71(2) no voting rights, and secured vs unsecured debentures.",D1.5f1 D1.5f2 D1.5f3 D1.5f4 D1.5f5 D1.5f6 D1.5f7 D1.5f8 D1.5f9,,,not given
D1.5-11,YES,Conversion Ratio = Face Value of Debenture / Conversion Price = number of equity shares received on converting one debenture.,D1.5f1 D1.8f2,,,yes
D1.5-12,YES,FCD (Fully Convertible) converts wholly into equity; PCD (Partly Convertible) has a convertible part and a non-convertible 'khoka' part redeemed in cash.,D1.5f1 D1.5f2,,,yes
D1.5-13,YES,B — hybrid financial instrument combining fixed periodic debt interest with an equity conversion option (convertible debenture).,D1.1f1 D1.2f3 D1.5f1,,,yes
D1.5-14,YES,B — conversion price is typically set 15%–30% above current market price at issuance (delayed equity at a premium) and remains fixed per conversion terms.,D1.5f1 D1.9f2,,,yes
D1.5-15,NO,Legacy SEBI (DIP) Guidelines clause 10.8.1: no company shall issue FCDs with a conversion period >36 months unless conversion is optional with put and call options.,,36-month conversion period rule (put/call option requirement) is not in facts_1.csv,,not given
D1.5-16,YES,Conversion Price = Par Value / Conversion Ratio = 500 / 20 = Rs 25. Double-check: 20 x 25 = Rs 500.,D1.5f1 D1.8f2,,,yes
D1.5-17,YES,CCD converts mandatorily into equity; OCD gives the holder an option to convert; PCD splits into a convertible portion and a non-convertible cash-redeemed portion.,D1.5f2,,,yes
D1.5-18,PARTLY,"Types of convertible debentures are FCD, PCD, CCD, and OCD.",D1.5f2,Stray figure 'Capitalization rate 8%' has no question context showing how it is used,,not given
D1.5-19,NO,Legacy SEBI (DIP) Guidelines: credit rating mandatory for public/rights debt issues (2 ratings if >=Rs 100 cr); conversion at 18–36 months is optional for holder; >36 months requires put and call options.,,18-36 month optional conversion rule and credit rating requirements for convertible debentures are missing from facts_1.csv,,not given
D1.5-20,NO,"Under current SEBI ICDR Reg. 164 (frequently traded shares listed >=90 trading days), floor price is higher of 90-trading-day VWAP and 10-trading-day VWAP (not '2-month bottom price' or simple average). Legacy pre-2022 rule used 26 weeks / 2 weeks.",,Preferential issue pricing floor rule (SEBI ICDR Reg. 164: 90/10 trading days VWAP vs old 26wk/2wk rule) missing from facts_1.csv,,no (should not use '2-month bottom price' Rs 750; SEBI ICDR Reg. 164 uses higher of 90-trading-day and 10-trading-day VWAP)
D1.5-21,YES,"Converting a debenture swaps debt for equity with no fresh cash inflow and extinguishes the host debt, unlike warrant exercise which brings fresh cash and keeps host debt alive.",D1.6f1 D1.6f2,,,yes
D1.5-22,NO,"Companies Act 2013 s. 2(30) defines 'debenture' to include debenture stock, bonds or any other instrument evidencing a debt (whether secured by a charge or not), excluding RBI Act Ch. III-D and notified instruments.",,Companies Act 2013 Section 2(30) definition of debenture is missing from facts_1.csv,,not given
D1.5-23,YES,Conversion Ratio = Par Value / Conversion Price = 1000 / 40 = 25 shares. Double-check: 25 x 40 = 1000.,D1.5f1 D1.8f2,,,yes (number 25 is right; parenthetical notes teacher swapped term labels)
D1.5-24,YES,Call option lets the issuer redeem the debenture before maturity (and in convertibles can trigger forced conversion if conversion value exceeds call price).,D1.5f3,,,yes
D1.5-25,YES,"B — option to convert debentures into equity shares after a specified period (note: CCDs are mandatory, OCDs are optional).",D1.5f1 D1.5f2,,,yes
D1.5-26,YES,Convertible debenture.,D1.5f1,,,yes
D1.5-27,PARTLY,"Convertible debentures give option/obligation to convert into equity; under Companies Act 2013 s. 71(5), a company must appoint a debenture trustee before inviting >500 persons.",D1.5f1 D1.5f5,Exact >500 debenture-holder threshold under s. 71(5) is not stated in D1.5f5,,yes
D1.5-28,NO,"Redemption value is the amount payable at maturity; when issued at par and redeemed at premium, the redemption premium is a loss on issue to the company (and liability until redemption) and a gain to the investor.",,Definition of redemption value and accounting treatment of premium on redemption are missing from facts_1.csv,,yes
D1.5-29,YES,"Debentures convertible into equity shares (optionally for OCD, mandatorily for CCD).",D1.5f1 D1.5f2,,,yes
D1.5-30,YES,Option B — Convertible debentures.,D1.2f3 D1.5f1,,,yes
D1.5-31,YES,Formula: Conversion Ratio = Face Value of Debenture / Conversion Price (and Conversion Price = Face Value / Conversion Ratio). No figures given to compute.,D1.5f1 D1.8f2,,,not given
D1.5-32,YES,A — combines periodic debt interest return with equity conversion upside.,D1.1f1 D1.2f3 D1.5f1,,,yes
D1.6-2,YES,"Six core differences covered: fresh cash vs no cash, host debt survives vs extinguished, detachable vs embedded, callability/forced conversion, tenure (18 mo SEBI preferential warrants vs 5–10+ yr convertibles), standalone issuance.",D1.6f1 D1.6f2 D1.6f3 D1.6f4 D1.6f5 D1.6f6,,,not given
D1.6-3,YES,Exercising a detachable warrant brings fresh equity cash to the company (diluting equity) while the host debenture continues to exist and trade until maturity.,D1.6f1 D1.6f2 D1.6f3,,,yes
D1.6-4,YES,"Option D is incorrect: under SEBI ICDR preferential issue rules, the 25% upfront payment and forfeiture rule applies to warrants (balance within 18 months), not convertible debentures.",D1.4f3 D1.6f5,,,yes
D1.6-5,YES,Option C — exercising warrants creates new shares and dilutes existing equity (bringing fresh cash to issuer); exchange-traded call options trade existing shares with zero dilution.,D1.4f1 D1.4f8,,D1.4,yes
D1.6-6,YES,"Warrant suits a customer wanting only a future right to buy at a fixed price with leveraged exposure and no interim dividend/voting rights; equity suits one wanting immediate ownership, dividends, and voting rights.",D1.4f1 D1.4f5 D1.4f6,,D1.4,yes
D1.6-7,YES,"Covered: 25% upfront/18-month forfeiture rule for preferential warrants, detachability/separate trading, fresh cash inflow, host debt survival, and standalone issuance.",D1.4f3 D1.6f1 D1.6f2 D1.6f3 D1.6f5 D1.6f6,,,not given
D1.7-11,PARTLY,"Black-Scholes values European options and warrants using 5 core inputs (spot price, strike price, time to expiry, risk-free rate, volatility) plus dividends; dilution factor scales call value for warrants.",D1.7f3 D1.7f4,"Exact Black-Scholes closed-form call/put formula (C = S*N(d1) - K*e^(-rT)*N(d2), d1, d2) is missing from facts_1.csv",,yes
D1.7-12,PARTLY,"Black-Scholes drivers and dilution adjustment are covered, but the closed-form formula itself is missing.",D1.7f3 D1.7f4,"Exact Black-Scholes formula (C = S*N(d1) - K*e^(-rT)*N(d2), d1, d2) is missing from facts_1.csv",,not given
D1.7-13,PARTLY,"From D1.7f1 (W_min = max[(P_0 - E)*N, 0]), for N=1 in-the-money warrant: Strike Price E = P_0 - W_min (intrinsic/minimum value). No figures given to solve.",D1.7f1 D1.7f5,"No numerical figures given; printed formula wrongly says 'Maximum value of warrant' (which is N*P_0, yielding E=0) instead of minimum/intrinsic value",,no (printed note says 'Maximum value of warrant' instead of intrinsic/minimum value)
D1.7-14,PARTLY,"Bare numerical topic with no figures; intrinsic value, time value, dilution factor, upper bound, and gearing formulas are covered, but Black-Scholes formula is missing.",D1.7f1 D1.7f2 D1.7f4 D1.7f5 D1.7f6,No figures given; Black-Scholes closed-form formula missing if a BS numerical is asked,,not given
D1.7-15,PARTLY,Warrant pricing under Black-Scholes scales call value by dilution factor q = N_s / (N_s + N_w). No figures given.,D1.7f3 D1.7f4,No numerical figures given and Black-Scholes closed-form formula missing from facts_1.csv,,not given
D1.7-16,GARBLED,"Cannot determine which average calculation is meant (no figures, no formula name, only 'warrants average calculation').",,No figures and unclear which warrant valuation 'average' calculation is asked,,not given
D1.7-17,PARTLY,Black-Scholes is used for European option valuation; inputs covered in D1.7f3 but formula omitted.,D1.7f3,"Exact Black-Scholes formula (C = S*N(d1) - K*e^(-rT)*N(d2), d1, d2) is missing from facts_1.csv",,yes
D1.7-18,YES,C — Options and warrants.,D1.7f3 D1.7f4,,,yes
D1.7-19,YES,Options and warrants (hybrid finance).,D1.7f3 D1.7f4,,,yes
D1.7-20,YES,"Intrinsic value per warrant = max(150 - 110, 0) = Rs 40; total = 500 x 40 = Rs 20,000. Double-check: (500 x 150) - (500 x 110) = 75,000 - 55,000 = Rs 20,000.",D1.7f1,,,yes
D1.7-21,YES,Black-Scholes model.,D1.7f3,,,yes
D1.11-5,YES,Option C — hybrid of subordinated debt and equity financing (with equity kicker).,D1.11f1,,,yes
D1.11-6,YES,Option A — debt financing subordinated to senior debt but senior to equity.,D1.11f1,,,yes
D1.11-7,YES,"Subordinate to senior debt, senior to equity; used for growth/expansion, LBOs, acquisitions.",D1.11f1 D1.11f3,,,yes
```

