# A03 · c4 changes (Module A exam test v1, 2026-12-06)

Source of the list: `research/bfm/tests/module_A/results_v1.md` ("Points to settle": rounding).

| Point | Source read (2026-12-06) | Change |
|---|---|---|
| Rounding: course rounds rates to 4 decimals; what does FEDAI say? | FEDAI Rules 10th ed., updated 20 Aug 2026, Rule 5.8 "Rounding off Rupee equivalent of the foreign currency": "Settlement of all merchant transactions may be effected by rounding off rupee amount or in actual paise, as per the banks own policy." https://fedai.org.in/UploadPopupPageFiles/FEDAI_Rules_10th_Edition_20Aug2026.pdf. Whole text searched: no "0.0025", no decimal count for rates | Rule 5.8 is about the **rupee amount**, not the rate. The test note's "0.0025 common" is **not** in the FEDAI Rules and was not confirmed in any primary text, so it is not stated as a fact: the card says rate steps (4 decimals, or e.g. 0.0025) are bank practice, not a FEDAI rule. Cue only: a second note on N021a's card; fact row 14 added |

No spoken change (1,525 words); voice page rebuilt, identical (1 part, 8,686 chars). `tools/check/fx_merchant_rates.py`
re-run, sums unchanged.
