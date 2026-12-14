---

## repo: CAIIB id: C09b rows: 7 covered_before: 0 partly_before: 0 missing_before: 7 outdated: 0 mismapped: 0 missing_after: 0 clarity_after: 9 flow_after: 9 verdict: PASS

## Coverage audit

Row 1 · MISSING · N017, N028 · Credit derivative market-makers absent; added AIFIs (NABARD), banks, SPDs, NBFCs [FACT?] Row 2 · MISSING · N017, N028 · Eligible credit derivative market-makers missing; added full institutional eligibility list [FACT?] Row 3 · MISSING · N017, N028 · AIFIs (NABARD, NHB, SIDBI, EXIM, NaBFID) missing as market-makers; added [FACT?] Row 4 · MISSING · N017, N028 · Credit derivative market-maker eligibility absent; added banks, SPDs, NBFCs, AIFIs [FACT?] Row 5 · MISSING · N017 · Derivative market-makers not named; added FX, Rupee IRD, credit lists Row 6 · MISSING · N017, N028 · Credit derivative market-makers missing; added institutional list and regulator distinction [FACT?] Row 7 · MISSING · N017, N028 · Added credit market-makers vs regulators; flagged Commercial Bank recall option [FACT?]

## Edits

```
N017 + | Who may act as a market-maker depends on the segment. For forex derivatives, Authorised Dealer Category-I banks and Standalone Primary Dealers authorised as AD Category-III make markets.
N017 + | For rupee interest rate derivatives, market-makers are Scheduled Banks, Standalone Primary Dealers, NBFC Upper Layer, and five All India Financial Institutions: EXIM Bank, NABARD, NHB, SIDBI, and NaBFID.
N017 + | In credit derivatives, eligible market-makers include Scheduled Commercial Banks (excluding regional rural banks, small finance banks, payments banks, and local area banks), Standalone Primary Dealers, eligible NBFCs including housing finance companies, and All India Financial Institutions such as EXIM Bank, NABARD, NHB, SIDBI, and NaBFID. [FACT?]
N017 + | Who qualifies as a market-maker in credit derivatives came up directly in the December 2023 exam, with NABARD as the key institutional name.
N017 + | Earlier papers like December 2023 asked this as a straight one-liner picking NABARD from a list alongside regulators like RBI and SEBI, whereas recent 2025 and 2026 papers wrap participant eligibility into multi-statement or EXCEPT checklists where one swapped institution flips the answer.
N017 + | Keep the clean rule in mind: regulators like RBI, SEBI, and IRDAI never act as market-makers, while All India Financial Institutions like NABARD, NHB, SIDBI, and EXIM Bank do. [FACT?]
N020 + | Institutional non-retail users automatically include All India Financial Institutions, NBFCs including Standalone Primary Dealers and housing finance companies, IRDAI insurers, PFRDA pension funds, SEBI mutual funds and Alternative Investment Funds, plus non-resident non-individuals.
N028 + | Under RBI's Credit Derivatives Directions, 2026, single-name credit default swaps, total return swaps, and credit index credit default swaps are permitted on eligible dematerialised corporate bonds and money-market debt instruments, excluding asset-backed securities and structured obligations.
N028 + | Retail non-individual users may buy protection only for hedging, non-retail users have no purpose restriction, and insurers, mutual funds, pension funds, and Alternative Investment Funds may sell protection only with their sectoral regulator's approval.
N028 + | That distinction between eligible credit derivative market-makers such as NABARD or Scheduled Commercial Banks and regulators like RBI or SEBI showed up in December 2023. [FACT?]
N050 + | Watch for a classic examiner trap here: swapping 1958 for FEDAI and 1998 for FIMMDA inside a multi-statement question, or flipping ISDA Section 1(b) so the Schedule appears to override the Confirmation.
N084 + | It is maintained in the Authorised Dealer's current account with RBI from the next working day until one day after termination, and reported daily on CIMS by 5 PM.
N084 + | Capital-account hedges and current-account outflows arising from capital-account deals, such as ECB interest, bond coupons, or dividends, are also outside FERR for user contracts.
N084 + | In 2025 and 2026 shifts, the examiner pairs option-less numericals with distractor deals and outdated cut-offs, so always check the contract date against 3 December 2026, the user's side of the counter, and MSE status before touching the keys.
N093 + | Now let's run a realistic treasury desk case in today's exam style, where you filter the blotter before you calculate.
N093 + | On 15 December 2026, a bank's Mumbai forex desk books four dollar-rupee forward contracts, all at 86.50 rupees per dollar.
N093 + | Deal A: a non-MSE manufacturer with 620 crore net worth buys 1.8 million dollars forward to pay for imported raw materials. Deal B: a registered Micro and Small Enterprise buys 2.4 million dollars forward for machinery imports.
N093 + | Deal C: a large software exporter sells 3.5 million dollars forward against export receivables. Deal D: the bank's own treasury buys 1.2 million dollars forward to hedge a foreign-currency borrowing on its own balance sheet.
N093 + | Step one: which of these four deals attract FERR, and what is the total eligible dollar notional? [hold 8s]
N093 + | Only Deal A and Deal D. Deal A is a post-3 December 2026 current-account import by a non-MSE buying dollars, so the old 2 million dollar floor is gone. Deal B is exempt because it is an MSE, and Deal C is exempt because the exporter is selling dollars, not buying them.
N093 + | Deal D is included because the bank is buying foreign currency to hedge its own balance sheet, not taking a trading position. Adding Deal A's 1.8 million and Deal D's 1.2 million gives 3 million dollars of eligible notional.
N093 + | Step two: calculate the combined rupee notional on a basic 12-digit calculator. [hold 6s]
N093 + | Press one point eight, plus, one point two, equals, to confirm three million dollars. Now press multiply, eighty-six point five, equals, to get 259.5 million rupees, which is 25 crore 95 lakh rupees.
N093 + | Step three: calculate the total daily FERR cash deposit required with RBI. [hold 6s]
N093 + | With 259.5 on the screen, press multiply, zero point two, equals, to get 51.9 million rupees, which is 5 crore 19 lakh rupees. Cross-check: 20 percent of 3 million dollars is 6 lakh dollars; multiply by 86.50 and you again get 5 crore 19 lakh rupees.
N093 + | Step four: when must the bank hold this 5 crore 19 lakh rupees, and can it count toward CRR or HQLA? [hold 5s]
N093 + | It is held in cash in the bank's RBI current account from the next working day, 16 December 2026, earns zero interest, sits over and above CRR, does not count as HQLA, and is reported daily on CIMS by 5 PM.
N106 + | Before we close the map, let's do a seven-question past-exam round in the formats you face on exam day.
N106 + | Question one, direct institution check: among RBI, SEBI, IRDAI, and NABARD, which institution is eligible to act as a market-maker in credit derivatives? [hold 4s]
N106 + | NABARD. Regulators like RBI, SEBI, and IRDAI do not make markets; All India Financial Institutions like NABARD, NHB, SIDBI, EXIM Bank, and NaBFID do alongside eligible Scheduled Commercial Banks, SPDs, and NBFCs. [FACT?]
N106 + | Question two, multi-statement check: statement one, a non-retail user may freely opt down to retail classification; statement two, suitability due diligence is mandatory for a nine-month plain-vanilla dollar-rupee forward; statement three, retail users must receive the mid-market mark before an FX deal. Which statements are correct? [hold 6s]
N106 + | Only statements one and three are correct. Plain-vanilla FX forwards and European FX options up to 13 months are exempt from mandatory suitability and appropriateness checks.
N106 + | Question three, EXCEPT check: under RBI's rules as on 31 December 2026, all of the following are exempt from FERR EXCEPT — an exporter selling dollars forward, a user hedging ECB interest payments, an MSE importing goods on 20 December 2026, or a large non-MSE company buying 1 million dollars forward for an import on 20 December 2026? [hold 6s]
N106 + | The large non-MSE company buying 1 million dollars forward on 20 December 2026. After 3 December 2026, FERR applies to non-MSE current-account import hedges of any size, while exporters selling foreign currency, capital-account-linked outflows like ECB interest, and MSEs are exempt.
N106 + | Question four, mini-case: a mid-sized company cancels its contracted dollar-rupee forward on 14 November 2026 and asks its bank to rebook at a better rate, while another firm wants to hedge 6 million dollars of contracted exposure without submitting underlying documents. What must the bank say to each? [hold 6s]
N106 + | No to both. Since 10 October 2026, cancelled INR FX derivatives cannot be rebooked (only rolled over on maturity), and the no-proof limit is 5 million dollars across all Authorised Dealers with a user undertaking against double hedging.
N106 + | Question five, no-options numerical: on 18 December 2026, a large non-MSE importer buys 2.2 million dollars forward at 85 rupees per dollar for an import payment. Type the exact FERR amount in crore rupees. [hold 10s]
N106 + | 3.74 crore rupees. Multiply 2.2 million by 85 to get 18.70 crore rupees notional, then multiply by 20 percent to get 3.74 crore rupees.
N106 + | Question six, multi-statement check on documents and bodies: statement one, under ISDA Section 1(b), the Schedule overrides a trade Confirmation; statement two, FIMMDA was set up in 1958; statement three, FBIL is regulated by RBI and publishes the USD-INR reference rate. Which statement is correct? [hold 6s]
N106 + | Only statement three is correct. For a specific trade, the Confirmation overrides the Schedule under ISDA Section 1(b), and FIMMDA was incorporated in 1998; 1958 is FEDAI's founding year.
N106 + | Question seven, NOT check on 2026 operational rules: which of the following is NOT permitted as on 31 December 2026 — novating an OTC swap from one market-maker to another with remaining-party consent, a bank doing a back-to-back INR FX derivative with a related party for an unrelated non-resident user, two corporate users novating a swap directly between themselves, or holding a gross PV01 above 0.25 percent of net worth under an internal Board limit? [hold 6s]
N106 + | Two corporate users novating a swap directly between themselves is not permitted. Since 22 September 2026, novation is strictly market-maker to market-maker, whereas the back-to-back related-party exception is allowed and the 0.25 percent PV01 cap was deleted on 19 October 2026.
```

