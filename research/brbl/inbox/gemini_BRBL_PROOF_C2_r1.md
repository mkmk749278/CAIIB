# CAIIB BRBL_PROOF_C2 (r1) — Proof Audit Report

Audited **259 past exam questions** (`C1.1-12` to `C13.1-20`) strictly against `facts_1.csv` (265 rows) and `facts_2.csv` (187 rows) = **452 facts**, under **24 December 2026** law (including RB-IOS 2026 eff. 1 Jul 2026, MSMED Act 2026 amendments, SARFAESI Act, IBC 2026 eff. 26 May 2026, and Tribunals Reforms Act, 2026).

## 1. Summary

- **Total questions audited:** 259
- **Verdicts:** `YES`: **198** (76.4%) | `PARTLY`: **44** (17.0%) | `NO`: **12** (4.6%) | `GARBLED`: **5** (1.9%)
- **Printed answer accuracy (`printed_answer_ok`):** `yes`: **138** | `partly`: **25** | `no` (wrong / superseded by 2026 law): **26** | `n/a` (blank): **70**
- **Misplaced questions (`right_id` populated):** **27** questions belong to a different BRBL sub-topic than their `qid` prefix.
- **Deduplicated new facts added (Part 3):** **32** rows (31 with verbatim quotes from opened official/authoritative sources; 1 marked `not opened`).

### Printed Answers Found Wrong (`printed_answer_ok = no`, 26 questions)

