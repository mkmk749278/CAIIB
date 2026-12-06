# A15b · c4 changes

Two c4 passes. The first (2026-12-02, IIBF-book check, `research/bfm/depth/book_check_A7.md` S2) put the old
"WTPS 90–95 %" on the ECIB trap card, cue only; it stays as it is. The second (2026-12-06) comes from the Module A exam
test v1 (`research/bfm/tests/module_A/results_v1.md`, Q87).

| Fix | Source read (2026-12-06) | Change |
|---|---|---|
| Q87: when does the bank's 6-month claim clock start? | ECGC WT-PC page https://main.ecgc.in/english/whole-turnover-packing-credit-wtpc/ and WT-PS page https://main.ecgc.in/english/?p=892: "filing of claim within 6 months of the Report of Default". WT-PS cover wording (https://main.ecgc.in/english/wp-content/themes/pcwebecgc/images/pcECGPagePDF/product_bonds/ECIB-WTPS%20BOND%20UPDATED.pdf): proviso (d) "within six months from the date of filing the Report of Default", cl. 12(c) "six months counted from the date of report of default", cl. 9 extra premium if extended. ECGC sales literature ECIB (PDF 14 Dec 2023; IN-PC (vi), WT-PC (ix)): "within 6 months from the date the Report of Default is required to be filed" | The current pages and the binding cover wording count from the Report of Default; only the 2023 booklet counts from its due date. N042 now says "files its claim within six months of the Report of Default"; card "claim within 6 months of the Report of Default (ECGC may extend in writing)"; fact row 40 rewritten with URLs, the booklet's wording kept as a note (if the report is filed on its last day, both give the same date). Row 34 (report timing) and row 35 (claim lost if not filed within 6 months of the default report) were already right |
| Practice | — | Q17 option (d) reworded to "the claim filed more than 6 months after the Report of Default" (still a claim-defeating option; key (c) unchanged); Q15 unaffected |

Spoken words unchanged (1,842; N042 is still 20 words); 14.5 min. Voice page rebuilt: part 1 9,621 chars, part 2 1,495
chars; no cue text in spoken lines. `tools/check/ecgc_claims.py` re-run: All OK (it does not test the claim clock). The
voice page artifact link in the header is the old page: re-publish before voicing.
