# ABM · Module C · Class C24 — Part 2: Verification, Sources, Double-Checked Sums & Blind Listening Pass

## 1. Machine Check (downloads/script_check_latest.py) — Verbatim Output

91 lines, 2520 spoken words, average 28 a line, 0 lines over 60 words

PASS



## 2. Verified Facts & Proof Table (All Primary Official RBI Sources Opened in Full on 23 Dec 2026)

| **Ref** | **Claim in Script**                                                                                                                                                                                                                                 | **Official Primary Source**                                                                                                                                                                                                                                                                             | **Exact Paragraph & Verbatim Quote (≤ 25 words)**                                                                                                                                                                                      | **Opened**        |
|---------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------|
| [F1]  | CDS structure: protection buyer pays periodic premium; protection seller pays on credit event; cash/physical/auction settlement.                                                                                                                    | Master Direction – RBI (Credit Derivatives) Directions, 2026 (RBI/FMRD/2026-27/407, FMRD.DIRD.No.02/14.03.046/2026-27, June 25, 2026, updated Sep 22, 2026) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552) | Para 2(i)(f): *"protection seller commits to pay to the other counterparty (protection buyer) in the case of a credit event"* / Para 2(i)(a), (b), (u) (Auction, Cash, Physical settlement).                                           | yes (23 Dec 2026) |
| [F2]  | TRS transfers entire economic performance (credit + market risk) in exchange for fixed/floating rate.                                                                                                                                               | RBI (Credit Derivatives) Directions, 2026 (id=13552) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552)                                                                                                        | Para 2(i)(dd): *"total return payer commits to transfer the entire economic performance of a reference asset to the other counterparty"*                                                                                               | yes (23 Dec 2026) |
| [F3]  | Eligible market-makers: SCBs (excl. SFB/PB/LAB/RRB), SPDs, Upper/Middle Layer NBFCs (incl. HFCs), AIFIs; individuals barred; hedging users exit within 1 month; OTC trades reported to CCIL within 30 minutes.                                      | RBI (Credit Derivatives) Directions, 2026 (id=13552) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552)                                                                                                        | Para 4.2.1 (Market-makers), Para 4.3.1(vi) & 4.3.2(iv) (individuals excluded), Para 4.5.2(iii) (exit within one month), Para 4.5.5(i) (within 30 minutes to CCIL trade repository).                                                    | yes (23 Dec 2026) |
| [F4]  | Eligible reference obligations: demat money market debt, rated INR corporate bonds/debentures, unrated INR bonds of infra SPVs (ABS/MBS, convertible, guaranteed excluded).                                                                         | RBI (Credit Derivatives) Directions, 2026 (id=13552) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13552)                                                                                                        | Para 4.4(ii): money market debt instruments, rated INR corporate bonds/debentures, unrated INR bonds of infrastructure SPVs (all demat).                                                                                               | yes (23 Dec 2026) |
| [F5]  | Four RBI-registered CICs under Section 5 of CICRA, 2005: CRIF High Mark, Equifax, Experian, TransUnion CIBIL.                                                                                                                                       | RBI (Commercial Banks – Credit Information Reporting) Directions, 2025 (RBI/DOR/2025-26/156, Nov 28, 2025, updated July 01, 2026) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154)                           | Para 4(2): Lists CRIF Credit Information Services Pvt Ltd, Equifax Credit Information Services Pvt Ltd, Experian Credit Information Company of India Pvt Ltd, TransUnion CIBIL Limited.                                                | yes (23 Dec 2026) |
| [F6]  | Mandatory membership in ALL FOUR CICs; fee caps ₹10,000 one-time and ₹5,000 annual per CIC; no separate borrower consent clause required under CICRA.                                                                                               | RBI (Commercial Banks – Credit Information Reporting) Directions, 2025 (id=13154) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154)                                                                           | Para 6: *"A CI shall become member of all the CICs registered with the RBI."* Paras 7–8 (₹10,000 / ₹5,000 caps); Para 11 (*"requirement of a 'consent clause' has become redundant"*).                                                 | yes (23 Dec 2026) |
| [F7]  | Weekly / four-times-a-month CIC reporting effective July 01, 2026: reference dates 9th, 16th, 23rd, and last day of month; last-day full file by 5th of next month; 9th/16th/23rd incremental updates within 4 calendar days.                       | RBI (Commercial Banks – Credit Information Reporting) Directions, 2025 (updated July 01, 2026, id=13154) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154)                                                    | Para 10(2)(i)–(iii): *"submit credit information as on 9th, 16th, 23rd and last day of the month"* (full file by 5th; incremental within four calendar days).                                                                          | yes (23 Dec 2026) |
| [F8]  | SMS/email alert on default/DPD reporting; first-time borrowers not rejected solely for having no credit history.                                                                                                                                    | RBI (Commercial Banks – Credit Information Reporting) Directions, 2025 (id=13154) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154)                                                                           | Para 34(1)(i) (SMS/email alert on default/DPD); Para 38(5): *"First time borrowers' loan applications should not be rejected just because they have no credit history."*                                                               | yes (23 Dec 2026) |
| [F9]  | Dispute resolution: 30 calendar days overall (21 days CI + 9 days CIC); ₹100 per calendar day compensation beyond 30 days; credited within 5 working days of resolution.                                                                            | RBI (Commercial Banks – Credit Information Reporting) Directions, 2025 (id=13154) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13154)                                                                           | Para 35(1) & Explanation: *"compensation of ₹100 per calendar day in case their complaint is not resolved within a period of thirty calendar days"* (21 + 9 days); Para 35(9) (five working days).                                     | yes (23 Dec 2026) |
| [F10] | CRILC monthly return (within 15 days of month-end) for aggregate FB + NFB exposure ≥ ₹5 crore; weekly Friday Return on Defaulted Borrowers (RDB) due following Wednesday.                                                                           | RBI (Commercial Banks – Supervisory Returns) Directions, 2026 (RBI/DoS/2026-27/415, July 31, 2026) — [<u>https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13638</u>](https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13638)                                                          | Para 21 Sr. No. 9: *"CRILC return captures credit information of borrowers having aggregate fund-based and non-fund-based exposure of ₹5 crore and above"* (Monthly; Para 22: 15 days); Sr. No. 11 (RDB weekly Friday, due Wednesday). | yes (23 Dec 2026) |
| [F11] | Legal Entity Identifier (LEI): 20-character alphanumeric code (ISO 17442), mandatory for non-individual borrowers with ≥ ₹5 crore aggregate exposure; failure bars new exposure, renewal, or enhancement; govt departments exempt, PSUs not exempt. | RBI Circular – Legal Entity Identifier (LEI) for Borrowers (RBI/2022-23/34, DOR.CRE.REC.28/21.04.048/2022-23, April 21, 2022) — [<u>https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12301</u>](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12301)                           | Para 2: *"non-individual borrowers enjoying aggregate exposure of ₹5 crore and above from banks and financial institutions (FIs) shall be required to obtain LEI codes"*; Para 2(c) (no new exposure, renewal, or enhancement).        | yes (23 Dec 2026) |
| [F12] | Funded CLN vs unfunded CDS distinction (standard IIBF ABM Module C textbook concept; CLN investor pays full principal upfront, removing seller counterparty risk).                                                                                  | IIBF ABM Module C (C7.7) + cross-checked against RBI Credit Derivatives Directions 2026 (id=13552).                                                                                                                                                                                                     | Standard funded vs unfunded credit-derivative contrast aligned with C24 plan.                                                                                                                                                          | yes (23 Dec 2026) |

