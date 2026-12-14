# CAIIB BFM Recalled Exam Questions — Round 2 Extraction (`RECALLS r2`)

## 1. Executive Summary

- **Total recalled rows extracted:** **1135** (from **35** verified CAIIB BFM recall/PYQ YouTube caption files out of 58 files in `CAIIB/BFM/_downloads/recall_captions_txt/ts/`; 23 non-BFM ABFM/ABM, non-recall marathon/expected/practice MCQ, or duplicate compilation segments were excluded).
- **Zero fabrication:** Every row is grounded to an actual `[m:ss]` timestamp in a read caption file. Duplicate recalls across different videos are preserved as separate rows.

### Rows by Exam Cycle

| Cycle | Rows |
| --- | ---: |
| Dec 2026 | 323 |
| June 2026 | 302 |
| Dec 2025 | 100 |
| June 2025 | 63 |
| 2025 | 10 |
| Dec 2024 | 72 |
| July 2024 | 105 |
| Unspecified PYQ | 160 |
| **Total** | **1135** |

### Rows by BFM Module

| Module | Rows | Share |
| --- | ---: | ---: |
| Module A | 417 | 36.7% |
| Module B | 277 | 24.4% |
| Module C | 147 | 13.0% |
| Module D | 294 | 25.9% |
| **Total** | **1135** | **100.0%** |

### Top 20 Topics Recalled Most Often Across Cycles

