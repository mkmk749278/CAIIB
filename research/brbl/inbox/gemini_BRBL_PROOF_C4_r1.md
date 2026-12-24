# CAIIB BRBL_PROOF_C4 — Proof Audit Results (r1)

## 1. Summary
- **Total questions audited**: 157 (`C1.1-29` to `C21.1-34`) against 1,010 facts (`facts_1.csv`–`facts_4.csv`).
- **Verdict counts**:
  - `YES`: **137**
  - `PARTLY`: **8**
  - `NO`: **12**
  - `GARBLED`: **0**
- **Printed answers checked (`printed_answer_ok`)**:
  - `yes`: 89 | `partly`: 15 | `no` (wrong): **14** | `n/a`: 39
  - **Printed answers found wrong (14)**: `C1.1-30`, `C1.5-26`, `C1.5-27`, `C2.1-47`, `C5.1-26`, `C6.3-1`, `C6.6-5`, `C6.6-6`, `C6.6-7`, `C12.3-23`, `C16.1-13`, `C19.6-15`, `C19.7-11`, `C19.10-5`
- **New facts added**: **17** deduplicated rows covering every `PARTLY` and `NO` gap (with verbatim quotes from opened official/authoritative sources).
- **Weakest sub-topics (most gaps)**:
- `C1.4`: 2/8 questions with gaps (`PARTLY`/`NO`)
- `C15.1`: 2/2 questions with gaps (`PARTLY`/`NO`)
- `C4.15`: 2/3 questions with gaps (`PARTLY`/`NO`)
- `C7.1`: 2/2 questions with gaps (`PARTLY`/`NO`)
- `C1.1`: 1/11 questions with gaps (`PARTLY`/`NO`)
- `C1.2`: 1/2 questions with gaps (`PARTLY`/`NO`)
- `C1.3`: 1/1 questions with gaps (`PARTLY`/`NO`)
- `C1.5`: 1/4 questions with gaps (`PARTLY`/`NO`)
- `C19.1`: 1/2 questions with gaps (`PARTLY`/`NO`)
- `C19.7`: 1/5 questions with gaps (`PARTLY`/`NO`)
- `C2.7`: 1/7 questions with gaps (`PARTLY`/`NO`)
- `C21.1`: 1/1 questions with gaps (`PARTLY`/`NO`)
- `C4.13`: 1/1 questions with gaps (`PARTLY`/`NO`)
- `C4.4`: 1/1 questions with gaps (`PARTLY`/`NO`)
- `C6.5`: 1/6 questions with gaps (`PARTLY`/`NO`)
- `C9.1`: 1/6 questions with gaps (`PARTLY`/`NO`)

## 2. Audit Table (Part 1 of 2 — Rows 1–80)