## 3. Every Sum Worked Twice (Basic 8-Function Exam Calculator: + − × ÷ % √, No Brackets)

1.  **Teacher Sum — CDS Quarterly Premium (N020–N025)**

    - Given: Notional = ₹50 crore = 5,000 lakh; Annual spread = 1.20% p.a., payable quarterly.

    - Method 1 (Annual then ÷ 4): 5000 × 1.2 ÷ 100 = 60 lakh/year → 60 ÷ 4 = 15 lakh/quarter.

    - Method 2 (Quarterly rate × Notional): 1.20% ÷ 4 = 0.30% → 5000 × 0.003 = 15 lakh/quarter. **Exact match: ₹15 lakh.**

2.  **Teacher Sum — CDS Cash-Settlement Payout (N026–N028)**

    - Given: Notional = ₹50 crore; Recovery value = 40%.

    - Method 1 (Loss % × Notional): 100 − 40 = 60% → 50 × 60 ÷ 100 = 30 crore.

    - Method 2 (Notional − Recovery value): 50 × 40 ÷ 100 = 20 crore → 50 − 20 = 30 crore. **Exact match: ₹30 crore.**

3.  **Learner Sum — CDS Quarterly Premium & Cash Payout (N033–N035)**

    - Given: Notional = ₹80 crore = 8,000 lakh; Spread = 1.50% p.a., quarterly; Recovery = 35%.

    - Quarterly premium Method 1: 8000 × 1.5 ÷ 100 = 120 lakh/year → 120 ÷ 4 = 30 lakh/quarter.

    - Quarterly premium Method 2: 1.50% ÷ 4 = 0.375% → 8000 × 0.00375 = 30 lakh/quarter. **Exact match: ₹30 lakh.**

    - Cash payout Method 1: 100 − 35 = 65% → 80 × 65 ÷ 100 = 52 crore.

    - Cash payout Method 2: 80 × 35 ÷ 100 = 28 crore → 80 − 28 = 52 crore. **Exact match: ₹52 crore.**

