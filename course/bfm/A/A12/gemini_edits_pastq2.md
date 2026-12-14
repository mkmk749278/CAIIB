repo: CAIIB id: A12 rows: 30 covered_before: 9 partly_before: 10 missing_before: 2 outdated: 0 mismapped: 9 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

- Row 1 (2025-12, crystallisation rate/amount from two-way spot 83.10/83.20 + 0.25% margin): PARTLY — N042 teaches TT selling for crystallisation, but does not derive TT selling from a two-way spot quote plus selling margin; filled after N042 and drilled in N053b and N064.
- Row 2 (2025-12, USD 150,000 export proceeds arriving after performance guarantee default): MISSING — not covered in A12; filled after N052a (`[FACT?]`) and drilled in N064.
- Row 3 (2025-12 Shift 2, usance bill crystallisation): COVERED — N033–N047 teach usance bill overdue trigger, policy day, TT selling rate, and overdue interest.
- Row 4 (2025-06, export-import discounting case study): COVERED — export bill discounting case is taught in N009–N032 (import bill settlement belongs to the next lesson).
- Row 5 (2023-06 Shift 1, Export Documentary Bills Purchased / EDBP case study): PARTLY — sight bill purchase is taught in N009 and N026–N028, but the exam acronym EDBP and rate derivation from a two-way quote are missing; filled after N009 and N015b.
- Row 6 (2023-06, export bill case study with cash/ready rate addition): PARTLY — N015–N015b add forward premium to spot buying, but do not clarify the exam's "ready rate" wording or two-way quote selection; filled after N015b.
- Row 7 (unknown, malformed duplicate of Row 12: USD 5 lakh export bill buying rate rounded to 0.0025): PARTLY — formula taught in N015–N015b, but rounding to nearest 0.0025 is missing; filled after N015b (`[FACT?]`).
- Row 8 (2025-12, crystallised INR amount on USD 1,00,000 from spot 83.10/83.20 + 0.25% margin = Rs 83,40,800): PARTLY — N042–N043 teach crystallisation amount, but not building TT selling from a two-way quote and margin; filled after N042 and N053b.
- Row 9 (2025-12, actions when USD 1,50,000 export proceeds arrive after performance guarantee default): MISSING — duplicate of Row 2; filled after N052a (`[FACT?]`) and drilled in N064.
- Row 10 (2025-06, primary benefit of export bill discounting): COVERED — N010 states the bank pays the exporter immediately and collects from the buyer later; reinforced with "immediate liquidity" phrasing after N009.
- Row 11 (2025, demand export bill buying rate from spot 85.36 and 0.10% margin = 85.2750): PARTLY — N026 gives a sight rate directly without stating that demand bills add no forward premium and round to 0.0025; filled after N015b (`[FACT?]`) and drilled in N064.
- Row 12 (unknown, USD 5,00,000 export bill buying rate from spot 68.14, premium 0.45, margin 0.15%, rounded to 0.0025): PARTLY — formula in N015–N015b, rounding to nearest 0.0025 missing; filled after N015b (`[FACT?]`) and drilled in N064.
- Row 13 (unknown, 60-day export bill with spot 83.20 + 60-day premium 0.20 = 83.40): COVERED — N015–N015b teach spot buying plus completed-month forward premium.
- Row 14 (2024-07, liquidity risk from crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 15 (2024-07, risk from crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 16 (2023-06 Shift 1, case study on EDPMS / EDBP): PARTLY — N052a mentions EDPMS and N026–N028 cover sight purchase, but neither acronym is expanded nor is rupee-resource extinguishment while EDPMS remains open explained; filled after N009 and N052a.
- Row 17 (2023-12 Shift 1, forward buying rate for export bill from two-way spot 82.45/50, premium, and margin): PARTLY — N015 gives a one-way spot buying rate rather than selecting the buying side from a two-way quote; filled after N015b and N053b.
- Row 18 (2023-12 Shift 2, case studies on CRAR, CET1, and Export Bills): COVERED — export bills case study is covered in N009–N053b (CRAR and CET1 belong to Module B).
- Row 19 (2024-07 Shift 1, liquidity risk from crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 20 (2024-07 Shift 1, case study on crystallisation of export bills): COVERED — N033–N053b cover export bill crystallisation in full.
- Row 21 (2024-07 Shift 2, five-mark case study on Export Bill Discounting / EBD): PARTLY — discounting is taught in N009–N032, but the EBD abbreviation and a standalone multi-step two-way-quote case study are missing; filled after N009 and N053b.
- Row 22 (2024-07 Shift 2, liquidity risk involving crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 23 (2024-07, liquidity risk triggered by crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 24 (2024-07, risk from crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 25 (2024-07 Shift 1, risk caused by crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 26 (2024-07 Shift 1, risk of crystallisation of contingent liabilities → Call risk): MISMAPPED → Module B (Liquidity Risk).
- Row 27 (2024-07 Shift 1, case study on crystallisation of bills and provisioning): COVERED — export bill crystallisation is covered in N033–N053b (provisioning belongs to Module D).
- Row 28 (2024-07 Shift 3, case study on export bills): COVERED — N009–N053b cover export bill discounting and crystallisation.
- Row 29 (2024-07 Shift 1, case study on crystallisation of bills): COVERED — N033–N053b cover export bill crystallisation.
- Row 30 (2024-12, multi-statement question on reputation risk): MISMAPPED → Module B (Reputation Risk).

```
N009 + | In exam papers, a sight bill purchase is often shortened to E-D-B-P, Export Documentary Bills Purchased, and a usance bill discount to E-B-D, Export Bill Discounting.
N009 + | Both give the exporter money now, before the overseas buyer pays. Five-mark cases on export bill rates and discounting have come up in June 2023, December 2023 and June 2025.
N015b + | Watch how the examiner frames these rate sums. You are usually given a two-way interbank quote, such as eighty-four seventy slash eighty-four eighty, and a percentage exchange margin.
N015b + | Because the bank is buying dollars from the exporter, always pick the lower, buying side of the quote, and subtract the exchange margin rather than adding it.
N015b + | For a demand or sight bill there is no forward premium: spot buying minus the margin. For a usance bill, add the premium for the completed months first. Some papers loosely call that the ready rate plus premium.
N015b + | And if the question asks for it, round the rate to the nearest zero point zero zero two five.
N024 + | Under R-B-I directions, post-shipment credit on a usance bill cannot exceed three hundred and sixty-five days from the date of shipment, including the normal transit period and any grace period.
N030 + | Besides refunding interest for the unexpired days, on early realisation the bank also pays or recovers the notional swap cost, just as on early delivery of a forward contract.
N038a + | What if the buyer's country faces externalisation problems and cannot remit dollars? Under F-E-D-A-I rules, the bill is still crystallised as per the bank's policy, even if a local-currency payment advice has arrived.
N042 + | Crystallisation cases came up in July 2024, and December 2025 asked the rate from a two-way spot quote and a selling margin.
N042 + | The favourite trap is the side of the counter. On crystallisation day the bank sells dollars to the exporter, so pick the higher, selling side, and add the margin.
N049a + | Contrast this with a bill sent purely for collection, where the bank made no advance. Because nothing was paid up front, nothing is crystallised; the bank simply converts the proceeds at T-T buying, or the contract rate, only after the funds credit its Nostro account.
N052a + | E-D-P-M-S stands for Export Data Processing and Monitoring System. Under R-B-I rules, an exporter may extinguish an overdue rupee post-shipment advance from her own rupee resources to stop interest, yet the E-D-P-M-S entry stays open until actual foreign-exchange proceeds are realised.
N052a + | One more branch situation from December 2025: export proceeds arrive after the same customer has defaulted on a performance guarantee the bank issued.
N052a + | The proceeds first realise her export bill, so its E-D-P-M-S entry can close. What she owes the bank on the invoked guarantee, the bank can then recover from those funds under its right of set-off, and it credits her the balance.
N053b + | Now a full branch case in today's style, where you derive every middle number yourself.
N053b + | A Pune engineering exporter hands South Bank's Pune branch a sixty-day after-sight bill for two hundred thousand US dollars on the first of April, not under an L-C and with no forward cover.
N053b + | Interbank spot is eighty-four point seven zero slash eighty-four point eight zero. Two-month forward premium is thirty paise, or zero point three zero. Bank exchange margin is zero point two zero per cent for buying, and zero point two five per cent for selling.
N053b + | Post-shipment interest is seven point three per cent a year on a three-sixty-five-day year, normal transit period is twenty-five days, and overdue interest is ten point nine five per cent.
N053b + | Step one: the bill buying rate and the rupee value. Side of the counter: the bank receives dollars, so it buys. Eighty-four point seven zero, plus the thirty paise premium, is eighty-five. Less zero point two per cent: eighty-five, times zero point nine nine eight, equals. Then times two hundred thousand. [hold 10s]
N053b + | Eighty-four point eight three, exactly. Rupee value: one crore sixty-nine lakh sixty-six thousand.
N053b + | Step two: find the upfront interest and net credit. Sixty days after sight plus twenty-five days normal transit period is eighty-five days. One crore sixty-nine lakh sixty-six thousand, times seven point three, percent, times eighty-five, divided by three sixty-five, equals. Subtract it from the rupee value. [hold 10s]
N053b + | Interest: two lakh eighty-eight thousand four hundred and twenty-two rupees. Net credit: one crore sixty-six lakh seventy-seven thousand five hundred and seventy-eight.
N053b + | Now the bill goes unpaid on its notional due date. Under bank policy, you crystallise it thirty days later, when interbank spot is eighty-five point nine zero slash eighty-six point zero zero.
N053b + | Step three: derive the crystallisation rate and her rupee debt. The counter again: dollars never came, so the bank sells dollars to her. Selling side, eighty-six, plus zero point two five per cent: eighty-six, times one point zero zero two five, equals. Then times two hundred thousand. [hold 10s]
N053b + | T-T selling, eighty-six point two one five. Her crystallised rupee debt: one crore seventy-two lakh forty-three thousand.
N053b + | Step four: find her exchange loss and the thirty-day overdue interest payable on crystallisation day. Subtract the original advance from the crystallised debt, and run ten point nine five per cent for thirty days on the original advance of one crore sixty-nine lakh sixty-six thousand. One crore sixty-nine lakh sixty-six thousand, times ten point nine five, percent, times thirty, divided by three sixty-five, equals. [hold 10s]
N053b + | Exchange loss: two lakh seventy-seven thousand. Overdue interest: one lakh fifty-two thousand six hundred and ninety-four. Total dues on crystallisation day: one crore seventy-three lakh ninety-five thousand six hundred and ninety-four rupees.
N064 + | Before our closing map, five past-exam questions with fresh numbers, mixed forms.
N064 + | Question one, no options: a demand export bill for fifty thousand US dollars arrives when interbank spot is eighty-three point four zero slash eighty-three point five zero and bank buying margin is zero point one zero per cent. Type the buying rate rounded to the nearest zero point zero zero two five. [hold 10s]
N064 + | Answer: eighty-three point three one seven five. A demand bill adds no forward premium; spot buying eighty-three point four zero less zero point one zero per cent gives eighty-three point three one six six, which rounds to eighty-three point three one seven five.
N064 + | Question two, no options: a negotiated export bill for eighty thousand US dollars remains unpaid and is crystallised when spot is eighty-four point nine zero slash eighty-five point zero zero and selling margin is zero point two five per cent. Type the crystallised rupee amount. [hold 10s]
N064 + | Answer: sixty-eight lakh seventeen thousand rupees. Crystallisation uses T-T selling, so take eighty-five point zero zero plus zero point two five per cent to get eighty-five point two one two five, times eighty thousand.
N064 + | Question three, statements one, two, and three. Statement one: export bill discounting gives the exporter immediate liquidity before the buyer pays. Statement two: a fixed-date usance bill requires adding twenty-five days of normal transit period. Statement three: paying off an overdue rupee export advance from the exporter's own rupee funds closes the E-D-P-M-S entry. Which statements are correct? [hold 8s]
N064 + | Answer: only statement one. Fixed-date bills need no transit period, and extinguishing a rupee advance from rupee resources still leaves E-D-P-M-S open until export proceeds are realised.
N064 + | Question four, pick the one that is NOT true about crystallisation. A: each bank sets its own published crystallisation policy. B: crystallisation converts the foreign-currency debt at T-T selling. C: bills sent purely for collection are crystallised on the thirtieth day if unpaid. D: proceeds arriving after crystallisation are converted at T-T buying. [hold 8s]
N064 + | Answer: C. Collection bills involve no bank advance, so nothing is crystallised.
N064 + | Question five, rate sum: a ninety-day export bill is presented when spot is eighty-two point six zero slash eighty-two point seven zero, three-month forward premium is forty paise, and exchange margin is zero point one five per cent. Find the buying rate rounded to the nearest zero point zero zero two five. [hold 10s]
N064 + | Answer: eighty-two point eight seven five zero. Spot buying eighty-two point six zero plus zero point four zero is eighty-three point zero zero; less zero point one five per cent gives eighty-two point eight seven five five, rounding to eighty-two point eight seven five zero.
```

## Facts to add

- **FEDAI rate rounding to nearest 0.0025**: Cross-reference FEDAI Rules (10th ed.) Rule 5.5 / A05 fact sheet in `A12_facts.md` confirming that merchant forex rates (including export bill buying rates) are quoted in multiples of 0.0025.
- **Adjusting incoming export proceeds against a defaulted performance guarantee** (Rows 2 and 9): Verify the exact FEMA / RBI Export of Goods and Services Master Direction or general banker's lien/set-off basis for adjusting incoming foreign-currency export proceeds against a customer's defaulted performance guarantee liability and crediting the balance to the exporter.

## Facts to check

- **Row 17 (`https://youtu.be/45OLE-Lb1T0 [6:12]`)**: Recall notes "Dec premium 35 bps" and "Margin 0.05", then computes `82.45 + 0.35 - 0.05 = 82.75`. Treating "35 bps" as `0.35` (35 paise) is a unit slip in the video; 35 bps is `0.35%` (or `0.0035` in 4-decimal points), whereas `0.35` is 35 paise.
- **Row 12 (`https://youtu.be/hOkQoSDphjI [32:02]`, duplicated in malformed Row 7)**: Final numerical answer was not spoken in the video; exact value is `(68.14 + 0.45) × (1 − 0.0015) = 68.487115`, which rounds to `68.4875` (nearest 0.0025).
- **Row 13 (`https://youtu.be/hOkQoSDphjI [60:29]`)**: Speaker refers to `spot 83.20 + 60-day forward premium 0.20 = 83.40` as the "ready rate"; in FEDAI usage, "ready" refers to cash/same-day or spot delivery, whereas spot plus forward premium is the forward/usance buying rate.

## Numbers checked

- **Existing A12 script (`A12_lines.txt`)**:
  - `N015b`: `(85.50 + 0.4375) × (1 − 0.0016) = 85.800000` → Rs 85.80.
  - `N017–N025b`: `100,000 × 85.80 = Rs 85,80,000`; upfront interest `85,80,000 × 7.3% × 85 / 365 = Rs 1,45,860`; net credit `85,80,000 − 1,45,860 = Rs 84,34,140`.
  - `N026–N027`: `60,000 × 85.50 = Rs 51,30,000`; transit interest `51,30,000 × 7.3% × 25 / 365 = Rs 25,650`; net credit `51,30,000 − 25,650 = Rs 51,04,350`.
  - `N030`: 10-day early refund `85,80,000 × 7.3% × 10 / 365 = Rs 17,160`.
  - `N043–N046a`: crystallised debt `100,000 × 86.40 = Rs 86,40,000`; exchange loss `86,40,000 − 85,80,000 = Rs 60,000`; 30-day overdue interest `85,80,000 × 10.95% × 30 / 365 = Rs 77,220`; total dues `Rs 87,17,220`.
  - `N049–N051`: realisation `100,000 × 85.95 = Rs 85,95,000`; 20-day overdue interest `86,40,000 × 10.95% × 20 / 365 = Rs 51,840`; shortfall `(86,40,000 − 85,95,000) + 51,840 = Rs 96,840`.
- **Recalls CSV (`A12_recalls.csv`)**:
  - Rows 1 & 8: `83.20 × (1 + 0.0025) = 83.4080`; `100,000 × 83.4080 = Rs 83,40,800`.
  - Row 11: `85.36 × (1 − 0.0010) = 85.27464` → nearest 0.0025 = `85.2750`.
  - Row 12: `(68.14 + 0.45) × (1 − 0.0015) = 68.487115` → nearest 0.0025 = `68.4875`.
  - Row 13: `83.20 + 0.20 = 83.40`.
  - Row 17: `82.45 + 0.35 − 0.05 = 82.75` (if 35 paise); `82.45 + 0.0035 − 0.05 = 82.4035` (if literal 35 bps).
- **New Case Study (`N053b`, Pune exporter, USD 200,000)**:
  - Step 1: `(84.70 + 0.30) × (1 − 0.0020) = 85.00 × 0.998 = 84.8300`; rupee value `200,000 × 84.83 = Rs 1,69,66,000`.
  - Step 2: `60 + 25 = 85 days`; upfront interest `1,69,66,000 × 7.3% × 85 / 365 = Rs 2,88,422`; net credit `1,69,66,000 − 2,88,422 = Rs 1,66,77,578`.
  - Step 3: `86.00 × (1 + 0.0025) = 86.2150`; crystallised rupee debt `200,000 × 86.2150 = Rs 1,72,43,000`.
  - Step 4: exchange loss `1,72,43,000 − 1,69,66,000 = Rs 2,77,000`; 30-day overdue interest `1,69,66,000 × 10.95% × 30 / 365 = Rs 1,52,694`; total dues `1,72,43,000 + 1,52,694 = Rs 1,73,95,694`.
- **New Past-Exam Round (`N064`)**:
  - Q1: `83.40 × (1 − 0.0010) = 83.3166` → nearest 0.0025 = `83.3175`.
  - Q2: `85.00 × (1 + 0.0025) = 85.2125` (exact multiple of 0.0025); `80,000 × 85.2125 = Rs 68,17,000`.
  - Q6: `(82.60 + 0.40) × (1 − 0.0015) = 83.00 × 0.9985 = 82.8755` → nearest 0.0025 = `82.8750`.