| Rank | Topic | Recalled Rows | Cycles Covered |
| ---: | --- | ---: | ---: |
| 1 | Basel III Capital Adequacy (CRAR, CET1, AT1, Tier 2, CCB, Leverage Ratio, ICAAP) | 146 | 7 (Dec 2026, June 2026, Dec 2025, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 2 | Letters of Credit (LC), UCP 600, URR 725, ISBP & SWIFT MT700 | 91 | 8 (Dec 2026, June 2026, Dec 2025, June 2025, 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 3 | Exchange Rates, Forward Rates, Cross Rates, Margin & Forex Dealing (FEDAI / NOOP / AGL) | 82 | 8 (Dec 2026, June 2026, Dec 2025, June 2025, 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 4 | Treasury, CRR, SLR, NDTL, Repo, Reverse Repo, MSF, SDF & Money Market | 79 | 7 (Dec 2026, June 2026, Dec 2025, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 5 | NPA Classification, Provisioning, SMA, PCR & Asset Recovery | 69 | 8 (Dec 2026, June 2026, Dec 2025, June 2025, 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 6 | NRI Accounts (NRE, NRO, FCNR-B, RFC, EEFC, SNRR, PIO / OCI / RNOR) | 68 | 8 (Dec 2026, June 2026, Dec 2025, June 2025, 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 7 | Market Risk, VaR, Daily Volatility, Back-Testing & Stress Testing | 54 | 7 (Dec 2026, June 2026, Dec 2025, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 8 | Liquidity Risk, LCR, HQLA, NSFR & Structural Liquidity Buckets | 47 | 6 (Dec 2026, June 2026, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 9 | ALM, Gap Analysis, NII, NIM & Interest Rate Risk (IRRBB / EaR / Basis Risk) | 42 | 6 (Dec 2026, June 2026, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 10 | LRS, FEMA, TCS on Foreign Remittance & Current / Capital Account | 41 | 8 (Dec 2026, June 2026, Dec 2025, June 2025, 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 11 | Bond Valuation, Duration, Modified Duration, BPV / PVBP & Convexity | 39 | 6 (Dec 2026, June 2026, Dec 2025, June 2025, July 2024, Unspecified PYQ) |
| 12 | Operational Risk (BIA, TSA / 8 Business Lines, AMA, SMA) | 38 | 7 (Dec 2026, June 2026, Dec 2025, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 13 | Securitisation, MRR, MHP, PTC, Transfer of Loans & IFSC / IBU | 31 | 5 (Dec 2026, June 2026, June 2025, Dec 2024, Unspecified PYQ) |
| 14 | Risk-Weighted Assets (RWA), Credit Conversion Factors (CCF) & CRM / Haircuts | 28 | 4 (Dec 2026, June 2026, Dec 2025, June 2025) |
| 15 | Credit Risk Models (PD, LGD, EAD, IRB, Altman Z-Score, RAROC, Rating) | 28 | 6 (Dec 2026, June 2026, Dec 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 16 | Export / Import Finance, ECGC, EXIM Bank, Factoring & Forfaiting | 23 | 6 (Dec 2026, June 2026, Dec 2025, June 2025, July 2024, Unspecified PYQ) |
| 17 | Derivatives (IRS, Currency Swaps, Options, Futures, FRAs, CDS) | 23 | 7 (Dec 2026, June 2026, Dec 2025, June 2025, Dec 2024, July 2024, Unspecified PYQ) |
| 18 | Risk Governance & Risk Types (Reputational, Strategic, Compliance, Systemic, Country, CRO) | 15 | 5 (Dec 2026, June 2026, Dec 2025, Dec 2024, Unspecified PYQ) |
| 19 | Balance Sheet Management, Financial Ratios (ROA, ROE, ICR, Leverage, Profit) | 9 | 2 (Dec 2026, July 2024) |
| 20 | Correspondent Banking (Nostro, Vostro, Loro, SWIFT, CHIPS, Fedwire) & D-SIBs | 8 | 2 (Dec 2026, June 2026) |

## 2. Module A — Chapter: "Exchange Rates and Forex Business" (76 Recalled Rows)

Every recalled question mapped to Module A, Chapter 1 (*Exchange Rates and Forex Business*, including direct/indirect quotes, cross rates, value dates, forward premium/discount, Interest Rate Parity, exchange margin, TT/bill rates, cancellation/crystallisation, arbitrage, and dealing room / NOOP / AGL limits):

1. **Dec 2026** [1:03] (https://youtu.be/80UuEMDeKho) — Short one-liner numericals on Net Overnight Open Position Limit (NOOPL).
2. **Dec 2026** [9:06] (https://youtu.be/6zZSTvj1y60) — Numerical on Net Overnight Open Position (NOOP).
3. **Dec 2026** [21:19] (https://youtu.be/l--UmfsMGfM) — Forex numerical on forward rate and cross rate.
4. **Dec 2026** [7:59] (https://youtu.be/nr1qlD76gak) — Question on Net Overnight Open Position (NOOP) definition and regulatory limit. | **Claimed answer:** Net outstanding EOD position; limit must be <= 25% of Tier 1 + Tier 2 capital
5. **Dec 2026** [24:43] (https://youtu.be/nr1qlD76gak) — Forex question involving USD/INR and GBP/INR conversion.
6. **Dec 2026** [37:16] (https://youtu.be/nr1qlD76gak) — Question on Aggregate Gap Limit (AGL). | **Claimed answer:** Difference between future foreign currency inflows and outflows
7. **Dec 2026** [2:39] (https://youtu.be/i0xcMQiQoOM) — Two to three fill-in-the-blank questions on Net Overnight Open Position (NOOP / net outstanding position). | **Numbers:** 2-3 questions
8. **Dec 2026** [5:14] (https://youtu.be/i0xcMQiQoOM) — Forex numerical on cross rate calculation converting GBP and USD to INR.
9. **Dec 2026** [5:44] (https://youtu.be/i0xcMQiQoOM) — Forex numerical on calculating exchange rate after applying exchange margin.
10. **Dec 2026** [7:20] (https://youtu.be/i0xcMQiQoOM) — Fill-in-the-blank forex/futures numerical: spot rate is 1.25, futures contract is at 1.30, and rate on maturity date is 1.35 — calculate the payment/settlement. | **Numbers:** spot 1.25; futures 1.30; maturity rate 1.35
11. **Dec 2026** [28:53] (https://youtu.be/Pcth6tVCd8c) — Numerical question on Cross Rate calculation via USD (multiply for same-side direct quotes; divide for direct and indirect quotes). | **Claimed answer:** Buy = Bid x Bid, Sell = Ask x Ask (direct-direct); divide opposite sides for direct-indirect
12. **Dec 2026** [31:30] (https://youtu.be/Pcth6tVCd8c) — Question on Net Overnight Open Position Limit (NOOPL) components, Board approval, and capital charge. | **Numbers:** 9% capital charge on higher of net long/short
13. **Dec 2026** [34:36] (https://youtu.be/Pcth6tVCd8c) — Question on inverse exchange rate.
14. **Dec 2026** [2:36] (https://youtu.be/tMTK8u6AxVg) — Question related to spot exchange rate.
15. **Dec 2026** [8:32] (https://youtu.be/xiccWTuFDxY) — Question on Net Overnight Open Position Limit (NOOPL) covering market risk weight, minimum capital, and exposure limit. | **Claimed answer:** 100% risk weight; 9% minimum capital; max 25% of Tier 1 + Tier 2 capital
16. **Dec 2026** [24:14] (https://youtu.be/xiccWTuFDxY) — Case study on Aggregate Gap Limit (AGL) from overnight to monthly buckets.
17. **Dec 2026** [28:37] (https://youtu.be/xiccWTuFDxY) — One numerical question on Cross Rate. | **Numbers:** 1 question
18. **June 2026** [2:00] (https://youtu.be/lhiTHKdT6rA) — Approximately eight forex and cross-currency numericals requiring ask rate and total value with margin | **Numbers:** 8 questions
19. **June 2026** [11:50] (https://youtu.be/lhiTHKdT6rA) — Direct forex cross-rate calculation from USD/INR and EUR/USD quotes | **Claimed answer:** Multiply bid by bid and ask by ask
20. **June 2026** [16:05] (https://youtu.be/lhiTHKdT6rA) — Applicable forex rate for retirement of an import bill | **Claimed answer:** Selling rate (bill selling rate)
21. **June 2026** [37:53] (https://youtu.be/Udu3Bpe6tNw) — Forex numerical problems and case study
22. **June 2026** [13:48] (https://youtu.be/tIChzkC2rNw) — Applicable forex rate on cancellation of a forward contract | **Claimed answer:** Opposite rate: selling contract cancelled at buying rate, buying at selling rate
23. **June 2026** [2:30] (https://youtu.be/ALDX8fywlC8) — Simple forex currency conversion question involving British Pound (GBP)
24. **June 2026** [6:50] (https://youtu.be/ALDX8fywlC8) — Question on forex Bill Selling Rate
25. **June 2026** [21:47] (https://youtu.be/yusDzBp8-yo) — Application of forex merchant rates (TT buying vs. bill buying rate) | **Claimed answer:** TT buying for inward clean remittances; bill buying for export bills
26. **June 2026** [23:50] (https://youtu.be/yusDzBp8-yo) — Simple forex cross-rate / chain rule conversion for GBP/INR | **Claimed answer:** GBP/INR = GBP/USD * USD/INR
27. **June 2026** [36:08] (https://youtu.be/yusDzBp8-yo) — Forex rate applied by bank on retirement of an import bill | **Claimed answer:** Bill Selling Rate
28. **June 2026** [2:35] (https://youtu.be/1TdLoKrZLk8) — Forex cross-rate calculation: compute GBP/INR rate from USD/INR and GBP/USD quotes | **Numbers:** USD/INR 90; GBP/USD 1.25 | **Claimed answer:** INR 112.50 per GBP
29. **June 2026** [19:36] (https://youtu.be/1TdLoKrZLk8) — Forex TOM (T+1) settlement date and INR amount for a deal executed on Friday 27 March 2026 (Sat/Sun non-working, no public holidays) | **Numbers:** USD 2,00,000; rate 83.50/USD; deal date 27 March 2026 (Friday) | **Claimed answer:** 30 March 2026; INR 1,67,00,000
30. **June 2026** [6:18] (https://youtu.be/lmvfFH6N10I) — Three to four basic without-option forex numericals (up to 4 decimals), including import bill retirement and cross-rate calculation | **Numbers:** 3-4 questions; 4 decimals
31. **June 2026** [11:51] (https://youtu.be/lmvfFH6N10I) — Simple forex currency conversion question
32. **Dec 2025** [3:35] (https://youtu.be/CavhxQyVYfg) — Calculate the TT selling rate for USD given the interbank USD/INR quote and exchange margin. | **Numbers:** USD/INR interbank 79.5025/79.5075; TT margin 30 paise | **Claimed answer:** 79.8075
33. **Dec 2025** [6:40] (https://youtu.be/CavhxQyVYfg) — An exporter cancels a USD 2,00,000 forward sale contract booked at 85.30; determine the applicable spot rate for cancellation. | **Numbers:** Contract USD 2,00,000 at 85.30; cancellation date 10/05/2025; spot 85.17/85.23; 1M premium 0.15/0.17; margin 0.20% | **Claimed answer:** 85.23
34. **Dec 2025** [7:12] (https://youtu.be/CavhxQyVYfg) — Calculate the applicable cancellation rate (spot selling rate plus exchange margin) for the cancelled export forward contract. | **Numbers:** Spot selling 85.23; exchange margin 0.20% | **Claimed answer:** 85.40
35. **Dec 2025** [8:44] (https://youtu.be/CavhxQyVYfg) — Calculate the cancellation loss payable by the exporter per USD. | **Numbers:** Cancellation rate 85.40; original forward rate 85.30 | **Claimed answer:** 0.10 per USD
36. **Dec 2025** [9:44] (https://youtu.be/CavhxQyVYfg) — Calculate the total INR cancellation amount payable by the exporter on the cancelled USD 2,00,000 forward contract. | **Numbers:** USD 2,00,000; 0.10 per USD | **Claimed answer:** Rs 20,000
37. **Dec 2025** [10:46] (https://youtu.be/CavhxQyVYfg) — Calculate the rate if the customer requests rebooking of the forward contract for 1 month from the cancellation date. | **Numbers:** Spot selling 85.23; 1M forward premium 0.15/0.17; exchange margin 0.20% | **Claimed answer:** 85.57
38. **Dec 2025** [12:54] (https://youtu.be/CavhxQyVYfg) — An export bill negotiated on 01/06/2025 remains unpaid and is crystallized on 01/07/2025; calculate the crystallized INR amount. | **Numbers:** USD 1,00,000; negotiated at 82.40; market USD/INR 83.10/83.20; crystallization margin 0.25% | **Claimed answer:** Rs 83,40,800
39. **Dec 2025** [15:27] (https://youtu.be/CavhxQyVYfg) — Identify correct descriptions of Front Office, Mid Office, and Back Office functions in dealing room operations. | **Claimed answer:** All three correct (Front: dealing/trading; Mid: risk measurement/monitoring/MIS; Back: settlement/accounting/recording)
40. **Dec 2025** [19:31] (https://youtu.be/CavhxQyVYfg) — Calculate the GBP/INR cross bid rate from the given GBP/USD and USD/INR quotations. | **Numbers:** GBP/USD 1.2800/1.2820; USD/INR 83.00/83.10 | **Claimed answer:** 106.24
41. **Dec 2025** [40:53] (https://youtu.be/67uY5KBxMzI) — Calculate inward (buying) and outward (selling) forex rates given USD/INR spot quote and 25 paise margin. | **Numbers:** Spot 80.0025/80.0075; margin 25 paise (0.25) | **Claimed answer:** Buying 79.7525; Selling 80.2575
42. **June 2025** [2:35] (https://youtu.be/uCd6M1taqOk) — Bank P enters a forward forex contract with Bank Q on 02 Dec 2024 to purchase USD 20,00,000 at 83.7250 settling 31 Jan 2025; calculate INR payable by Bank P. | **Numbers:** USD 20,00,000; forward rate 83.7250; trade date 02/12/2024; settlement 31/01/2025 | **Claimed answer:** Rs 16,74,50,000
43. **June 2025** [5:09] (https://youtu.be/uCd6M1taqOk) — Calculate the GBP/INR cross rate (bid and ask) from given USD/INR and GBP/USD quotations on 15 Jan 2025. | **Numbers:** USD/INR 83.2400/83.2600; GBP/USD 1.2670/1.2680 | **Claimed answer:** 105.4651 / 105.5737
44. **June 2025** [8:12] (https://youtu.be/uCd6M1taqOk) — An exporter receives an inward remittance of USD 25,000 on 10 Feb 2025 at a TT buying rate of 83.1200; calculate the INR credited. | **Numbers:** USD 25,000; TT buying rate 83.1200 | **Claimed answer:** Rs 20,78,000
45. **June 2025** [29:13] (https://youtu.be/uCd6M1taqOk) — Mr A receives USD 40,000 inward remittance from his brother abroad already credited to the Indian bank's Nostro account; which exchange rate applies? | **Numbers:** USD 40,000 | **Claimed answer:** TT Buying rate
46. **June 2025** [34:52] (https://youtu.be/uCd6M1taqOk) — Using Interest Rate Parity (simple interest), calculate the 6-month forward rate for USD/INR. | **Numbers:** Spot USD/INR 85.85; 6M annual interest rates INR 6%, USD 2% | **Claimed answer:** 87.55
47. **June 2025** [36:25] (https://youtu.be/uCd6M1taqOk) — Using Interest Rate Parity (simple interest), calculate the 3-month forward rate for SAR/INR. | **Numbers:** Spot SAR/INR 22.90; 3M annual interest rates INR 5.75%, SAR 6.50% | **Claimed answer:** 22.86
48. **June 2025** [39:32] (https://youtu.be/uCd6M1taqOk) — Calculate the approximate 12-month forward premium for USD/INR using Interest Rate Parity. | **Numbers:** Spot USD/INR 85.85; 12M annual interest rates INR 6.25%, USD 2.25% | **Claimed answer:** 3.36
49. **June 2025** [42:06] (https://youtu.be/uCd6M1taqOk) — Importer B needs to pay USD 1,00,000 after 6 months via a forward contract; calculate the INR payable at maturity using the 6-month forward rate. | **Numbers:** USD 1,00,000; 6M forward rate 87.55 | **Claimed answer:** Rs 87,55,000
50. **June 2025** [43:37] (https://youtu.be/uCd6M1taqOk) — Why is the 3-month forward rate of SAR/INR lower than its spot rate? | **Numbers:** SAR annual interest 6.50%; INR annual interest 5.75% | **Claimed answer:** SAR is at a forward discount because its interest rate is higher than the INR interest rate
51. **Dec 2024** [13:18] (https://youtu.be/1OqjfXP1J2E) — What is the term for deriving the exchange rate between two currencies indirectly when a direct quote is unavailable? | **Claimed answer:** Cross rate
52. **Dec 2024** [26:07] (https://youtu.be/1OqjfXP1J2E) — What is the formula for calculating the forward exchange rate for a forward contract? | **Claimed answer:** Spot Rate + Forward Premium
53. **2025** [10:26] (https://youtu.be/nxxtRA3StYU) — Calculate the 1-month forward buying and selling rates for USD/INR given the spot rate and 1-month forward premium. | **Numbers:** Spot (T+2) 83.2500/83.3300; 1M forward premium 28/32 | **Claimed answer:** 83.2528 / 83.3332
54. **2025** [47:08] (https://youtu.be/nxxtRA3StYU) — Identify correct statements about the Cross Currency (Chain) Rule in the foreign exchange market. | **Claimed answer:** All three (calculated via third common currency, used when direct quote is unavailable, obtained by multiplying/dividing given rates)
55. **2025** [55:09] (https://youtu.be/nxxtRA3StYU) — Calculate the buying rate for a demand export bill given the spot rate and bank exchange margin. | **Numbers:** Spot 85.36; bank margin 0.10% | **Claimed answer:** 85.2750 (85.27464)
56. **Dec 2024** [13:24] (https://youtu.be/flplM7-m6QM) — What is the method of determining the exchange rate between two currencies through the medium of a third currency called? | **Claimed answer:** Chain rule (or cross rate)
57. **Dec 2024** [16:59] (https://youtu.be/flplM7-m6QM) — A USD/INR spot deal is entered on Wednesday 1 Feb; Friday 3 Feb is a US holiday, 4-5 Feb are weekend, and Monday 6 Feb is an EU holiday. What is the settlement date? | **Numbers:** Deal date: Wed 1 Feb; 3 Feb US holiday; 4-5 Feb weekend; 6 Feb EU holiday | **Claimed answer:** 6 February (EU holiday is irrelevant for USD/INR)
58. **Dec 2024** [22:40] (https://youtu.be/flplM7-m6QM) — Given USD/INR and GBP/USD quotes, calculate the GBP/INR bid rate to 4 decimal places (no options given). | **Numbers:** GBP/USD bid = 1.2212; USD/INR bid = 82.5445 | **Claimed answer:** 100.8033
59. **Unspecified PYQ** [5:43] (https://youtu.be/GwEN8jF8ft8) — A customer sells GBP 1,00,000 to the bank. Given GBP/USD and USD/INR quotes, find the applicable cross buying rate and INR amount received. | **Numbers:** GBP 1,00,000; GBP/USD = 1.2650/1.2670; USD/INR = 83.20/83.30 | **Claimed answer:** Cross rate 105.2480; INR 1,05,24,800
60. **Unspecified PYQ** [18:33] (https://youtu.be/GwEN8jF8ft8) — Using Interest Rate Parity (simple interest), calculate the 6-month forward USD/INR rate given spot rate and domestic/foreign interest rates. | **Numbers:** Spot USD/INR = 83.40; India rate = 7%; US rate = 3%; Tenure = 6 months | **Claimed answer:** 85.04
61. **Unspecified PYQ** [28:17] (https://youtu.be/GwEN8jF8ft8) — Calculate the annualised forward premium given USD/INR spot rate and 3-month forward rate. | **Numbers:** Spot = 90.00; 3-month forward = 90.67 | **Claimed answer:** 2.98%
62. **Unspecified PYQ** [32:02] (https://youtu.be/hOkQoSDphjI) — Calculate the buying rate for a USD 5,00,000 export bill given spot rate, forward premium, and exchange margin (rounded to nearest 0.0025). | **Numbers:** Bill = USD 5,00,000; Spot = 68.14; Premium = 0.45; Exchange margin = 0.15% | **Claimed answer:** Add premium to spot, deduct 0.15% exchange margin, round to nearest 0.0025 (final exact figure not spoken)
63. **Unspecified PYQ** [35:41] (https://youtu.be/hOkQoSDphjI) — In forex markets, if a currency transaction is agreed today and settles on the second working day (T+2), what is the rate called? | **Claimed answer:** Spot rate
64. **Unspecified PYQ** [60:29] (https://youtu.be/hOkQoSDphjI) — A bank handles a 60-day export bill with USD/INR spot 83.20 and 60-day forward premium 0.20. Calculate the applicable rate (speaker calls it ready rate). | **Numbers:** Spot = 83.20; 60-day forward premium = 0.20 | **Claimed answer:** 83.40
65. **Unspecified PYQ** [61:02] (https://youtu.be/hOkQoSDphjI) — Calculate the 4-month forward TT buying rate given USD/INR spot quote, 4-month premium, and 0.15% exchange margin. | **Numbers:** Spot bid = 83.2500; 4-month premium = 0.36; Exchange margin = 0.15% | **Claimed answer:** Spot bid + 0.36 - 0.15% exchange margin (exact final value not spoken)
66. **Unspecified PYQ** [62:35] (https://youtu.be/hOkQoSDphjI) — Calculate the 1-month forward TT selling rate given USD/INR spot ask 83.2800, 1-month premium 0.11, and 0.15% exchange margin. | **Numbers:** Spot ask = 83.2800; 1-month premium = 0.11; Exchange margin = 0.15% | **Claimed answer:** Spot ask + 1-month premium + 0.15% exchange margin (exact final value not spoken)
67. **Unspecified PYQ** [63:36] (https://youtu.be/hOkQoSDphjI) — How is a 3-month forward bill selling rate computed with respect to selling margin and bill margin? | **Numbers:** 3-month forward selling rate | **Claimed answer:** Add selling margin and bill margin to the forward ask rate
68. **Unspecified PYQ** [64:07] (https://youtu.be/hOkQoSDphjI) — What does a USD/INR forex swap transaction refer to? | **Claimed answer:** Buy spot and sell forward (or vice versa) simultaneously in the same currency pair
69. **Unspecified PYQ** [70:16] (https://youtu.be/hOkQoSDphjI) — How do banks treat forward premium or discount when a forward contract has an option delivery period? | **Claimed answer:** Use mid-point / option-period pricing (or worst-case start/end of option period depending on buying/selling)
70. **Unspecified PYQ** [74:21] (https://youtu.be/hOkQoSDphjI) — In India, what is the ready rate in foreign exchange? | **Claimed answer:** Spot / same-day current rate (speaker states Spot rate from options)
71. **July 2024** [17:46] (https://youtu.be/hLkB870djrQ) — What is the correct formula for calculating a forex forward exchange rate? | **Claimed answer:** Spot rate + Forward premium (or - Forward discount)
72. **July 2024** [35:13] (https://youtu.be/hLkB870djrQ) — Forex interest arbitrage: A bank can lend surplus INR locally at 3% for 7 days, or buy USD at 75.00, invest USD abroad at 0.20% for 7 days, and sell forward at 75.06. Calculate the arbitrage gain. | **Numbers:** Local lending = 3% (7 days); Spot USD/INR = 75.00; 7-day forward = 75.06; Foreign USD deposit = 0.20% | **Claimed answer:** 1.37% (4.17% swap yield + 0.20% - 3.00%)
73. **Unspecified PYQ** [55:13] (https://youtu.be/hLkB870djrQ) — When exchange rates for a currency pair are not directly available in the market, by what mechanism is the rate obtained indirectly? | **Claimed answer:** Cross rate mechanism
74. **Unspecified PYQ** [66:05] (https://youtu.be/hLkB870djrQ) — How is the forex forward rate calculated from the spot rate? | **Claimed answer:** Spot rate + Forward premium (or - Forward discount)
75. **July 2024** [45:15] (https://youtu.be/QzEANgSrSwg) — What is the formula for calculating a forex forward exchange rate? | **Claimed answer:** Spot rate + Forward premium (or - Forward discount)
76. **July 2024** [83:17] (https://youtu.be/QzEANgSrSwg) — Forex interest arbitrage: A bank can lend surplus INR in India at 3% for 7 days, or buy USD at 75.00, place 7-day USD deposit abroad at 0.20%, and sell forward at 75.06. Calculate the arbitrage gain. | **Numbers:** Domestic rate = 3% (7 days); Spot = 75.00; 7-day forward = 75.06; Foreign USD rate = 0.20% | **Claimed answer:** 1.37%

## 3. Complete Recalled Dataset (CSV — 1,135 Rows)

```csv
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,module_guess,confidence
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[0:31],Numerical questions on Liquidity Coverage Ratio (LCR).,3-4 marks,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[0:31],Numerical questions on calculating required CRR and SLR maintenance.,2-3 marks,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:03],"Questions on NRE and NRO account balances, interest, and tax calculation.",,,A,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:03],Numerical questions on Net Interest Margin (NIM).,1-2 marks,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:03],Short one-liner numericals on Economic Value Added (EVA).,,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:03],Short one-liner numericals on Net Overnight Open Position Limit (NOOPL).,,,A,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:03],Short one-liner numericals on Asset Liability Management (ALM).,,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:35],Case study on Risk-Weighted Assets (RWA) and required capital under Basel III.,4-5 marks,,B,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[1:35],Case study numerical on haircut calculation.,,,B,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[2:06],"Case study on asset classification, NPA categorization, and provisioning amount calculation.",,,D,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[2:06],Numerical and conceptual questions on calculating TCS on LRS remittances.,,,A,medium
Dec 2026,2026-12-12,,https://youtu.be/80UuEMDeKho,youtube,[2:06],Case study on NRI and PIO residential status determination and account operation rules.,4-5 marks,,A,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[4:39],Case study on Credit Conversion Factor (CCF) using data for three companies.,3 companies,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[6:44],Case study on Mean and Standard Deviation (5-mark format).,5 marks,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[6:44],Case study on NPA provisioning norms.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[6:44],Case study on credit risk calculation (first method).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[6:44],Case study on NRE and NRO accounts covering permissible and non-permissible services.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[7:14],Case study on a bank balance sheet and net worth.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[7:14],Case study on collateralized borrowing.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[7:14],Case study on Letter of Credit (LC).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[8:14],Question on option contract strike price calculation.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[8:14],Question on ICAAP (Internal Capital Adequacy Assessment Process).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[9:47],Case study on Cash Reserve Ratio (CRR).,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[10:25],Question on Export Declaration Form (EDF).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[10:25],Question on LC document presentation period for exporters and verification period for banks.,,21 days for exporter to present documents; 5 banking days for bank to check documents,A,high
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[10:55],Theory question on Value at Risk (VaR).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[10:55],Questions on derivatives.,,,C,low
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[12:13],Question on TCS rate applicable on education loans under LRS.,,Nil (0%),A,high
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[13:43],Question on calculating credit risk on different types of loans.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[14:56],Question on call and put options (ITM and ATM classification).,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[16:29],Question on calculating intrinsic value.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[17:36],Case study on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[18:07],"Case study on NRE, NRO, and RFC accounts.",,,A,medium
Dec 2026,,Shift 2,https://youtu.be/FNUzk1tzr9o,youtube,[19:23],Three questions on Modified Duration and Macaulay Duration.,3 questions,,C,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[1:25],Multi-step numerical requiring calculation of Risk-Weighted Assets (RWA) first to find Capital Adequacy Ratio (CRAR).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[2:58],"Case study on FCNR account features, tenure, and repatriation.",,,A,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[4:00],Case study on NRE/NRO accounts and Person of Indian Origin (PIO).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[4:30],Question on prohibited transactions under the Liberalised Remittance Scheme (LRS) such as chit funds and Nidhi funds.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[4:30],Case study and questions on NPA provisioning and Provisioning Coverage Ratio (PCR).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[5:01],Case study on haircuts.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[5:01],Direct 5-mark numerical question on Net Interest Margin (NIM).,5 marks,,D,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[5:32],Question on permissible currencies for FCNR accounts.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[6:34],Question on TCS rates under LRS (some candidates later disputed whether TCS was asked).,,,A,low
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[6:34],Questions on Liquidity Coverage Ratio (LCR) and High Quality Liquid Assets (HQLA).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Question on Domestic Systemically Important Banks (D-SIBs).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Question on STRIPS (Separate Trading of Registered Interest and Principal of Securities).,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Question on Altman Z-score concept.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Multi-step numerical on CRR and SLR requiring calculation of NDTL first.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Question on bond sensitivity and analysis.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[7:05],Case study on Basel III.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[8:35],Case study linking capital charges under the Standardised Approach for retail banking.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:06],Numerical on Net Overnight Open Position (NOOP).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:06],Question on Leverage Ratio.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:06],Question on Economic Value Added (EVA).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:06],Question on DD exposure.,,,B,low
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:37],Case study on Rate Sensitive Assets (RSA) and Rate Sensitive Liabilities (RSL).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:37],Question on Pillar 2 capital adequacy.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[9:37],Question on bond maturity.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[12:51],Direct question on minimum annual turnover required to open a Diamond Dollar Account (DDA).,,Rs 3 crore,A,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[14:28],Question on licensing and governing authority for IFSC Banking Units (IBUs).,,IFSCA,A,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[15:39],Question on calculating mean and standard deviation.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[16:10],Three questions on EXIM Bank and its coverage.,3 questions,,A,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[20:01],Question on provisioning percentages for standard assets.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[21:04],Three questions on Net Interest Income (NII).,3 questions,,D,medium
Dec 2026,,Shift 1,https://youtu.be/6zZSTvj1y60,youtube,[25:47],Question using the term 'USD Mio' in a forex/banking context.,,USD in millions,A,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[2:10],Question on Standardised Approach for retail banking.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[2:10],Case study on calculating mean and standard deviation across four different businesses.,4 businesses,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[3:43],Question on Diamond Dollar Account (DDA).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[4:13],"Case study on NPA provisioning covering standard, sub-standard, and D3 assets.",,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[4:13],Question on daily volatility.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[4:44],Case study on NRE and NRO accounts.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[5:49],Case studies on Net Interest Margin (NIM) and Net Interest Income (NII).,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[6:51],MCQ on the Liquidity Coverage Ratio (LCR) formula.,,HQLA divided by net cash outflows over 30 days,D,high
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[7:21],Case study or numerical on net cash outflow for LCR.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[7:52],Case study on risk calculation (first method).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[9:26],Case study on Letter of Credit (LC).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[11:31],Question on ICAAP under Basel Pillar 2 (SREP).,,Falls under SREP / Basel Pillar 2,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[13:06],10-mark case study on CRR.,10 marks,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[14:11],Question on number of days allowed for document submission under an LC.,,21 calendar days,A,high
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[16:18],Theory question on Value at Risk (VaR).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[17:22],Question on first leg and second leg of a swap/forex transaction.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[17:22],Question on TCS rate on education loans.,,Zero (0%) when loan is taken from an Indian bank/institution,A,high
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[17:52],"Question on bank balance sheet, current ratio, and liquid ratio.",,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[18:24],Questions on Yield to Maturity (YTM).,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[19:25],"Question on ALM maturity buckets (overnight to 10 years, RBI 28-day bucket focus).",28-day bucket; 5%-10% tolerance,,D,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[19:56],Question on Modified Duration.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[20:29],Question on the purpose and coverage of URR 725.,,,A,high
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[21:33],"Question on call and put options (ITM, ATM, OTM).",,,C,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[24:44],Case study requiring calculation of Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/OiwdWCHAJY8,youtube,[26:48],Question on intrinsic value.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[2:30],"Case study on types of NRI accounts (NRE, NRO, PIO).",,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[2:30],Question on option price and strike price.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[2:30],Case study on Letter of Credit (LC).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[2:30],"Case study on NPA provisioning norms covering standard, sub-standard, doubtful, and loss assets.",5 marks,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[3:02],Case study / numerical on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[3:02],Case study on bank balance sheet.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[3:02],Case study on collateralized borrowing.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[3:02],Case study on Standard Deviation.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:04],"Question on first leg, second leg, and forward leg.",,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:04],Question on Net Interest Margin (NIM).,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:04],Question on bond duration and Macaulay Duration.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:04],Question on Basel Pillar 2.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],Theory case studies on Basel III.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],Case study on Cash Reserve Ratio (CRR).,5 questions,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],Numerical calculations on Repo.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],One-liner question on Capital Conservation Buffer / Countercyclical Capital Buffer percentage.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],Question on TCS on education loans.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],"Question on call/put option moneyness (ITM, ATM, OTM) given strike rate, premium, and spot rate.",,,C,high
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[4:36],Numerical on Leverage Ratio.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[5:07],Question on interest recognition/treatment process in NPA accounts.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[5:07],One-mark question on intrinsic value.,1 mark,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[8:10],5-mark question on Net Worth.,5 marks,,D,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[8:51],Question on Basis Risk.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[9:54],Numerical on Operational Risk calculation using the Basic Indicator Approach (first approach).,alpha = 15%,,B,high
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[11:56],Question on 21-day export document presentation rule and 5 banking days verification period under LC.,21 days; 5 banking days,,A,high
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[18:44],Question on haircut/discount applied to revaluation reserves in Tier 2 capital.,,55% discount applied (45% counted),D,high
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[18:44],Question on specific risk and strategic risk.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[21:19],Forex numerical on forward rate and cross rate.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[21:49],Question on Diamond Dollar Account (DDA).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[23:24],Question on how much External Commercial Borrowing (ECB) can be raised given Tier 1 and Tier 2 capital.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[24:25],One-liner on Treasury Management.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[24:25],Question on Altman Z-score.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/l--UmfsMGfM,youtube,[25:58],"Questions on futures, options, and Asset Liability Management (ALM).",,,C,low
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[0:40],Case study on calculating net cash outflow for Liquidity Coverage Ratio (LCR).,,,D,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[2:10],"Case study on NPA provisioning covering standard (agri/MSME 0.25%, CRE 1%, CRE-RH 0.75%, others 0.4%), sub-standard, D1/D2/D3, and loss assets.",,"Standard: 0.25% agri/MSME, 0.75% CRE-RH, 1% CRE, 0.4% others; Sub-standard: 15% secured / 25% unsecured; D1: 25%/100%; D2: 40%/100%; D3/Loss: 100%",D,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[2:42],Case study on NRE and NRO accounts.,5 marks,,A,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[3:12],Multiple case studies on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[3:44],"Combined 5-mark direct case study on Net Interest Margin (NIM), Net Interest Income (NII), and Leverage Ratio.",5 marks,NIM = NII / Yielding Assets (non-NPA assets),D,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[4:46],Case study on NRI Power of Attorney (POA).,,,A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[5:20],Question on what STRIPS (Separate Trading of Registered Interest and Principal of Securities) means.,,Separate trading of interest/coupon and principal parts of government securities,C,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[7:28],Question on the Liquidity Coverage Ratio (LCR) formula.,,HQLA divided by net cash outflows,D,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[7:59],Question on Net Overnight Open Position (NOOP) definition and regulatory limit.,,Net outstanding EOD position; limit must be <= 25% of Tier 1 + Tier 2 capital,A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[9:29],Question on CRR and SLR calculation.,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[10:04],Case study on Letter of Credit (LC) covering roles of participating banks and LC types.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[11:05],Question on Domestic Systemically Important Banks (D-SIBs).,,"SBI, HDFC Bank, and ICICI Bank",B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[12:05],Case study on Operational Risk under the Standardised Approach for the Retail Banking business line.,,12% beta factor for Retail Banking,B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[14:14],Case study on calculating mean and standard deviation for a person P with four different businesses.,4 businesses,,B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[15:54],Question on minimum turnover requirement to open a Diamond Dollar Account (DDA).,,Rs 3 crore turnover and 3 years in business (max 5 DDA accounts),A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[17:25],Question on Economic Value Added (EVA).,,Profit minus (Capital x K),D,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[23:11],Numerical on calculating daily volatility from 25-day volatility.,25-day volatility,Daily volatility = 25-day volatility / sqrt(25),B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[23:41],"Match-the-following question on Call Risk, Time Risk, and Funding Risk.",,Call risk = contingent liabilities; Time risk = delayed cash flow due to NPA; Funding risk = funding not available at required cost,B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[24:43],Forex question involving USD/INR and GBP/INR conversion.,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[25:46],Case study on market repo operations.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[27:12],Question on time limit for submitting documents under an LC.,,21 calendar days,A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[27:46],Case study / match-the-following on Altman Z-score safe and distress zones.,,Below 1.8 is risky/distress; above 3 is safe,B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[28:21],5-mark case study on swaps involving fixed and floating legs.,5 marks,,C,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[28:52],Theory question on core Treasury functions.,,"Linking banking to international markets, liquidity/ALM management, and forex management",C,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[29:22],Case study on haircut applied to exposure (when collateral haircut is separate).,,0% haircut on exposure (100% of loan exposure taken as-is),B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[29:22],Theory question mentioning rare earth metals.,,,A,low
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[37:16],Question on Aggregate Gap Limit (AGL).,,Difference between future foreign currency inflows and outflows,A,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[38:18],"Case study on FCNR, NRE, and NRO accounts.",,,A,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[38:18],One-liner questions on Basel III.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[43:25],Case study on Liberalised Remittance Scheme (LRS) and TDS/TCS.,"USD 250,000",,A,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[43:25],Case study on Person of Indian Origin (PIO).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[43:25],Question on M2 money supply measure (narrow vs broad money liquidity).,,Narrow money is most liquid; broad money is least liquid,C,medium
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[43:57],Question on Credit Linked Notes (CLNs).,,,B,high
Dec 2026,,Shift 1,https://youtu.be/nr1qlD76gak,youtube,[49:12],Question on Maturity Ladder.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[2:39],Questions on Capital Conservation Buffer (CCB) and capital charges.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[2:39],Two to three fill-in-the-blank questions on Net Overnight Open Position (NOOP / net outstanding position).,2-3 questions,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[3:10],Direct question asking which banks are designated as Domestic Systemically Important Banks (D-SIBs).,,"SBI, HDFC Bank, and ICICI Bank",B,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[3:40],Five to six conceptual questions on Letter of Credit (LC).,5-6 questions,,A,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[4:12],Question on Incoterms (CIF) asking whether liability lies with the seller or the buyer.,,"Seller bears cost, insurance, and freight liability under CIF",A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[4:44],Conceptual MCQ on UCP 600 presenting four statements and asking which one is incorrect.,4 statements,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[5:14],Forex numerical on cross rate calculation converting GBP and USD to INR.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[5:44],Forex numerical on calculating exchange rate after applying exchange margin.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[5:44],"Five-question case study on NRI accounts (son working in US, daughter going to US to study): joint NRI account eligibility, father as POA holder and permitted transactions, and loan limit against FCNR(B) deposit.",5 questions,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[7:20],"Fill-in-the-blank forex/futures numerical: spot rate is 1.25, futures contract is at 1.30, and rate on maturity date is 1.35 — calculate the payment/settlement.",spot 1.25; futures 1.30; maturity rate 1.35,,A,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[7:50],"Questions on identifying risk types (interest rate risk, time risk) and liquidity risk.",,,B,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[8:51],Case study / question on bonds.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[12:01],Case study on Net Interest Margin (NIM).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[12:01],"Case study on calculating CRR and SLR from financial data and liability exposures across three fortnights (new fortnight starting 29 April, data up to 28 April).",3 fortnights; 28 April / 29 April,,D,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[13:34],"Five-question case study on NPA provisioning for standard assets (agri, MSME), sub-standard, doubtful (D1, D2), and loss assets.","5 questions; standard 0.25%, 0.4%",,D,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[14:35],Numerical calculations on CRAR based on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[26:22],"Statistics case study requiring calculation of mean, standard deviation, and their relation to two positions.",,,B,high
Dec 2026,,Shift 1,https://youtu.be/i0xcMQiQoOM,youtube,[32:02],Question on licensing and regulatory authority for IFSC Banking Units (IBUs).,,IFSCA grants final license after informing RBI; only one IBU allowed per bank,A,medium
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[3:03],"Conceptual case study on NRE/NRO accounts: student going abroad for 2 years 3 months, rental income credit (NRO), joint account with wife joining after 1 year, and account status during a 3-month holiday in India.",2 years 3 months abroad; wife joining after 1 year; 3-month holiday in India,Rental income goes into NRO account,A,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[4:36],"Case study on NPA provisioning from a balance sheet showing standard (home loan, CRE), sub-standard, and doubtful loan assets.",,,D,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[6:39],"Fill-in-the-blank (no options) GBP/INR option numerical: strike rate 95.75, premium given, spot rate given — calculate the spot rate needed to be in-the-money.",strike 95.75,,C,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[7:41],"Numerical on Modified Duration given annual coupon 8%, annual return 6% / yield 8%, and Macaulay duration.",8% coupon; 6% annual return; 8% yield,,C,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[8:11],Two to three conceptual questions on UCP 600 rules.,2-3 questions,,A,medium
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[8:42],"Case study on an investor with three companies (A, B, C) having 3-year cash inflows, mean values, and standard deviations — asked to compute variance and compare inflows.","3 companies (A, B, C); 3-year cash inflows",,B,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[9:13],Questions on bonds and treasury management.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[9:45],Question on ICAAP.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[9:45],Question on the timing of export entry in EDPMS (Export Data Processing and Monitoring System).,,,A,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[13:27],Question on SMA-2 (Special Mention Account 2) overdue period.,,61 to 90 days,D,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[13:27],Question on Basis Risk.,,,B,high
Dec 2026,,Shift 2,https://youtu.be/90WPVduh8W0,youtube,[15:11],Question on the process of treatment of interest on NPA accounts.,,,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[0:26],Question on TCS rates and thresholds under the Liberalised Remittance Scheme (LRS).,USD 2.5 lakh/FY; Rs 10 lakh threshold,0% up to Rs 10 lakh and on education loans; 2% on overseas tour packages; 20% on investment/gift above Rs 10 lakh,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[2:28],"Case study on NRI/PIO residential status under FEMA (182-day rule) and NRE, NRO, FCNR(B), and RFC account rules.",182 days; USD 1 million/FY NRO limit; 1-5 years FCNR(B),,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[3:59],Case study on Risk-Weighted Assets (RWA) calculation for fund-based and non-fund-based exposures.,0% cash/G-Sec; 35% housing loan <=30L & LTV<=80%; 50% LTV 80-90%,,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[5:33],Question on Interest Coverage Ratio (ICR) and solvency thresholds.,1.5x warning threshold,ICR = EBIT / Interest,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[7:06],"Five-mark case study on FCNR(B) deposit features (1-5 year tenure, freely convertible currencies, 100% repatriable, tax-free, 0% interest if broken before 1 year, joint with resident on Former or Survivor basis).",5 marks; 1-5 years; <1 year 0% interest,,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[8:40],"Case study on PIO and OCI account eligibility, ban on agricultural/plantation land purchase, NRO repatriation limit, and RBI approval for Pakistan/Bangladesh nationals.",USD 1 million/FY,,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[10:43],Five-mark case study on Net Interest Margin (NIM) and Net Interest Income (NII).,5 marks,NIM = (NII / Average Earning Assets) x 100,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[12:17],"Question on accelerated provisioning norms for willful defaulters, non-cooperative borrowers, and fraud.",,Sub-standard 25% secured / 40% unsecured; D1 40%; D2 100%; Fraud 100% immediately or over max 4 quarters,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[14:19],Question on STRIPS (Separate Trading of Registered Interest and Principal of Securities) in G-Secs and reconstitution.,,Splits coupon and principal into zero-coupon bonds; zero reinvestment risk; duration equals maturity,C,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[15:53],"Question on Altman Z-score formula, ratios, and safe vs distress zones.",Z > 2.99 safe; Z < 1.81 distress,,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[17:30],"Question on NPA classification (>90 days overdue) and provisioning percentages across sub-standard, D1, D2, and D3 categories.",90 days overdue; 12 months sub-standard,Sub-standard 15% secured / 25% unsecured; D1 25%/100%; D2 40%/100%; D3 100%,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[18:32],"Case study on Basel III capital adequacy ratios (CET1, Tier 1, CRAR, CCB, Tier 2, and deductions like DTA/goodwill).",CET1 5.5%; Tier 1 7%; CRAR 9%; CCB 2.5%; Total 11.5%,,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[20:03],Case study on Forex arithmetic.,,,A,medium
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[20:35],Question on Operational Risk capital charge under Basic Indicator Approach (BIA) and Standardised Approach (TSA).,15% BIA; 3-year positive GI average; 12%/15%/18% TSA,,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[21:37],Question on Bank Balance Sheet schedules (Schedules 1 to 16).,,,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[23:09],Question on Diamond Dollar Account (DDA) eligibility rules and account features.,Rs 3 crore avg turnover over 3 years; max 5 accounts,Non-interest-bearing USD current account; min Rs 3 crore turnover; max 5 accounts,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[24:39],"Question on Basel III Leverage Ratio formula, minimum thresholds, and exposure components.",3.5% general; 4% D-SIBs,Tier 1 Capital / Total Exposure,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[26:11],"Case study on CRR and SLR maintenance, NDTL base (second preceding Friday), and shortfall penalty rates.",3% CRR; 18% SLR; BR+3% / BR+5% penalty,,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[27:53],"Question on types of Foreign Exchange risks (transaction risk, translation risk, economic risk).",,,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[28:53],Numerical question on Cross Rate calculation via USD (multiply for same-side direct quotes; divide for direct and indirect quotes).,,"Buy = Bid x Bid, Sell = Ask x Ask (direct-direct); divide opposite sides for direct-indirect",A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[30:28],Question on Basis Point Value (BPV / PV01) calculation for bonds.,1 bps = 0.01% = 0.0001,BPV = Price x Modified Duration x 0.0001,C,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[31:30],"Question on Net Overnight Open Position Limit (NOOPL) components, Board approval, and capital charge.",9% capital charge on higher of net long/short,,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[33:03],"Question on international trade payment methods (advance payment, open account, documentary collection D/P and D/A) and party risk.",,Advance payment = max importer risk; Open account = max exporter risk,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[34:04],Case study on Net Interest Income (NII) sensitivity and repricing gap (RSA - RSL).,,Delta NII = Gap x Delta r x (t / 365),D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[34:36],Question on inverse exchange rate.,,,A,medium
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[34:36],Question on ICAAP under Pillar 2 and the Board of Directors' ultimate responsibility for approval and annual review.,,Board of Directors has ultimate responsibility for approving and reviewing ICAAP annually,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[36:40],"Question on Treasury Mid-Office functions (independent risk monitoring, VaR/NOOP/AGL/stop-loss checks, MTM valuation, stress testing, reporting to CRO).",,,C,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[37:40],"Question on IFSC regulator (IFSCA Act 2019, unified regulator, HQ Gandhinagar, 9 board members, 3-year tenure, FEMA non-resident status).",2019 Act; 9 members; 3-year tenure,IFSCA,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[39:14],Question on Basel III Pillar 3 Market Discipline disclosures and DF table publishing frequencies.,,"DF2, DF3, DF4 (and LCR/NSFR) quarterly; DF1 and DF5-DF18 half-yearly",B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[40:45],Question on Delivery versus Payment (DvP) settlement mechanism and DvP models.,,"Eliminates principal/Herstatt risk; DvP I is gross-gross, DvP III is net-net",C,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[42:15],"Question on Basel III IRB risk parameters (PD, LGD, EAD, M) under FIRB vs AIRB.",,"Under FIRB bank estimates only PD; under AIRB bank estimates PD, LGD, EAD, and M",B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[44:18],"Question on LC date calculations (21 calendar days presentation, 5 banking days scrutiny, holiday extension rules for expiry vs latest shipment date).",21 calendar days; 5 banking days,"Expiry extends to next banking day on holiday, but latest shipment date never extends (UCP 600 Art. 29)",A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[45:53],Question on parties to a Letter of Credit and their roles.,,,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[48:28],Question on the role and liability of an Advising Bank in an LC.,,Checks apparent authenticity under UCPDC 600 Art. 9; has no payment liability,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[49:31],Question on Collecting Bank under URC 522 vs LC (identifying which bank is not a party to an LC).,,Collecting bank (URC 522) is not a party to an LC,A,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[50:31],Case study on ALM repricing gap (classifying cash credit as RSA and call money borrowing / term & savings deposits as RSL) and impact on NII/NIM.,,Positive gap + rising rates increases NII/NIM; negative gap + rising rates decreases NII/NIM,D,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[52:03],Question involving conversion of amounts between crores and lakhs.,,,D,low
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[53:06],Direct question on Gross Income calculation under Operational Risk Basic Indicator Approach and excluded items.,15% of 3-year positive average GI,"GI = NII + Non-Interest Income; excludes provisions, operating expenses, HTM gains, and extraordinary items",B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[55:11],"Question on Board of Directors' risk governance responsibilities (policy, risk appetite, RMCB, ALCO).",,Board of Directors is ultimate owner and approves risk appetite and policies,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[56:12],Question on Capital Conservation Buffer (CCB) percentage and earnings conservation bands.,2.5% of RWA; CET1+CCB = 8%,,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[57:15],Question on Risk Retention.,,"Self-bearing small, frequent expected losses through reserves or provisions",B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[57:47],Question on Internal Control and Risk Governance (Three Lines of Defense and Treasury front/mid/back office separation).,,1st line: Business/Branch; 2nd line: Risk & Compliance; 3rd line: Internal Audit,B,high
Dec 2026,2026-12-12,Shift 1,https://youtu.be/Pcth6tVCd8c,youtube,[59:20],"Question on special Letters of Credit (Revolving, Red Clause, Green Clause, Transferable, Back-to-Back).",,,A,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:05],Case study on NRE and NRO accounts covering rental income earned by an NRI and converting a resident savings account when shifting abroad with spouse.,,Rental income goes into NRO; existing resident savings account shifts to NRO,A,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:05],Direct case study on a bank balance sheet.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:05],Questions on the ICAAP document.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:05],Questions on UCP 600.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:05],Questions on Net Interest Margin (NIM) and Net Interest Income (NII).,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:36],Question related to spot exchange rate.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:36],"Questions on call/put options covering strike price, ITM, OTM, ATM, and intrinsic value.",,,C,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:36],Question on Repo rate.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:36],Questions on Basel III.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[2:36],Question on GIFT City IFSC Banking Unit (IBU).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[3:06],"Numericals / case studies on NPA provisioning covering standard, sub-standard, and doubtful assets (more than 7 questions).",>7 questions,,D,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[3:06],MCQ on External Commercial Borrowing (ECB).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[3:06],Question on Credit Conversion Factor (CCF).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[3:06],MCQ on ECGC.,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[3:36],Numerical on Value at Risk (VaR): calculating next-day VaR given valuation of Rs 96.75 and loss of 25 paise (0.25).,Rs 96.75; loss 25 paise (0.25),,B,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:07],Case study on Mean and Standard Deviation.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:07],Theory question on Value at Risk (VaR).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:07],Question on Yield to Maturity (YTM).,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:37],Questions on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:37],Question on how interest is treated in NPA accounts.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[4:37],Question on D-SIB buckets.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:08],Questions on Macaulay Duration and Modified Duration.,,,C,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:08],Question on URR 725 (bank-to-bank reimbursement rules under LC).,,,A,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:08],Question on collateralized borrowing.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:08],Numerical on yield curve / bond duration given alternate reference rate 6% and duration 5 years.,6% rate; 5 years duration,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:38],Question on Credit Risk.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[5:38],Question on Basis Risk.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[6:08],Case study on Letter of Credit (LC).,,,A,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[6:08],"MCQ and numerical on Liquidity Coverage Ratio (LCR), stock of HQLA, and net cash outflows over next 30 days.",30 days,,D,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[6:38],Question on current ratio / liquid ratio.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[6:38],Question on TCS on education remittances above Rs 10 lakh (self-funded vs educational loan).,Rs 10 lakh threshold,,A,high
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[10:20],Question on Pillar 3 disclosure frequency.,,,B,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[10:20],Conceptual question on Zero Coupon Bonds.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[12:03],Case study on Cash Reserve Ratio (CRR).,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[14:33],Question on futures and intrinsic value.,,,C,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[16:47],Numerical on Interest Coverage Ratio (ICR) / Incremental Coverage Ratio.,,ICR = EBIT / Interest,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[24:11],Question on accelerated provisioning.,,,D,medium
Dec 2026,,Shift 2,https://youtu.be/tMTK8u6AxVg,youtube,[26:13],Question on Net Worth.,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[3:18],Case study on NPA classification and provisioning.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[3:50],Question on Forex.,,,A,low
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[3:50],Question on Liberalised Remittance Scheme (LRS).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[3:50],"Question on Incoterms CIF (Cost, Insurance and Freight) asking whose responsibility cost, insurance, and freight are.",,Seller's responsibility,A,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[3:50],"Two to three questions / case study on NRI, FCNR, NRE, and NRO accounts.",2-3 questions,,A,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[4:20],Question on External Commercial Borrowing (ECB).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[4:20],Question on Export Credit Guarantee Corporation (ECGC).,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[4:20],Question on Capital Adequacy Ratio (CAR / CRAR).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[4:51],Two questions on Foreign Currency Convertible Bonds (FCCB).,2 questions,,C,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[5:52],Five-mark case study on Letter of Credit (LC).,5 marks,,A,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[6:23],Theory and numerical questions on derivatives (call option and put option).,,,C,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[6:56],Theory question on Risk-Adjusted Return on Capital (RAROC).,,,B,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[6:56],Theory question on Altman Z-score (interpreting whether a higher Z-score is safer).,,Higher Z-score indicates safer financial position,B,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[6:56],Five to six question case study on haircut calculation involving maturity mismatch (2 years).,5-6 questions; 2 years,,B,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[7:27],Question on bonds.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[7:57],Question on EXIM Bank.,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[11:43],Questions on Cash Reserve Ratio (CRR) and Statutory Liquidity Ratio (SLR).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[12:13],Questions on Repo rate and Reverse Repo rate.,,,C,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[12:13],Question on HQLA and Liquidity Coverage Ratio (LCR) formula.,,LCR = Stock of HQLA / Total Net Cash Outflows over next 30 days,D,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[13:24],Question on Net Demand and Time Liabilities (NDTL).,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[13:24],Five-mark case study on Net Interest Margin (NIM).,5 marks,NIM = Net Interest Income / Average Assets,D,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[13:54],Question on Trading Book exposure.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[14:24],Question on Risk-Weighted Assets (RWA).,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[15:33],Question on Diamond Dollar Account (DDA) eligibility and maximum number of accounts.,,Maximum 5 DDA accounts; Rs 3 crore average turnover,A,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[17:35],One-mark direct question on Domestic Systemically Important Banks (D-SIBs).,1 mark,"SBI, HDFC Bank, and ICICI Bank",B,high
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[19:54],Five-mark numerical question on cash flow.,5 marks,,B,medium
Dec 2026,,Shift 1,https://youtu.be/evOrA31afsE,youtube,[19:54],Two questions asking to identify the type of risk.,2 questions,,B,medium
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[1:17],Case study on Liquidity Coverage Ratio (LCR) requiring calculation of net cash outflow from inflow/outflow mismatch.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[3:01],"Question on Domestic Systemically Important Banks (D-SIBs) — count of D-SIBs in India and bucket classification of SBI, HDFC Bank, and ICICI Bank.",,"3 banks in India: SBI, HDFC Bank, and ICICI Bank",B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[4:39],"Case study on NPA provisioning covering standard assets (agriculture, housing loan, medium enterprise/SME), sub-standard, D1/D2/D3, and loss assets.",,,D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[8:32],Numerical calculation questions on CRR and SLR.,,,D,medium
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[8:32],"Question on Net Overnight Open Position Limit (NOOPL) covering market risk weight, minimum capital, and exposure limit.",,100% risk weight; 9% minimum capital; max 25% of Tier 1 + Tier 2 capital,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[9:07],Question on the Liquidity Coverage Ratio (LCR) formula.,,HQLA / Net cash outflows over 30 days,D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[10:11],Case study on Person of Indian Origin (PIO) and NRI.,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[10:45],Five-mark case study on Net Interest Margin (NIM) and Net Interest Income (NII).,5 marks,NII = Interest Received - Interest Paid; NIM = NII / Average Total Assets,D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[11:51],Case study on NRE and NRO accounts covering who can open which account.,,,A,medium
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[12:53],Case study on TCS (one caller later noted no TCS calculation appeared).,,,A,low
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[13:26],Case study on Risk-Weighted Assets (RWA) including risk weight for AAA-rated exposure.,,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[13:57],Case study on haircut.,,,B,medium
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[15:50],Question on Economic Value Added (EVA).,,EVA = Profit - (Capital x K),D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[19:35],Question on minimum loss data collection threshold under Advanced Measurement Approach (AMA) for operational risk.,,"Not more than Rs 50,000 under AMA",B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[21:40],Question on STRIPS (Separate Trading of Registered Interest and Principal of Securities).,,Separate Trading of Registered Interest and Principal of Securities,C,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[24:14],Case study on Aggregate Gap Limit (AGL) from overnight to monthly buckets.,,,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[24:46],Question on ICAAP (Internal Capital Adequacy Assessment Process) under Basel Pillar 2.,,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[28:37],One numerical question on Cross Rate.,1 question,,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[30:45],"Case study on calculating mean, variance, standard deviation, and daily volatility.",,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[38:41],Case study on Letter of Credit (LC) involving two separate shipments / deviations.,2 shipments,,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[39:56],"Question on Basel III Pillar 3 disclosure forms DF2, DF3, and DF4 and their publishing frequency.",,Quarterly,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[41:58],"MCQ asking which bank is NOT a party to a Letter of Credit (options: Reimbursing Bank, Negotiating Bank, Confirming Bank, Collecting Bank).",,Collecting Bank,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[43:38],"Question on risks in the Trading Book (market risk, liquidity risk, default/credit risk, operational risk).",,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[45:32],Question on Diamond Dollar Account (DDA) turnover period and maximum number of accounts.,,3-year turnover requirement; max 5 DDA accounts,A,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[46:58],Question on impact on Net Interest Margin (NIM) when interest rates increase or decrease on Cash Credit loans and call market borrowings/deposits.,,,D,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[48:30],"Questions on Sensitivity, Downside Potential, and Volatility.",,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[50:06],Questions on Operational Risk under Basic Indicator Approach (BIA) and The Standardised Approach (TSA).,,,B,high
Dec 2026,,Shift 1,https://youtu.be/xiccWTuFDxY,youtube,[59:14],"Direct questions on price volatility formula, Value at Risk (VaR), and Basis Point Value (BPV).",,,C,high
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[1:30],Questions on liquidity risk,,,B,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[1:30],"Five-mark case study on Duration Gap (DGAP), RSA/RSL weight, leverage, and modified duration of equity",Net worth 54,DGAP = DA - (RSL/RSA)*DL; MDE = DGAP * leverage,D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[2:00],Approximately eight forex and cross-currency numericals requiring ask rate and total value with margin,8 questions,,A,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[4:33],Operational risk calculation under the Basic Indicator Approach (BIA),,15% of 3-year average positive gross income,B,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[4:33],Five-question scenario-based case study on NRI banking and NRE accounts,5 questions,,A,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[5:03],Five-mark case study on Letter of Credit (LC),5 marks,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[5:03],Two to three questions on Liberalised Remittance Scheme (LRS),,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[5:03],Questions on Export Credit Guarantee Corporation (ECGC),,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[6:04],Questions on NPA classification and five questions on NPA provisioning,5 questions,,D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[6:04],One to two questions on Interest Rate Swaps (IRS),,,C,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[6:36],Two to three numerical questions on Basis Point Value (BPV),,Change in value * 0.01 / change in interest rate,C,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[7:38],Question on Nostro and Vostro accounts,,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[7:38],Five-mark case study on Commercial Paper (CP),5 marks,,C,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[8:09],SWIFT message code used for issuing a Letter of Credit,,MT 700,A,high
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[8:41],Question on Net Stable Funding Ratio (NSFR),,,D,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[8:41],Question on External Commercial Borrowings (ECB),,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[8:41],Case study on IFSC Banking Unit (IBU),,,A,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[9:11],Question on FALLCR (Facility to Avail Liquidity for Liquidity Coverage Ratio),,,D,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[9:11],Question on Modified Duration,,Duration / (1 + r),C,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[9:44],Question on minimum Leverage Ratio,,3.5% for normal banks; 4% for D-SIBs,D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[10:48],Five questions on definitions and classification of risks such as operational and strategic risk,5 marks,,B,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[10:48],Numerical calculation of CET1 ratio,,CET1 capital / RWA,D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[11:19],Questions on CRR and SLR,,,D,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[11:50],Direct forex cross-rate calculation from USD/INR and EUR/USD quotes,,Multiply bid by bid and ask by ask,A,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[12:20],Questions on RSA and RSL gap analysis,,Positive gap when RSA > RSL; negative gap when RSL > RSA,D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[12:51],Numerical calculation of mean and variance from stock prices,,,B,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[13:53],"Question on International Financial Services Centre (IFSC, GIFT City)",,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[14:23],Question on Global Depository Receipt (GDR),,,A,low
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[16:05],Applicable forex rate for retirement of an import bill,,Selling rate (bill selling rate),A,high
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[16:36],Question on accelerated provisioning for NPAs,,"Applies to wilful defaulters, fraud, or non-reporting to CRILC",D,medium
June 2026,,Shift 1,https://youtu.be/lhiTHKdT6rA,youtube,[23:53],Five-mark case study on Net Demand and Time Liabilities (NDTL),5 marks,,D,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[10:13],Operational risk case study covering Basic Indicator Approach (BIA) and Advanced Measurement Approach (AMA),,BIA: 15% of positive gross income; AMA: internal model with RBI approval,B,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[11:13],"Case study on NRI accounts (NRE, NRO, FCNR) and types of accounts an NRI can open",,,A,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[12:14],Question on Capital Conservation Buffer (CCB) and CET1 + CCB,,CCB 2.5%; CET1 + CCB = 8%,D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[12:44],"Four to five questions on IFSC and IFSC Banking Units (IBU), including minimum capital",,USD 20 million,A,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[13:14],"Numerical questions on CET1, AT1, Tier 2 capital, and CRAR",8 numericals on CET1/CRAR,CET1 5.5%; AT1 1.5%; CRAR = (Tier 1 + Tier 2) / RWA,D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[13:46],Case study on External Commercial Borrowings (ECB),,,A,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[14:16],Question on Duration Gap (DGAP) analysis,,,D,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[14:48],Maximum time allowed for a bank to examine LC documents under UCP 600,,5 banking days,A,high
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[15:49],Case study on Letter of Credit (LC),,,A,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[17:51],Question on Domestic Systemically Important Banks (D-SIBs),,"SBI, HDFC Bank, ICICI Bank",D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[18:53],Question on Net Interest Margin (NIM),,,D,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[18:53],Minimum Leverage Ratio for banks other than D-SIBs,,3.5%,D,high
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[20:57],Numerical question on variance calculation,,,B,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[21:58],Question on NDS-OM (Negotiated Dealing System - Order Matching) platform for government securities,,Operated by RBI for G-Sec trading,C,high
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[23:30],"Five-mark case study on CRR, SLR, and NDTL",5 marks,,D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[27:33],Question on Options derivative contracts,,,C,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[27:33],Case study on MCLR and its relationship with the policy repo rate,,,D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[28:35],Questions on ADR and GDR,,,A,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[29:06],Questions on NPA provisioning and accelerated provisioning,,,D,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[29:36],Under which Act was IFSC established in India,,"SEZ Act, 2005",A,high
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[30:37],Case study on EXIM Bank,,,A,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[31:07],Question on sensitivity analysis,,Tests impact of changing a single parameter,B,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[34:45],Numerical question on Treasury Bill (T-Bill) yield,,,C,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[37:53],Forex numerical problems and case study,,,A,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[38:23],Calculation of Risk-Weighted Assets (RWA),,,D,low
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[39:23],Question on RSA and RSL positive and negative gap,,,D,medium
June 2026,,Shift 3,https://youtu.be/Udu3Bpe6tNw,youtube,[40:27],Question on scenario analysis,,,B,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[1:18],"Five-mark Basel III / CRAR case study calculating AT1, CET1, and CRAR from given data",5 marks,CRAR = Total Capital / RWA,D,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[1:49],Five-mark case study on Letter of Credit (LC),5 marks,,A,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[2:21],Question on credit risk,,,B,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[2:51],Question on Commercial Paper (CP) minimum issue denomination,,Rs 5 lakh,C,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[2:51],What is SWIFT code MT 700 used for,,Issuing a Letter of Credit,A,high
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[3:24],Which risk category includes strategic risk,,Operational risk (speaker claim),B,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[3:54],Question on NPA and provisioning,,,D,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[4:26],Question on bond duration / Macaulay duration,,,C,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[4:58],One-mark question on Certificate of Deposit (CD),1 mark,,C,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[5:30],"Questions on NRE, NRO, and FCNR accounts",,,A,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[5:30],Question on 5% provisioning in standard assets,5%,,D,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[6:00],Questions on Government Securities (gilt-edged market) and four questions on Treasury Bills,4 questions on T-Bills,"91, 182, 364 days tenors",C,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[6:30],Definition of Basis Risk,,Interest rates of different items changing in different magnitudes,B,high
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[7:00],"Questions on treasury and monetary policy tools (SDF - 2 questions, MSF, Repo, Call Money, CRR/SLR)",2 questions on SDF,,C,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[7:35],Five-mark case study on NDTL calculation,5 marks,,D,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[8:06],Question on gap / mismatch risk (RSA and RSL),,,D,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[8:36],Question on shipment risk in international trade,,,A,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[9:06],Question on High Quality Liquid Assets (HQLA) levels and haircuts,,"Level 1: 0%, Level 2A: 15%, Level 2B: 50%",D,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[10:09],Minimum capital support required from parent bank to open an IBU in IFSC,,USD 20 million,A,high
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[10:39],"Operational risk approaches (BIA 15% alpha and TSA 8 business lines with 12%, 15%, 18% beta)",,"BIA 15%; TSA 12%, 15%, 18%",B,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[11:42],Question on Red Clause LC vs. Green Clause LC,,Red Clause: pre-shipment advance; Green Clause: includes warehousing/shipment,A,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[12:12],Question on Risk-Weighted Asset (RWA) percentages,,,D,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[13:48],Applicable forex rate on cancellation of a forward contract,,"Opposite rate: selling contract cancelled at buying rate, buying at selling rate",A,high
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[14:52],Question on nomination facility in an NRE account,,Speaker claimed not allowed,A,medium
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[15:26],Maximum holding period and retention limit for unspent foreign currency in India,,"180 days; up to USD 2,000 in notes/TCs; no limit on coins",A,high
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[15:57],Four to five questions on EXIM Bank,4-5 questions,,A,low
June 2026,,Shift 2,https://youtu.be/tIChzkC2rNw,youtube,[16:31],Penalty rule for CRR default,,"Bank Rate + 2% on Day 1, + 3% on Day 2 (speaker claim)",D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[2:10],NPA classification norm for short-duration agricultural crops,,,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[2:41],Five to six questions (including a case study) on Macaulay Duration and Modified Duration,5-6 questions,,C,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[2:41],"Five to eight questions on Treasury Bills (tenure, denomination, issue at discount) and Government Securities",5-8 questions,"91, 182, 364 days; multiples of Rs 25,000; issued at discount by RBI for GOI",C,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[3:44],"Tier 1 + CCB, minimum total capital requirement under Basel III, and numerical on minimum capital requirement",,10.5% global; 11.5% in India,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[5:46],Case study on NDTL and CRR/SLR,,,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[7:16],Question on gap or mismatch risk between short-term liabilities and long-term assets,,,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[8:17],Numerical question on High Quality Liquid Assets (HQLA) and LCR,,"LCR = HQLA / Net Cash Outflow >= 100%; haircuts 0%, 15%, 50%",D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[8:47],"Case studies on NRE and FCNR accounts, including nomination rules",,,A,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[9:17],Question on External Commercial Borrowings (ECB),,,A,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[9:50],Question on Marginal Standing Facility (MSF),,Maximum 2% of NDTL,C,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[10:23],Question on Standing Deposit Facility (SDF),,,C,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[10:53],Fill-in-the-blank question on percentage of market risk and operational risk,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[11:23],Minimum capital requirement for IFSC Banking Units (IBU),,USD 20 million,A,high
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[11:54],Operational risk under The Standardised Approach (TSA) and beta factors for 8 business lines,,,B,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[13:02],Case study on Letter of Credit and question on Red Clause LC,,,A,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[13:32],Question on Risk-Weighted Assets (RWA),,,D,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[14:03],Maximum number of days a returning resident can keep unspent foreign currency,,180 days,A,high
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[15:07],Minimum CET1 + CCB requirement under Basel III in India,,5.5% + 2.5% = 8%,D,high
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[15:39],Question on SOFR (Secured Overnight Financing Rate),,Published by the US Federal Reserve,C,high
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[16:10],Question on systematic / systemic risk,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[18:49],Question on EXIM Bank,,,A,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[20:23],LC document rules regarding actual shipment date vs. Bill of Lading date and insurance date,,,A,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[24:14],Provisioning in substandard accounts for wilful defaulters,,,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[25:56],Case study on types of risk,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[27:26],One question on Altman Z-score,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[29:54],"Question on EDPMS (Export Data Processing and Monitoring System) functions such as BRC, Bill of Lading reporting, and advance remittance",,,A,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[30:25],Question on LCR with 110% cash flow and accelerated provisioning,110%,,D,medium
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[30:25],Question on the pillars of Basel III,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[32:00],Question on FALLCR tenure,,,D,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[32:00],Question on variance and standard deviation,,,B,low
June 2026,,Shift 2,https://youtu.be/oZckHgio9t4,youtube,[32:30],Question on permissible remittances under Schedule III of LRS,,,A,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[0:47],Five questions on daily volatility,5 questions,,B,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[0:47],Questions on time risk and liquidity risk,,,B,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[1:21],Question on Duration Gap (DGAP),,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[1:21],Direct questions on foreign exchange rates,,,A,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[1:21],"Questions on mean, variance, and standard deviation",,,B,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[1:52],Questions on ECGC,,,A,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[1:52],Credit risk model developed by JP Morgan,,CreditMetrics,B,high
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[2:30],Simple forex currency conversion question involving British Pound (GBP),,,A,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[2:30],Questions on Global Depository Receipt (GDR),,,A,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[2:30],Question on LCR related to 110%,110%,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[2:30],"Question on types of risk (country, counterparty, strategic risk)",,,B,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[3:38],Question on Treasury Front Office,,,C,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[3:38],Questions on IFSC Banking Unit (IBU),,,A,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[3:38],Question on ALM time buckets,,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[4:13],Question on net worth limit,,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[4:49],Question on IFSC limit,,,A,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[4:49],Case study on Letter of Credit rejected by the bank due to LC expiry,,,A,high
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[4:49],Question on Modified Duration,,,C,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[5:19],"Case study on CRR, SLR, NDTL, and daily CRR values",,,D,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[5:19],"Questions on Capital Conservation Buffer (CCB), CET1, and Leverage Ratio",,,D,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[6:16],Without-option case study on NPA,,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[6:50],Question on forex Bill Selling Rate,,,A,medium
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[7:31],Case study on wilful defaulter,,,D,low
June 2026,,Shift 1,https://youtu.be/ALDX8fywlC8,youtube,[7:31],"Numerical on Tier 1, AT1, Tier 2 capital, Tier 1 ratio, and RWA to total assets ratio",,,D,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[0:22],Applicable RBI risk weight for personal loans,,125%,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[1:22],Basel III CRAR case study computing total capital (Tier 1 + Tier 2) and total RWA,,Total RWA = Credit + Market + Operational RWA,D,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[1:53],Treatment and cap on General Provisions / General Loss Reserves under Basel III,,Included in Tier 2 capital up to 1.25% of total credit RWA,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[2:54],Discount applied to Revaluation Reserves under Basel III capital norms,,55% discount,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[3:27],Maximum limit for Innovative Perpetual Debt Instruments (IPDI) in Tier 1 capital,,15% of total Tier 1 capital; excess moves to Tier 2,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[4:28],Regulator of IFSC (GIFT City) and parent bank minimum capital for an IBU,,Regulator: IFSCA (not RBI); minimum capital: USD 20 million,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[5:00],Case study on Commercial Paper (CP),,Minimum Rs 5 lakh; tenure 7 days to 1 year; unsecured,C,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[5:30],Case study on risk management and question on standard deviation measuring portfolio volatility,,Higher SD indicates higher market risk,B,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[6:32],Statement-based question on Blockchain in trade finance and cross-border payments,,Works on Distributed Ledger Technology (DLT) with encrypted blocks and smart contracts,A,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[7:34],Conditions for setting up an Offshore Banking Unit (OBU) / IBU in IFSC,,"Requires RBI NOC, USD 20 million minimum capital, regulated by IFSCA",A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[8:35],Direct question on Swaps (Interest Rate Swap and primary purpose),,Exchange of fixed and floating cash flows; primary purpose is hedging,C,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[9:05],RBI risk weight slabs for housing loans linked to LTV ratio,,35% for LTV <= 80%; 50% for LTV 80% to 90%,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[10:40],ECGC IT-Enabled Services (ITES) policy (SITES / MITES) coverage and tenure,,Covers commercial and political risk up to 80% for 12 months,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[12:12],Liability of a Confirming Bank in a Confirmed Letter of Credit,,Equal to Issuing Bank; eliminates country and issuing bank risk,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[13:12],Concept of a Back-to-Back Letter of Credit,,Second independent LC opened backed by an original export LC,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[13:43],Case study on CRR and SLR calculation from NDTL,,Exclude inter-bank liabilities from NDTL before applying CRR/SLR,D,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[15:13],Automatic route borrowing limit per financial year under ECB,,USD 750 million,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[16:43],Question on Variance and its relation to standard deviation,,Variance = square of standard deviation,B,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[17:43],Question on Domestic Systemically Important Banks (D-SIBs),,"SBI, HDFC Bank, ICICI Bank; must hold additional CET1",D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[18:43],Direct question on Global Depository Receipt (GDR),,Used by Indian companies to raise foreign currency capital internationally,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[20:16],Question on daily volatility,,,B,low
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[20:16],Questions on Time Risk and Liquidity Risk,,Time risk: performing loan turning NPA causing inflow delay; liquidity risk: inflow-outflow mismatch,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[21:47],Application of forex merchant rates (TT buying vs. bill buying rate),,TT buying for inward clean remittances; bill buying for export bills,A,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[22:48],Credit risk model CreditMetrics (developer and what it measures),,Developed by JP Morgan; VaR-based; measures credit rating migrations and defaults,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[23:50],Simple forex cross-rate / chain rule conversion for GBP/INR,,GBP/INR = GBP/USD * USD/INR,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[24:20],Question involving 110% (LC insurance value under UCPDC or LCR target),110%,LC insurance: 110% of CIF/CIP value; LCR target: 100%,A,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[25:22],"Matching question on types of risk (settlement/Herstatt, pre-settlement, country, strategic)",,Matched definitions of each risk type,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[26:24],Numerical on RSA/RSL interest rate gap and effect of rising interest rates on NII,,Gap = RSA - RSL; positive gap with rising rates increases NII,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[27:26],"Case study on NRE, NRO, and FCNR(B) account rules",,NRE repatriable/tax-free; NRO non-repatriable for local income; FCNR(B) bank bears exchange risk,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[28:58],Accelerated provisioning for wilful defaulters in Doubtful 1 (D1) category,,100% (speaker claim vs. normal 25% secured),D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[30:01],"Five-mark reverse-calculation numerical on Basel III capital adequacy given Total Assets, Tier 1, AT1, and Tier 2",5 marks,Tier 1 ratio = Tier 1 / Total RWA,D,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[31:03],Practical case study on LC document rejection due to expiry / late presentation,,Must present within 21 days of shipment and on or before LC expiry date,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[32:35],Five-mark case study on NDTL and daily minimum CRR maintenance,5 marks; 90% daily minimum,Daily CRR cannot fall below 90% of required CRR; penalty Bank Rate + 3% / + 5%,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[34:05],"Five-mark case study on DGAP, Leverage, Modified Duration of Equity (MDE), and impact on equity",5 marks,Leverage = Assets/Equity; MDE = DGAP * Leverage; Delta Equity = -MDE * Delta r * Equity,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[36:08],Forex rate applied by bank on retirement of an import bill,,Bill Selling Rate,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[37:40],LRS remittance limits for overseas medical treatment and overseas joint ventures / ODI,"USD 250,000","Medical can exceed USD 250,000 with hospital estimate; JV/ODI within USD 250,000",A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[38:43],Formula for Duration Gap (DGAP),,DA - DL * (Total Liabilities / Total Assets),D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[39:45],Credit Conversion Factor (CCF) for Deferred Payment Guarantee,,100%,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[40:48],Concept and purpose of Stress Testing,,Tests capital adequacy under extreme but plausible worst-case scenarios,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[42:53],Meaning and treatment of Downstream Investment under FDI rules,,Investment by foreign-owned/controlled Indian company into another Indian company; treated as indirect foreign investment,A,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[44:55],Meaning of FALLCR (Facility to Avail Liquidity for Liquidity Coverage Ratio),,RBI allows a fixed share of SLR securities to count as Level 1 HQLA for LCR,D,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[46:57],Operational risk event-based loss categories under Basel (7 loss events / 8 TSA business lines),,"7 loss event types (internal/external fraud, system failure, physical damage, etc.)",B,medium
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[49:34],Selecting the best investment portfolio using Standard Deviation to Mean ratio (Coefficient of Variation),,Portfolio with the lowest CV (SD / Mean) is best,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[50:35],Numerical calculation of Expected Loss (EL = PD * LGD * EAD),PD 15%; LGD 80%; EAD 90,10.8,B,high
June 2026,2026-06-07,Shift 1,https://youtu.be/yusDzBp8-yo,youtube,[53:08],Who holds the right versus the obligation to execute an Option contract,,Option buyer (holder) has the right without obligation; option seller has the obligation,C,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[1:31],"Can an NRI add a resident Indian father as joint holder in NRE savings and FCNR(B) deposits, and under what mode of operation?",,"Yes, on a Former or Survivor basis only",A,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[7:09],"Can a bank grant a temporary overdraft in an NRE savings account to honor a local payment check with minor shortfall, and what are the limits?",,"Yes, up to Rs 50,000, to be cleared within 2 weeks",A,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[11:14],"Can a bank grant a rupee loan/OD against an FCNR(B) USD fixed deposit, and can the NRI nominate a resident Indian mother for the FCNR(B) deposit?",,Both are allowed (statement claiming resident mother cannot be nominated is false),A,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[16:18],"Calculate daily CRR shortfall given NDTL, CRR rate, repo rate (distractor), and actual CRR balance maintained","NDTL Rs 1,20,000 crore; CRR 4.5%; Repo 4.65%; Actual CRR Rs 4,600 crore","Rs 800 crore (Required Rs 5,400 crore - Actual Rs 4,600 crore)",D,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[22:00],Statement-based question comparing Robotic Process Automation (RPA) and Artificial Intelligence (AI) in banking,,RPA handles deterministic rule-based tasks and cannot make subjective corporate credit decisions; AI learns and recognizes patterns (Statements 1 and 3),B,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[27:38],"Who owns/promoted IBBIC (now IBDIC), the blockchain platform digitizing inland LCs in India?",,Consortium of leading Scheduled Commercial Banks in India with equal shareholding,A,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[33:17],A corporate loan is linked to 1-year MCLR (8% + 0.5% spread); RBI cuts repo rate by 25 bps without the bank cutting deposit rates. Must the bank immediately reduce the loan rate to 8.25%?,Loan rate 8.5%; MCLR 8%; Spread 0.5%; Repo cut 25 bps,No mandatory reduction; MCLR depends on the bank's internal cost of funds,D,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[38:22],"Under UCP 600, an importer asks to cancel an irrevocable USD 5,00,000 LC (offering an indemnity bond) because the foreign beneficiary is nearing bankruptcy. Can the bank cancel it?","LC amount USD 5,00,000",No; an irrevocable LC cannot be cancelled without the beneficiary's (and confirming bank's) consent,A,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[44:35],Calculate minimum CET1 + CCB required as on 31 March 2025 when March 2022 RWA grows by 25%,"2022 RWA Rs 1,25,000 crore; growth 25%; retained earnings 1.1%; 2022 Tier 1 Rs 5,000 crore; Tier 2 Rs 1,500 crore","Rs 12,500 crore (8% of projected RWA Rs 1,56,250 crore)",D,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[51:50],"Using projected RWA of Rs 1,56,250 crore, calculate total minimum capital including CCB and maximum standard Tier 2 capital for 9% CRAR","Projected RWA Rs 1,56,250 crore; CRAR 9%; CCB 2.5%","Total capital with CCB: Rs 17,968.75 crore (11.5%); Tier 2: Rs 3,125 crore (2%)",D,high
June 2026,,,https://youtu.be/bAseV6d0mF8,youtube,[55:56],Statement-based question on NRE joint holding and Power of Attorney (PoA) granted to a resident father,,Former or Survivor joint holding and local rupee payments via PoA are allowed; PoA holder cannot transfer to another NRI/NRE or open a new FCNR account (Statements 1 and 2),A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[2:35],Forex cross-rate calculation: compute GBP/INR rate from USD/INR and GBP/USD quotes,USD/INR 90; GBP/USD 1.25,INR 112.50 per GBP,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[5:13],Instrument used by an Indian company to raise capital from overseas investors in USD/EUR via an international depository bank without direct foreign listing,,Global Depository Receipt (GDR),A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[7:46],Maximum foreign currency notes and traveler's cheques a returning Indian resident can retain for future travel,"USD 2,700 notes; USD 600 TCs; foreign coins","USD 2,000 or equivalent (no limit on foreign coins)",A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[9:19],Time limit within which a returning resident must surrender excess unspent foreign currency notes and traveler's cheques,,Within 180 days,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[9:19],"War breaks out along a shipping route, causing vessel diversion, delay, and damage to goods; identify the trade risk",,Shipping risk,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[10:52],SWIFT message type used for issuing a documentary Letter of Credit,,MT 700,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[12:25],"An NRI visiting India requests USD 2,50,000 under LRS from his NRE account for a Europe trip; should the bank allow it?","USD 2,50,000","No; LRS is available only to resident individuals, not NRIs",A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[13:58],An NRI working in Singapore visits India 5-6 times a year briefly for family functions; how should the bank treat his NRE account?,5-6 short visits per year,Continue as NRE account since visits are temporary,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[16:31],Who is eligible to be appointed as nominee in an NRE account?,,Either a resident or a non-resident,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[18:35],"Under UCP 600, within how many banking days must a bank examine LC documents and decide whether to honor them?",,5 banking days,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[19:36],"Forex TOM (T+1) settlement date and INR amount for a deal executed on Friday 27 March 2026 (Sat/Sun non-working, no public holidays)","USD 2,00,000; rate 83.50/USD; deal date 27 March 2026 (Friday)","30 March 2026; INR 1,67,00,000",A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[21:40],Meaning of 'retirement of an import bill' in foreign trade finance,,Payment made by the importer to the bank against import documents,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[22:42],Type of Letter of Credit providing pre-shipment advance to an exporter upon submitting warehouse receipts,,Green Clause Letter of Credit,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[24:14],Under which Act was IFSC / IFSCA set up in India?,,"IFSCA Act, 2019 (speaker claim)",A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[24:45],Minimum capital required from a parent bank to set up an IFSC Banking Unit (IBU),,USD 20 million,A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[25:47],Maximum temporary overdrawing allowed by a bank in an NRE savings account,,"Rs 50,000",A,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[26:17],Minimum Leverage Ratio required by RBI for banks other than D-SIBs,,3.5%,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[28:52],Range of the Countercyclical Capital Buffer (CCCB) under RBI's Basel III framework,,0% to 2.5% of RWA,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[30:56],"Risk that interest rates of different assets, liabilities, and off-balance-sheet items change in different magnitudes",,Basis risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[32:31],Treasury dealer instructed to buy USD 100 mistakenly enters a sell transaction in the system; identify the error type,USD 100,Execution error,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[33:31],"Bank enters digital lending without market study, suffering poor execution and losses; identify the risk",,Strategic risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[34:32],"Calculate CET1 shortfall at 5.5% minimum given corporate loans, housing loans, and existing CET1 capital",Corporate loans Rs 800 crore (100% RW); Housing loans Rs 400 crore (50% RW); Existing CET1 Rs 48 crore,"Rs 7 crore (RWA Rs 1,000 crore; Required Rs 55 crore - Rs 48 crore)",D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[36:06],Risk report case study Q1: Which risk is indicated by stress in funding?,,Liquidity risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[37:09],Risk report case study Q2: Which risk is indicated by interest rate movements affecting bank earnings?,,Interest rate risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[37:09],Risk report case study Q3: Which risk is indicated by losses in treasury positions from security price movements?,,Market risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[37:39],Risk report case study Q4: Which risk is reflected by delayed repayments from large borrowers?,,Credit risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[37:39],Risk report case study Q5: Which risk is indicated by disruptions from internal processing system failures?,,Operational risk,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[38:43],Investment case study Q1: Calculate expected return across good and bad market scenarios,"Good: prob 0.5, return 12%; Bad: prob 0.5, return 8%",10%,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[40:16],Investment case study Q2: Calculate variance of the investment returns,Returns 12% and 8%; prob 0.5 each; mean 10%,4,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[41:47],Investment case study Q3: Calculate standard deviation of the investment returns,Variance 4,2%,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[42:17],Calculate 25-day portfolio volatility from daily volatility,Daily volatility 1.5%; 25 days,7.5%,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[42:48],Calculate capital required for an exposure to AAA-rated securities,Exposure Rs 150 crore; RW 20%; Capital requirement 9%,Rs 2.70 crore (RWA Rs 30 crore * 9%),D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[43:50],Calculate operational risk capital charge under Basic Indicator Approach (BIA),3-year average gross income Rs 100 crore,Rs 15 crore (15% alpha),B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[45:23],Find the BIA alpha factor given 3-year average gross income and operational risk capital charge,Average gross income Rs 300 crore; Capital charge Rs 45 crore,15%,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[45:54],Purpose of the Advanced Measurement Approach (AMA) in banking,,Calculate operational risk capital using the bank's own internal risk measurement system,B,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[47:26],Minimum denomination for issuing Commercial Papers (CPs) per RBI directions,,Rs 5 lakh and multiples thereof,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[48:28],Calculate Modified Duration of a bond given Macaulay Duration and YTM,Macaulay Duration 6 years; YTM 10%,5.45 years,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[49:29],Applicable RBI risk weight for an individual housing loan of Rs 25 lakh with 85% LTV ratio,Loan Rs 25 lakh; LTV 85%,50%,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[51:02],T-Bill case study Q1: Who issues Treasury Bills in India?,,Government of India (through RBI),C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[52:36],T-Bill case study Q2: Primary purpose for which the government issues Treasury Bills,,To meet short-term borrowing requirements,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[53:07],T-Bill case study Q3: Financial market classification of Treasury Bills,,Money market,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[53:38],T-Bill case study Q4: Identify a standard maturity period of Treasury Bills,"Options: 91, 81, 101, 71 days",91 days,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[54:10],T-Bill case study Q5: Issue price and redemption value of Treasury Bills,,Issued at a discount and redeemed at par,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[54:41],Correct description of a Certificate of Deposit (CD),,"Negotiable, unsecured money market instrument issued by banks",C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[57:16],How investing in gilt-edged securities helps a bank,,Maintains a safe and liquid investment portfolio,C,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[57:47],Calculate RBI penal interest rates on Day 1 and Day 2 for CRR shortfall given Bank Rate,Bank Rate 6.5%,Day 1: 9.5% (+3%); Day 2: 11.5% (+5%),D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[58:50],Haircuts applicable to Level 1 and Level 2A HQLA assets under LCR,,Level 1: 0%; Level 2A: 15%,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[59:52],"Normal NPA provisioning percentages for secured portion of D1, D2, and D3 assets",,D1: 25%; D2: 40%; D3: 100%,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[60:56],Minimum provision required on a standard asset linked to a wilful defaulter,,5%,D,high
June 2026,,,https://youtu.be/1TdLoKrZLk8,youtube,[61:59],Ratio measuring the extent to which Gross NPAs are covered by provisions,,Provisioning Coverage Ratio (PCR),D,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[2:51],Five-mark theory case study on Letter of Credit (LC),5 marks,,A,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[2:51],Case study on Duration and Modified Duration,,Modified Duration = Duration / (1 + r),C,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[3:21],Question on minimum Leverage Ratio,,4% for D-SIBs; 3.5% for other banks,D,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[3:52],Five questions on types of risks,5 questions,,B,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[3:52],Numerical calculation of CET1,,Minimum 5.5%,D,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[5:16],"Five-question case study on CRR, SLR, and NDTL with 5-day balances and 90% daily CRR minimum shortfall rule","NDTL Rs 10,000 crore; 5 days; 90% threshold; 5 questions",Penalty applies if daily CRR falls below 90% of required CRR,D,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[5:47],Questions on risk weight percentages including AAA-rated securities,,,D,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[6:18],"Three to four basic without-option forex numericals (up to 4 decimals), including import bill retirement and cross-rate calculation",3-4 questions; 4 decimals,,A,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[6:59],"Five-question case study on RSA/RSL, DGAP, Leverage Ratio, Modified Duration of Equity, and equity impact of a 200 bps rate change",5 questions; 200 bps,W = RSL/RSA; DGAP = DA - W*DL; Leverage = RSA/Equity; MDE = DGAP*Leverage,D,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[6:59],"Five-question case study on Mean, Variance, Standard Deviation (3 questions) and VaR (2 questions)",5 questions,,B,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[8:02],Two to three questions on Volatility and multi-day VaR scaling,2-3 questions,Daily VaR * sqrt(t),B,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[8:02],Question on Liberalised Remittance Scheme (LRS),,,A,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[8:34],Case study on NRI / NRE / FCNR accounts for a person returning to India after 6 years,6 years,,A,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[9:05],Two to three questions on IFSC and IBU,2-3 questions,,A,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[11:51],Question on CreditMetrics,,,B,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[11:51],Simple forex currency conversion question,,,A,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[11:51],Question on Global Depository Receipt (GDR),,,A,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[12:22],Question on External Commercial Borrowings (ECB),,,A,low
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[13:22],Operational risk question: dealer executes a sell instead of a buy order; identify the error category,,"Execution error (Execution, Delivery and Process Management)",B,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[16:24],Accelerated provisioning percentage for a wilful defaulter in D1 category,,40% (vs. normal 25% secured; D2/D3 100%),D,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[33:32],Case study on Commercial Paper (CP),,Minimum Rs 5 lakh and multiples; 7 days to 1 year,C,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[35:18],"Question on Blockchain in Indian banking (introduced by IDRBT, implemented by IBBIC)",,IDRBT / Indian Banks' Blockchain Infrastructure Co. Pvt. Ltd.,A,medium
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[37:23],Without-option question on Credit Conversion Factor (CCF) for guarantees / bid bonds,,Financial guarantee 100%; performance/bid bond 50%,D,high
June 2026,,Shift 1,https://youtu.be/lmvfFH6N10I,youtube,[39:24],Incorrect-statement question on features of FALLCR,,Limit 16% of NDTL; 90-day facility from RBI,D,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[1:40],Question on credit risk models,,,B,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[1:40],Question on strategic risk,,,B,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[2:10],Question on SWIFT code MT 700,,,A,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[2:44],Under which institution does EMF (Export Marketing Fund) operate?,,EXIM Bank,A,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[2:44],Case study on Risk-Weighted Assets (RWA) including 25% RWA growth,25% RWA growth,,D,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[3:29],Case study on Duration and Modified Duration,,,C,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[3:59],Case study on different types of risks,,,B,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[3:59],Ten questions (including a 5-mark case study) on Government Securities,10 questions,,C,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[4:39],Risk weight percentage for Qualifying Central Counterparty (QCCP) exposures,,2%,D,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[4:39],Case study on FCNR(B) account,,,A,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[5:19],Question on basis risk,,,B,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[5:52],"Case study on treasury/monetary policy products (CRR, SLR, SDF, Repo, Reverse Repo, MSF)",,,C,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[6:24],Case study on Net Demand and Time Liabilities (NDTL),,,D,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[6:55],Question on shipment risk,,,A,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[6:55],Question on gap / mismatch risk,,,D,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[7:28],Numerical question on High Quality Liquid Assets (HQLA),,,D,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[8:11],Minimum capital requirement for an IFSC Banking Unit (IBU),,USD 20 million,A,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[9:36],TSA operational risk 8 business lines and without-option question on beta factors / difference between two beta factors,,"12%, 15%, 18%",B,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[10:08],Question on Red Clause Letter of Credit,,,A,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[10:49],Question on NPA classification for crop seasons,,,D,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[11:21],Case study on CET1 + CCB,,5.5% + 2.5% = 8%,D,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[13:02],Question on systemic risk,,,B,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[13:51],One-mark question on SOFR (Secured Overnight Financing Rate),1 mark,,C,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[14:21],Four questions on Treasury Bills including T-Bill tenure,4 questions,,C,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[14:21],Five-mark case study on Letter of Credit (LC),5 marks,,A,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[15:27],Tenure of Cash Management Bills (CMB),,Less than 91 days,C,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[16:30],Maximum days an individual can hold unspent foreign currency and free retention limit,,"180 days; up to USD 2,000 freely retainable",A,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[17:01],Whether actual shipment date and Bill of Lading date must be the same or can differ,,May or may not be the same,A,medium
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[17:01],Five-mark case study on NRE account,5 marks,,A,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[18:02],Whether an insurance document dated after the shipment date is acceptable under LC,,Not acceptable; documents will be rejected,A,high
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[19:03],Four to five questions on EXIM Bank,4-5 questions,,A,low
June 2026,,Shift 2,https://youtu.be/xr0E34XlxlY,youtube,[22:13],Question on Value at Risk (VaR),,,B,low
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[3:35],Calculate the TT selling rate for USD given the interbank USD/INR quote and exchange margin.,USD/INR interbank 79.5025/79.5075; TT margin 30 paise,79.8075,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[6:40],"An exporter cancels a USD 2,00,000 forward sale contract booked at 85.30; determine the applicable spot rate for cancellation.","Contract USD 2,00,000 at 85.30; cancellation date 10/05/2025; spot 85.17/85.23; 1M premium 0.15/0.17; margin 0.20%",85.23,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[7:12],Calculate the applicable cancellation rate (spot selling rate plus exchange margin) for the cancelled export forward contract.,Spot selling 85.23; exchange margin 0.20%,85.40,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[8:44],Calculate the cancellation loss payable by the exporter per USD.,Cancellation rate 85.40; original forward rate 85.30,0.10 per USD,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[9:44],"Calculate the total INR cancellation amount payable by the exporter on the cancelled USD 2,00,000 forward contract.","USD 2,00,000; 0.10 per USD","Rs 20,000",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[10:46],Calculate the rate if the customer requests rebooking of the forward contract for 1 month from the cancellation date.,Spot selling 85.23; 1M forward premium 0.15/0.17; exchange margin 0.20%,85.57,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[12:54],An export bill negotiated on 01/06/2025 remains unpaid and is crystallized on 01/07/2025; calculate the crystallized INR amount.,"USD 1,00,000; negotiated at 82.40; market USD/INR 83.10/83.20; crystallization margin 0.25%","Rs 83,40,800",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[15:27],"Identify correct descriptions of Front Office, Mid Office, and Back Office functions in dealing room operations.",,All three correct (Front: dealing/trading; Mid: risk measurement/monitoring/MIS; Back: settlement/accounting/recording),A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[16:28],Identify the factors that determine interest rate differentials in the foreign exchange market.,,"All three (RBI policy rates, market demand-supply conditions, global prevailing interest rates)",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[18:01],"What actions can a bank take when USD 1,50,000 export proceeds arrive after a customer fails to meet obligations under a performance guarantee?","USD 1,50,000","All three (adjust proceeds against guarantee liability, invoke/recover from foreign currency funds, credit balance to exporter)",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[19:31],Calculate the GBP/INR cross bid rate from the given GBP/USD and USD/INR quotations.,GBP/USD 1.2800/1.2820; USD/INR 83.00/83.10,106.24,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[21:33],What is the overall annual remittance limit for resident individuals under RBI's Liberalised Remittance Scheme (LRS)?,,"USD 2,50,000 per financial year",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[22:34],"A resident individual needs USD 3,15,000 for medical treatment in the USA based on a doctor's estimate; how much foreign exchange can be released?","Estimated cost USD 3,15,000; LRS limit USD 2,50,000","Entire estimated amount of USD 3,15,000 can be permitted",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[24:06],What interest rate is permitted on a rupee loan extended by a resident individual to an NRI close relative under RBI guidelines?,,No interest (interest-free),A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[26:11],What are the minimum and maximum maturity periods for an FCNR(B) deposit account?,,Minimum 1 year and maximum 5 years,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[28:14],What is the prescribed RBI time limit for submitting export documents to an AD bank from the date of shipment?,,Within 21 days from the date of shipment,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[29:46],"Under UCPDC 600, what is the default status of a Letter of Credit if revocability is not explicitly stated?",,Irrevocable LC,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[31:16],"When a transferable Letter of Credit is transferred to two second beneficiaries, can a second beneficiary transfer it further?",2 beneficiaries,"No, a second beneficiary cannot further transfer the LC to a third party",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[32:48],Which document serves as evidence of physical import of goods by an importer?,,Bill of Entry,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[33:50],An Indian garment exporter requests an LC from a US buyer allowing 20% advance withdrawal before shipment; which LC type applies?,20% advance,Red Clause LC,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[35:51],"An inward LC for USD 1,55,000 expires on 14 Aug 2025 and documents are presented on 15 Aug 2025; what is the status of the presentation?","USD 1,55,000; expiry 14/08/2025; presented 15/08/2025","All three (discrepant due to late presentation, LC ceases to be valid after expiry, non-compliant)",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[36:53],"If the negotiating bank negotiates late-presented LC documents despite the discrepancy, who bears the risk?",,Negotiating bank bears the risk if the issuing bank refuses payment,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[37:55],What protection is available to the issuing bank when documents are presented after LC expiry?,,Issuing bank can refuse payment due to expiry and is not bound to honour discrepant documents,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[39:28],How can a negotiating bank protect itself before negotiating discrepant LC documents?,,Negotiate under reserve,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[40:29],"If an LC dispute goes to court and the court issues a stay order, what should the issuing bank do?",,Wait for further court orders,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[40:59],"Which Incoterm (EXW, FOB, CIF, or DDP) places the maximum obligation on the seller?",,DDP (Delivered Duty Paid),A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[43:02],What minimum average annual export turnover over the preceding 3 years is required to open a Diamond Dollar Account (DDA)?,Last 3 years,Rs 3 crore,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[44:34],"Within what period from the date of export must full export value of goods, software, or services be realized and repatriated to India?",,9 months,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[45:04],Which statement accurately defines Country Risk faced by banks?,,Credit risk where borrower/counterparty non-performance arises from restrictions imposed by a country,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[46:35],Above what threshold of a bank's total assets is country risk provisioning required on net funded exposure to a country under RBI norms?,,1% of total assets,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[48:08],"Under EXIM Bank's Supplier Credit scheme (as described), to whom is credit primarily extended?",,Overseas buyer,A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[49:09],Identify correct statements describing the functions of EXIM Bank of India.,,"All three (lines of credit to foreign entities, buyer/supplier credit, export marketing advisory and research)",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[50:11],Identify correct statements on the use of blockchain by Indian banks in international banking.,,Statements 1 and 2 only (digitizing trade finance docs and real-time cross-border payments; not limited to domestic KYC),A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[51:14],"Calculate Value at Risk (VaR) for a portfolio of 1,000 shares priced at Rs 500 over 22 trading days at 99% confidence.","1,000 shares at Rs 500 (Rs 5,00,000); daily volatility 2.5%; 99% confidence (Z=2.33); 22 trading days","Rs 1,36,500",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[53:17],"Calculate 30-day VaR for an investor's position of Rs 50,000 at 95% confidence.","Position Rs 50,000; daily volatility 2.5%; 95% confidence (Z=2); 30 days","Rs 13,700",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[54:21],Identify correct statements describing a bank's Trading Book.,,"Statements 1 and 2 only (short-term resale/price-movement positions, marked to market affecting P&L; excludes long-term strategic investments)",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[55:53],Identify correct statements describing stress testing in banking.,,"Statements 1 and 2 only (assesses extreme plausible events, identifies vulnerabilities across risks; not solely a regulatory formality)",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[56:54],What is the formula for calculating volatility over a time horizon T from daily volatility?,Time horizon T,Daily volatility * sqrt(T),B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[57:55],"Calculate 22-day VaR for a Rs 1,00,000 investment given daily volatility and Z-score.","Investment Rs 1,00,000; daily volatility 2.5%; Z=1.93; 22 trading days","Rs 22,620",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[58:56],Identify correct statements describing shipping risk in international trade.,,"Statements 1 and 2 only (damage/loss/delay in transit, covered by marine/cargo insurance; not solely importer's responsibility)",A,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[60:27],"Which risk arises from adverse business decisions, poor implementation, or failure to adapt to a changing business environment?",,Strategic risk,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[61:28],Identify correct statements describing the Leverage Ratio in banking regulation.,,"All three (Tier 1 capital / total exposure, non-risk-based measure, restricts excessive leverage)",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[62:29],"Which of the listed risks (Strategic, Operational, Settlement, Market) are NOT specifically captured under regulatory CRAR?",,Strategic risk and Settlement risk,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[63:31],"Under the BCBS 1996 Market Risk Amendment, what one-tailed confidence interval and holding period must banks use for daily VaR?",,99th percentile confidence level and 10 trading days holding period,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[66:05],"Given RWA on 31 March 2022 and annual growth rate of 25%, calculate the bank's RWA on 31 March 2025.","Initial RWA Rs 1,25,000 crore; annual growth 25%; 3 years (2022 to 2025)","Rs 2,44,141 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[67:38],Calculate the bank's CET1 capital on 31 March 2024 after adding annual retained earnings of 0.01% of RWA for 2 years.,"Initial CET1 Rs 5,000 crore; initial RWA Rs 1,25,000 crore; 25% RWA growth; retained earnings 0.01% of RWA; 2 years","Rs 5,035.16 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[71:15],Determine the bank's Additional Tier 1 (AT1) capital on 31 March 2025 assuming no additions or deductions.,Opening AT1 Rs 500 crore,Rs 500 crore,D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[71:47],Calculate the Capital Conservation Buffer (CCB) required on 31 March 2025.,"RWA on 31/03/2025 Rs 2,44,140.625 crore; CCB 2.5%","Rs 6,103.52 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[73:50],Calculate the CET1 capital requirement including CCB on 31 March 2025.,"RWA Rs 2,44,140.625 crore; CET1 5.5% + CCB 2.5% = 8%","Rs 19,531.25 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[75:21],"Which risks among Settlement, Credit, Operational, and Systemic risk are well captured under CRAR?",,Credit risk and Operational risk,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[76:57],"Calculate CET1 capital from the bank's given equity, reserves, and goodwill figures.","Paid-up equity, statutory/capital/AFS/revaluation reserves, P&L credit (3200, 2800, 100, 1300, 2500, 1200, 90); goodwill 200","Rs 10,890 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[78:01],Calculate Tier 1 capital by adding AT1 instruments (PNCPS and PDI) to CET1 capital.,"CET1 Rs 10,890 crore; AT1 (PNCPS + PDI) Rs 16,000 crore","Rs 26,890 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[79:02],Calculate Total Risk Weighted Assets (RWA) from Credit RWA and Market and Operational Risk capital charges.,"Credit RWA Rs 10,000 crore; Market risk capital charge Rs 200 crore; Operational risk capital charge Rs 1,200 crore; multiplier 12.5","Rs 27,500 crore",D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[80:36],What is the Basel formula for calculating Total Risk Weighted Assets (RWA)?,Multiplier 12.5,Credit RWA + 12.5 * (Market Risk Capital Charge + Operational Risk Capital Charge),B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[81:08],What Credit Conversion Factor (CCF) applies to bid bonds under Basel III norms?,,50%,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[82:10],What are the four components of the Integrated Risk Management process?,,"Strategy, Organization, Process, and System",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[83:10],"Under the Standardized Approach for Operational Risk, what is the difference between the beta factors of Payment & Settlement and Agency Services?",Payment & Settlement 18%; Agency Services 15%,3%,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[84:43],Identify the three Basel III approaches for computing Operational Risk capital requirements.,,"Basic Indicator Approach (BIA), The Standardized Approach (TSA), and Advanced Measurement Approach (AMA)",B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[85:13],What is the alpha factor under the Basic Indicator Approach (BIA) for Operational Risk?,,15%,B,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[85:45],Who generally heads the Front Office in a bank's treasury operations?,,Treasury Dealer / Chief Dealer,C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[87:17],Identify the primary functions of a bank's Treasury Department.,,"Liquidity/cash flow management, execution of investment/trading operations, and interest rate/market risk management (not credit risk monitoring of loans)",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[87:48],Identify correct statements describing State Development Loans (SDLs).,,"All three (issued by state governments for fiscal deficits, issued via RBI auction, pay half-yearly coupon)",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[89:21],"A bank enters a long futures contract for 1,000 units at 85 (initial spot 80); calculate profit or loss if expiry spot price is 81.","1,000 units; futures price 85; initial spot 80; expiry spot 81","Loss of Rs 4,000",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[89:51],"Calculate profit or loss on the long futures contract (1,000 units at 85) if expiry spot price is 80.","1,000 units; futures price 85; expiry spot 80","Loss of Rs 5,000",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[90:22],"Calculate profit or loss on the long futures contract (1,000 units at 85) if expiry spot price is 87.","1,000 units; futures price 85; expiry spot 87","Profit of Rs 2,000",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[90:53],"Calculate profit or loss on the long futures contract (1,000 units at 85) if expiry spot price is 85.","1,000 units; futures price 85; expiry spot 85","No profit, no loss",C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[91:25],What is the payoff outcome for the buyer of the long futures contract at 85 across different expiry price levels?,Futures price 85,Gain if price rises above 85 and loss if price falls below 85,C,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[91:55],What provisioning rate applies to standard exposures to a company whose non-nominee director appears more than once in the wilful defaulters list?,,5%,D,high
Dec 2025,,,https://youtu.be/CavhxQyVYfg,youtube,[92:56],After how many days from the payment due date is an unpaid minimum amount due on a credit card treated as NPA?,,90 days,D,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[1:38],Case study asked on Letter of Credit (LC) operations and parties.,,,A,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[2:08],Numerical calculation of Risk Weighted Assets (RWA) and CAR/CRAR.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[2:40],Case study asked on volatility calculation.,,,B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[3:11],Question on Operational Risk alpha factor under Basic Indicator Approach (or beta factor under TSA).,"BIA alpha 15%; TSA beta 12%, 15%, 18%",15% (for BIA alpha),B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[3:43],"Question on Dealing Room operations and roles of Front Office, Mid Office, and Back Office.",,Front: deals; Mid: risk checks; Back: settlement/reconciliation,C,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[4:43],Numerical question on Basis Point Value (BPV) of a bond.,,,B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[5:48],Which Incoterm places the highest responsibility/obligation on the seller?,,DDP (Delivered Duty Paid),A,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[7:50],Numerical calculation of Tier 1 capital.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[8:20],Which office is responsible for setting/dealing with stop-loss limits?,,Mid Office,C,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[8:51],Question asked on NPA provisioning norms.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[15:05],"Question on D-SIB bucket classification and additional CET1 requirement (SBI, HDFC, ICICI).","Bucket 1: 0.20%, Bucket 2: 0.40%, Bucket 4: 0.80%","ICICI Bucket 1 (0.20%), HDFC Bucket 2 (0.40%), SBI Bucket 4 (0.80%)",B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[20:49],Which account/reporting does RBI forex return STAT 5 pertain to?,,FCNR(B) account,A,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[38:09],Question on TCS threshold/rate limit under LRS asked without options.,,,A,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[39:41],"Whether remittance of USD 3,15,000 for medical treatment abroad (above USD 2,50,000 LRS limit) is permitted.","USD 3,15,000; LRS limit USD 2,50,000",Total amount permitted with doctor/hospital estimate,A,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[40:53],Calculate inward (buying) and outward (selling) forex rates given USD/INR spot quote and 25 paise margin.,Spot 80.0025/80.0075; margin 25 paise (0.25),Buying 79.7525; Selling 80.2575,A,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/67uY5KBxMzI,youtube,[45:28],Question on provisioning percentage for infrastructure loans (normal vs accelerated provisioning).,,"20% normal, 25% accelerated",D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[0:52],Question asked on the alpha percentage (Operational Risk Basic Indicator Approach).,,,B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[1:25],"Case study and questions on Dealing Room Front Office, Mid Office, and Back Office functions.",,,C,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[1:25],Case study asked on Letter of Credit (LC).,,,A,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[1:58],Two case studies asked on Risk Weighted Assets (RWA) and CAR/CRAR.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[1:58],Case study asked on volatility.,,,B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[2:30],Which Incoterm puts the maximum responsibility and obligations on the seller?,,DDP (Delivered Duty Paid),A,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[3:01],Who is responsible for setting and dealing with stop-loss limits?,,Mid Office,C,high
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[3:32],Questions asked on NPA provisioning.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[3:32],Numerical calculation of Tier 1 capital.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[4:54],Question asked on Basis Point Value (BPV).,,,B,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[6:29],Profit/loss calculation on selling USD 3-month futures/forward when the future price is lower (2-3 questions).,3 months,,A,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[9:03],Question asked on standard asset provisioning.,,,D,medium
Dec 2025,2025-12-07,Shift 1,https://youtu.be/3Xt6gMOR2uI,youtube,[9:33],Question asked on the transfer pricing mechanism.,,,D,medium
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[2:35],"Bank P enters a forward forex contract with Bank Q on 02 Dec 2024 to purchase USD 20,00,000 at 83.7250 settling 31 Jan 2025; calculate INR payable by Bank P.","USD 20,00,000; forward rate 83.7250; trade date 02/12/2024; settlement 31/01/2025","Rs 16,74,50,000",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[5:09],Calculate the GBP/INR cross rate (bid and ask) from given USD/INR and GBP/USD quotations on 15 Jan 2025.,USD/INR 83.2400/83.2600; GBP/USD 1.2670/1.2680,105.4651 / 105.5737,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[8:12],"An exporter receives an inward remittance of USD 25,000 on 10 Feb 2025 at a TT buying rate of 83.1200; calculate the INR credited.","USD 25,000; TT buying rate 83.1200","Rs 20,78,000",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[9:46],"Under UCP 600 Article 14(b), what is the maximum time allowed for a bank to examine LC documents for compliance?",,5 banking days from the date of presentation,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[12:52],Firm A (diamond importer/exporter with Rs 3.60 crore 3-year average annual turnover and 4 existing DDAs) requests new DDAs; is it eligible based on turnover?,Average annual turnover Rs 3.60 crore over 3 years; 4 existing DDAs,"Yes, because average annual turnover exceeds Rs 3 crore",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[15:26],How many additional Diamond Dollar Accounts can Firm A open when it already holds 4 DDAs?,4 existing DDAs; max limit 5,1 additional account,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[15:56],Can Bank B accept Firm A's request to maintain one of its new Diamond Dollar Accounts as an interest-bearing deposit account?,,"No, a DDA is a non-interest-bearing current account",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[16:27],"In Aug 2024 (FY 2024-25), Mr A remits USD 20,000 for his son's MBA in the USA (self-financed) at Rs 85.70/USD under LRS; calculate TCS.","USD 20,000; rate Rs 85.70/USD; FY 2024-25 threshold Rs 7 lakh; TCS 5%","Rs 50,700",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[21:36],"An Indian citizen in Dubai (not liable to tax abroad) earns Rs 12L Indian rent, Rs 5L NRE interest, and Rs 25L consultancy controlled from India in FY 2024-25; determine residential status under Section 6(1A).",Rs 12 lakh rent; Rs 5 lakh NRE interest; Rs 25 lakh consultancy; threshold Rs 15 lakh,Resident but Not Ordinarily Resident (RNOR),A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[23:37],An Indian citizen working in Singapore visits India for 135 days in FY 2024-25 and 410 days in the preceding 4 years with Rs 18 lakh Indian-source income; determine residential status.,135 days in FY 2024-25; 410 days in prior 4 years; Rs 18 lakh Indian income,Resident but Not Ordinarily Resident (RNOR),A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[25:38],What is the primary benefit of export bill discounting to an exporter?,,Provides immediate liquidity by allowing the exporter to obtain funds before the buyer pays,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[27:10],Which transaction is NOT permitted for resident individuals under RBI's LRS?,,Remittance for margin calls to overseas exchanges or purchase of lottery tickets,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[29:13],"Mr A receives USD 40,000 inward remittance from his brother abroad already credited to the Indian bank's Nostro account; which exchange rate applies?","USD 40,000",TT Buying rate,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[30:45],"Under Section 6(1A) of the Income Tax Act, who is treated as a Deemed Resident of India?",Income exceeding Rs 15 lakh,An Indian citizen with Indian-source income exceeding Rs 15 lakh who is not liable to tax in any other country,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[34:52],"Using Interest Rate Parity (simple interest), calculate the 6-month forward rate for USD/INR.","Spot USD/INR 85.85; 6M annual interest rates INR 6%, USD 2%",87.55,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[36:25],"Using Interest Rate Parity (simple interest), calculate the 3-month forward rate for SAR/INR.","Spot SAR/INR 22.90; 3M annual interest rates INR 5.75%, SAR 6.50%",22.86,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[39:32],Calculate the approximate 12-month forward premium for USD/INR using Interest Rate Parity.,"Spot USD/INR 85.85; 12M annual interest rates INR 6.25%, USD 2.25%",3.36,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[42:06],"Importer B needs to pay USD 1,00,000 after 6 months via a forward contract; calculate the INR payable at maturity using the 6-month forward rate.","USD 1,00,000; 6M forward rate 87.55","Rs 87,55,000",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[43:37],Why is the 3-month forward rate of SAR/INR lower than its spot rate?,SAR annual interest 6.50%; INR annual interest 5.75%,SAR is at a forward discount because its interest rate is higher than the INR interest rate,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[45:40],"Under UCP 600, how is a Letter of Credit treated if it does not specify whether it is revocable or irrevocable?",,Irrevocable LC,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[46:43],What is essential for a Letter of Credit to be treated as transferable?,,The credit must specifically state that it is transferable,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[47:13],What is the position of a second beneficiary regarding further transfer of a transferable LC?,,The second beneficiary generally cannot transfer the credit further,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[49:46],Which additional document is normally required under a Green Clause Letter of Credit?,,Proof that goods have been warehoused (warehouse receipt),A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[50:47],Which statement correctly describes a Deferred Payment Letter of Credit?,,Payment is made on a specified future date without requiring a bill of exchange,A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[51:47],What is the maximum foreign currency in notes and coins a resident individual can purchase per private visit to a standard foreign country?,,"USD 3,000 per visit",A,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[53:18],"Calculate CRAR given Tier 1 capital, Tier 2 capital, and Credit, Market, and Operational RWAs.","Tier 1 Rs 600 cr; Tier 2 Rs 200 cr; Credit RWA Rs 5,000 cr; Market RWA Rs 1,000 cr; Op RWA Rs 1,000 cr",11.43%,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[54:23],"Under Basel's Standardized Approach for Operational Risk, under which business line does Project Finance fall?",,Commercial Banking,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[55:24],"A bond portfolio's market value decreases by Rs 25,000 when yield rises by 0.25%; calculate its Basis Point Value (BPV).","Value decrease Rs 25,000; yield increase 0.25% (25 bps)","Rs 1,000",B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[56:56],"Under the Standardized Approach for Operational Risk, under which Level 1 business line do Escrow Services fall?",,Agency Services,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[57:28],"Under RBI's securitization framework, what is the Minimum Retention Requirement (MRR) for loans with original maturity of more than 24 months?",Maturity > 24 months,10%,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[59:04],What is the alpha factor under the Basic Indicator Approach (BIA) for Operational Risk?,,15%,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[60:04],At what percentage of RWA is the Capital Conservation Buffer (CCB) maintained under Basel III?,,2.5%,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[61:40],Calculate Operational Risk capital charge under TSA for Commercial Banking gross income of Rs 240 crore.,Gross income Rs 240 crore; Commercial Banking beta 15%,Rs 36 crore,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[62:41],What does the beta factor represent under the Standardized Approach (TSA) for Operational Risk?,,Fixed percentage applied to the gross income of each business line,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[63:41],Calculate Modified Duration of a bond with Macaulay Duration of 5.4 years and annual YTM of 8%.,Macaulay Duration 5.4 years; YTM 8% compounded annually,5 years,C,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[64:41],Calculate RWA for a retail loan exposure of Rs 80 lakh carrying a 75% risk weight.,Exposure Rs 80 lakh; risk weight 75%,Rs 60 lakh,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[65:11],"Calculate total RWA for a portfolio of corporate loans, housing loans, and government securities.",Corporate loan Rs 120L (100% RW); housing loan Rs 80L (50% RW); G-Secs Rs 50L (0% RW),Rs 160 lakh,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[66:13],What is the minimum Tier 1 capital requirement including Capital Conservation Buffer (CCB) under RBI Basel III?,,9.5% (7% + 2.5%),D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[67:45],"Calculate CRAR for a bank with Rs 90 crore eligible capital and Rs 1,000 crore RWA.","Eligible capital Rs 90 crore; RWA Rs 1,000 crore",9%,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[68:15],"Compare the volatility of Share X (500, 505, 498) and Share Y (500, 550, 460).","Share X: 500, 505, 498; Share Y: 500, 550, 460",Share Y is more volatile due to wider upward and downward price movements,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[69:16],Which statement best describes volatility in financial markets?,,Degree of fluctuation in the price or return of an asset,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[69:46],"Calculate Modified Duration of a 6-year bond with Rs 1,000 face value, 10% semi-annual coupon, priced at par (10% YTM).","6 years; FV Rs 1,000; 10% semi-annual coupon; priced at par; YTM 10%",4.43 years,C,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[71:48],A share trades at Rs 500 and an investor buys a put option at strike Rs 520; what does this confer?,Spot Rs 500; strike Rs 520,"Right, but not obligation, to sell the share at Rs 520 even if market price falls below Rs 520",C,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[73:19],An investor buys a European call option at strike Rs 750 for Rs 35 premium and expiry market price is Rs 810; determine the investor's position.,Strike Rs 750; premium Rs 35; expiry price Rs 810,Option exercised; intrinsic value Rs 60/share; net profit Rs 25/share,C,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[75:50],"Calculate NSFR and regulatory compliance given ASF of Rs 1,200 and RSF of Rs 1,000.","ASF 1,200; RSF 1,000","120%, satisfies the prescribed 100% minimum limit",D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[76:51],What is the beta factor for Commercial Banking under the Standardized Approach for Operational Risk?,,15%,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[77:52],What is the beta factor for Corporate Finance under the Standardized Approach for Operational Risk?,,18%,B,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[78:23],One mutual fund charges a 0.90% expense ratio while another charges 75 bps; which is cheaper and by how much?,Fund 1: 0.90%; Fund 2: 75 bps (0.75%),Second fund is cheaper by 0.15%,C,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[78:56],Which asset generally attracts a 100% Required Stable Funding (RSF) factor under NSFR?,Residual maturity 18 months,Loan granted to another financial institution with residual maturity of 18 months,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[81:02],Calculate Net Interest Income (NII) for ABC Bank given interest earned and interest paid.,"Interest income Rs 960 crore; interest expense Rs 600 crore; avg earning assets Rs 4,800 crore",Rs 360 crore,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[81:33],Calculate Net Interest Margin (NIM) for ABC Bank based on average interest-earning assets.,"NII Rs 360 crore; avg interest-earning assets Rs 4,800 crore",7.5%,D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[82:04],For what overdue duration is a loan account classified as SMA-1?,,31 to 60 days (speaker states 30 to 60 days),D,high
June 2025,,,https://youtu.be/uCd6M1taqOk,youtube,[83:35],How is a loan account classified if an instalment remains unpaid for 18 days?,18 days overdue,SMA-0,D,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[0:33],Calculate the impact on a bank's Net Interest Income (NII) from a 1% parallel increase in interest rates given repricing assets and liabilities.,Call money Rs 50 cr; cash credit Rs 40 cr; savings deposit Rs 50 cr; FD Rs 50 cr; rate increase +1%,NII decreases by Rs 0.1 crore (Rs 10 lakh),D,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[7:13],"Given a table of Tier 1 and Total Capital ratios (% of RWA) for Banks A, B, C, and D, identify which bank fails both Tier 1 and Total Capital norms.","Tier 1 ratios 8.2%, 9%, 7.9%, 8.1%; norms stated as 8% Tier 1 and 11.5% Total Capital",Bank C,D,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[9:15],A customer remits Rs 25 lakh abroad for medical expenses under LRS in FY 2025-26 without submitting PAN; determine the applicable TCS rate and amount.,Rs 25 lakh remittance; threshold Rs 7 lakh; taxable Rs 18 lakh; no PAN,10% on Rs 18 lakh (Rs 1.8 lakh),A,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[12:49],"A confirmed LC expires on Sunday, a hurricane closes the bank Mon-Wed, and the beneficiary presents documents on Thursday when the bank reopens; is presentation valid under UCP 600?",Expiry Sunday; bank closed 3 days (Mon-Wed); presented Thursday,"Valid, as presentation is permitted on the next working day when the bank reopens",A,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[15:53],Under which of the 8 Operational Risk business lines do Escrow Services offered by a bank fall?,,Agency Services,B,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[19:24],On what currency delivery basis are forex exchange rates usually quoted by default?,,Spot delivery (T+2),A,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[22:59],Which of the following is an example of effect-based classification of operational risk events under the earlier approach?,,Legal liability,B,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[28:40],Which combination correctly represents the factors affecting bond price volatility?,,"Yield, volatility, BPV, and yield",C,high
June 2025,,,https://youtu.be/iAnVLxLCbSQ,youtube,[31:46],"What is the unavoidable risk that remains even in a fully diversified portfolio across geographies, industries, and markets?",,Inherent risk,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[2:32],Identify correct conditions for an individual to be classified as Resident but Not Ordinarily Resident (RNOR).,9 years outside India; <730 days in 7 FYs; Indian income > Rs 15 lakh,All three statements correct,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[6:39],How much foreign currency can a person travelling from India for Hajj pilgrimage carry?,,Either full foreign exchange in notes/coins or up to the cash limit specified by the Hajj Committee,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[8:41],Identify correct statements regarding FCNR(B) accounts.,,"All three (NRI/PIO can open with AD-I bank, any permissible currency, only term/fixed deposit)",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[10:13],Identify correct guidelines for setting up an IFSC Banking Unit (IBU).,Min capital USD 20 million,"Statements 2 and 3 only (prior RBI permission required; parent bank provides USD 20M; only 1 IBU allowed, not multiple)",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[11:45],What is the maximum tenure of a Special Non-Resident Rupee (SNRR) account?,,7 years,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[12:47],What is the foreign currency cash limit for travellers/pilgrims visiting Iraq or Libya?,,"USD 5,000",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[13:18],What is the term for deriving the exchange rate between two currencies indirectly when a direct quote is unavailable?,,Cross rate,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[14:50],Identify eligible borrowers for External Commercial Borrowings (ECB).,,"All three (FDI-eligible entities, Central Govt recognized startups, Port Trusts)",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[16:54],"A person remits USD 40,000 to the USA for education funded via an education loan under LRS; calculate TCS at 0.5%.","USD 40,000; USD/INR 83.85/83.90; TCS 0.5%","Rs 16,780",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[19:28],What is the rule for releasing foreign exchange under LRS for a student admitted to an overseas university?,"LRS limit USD 2,50,000","Foreign exchange beyond USD 2,50,000 may be released based on documentary evidence from the university to the AD bank's satisfaction",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[21:02],What percentage of previous calendar year realized exports can a normal exporter self write-off for unrealized export dues?,,5%,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[22:03],What minimum capital must a parent bank provide to establish an IFSC Banking Unit (IBU)?,,USD 20 million,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[23:05],Identify correct statements regarding NRE and NRO accounts.,,Statements 1 and 3 only (NRE accepts remittances from abroad; domestic rupee account is redesignated NRO when resident becomes NRI),A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[24:36],"Which Incoterms 2020 term (EXW, CFR, CIF, or DDP) is the best deal for the buyer?",,DDP (Delivered Duty Paid),A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[26:07],What is the formula for calculating the forward exchange rate for a forward contract?,,Spot Rate + Forward Premium,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[26:38],Who is the unified regulator of International Financial Services Centres (IFSC) in India?,,IFSCA (International Financial Services Centres Authority),A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[27:39],Which currencies are quoted as indirect rates?,,"All of the above (GBP, EUR, AUD, NZD)",A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[28:39],From which authority must Indian and foreign banks obtain a licence to set up an IBU in an IFSC?,,IFSCA,A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[29:10],Identify correct statements regarding Exchange Earners' Foreign Currency (EEFC) accounts.,100% retention,Both 1 and 2 (resident persons/firms/companies can open; 100% of forex earnings can be retained in forex),A,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[30:11],"Under the four components of General Market Risk capital charge, which correctly describes Vertical Disallowance?",,A small proportion of matched positions in the same time band,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[32:14],What is the minimum Leverage Ratio requirement for Domestic Systemically Important Banks (D-SIBs) in India?,,4%,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[34:47],Identify incorrect statements regarding the Net Stable Funding Ratio (NSFR).,,Statements 2 and 3 (not a % of DTL; does not increase over-reliance on short-term wholesale funding),D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[36:50],Identify correct statements regarding the Countercyclical Capital Buffer (CCCB).,0% to 2.5% of RWA,"All three (built in good times for difficult times, credit-to-GDP gap is main indicator, varies 0%-2.5% of RWA)",B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[38:20],The 2007-08 Greece crisis is an example of which type of risk?,2007-08,Country risk,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[39:21],What are the responsibilities of the Asset Liability Management Committee (ALCO)?,,Both 1 and 2 (ensuring adherence to board risk tolerance limits; implementing liquidity risk management strategy),D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[40:23],Which risk is NOT included in the Basel Committee's definition of Operational Risk?,,Strategic risk (along with reputational risk),B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[41:24],Identify correct statements regarding Model Risk.,,"All three (gap between model-predicted and observed value, incorrect assumptions, statistical/insufficient data errors)",B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[42:59],Identify correct statements regarding Volatility.,,Both statements correct (combines sensitivity of target variable with instability of underlying parameters; statistical measure of dispersion),B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[44:01],Which items are components of Tier 2 (Supplementary) Capital under the Basel Accord?,,Undisclosed reserves and asset revaluation reserves,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[45:03],Identify correct statements regarding Basis Risk.,,"All three (interest rate differentials across assets/liabilities/OBS change in different magnitudes, fairly high in banks, NII expands on favourable shift)",B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[47:05],How many components are in the Enterprise-Wide Risk Management (ERM) framework?,,8 components,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[48:37],By what other name is Market Risk also known?,,Price risk,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[49:07],Which item is a component of Tier 1 (Core) Capital under the Basel Accord?,,Equity and disclosed reserves,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[50:10],Operational Risk is caused by which situations?,,"All three (inadequate/failed processes, human errors, external events)",B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[50:41],What is the value of alpha in the Basic Indicator Approach (BIA) for Operational Risk?,,15%,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[51:11],A company borrows USD 50 million for 5 years and uses it to extend a 10-year loan of USD 15 million; what risk does this illustrate?,USD 50M for 5 years; USD 15M loan for 10 years,Gap risk,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[52:13],What Available Stable Funding (ASF) factor applies to an 8-month loan taken from NABARD under NSFR?,8-month loan,50%,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[54:17],What is the industry average benchmark for the stock ratio Core Deposits to Total Assets?,,50%,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[54:49],Identify correct statements regarding Liquidity Risk Tolerance.,,Both 1 and 2 (explicitly approved by Board of Directors; may be expressed as minimum survival horizon),D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[56:23],"Under RBI's Master Direction (24 Sep 2021) on Securitization, what is the MRR for loans with original maturity of 24 months or less?",Maturity <= 24 months,5%,B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[58:54],What were the statutory minimum and maximum ranges for CRR and SLR until 2006?,Till 2006,CRR 3% to 20%; SLR 25% to 40%,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[59:24],Identify correct statements regarding Certificates of Deposit (CDs).,Min Rs 5 lakh; maturity 7 days to 1 year,"All three (negotiable with higher interest than FD, for HNIs in Rs 5L multiples, maturity 7 days to 1 year)",C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[60:54],After what minimum period can Commercial Paper (CP) be bought back?,,After 7 days,C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[61:24],When must funds borrowed by a bank under Call Money be repaid?,,Next working day,C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[61:54],What is the maturity time period for Notice Money?,,2 to 14 days,C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[62:24],What is the maturity period of Cash Management Bills (CMBs)?,,Less than 91 days,C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[63:27],Which eligibility conditions must an AD Category-I bank meet to become a Trading & Clearing Member of the exchange-traded currency options market?,Net worth Rs 500 cr; CRAR 15%; net NPA <= 3%,First three conditions only (3-year net profit is not mandatory),C,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[64:28],Which is the best method to assess business investment profitability while accounting for risk?,,Risk-Adjusted Return on Capital (RAROC),B,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[65:29],What is the correct definition of Provision Coverage Ratio (PCR)?,,Ratio of provisions to gross NPAs,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[66:32],"Identify which given account (1-season short crop, 2-season long crop, 2-month derivative MTM overdue) qualifies as an NPA.",Short crop 1 season; long crop 2 seasons; derivative 2 months,None of the above,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[68:04],What is the accelerated provisioning rate on substandard unsecured assets remaining NPA for up to 6 months?,Up to 6 months,25%,D,high
Dec 2024,,,https://youtu.be/1OqjfXP1J2E,youtube,[69:06],"For bank finance to an industrial project with an interest moratorium/gestation period, when does interest become due?",,Only after the gestation/moratorium period is over,D,high
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[4:09],Up to what percentage of exports realized in the previous calendar year can a Status Holder exporter self write-off?,,10%,A,medium
Dec 2025,,,https://youtu.be/nxxtRA3StYU,youtube,[6:47],Who is responsible for dealing with and setting stop-loss limits?,,Mid Office,C,high
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[10:26],Calculate the 1-month forward buying and selling rates for USD/INR given the spot rate and 1-month forward premium.,Spot (T+2) 83.2500/83.3300; 1M forward premium 28/32,83.2528 / 83.3332,A,medium
Dec 2025,,,https://youtu.be/nxxtRA3StYU,youtube,[16:05],"In an LC case study where ABC Ltd (India) imports machinery from XYZ Ltd (Germany) via Bank of India payable against shipping documents, identify the correct statements.",,"Statements 1, 3, and 4 (BOI is issuing bank, payment after compliant docs, exporter's bank may act as advising bank; XYZ is beneficiary, not applicant)",A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[25:33],You sold USD 2 months forward/put at 77 and the maturity spot price is 79; calculate the profit or loss per USD.,2 months; contract/strike price 77; maturity spot price 79,Loss of Rs 2 per USD,A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[38:22],Which Incoterm places the highest obligation on the seller?,,DDP (Delivered Duty Paid),A,high
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[43:40],"Identify the incorrect RBI forex return/statement mapping among STAT 8, BAL, and STAT 6.",,STAT 6 is wrong (FCNR(B) return is STAT 5),A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[47:08],Identify correct statements about the Cross Currency (Chain) Rule in the foreign exchange market.,,"All three (calculated via third common currency, used when direct quote is unavailable, obtained by multiplying/dividing given rates)",A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[49:18],Identify correct statements regarding a Diamond Dollar Account (DDA) maintained by a diamond exporter with an AD bank.,,"Statements 1, 2, and 3 only (daily conversion of balance to INR is not required)",A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[55:09],Calculate the buying rate for a demand export bill given the spot rate and bank exchange margin.,Spot 85.36; bank margin 0.10%,85.2750 (85.27464),A,medium
June 2025,,,https://youtu.be/nxxtRA3StYU,youtube,[59:36],Which entities authorized to deal in foreign exchange are eligible to set up an IFSC Banking Unit (IBU)?,,Indian public sector and private sector banks authorized to deal in foreign exchange,A,high
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[62:47],How much foreign currency cash is permitted under LRS for travellers proceeding on Hajj/Umrah pilgrimage?,,Up to the cash limit specified by the Hajj Committee,A,medium
2025,,,https://youtu.be/nxxtRA3StYU,youtube,[64:19],"Under CIF Incoterms, who is responsible for insuring goods until they reach the destination?",,Seller,A,medium
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[1:01],"What is the RBI-prescribed Basel III leverage ratio requirement for D-SIBs and other banks, and is it a minimum or maximum threshold?",4% for D-SIBs; 3.5% for other banks,Minimum 4% for D-SIBs and minimum 3.5% for other banks,D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[2:34],What type of risk arises from negative public opinion or adverse gossip about a bank?,,Reputational risk,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[3:34],"What is the risk that interest rates on different assets, liabilities, and off-balance-sheet items may change by different magnitudes?",,Basis risk,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[4:06],Tier 2 capital can be at most what percentage of Tier 1 capital?,,Maximum 100% of Tier 1 capital,D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[5:08],What is the Minimum Retention Requirement (MRR) for residential mortgage-backed securities (RMBS)?,,5% of book value,D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[6:09],Up to what percentage of export proceeds realised in the preceding calendar year can a status holder exporter self-write off?,,10% of exports realised in the previous calendar year,A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[6:39],How is volatility statistically defined/measured in risk management?,,Standard deviation,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[7:10],"If 64-day volatility is 56%, calculate the daily volatility (no options given).",64 days; 56% volatility,7%,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[8:13],What is the main indicator used in the Countercyclical Capital Buffer (CCCB) framework?,,Credit-to-GDP gap,D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[9:16],Over what time horizon does the Altman Z-score forecast the likelihood of a company going bankrupt?,,12 months,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[10:19],"Within the minimum 7% Tier 1 capital ratio, what is the maximum Additional Tier 1 (AT1) capital component?",Minimum Tier 1 = 7%; Total CRAR = 9%,1.5%,D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[11:21],By what factor is the capital charge for market risk multiplied to obtain equivalent risk-weighted assets (when 11.11 is not in options)?,,12.5 (using 8% international CRAR),B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[12:53],How many financial ratios are used in the Altman Z-score model?,,5 ratios,B,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[13:24],What is the method of determining the exchange rate between two currencies through the medium of a third currency called?,,Chain rule (or cross rate),A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[14:26],Which banks authorised to deal in foreign exchange are eligible to set up an IFSC Banking Unit (IBU)?,,Both public sector banks and private sector banks,A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[15:26],Which condition is NOT applicable for qualifying as a Resident but Not Ordinarily Resident (RNOR)?,Non-resident in 9 of 10 years; <=729/730 days in 7 years; deemed resident with Indian income > Rs 15 lakh; >182 days outside India,Stayed outside India for more than 182 days (this is an NRI condition),A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[16:28],What is the maximum maturity period for an FCNR(B) fixed deposit account?,,5 years,A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[16:59],"A USD/INR spot deal is entered on Wednesday 1 Feb; Friday 3 Feb is a US holiday, 4-5 Feb are weekend, and Monday 6 Feb is an EU holiday. What is the settlement date?",Deal date: Wed 1 Feb; 3 Feb US holiday; 4-5 Feb weekend; 6 Feb EU holiday,6 February (EU holiday is irrelevant for USD/INR),A,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[20:07],"A bank has a leverage ratio of 4.5% and Tier 1 capital of Rs 11,550 crore. Calculate its total exposure measure.","Leverage ratio = 4.5%; Tier 1 capital = Rs 11,550 crore","Rs 2,56,667 crore (approx.)",D,high
Dec 2024,2024-12-01,,https://youtu.be/flplM7-m6QM,youtube,[22:40],"Given USD/INR and GBP/USD quotes, calculate the GBP/INR bid rate to 4 decimal places (no options given).",GBP/USD bid = 1.2212; USD/INR bid = 82.5445,100.8033,A,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[1:08],"Case study (Bank Z): Calculate the duration gap (DGAP) given duration of assets, duration of liabilities, and RSL/RSA weight.","Net worth (Tier 1 + Tier 2) = Rs 2,000 cr; RSA = Rs 25,000 cr; RSL = Rs 24,000 cr; DA = 2.10; DL = 1.40; W = 0.96",0.756 (or 0.76),D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[5:25],Case study (Bank Z): Calculate the ALM leverage ratio (RSA divided by Tier 1 + Tier 2 capital).,"RSA = Rs 25,000 cr; Tier 1 + Tier 2 capital = Rs 2,000 cr",12.5 times,D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[6:58],Case study (Bank Z): Calculate the modified duration of equity using duration gap and leverage ratio.,DGAP = 0.756; Leverage ratio = 12.5,9.45,D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[8:01],Case study (Bank Z): Calculate the percentage impact on equity value for a 1.5% (150 bps) increase in interest rates.,Modified duration of equity = 9.45; Interest rate shock = +1.5% (150 bps),14.18% drop in equity value,D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[9:33],Case study (Popular Bank Ltd - LCR): Calculate the eligible amount of Level 1 HQLA.,"Level 1 HQLA = 65,000; Level 2A = 10,000; Level 2B = 5,000; Net cash outflow (30 days) = 79,000","65,000 (0% haircut)",D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[12:41],Case study (Popular Bank Ltd - LCR): Calculate the eligible amount of Level 2A HQLA after applicable haircut.,"Level 2A HQLA = 10,000","8,500 (after 15% haircut)",D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[13:45],Case study (Popular Bank Ltd - LCR): Calculate the eligible amount of Level 2B HQLA after applicable haircut.,"Level 2B HQLA = 5,000","2,500 (after 50% haircut)",D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[14:47],Case study (Popular Bank Ltd - LCR): Calculate the shortfall in total eligible HQLA required to maintain at least 100% LCR.,"Eligible HQLA = 76,000; Net cash outflow = 79,000","3,000",D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[16:21],Case study (Popular Bank Ltd - LCR): Calculate the bank's Liquidity Coverage Ratio (LCR) based on the given data.,"Eligible HQLA = 76,000; Net cash outflow = 79,000",96.2% (3.8% shortfall),D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[17:25],What is the reporting frequency for Liberalised Remittance Scheme (LRS) transactions and through which RBI reporting channel?,,Daily return (by next working day) and monthly return (by 5th of succeeding month) via CIMS,A,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[18:27],Calculate the Basis Point Value (BPV) of a bond given its current price and modified duration.,Bond price = 960; Modified duration = 6 years (-6),-0.576 (or 0.576 per 1 bps change),C,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[21:32],What is the alpha factor percentage used in the Basic Indicator Approach (BIA) for operational risk?,,15%,B,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[23:06],What are the beta factors for the 8 business lines under the Standardised Approach for operational risk?,,"18% (Corporate Finance, Trading & Sales, Payment & Settlement); 15% (Commercial Banking, Agency Services); 12% (Retail Banking, Asset Management, Retail Brokerage)",B,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[25:46],Which office in a bank's treasury dealing room is responsible for risk management and compliance monitoring?,,Mid Office,C,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[26:20],Under which Incoterm does the seller bear the maximum responsibility and risk?,,DDP (Delivered Duty Paid),A,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[29:01],What is the minimum Common Equity Tier 1 (CET1) capital requirement under Basel III in India?,,5.5% of total risk-weighted assets,D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[30:38],"At 9% total CRAR and RWA of Rs 2,700 crore, what is the maximum amount of Additional Tier 1 (AT1) capital admissible?","Total CRAR = 9%; RWA = Rs 2,700 crore",Rs 40.5 crore (1.5% of RWA),D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[32:11],"For RWA of Rs 1,00,000 crore, calculate (1) total capital requirement including CCB and (2) CCB amount alone.","RWA = Rs 1,00,000 crore","Total capital incl. CCB = Rs 11,500 crore (11.5%); CCB = Rs 2,500 crore (2.5%)",D,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[34:20],"Calculate the net profit on 15 lakh units of a call option given spot rate, strike price, and premium paid.","Units = 15,00,000; Spot = 67; Strike = 66.80; Premium = 0.15","Rs 75,000 (0.05 per unit)",C,high
Unspecified PYQ,,,https://youtu.be/U_sOnoQPtdc,youtube,[37:23],"What are the standard asset provisioning rates for agricultural loans, medium enterprise loans, and individual housing loans?",,Agriculture (concessional): 0.25%; Medium Enterprises: 0.40%; Individual Housing Loans: 0.25%,D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[2:08],Calculate operational risk capital charge under Basic Indicator Approach given 3 years' gross income where one year is negative.,"Gross incomes = Rs 120 cr, -Rs 30 cr, Rs 180 cr",Rs 22.50 crore (average of positive years 150 cr x 15%),B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[5:43],"A customer sells GBP 1,00,000 to the bank. Given GBP/USD and USD/INR quotes, find the applicable cross buying rate and INR amount received.","GBP 1,00,000; GBP/USD = 1.2650/1.2670; USD/INR = 83.20/83.30","Cross rate 105.2480; INR 1,05,24,800",A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[9:46],A resident family of 2 adults and 2 minor children has not used LRS this year. What is their combined LRS remittance limit for the financial year?,"2 adults + 2 minor children; USD 2,50,000 per individual","USD 10,00,000 (USD 1 million)",A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[11:20],"Calculate CRAR given CET1, AT1, Tier 2 capital, credit RWA, and capital charges for operational risk and market risk.","CET1 = 900 cr; AT1 = 150 cr; Tier 2 = 450 cr; Credit RWA = 9,000 cr; Op risk capital = 90 cr; Market risk capital = 180 cr","12.12% (Total capital 1,500 cr / Total RWA 12,375 cr)",D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[15:56],"Calculate total risk-weighted assets across corporate loans, G-Secs, performance guarantees (with CCF), and retail loans.","Corporate loan 400 cr (100% RW); G-Sec 300 cr (0% RW); Performance guarantee 200 cr (50% CCF, 100% RW); Retail loans 120 cr (75% RW)",Rs 590 crore,B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[18:33],"Using Interest Rate Parity (simple interest), calculate the 6-month forward USD/INR rate given spot rate and domestic/foreign interest rates.",Spot USD/INR = 83.40; India rate = 7%; US rate = 3%; Tenure = 6 months,85.04,A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[22:08],"A resident returns from abroad carrying USD 3,400 in currency notes and USD 800 in traveller's cheques (ignore coins). How much can he retain and by when must excess be surrendered?","Currency notes = USD 3,400; Traveller's cheques = USD 800","Retain USD 2,000; surrender excess USD 2,200 within 180 days of return",A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[25:12],"Calculate 10-day VaR at 99% confidence using square-root-of-time rule given portfolio value, daily volatility, and Z-score.",Portfolio = Rs 10 cr; Daily volatility = 1.2%; Z-score (99%) = 2.33; Horizon = 10 days,Rs 0.8842 crore (approx. Rs 88.42 lakh),B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[28:17],Calculate the annualised forward premium given USD/INR spot rate and 3-month forward rate.,Spot = 90.00; 3-month forward = 90.67,2.98%,A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[30:21],"A bank has Rs 1,500 cr floating-rate loans linked to repo rate (+25 bps) funded by Rs 1,500 cr liabilities linked to T-Bill (+60 bps). Identify the risk and NII impact.","Portfolio = Rs 1,500 cr; Repo +25 bps; T-Bill +60 bps",Basis risk; NII decreases by Rs 5.25 crore,B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[34:05],"A D-SIB has Tier 1 capital of Rs 3,600 cr and total exposure of Rs 95,000 cr. Calculate its leverage ratio and state whether it complies with RBI's 4% minimum.","Tier 1 = Rs 3,600 cr; Total exposure = Rs 95,000 cr; Minimum = 4%",3.79% (non-compliant / below 4% minimum),D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[36:37],"A bank has Gross NPA of Rs 12,000 cr and provisions of Rs 8,400 cr. Calculate PCR and Net NPA.","Gross NPA = Rs 12,000 cr; Provisions = Rs 8,400 cr","PCR = 70%; Net NPA = Rs 3,600 crore",D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[38:38],"Which statements about market risk are correct (on/off-balance-sheet losses, trading book equities/interest-rate instruments, FX/commodity confined only to trading book)?",,"Statements 1 and 2 only (FX and commodity risk apply across the whole bank, not just trading book)",B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[40:10],"A bank has RSA of Rs 6,000 cr and RSL of Rs 7,500 cr in a repricing bucket. Calculate the NII impact of a 100 bps interest rate increase.","RSA = Rs 6,000 cr; RSL = Rs 7,500 cr; Rate change = +100 bps",NII decreases by Rs 15 crore,D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[42:46],Calculate operational risk capital charge under Standardised Approach across four business lines given gross incomes and beta factors.,Corporate Finance 100 cr (18%); Retail Banking 250 cr (12%); Commercial Banking 300 cr (15%); Trading & Sales 50 cr (18%),Rs 102 crore,B,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[45:16],"Which statements regarding IFSC Banking Units (IBUs) are correct (multiple IBUs, prior RBI/IFSCA approval, USD 20M parent capital, established under IFSCA Act 2019)?",USD 20 million minimum capital,Statements 2 and 3 only (only 1 IBU per IFSC; IFSC set up under SEZ Act 2005 Sec 18),A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[47:52],Calculate the annualised yield on a 91-day Treasury Bill with face value 100 purchased at 98.20 (365-day year).,91-day T-Bill; Face value = 100; Purchase price = 98.20; 365 days,7.35%,C,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[50:26],"Which statements about NRE and NRO accounts are correct (foreign vs rental credits, USD 1M NRO repatriation, resident savings converts to NRO, resident/non-resident nominee)?",USD 1 million per FY,"Statements 1, 2, and 4 (existing resident savings converts to NRO, not NRE)",A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[52:58],"A trader buys a call option at strike 500, premium 45, with spot at 520. Identify correct statements on intrinsic value, time value, breakeven, and maximum loss.",Strike = 500; Premium = 45; Spot = 520,"Statements 1, 2, and 3 (Intrinsic = 20, Time value = 25, Breakeven = 545; max loss is premium 45, not 520)",C,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[56:02],"An Indian citizen stayed in India 190 days in current FY, was non-resident in 9 of last 10 years, and stayed 800 days in last 7 years. What is his residential status?",190 days current FY; non-resident 9 of 10 years; 800 days in 7 years,RNOR (Resident but Not Ordinarily Resident),A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[58:04],"Calculate NSFR and compliance status given ASF items (regulatory capital, stable deposits, wholesale funding) and RSF items (HQLA, loans, other assets) with factors.","ASF: 3000@100%, 30000@95%, 10000@50%; RSF: 8000@5%, 38000@85%, 2000@100%","105.19% (compliant, >=100%)",D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[61:39],"Calculate Tier 1 capital and Total capital given equity/reserves, PNCPS/PDI, subordinated debt, and general provisions.","CET1 items = 3,800 cr; AT1 (PNCPS/PDI) = 1,000 cr; Tier 2 (debt 500 + provisions 200) = 700 cr","Tier 1 = Rs 4,800 cr; Total capital = Rs 5,500 cr",D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[63:44],"A bank has RWA of Rs 80,000 cr and CET1 of Rs 5,600 cr. Calculate the CET1 shortfall against combined minimum CET1 (5.5%) + CCB (2.5%).","RWA = Rs 80,000 cr; CET1 = Rs 5,600 cr; Min CET1 = 5.5%; CCB = 2.5%",Rs 800 crore shortfall,D,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[66:18],Four diamond firms have 3-year export turnovers given. Which firms meet the Rs 3 crore average annual turnover eligibility for a Diamond Dollar Account (DDA)?,"Firm A: 2, 3, 4.2 cr; Firm B: 1.5, 2, 3 cr; Firm C: 5, 2, 2 cr; Firm D: 1, 1, 6.5 cr; Threshold >= 3 cr",Firms A and C only (averages 3.06 cr and 3.00 cr),A,high
Unspecified PYQ,,,https://youtu.be/GwEN8jF8ft8,youtube,[69:26],"Calculate RAROC and EVA given interest income, fee income, operating cost, expected loss, economic capital, and cost of capital.",Interest = 180 cr; Fee = 20 cr; Op cost = 50 cr; Expected loss = 30 cr; Economic capital = 400 cr; Cost of capital = 12%,RAROC = 30%; EVA = Rs 72 crore,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[0:30],"Under FEMA/LRS guidelines, what is the rule for authorised dealers releasing foreign exchange for medical treatment or studies abroad?","USD 2,50,000 per FY","Up to USD 2,50,000 per FY without estimate; above USD 2,50,000 based on doctor/hospital or overseas university estimate",A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[3:05],"Under FEMA 1999, which statement correctly distinguishes capital account transactions from current account transactions?",,Capital account transactions alter assets/liabilities (incl. contingent liabilities) outside India of residents or in India of non-residents; current account transactions are all others,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[5:37],Which conditions characterise a Resident but Not Ordinarily Resident (RNOR) for Indian income tax purposes?,Non-resident 9 of 10 FYs; <=729 days in 7 FYs; Indian income > Rs 15 lakh & stay 120-181 days,Any of the above conditions,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[7:43],"Under Section 6(1A) of the Income Tax Act, when is an individual considered a Deemed Resident of India?",Indian-source income > Rs 15 lakh,Indian citizen with total Indian-source income exceeding Rs 15 lakh and not liable to tax in any other country/territory,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[8:44],Which statement is correct regarding Non-Resident External (NRE) Rupee accounts?,,Funds held in NRE accounts are fully repatriable and interest earned is exempt from Indian income tax,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[10:18],What is the current annual repatriation limit for funds held in an NRO account by an NRI or PIO?,,USD 1 million per financial year (for bona fide purposes after Form 15CA/15CB tax clearance),A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[11:55],"As per RBI's June 6, 2019 circular on Basel III leverage ratio, what is the minimum leverage ratio for D-SIBs and other banks?",,4% for D-SIBs and 3.5% for other banks,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[12:57],A beneficiary uses an original export Letter of Credit received from a buyer to open another LC in favour of a supplier for the same export order. What type of LC is this?,,Back-to-back LC,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[14:59],Which statement accurately describes the functions of a Bill of Lading in international trade?,,"Document of title to goods, receipt for goods shipped, and evidence of contract of carriage",A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[16:35],What is the primary difference between American and European options?,,American options can be exercised on or before expiry; European options can only be exercised on the expiry date,C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[19:08],Which statement best distinguishes a revocable LC from an irrevocable LC?,,A revocable LC can be amended/cancelled by the issuing bank at any time without notice to beneficiary; an irrevocable LC requires consent of all parties,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[21:41],Which is a correct eligibility feature for opening a Diamond Dollar Account (DDA)?,2 years track record; Rs 3 crore average annual export turnover,Firms/companies dealing in rough/cut/polished diamonds with at least 2 years track record and average annual export turnover of Rs 3 crore or above,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[23:14],"Under FEMA regulations, what is the standard time period within which full export value of goods must be realised and repatriated to India?",,9 months (extended to 15 months under recent Nov guidelines),A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[24:47],A forex deal is struck on Saturday 1 Nov 2025 (effectively Monday) and settles 2 working days later (T+2). What type of deal is it?,Deal date: 1 Nov 2025 (Sat); Settlement: T+2 working days,Spot deal,A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[26:53],"Under Basel II Standardised Approach for operational risk, escrow accounts and corporate agency activities fall under which business line?",,Agency Services (15% beta),B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[27:54],Which performance metric is superior for evaluating profitability across bank business lines because it accounts for allocated risk capital?,,RAROC (Risk-Adjusted Return on Capital),D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[28:56],What is the formula for Modified Duration?,,Macaulay Duration / (1 + Yield/k),C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[30:31],"Under Basel III in India, what are the minimum CET1 and total Tier 1 capital requirements excluding CCB?",,CET1 = 5.5%; Total Tier 1 = 7%,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[32:02],"Calculate the buying rate for a USD 5,00,000 export bill given spot rate, forward premium, and exchange margin (rounded to nearest 0.0025).","Bill = USD 5,00,000; Spot = 68.14; Premium = 0.45; Exchange margin = 0.15%","Add premium to spot, deduct 0.15% exchange margin, round to nearest 0.0025 (final exact figure not spoken)",A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[34:06],"Under Section 206C of the Income Tax Act, above what annual remittance threshold under LRS does TCS apply?","Options: Rs 2.5L, 5L, 7L, 10L",Rs 7 lakh (at exam time; revised to Rs 10 lakh from 1 Apr 2025),A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[35:41],"In forex markets, if a currency transaction is agreed today and settles on the second working day (T+2), what is the rate called?",,Spot rate,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[36:12],"Under RBI guidelines, what is the general maximum limit for purchasing foreign currency in the form of currency notes per foreign visit (speaker notes exam mentioned Moscow)?","Options: USD 1,000, 2,000, 3,000, 5,000","USD 3,000 (general limit; full cash allowed for Russia/Iran, USD 5,000 for Iraq/Libya)",A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[37:42],Which account is most suitable for an NRI wishing to deposit foreign currency funds in an Indian bank while completely avoiding exchange rate fluctuation risk?,,FCNR(B) account,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[38:46],Which funding sources can an NRI use to repay EMIs on a housing loan taken in India?,,"All of the above (direct inward remittance, debit to NRE account, debit to NRO account)",A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[40:17],"Under Article 14 of UCP 600, what is the maximum time allowed for an issuing/confirming/nominated bank to examine presented LC documents?",,5 banking days,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[41:19],"An LC expires on Sunday and the bank is closed Mon-Wed due to a hurricane (force majeure). Under UCP 600 Article 36, what is the bank's liability?",,Bank assumes no liability or responsibility for consequences of business interruption by Act of God/force majeure,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[42:51],"To be eligible for ECGC's Export Turnover Policy (ETP), what is the minimum annual premium an exporter must pay?","Options: Rs 5L, 10L, 20L, 25L",Rs 10 lakh per annum,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[43:52],"Under the ECB framework, what is the maximum amount an eligible corporate entity can raise per financial year under the automatic route?",,USD 750 million,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[44:54],"Calculate the estimated level of operational risk using sqrt(Probability x Impact x (1 - Control)) given probability 6, financial impact 6, and internal control effectiveness 40%.",Probability = 6; Impact = 6; Internal control = 40%,4.65 (High to Very High risk),B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[46:28],"If a bank has CET1 of 5.5%, AT1 of 1.5%, and CCB of 2.5%, what is its total Tier 1 capital ratio including the buffer?",CET1 = 5.5%; AT1 = 1.5%; CCB = 2.5%,9.5%,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[47:00],Which method of calculating Value at Risk (VaR) does NOT rely on the assumption that asset returns follow a normal distribution?,,Historical simulation method,B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[48:02],"Under the Standardised Duration Method for general market risk on bonds, what formula is used to compute the capital charge?",,Modified duration x Assumed change in yield (with negative sign),B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[49:05],"If market interest rates decrease for a bank holding a bond portfolio, what is the impact on reinvestment risk and bond price/value?",,Reinvestment risk increases and bond price/investment value increases,C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[51:08],A bank holding stock in Company A wants to protect against downside price risk while retaining ownership. What derivative strategy should it use?,,Buy a put option,C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[52:42],A bank funds assets linked to the 364-day T-Bill rate with liabilities linked to the 182-day T-Bill rate. What risk does it face?,182-day T-Bill liabilities; 364-day T-Bill assets,Basis risk,B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[54:16],Which statement is correct regarding Commercial Paper (CP) guidelines in India?,,Issued for a maturity between 7 days and 1 year (unsecured promissory note in multiples of Rs 5 lakh),C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[55:17],"Under RBI structural liquidity guidelines, the net cumulative negative mismatch in the 8 to 14 days bucket should not exceed what percentage of cumulative cash outflows?",8 to 14 days bucket,15%,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[56:19],What is the standard asset provisioning requirement for teaser-rate housing loans during the teaser period?,,2% (reverts to 0.40% after reset),D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[56:50],"Given a bank's capital charges for credit, market, and operational risk at 9% CRAR, how are total risk-weighted assets computed?",CRAR = 9%,Sum the three capital charges and divide by 0.09 (9%),D,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[57:53],Under which balance-sheet liability head is refinancing obtained from SIDBI classified?,,Borrowings (exempt from NDTL),D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[58:57],What is the primary objective of the Basel III framework?,,"Strengthen bank capital, liquidity, and leverage",D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[59:58],What is the maximum ECB amount corporates (other than hotels/etc.) in India can raise per financial year under the automatic route?,,USD 750 million,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[60:29],A bank handles a 60-day export bill with USD/INR spot 83.20 and 60-day forward premium 0.20. Calculate the applicable rate (speaker calls it ready rate).,Spot = 83.20; 60-day forward premium = 0.20,83.40,A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[61:02],"Calculate the 4-month forward TT buying rate given USD/INR spot quote, 4-month premium, and 0.15% exchange margin.",Spot bid = 83.2500; 4-month premium = 0.36; Exchange margin = 0.15%,Spot bid + 0.36 - 0.15% exchange margin (exact final value not spoken),A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[62:35],"Calculate the 1-month forward TT selling rate given USD/INR spot ask 83.2800, 1-month premium 0.11, and 0.15% exchange margin.",Spot ask = 83.2800; 1-month premium = 0.11; Exchange margin = 0.15%,Spot ask + 1-month premium + 0.15% exchange margin (exact final value not spoken),A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[63:36],How is a 3-month forward bill selling rate computed with respect to selling margin and bill margin?,3-month forward selling rate,Add selling margin and bill margin to the forward ask rate,A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[64:07],What does a USD/INR forex swap transaction refer to?,,Buy spot and sell forward (or vice versa) simultaneously in the same currency pair,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[65:09],Which account should an exporter use to retain export proceeds in foreign currency instead of converting to INR?,,EEFC (Exchange Earners' Foreign Currency) account,A,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[65:40],What is the correlation between stock price movement and put option value?,,High negative correlation,C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[66:41],What is the floating-rate benchmark used for Overnight Index Swaps (OIS) in India?,,MIBOR (Mumbai Interbank Offered Rate),C,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[67:11],What is the main objective of a Loan Review Mechanism (LRM)?,,Early detection of weaknesses/deterioration in loan accounts,B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[68:14],What does counterparty credit exposure in an OTC forex forward contract include?,,Current credit/replacement exposure plus potential future exposure (PFE),B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[69:16],"Under Basel III / Core Principles for Effective Banking Supervision, what does the 10th principle relate to?",,Cross-border cooperation (home-host supervisory cooperation),B,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[70:16],How do banks treat forward premium or discount when a forward contract has an option delivery period?,,Use mid-point / option-period pricing (or worst-case start/end of option period depending on buying/selling),A,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[71:48],Which factors govern regulatory norms for bank balance-sheet growth?,,"Capital, liquidity, and leverage",D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[72:19],At what rate do banks make standard provisioning for country risk on global funded exposure?,,0.40% (speaker states 0.40% as prudential buffer),B,medium
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[73:20],"Which of the following are included in operational risk (fraud, hacking/cyber risk, process failure)?",,All of the above,B,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[73:50],"In Basel III, what does NSFR stand for?",,Net Stable Funding Ratio,D,high
Unspecified PYQ,,,https://youtu.be/hOkQoSDphjI,youtube,[74:21],"In India, what is the ready rate in foreign exchange?",,Spot / same-day current rate (speaker states Spot rate from options),A,medium
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[2:03],"Under the Liberalised Remittance Scheme (LRS), up to what limit per financial year are remittances freely allowed for resident individuals?",,"USD 2,50,000",A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[3:04],"Under LRS, rupee loans given by resident individuals to NRI close relatives carry what rate of interest?",,Zero (free of interest),A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[3:34],"Which statements are correct regarding a Bill of Lading document (evidences movement of goods, complete set of negotiable/non-negotiable copies, shipowner signature, LC number and issuing bank name)?",,All four statements are correct,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[5:05],"Under the Income Tax Act, what is the annual remittance threshold under LRS above which Tax Collected at Source (TCS) applies?",,Rs 7 lakh,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[6:07],An NRI inherits property in India in 2020 from a deceased parent and sells it for Rs 20 lakh. Into which account should the proceeds be credited?,Inherited 2020; Sold for Rs 20 lakh,NRO account,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[7:07],Who is required to obtain an Importer-Exporter Code (IEC) from the DGFT?,,Both importer and exporter,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[7:37],What is SWIFT message code MT700 used for?,,Issue / transmission of a Letter of Credit,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[8:38],On which RBI platform must banks report daily LRS transactions?,,XBRL platform,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[9:09],What is a Letter of Credit that permits the exporter/seller to draw an advance amount prior to shipment called?,,Red Clause Letter of Credit,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[10:40],Into how many categories are Incoterms 2020 classified?,,4 categories,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[12:40],"Which Article of UCP 600 deals with discrepant documents, waiver, and notice?",,Article 16,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[13:43],What is a Letter of Credit containing a firm commitment by the issuing bank to pay or reimburse upon compliance with LC terms called?,,Irrevocable Letter of Credit,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[14:14],What is the TCS rate on LRS remittances for studies abroad funded by an education loan (above the Rs 7 lakh threshold)?,Threshold Rs 7 lakh,0.5%,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[14:14],"Which statements about blockchain technology are correct (immutable/tamper-resistant recording, distributed digital ledger, encrypted with low cyber-attack risk)?",,All three statements are correct,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[15:15],"Which statements regarding guidelines for Indian banks setting up an IFSC Banking Unit (IBU) are correct (prior RBI approval, USD 20M minimum capital, exempt from CRR/SLR, private banks excluded)?",USD 20 million minimum capital,"Prior RBI permission, USD 20M minimum capital, and CRR/SLR exemption are correct (private banks ARE eligible)",A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[16:45],Under which EXIM Bank initiative are exporters granted rupee loans for implementing strategic vendor development plans?,,Export Vendor Development Lending Programme,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[17:46],What is the correct formula for calculating a forex forward exchange rate?,,Spot rate + Forward premium (or - Forward discount),A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[18:19],The COSO Enterprise Risk Management (ERM) framework consists of how many key components and covers how many business objectives?,,8 components and 4 objectives,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[19:21],Which of the following are the pillars of the Basel II framework?,,"Minimum capital requirements (Pillar 1), Supervisory review (Pillar 2), and Market discipline (Pillar 3)",B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[20:53],Where is the headquarters of the Bank for International Settlements (BIS) located?,,"Basel, Switzerland",B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[21:23],"Which statements about climate risk (arises from climate change/mitigation, transition risk to low-carbon economy, physical weather risk) are correct?",,All of the above,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[22:56],What is the formula for Capital to Risk-Weighted Assets Ratio (CRAR)?,,Capital / Risk-Weighted Assets,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[23:28],"Under Pillar 1 of Basel III in India, Common Equity Tier 1 (CET1) capital must be at least what percentage of RWA?",,5.5%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[25:02],"Under Pillar 1 of Basel III in India, what is the minimum Total Capital requirement (CRAR excluding CCB)?",,9%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[25:33],"Under Pillar 1 of Basel III in India, Additional Tier 1 (AT1) capital can be admitted up to what maximum percentage of total RWA?",,1.5%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[25:33],What is the Capital Conservation Buffer (speaker says CCB/countercyclical) requirement as a percentage of RWA under Basel III?,,2.5%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[26:06],What is the risk in which a bank may suffer losses due to adverse exchange rate movements?,,Forex risk (exchange risk),B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[26:36],Which two risks are excluded from the BCBS definition of operational risk?,,Strategic risk and reputational risk,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[27:06],"Which risks are included under market risk (interest rate risk affecting prices, pricing risk, foreign currency risk)?",,All of the above,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[27:36],"Which statements about Value at Risk (VaR) approaches (correlation/variance-covariance, historical simulation, Monte Carlo) are correct?",,"Statements 1 and 2 only (randomly generated price scenarios describe Monte Carlo, not correlation method)",B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[29:08],Which liquidity risk arises from the crystallisation of contingent liabilities?,,Call risk,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[30:09],By what multiplication factor is the capital charge for market risk multiplied to derive RWA for CRAR calculation under Basel?,,12.5,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[32:40],"Which of the following is NOT a domestic credit rating agency (CRISIL, CARE, ICRA, Standard & Poor's)?",,Standard & Poor's (foreign agency),B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[32:40],"Which of the following are stress scenarios specified by BCBS for maintaining Liquidity Coverage Ratio (retail deposit run-off, partial loss of unsecured/secured short-term funding, additional contractual outflows)?",,All of the above,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[33:10],"If a bank's NDTL is Rs 1,00,000 crore and CRR is 4.5%, how much CRR must it maintain?","NDTL = Rs 1,00,000 cr; CRR = 4.5%","Rs 4,500 crore",C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[33:42],What is the Minimum Average Maturity Period (MAMP) for manufacturing companies raising ECB up to USD 50 million per financial year?,Up to USD 50 million,1 year,A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[34:12],Which type of option gives the holder the right to buy an underlying asset at a predetermined price?,,Call option,C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[35:13],"Forex interest arbitrage: A bank can lend surplus INR locally at 3% for 7 days, or buy USD at 75.00, invest USD abroad at 0.20% for 7 days, and sell forward at 75.06. Calculate the arbitrage gain.",Local lending = 3% (7 days); Spot USD/INR = 75.00; 7-day forward = 75.06; Foreign USD deposit = 0.20%,1.37% (4.17% swap yield + 0.20% - 3.00%),A,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[37:18],Calculate the current bond yield if a bond with a 5.7% coupon is trading at Rs 97.80.,Coupon = 5.7%; Bond price = Rs 97.80,5.83%,C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[37:48],"Which of the following are facilitated by globalisation (direct/indirect investment, wealth transfer, free capital flow, technology and human resource exchange)?",,"All four (1, 2, 3, and 4)",C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[37:48],"Which statements about RTGS are correct (day-end net settlement, instant interbank/customer settlement, Rs 2 lakh minimum)?",Minimum Rs 2 lakh,"Statements 2 and 3 only (RTGS uses real-time gross settlement, not net)",C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[38:48],What are the prudential borrowing limits for Scheduled Commercial Banks in the call and notice money market?,,100% of capital funds on a daily average basis during a reporting fortnight and 125% on any given day,C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[39:18],How is the intrinsic value of a call option calculated?,,Spot price minus Strike price,C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[40:19],"A bank treasurer borrows in the call market to buy 10-year G-Secs, the bond market collapses next day, and the treasurer cannot dispose of the securities. What risk is this?",10-year G-Sec,Liquidity risk,C,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[41:19],After how many days overdue is a credit card account classified as a Non-Performing Asset (NPA)?,,90 days,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[41:19],A Rs 1 lakh crop loan for paddy (short-duration crop) granted on 1 June 2023 becomes NPA if principal/interest remains overdue for how long?,Rs 1 lakh; 1 June 2023; paddy,2 crop seasons,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[42:22],What is the accelerated provisioning rate for substandard secured assets remaining NPA for up to 6 months?,Up to 6 months,15%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[43:54],What minimum Provisioning Coverage Ratio (PCR) benchmark was recommended for banks against gross NPAs?,,70%,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[43:54],What is the risk that interest rates on different assets and liabilities may change by different magnitudes called?,,Basis risk,B,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[44:25],"Calculate Economic Value Added (EVA) if a company's profit is Rs 100 crore, capital is Rs 10 crore, and cost of capital is 10%.",Profit = Rs 100 cr; Capital = Rs 10 cr; Cost of capital = 10%,Rs 99 crore,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[44:55],Which ratio adjusts profit for the associated book value of assets?,,ROA (Return on Assets),D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[45:55],"Which statements regarding Risk-Adjusted Return on Capital (RAROC) are correct (evaluates all business streams on equal footing; matches revenues, costs, and risk over a defined period)?",,Both 1 and 2,D,high
July 2024,,,https://youtu.be/hLkB870djrQ,youtube,[46:26],What risk occurs when a change in the shape of the yield curve affects a bank's Net Interest Income?,,Yield curve risk,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[47:28],Which conditions qualify an individual as a Resident but Not Ordinarily Resident (RNOR)?,Non-resident 9 of 10 FYs; 730 days in 7 FYs; PIO/citizen with Rs 15 lakh Indian income,"Any of A, B, or C",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[49:32],What foreign currency cash limit applies to a person travelling for Hajj pilgrimage?,,Full amount (in specified cases) or cash limit specified by Hajj Committee of India (either A or B),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[51:04],"Which statements about FCNR(B) accounts are correct (openable by NRIs/PIOs with AD Cat-I banks, any permissible currency, permitted credit only for opening account)?",,"All three (1, 2, and 3)",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[53:11],"Which statements about IFSC Banking Units (IBUs) are correct (multiple IBUs per IFSC, prior RBI permission, USD 20M minimum parent capital)?",USD 20 million,Statements 2 and 3 only (only 1 IBU per IFSC),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[54:43],What is the maximum tenure for a Special Non-Resident Rupee (SNRR) account?,,7 years,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[55:13],How much foreign exchange in currency notes can a traveller visiting Iraq carry?,,"USD 5,000",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[55:13],"When exchange rates for a currency pair are not directly available in the market, by what mechanism is the rate obtained indirectly?",,Cross rate mechanism,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[56:16],"Who are eligible borrowers for External Commercial Borrowings (ECB) in India (all FDI-eligible entities, designated startups, port trusts)?",,"All three (1, 2, and 3)",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[57:17],"Under LRS, a person remits USD 40,000 to the USA for education funded by an education loan. Calculate TCS given USD/INR quote 83.85/83.90.","USD 40,000; USD/INR = 83.85/83.90; TCS = 0.5%","Rs 16,780 (using selling rate 83.90 -> Rs 33,56,000 x 0.5%)",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[59:21],"For a student who has obtained admission to an overseas university, what is the rule regarding releasing foreign exchange beyond USD 2,50,000?","USD 2,50,000","May be released beyond USD 2,50,000 subject to suitable documentary evidence/university estimate to AD bank's satisfaction",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[60:23],Up to what percentage of exports realised in the preceding calendar year can a non-status-holder exporter self-write off unrealised export bills?,,5%,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[61:23],What minimum capital must a parent bank provide to its IFSC Banking Unit (IBU) at all times?,,USD 20 million (or equivalent in foreign currency),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[61:53],"Which statements about NRE and NRO accounts are correct (NRE credits from abroad/another NR account, min 5-year RD/TD, resident account redesignated NRO on becoming NRI)?","Min 5 years (false, min is 1 year)",Statements 1 and 3 only,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[63:28],How many maximum Diamond Dollar Accounts (DDAs) can a large diamond exporter maintain across Authorised Dealers (no options)?,,5 accounts,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[64:30],Which Incoterms 2020 rule represents the best deal (least cost/obligation) for the buyer?,"Options: EXW, CFR, CIF, DDP",DDP (Delivered Duty Paid),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[66:05],How is the forex forward rate calculated from the spot rate?,,Spot rate + Forward premium (or - Forward discount),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[67:05],Who is the unified regulator of International Financial Services Centres (IFSCs) in India?,,IFSCA (International Financial Services Centres Authority),A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[67:35],"Which currencies are quoted as indirect rates internationally against USD (GBP, EUR, AUD, NZD)?",,"All four (GBP, EUR, AUD, NZD)",A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[68:36],From which authority must Indian and foreign banks obtain a licence to set up an IFSC Banking Unit (IBU)?,,IFSCA,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[69:07],"Which statements regarding EEFC accounts are correct (openable by residents/firms/companies, 100% foreign exchange retention allowed)?",,Both 1 and 2,A,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[69:38],"In the four components of general market risk capital charge, what is the correct description of vertical disallowance?",,A small proportion of the matched positions in each time band,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[72:10],What is the minimum Basel III leverage ratio mandated by RBI for Domestic Systemically Important Banks (D-SIBs)?,,4%,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[72:41],"Which statements about Net Stable Funding Ratio (NSFR) are INCORRECT (stable funding profile, percentage of NDTL, increases reliance on short-term wholesale funding)?",,Statements 2 and 3 are incorrect,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[74:12],"Which statements about Countercyclical Capital Buffer (CCCB) are correct (built up in good times for bad times, Credit-to-GDP gap is main indicator, range 0% to 2.5% of RWA)?",0% to 2.5% of RWA,"All three (1, 2, and 3)",D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[75:46],The Greek financial crisis of 2007-08 is an example of which type of risk?,2007-08 Greece crisis,Country risk,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[76:47],What are the key responsibilities of the Asset-Liability Management Committee (ALCO)?,,Adhering to board-set risk tolerance/limits and implementing liquidity risk management strategy,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[77:17],Which risk is NOT included in the BCBS definition of operational risk?,,Strategic risk (and reputational risk),B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[77:50],"Which statements about model risk are correct (gap between predicted and observed value, caused by incorrect assumptions, statistical technique errors)?",,"All three (1, 2, and 3)",B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[78:20],Which statements correctly describe volatility (combines target variable sensitivity with parameter instability; statistical measure of dispersion around average)?,,Both 1 and 2,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[79:55],"Which items are components of Tier 2 (supplementary) capital (equity & disclosed reserves, undisclosed reserves, asset revaluation reserves)?",,Statements 2 and 3 only (undisclosed reserves and asset revaluation reserves),D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[80:25],"Which statements about basis risk are correct (different magnitudes of rate change, fairly high in banks, favourable basis shift expands NII)?",,"All three (1, 2, and 3)",B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[80:57],How many key components are there in the COSO Enterprise-Wide Risk Management (ERM) framework?,,8 components,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[81:58],What is another name for market risk (no options given)?,,Price risk,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[82:28],Which item is a component of Tier 1 capital?,,Equity and disclosed reserves,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[82:28],"Operational risk is caused by which situations (inadequate/failed internal processes, people errors, external events)?",,All three,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[82:28],What is the value of alpha in the Basic Indicator Approach (BIA) for operational risk?,,15%,B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[83:32],A company avails a 5-year USD 50M loan and uses it to extend a 10-year term loan. What type of risk does this illustrate?,5-year borrowing; 10-year lending; USD 50M,Gap risk (maturity mismatch / liquidity risk),B,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[84:33],What is the Available Stable Funding (ASF) factor for an 8-month loan taken from NABARD under NSFR?,8-month loan from NABARD,50%,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[86:05],"What is the industry average benchmark for the liquidity stock ratio ""Core Deposits to Total Assets""?",,50%,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[87:35],Which statements about liquidity risk tolerance are correct (explicitly set by Board of Directors; may be expressed as minimum survival period)?,,Both 1 and 2,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[88:05],A bank maintains an LCR of 110% with 30-day total net cash outflows of Rs 550 crore. Calculate the HQLA maintained (no options).,LCR = 110%; Net cash outflow = Rs 550 crore,Rs 605 crore (speaker misspeaks 65 cr but 110% x 550 = 605 cr),D,medium
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[88:35],Calculate NSFR if Available Stable Funding (ASF) is Rs 375 crore and Required Stable Funding (RSF) is Rs 325 crore.,ASF = Rs 375 cr; RSF = Rs 325 cr,115.38% (approx. 115%),D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[89:06],"Under RBI Master Direction on Securitisation (24 Sep 2021), what is the Minimum Retention Requirement (MRR) for loans with original maturity of 24 months or less?",Original maturity <= 24 months,5% of book value,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[90:06],What were the statutory minimum and maximum ranges for CRR and SLR prior to the 2006 amendment?,,CRR: 3% to 20%; SLR: 25% to 40%,C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[90:38],"Which statements about Certificates of Deposit (CDs) are correct (negotiable instrument with higher rate than regular deposits, Rs 5 lakh minimum, 7 days to 1 year maturity)?",Min Rs 5 lakh; 7 days to 1 year,"All three (1, 2, and 3)",C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[91:08],What is the minimum lock-in/buyback period for Commercial Paper (CP)?,,30 days,C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[91:39],When must funds borrowed by a bank in the call money market be repaid?,,On the next working day,C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[92:11],What is the maturity period for the Notice Money market?,,2 to 14 days,C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[92:11],What is the maturity period of Cash Management Bills (CMBs)?,,Less than 91 days,C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[92:44],"Which eligibility conditions must an AD Category-I bank fulfil to become a trading-cum-clearing member on currency exchanges (Rs 500 cr net worth, 15% CRAR, net NPA <3%, 3-year profit)?",Net worth >= Rs 500 cr; CRAR 15% (actual 10%); Net NPA <3%; 3 yrs profit,"Statements 1, 3, and 4 only (CRAR requirement is 10%, not 15%)",C,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[93:15],Which method is best for assessing profitability of an investment/business while accounting for risk?,,RAROC (Risk-Adjusted Return on Capital),D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[93:46],"Under a consortium lending arrangement, if the bank receiving borrower remittances does not share them with other member banks, how is the account treated by the other banks?",,Non-Performing Asset (NPA),D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[94:46],What is the correct definition of Provisioning Coverage Ratio (PCR)?,,Ratio of total provisions to Gross Non-Performing Assets,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[95:16],"Which statement correctly defines NPA classification (short-duration crop 1 season, long-duration crop 2 seasons, derivative MTM overdue 2 months)?",,"None of the above (short crop = 2 seasons, long crop = 1 season, derivatives = 90 days)",D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[96:18],What is the accelerated provisioning rate for substandard unsecured assets remaining NPA for up to 6 months?,Up to 6 months,25%,D,high
Unspecified PYQ,,,https://youtu.be/hLkB870djrQ,youtube,[97:52],"For bank finance to industrial projects where a moratorium/gestation period is granted for interest payment, when does interest become overdue?",,Only after the moratorium or gestation period is over,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[1:41],"Under the Liberalised Remittance Scheme (LRS), what is the annual limit up to which resident individuals can freely remit funds abroad without prior RBI approval?",,"USD 2,50,000",A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[4:17],"Under LRS, rupee loans given by resident individuals to NRI close relatives carry what rate of interest?",,Free of interest (0%),A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[6:18],"Which statements are correct regarding a Bill of Lading document (evidences movement of goods, complete negotiable/non-negotiable set, shipowner/agent signature, LC number and issuing bank name)?",,All four statements are correct,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[9:26],"Under the Income Tax Act, what is the annual remittance threshold under LRS above which Tax Collected at Source (TCS) applies?",,Rs 7 lakh (at July 2024 exam; updated to Rs 10 lakh in FY 2025-26),A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[12:32],An NRI who moved abroad in 2019 inherits property in India in 2020 from a deceased parent and sells it for Rs 20 lakh. Into which account should the proceeds be deposited?,Moved abroad 2019; Inherited 2020; Sold for Rs 20 lakh,NRO account,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[17:09],Who is required to apply for and obtain an Importer-Exporter Code (IEC) from DGFT?,,Both exporter and importer,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[19:43],What is SWIFT message code MT700 used for?,,Transmission/issue of a Letter of Credit,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[21:14],On which platform must AD banks report daily LRS transactions by close of business of the next working day?,,XBRL platform,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[23:48],Which type of Letter of Credit allows the exporter/seller to draw an advance amount against the LC before shipment?,,Red Clause LC,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[28:01],Into how many categories are Incoterms 2020 classified by the ICC?,,4 categories,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[30:11],"Which Article of UCP 600 governs discrepant documents, waiver, and refusal notice?",,Article 16,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[33:23],What is a Letter of Credit containing a binding commitment by the issuing bank to pay or reimburse the negotiating bank upon compliance with LC terms called?,,Irrevocable LC,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[33:54],What is the TCS rate and threshold for LRS remittances towards overseas studies funded by an education loan?,July 2024 threshold Rs 7 lakh / 0.5%; updated 0% / Rs 10 lakh,0.5% above Rs 7 lakh in July 2024 paper (0% under revised FY 2025-26 rules),A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[35:27],"Which statements about blockchain in FinTech are correct (tamper-resistant recording, distributed digital ledger across nodes, encrypted with low cyber-attack risk)?",,All three statements are correct,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[38:31],"Which statements regarding Indian banks setting up an IFSC Banking Unit (IBU) are correct (prior RBI approval, private banks ineligible, USD 20M parent capital, exempt from CRR/SLR)?",USD 20 million minimum capital,"Statements 2, 3, and 4 (prior RBI approval, USD 20M capital, CRR/SLR exemption; private banks ARE eligible)",A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[42:08],Under which EXIM Bank initiative are exporters granted rupee loans to implement strategic vendor development plans?,,Export Vendor Development Lending Programme,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[45:15],What is the formula for calculating a forex forward exchange rate?,,Spot rate + Forward premium (or - Forward discount),A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[46:49],How many components and business objectives are in the COSO Enterprise Risk Management (ERM) framework?,,8 components and 4 objectives,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[49:53],Which of the following are the pillars of Basel II?,,"Minimum capital requirements, Supervisory review, and Market discipline (all three)",B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[51:59],Where is the headquarters of the Bank for International Settlements (BIS) located?,,"Basel, Switzerland",B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[52:29],Which statements about climate risk (physical acute/chronic risk and transition risk to a low-carbon economy) are correct?,,All three statements are correct,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[55:35],What is the formula for Capital to Risk-Weighted Assets Ratio (CRAR / Cooke Ratio)?,,Capital / Risk-Weighted Assets,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[62:46],"Under Pillar 1 of Basel III in India, what is the minimum Common Equity Tier 1 (CET1) capital ratio?",,5.5% of RWA,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[63:16],"Under Pillar 1 of Basel III in India, what is the minimum total regulatory capital ratio (CRAR)?",,9% of RWA,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[63:16],"Under Pillar 1 of Basel III in India, what is the maximum Additional Tier 1 (AT1) capital percentage of RWA?",,1.5% of RWA,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[63:46],"Under Basel III, what is the Capital Conservation Buffer (CCB) percentage of total RWA?",,2.5% of RWA,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[65:18],Which risks are excluded from the BCBS definition of operational risk?,,Strategic risk and reputational risk,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[67:31],"Which risks are encompassed within market risk (interest rate risk, pricing risk, foreign currency risk)?",,All of the above,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[68:02],"Which statements about VaR calculation methods (correlation method, historical simulation, Monte Carlo) are correct?",,"Statements 1 and 2 only (randomly generated price scenarios belong to Monte Carlo, not correlation)",B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[71:06],Which risk arises from the crystallisation of contingent liabilities?,,Call risk,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[74:18],By what factor is the capital charge for market/operational risk multiplied to convert it into equivalent RWA under Basel (8% CRAR)?,,12.5,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[75:51],"Which of the following is NOT a domestic Indian credit rating agency (CARE, CRISIL, ICRA, Standard & Poor's)?",,Standard & Poor's,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[76:54],"Which stress scenarios are specified by BCBS under the Liquidity Coverage Ratio (retail run-off, partial loss of unsecured/secured funding, additional contractual outflows on rating downgrade)?",,All of the above,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[79:09],What is the risk of loss arising from adverse foreign exchange rate movements called?,,Forex risk / Foreign exchange risk,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[79:09],What is the Minimum Average Maturity Period (MAMP) for manufacturing sector companies raising ECB up to USD 50 million per financial year?,Up to USD 50 million,1 year,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[81:44],Which type of option grants the holder the right to buy an underlying asset at a pre-fixed strike price on a future date?,,Call option,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[83:17],"Forex interest arbitrage: A bank can lend surplus INR in India at 3% for 7 days, or buy USD at 75.00, place 7-day USD deposit abroad at 0.20%, and sell forward at 75.06. Calculate the arbitrage gain.",Domestic rate = 3% (7 days); Spot = 75.00; 7-day forward = 75.06; Foreign USD rate = 0.20%,1.37%,A,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[86:22],Calculate the bond yield if a bond with a 5.7% coupon has a market price of Rs 97.80.,Coupon = 5.7%; Bond price = Rs 97.80,5.83%,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[87:23],"Which of the following are facilitated by globalisation (investment, wealth transfer, free capital flow, technology/HR exchange)?",,All of the above,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[87:53],"Which statements about RTGS are correct (net settlement, instant settlement of interbank/customer remittances, Rs 2 lakh minimum)?",Minimum Rs 2 lakh,Statements 2 and 3 only,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[89:23],What are the prudential limits for Scheduled Commercial Banks' outstanding borrowings in the call and notice money market?,,100% of capital funds on daily average basis over reporting fortnight and 125% on any single day,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[91:25],How is the intrinsic value of a call option calculated?,,Spot price minus Strike price,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[93:27],"A bank treasurer borrows in the call market to buy 10-year G-Secs, the bond market collapses next day, and the treasurer cannot sell the securities at fair value. What risk is this?",10-year G-Secs,Liquidity risk,C,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[94:59],A credit card account is classified as NPA if the minimum amount due remains unpaid for how many days after the due date?,,90 days,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[95:30],A Rs 1 lakh short-duration paddy crop loan granted on 1 June 2023 becomes NPA if principal/interest remains overdue for how many crop seasons?,Rs 1 lakh; 1 June 2023; paddy,2 crop seasons,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[96:32],What is the accelerated provisioning rate for substandard secured assets remaining NPA for up to 6 months?,Up to 6 months,15%,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[97:34],What minimum Provisioning Coverage Ratio (PCR) benchmark was recommended against gross NPAs?,,70%,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[98:35],What is the risk that interest rates on different assets and liabilities may change by different magnitudes called?,,Basis risk,B,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[100:39],"Calculate Economic Value Added (EVA) given company profit of Rs 100 crore, capital of Rs 10 crore, and cost of capital of 10%.",Profit = Rs 100 cr; Capital = Rs 10 cr; Cost of capital = 10%,Rs 99 crore,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[102:12],Which metric adjusts profit for the associated book value of an asset?,,ROA (Return on Assets),D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[103:43],"Which statements regarding Risk-Adjusted Return on Capital (RAROC) are correct (evaluates all business streams on equal footing; matches revenue, cost, and risk over a defined period)?",,Both A and B,D,high
July 2024,,,https://youtu.be/QzEANgSrSwg,youtube,[104:45],What is the risk that a change in the shape of the yield curve affects a bank's Net Interest Income?,,Yield curve risk,B,high
```
