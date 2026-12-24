# CAIIB BRBL_GAPS_A3 — Round 1 Second-Examiner Gap Audit

## Summary
- **Total questions audited:** 6 (`A2.6-12` to `A7.4-1`)
- **Verdicts:** `YES`: 6 | `PARTLY`: 0 | `NO`: 0 | `GARBLED`: 0
- **Printed answer check (`printed_answer_ok`):** `yes`: 4 | `no`: 0 | `partly`: 1 (`A6.7-3`) | `n/a`: 1 (`A6.7-7`)
- **Printed answers found wrong:** None (`A6.7-3` is partly accurate — cites old Owned Fund base and outdated NBFC-UL/ML IFC limits)
- **Weakest sub-topics:** None (0 gaps remaining across all 6 questions; all previously missing statutory/RBI rules are now present in `facts_1.csv`).
- **New facts added:** 0

## Audit CSV
```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
A2.6-12,YES,"Tenure depends on director category: under Companies Act, 2013 s. 149(10)-(11), an independent director serves up to 5 consecutive years per term for a maximum of 2 consecutive terms (10 years total) with a 3-year cooling-off period (A2.6f17); under BR Act s. 10A(2A), commercial bank NEDs have an 8-year cap (A2.6f17 trap); PVB MD&CEO/WTD max overall tenure is 15 years (single term up to 5 years u/s 10B(2), A2.6f1/A2.6f4; RBI vacancy appointment u/s 10BB up to 3 years, A2.6f2/A2.6f6).",A2.6f17 A2.6f1 A2.6f4 A2.6f2 A2.6f6,,,yes
A3.2-31,YES,"Option A is false: under s. 226(3) of the Income-tax Act, 1961 (recovery provisions continue under the Income-tax Act, 2025 eff. 1 Apr 2026), an Income Tax Attachment Order attaches both existing balances AND money that may subsequently become due (A3.2f26). Option B is true (IT Attachment Order takes priority over a civil court Garnishee Order received simultaneously, A3.2f34); Option C (joint holders' shares presumed equal) and Option D (non-compliant bank deemed assessee in default) are also true (A3.2f26).",A3.2f26 A3.2f34,,,yes
A3.2-32,YES,"Option C is false: a minor cannot open a current account or be granted an overdraft/loan (A3.2f35). Options A, B, and D are true: savings/term deposit accounts may be opened via a natural/legal guardian at any age, or independently from an age >= 10 fixed by the bank, and the account must never be overdrawn (A3.2f27, A3.2f29, A3.2f35).",A3.2f27 A3.2f29 A3.2f35,,,yes
A6.7-3,YES,"Under RBI (NBFC – Concentration Risk Management) Directions, 2025 (updated 25 Aug 2026), eligible capital base is Tier 1 capital (NOT Owned Funds): NBFC-ML (non-IFC) = 25% single / 40% group (A6.7f2, A6.7f7); NBFC-ML (IFC) = 30% single / 50% group (A6.7f11); NBFC-UL (non-IFC) = 20% single (+5% Board / +5% infra, capped 25%) and 25% group (+10% infra) (A6.7f7); NBFC-UL (IFC) = 25% single (+5% Board) and 45% group of connected counterparties (raised from 35% by 24 June 2026 Third Amendment Directions, A6.7f11; note A6.7f7 still states pre-June 2026 35%). Printed answer is only partly right (uses outdated Owned Funds base and old limits).",A6.7f2 A6.7f7 A6.7f11,,,partly
A6.7-7,YES,"Bare topic ('Question on exposure norms of NBFCs') is fully covered: Tier 1 capital base; NBFC-ML concentration limits (25%/40% non-IFC; 30%/50% IFC); NBFC-UL LEF limits (non-IFC 20%/25% with Board/infra add-ons capped 25% single; IFC 25% single +5% Board / 45% group w.e.f. 24 June 2026, old 35%); Sensitive Sector Exposure (SSE) separate Board-approved internal limits for capital market and CRE with land-acquisition sub-limit; and Rs 1 crore/borrower IPO financing ceiling.",A6.7f2 A6.7f4 A6.7f7 A6.7f11 A6.7f12,,,n/a
A7.4-1,YES,"Option A (Statements 1 and 2 are true): corporatization/demutualization of stock exchanges improved governance and investor protection (A7.4f6), and growth of collateralised repo/TREP markets diverted borrowing volumes away from the uncollateralised call money market (shrinking call money share from 10% in Jan 2019 to 2% in Dec 2024; A7.4f7). Statements 3 and 4 are false: G-Secs are actively traded in secondary markets (NDS-OM/CCIL), and FRBM Act s. 5(2) barred RBI primary G-Sec auction participation w.e.f. 1 Apr 2006 (A7.4f6).",A7.4f4 A7.4f6 A7.4f7,,,yes
```

## New Facts CSV
```csv
syllabus_id,point,kind,source,quote,other_version,trap
```
