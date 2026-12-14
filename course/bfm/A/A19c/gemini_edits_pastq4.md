---

## repo: CAIIB id: A19c rows: 0 covered_before: 0 partly_before: 0 missing_before: 0 outdated: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

`A19c_recalls.csv` contains **0 recalled rows** (header row only). Accordingly, no past-exam cycle mentions have been added anywhere in the edits.

Note also that `A19c_facts.md` currently contains `(no fact sheet found: every added fact needs [FACT?])`. Auditing `A19c_spoken.txt` against the lesson's syllabus scope and the shared 2019–Dec 2026 examiner's pattern confirms that all four core A19c pillars are already covered cleanly at today's exam level:

- **Pledge of shares without RBI prior approval**: All four routes under Rule 9(8) of the NDI Rules (ECB promoter pledge, non-resident pledge to Indian bank with BR Act Section 19(2) 30% lower-of cap, overseas bank pledge strictly for business abroad, and RBI-registered NBFC pledge with 30-day invocation breach cure), plus the creation-date lock for entry routes, sectoral caps, and pricing.
- **FIRMS / SMF & FLAIR reporting**: Entity Master, Business User e-KYC (3 working days), SMF auto-acknowledgement and AD bank verification (5 working days), the complete 30-day issue bucket (FC-GPR, ESOP, DRR, LLP-I, InVI, CN, DI) vs. 60-day transfer bucket (FC-TRS, LLP-II), LEC (FII) and LEC (IFI), and the 15 July annual FLA Return (provisional filing for unaudited accounts, exemptions, and IFSCA filing for IFSC entities).
- **Uniform Late Submission Fee (LSF)**: Flat ₹7,500 for non-flow returns (FLA), `₹7,500 + 0.025% × A × n` for flow returns, upward month rounding for `n` (to 2 decimals), 100% of `A` cap, upward ₹100 rounding, 30-day payment window, and the 3-year cutoff to FEMA compounding.
- **Receipt, allotment, and refund compliance**: Permitted payment channels including Special Rupee Vostro Accounts, FCGPR/FCTRS document checklists (including 90-day Valuation Certificate and WOS pre-incorporation expense limits), 60-day allotment + 15-day refund (Day 75) rule, and the FEMA contravention trap despite Companies Act delayed-refund interest.

To bring the script to full 2026 exam readiness without introducing any unverified external facts, this pass adds:

1. Three concise examiner-trap lines aligned with current IIBF formats (statement I–II–III, NOT/EXCEPT, and option-less typed numericals).
2. One multi-step branch case study (Deccan Precision Limited / Kestrel Holdings) with step-by-step calculator keys in words.
3. One 6-question exam-style practice round placed immediately before the closing recap map.

## Edits