## Facts to add

- Eligible market-makers in credit derivatives under RBI Master Direction – Reserve Bank of India (Credit Derivatives) Directions, 2026 (S4): verify exact paragraph and full list of eligible institutions (Scheduled Commercial Banks excluding RRBs, SFBs, Payments Banks, and LABs; Standalone Primary Dealers; eligible NBFCs including HFCs; and All India Financial Institutions — EXIM Bank, NABARD, NHB, SIDBI, and NaBFID) and add alongside [F3] / [F14].

## Facts to check

- Row 7 recall-video option list (`Who can act as a market maker in credit derivatives (RBI, SEBI, Commercial Bank, NABARD)?` with claimed answer `NABARD`): Scheduled Commercial Banks (excluding SFBs, Payments Banks, LABs, and RRBs) are also eligible market-makers in credit derivatives alongside AIFIs like NABARD. Either the recall speaker misremembered one distractor as "Commercial Bank" (instead of e.g. RRB, Payments Bank, or IRDAI) or the recall answer missed that both Scheduled Commercial Banks and NABARD qualify.
- Existing `C09b_lines.txt` has spelled-out years in untouched lines (e.g., N049, N050, N052, N065, N072, N073, N076, N096, N105, N106, N110); all new edits above use digits strictly. No arithmetic errors found in existing FERR worked examples (N088–N093, N111).