```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
C1.1-29,YES,"NBFCs (deposit-taking, or non-deposit-taking with customer interface and asset size ≥ ₹100 cr) are covered under RB-IOS 2026 (eff. 1 Jul 2026, replacing RB-IOS 2021); CICs, IDF-NBFCs, NBFC-IFCs, HFCs, NOFHCs, PDs, MGCs are excluded. Wait 30 d after RE complaint, file within 90 d (old 2021: 1 yr); RE replies in 15 d; caps ₹30L/₹3L (old: ₹20L/₹1L); appeal to ED-CEPD in 30+30 d.",C1.1f1 C1.1f2 C1.1f3 C1.1f5 C1.3f2 C1.3f3 C1.3f4 C1.4f1 C1.4f4 C1.4f5 C1.5f1 C1.5f2 C1.5f3 C1.5f4 C1.5f5,,,n/a
C1.1-30,YES,"SCBs, RRBs, State/Central Co-op Banks, Scheduled UCBs, Non-Scheduled UCBs ≥ ₹50 cr deposits, qualifying NBFCs ≥ ₹100 cr assets, non-bank PPI issuers, and CICs are covered. Housing Finance Companies (HFCs) are EXCLUDED.",C1.1f2 C1.1f5,,,no
C1.1-31,YES,"Housing Finance Companies (HFCs) are NOT covered under RB-IOS (along with CICs, IDF-NBFCs, NBFC-IFCs, NOFHCs, PDs, and MGCs).",C1.1f2 C1.1f5,,,yes
C1.1-32,YES,"RB-IOS 2021 integrated 3 earlier schemes (Banking Ombudsman 2006, NBFC Ombudsman 2018, Digital Transactions Ombudsman 2019) and covers Non-Scheduled UCBs with deposits ≥ ₹50 cr (replaced by RB-IOS 2026 w.e.f. 1 Jul 2026).",C1.1f1 C1.1f2 C1.1f4,,,yes
C1.1-33,YES,Housing Finance Companies (Option C) are excluded. Note: qualifying NBFC asset-size threshold is ≥ ₹100 crore (not ₹150 crore).,C1.1f2 C1.1f5,,,partly
C1.1-34,NO,Facts state deficiency in service covers any shortcoming/inadequacy (C1.1f3) but do not explicitly confirm that NRIs / NRE account holders may file under RB-IOS.,C1.1f3 C1.4f1,Explicit rule on NRI / NRE account customer eligibility to lodge complaints under RB-IOS against a covered RE.,,yes
C1.1-35,YES,"Excluded entities: Housing Finance Companies (HFCs), Core Investment Companies (CICs), IDF-NBFCs, NBFC-IFCs, NOFHCs, Primary Dealers (PDs), and Mortgage Guarantee Companies (MGCs).",C1.1f2 C1.1f5,,,n/a
C1.1-36,YES,"Option A (1, 2, 4, 5 correct): merged 3 schemes (C1.1f4); written/electronic filing via CMS/CRPC (C1.2f1/f4); appeal is 30 days extendable by 30 days, NOT 60 days (C1.5f4); ED in-Charge of CEPD is Appellate Authority (C1.5f5).",C1.1f1 C1.1f4 C1.2f1 C1.2f4 C1.5f4 C1.5f5,,,yes
C1.1-37,YES,Non-Scheduled Primary (Urban) Co-operative Banks with deposit size of ₹50 crore and above are covered (Scheduled UCBs covered regardless of size).,C1.1f2,,,yes
C1.1-38,YES,Option A: ₹50 crore (Non-Scheduled UCBs with deposit size ≥ ₹50 crore).,C1.1f2,,,yes
C1.1-39,YES,Option C: Housing Finance Companies (HFCs) are excluded under RB-IOS 2026 (eff. 1 Jul 2026).,C1.1f1 C1.1f2 C1.1f5,,,yes
C1.2-5,YES,Generally 3 years at a time.,C1.2f2,,,yes
C1.2-6,NO,"Out of BRBL syllabus: facts cover only the RBI Ombudsman (3 yrs, C1.2f2), NOT the Chairperson/Members of the Union Lokpal under the Lokpal and Lokayuktas Act, 2013 (5 years or age 70 years).",,"Tenure of Union Lokpal Chairperson and Members under Sec 6, Lokpal and Lokayuktas Act, 2013 (5 years or until age 70, whichever is earlier; out of syllabus).",,yes
C1.3-7,PARTLY,Facts state deficiency in service covers any shortcoming or inadequacy in financial service even if no financial loss occurred (C1.1f3).,C1.1f2 C1.1f3,"Facts do not explicitly enumerate specific complaint categories like unauthorized payment/UPI, credit card disputes, or fraudulent activities.",,yes
C1.4-16,YES,"Minimum wait after complaining to RE is 30 days (1 month) or higher RBI/NPCI/Card Network timeline. By Dec 2026 rule (RB-IOS 2026), file within 90 days thereafter (old RB-IOS 2021: 1 year).",C1.3f2 C1.4f1,,,partly
C1.4-17,YES,"Under RB-IOS 2021 (asked in Q): 1 year after RE reply, or 1 year + 30 days if no reply. Under RB-IOS 2026 (eff. 1 Jul 2026): 90 days after RE reply / expiry of 30-day wait (120 days total).",C1.3f2 C1.4f1,,,yes
C1.4-18,NO,"Facts only mention parallel litigation (court/tribunal/arbitrator), frivolous/vexatious rejection, and non-advocate representative rule.",C1.1f4 C1.4f2 C1.4f5,"Clause 10(2) non-maintainability exclusions: commercial judgment/decision of RE, vendor disputes, grievances against Management/Executives, disputes between Regulated Entities, and employee-employer disputes.",,yes
C1.4-19,PARTLY,Facts cover: Ombudsman tenure 3 yrs (C1.2f2); waiting period 30 d + filing window 90 d under RB-IOS 2026 (old 2021: 1 yr); max award ₹30L consequential + ₹3L harassment (old 2021: ₹20L + ₹1L).,C1.2f2 C1.3f2 C1.3f4 C1.4f1 C1.5f1 C1.5f2,Principal Nodal Officer (PNO) rank (not less than General Manager or equivalent at head office) is missing from facts.,,partly
C1.4-20,YES,"Customer can file via online CMS portal, email crpc@rbi.org.in, or physical mail to CRPC Chandigarh (personally or via non-advocate authorised rep) after 30-day RE wait. By Dec 2026 rule (RB-IOS 2026), filing window is 90 days (old 2021: 1 yr).",C1.2f1 C1.2f4 C1.3f2 C1.4f1 C1.4f2,,,partly
C1.4-21,YES,"By Dec 2026 rule (RB-IOS 2026 eff. 1 Jul 2026): after 30-day RE wait (or higher RBI/NPCI/Card Network timeline), file within 90 days of expiry or last RE reply (old RB-IOS 2021 printed: 1 year).",C1.3f2 C1.4f1,,,partly
C1.4-22,YES,"Under RB-IOS 2021 (asked in Q): 1 year after reply, or 1 year + 30 days if no reply. Under RB-IOS 2026 (eff. 1 Jul 2026): 90 days / 120 days total.",C1.3f2 C1.4f1,,,yes
C1.4-23,YES,"Option B: Within 90 days from expiry of the 30-day RE reply period or from the date of RE's last communication, whichever is later (RB-IOS 2026 eff. 1 Jul 2026).",C1.1f1 C1.3f2 C1.4f1,,,yes
C1.5-25,YES,"Complainant may appeal an Award within 30 days (+30 days extension). RE may appeal only with prior CMD/CEO sanction, and has NO right of appeal against an ex-parte Award passed for failing to furnish documents (Clause 15(1)(a)).",C1.3f5 C1.5f3 C1.5f4 C1.5f7,,,partly
C1.5-26,YES,"Appeal lies within 30 days (extendable by up to 30 days) ONLY against an Award (not Clause 16 rejection), to the Executive Director in-Charge of CEPD (NOT Deputy Governor of RBI, which was BOS 2006).",C1.5f4 C1.5f5 C1.5f6,,,no
C1.5-27,NO,Facts do not state any statutory 3-month deadline for the Ombudsman to pass an Award (Clause 15 only sets 30 days for complainant acceptance and 30 days for RE compliance).,C1.5f3,Whether RB-IOS prescribes a fixed 3-month time limit to pass an Award (no such hard statutory limit appears in Clause 15 of Draft RB-OS 2025 / RB-IOS).,,no
C1.5-28,YES,Option C: No — a Regulated Entity has NO right of appeal against an ex-parte Award issued for non-furnishing of documents/information within prescribed time (Clause 15(1)(a)).,C1.3f3 C1.3f5 C1.5f3,,,yes
C2.1-45,YES,"Composite MSME criteria (1 Apr 2025): Micro ≤ ₹2.5 cr inv / ₹10 cr turnover; Small ≤ ₹25 cr / ₹100 cr; Medium ≤ ₹125 cr / ₹500 cr (old 2020: 1/5, 10/50, 50/250 cr). Exports excluded; same PAN aggregated; pollution control/R&D/safety devices excluded. MSMED (Amendment) Act 2026 (w.e.f. 15 Oct 2026) removes hardcoded slabs from s. 7(1).",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,,,n/a
C2.1-46,YES,"From 1 Apr 2025: Micro ≤ ₹2.5 cr, Small ≤ ₹25 cr, Medium ≤ ₹125 cr (investment in plant & machinery/equipment; excludes pollution control, R&D, industrial safety devices). Old 2020: ₹1 cr / ₹10 cr / ₹50 cr.",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13,,,n/a
C2.1-47,YES,Medium Enterprise turnover limit: ₹500 crore (from 1 Apr 2025). Old 2020 limit was ₹250 crore; printed caption '₹50 crore' is wrong (dropped '2').,C2.1f5,,,no
C2.1-48,YES,"Composite rule: both investment and turnover must stay within the class cap; exceeding either moves the unit up. From 1 Apr 2025: Micro ≤ 2.5/10 cr, Small ≤ 25/100 cr, Medium ≤ 125/500 cr (exports excluded; same PAN aggregated).",C2.1f3 C2.1f4 C2.1f5 C2.1f8 C2.1f12 C2.1f13 C2.6f2,,,n/a
C2.1-49,YES,"From 1 Apr 2025: Micro ≤ ₹10 cr, Small ≤ ₹100 cr, Medium ≤ ₹500 cr turnover (exports excluded). Old 2020: ₹5 cr / ₹50 cr / ₹250 cr.",C2.1f3 C2.1f4 C2.1f5 C2.1f8,,,n/a
C2.3-3,YES,"Chapter II establishes the National Board for MSMEs (NBMSME) at Delhi: 47 members (MSME Minister ex officio Chairperson, MoS Vice-Chairperson, 6 State Ministers, 3 MPs [2 LS, 1 RS], NABARD/SIDBI/IBA heads, RBI ED, 20 association reps incl. ≥3 women & ≥3 micro, Development Commissioner as Member-Secretary w.e.f. 15 Oct 2026); meets quarterly (at least once every 3 months).",C2.2f5 C2.3f1 C2.3f2 C2.3f3 C2.3f4 C2.3f5 C2.3f6 C2.3f7 C2.3f8,,,n/a
C2.4-4,YES,"Secretary, Ministry of MSME is the ex officio Chairperson of the Advisory Committee (NBMSME Member-Secretary is ex officio Member-Secretary).",C2.4f1 C2.4f2,,,yes
C2.7-19,YES,"Chapter V: buyer pays MSE within agreed written date (max 45 days; 15 days appointed day if no agreement); late payment attracts compound interest with monthly rests at 3× RBI bank rate. Note: MSME limits 1/5, 10/50, 50/250 cr were revised from 1 Apr 2025 to 2.5/10, 25/100, 125/500 cr.",C2.1f3 C2.1f4 C2.1f5 C2.2f5 C2.7f1 C2.7f2 C2.7f3 C2.7f4,,,partly
C2.7-20,YES,15 days from acceptance or deemed acceptance (deemed acceptance = actual delivery date if no written objection within 15 days).,C2.1f1 C2.1f7 C2.1f9,,,yes
C2.7-21,YES,Option A: 45 days from day of acceptance or deemed acceptance.,C2.7f1 C2.7f3,,,yes
C2.7-22,YES,Chapter V (ss. 15–25 in MSMED Act structure).,C2.2f5,,,yes
C2.7-23,YES,Option D: Chapter V.,C2.2f5,,,yes
C2.7-24,YES,Chapter V (max 45 days with written agreement; 15 days appointed day without agreement).,C2.2f5 C2.7f1 C2.7f3,,,yes
C2.7-25,NO,"Facts cite MSMED Act s. 23 (disallowing late-payment *interest* as a tax deduction, C2.7f7), NOT the Income-tax Act section deferring deduction of the *principal* payable to micro/small suppliers beyond 15/45 days.",C2.7f7,"Income-tax Act, 2025 s. 37(2)(g) (applicable from Tax Year 2026-27 / 1 Apr 2026) replacing old Income-tax Act, 1961 s. 43B(h): late dues to MSEs beyond s. 15 limit deductible only in the tax year actually paid (excluded from s. 37(3) return-due-date relief).",,partly
C2.9-3,YES,"From 15 Oct 2026 (MSMED Amendment Act 2026), substituted s. 27 decriminalises contraventions into warning-first civil penalties: s. 8/26(2) warning (1st), Rs 1,000-50,000 penalty (2nd+); s. 22 non-disclosure warning (1st), Rs 10,000-50,000 (2nd), Rs 50,000-1,00,000 (3rd+), with 10% hike every 3 yrs. Development Commissioner is Adjudicating Officer under s. 27A (appeal to MSME Secretary in 30d, disposed 60d); s. 28 MM/JMFC tries 3rd+ s. 22 default. Old rule: criminal fines (Rs 1,000/10,000 for s. 8/26; min Rs 10,000 uncapped for s. 22).",C2.9f1 C2.9f2 C2.9f3 C2.9f4 C2.9f5 C2.9f6 C2.9f7 C2.9f8 C2.9f9,,,n/a
C3.1-9,YES,No pre-deposit required before DRT under Sec 17 post-Mardia Chemicals (2004); original 75% deposit under s. 17(2) was struck down under Art 14.,C3.1f1 C3.1f2 C3.1f3 C6.5f2 C6.5f5,,,yes
C3.1-10,YES,Original Section 17(2) of the SARFAESI Act (requiring 75% pre-deposit before DRT) was struck down as ultra vires Art 14 in Mardia Chemicals (2004).,C3.1f1 C3.1f2 C3.1f3 C6.5f5,,,yes
C4.4-1,PARTLY,"C4.4f1-f2 list banking company, corresponding new bank, SBI, subsidiary bank, multi-State co-op bank, and Central Govt notified banks (co-op banks via S.O. 105(E) dt 28.01.2003), but do not expressly state RRB status under SARFAESI.",C4.4f1 C4.4f2,"Facts do not expressly confirm whether RRBs are notified/covered under SARFAESI s. 2(1)(c)(v) (note C11.3f1 covers RRBs under RDB Act 1993, not SARFAESI).",,partly
C4.6-7,YES,"Borrower includes principal debtor, guarantor, third-party mortgagor/pledgor, borrower of ARC after acquisition, and issuer of debt securities.",C4.6f1 C4.6f2,,,yes
C4.9-3,YES,"Two-limb definition post-Act 44 of 2016: (i) non-payment resulting in NPA classification, or (ii) non-payment of SEBI-listed debt securities after 90-day demand notice.",C4.2f1 C4.9f1 C4.9f2 C4.9f3,,,yes
C4.9-4,YES,"Default means non-payment resulting in NPA classification, or non-payment of SEBI-listed debt securities after 90-day demand notice. Printed answer omits the NPA/90-day limbs.",C4.2f1 C4.9f1 C4.9f2 C4.9f3,,,partly
C4.13-2,PARTLY,"Facts define hypothecation (charge on movable property without delivery of possession, incl. floating charge & crystallisation) under SARFAESI but omit the exact clause citation Sec 2(1)(n).",C4.13f1 C4.13f2,"Missing exact statutory citation: Section 2(1)(n) of the SARFAESI Act, 2002.",,yes
C4.15-3,PARTLY,"Facts define originator (owner/seller of financial asset acquired by ARC) and obligor (person liable to originator, s. 2(1)(q)), incl. contrast, but omit the exact clause citation Sec 2(1)(r) for originator.",C4.15f1 C4.15f2 C4.16f1 C4.16f2,"Missing exact statutory citation: Section 2(1)(r) of the SARFAESI Act, 2002 for 'originator'.",,n/a
C4.15-4,YES,The lending bank/FI owning and transferring the financial asset to an ARC is the originator; the paying debtor/borrower is the obligor.,C4.15f1 C4.15f2,,,yes
C4.15-5,PARTLY,"Option B correctly defines originator, but the question mis-cites Section 2(1)(za) (which was omitted by Act 44 of 2016); originator is Section 2(1)(r).",C4.15f1 C4.15f2,Missing exact clause citation Sec 2(1)(r) for originator and note that Sec 2(1)(za) was omitted by Act 44 of 2016.,,partly
C4.20-2,YES,"Securitisation means acquisition of financial assets by an ARC from an originator, raising funds from qualified buyers via security receipts representing undivided interest, or otherwise.",C4.20f1 C4.20f2,,,yes
C4.26-3,YES,"Security Receipts are receipts/securities issued by an ARC to qualified buyers (or RBI-specified non-institutional investors) evidencing undivided right, title, or interest in financial assets.",C4.26f1 C4.26f2 C5.5f2,,,yes
C4.27-5,YES,Sponsor is any person holding not less than 10% of the paid-up equity capital of an ARC (must be fit and proper under RBI guidelines).,C4.27f1 C4.27f2 C4.3f1,,,yes
C4.27-6,YES,Sponsor holds not less than 10% of the paid-up equity capital of an ARC (fit and proper under s. 3(3)(f)).,C4.27f1 C4.27f2 C4.3f1,,,yes
C5.1-21,YES,ARC registration application is submitted to the Reserve Bank of India (RBI) under Section 3.,C4.3f3 C5.1f5,,,yes
C5.1-22,YES,ARC must obtain a certificate of registration from the Reserve Bank of India (RBI) under Section 3.,C4.3f3 C5.1f5,,,yes
C5.1-23,YES,Reserve Bank of India (RBI) issues registration/licence to ARCs under Section 3.,C4.3f3 C5.1f5,,,yes
C5.1-24,YES,"Statements 1 and 2 are correct (prior RBI registration mandatory; acquire NPAs). NOF is Rs 300 cr (not Rs 2,000 cr); banks/FIs incl. notified NBFCs/co-op banks can transfer assets (not only SCBs).",C4.3f3 C5.1f1 C5.1f5 C5.3f2 C4.12f1 C4.4f1,,,yes
C5.1-25,YES,ARC must obtain certificate of registration from Reserve Bank of India (RBI) under Section 3; minimum NOF is Rs 300 crore ongoing.,C4.3f3 C5.1f1 C5.1f5,,,yes
C5.1-26,YES,Registration is from RBI under s. 3. Printed answer's 'Rs 2 crore' net worth is wrong (outdated bare Act s. 3(1)(b)); RBI minimum NOF is Rs 300 crore by 31 March 2026 and ongoing.,C4.3f3 C5.1f1 C5.1f2 C5.1f5,,,no
C6.1-27,YES,"Broad SARFAESI case study covered across C3-C6 facts: s. 13(2) 60d notice, 13(3A) 15d reply, 13(4) measures, 13(7) waterfall, 13(8) redemption, 13(9) 60%, s. 14 30/60d, s. 15 takeover, s. 17 45d DRT, s. 18 30d/50%-25% DRAT, s. 19 compensation.",C6.1f1 C6.1f2 C6.1f3 C6.1f4 C6.1f5 C6.1f6 C6.1f8 C6.1f10 C6.2f3 C6.2f4 C6.3f2 C6.5f1 C6.5f2 C6.6f1 C6.6f2 C6.6f3 C6.7f1 C6.7f2 C6.7f3,,,n/a
C6.1-28,YES,Minimum notice period under Section 13(2) is 60 days to discharge liabilities in full.,C6.1f1 C6.1f3,,,yes
C6.1-29,YES,"Under Section 13(3), the 60-day notice must state (a) amount payable by the borrower and (b) secured assets intended to be enforced.",C6.1f10,,,yes
C6.1-30,YES,"Broad SARFAESI provisions covered across C6.1-C6.7 facts (notice, objections, measures, waterfall, CMM/DM, management takeover, DRT, DRAT, compensation).",C6.1f1 C6.1f2 C6.1f3 C6.1f4 C6.1f5 C6.1f6 C6.1f8 C6.1f10 C6.2f3 C6.2f4 C6.3f2 C6.5f1 C6.5f2 C6.6f1 C6.6f2 C6.6f3 C6.7f1 C6.7f2 C6.7f3,,,n/a
C6.1-31,YES,"Under Section 13(7), recovered proceeds are held in trust and appropriated in strict order: (1) costs, charges & expenses of preservation/enforcement, (2) dues of secured creditor, (3) residue to person entitled thereto (IBC s. 53 applies in liquidation).",C6.1f8 C6.1f7 C6.1f16,,,n/a
C6.3-1,YES,Secured creditor or ARC takes over management and appoints directors/administrator/manager under s. 13(4)(b)-(c) and s. 15. Printed answer 'NCLT' is wrong.,C6.3f2 C6.3f3 C6.3f4 C6.1f12 C5.7f1,,,no
C6.5-10,YES,Borrower files an application before the Debts Recovery Tribunal (DRT) under Section 17(1) against Section 13(4) measures.,C6.5f1 C6.5f2 C6.5f5,,,yes
C6.5-11,YES,45 days from the date measures under Section 13(4) were taken (bank has 30 days to appeal DRT order to DRAT under s. 18).,C6.5f1 C6.5f2 C6.6f2,,,yes
C6.5-12,PARTLY,"C6.5f1-f12 state DRT timeline/jurisdiction/procedure, and C4.25f1 cites s. 31(h) Rs 1 lakh floor, but no fact explicitly states there is NO pecuniary limit for filing a s. 17 DRT application (unlike RDB Act Rs 20 lakh).",C6.5f2 C4.25f1 C11.2f1,Missing explicit statement that SARFAESI Section 17 has NO pecuniary limit (contrast with RDB Act s. 1(4) Rs 20 lakh floor and SARFAESI s. 31(h) Rs 1 lakh enforcement floor).,,yes
C6.5-13,YES,45 days to apply to DRT under s. 17(1); 30 days to appeal DRT order to DRAT under s. 18.,C6.5f1 C6.5f2 C6.6f2,,,yes
C6.5-14,YES,Option B: filed an application before DRT under Section 17(1) of SARFAESI Act.,C6.5f1 C6.5f2,,,yes
C6.5-15,YES,Option C: 45 days from the date measures under Section 13(4) were taken (Section 17(1)).,C6.5f1 C6.5f2,,,yes
C6.6-5,YES,Appeal to DRAT under Section 18(1) must be filed within 30 days from receipt of the DRT order. Printed answer '60 days' is wrong.,C6.6f1 C6.6f2,,,no
C6.6-6,YES,Section 18(1) appeal to DRAT: 30 days from receipt of DRT order with 50% pre-deposit (reducible to not less than 25% for recorded reasons). Printed answer '45 days' is wrong (45d is s. 17 DRT).,C6.6f1 C6.6f2 C6.6f3,,,no
C6.6-7,YES,Appeal to DRAT under Section 18(1) must be filed within 30 days from receipt of DRT order. Printed answer '45 days' is wrong.,C6.6f1 C6.6f2,,,no
C6.6-8,YES,Option B: 30 days from receipt of the DRT order (Section 18(1)).,C6.6f1 C6.6f2,,,yes
C6.7-2,YES,"Under Section 19, apart from return of the secured asset, the borrower or other aggrieved person is entitled to compensation and costs as determined by the Tribunal.",C6.7f1 C6.7f2 C6.7f3,,,yes
C6.7-3,YES,Option B: compensation and costs as determined by the DRT under Section 19 (no statutory cap or fixed percentage).,C6.7f1 C6.7f2 C6.7f3,,,yes
C7.1-15,PARTLY,"CERSAI operates as the Central Registry under s. 20 of the SARFAESI Act, 2002 (a govt company licensed under s. 8 of Companies Act, 2013).",C4.7f1 C7.1f1 C7.1f2,Full expansion of CERSAI (Central Registry of Securitisation Asset Reconstruction and Security Interest of India) is not given in facts.,,n/a
```