4.  **Desk Check 3 — CIC Dispute Compensation (N061–N062)**

    - Given: Resolved on Day 36 from initial filing; permissible window = 30 calendar days; rate = ₹100/day.

    - Method 1: (36 − 30) × 100 = 6 × 100 = ₹600.

    - Method 2: 36 × 100 − 30 × 100 = 3600 − 3000 = ₹600. **Exact match: ₹600.**

5.  **Case Study — Koyna Mercantile Bank, Latur (N075–N086)**

    - Q1 Quarterly premium (₹40 cr = 4,000 lakh at 1.60% p.a.):

      - Method 1: 4000 × 1.6 ÷ 100 = 64 lakh/yr → 64 ÷ 4 = 16 lakh/quarter.

      - Method 2: 1.60% ÷ 4 = 0.40% → 4000 × 0.004 = 16 lakh/quarter. **Exact match: ₹16 lakh.**

    - Q2 Cash payout (₹40 cr, 30% recovery):

      - Method 1: 40 × 70 ÷ 100 = 28 crore.

      - Method 2: 40 − (40 × 30 ÷ 100) = 40 − 12 = 28 crore. **Exact match: ₹28 crore.**

    - Q4 Dispute compensation (Day 38 resolution):

      - Method 1: (38 − 30) × 100 = 8 × 100 = ₹800.

      - Method 2: 3800 − 3000 = ₹800. **Exact match: ₹800.**

    - Q5 Aggregate exposure: 6 + 2 = ₹8 crore ≥ ₹5 crore (CRILC yes; LEI mandatory before renewal).

## 4. bank.csv Coverage Check (C7.7 & C7.9)

- **C7.7 (Credit Derivatives)**: CDS mechanics & two-person insurance framing (N012–N019), CDS premium & cash-settlement sums (N020–N035), cash vs physical vs auction settlement (N026–N030), eligible assets / market-makers / no individuals / 1-month hedging exit / 30-min CCIL reporting under 2026 Directions (N036–N039), funded CLN vs unfunded CDS (N040–N042, N081–N082), Total Return Swap transferring both credit & market risk (N043–N046).

- **C7.9 (Credit Information Companies, CRILC, LEI)**: 4 RBI-licensed CICs under CICRA 2005 & mandatory membership in all four (N048–N050, N087–N088), fee caps & statutory backing without separate consent clause (N051), updated four-times-a-month reporting effective July 2026 (N052–N054, N087–N088), SMS/email DPD alerts & first-time borrower fair-lending rule (N055–N056), 30-day dispute resolution (21 + 9) & ₹100/day compensation within 5 working days (N057–N062, N083–N084), CRILC ₹5 crore monthly + weekly Friday RDB (N063–N066, N085–N086), LEI 20-character code ≥ ₹5 crore non-individual borrowers + PSU non-exemption (N067–N073, N085–N088).

## 5. Blind Listening Pass Log

- **Opening & Pace**: Opens cleanly in Kolhapur at 9:30 AM, immediately answers C23's exact homework before introducing the two morning alerts (Deccan Ferro Alloys ₹50 cr corporate bond — respecting story_C.md so Sarang Pumps stays ₹20 cr — and Sahyadri Auto Components late at a neighbouring bank).

- **Voice & Rhythm**: Average 28 words/line, zero lines over 60 words, zero spoken digits, zero exclamation marks, zero banned phrases, zero raw notification/section numbers in voice. Every question to the learner carries an explicit H: hold cue.

- **Exam Traps & Freshness**: Both traps (no upfront principal on unfunded CDS; mandatory membership in all four CICs) are explicitly flagged and re-tested. Updated July 2026 four-times-a-month CIC reporting and June 2026 Credit Derivatives Directions are seamlessly integrated without cluttering the voice.

- **Chain Check**: C23 homework answered in N002–N005; C24 homework in N090 matches gemini_ABM_PLAN_C_r1_part3.md verbatim for handoff to C25.

## 6. Uncertainties & Scope Notes

- **C_status.md Note**: Per C_status.md, the older textbook claim about *"current-account balances of ₹1 crore on CRILC"* was intentionally omitted because current RBI Supervisory Returns Directions (13638) specify aggregate fund-based and non-fund-based exposure of ₹5 crore and above.

- **RBI Credit Derivatives Directions (2026)**: Supersedes the 2022 Directions; all rules in the script reflect the live 2026 Directions (id=13552, updated Sep 22, 2026).

- **No Unresolved Uncertainties**: All primary RBI texts were opened in full today (23 Dec 2026).