```
N027 + | Watch how examiners frame pledges in statement checks or EXCEPT questions: they slip in an overseas-bank pledge funding an Indian subsidiary as allowed, swap "whichever is less" in section nineteen-two to "whichever is higher", or test invocation-date pricing instead of creation-date pricing.
N051 + | In statement-based questions on reporting, watch three classic flips: putting F-C-T-R-S onus on the non-resident instead of the resident party, making a non-repatriable non-resident's sale to a resident reportable when it is exempt, and dragging an entity holding only share application money into the fifteen July F-L-A Return.
N058 + | Because late-fee sums often appear as option-less typed numericals, you cannot back-solve from choices: missing the upward month round on n, forgetting to round the final fee upwards to the next hundred, or slipping a zero between crore and lakh loses the mark outright.
N091 + | Now let's work a realistic branch case study in today's exam style. Suppose Deccan Precision Limited, an unlisted Indian company at a Bengaluru A-D bank branch, receives three crore rupees as F-D-I equity subscription from Kestrel Holdings of Singapore through a Special Rupee Vostro Account.
N091 + | Deccan Precision allots the equity shares forty-nine days later, but files Form F-C-G-P-R four months and five days after the thirty-day due date. Meanwhile, Kestrel Holdings wants to pledge its allotted shares to an R-B-I-registered N-B-F-C for a bona-fide working capital loan to Deccan Precision. Deccan Precision holds no other foreign investment.
N091 + | Step one: is the Special Rupee Vostro Account a permitted receipt channel, and is allotment on Day forty-nine compliant under FEMA? [hold 5s]
N091 + | Yes on both counts. Special Rupee Vostro Accounts are allowed since January 2025, and Day forty-nine sits comfortably inside the sixty-day allotment window.
N091 + | Step two, as an option-less numerical: compute the exact Late Submission Fee payable on the three crore rupee Form F-C-G-P-R filed four months and five days late. [hold 12s]
N091 + | Four months and five days rounds upwards to five months, so n is five divided by twelve, which is zero point four two. On your calculator, type three crore, press times, zero point zero two five, press per cent: seven thousand five hundred. Press times, zero point four two, equals: three thousand one hundred fifty. Press plus, seven thousand five hundred, equals: ten thousand six hundred fifty. Round upwards to the nearest hundred: ten thousand seven hundred rupees, payable within thirty days.
N091 + | Step three: can the A-D bank clear Kestrel Holdings' share pledge to the R-B-I-registered N-B-F-C without R-B-I approval, and if invocation later causes a credit concentration breach, how many days does the N-B-F-C get to sell and cure it? [hold 6s]
N091 + | Yes—that is route four under Rule nine-eight, cleared at the A-D desk with a prior Board resolution, post-use auditor certificate, and SEBI disclosures. On a concentration breach after invocation, the N-B-F-C gets thirty days from invocation to sell and cure it.
N091 + | Step four: must Deccan Precision file the annual F-L-A Return on F-L-A-I-R by fifteen July? [hold 4s]
N091 + | Yes, because it holds repatriable F-D-I equity shares—only entities holding solely share application money or solely non-repatriable shares skip F-L-A.
N091 + | One branch file, four exam-style checks—all solved directly from today's three trays.
N096 + | Before our final recap, let's run a six-question exam-style practice round built on today's question formats.
N096 + | Question one, statement check. Statement one: a non-resident may pledge Indian shares to an overseas bank to fund an Indian subsidiary. Statement two: under Banking Regulation Act section nineteen-two, a bank's holding even as pledgee is capped at thirty per cent of the company's paid-up capital or thirty per cent of the bank's own paid-up capital and reserves, whichever is less. Statement three: on pledge invocation, sectoral caps and pricing rules of the pledge creation date apply. Which statements are correct? [hold 7s]
N096 + | Statements two and three only—statement one is false because overseas-bank pledge loans are strictly for genuine business abroad and never for investment in India.
N096 + | Question two, EXCEPT format. All of the following carry a thirty-day reporting window EXCEPT one: Form F-C-G-P-R on equity issue, Form L-L-P One on receipt of consideration, Form C-N on convertible-note transfer, or Form F-C-T-R-S on share transfer. Which one is the exception? [hold 6s]
N096 + | Form F-C-T-R-S—it is a sixty-day transfer form due within sixty days of transfer or payment, whichever is earlier, while the other three are thirty-day forms.
N096 + | Question three, option-less numerical. A company files Form D-I for one point two crore rupees two months and twenty days late. Compute the exact Late Submission Fee payable. [hold 12s]
N096 + | Eight thousand three hundred rupees. Two months and twenty days rounds up to three months, so n is zero point two five; one point two crore times zero point zero two five per cent is three thousand, times zero point two five is seven hundred fifty, plus seven thousand five hundred equals eight thousand two hundred fifty, which rounds upwards to eight thousand three hundred.
N096 + | Question four, mini-case. A non-resident holding Indian shares on a non-repatriable basis sells them to a resident individual. Who must file Form F-C-T-R-S, and within how many days? [hold 6s]
N096 + | Nobody files Form F-C-T-R-S—a transfer between a non-repatriable non-resident and a resident is exempt from F-C-T-R-S reporting.
N096 + | Question five, branch scenario. An Indian company receives F-D-I subscription money, misses the sixty-day allotment window, and refunds on Day eighty-two with full Companies Act delayed-refund interest. Is the company free of FEMA contravention? [hold 6s]
N096 + | No—refund must happen within fifteen days after the sixty-day window, by Day seventy-five, and paying Companies Act interest does not cure a late refund under FEMA.
N096 + | Question six, statement check. Statement one: an A-D bank verifies an S-M-F form within five working days of auto-acknowledgement. Statement two: a Valuation Certificate for F-C-G-P-R may be up to one hundred eighty days old on the investment date. Statement three: a company with unaudited accounts on fifteen July still files provisional F-L-A figures by fifteen July and revises after audit with R-B-I approval. Which statements are correct? [hold 7s]
N096 + | Statements one and three only—statement two is false because the Valuation Certificate can be at most ninety days old on the investment date.
```

