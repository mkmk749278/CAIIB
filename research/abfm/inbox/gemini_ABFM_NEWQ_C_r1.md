# ABFM_NEWQ_C r1 — Fact-Sheet Stress Test Results (Module C)

**Date:** 24 Dec 2026 (IST)
**Questions file saved privately to Drive:** `_gemini/handoff/ABFM_RESEARCH/newq/questions_C.csv` (113 new questions across all 50 official Module C sub-topics: 3 each for the 13 sub-topics returning in 5+ cycles, 2 each for the remaining 37 sub-topics; omitted from this public answer file as instructed).

## Input Files Confirmed

- `facts_C_1.csv`: **192 rows** confirmed (`C1.1f1` to `C4.2f3`)
- `facts_C_2.csv`: **168 rows** confirmed (`C4.2f4` to `C5.11f8`)
- `facts_C_3.csv`: **75 rows** confirmed (`C5.12f1` to `C6.7f8`)
- `examiner_pattern.md`: **2,179 rows** across 7 recall files (`2,077` dated across 8 cycles + `102` unknown) confirmed.

## Counts per Unit (Module C)

| Unit | Questions | Decided by Facts | Gaps |
| :---- | ----: | ----: | ----: |
| C1 | 15 | 12 | 3 |
| C2 | 13 | 13 | 0 |
| C3 | 15 | 15 | 0 |
| C4 | 25 | 23 | 2 |
| C5 | 31 | 30 | 1 |
| C6 | 14 | 11 | 3 |
| **Total** | **113** | **104** | **9** |

*(Note: 9 questions hit a missing fact across 9 distinct missing-fact rows below; 2 questions in C1.2 hit the same contingent-liability gap, and 1 question in C6.7 hit two distinct FEMA OI gaps.)*

## Missing Facts (Gaps Found)