## Numbers checked

- Case Study (15 Dec 2026 blotter, USD/INR 86.50):
  - Eligible deals: Deal A (USD 1.8m non-MSE import, buying FC, post-3 Dec 2026) + Deal D (USD 1.2m AD own balance-sheet hedge, buying FC) = USD 3.0m. (Deal B USD 2.4m MSE = exempt; Deal C USD 3.5m exporter selling FC = exempt.)
  - Method 1 (per-deal INR notional, then 20%, then sum): Deal A = 1,800,000 × 86.50 = ₹15,57,00,000 (₹15.57 Cr) → 20% = ₹3,11,40,000 (₹3.114 Cr); Deal D = 1,200,000 × 86.50 = ₹10,38,00,000 (₹10.38 Cr) → 20% = ₹2,07,60,000 (₹2.076 Cr); Total Notional = ₹25,95,00,000 (₹25.95 Cr); Total FERR = ₹3.114 Cr + ₹2.076 Cr = ₹5.19 Cr (₹5,19,00,000).
  - Method 2 (combined USD → 20% → multiply by rate): (USD 1.8m + USD 1.2m) = USD 3.0m → 20% = USD 0.6m (6 lakh USD) → 600,000 × 86.50 = ₹5,19,00,000 = ₹5.19 Cr. Matches Method 1.
- Past-Exam Round Question 5 (18 Dec 2026, USD 2.2m non-MSE import @ 85.00):
  - Method 1: 2,200,000 × 85.00 = ₹18,70,00,000 (₹18.70 Cr) → 20% = ₹3,74,00,000 = ₹3.74 Cr.
  - Method 2: 20% of USD 2.2m = USD 0.44m (4.4 lakh USD) → 440,000 × 85.00 = ₹3,74,00,000 = ₹3.74 Cr. Matches Method 1.
- Existing script verification (for audit completeness):
  - N088–N091: USD 3m × 86 = ₹25.80 Cr → 20% = ₹5.16 Cr (and 0.6m × 86 = ₹5.16 Cr). Verified.
  - N092–N093: USD 4m × 85.50 = ₹34.20 Cr → 20% = ₹6.84 Cr (and 0.8m × 85.50 = ₹6.84 Cr). Verified.
  - N111 homework: USD 1.5m × 87 = ₹13.05 Cr → 20% = ₹2.61 Cr (and 0.3m × 87 = ₹2.61 Cr). Verified.
