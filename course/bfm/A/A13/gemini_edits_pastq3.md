repo: CAIIB id: A13 rows: 20 covered_before: 14 partly_before: 5 missing_before: 0 outdated: 0 mismapped: 1 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

1. Row 1 (2026-06, meaning of retirement of an import bill): COVERED — N024a defines retiring the bill; tightened to make "against import documents" explicit.
2. Row 2 (2023-12, max period of trade credit for raw materials / non-capital goods): COVERED — N052 teaches "one year or operating cycle, whichever is less"; video's "360 days" answer is flagged under Facts to check.
3. Row 3 (2023-12, max period of buyer's credit from shipment date for non-capital goods): COVERED — N051–N052 cover shipment-date start and "1 year or operating cycle, whichever is less".
4. Row 4 (2023-12 S1, Buyer's Credit): COVERED — N047a, N049–N057 cover definition, recognised lenders, tenure, limits, cost ceiling, and security.
5. Row 5 (2026-06, cross rates & merchant rates case study — retire USD 100,000 import bill): PARTLY — N027–N034 teach sequential TT + bill selling margins for import bill retirement, but lacked a full multi-step branch case and trap notes (cross-rate chain rule and Nostro belong to earlier forex lessons).
6. Row 6 (2025-12 S3, Trade credit): COVERED — N046–N059 cover trade credit end to end.
7. Row 7 (2024-07 S1, case study on crystallisation of overdue export/import bill): PARTLY — N035–N041 cover import crystallisation basics, but lacked a fresh multi-step branch case with rate derivation and the FEDAI 5.4(iii) forward-delivery rule (retirement or crystallisation, whichever is earlier).
8. Row 8 (2026-06 S1, applicable forex rate for retirement of an import bill): COVERED — N025–N026, N043–N043a, N071–N072 teach bill selling rate.
9. Row 9 (2026-06 S2, EDPMS functions — BRC, Bill of Lading reporting, export advance remittance): MISMAPPED → A11 — EDPMS functions belong to export rules in A11; no line added in A13.
10. Row 10 (2026-06 S1, forex rate applied by bank on retirement of an import bill): COVERED — N025–N026 teach bill selling rate.
11. Row 11 (2026-06, meaning of retirement of an import bill): COVERED — N024a defines retiring an import bill (duplicate recall of Row 1).
12. Row 12 (2026-06 S1, 3–4 without-option forex numericals to 4 decimals including import bill retirement): PARTLY — N027–N034 show 4-decimal bill selling math, but lacked an explicit without-option 4-decimal precision warning and a no-options numerical drill.
13. Row 13 (2025-12, document serving as evidence of physical import of goods): COVERED — N062, N069–N069a teach Bill of Entry.
14. Row 14 (2023-12 S1, Buyer's Credit and Supplier's Credit): COVERED — N046–N059 cover both forms.
15. Row 15 (2023-12 S1, Supplier's Credit): COVERED — N047, N049, N051–N054 cover supplier's credit; Form TC reporting (>180 days) added for completeness.
16. Row 16 (2024-07 S2, Trade Credit amount limit under the automatic route): PARTLY — N053 gave USD 50 million / USD 150 million limits but omitted "under the automatic route" and "oil and gas refining and marketing".
17. Row 17 (2024-07 S2, 5-mark case study on Trade Credit — Buyer's and Supplier's Credit): PARTLY — rules were taught individually without an integrated multi-step Trade Credit case study covering limits, tenure, all-in-cost ceiling, currency switch ban, and LOU/LOC ban.
18. Row 18 (2024-07 S3, max trade credit limit for oil/aviation vs other sectors): COVERED — N053 teaches USD 150 million vs USD 50 million.
19. Row 19 (2025-12, document serving as primary legal evidence that imported goods entered India): COVERED — N062 teaches Bill of Entry.
20. Row 20 (2025-12 S3, Trade Credit): COVERED — N046–N059 cover trade credit.

```
N024a | The bank pays abroad; the hospital pays the bank against the import documents. That's retiring the bill.
N034 + | Both the meaning of retiring an import bill and four-decimal bill-selling calculations without options came up in June 2026.
N034 + | With no options to eliminate, two traps cost marks: picking the lower buying rate instead of the higher selling rate, and adding the two margins together instead of multiplying one after the other.
N034 + | Keep the full display after the T-T selling margin, apply the bill selling margin next, and round to four decimals only at the end.
N038 + | One more rule if the importer booked a forward contract: its delivery date is the date of retirement or crystallisation, whichever comes earlier.
N052a + | One sector exception: for shipyards and shipbuilders, non-capital goods trade credit can run up to three years.
N052a + | Non-capital goods tenure and buyer's versus supplier's credit showed up in December 2023.
N052a + | The trap in the options: one year or the operating cycle, whichever is less. Never whichever is more, and never a flat three hundred and sixty days.
N053 | How much, per import transaction, under the automatic route? Fifty million dollars. A hundred and fifty million for oil and gas refining and marketing, airline and shipping companies.
N056a + | Two working rules often paired with trade credit. First, banks report trade credit monthly in Form T-C, by the tenth of the next month, including suppliers' credit beyond one hundred and eighty days.
N056a + | Second, on currency change: foreign-currency trade credit can be switched to another foreign currency or to rupees, but rupee trade credit cannot be converted into foreign currency.
N057 + | Trade credit ran as a five-mark case in July 2024. So, a branch case through all four checks.
N057 + | An auto-parts maker in Pune, a South Bank customer, imports special steel sheets worth twelve million dollars, with a one-hundred-and-fifty-day operating cycle, plus a robotic press worth forty-five million dollars.
N057 + | A Tokyo bank offers dollar buyer's credit at a six-month benchmark of four point five per cent plus a spread of three point two, and asks South Bank for a Letter of Comfort. Another lender offers rupee trade credit at the matching G-sec yield of six point eight per cent plus two point two five, with an option to switch into dollars later.
N057 + | Check one: from the shipment date, what is the maximum permissible tenure for the steel sheets and for the robotic press? [hold 8s]
N057 + | Steel sheets are raw materials, so one hundred and fifty days, the lesser of one year and the operating cycle. The press is a capital good: up to three years.
N057 + | Check two: does the forty-five-million-dollar press fit the automatic-route limit? [hold 5s]
N057 + | Yes. Outside oil and gas, airlines and shipping, the cap is fifty million dollars per import transaction.
N057 + | Check three: test the all-in-cost ceiling on both offers. [hold 10s]
N057 + | Dollar credit: benchmark plus three hundred basis points, so the cap is seven point five per cent. Tokyo's seven point seven breaches it: not permitted. Rupee credit: G-sec plus two hundred and fifty, so nine point three. The offer at nine point zero five is within it.
N057 + | Check four: can the Indian branch issue a Letter of Comfort, and can the rupee trade credit be converted into dollars later? [hold 6s]
N057 + | No to both. Letters of Undertaking and Comfort are not allowed for trade credit, only a bank guarantee. And rupee trade credit cannot be converted into foreign currency.
N062 + | The bill of entry as the evidence that goods actually entered India came up twice in December 2025.
N062 + | Don't confuse it with the bill of lading. The bill of lading is the shipping line's receipt for the goods; the bill of entry is the importer's declaration to Customs.
N070 + | Before we wrap up, seven past-exam questions, fresh numbers, mixed formats.
N070 + | One, definition. In foreign trade finance, what does retiring an import bill mean? [hold 5s]
N070 + | Payment made by the importer to the bank against the import documents.
N070 + | Two, statement check. Consider three statements on trade credit. One: the automatic-route limit for oil and gas refining, airline, and shipping companies is 150 million dollars per import. Two: rupee trade credit can be freely converted into US dollars. Three: an Indian bank may issue a Letter of Comfort for buyer's credit. Which statement or statements are correct? [hold 8s]
N070 + | Only statement one. Rupee trade credit cannot be converted into foreign currency, and Letters of Comfort are not permitted.
N070 + | Three, pick the one that is NOT true about import proof and I-D-P-M-S. A: Bill of Entry is the primary evidence of physical import of goods. B: At an E-D-I port, Customs sends Bill of Entry data directly to I-D-P-M-S. C: At a non-E-D-I port, the bank enters import details within five working days. D: Resident individuals importing services above ten lakh rupees must be entered in I-D-P-M-S. [hold 8s]
N070 + | D is not true. Imported services above ten lakh rupees are entered in I-D-P-M-S only for business importers other than resident individuals.
N070 + | Four, no options, four decimals. An importer retires a forty-thousand-dollar sight bill with no forward cover. Interbank is eighty-four point five zero, eighty-four point five five; T-T selling margin zero point one five per cent; bill selling margin zero point two zero per cent. The bill selling rate, and the rupees payable? [hold 12s]
N070 + | Eighty-four point eight four six two. From the selling side, eighty-four point five five, times one point zero zero one five, times one point zero zero two. Times forty thousand: thirty-three lakh ninety-three thousand eight hundred and forty-eight rupees.
N070 + | Five, short scenario. A pharma firm imports chemical raw materials on supplier's credit, with a two-hundred-and-ten-day operating cycle. What is the maximum permissible trade credit period from the date of shipment? [hold 6s]
N070 + | Two hundred and ten days: one year or the operating cycle, whichever is less.
N070 + | Six, no-options numerical. An airline raises a dollar buyer's credit where the six-month benchmark is four point eight five per cent. The maximum all-in cost? [hold 6s]
N070 + | Seven point eight five per cent: benchmark plus three hundred basis points.
N070 + | Seven, branch trap. An importer holds a forward contract at eighty-six point one zero for a sight L-C bill, and fails to pay on the bank's crystallisation day, when bill selling is eighty-six point eight and T-T selling eighty-six point six five. Which rate applies? [hold 6s]
N070 + | Eighty-six point one zero, the forward rate. The forward delivers on retirement or crystallisation, whichever is earlier, and an import bill never flips to T-T selling.
```

## Facts to add

None — every added rule, limit, reporting deadline, and currency-conversion rule is verified in `A13_facts.md` ([F16], [F18], [F19], [F20], [F21], [F22], [F23], [F24]).

## Facts to check

- Row 2 (`2023-12`, video claimed answer `"360 days"`): Incorrect. Per RBI Master Direction – ECB, Trade Credits and Structured Obligations (Part II para 14(v), `A13_facts.md` [F18]), the maximum period for non-capital goods trade credit is **up to 1 year or the operating cycle, whichever is less** (and up to 3 years for shipyards/shipbuilders), not a flat 360 days.
- Row 5 (`2026-06`, blog claimed answer `"importer pays Rs 85,54,863"`): Minor rounding discrepancy. `85.25 × 1.0015 × 1.0020 = 85.54863075`; multiplying USD 100,000 by the unrounded figure gives ₹85,54,863.08, whereas rounding the bill selling rate to 4 decimals first (`85.5486`) gives ₹85,54,860.

## Numbers checked

- Existing N027–N032: `85.82 × 1.0012 = 85.922984`; `× 1.0015 = 86.051868476 → 86.0519` (additive trap `85.82 × 1.0027 = 86.0517`); `50,000 × 86.0519 = ₹43,02,595`.
- Existing N033–N034: `85.92 × 1.0012 × 1.0015 = 86.152138656 → 86.1521`; `20,000 × 86.1521 = ₹17,23,042`.
- Existing N040–N041: `43,02,595 × 0.1095 × 30 / 365 = ₹38,723.355 → ₹38,723.36`; total = `₹43,41,318.36`.
- Existing N079 homework: `50,000 × 86.20 = ₹43,10,000`; `43,10,000 × 0.1095 × 30 / 365 = ₹38,790.00`; total = `₹43,48,790.00`.
- New Case Study 1 (after N042): `86.44 × 1.0010 = 86.52644`; `× 1.0015 = 86.65622966 → 86.6562` (additive trap `86.44 × 1.0025 = 86.6561`); `80,000 × 86.6562 = ₹69,32,496`; `69,32,496 × 0.115 × 30 / 365 = ₹65,526.332... → ₹65,526.33`; total = `₹69,98,022.33`.
- New Case Study 2 (after N057): FCY cap `4.50 + 3.00 = 7.50%` vs offered `4.50 + 3.20 = 7.70%` (breaches); INR cap `6.80 + 2.50 = 9.30%` vs offered `6.80 + 2.25 = 9.05%` (within limit).
- New Past-exam round Q4 (after N070): `84.55 × 1.0015 = 84.676825`; `× 1.0020 = 84.84617865 → 84.8462` (additive trap `84.55 × 1.0035 = 84.8459`); `40,000 × 84.8462 = ₹33,93,848`.
- New Past-exam round Q6 (after N070): `4.85 + 3.00 = 7.85%`.