```
syllabus_id,point,source,quote,other,trap
C1.2,"Under the Adjusted Book Value Approach, unrecorded off-balance-sheet contingent liabilities (such as pending tax, litigation, or environmental claims) must be estimated and deducted from adjusted asset value to arrive at Adjusted Book Value of Equity.",source needed,,Applies to both going-concern NAV and liquidation value calculations.,Subtracting only recorded balance-sheet liabilities while ignoring material off-balance-sheet contingent claims.
C1.4,"Listed comparable-company trading multiples reflect minority (non-controlling) marketable shares; therefore, valuing a 100% controlling stake in an unlisted company requires adding a Control Premium (not a Minority Discount) and adjusting for lack of marketability (DLOM).",source needed,,"Precedent M&A multiples already embed control premiums, so do not add a second control premium on top of deal multiples.",Applying a minority discount on top of listed trading multiples when valuing a controlling stake.
C4.1,"Under Ind AS 38 (Intangible Assets), internally generated goodwill and internally generated brands, mastheads, publishing titles, and customer lists cannot be recognised as intangible assets on the balance sheet (whereas brands acquired in a business combination can be recognised at fair value).",https://live.icai.org/bos/vcc/pdf/17032022_CA__Alok_Garg_Ind_AS_38_Intangible_Assets_1647842763.pdf,Internally generated goodwill shall not be recognised as an Intangible Asset,Consistent with Ind AS 103 Purchase Price Allocation for acquired intangibles.,Treating internally built brand value as a recognised balance-sheet asset under Ind AS 38.
C4.7,"Under Section 53(1) of the Insolvency and Bankruptcy Code, 2016 (liquidation waterfall), equity shareholders or partners rank last—clause (h)—behind insolvency resolution costs, secured creditors/workmen dues, employees, unsecured financial creditors, government dues, remaining debts, and preference shareholders.",Drive: CAIIB/BRBL/_law/ibc_2016_upto_12-08-2021.txt (s. 53(1)(h)),"preference shareholders, if any; and (h) equity shareholders or partners, as the case may be.",Explains why distressed equity often has zero intrinsic liquidation recovery despite positive option time value.,Placing equity shareholders ahead of operational creditors or preference shareholders in liquidation.
C5.4,"In an all-cash acquisition, acquirer shareholders bear 100% of the risk if projected synergies fail to materialise (target shareholders receive a fixed cash payout); in a stock-for-stock deal, target shareholders become co-owners and share proportionally in both synergy upside and failure risk.",source needed,,Key strategic driver of cash-vs-stock choice alongside valuation signaling.,Assuming synergy-failure risk is shared equally in a cash deal.
C6.2,"Under the Competition (Amendment) Act, 2023 (effective September 2024), CCI's overall statutory timeline for assessing combinations was reduced from 210 days to 150 days, with a 30-day limit to form a prima facie opinion failing which the combination is deemed approved.",https://www.cci.gov.in/images/publications_fairplay/en/fp-50-61124315pm-final-online-compressed1730891120.pdf,reduction in the overall timeline for assessment of combinations from 210 to 150 days,"Also introduced the Automatic Approval (Green Channel) route for combinations with zero horizontal, vertical, or complementary overlap.","old: 210-day combination review timeline under unamended Competition Act, 2002."
C6.6,"Stapled Financing is a pre-arranged acquisition debt package offered by the seller's investment bank to prospective bidders during an M&A auction, designed to speed up bidding and set a financing floor (though buyers are not obligated to use it).",source needed,,Complements Asset-Based Lending (ABL) and Seller Notes in deal financing.,Confusing Stapled Financing (pre-arranged by seller's bank) with Seller Financing/Seller Note (credit extended directly by the seller).
C6.7,"Under RBI's Foreign Exchange Management (Overseas Investment) Directions, 2022 (Para 5), any financial commitment by an Indian entity exceeding USD 1 billion (or its equivalent) in a financial year requires prior RBI approval even if total financial commitment is within the 400% net-worth automatic-route limit.",https://m.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12381,exceeding USD 1 (one) billion (or its equivalent) in a financial year shall require prior approval of the Reserve Bank,Applies on top of the 400% net-worth automatic-route ceiling.,Assuming any outbound acquisition within 400% of net worth qualifies automatically regardless of USD 1 billion annual size.
C6.7,"Under the Foreign Exchange Management (Overseas Investment) Rules, 2022, Overseas Direct Investment (ODI) covers acquisition of unlisted equity capital of a foreign entity, subscription to MoA, investment in 10% or more of paid-up equity capital of a listed foreign entity, or investment with control where stake is less than 10% of a listed foreign entity.",source needed,,Investments below 10% in a listed foreign entity without control are classified as Overseas Portfolio Investment (OPI).,Treating a 5% stake in an unlisted foreign company as OPI—any equity stake in an unlisted foreign entity is ODI.
```

## Facts That Look Wrong, Misplaced, or Need Tightening

`fid | what looks wrong | source`

- `C3.4f10` | Completely off-topic/misplaced fact (`Xerox PARC innovation-vs-commercialization gap`) inside `C3.4` (*Choosing the right multiples*), and sourced to a non-primary blog (`shortboardbusiness.com/xerox`) rather than a primary valuation text. Remove or relocate out of Module C3. | `https://www.shortboardbusiness.com/xerox` (non-primary)
- `C4.1f9` | Duplicate of `C4.9f8` (both state the identical European non-dividend Black-Scholes call option formula `S N(d1) - K e^(-rt) N(d2)`). Factually accurate, but redundant across two sub-topics. | `facts_C_1.csv` / `facts_C_2.csv`
- `C5.1f9` | Factually accurate RBI Nov 2026 D-SIBs list (SBI Bucket 4 0.80%, HDFC Bucket 2 0.40%, ICICI Bucket 1 0.20%), but tangentially placed under `C5.1` (*Types of Transactions* in M&A) rather than banking regulation/capital. | `RBI Press Release 2026-2027/1547 dated Nov 23, 2026`
- `C6.4f2` | The `other` column notes a fresh 8-year carry-forward clock *subject to Finance Act 2025 / IT Act 2025 amendments restricting amalgamations from April 2025 to the residual 8-year period*. Recommend promoting this post-April 2025 residual-period rule into the main `point` and `trap` columns so learners do not apply the superseded fresh 8-year reset to 2026–27 amalgamations. | `Drive: CAIIB/ABFM/_law/income_tax_act_2025_part.txt (s. 116)`