## Facts to add

- `A19c_facts.md` currently contains `(no fact sheet found: every added fact needs [FACT?])`. All trap lines, case-study steps, and practice-round questions in this pass were grounded strictly in rules, figures, and timelines already present in `A19c_spoken.txt`, so no unverified external facts were introduced and no `[FACT?]` tags were needed. When authoring `A19c_facts.md`, populate it with the primary RBI citations for:
  - NDI Rules, 2019 Rule 9(8) (4 AD-cleared share-pledge routes, invocation creation-date rule, and 30-day NBFC concentration-breach cure).
  - Banking Regulation Act, 1949 Section 19(2) (lower of 30% of investee paid-up capital or 30% of bank's paid-up capital and reserves).
  - RBI Master Direction – Reporting under FEMA, 1999 (FIRMS/SMF 9 forms, 3-working-day BU e-KYC, 4 Jan 2023 auto-acknowledgement & 5-working-day AD verification, 30-day vs. 60-day windows, FLAIR 15 July FLA Return & exemptions).
  - RBI uniform LSF matrix dated 30 September 2022 (`₹7,500` flat for non-flow; `₹7,500 + 0.025% × A × n` for flow; upward month & ₹100 rounding; 100% of `A` cap; 30-day payment; 3-year compounding cutoff).
  - FDI receipt, 90-day valuation certificate, WOS pre-incorporation expense cap (lower of 5% authorised capital or USD 5 lakh), and 60-day allotment + 15-day refund timelines.

## Facts to check

- **N048 (`Form L-E-C I-F-I`, "since June twenty twenty-six")**: Verify the exact RBI circular date and official form name for individual foreign investors' stock-exchange reporting once `A19c_facts.md` is created.
- **N073–N074 (`January twenty twenty-five` payment-channel update & SRVA)**: Verify the exact RBI notification date and scope permitting Special Rupee Vostro Accounts and any repatriable foreign currency/rupee account for FDI inflows once `A19c_facts.md` is created.

## Numbers checked

1. **Case Study Step 2 — Deccan Precision Limited Form FC-GPR LSF (`A = ₹3,00,00,000`, delay = 4 months 5 days)**

   - Delay rounded upwards to nearest month = `5 months` → `n = 5 / 12 = 0.41666...` → `0.42` (to 2 decimal places).
   - **Check 1 (step-by-step)**: `3,00,00,000 × 0.025% = 7,500`; `7,500 × 0.42 = 3,150`; `7,500 + 3,150 = 10,650`; rounded upwards to nearest ₹100 = **₹10,700** (below 100% cap of ₹3,00,00,000).
   - **Check 2 (combined rate)**: `0.025% × 0.42 = 0.0105% = 0.000105`; `3,00,00,000 × 0.000105 = 3,150`; `7,500 + 3,150 = 10,650` → ceiling to ₹100 = **₹10,700**.



2. **Practice Round Q3 — Form DI LSF (`A = ₹1,20,00,000`, delay = 2 months 20 days)**

   - Delay rounded upwards to nearest month = `3 months` → `n = 3 / 12 = 0.25`.
   - **Check 1 (step-by-step)**: `1,20,00,000 × 0.025% = 3,000`; `3,000 × 0.25 = 750`; `7,500 + 750 = 8,250`; rounded upwards to nearest ₹100 = **₹8,300** (below 100% cap of ₹1,20,00,000).
   - **Check 2 (lakh-unit check)**: `₹1.2 crore = 120 lakh`; `0.025%` of `₹1 lakh = ₹25`; `120 × 25 = 3,000`; `3,000 / 4 = 750`; `7,500 + 750 = 8,250` → ceiling to ₹100 = **₹8,300**.