- **`C1.1-21`** (YES): Yes, qualifying NBFCs (deposit-taking, or non-deposit-taking with customer interface) with asset size of ₹100 crore and above are covered. Speaker's ₹50 cror...
- **`C1.4-5`** (YES): By Dec 2026 rule (RB-IOS 2026): within 90 days of last RE communication/reply (old RB-IOS 2021: 1 year; not 30 days to Lok Adalat).
- **`C1.4-6`** (YES): CRPC conducts initial scrutiny for maintainability before forwarding maintainable complaints to the Regulated Entity for written response (within 15 days)/re...
- **`C1.5-13`** (NO): Missing Internal Ombudsman Directions (2026): IO decision can be overruled only with approval of Competent Authority; if partially resolved/wholly rejected, ...
- **`C1.5-14`** (PARTLY): Facts do not explicitly state that only one appeal lies and there is no second appeal under RB-IOS.
- **`C1.5-20`** (YES): As of Dec 2026 (RB-IOS 2026 eff. 1 Jul 2026): max Rs 30 lakh consequential loss + Rs 3 lakh mental anguish/harassment (old 2021 limits were Rs 20 lakh + Rs 1...
- **`C1.5-24`** (YES): Prevailing RB-IOS 2026 (eff. 1 Jul 2026): Rs 3 lakh for mental harassment/agony (old RB-IOS 2021 was Rs 1 lakh).
- **`C2.1-24`** (YES): Small Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 25 crore and turnover <= Rs 100 crore (old 2020: Rs 10 crore / Rs 50 crore).
- **`C2.1-41`** (YES): Small Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 25 crore and turnover <= Rs 100 crore (old 2020: Rs 10 cr / Rs 50 cr).
- **`C4.5-1`** (YES): Under SARFAESI Act s. 2(1)(e), 'Board' means the Securities and Exchange Board of India (SEBI) established under s. 3 of the SEBI Act, 1992.
- **`C4.16-1`** (YES): Under s. 2(1)(q) SARFAESI Act, 'obligor' is the person liable to the originator (including the borrower), whether existing, future, conditional, or contingen...
- **`C6.1-15`** (NO): Rule 3(1) proviso (substituted service/newspaper publication of demand notice) and Rule 8(2) possession notice publication rule are missing from facts; print...
- **`C6.5-3`** (YES): Section 17(2) of the SARFAESI Act is currently IN FORCE (substituted by Act 30 of 2004 after original 75% pre-deposit s. 17(2) was struck down in Mardia Chem...
- **`C7.5-3`** (YES): No mandatory 30-day statutory deadline remains as of Dec 2026: Act 44 of 2016 omitted the old 30-day filing cap (and 30-day condonation window) from SARFAESI...
- **`C7.5-5`** (YES): No mandatory 30-day statutory deadline remains for creation of a security interest as of Dec 2026 (Act 44 of 2016 omitted it from s. 23(1); Rule 5 omitted w....
- **`C7.5-6`** (YES): Printed answer cites 30 days, which is the repealed pre-amendment s. 23(1) rule; 30 days now applies only to satisfaction under s. 25.
- **`C9.1-18`** (YES): Printed answer wrongly uses "or" instead of "AND" and omits "and interest thereon".
- **`C12.3-6`** (YES): Printed answer '5 years or up to age 65' reflects old RDB Act s. 6 (superseded by TRA 2026 s. 17(1)(a) = 5 yrs or age 70).
- **`C12.3-7`** (YES): Printed answer '5 years / 65 years' is old RDB Act s. 6; under Dec 2026 TRA 2026 it is 5 years or age 70.
- **`C12.3-8`** (YES): Printed answer cites '4 years' and editorial note cites TRA 2021 (4 yrs / 67 PO, 4 yrs / 70 Chairperson); both superseded by TRA 2026 (5 yrs / 70 for both).
- **`C12.3-13`** (YES): Printed answer gives DRT PO max age as 65 (old RDB Act s. 6); under TRA 2026 s. 17(1)(a) it is 70.
- **`C12.3-17`** (YES): Printed answer '4 years or 62 years' wrongly mixes TRA 2021's 4-year term with pre-2016's 62-year age cap.
- **`C12.3-19`** (YES): Printed answer gives superseded TRA 2021 figures (4 yrs; PO 67; Chairperson 70) instead of TRA 2026 (5 yrs; 70 for both).
- **`C12.6-7`** (YES): Main printed answer '4 years or 70 years' is tenure/max age (not minimum age); editorial note cites TRA 2021's 50 yrs, now struck down/repealed.
- **`C12.6-8`** (YES): Printed answer '50 years' is the struck-down TRA 2021 s. 3(1) proviso; no longer valid as of Dec 2026.
- **`C12.6-9`** (YES): Printed answer gives superseded TRA 2021 figures (4 yrs; PO 67; Chairperson 70) instead of TRA 2026 (5 yrs; 70 for both).

### Weakest Sub-Topics (Ranked by `NO` and `PARTLY` Gaps)

| Sub-topic | Total Qs | YES | PARTLY | NO | GARBLED |
|---|---:|---:|---:|---:|---:|
| `C1.1` | 17 | 7 | 7 | 3 | 0 |
| `C6.1` | 15 | 4 | 8 | 2 | 1 |
| `C2.1` | 22 | 14 | 4 | 2 | 2 |
| `C1.3` | 3 | 0 | 2 | 1 | 0 |
| `C7.1` | 6 | 3 | 2 | 1 | 0 |
| `C1.5` | 16 | 14 | 1 | 1 | 0 |
| `C12.5` | 3 | 1 | 1 | 1 | 0 |
| `C1.4` | 13 | 10 | 3 | 0 | 0 |
| `C9.2` | 1 | 0 | 0 | 1 | 0 |
| `C12.3` | 15 | 13 | 2 | 0 | 0 |
| `C13.1` | 13 | 11 | 2 | 0 | 0 |
| `C11.4` | 2 | 1 | 1 | 0 | 0 |
| `C2.2` | 3 | 2 | 1 | 0 | 0 |
| `C2.5` | 2 | 1 | 1 | 0 | 0 |
| `C2.7` | 12 | 11 | 1 | 0 | 0 |

### Output Split Across 3 Files

- **`from_gemini_BRBL_PROOF_C2_r1_part1.md`**: Summary + Audit CSV rows 1–130 (`C1.1-12` to `C5.1-19`).
- **`from_gemini_BRBL_PROOF_C2_r1_part2.md`**: Audit CSV rows 131–259 (`C5.1-20` to `C13.1-20`).
- **`from_gemini_BRBL_PROOF_C2_r1_part3.md`**: New Facts CSV (32 deduplicated rows).

## 2. Audit Table (Part 1 of 2: Rows 1–130, `C1.1-12` to `C5.1-19`)

```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
C1.1-12,PARTLY,"Facts cover RB-IOS 2026 (eff. 1 Jul 2026 replacing RB-IOS 2021), covered/excluded entities, CRPC/CMS channels, 3-yr tenure, 30+90 day filing timeline (old: 1 yr+30 d), 15-day RE response, ₹30L/₹3L caps (old: ₹20L/₹1L), non-advocate rep, Clause 16 rejections, and ED-CEPD appeal rules.",C1.1f1 C1.1f2 C1.1f3 C1.1f4 C1.1f5 C1.2f1 C1.2f2 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f2 C1.4f3 C1.4f4 C1.4f5 C1.5f1 C1.5f2 C1.5f3 C1.5f4 C1.5f5 C1.5f6 C1.5f7,"Bare case-study prompt; facts omit the 4 governing Acts, explicit NRI customer eligibility, full Clause 10(2) exclusion list (commercial judgment, vendor, management, employee-employer), and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-13,YES,Scheduled UCBs are covered regardless of size; Non-Scheduled Primary (Urban) Co-operative Banks with deposit size of ₹50 crore and above (previous FY audited balance sheet) are covered.,C1.1f2,,,partly
C1.1-14,YES,"No. Infrastructure Finance Companies (NBFC-IFCs), along with HFCs, CICs, IDF-NBFCs, NOFHCs, PDs, and MGCs, are excluded from RB-IOS.",C1.1f2 C1.1f5,,,yes
C1.1-15,NO,"Not explicitly stated in facts whether an NRI visiting India can file a complaint before the RBI Ombudsman (facts say 'customer' deficiency in service, without expressly covering NRIs or NRE/NRO/FCNR accounts).",C1.1f3 C1.4f1,Explicit rule on NRI/foreign customer eligibility to file under RB-IOS for deficiency in service occurring in India (any customer aggrieved by act/omission of RE under Clause 9/10).,,n/a
C1.1-16,YES,Scheduled UCBs and Non-Scheduled Primary (Urban) Co-operative Banks with deposit size of ₹50 crore and above (State/Central Co-op Banks also covered).,C1.1f2,,,partly
C1.1-17,PARTLY,"Facts cover RB-IOS 2021 history (replaced by RB-IOS 2026 w.e.f. 1 Jul 2026; pending complaints stay under 2021), entity scope, timelines, compensation caps, and appeals.",C1.1f1 C1.1f2 C1.1f4 C1.1f5 C1.3f2 C1.3f4 C1.4f1 C1.5f1 C1.5f2 C1.5f4 C1.5f5,"Bare topic prompt (5-8 Qs); facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-18,PARTLY,"Facts cover RB-IOS 2026 eff. 1 Jul 2026: 90-day filing window after 30-day wait (old 2021: 1 yr), ₹30L consequential loss + ₹3L harassment/expenses (old 2021: ₹20L + ₹1L), 15-day RE response, no appeal vs Clause 16 rejection.",C1.1f1 C1.2f2 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f4 C1.5f1 C1.5f2 C1.5f4 C1.5f5 C1.5f6,"Bare topic prompt citing 2026 amendment; facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-19,NO,"Facts do not list the four statutory Acts under which RB-IOS operates (RBI Act 1934, BR Act 1949, PSS Act 2007, CIC(R) Act 2005).",,"The 4 enabling Acts: Reserve Bank of India Act, 1934; Banking Regulation Act, 1949; Payment and Settlement Systems Act, 2007; and Credit Information Companies (Regulation) Act, 2005.",,yes
C1.1-20,YES,"Housing Finance Companies (HFCs) are excluded from RB-IOS. PSBs (SCBs), qualifying NBFCs with customer interface and assets ≥ ₹100 cr (so >₹150 cr qualifies), and payment system participants are covered.",C1.1f2 C1.1f5,,,yes
C1.1-21,YES,"Yes, qualifying NBFCs (deposit-taking, or non-deposit-taking with customer interface) with asset size of ₹100 crore and above are covered. Speaker's ₹50 crore is wrong (₹50 cr is the deposit threshold for Non-Scheduled UCBs, not NBFCs).",C1.1f2,,,no
C1.1-22,YES,"Banking Ombudsman Scheme (2006), Ombudsman Scheme for NBFCs (2018), and Ombudsman Scheme for Digital Transactions (2019). Now replaced by RB-IOS 2026 w.e.f. 1 Jul 2026.",C1.1f1 C1.1f4,,,yes
C1.1-23,NO,Facts do not cover the Internal Ombudsman (IO) Scheme 2018.,,"Under RBI Internal Ombudsman Scheme 2018, all SCBs in India having more than 10 banking outlets (excluding RRBs) must appoint an IO.",A3.9,yes
C1.1-24,PARTLY,"Facts cover RB-IOS 2026 (eff. 1 Jul 2026): 90-day filing limit (old 2021: 1 yr), ₹30L/₹3L compensation caps (old 2021: ₹20L/₹1L), 15-day RE response, CRPC scrutiny, and ED-CEPD Appellate Authority.",C1.1f1 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f4 C1.5f1 C1.5f2 C1.5f4 C1.5f5 C1.5f6,"Bare topic prompt; facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-25,PARTLY,"Facts cover core Ombudsman definition, scope, tenure, channels, timelines, and compensation caps.",C1.1f1 C1.1f2 C1.1f3 C1.2f2 C1.3f2 C1.3f4 C1.4f1 C1.5f1 C1.5f2,"Bare topic prompt ('1 question'); facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-26,PARTLY,"Facts cover RB-IOS 2026 replacing RB-IOS 2021 w.e.f. 1 Jul 2026, entities, tenure, filing timelines (30+90 d vs old 1 yr+30 d), caps (₹30L/₹3L vs old ₹20L/₹1L), and appeals.",C1.1f1 C1.1f2 C1.1f4 C1.1f5 C1.2f1 C1.2f2 C1.3f2 C1.3f4 C1.4f1 C1.5f1 C1.5f2 C1.5f4 C1.5f5,"Bare topic prompt (4-5 Qs); facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-27,PARTLY,"Facts cover RB-IOS 2026/2021 framework, entities, exclusions, timelines, channels, compensation caps, rejection grounds, and appeals.",C1.1f1 C1.1f2 C1.1f4 C1.1f5 C1.2f1 C1.2f2 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f4 C1.4f5 C1.5f1 C1.5f2 C1.5f4 C1.5f5,"Bare topic prompt; facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.1-28,YES,"All four categories (subject to thresholds/exclusions): SCBs, RRBs, State/Central Co-op Banks, Scheduled UCBs, Non-Scheduled UCBs ≥ ₹50 cr deposits; qualifying NBFCs ≥ ₹100 cr assets; non-bank PPI issuers (payment system participants); and CICs.",C1.1f2,,,yes
C1.2-2,YES,RBI appoints one or more of its officers as Ombudsman and Deputy Ombudsman generally for a tenure of 3 years at a time.,C1.2f2,,,yes
C1.2-3,YES,3 years at a time.,C1.2f2,,,yes
C1.2-4,YES,3 years at a time (Clause 4).,C1.2f2,,,yes
C1.3-4,PARTLY,"Facts cover core RB-IOS 2026/2021 scheme provisions (entities, timelines, RE 15-day response, ₹30L/₹3L caps, appeals).",C1.1f1 C1.1f2 C1.1f5 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f4 C1.4f5 C1.5f1 C1.5f2 C1.5f4 C1.5f5,"Bare case-study prompt; facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.3-5,PARTLY,"Facts cover core RB-IOS 2026/2021 scheme provisions (entities, timelines, channels, compensation caps, rejection, appeals).",C1.1f1 C1.1f2 C1.2f1 C1.2f2 C1.3f2 C1.3f4 C1.4f1 C1.4f5 C1.5f1 C1.5f2 C1.5f4 C1.5f5,"Bare topic prompt (2-3 Qs); facts omit the 4 governing Acts, explicit NRI eligibility, full Clause 10(2) exclusion list, and Clause 16(1) suggestions/queries rule.",,n/a
C1.3-6,NO,Facts do not cover the DEA Fund Scheme 2014 transfer/refund currency rule for unclaimed 10-year foreign-currency/NRE deposits (nor explicit NRI eligibility under RB-IOS).,,"Under DEA Fund Scheme 2014, unclaimed 10-year foreign currency denominated deposits/NRE refunds from the Fund to banks are settled in Indian rupees (INR) only, irrespective of currency paid to depositor.",A3.2,n/a
C1.4-3,YES,"First complain to the RE and wait 30 days (or higher RBI/NPCI/Card Network timeline). Under RB-IOS 2026 (eff. 1 Jul 2026), file within 90 days of expiry/last RE reply (old RB-IOS 2021: 1 year). Printed 'wait 15 days' is wrong (15 days is RE's response time to Ombudsman, not customer wait).",C1.3f2 C1.3f3 C1.4f1,,,partly
C1.4-4,YES,"By Dec 2026 rule (RB-IOS 2026 eff. 1 Jul 2026): complain to RE first, wait 30 days, then file within 90 days (total 120 days if no reply). Old RB-IOS 2021 allowed 1 year (12 months) excluding the 1-month wait. Printed answer reflects old 2021 rule.",C1.3f2 C1.4f1,,,partly
C1.4-5,YES,By Dec 2026 rule (RB-IOS 2026): within 90 days of last RE communication/reply (old RB-IOS 2021: 1 year; not 30 days to Lok Adalat).,C1.3f2 C1.4f1,,,no
C1.4-6,YES,CRPC conducts initial scrutiny for maintainability before forwarding maintainable complaints to the Regulated Entity for written response (within 15 days)/resolution — not summoning the bank's legal officer.,C1.4f4 C1.3f3,,,no
C1.4-7,YES,Under RB-IOS 2021 (asked in Q): 1 year + 30 days. Under RB-IOS 2026 (eff. 1 Jul 2026): 90 days + 30 days = 120 days.,C1.3f2 C1.4f1,,,yes
C1.4-8,YES,"Online at cms.rbi.org.in, email to crpc@rbi.org.in, or physical mail to CRPC Chandigarh; personally or through an authorised representative (non-advocate unless aggrieved). Toll-free 14448 cannot register complaints.",C1.2f1 C1.2f4 C1.2f5 C1.4f2,,,yes
C1.4-9,YES,By Dec 2026 rule (RB-IOS 2026): 90 days from expiry of 30-day RE wait (or higher RBI/NPCI/Card Network timeline) or last RE reply (total 120 days if no reply). Old RB-IOS 2021: 1 year (1 year + 30 days if no reply).,C1.3f2 C1.4f1,,,n/a
C1.4-10,YES,"Written/physical mail and email (via CRPC Chandigarh, crpc@rbi.org.in) and online (cms.rbi.org.in) are all allowed. Toll-free voice call 14448 is for guidance/status only, not formal filing.",C1.2f1 C1.2f4 C1.2f5,,,yes
C1.4-11,PARTLY,"Facts cover parallel litigation (court/tribunal/arbitrator), frivolous/vexatious rejection under Clause 16, and Deputy Ombudsman rejection power.",C1.1f4 C1.4f5,"Facts do not explicitly state that complaints in the nature of suggestions, queries, or requests for guidance/explanation disclose no deficiency in service and are closed as not valid/non-maintainable.",,partly
C1.4-12,YES,"By Dec 2026 rule (RB-IOS 2026): within 90 days of last RE communication/reply, or 90 days after 30-day RE wait expires (120 days total). Old RB-IOS 2021 (printed): 1 year / 1 year + 30 days.",C1.3f2 C1.4f1,,,partly
C1.4-13,PARTLY,"Facts cover non-maintainability for pending court/tribunal/arbitrator cases, frivolous/vexatious complaints, and non-advocate representative rule.",C1.1f4 C1.4f2 C1.4f5,"Facts omit the full Clause 10(2) exclusion list (commercial judgment/decision, vendor disputes, grievances against Management/Executives, employee-employer disputes, regulatory/statutory orders) and suggestions/queries rule.",,n/a
C1.4-14,YES,By Dec 2026 rule (RB-IOS 2026): 90 days (3 months approx.). Old RB-IOS 2021 (printed Option C): 1 year.,C1.3f2 C1.4f1,,,partly
C1.4-15,PARTLY,"Facts cover the procedure: complain to RE first, wait 30 days, then lodge via cms.rbi.org.in, email crpc@rbi.org.in, or physical post to CRPC Chandigarh.",C1.2f1 C1.2f4 C1.3f2 C1.4f1,Facts do not explicitly confirm that NRIs / NRE / NRO / FCNR account grievances are eligible under RB-IOS.,,yes
C1.5-9,YES,"By Dec 2026 rule (RB-IOS 2026 eff. 1 Jul 2026): up to ₹30 lakh for consequential loss and up to ₹3 lakh for loss of time, expenses, and harassment/mental anguish. Old RB-IOS 2021 (pre-Jul 2026): ₹20 lakh and ₹1 lakh.",C1.3f4 C1.5f1 C1.5f2,,,yes
C1.5-10,YES,RB-IOS 2026 (eff. 1 Jul 2026): consequential loss up to Rs 30 lakh (was Rs 20 lakh under 2021); harassment/mental anguish/time/expenses up to Rs 3 lakh (was Rs 1 lakh); file within 90 days after 30-day RE wait/reply (was 1 year).,C1.5f1 C1.5f2 C1.3f2 C1.3f4 C1.4f1,,,partly
C1.5-11,YES,30 days from receipt of the Award to furnish a letter of acceptance in full and final settlement (unless filing an appeal).,C1.5f3,,,n/a
C1.5-12,YES,"Option C: 30 days from receipt of the Award (extendable by up to 30 days for sufficient reason). Under RB-IOS 2026 appeal lies only against an Award, not Clause 16 rejections.",C1.5f4 C1.5f6,,,yes
C1.5-13,NO,"Not covered in facts; facts only cover Appellate Authority under RB-IOS (Integrated Ombudsman Scheme), not the Internal Ombudsman Directions. Under Internal Ombudsman Directions there is no appeal directly against the IO; unsatisfied complainants approach the RBI Ombudsman.",,"Missing Internal Ombudsman Directions (2026): IO decision can be overruled only with approval of Competent Authority; if partially resolved/wholly rejected, bank advises complainant of option to approach RBI Ombudsman (no Appellate Authority against IO).",A3.9,no
C1.5-14,PARTLY,Under RB-IOS 2026 an appeal lies only against an Award within 30 days (extendable by up to 30 days) to the Appellate Authority; no second appeal is provided.,C1.5f4 C1.5f6,Facts do not explicitly state that only one appeal lies and there is no second appeal under RB-IOS.,,no
C1.5-15,YES,"Rs 3 lakh under RB-IOS 2026 (was Rs 1 lakh under RB-IOS 2021) for loss of time, expenses, harassment/mental anguish.",C1.5f2 C1.3f4,,,yes
C1.5-16,YES,"No. Where an ex-parte Award is passed because the Regulated Entity failed to furnish required information/documents, the RE has no right of appeal.",C1.3f5 C1.5f3,,,yes
C1.5-17,YES,"30 days (extendable by up to 30 days). Under RB-IOS 2026 appeal lies only against an Award, not Clause 16 rejection/closure.",C1.5f4 C1.5f6,,,yes
C1.5-18,YES,RB-IOS 2026: Rs 30 lakh consequential loss; Rs 3 lakh harassment/mental anguish; 30 days wait for RE (or higher RBI/NPCI/Card Network timeline); 90 days to file; 15 days RE reply; 30 days customer acceptance; 30 days RE comply/appeal; 30+30 days appeal to ED CEPD.,C1.5f1 C1.5f2 C1.5f3 C1.5f4 C1.5f5 C1.5f6 C1.3f2 C1.3f3 C1.4f1,,,yes
C1.5-19,YES,Under RB-IOS 2021 (superseded 1 Jul 2026): Rs 20 lakh consequential loss (plus Rs 1 lakh mental anguish/harassment). Current RB-IOS 2026 caps are Rs 30 lakh + Rs 3 lakh.,C1.5f1 C1.5f2 C1.3f4,,,yes
C1.5-20,YES,As of Dec 2026 (RB-IOS 2026 eff. 1 Jul 2026): max Rs 30 lakh consequential loss + Rs 3 lakh mental anguish/harassment (old 2021 limits were Rs 20 lakh + Rs 1 lakh).,C1.5f1 C1.5f2 C1.3f4,,,no
C1.5-21,YES,"Executive Director in-Charge of the Consumer Education and Protection Department (CEPD), RBI.",C1.5f5,,,yes
C1.5-22,YES,"Option D: Executive Director in-Charge of CEPD, RBI (same under RB-IOS 2021 and RB-IOS 2026).",C1.5f5,,,yes
C1.5-23,YES,30 days from receipt of the Award (extendable by up to 30 days for sufficient reason); under RB-IOS 2026 only against an Award.,C1.5f4 C1.5f6,,,yes
C1.5-24,YES,Prevailing RB-IOS 2026 (eff. 1 Jul 2026): Rs 3 lakh for mental harassment/agony (old RB-IOS 2021 was Rs 1 lakh).,C1.5f2 C1.3f4,,,no
C2.1-23,YES,"From 1 Apr 2025 (S.O. 1364(E)): Micro <= Rs 2.5 cr inv / Rs 10 cr turnover; Small <= Rs 25 cr / Rs 100 cr; Medium <= Rs 125 cr / Rs 500 cr (old 2020: 1/5, 10/50, 50/250 cr). Composite criteria, PAN aggregation, exports excluded, pollution/R&D/safety excluded.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,,,partly
C2.1-24,YES,Small Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 25 crore and turnover <= Rs 100 crore (old 2020: Rs 10 crore / Rs 50 crore).,C2.1f4 C2.1f8,,,no
C2.1-25,GARBLED,"Unanswerable bare prompt with no scenario, facts, or specific provision named.",,"No case study scenario, numbers, or specific MSMED Act section provided.",,n/a
C2.1-26,PARTLY,"From 1 Apr 2025: Micro <= Rs 2.5/10 cr, Small <= Rs 25/100 cr, Medium <= Rs 125/500 cr (old 2020: 1/5, 10/50, 50/250 cr); composite criteria, exports excluded, PAN aggregation.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,Missing upward/downward transition rule (both criteria below cap to downgrade) and ITR/WDV linkage plus a worked classification example.,,n/a
C2.1-27,YES,Medium Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 125 crore and turnover <= Rs 500 crore (old 2020: Rs 50 crore / Rs 250 crore).,C2.1f5,,,yes
C2.1-28,YES,Micro Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 2.5 crore and turnover <= Rs 10 crore (old 2020 norm as of Jul 2024: Rs 1 crore / Rs 5 crore).,C2.1f3 C2.1f8,,,partly
C2.1-29,PARTLY,"Small <= Rs 25/100 cr; Medium <= Rs 125/500 cr (from 1 Apr 2025); composite criteria, PAN aggregation, exports excluded, pollution/R&D/safety excluded.",C2.1f4 C2.1f5 C2.1f8 C2.1f12,"Missing shareholding percentage / substantial interest definition (e.g., BR Act s. 5(ne): company >Rs 5 lakh or 10% paid-up capital, whichever is less; firm >10% subscribed capital) and statement that MSME classification has no shareholding cap.",,n/a
C2.1-30,NO,"Not in facts. Section 29(2) of MSMED Act 2006 lists matters on which Central Government may make rules (Board term/vacancies/procedure, Member-Secretary powers, Fund administration & release criteria, s. 26(2) information/form, other prescribed matters).",,"Section 29(2) of MSMED Act, 2006 (Central Government rule-making heads) is absent from facts.",C2.9,n/a
C2.1-31,YES,Under 1 Jul 2020 classification (S.O. 2119(E)): Micro enterprise investment <= Rs 1 crore and turnover <= Rs 5 crore (revised 1 Apr 2025 to Rs 2.5 cr / Rs 10 cr).,C2.1f3 C2.1f8,,,yes
C2.1-32,YES,Under 1 Jul 2020 classification (S.O. 2119(E)): Small enterprise investment <= Rs 10 crore and turnover <= Rs 50 crore (revised 1 Apr 2025 to Rs 25 cr / Rs 100 cr).,C2.1f4 C2.1f8,,,yes
C2.1-33,YES,Under 1 Jul 2020 classification (S.O. 2119(E)): Medium enterprise investment <= Rs 50 crore and turnover <= Rs 250 crore (revised 1 Apr 2025 to Rs 125 cr / Rs 500 cr).,C2.1f5 C2.1f8,,,yes
C2.1-34,YES,Medium Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 125 crore and turnover <= Rs 500 crore.,C2.1f5,,,yes
C2.1-35,YES,"MSMED Act 2006 has 6 Chapters: Ch I Preliminary, Ch II NBMSME, Ch III Classification/Memorandum/Advisory Committee, Ch IV Promotion/Development, Ch V Delayed Payments to MSEs (ss. 15-25), Ch VI Miscellaneous.",C2.2f5,,C2.2,n/a
C2.1-36,NO,Facts do not cover partnership-specific MSME rules or s. 2(e)/s. 7(1) coverage of partnership firms and Udyam Aadhaar requirement for managing partner.,,"Missing MSMED Act s. 2(e) enterprise definition, s. 7(1) partnership firm coverage, and S.O. 2119(E) para 6(4) managing partner Aadhaar rule for Udyam Registration.",,n/a
C2.1-37,YES,"Composite MSME limits from 1 Apr 2025 (S.O. 1364(E)): Micro <= Rs 2.5/10 cr, Small <= Rs 25/100 cr, Medium <= Rs 125/500 cr; PAN aggregation, exports excluded, pollution/R&D/safety excluded; s. 7(1) substituted w.e.f. 15 Oct 2026 removes hardcoded 2006 mfg/service slabs.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,,,n/a
C2.1-38,YES,"2020 revision (S.O. 2119(E), eff. 1 Jul 2020): Micro Rs 1/5 cr, Small Rs 10/50 cr, Medium Rs 50/250 cr; unified manufacturing/service composite criteria, exports excluded, PAN aggregation.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.6f2,,,n/a
C2.1-39,GARBLED,"Unanswerable bare prompt with no scenario, figures, or specific topic, and candidate noted possible typing mistake.",,"No scenario, numbers, or provision given; flagged as containing a possible typo.",,n/a
C2.1-40,YES,"MSME annual turnover limits (excluding exports, aggregated by PAN) from 1 Apr 2025: Micro <= Rs 10 cr, Small <= Rs 100 cr, Medium <= Rs 500 cr (old 2020: Rs 5/50/250 cr).",C2.1f3 C2.1f4 C2.1f5 C2.1f8,,,n/a
C2.1-41,YES,Small Enterprise from 1 Apr 2025 (S.O. 1364(E)): investment <= Rs 25 crore and turnover <= Rs 100 crore (old 2020: Rs 10 cr / Rs 50 cr).,C2.1f4,,,no
C2.1-42,PARTLY,"Covers both 2025 (2.5/10, 25/100, 125/500 cr) and 2020 (1/5, 10/50, 50/250 cr) composite limits, PAN aggregation, export exclusion, and excluded assets.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,Specific case-study scenario not stated; also missing S.O. 2119(E) para 3(2) reverse-graduation rule (both investment & turnover must drop below cap).,,n/a
C2.1-43,YES,From 1 Apr 2025: Micro investment <= Rs 2.5 crore (old 2020 norm in Jul 2024: <= Rs 1 crore; original 2006 bare Act manufacturing slab: <= Rs 25 lakh).,C2.1f3 C2.1f13,,,partly
C2.1-44,PARTLY,"Facts cover s. 2(b) appointed day/deemed acceptance, s. 2(da) Development Commissioner, s. 2(f) goods, and s. 2(n) supplier.",C2.1f1 C2.1f2 C2.1f7 C2.1f9 C2.1f10 C2.1f11 C2.3f7,"Missing other key s. 2 definitions: s. 2(a) Advisory Committee, s. 2(c) Board, s. 2(d) buyer, s. 2(e) enterprise, s. 2(g)/(h)/(m) medium/micro/small enterprise, s. 2(i) National Bank, s. 2(l) Reserve Bank, s. 2(o) Small Industries Bank.",,n/a
C2.2-3,PARTLY,"RBI Master Direction advises 20% YoY MSE credit growth, 10% annual micro account growth, and 60% share to micro (collateral-free limit Rs 20 lakh w.e.f. 1 Apr 2026).",C2.2f4,Facts omit the original PM High Level Task Force (Jan 2010) 15% annual micro-enterprise account growth recommendation (stating only RBI's 10%).,,yes
C2.2-4,YES,"MSMED Act 2006 has 6 Chapters: I Preliminary, II NBMSME, III Classification/Memorandum/Advisory Committee, IV Promotion/Development, V Delayed Payments (ss. 15-25), VI Miscellaneous.",C2.2f5,,,n/a
C2.2-5,YES,20% YoY MSE credit growth; 60% of MSE lending to micro enterprises (and 10% annual micro account growth per RBI).,C2.2f4,,,yes
C2.3-1,YES,Option D: setting up of National Board for MSMEs (NBMSME).,C2.2f5 C2.3f2,,,yes
C2.3-2,YES,"National Board for Micro, Small and Medium Enterprises (NBMSME), head office at Delhi.",C2.2f5 C2.3f2,,,yes
C2.4-1,YES,"Secretary, Ministry of MSME (ex officio Chairperson).",C2.4f1 C2.4f2,,,yes
C2.4-2,YES,"Option C: Secretary, Ministry of MSME (ex officio Chairperson).",C2.4f1 C2.4f2,,,yes
C2.4-3,YES,"Chaired ex officio by Secretary, MSME Ministry; NBMSME Member-Secretary is ex officio Member-Secretary; up to 5 Central experts, 3 State reps, 1 each MSE/ME associations; recommends before s. 7(1) classification.",C2.4f1 C2.4f2 C2.4f3,,,n/a
C2.5-2,YES,"Udyam Registration is the free, paperless, online self-declaration registration replacing EM-II and UAM from 1 July 2020; voluntary for all MSMEs w.e.f. 15 Oct 2026.",C2.5f2 C2.5f3,,,yes
C2.5-3,PARTLY,"Free, voluntary (w.e.f. 15 Oct 2026), online, paperless, self-declaration, single registration per enterprise; auto-pulls PAN/GSTIN data.",C2.5f1 C2.5f2 C2.5f3 C2.5f4 C2.6f2,"Facts omit explicit Aadhaar requirement, permanent Udyam Registration Number (with QR code), and no renewal required.",,yes
C2.7-7,YES,Compound interest with monthly rests at 3 times the RBI bank rate.,C2.7f2 C2.7f4,,,yes
C2.7-8,YES,Max 45 days credit with written agreement (15 days without); compound interest with monthly rests at 3x RBI bank rate thereafter.,C2.7f1 C2.7f2 C2.7f3 C2.7f4,,,yes
C2.7-9,PARTLY,"Without written objection within 15 days, deemed acceptance = delivery date; if written objection raised within 15 days, acceptance = date objection removed. Appointed day = 16th day from acceptance; payment due by agreed date (max 45 days) or appointed day (15 days).",C2.1f1 C2.1f7 C2.1f9 C2.7f1 C2.7f3,Specific case-study dates and figures for Mr. X/A/B are missing from the question.,,n/a
C2.7-10,YES,"Defect removed on 15 Mar 2024 (10 days after 5 Mar delivery, within 15-day objection window) = Date of Acceptance; Appointed Day = 16th day after acceptance = 31 Mar 2024 (verified: 15 Mar + 15d + 1d = 31 Mar; 15 Mar + 16d = 31 Mar).",C2.1f1 C2.1f9,,,yes
C2.7-11,YES,Day immediately after expiry of 15 days from acceptance or deemed acceptance (16th day).,C2.1f1 C2.1f7,,,yes
C2.7-12,YES,45 days maximum with written agreement (15 days if no written agreement).,C2.7f1 C2.7f3,,,yes
C2.7-13,YES,Sec 15: max 45 days (15 without agreement); Sec 16: 3x RBI bank rate compound interest monthly rests; Sec 18: MSEFC 90 days (new s. 18 passed 2026 not in force at 24 Dec 2026); Sec 19: 75% pre-deposit.,C2.7f1 C2.7f2 C2.7f3 C2.7f4 C2.7f5 C2.8f2,,,yes
C2.7-14,YES,Max 45 days from acceptance/deemed acceptance with written agreement (15 days without).,C2.7f1 C2.7f3,,,yes
C2.7-15,YES,45 days maximum (15 days without written agreement); Chapter V (ss. 15-25) covers delayed payments.,C2.2f5 C2.7f1 C2.7f3,,,yes
C2.7-16,YES,"Three times the bank rate notified by RBI, compounded with monthly rests.",C2.7f2 C2.7f4,,,yes
C2.7-17,YES,No written objection within 15 days = deemed acceptance (delivery date); written objection within 15 days = day of acceptance is date objection removed; appointed day = day after 15 days from acceptance (16th day).,C2.1f1 C2.1f7 C2.1f9,,,yes
C2.7-18,YES,Buyer must pay within max 45 days (15 days without agreement); late payment carries 3x RBI bank rate compound interest (monthly rests); MSEFC decides in 90 days; CPSEs must route via TReDS u/s 15A (w.e.f. 15 Oct 2026).,C2.7f1 C2.7f3 C2.7f4 C2.7f5 C2.7f8,,,n/a
C2.8-7,YES,"Micro and Small Enterprises Facilitation Council (MSEFC): attempts conciliation first, then arbitration under A&C Act 1996 (award enforceable as Civil Court decree u/s 36).",C2.7f6 C2.8f1 C2.8f4,,,yes
C2.8-8,YES,MSEFC established by State Govt u/s 20 (w.e.f. 15 Oct 2026); 3-5 members chaired by >=Joint Director with >=1 law-field member u/s 21 (w.e.f. 15 Dec 2026; old: Director of Industries); active s. 18 uses conciliation and arbitration (90 days). New s. 18 (mediation) passed 2026 but NOT in force at 24 Dec 2026.,C2.7f5 C2.8f1 C2.8f6 C2.8f7,,,partly
C2.8-9,YES,MSEFC where the supplier is located (s. 18(4)); conducts conciliation and arbitration within 90 days.,C2.7f5 C2.8f1 C2.8f5,,,yes
C2.8-10,YES,"Micro and Small Enterprises Facilitation Council (MSEFC), established by State Government.",C2.7f5 C2.8f1 C2.8f6,,,yes
C2.8-11,YES,"MSEFC: State Govt establishes (s. 20); 3-5 members, chair >=Joint Director + >=1 law-field member (w.e.f. 15 Dec 2026); supplier-location jurisdiction; 90-day timeline; A&C Act 1996 applies; 75% pre-deposit u/s 19 to challenge award.",C2.8f1 C2.8f2 C2.8f3 C2.8f4 C2.8f5 C2.8f6 C2.8f7,,,n/a
C2.8-12,YES,90 days from the date of making the reference (new s. 18 timelines not in force at 24 Dec 2026).,C2.7f5 C2.8f1,,,yes
C2.9-1,YES,"W.e.f. 15 Oct 2026 (substituted s. 27, new s. 27A): s. 8/26(2) wrong/withheld info = warning (1st), Rs 1,000-50,000 penalty (2nd+); s. 22 non-disclosure = warning (1st), Rs 10,000-50,000 (2nd), Rs 50,000-1 lakh fine (3rd+). Old s. 27 had criminal fines.",C2.9f1 C2.9f3 C2.9f4 C2.9f5 C2.9f8 C2.9f9,,,n/a
C2.9-2,YES,"Substituted s. 27 & new s. 27A (w.e.f. 15 Oct 2026): s. 8/26(2) (warning then Rs 1,000-50,000); s. 22 (warning, Rs 10,000-50,000, Rs 50,000-1 lakh fine); Development Commissioner adjudicates (appeal to MSME Sec in 30d). Old s. 27 imposed court fines.",C2.9f1 C2.9f3 C2.9f4 C2.9f5 C2.9f8 C2.9f9,,,n/a
C3.1-7,YES,"Covered across SARFAESI facts: Mardia Chemicals/validity (C3.1f1), DRT/DRAT (C4.8f1-f2, C6.5f1), ARC min NOF Rs 300 cr by 31 Mar 2026 (C5.1f1), stamp duty exemption (C5.3f1), 60-day s. 13(2) notice (C6.1f1).",C3.1f1 C4.8f1 C4.8f2 C5.1f1 C5.3f1 C6.1f1 C6.5f1,,,n/a
C3.1-8,YES,"Mardia Chemicals (2004) upheld SARFAESI Act except original s. 17(2) 75% DRT pre-deposit, struck down under Art. 14; Act 30 of 2004 substituted s. 17(2) and inserted s. 13(3A).",C3.1f1 C3.1f2 C3.1f3 C3.1f4 C6.5f5,,,yes
C4.5-1,YES,"Under SARFAESI Act s. 2(1)(e), 'Board' means the Securities and Exchange Board of India (SEBI) established under s. 3 of the SEBI Act, 1992.",C4.5f1 C4.5f2,,,no
C4.5-2,PARTLY,"If SARFAESI Act s. 2(1)(e), 'Board' means SEBI (s. 3, SEBI Act 1992), not RBI Central Board or ARC/bank Board of Directors.",C4.5f1 C4.5f2,Question omits which Act it refers to ('under the relevant Act').,,n/a
C4.6-5,YES,"Under s. 2(1)(f), 'borrower' includes principal debtor, guarantor, third-party mortgagor/pledgor, and (post-2016) borrower of an ARC or debt-security issuer.",C4.6f1 C4.6f2,,,yes
C4.6-6,YES,"Under s. 2(1)(f), includes any person granted financial assistance by a bank/FI, any guarantor, any mortgagor/pledgor, and (post-2016) ARC borrower or debt-security issuer.",C4.6f1 C4.6f2,,,yes
C4.9-1,YES,Option A matches limb (i): non-payment resulting in NPA classification. Limb (ii) covers SEBI-listed debt securities unpaid after 90-day demand notice.,C4.2f1 C4.9f1 C4.9f2 C4.9f3,,,yes
C4.9-2,YES,"Under s. 2(1)(j) SARFAESI Act, 'default' means non-payment of any principal debt or interest or other amount payable by a borrower to a secured creditor consequent upon which the account is classified as NPA in the secured creditor's books per RBI directions/guidelines (C4.9f1 C4.9f2 C4.9f3 C4.2f1).",C4.9f1 C4.9f2 C4.9f3 C4.2f1,,,n/a
C4.11-2,YES,"Under s. 2(1)(l) SARFAESI Act, 'financial asset' means debt or receivables including secured/unsecured claims, mortgage/charge on immovable property, mortgage/charge/hypothecation/pledge of movable property, any underlying right/interest, beneficial interest, or any financial assistance (C4.11f1 C4.11f2).",C4.11f1 C4.11f2,,,n/a
C4.13-1,PARTLY,"Hypothecation is defined as a charge on movable property (existing/future) created by a borrower in favour of a secured creditor without delivery of possession, including floating charge and its crystallisation (C4.13f1 C4.13f2).",C4.13f1 C4.13f2,"Exact statutory citation s. 2(1)(n) of SARFAESI Act, 2002 is omitted from facts.",,partly
C4.14-3,GARBLED,"Cannot be answered: bare prompt 'Case study on NPA' with no case facts, dates, figures, or sub-questions.",,"Missing case facts, account details, overdue dates/amounts, and specific questions to solve.",,n/a
C4.14-4,PARTLY,"NPA is an asset/account classified as sub-standard, doubtful, or loss asset per RBI guidelines (C4.14f1).",C4.14f1,"Omits RBI IRAC definition of sub-standard asset (NPA <= 12 months, well-defined credit weaknesses) and provisioning norms (15% general/secured, 25% unsecured, 20% infra with escrow).",,n/a
C4.15-1,YES,"Under s. 2(1)(r) SARFAESI Act, 'originator' means the owner of a financial asset acquired by an ARC for securitisation or asset reconstruction (C4.15f1 C4.15f2).",C4.15f1 C4.15f2,,,n/a
C4.15-2,YES,Originator is the bank/FI (owner of the financial asset) that originates and transfers/sells the financial asset to an ARC for securitisation or reconstruction (C4.15f1 C4.15f2).,C4.15f1 C4.15f2,,,yes
C4.16-1,YES,"Under s. 2(1)(q) SARFAESI Act, 'obligor' is the person liable to the originator (including the borrower), whether existing, future, conditional, or contingent; the bank is the originator/secured creditor, not the obligor (C4.16f1 C4.16f2 C4.15f2 C4.23f1).",C4.16f1 C4.16f2 C4.15f2 C4.23f1,,,no
C4.18-1,YES,"Individual investors (even HNIs) do not fall under QIB/QB definition under SARFAESI s. 2(1)(u); Act 44 of 2016 replaced 'QIB' with 'qualified buyer' (QB) covering FIs, banks, insurers, MFs, etc. (C4.18f1 C4.18f2).",C4.18f1 C4.18f2,,,yes
C4.20-1,YES,Securitisation is acquisition of financial assets by an ARC from an originator by raising funds from QBs via security receipts representing undivided interest; assets vest in ARC under s. 5(2) (C4.20f1 C4.20f2 C5.3f2 C5.5f2 C5.5f3).,C4.20f1 C4.20f2 C5.3f2 C5.5f2 C5.5f3,,,n/a
C4.27-2,YES,"Under s. 2(1)(zh) SARFAESI Act, 'sponsor' means any person holding not less than 10% of the paid-up equity capital of an ARC (C4.27f1 C4.27f2 C4.3f1).",C4.27f1 C4.27f2 C4.3f1,,,yes
C4.27-3,YES,Sponsor holds >=10% paid-up equity of ARC; subject to RBI fit-and-proper and prior approval for substantial change in management/sponsor holding (C4.27f1 C4.27f2 C4.3f1 C5.1f8 C5.1f9).,C4.27f1 C4.27f2 C4.3f1 C5.1f8 C5.1f9,,,n/a
C4.27-4,YES,Any person/entity holding at least 10% of the paid-up equity capital of the ARC qualifies as a sponsor (C4.27f1 C4.27f2 C4.3f1).,C4.27f1 C4.27f2 C4.3f1,,,yes
C5.1-10,YES,"Per RBI Master Direction, ARCs must maintain a minimum Net Owned Fund (NOF) of Rs 300 crore by 31 March 2026 and ongoing (C5.1f1).",C5.1f1,,,yes
C5.1-11,YES,An ARC must obtain a certificate of registration from the Reserve Bank of India (RBI) under s. 3 SARFAESI Act (C4.3f3 C5.1f5 C5.1f6).,C4.3f3 C5.1f5 C5.1f6,,,yes
C5.1-12,YES,"Covered across ARC registration, NOF Rs 300 cr, conditions, cancellation, appeal, RBI directions, and powers (C5.1f1-C5.1f9 C5.2f1-C5.2f4 C5.7f1-C5.7f3 C5.10f1-C5.10f5).",C5.1f1 C5.1f2 C5.1f3 C5.1f4 C5.1f5 C5.1f6 C5.1f7 C5.1f8 C5.1f9 C5.2f1 C5.2f2 C5.2f3 C5.2f4 C5.7f1 C5.7f2 C5.7f3 C5.10f1 C5.10f2 C5.10f3 C5.10f4 C5.10f5,,,n/a
C5.1-13,YES,Application for ARC registration under s. 3(2) must be submitted to RBI (C4.3f3 C5.1f5 C5.1f7).,C4.3f3 C5.1f5 C5.1f7,,,yes
C5.1-14,YES,Minimum NOF requirement for an ARC is Rs 300 crore by 31 March 2026 and ongoing (C5.1f1).,C5.1f1,,,yes
C5.1-15,YES,An ARC must obtain registration from RBI before commencing business (C4.3f3 C5.1f5).,C4.3f3 C5.1f5,,,yes
```
