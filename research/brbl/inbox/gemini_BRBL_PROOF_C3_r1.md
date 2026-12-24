# BRBL_PROOF_C3 — Audit Summary & Table 1 (Part 1 of 2)

## Summary

- **Total questions audited**: 249 (`C13.2-1` to `C21.1-33`) against 558 facts (`facts_1.csv` + `facts_2.csv` + `facts_3.csv`).
- **Verdict counts**:
  - **YES**: 184
  - **PARTLY**: 31
  - **NO**: 18
  - **GARBLED**: 16
- **New facts added (Table 2, in `from_gemini_part2.md`)**: 37 deduplicated facts covering every `PARTLY` and `NO` gap, with verbatim quotes from opened `_law/` texts and official government/statutory web pages (or `not opened` where not opened).
- **2026 law updates applied**: IBC Amendment Act (26 May 2026), Bankers' Books Evidence Act 2026 (effective 1 October 2026), Income-tax Act, 2025 & Income-tax Rules, 2026 (effective 1 April 2026), and Consumer Protection (Jurisdiction) Rules, 2021 (G.S.R. 912(E)), with prior figures/sections noted alongside current rules.

### Printed Answers Found Wrong or Outdated (25)

- **C14.2-5**: no (printed 15-day condonation; actual sufficient cause with no fixed cap)
- **C14.2-10**: no (printed Yes, appeal lies to SC; actual no statutory appeal under RDB s.20)
- **C14.4-4**: no (printed HC/SC permission for special cases; actual s.17A(2) gives power to DRAT Chairperson)
- **C15.1-5**: no (printed No, cannot attach joint account; actual s.28(3)(ii)-(iii) allows attaching joint accounts)
- **C15.1-7**: no (printed attributes to SARFAESI; actual CPC s.51)
- **C16.4-9**: no (printed 45 days (30+15); actual 45+15=60 days max u/s 62)
- **C16.5-16**: no (printed 30 days; no direct NCLT->SC appeal: 30+15d to NCLAT, 45+15d to SC)
- **C16.6-5**: no (printed No/150; actual Yes — min(100, 150)=100 <= 120)
- **C16.9-8**: no (printed 60 days extension; actual up to 90 days u/s 12, 330d cap)
- **C16.15-7**: no (printed groups unsecured creditors & Crown debts; actual (d) unsecured FCs beat (e) 2-yr Govt dues)
- **C16.15-10**: no (omits unpaid enforced secured at (e) and pari passu detail at (b))
- **C16.15-11**: no (printed sequential secured->workmen; omits unsecured FC & remaining debts)
- **C16.15-12**: no (teacher confuses SARFAESI s.13(7) with IBC s.53 waterfall)
- **C16.15-13**: no (printed sequential secured->workmen; omits unsecured FC & remaining debts)
- **C17.1-3**: no (printed too narrow; omits arbitration and BNSS police investigation)
- **C17.1-5**: no (printed too narrow; omits arbitration and BNSS police investigation)
- **C17.4-1**: no (question mis-cites s.4; court-order production is old s.6 / 2026 s.9)
- **C18.3-3**: no (printed 30 days confuses Ombudsman Scheme with Lok Adalat)
- **C18.3-4**: no (s.20 requires notice/hearing & conciliation, not summoning legal officer)
- **C19.6-9**: no (minor: printed "Rs 2 crore and above"; Rules say "exceeds Rs 2 crore")
- **C19.7-8**: no (printed B: Rs 1-10 cr, true in bare Act; current 2021 Rules limit is >Rs 50 lakh to Rs 2 crore)
- **C20.5-10**: no (3rd variant printed 30 yrs; actual 12 yrs for sale, 30 yrs for foreclosure)
- **C21.1-23**: no (printed Tax Deducted at Source; actual Tax Deduction and Collection Account Number)
- **C21.1-27**: no (printed completely exempt; true ONLY under New Regime, NOT Old Regime)
- **C21.1-28**: no (printed Income Tax Act 1961; replaced by IT Act 2025 from 1 Apr 2026 and rates set by annual Finance Act)

### Weakest Sub-Topics (Most `NO` + `PARTLY` Gaps)

- **C21.1**: 16 of 24 questions have gaps (10 NO, 6 PARTLY)
- **C14.2**: 5 of 19 questions have gaps (0 NO, 5 PARTLY)
- **C18.2**: 4 of 6 questions have gaps (3 NO, 1 PARTLY)
- **C18.3**: 2 of 2 questions have gaps (2 NO, 0 PARTLY)
- **C14.4**: 2 of 3 questions have gaps (1 NO, 1 PARTLY)
- **C19.2**: 2 of 3 questions have gaps (1 NO, 1 PARTLY)
- **C16.1**: 2 of 7 questions have gaps (0 NO, 2 PARTLY)
- **C18.5**: 2 of 10 questions have gaps (0 NO, 2 PARTLY)

---

## Table 1 — Question Audit (Part 1: Rows 1–125, `C13.2-1` to `C16.15-9`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
C13.2-1,YES,"Chairperson of DRAT having jurisdiction over both DRTs transfers cases under s.17A(2) on application or suo motu, after notice and hearing.",C13.2f1 C13.2f5 C13.2f6,,,yes
C13.2-2,PARTLY,"DRAT Chairperson may transfer cases between DRTs under his own jurisdiction (s.17A(2)) after notice and hearing, enabling consolidation there.",C13.2f6,Explicit rule on consolidating multiple cases across DRTs / bar on cross-DRAT transfers under s.17A(2).,,yes
C14.1-3,YES,"Chennai DRT, since the branch maintaining the outstanding loan account (and partnership firm) is in Chennai (s.19(1)(a)-(b)).",C14.1f4 C14.1f25,,,yes
C14.1-4,YES,"Bank/FI files an original recovery application in DRT where the loan branch, defendant, or cause of action lies (s.19(1)).",C14.1f4 C14.1f9 C14.1f27,,,yes
C14.1-5,GARBLED,,,"Bare recall 'Case study on RDB Act / DRT' with no scenario, question, or numbers.",,not given
C14.1-6,YES,180 days from receipt of application; DRT must try to finish proceedings in two hearings (s.19(24)).,C14.1f3 C14.1f23,,,yes
C14.2-4,YES,30 days from receipt of DRT order (Act 44/2016); no further statutory appeal after DRAT—only HC writ (Art.226/227) or SC SLP (Art.136).,C14.2f1 C14.2f3 C14.2f5,,,yes
C14.2-5,PARTLY,"Ordinary loan suit/OA: 3 years (Limitation Act); DRT to DRAT appeal: 30 days, condonable on sufficient cause (no 15-day cap in RDB s.20).",C14.5f2 C20.5f2 C14.2f1 C14.2f3,"RDB s.20(3) proviso has no 15-day cap on delay condonation (15-day cap is IBC s.61/s.181, not RDB Act).",,no (printed 15-day condonation; actual sufficient cause with no fixed cap)
C14.2-6,YES,3 years for ordinary loans under Limitation Act; 30 days to appeal from DRT to DRAT under RDB Act s.20(3) (post-2016).,C14.5f2 C20.5f2 C14.2f1 C14.2f3,,,yes
C14.2-7,YES,"30 days from receipt of DRT order copy (10 Jan + 30 days = 9 Feb); 50% pre-deposit, reducible to 25%.",C14.2f1 C14.2f2 C14.2f3 C14.3f1,,,yes
C14.2-8,YES,30 days from receipt of order; 50% pre-deposit of debt due (reducible to not less than 25% for written reasons; debtors only).,C14.2f1 C14.2f3 C14.3f1 C14.3f2,,,yes
C14.2-9,YES,30 days from receipt of DRT order copy (proviso substituted by Act 44/2016; delay condonable on sufficient cause).,C14.2f1 C14.2f3,,,yes
C14.2-10,YES,No statutory appeal lies from DRAT to the Supreme Court under RDB Act s.20; only HC writ (Art.226/227) or SLP (Art.136).,C14.2f5 C13.3f1,,,"no (printed Yes, appeal lies to SC; actual no statutory appeal under RDB s.20)"
C14.2-11,YES,Debt Recovery Appellate Tribunal (DRAT) under s.20; no further statutory appeal (only writ to HC / SLP to SC).,C14.2f1 C14.2f2 C14.2f5,,,yes
C14.2-12,YES,30 days from receipt of DRT order; 50% of debt determined by DRT must be deposited (reducible to not less than 25%).,C14.2f1 C14.2f3 C14.3f1,,,yes
C14.2-13,PARTLY,WS 30+15 days; disposal 180 days; DRAT appeal 30 days; pre-deposit 50% (min 25%). Min debt Rs 20 lakh (bare text Rs 10L).,C14.1f1 C14.1f24 C14.1f3 C14.1f23 C14.2f1 C14.2f3 C14.3f1,"No dedicated fact for s.1(4) Rs 10 lakh -> Rs 20 lakh notification threshold (S.O. 4312(E), 6 Sep 2018).",,yes
C14.2-14,YES,30 days from receipt of DRT order copy (Act 44/2016; delay condonable on sufficient cause).,C14.2f1 C14.2f3,,,yes
C14.2-15,YES,30 days from receipt of DRT order copy (Act 44/2016; delay condonable on sufficient cause).,C14.2f1 C14.2f3,,,not given
C14.2-16,PARTLY,"Any aggrieved person may appeal any DRT order under s.20(1), with no statutory pecuniary limit for DRAT appeals.",C14.2f2,Facts do not explicitly state 'no pecuniary limit' for DRAT appellate jurisdiction under s.20(1).,,yes
C14.2-17,YES,30 days from receipt of DRT order copy (Act 44/2016).,C14.2f1 C14.2f3,,,yes
C14.2-18,PARTLY,30 days from receipt of DRT order copy; delay condonable on sufficient cause (no fixed 15-day cap in RDB s.20).,C14.2f3,RDB s.20(3) proviso has no 15-day condonation limit (bare main clause still reads 45 days; proviso is 30 days).,,yes (30 days correct; +15 days in numbers_given is inaccurate for RDB s.20)
C14.2-19,YES,30 days from receipt of DRT order copy to DRAT under RDB Act s.20(3) (post-2016; delay condonable on sufficient cause; RO to DRT is also 30 days u/s 30(1)).,C14.2f1 C14.2f3,,,not given
C14.2-20,YES,30 days from date of receipt of DRT order (Option B; proviso substituted by Act 44/2016).,C14.2f1 C14.2f3,,,yes
C14.2-21,YES,Appeal from DRT goes to DRAT (s.20); no further statutory appeal after DRAT (writ under Art.226/227 or SLP under Art.136).,C14.2f1 C14.2f2 C14.2f5,,,yes
C14.2-22,PARTLY,"After DRAT, no statutory appeal exists; remedy is writ petition under Art.226/227 before HC or SLP under Art.136 before SC.",C14.2f5 C13.3f1,Case name 'Anamika v. DRAT' is missing from facts.,,yes
C14.3-2,YES,50% of debt determined by DRT under s.19 (reducible to not less than 25% for recorded reasons; pre-2016 was 75%).,C14.3f1 C14.3f4,,,yes
C14.3-3,YES,"50% of debt due, reducible by DRAT for recorded reasons to not less than 25% (no full waiver since Act 44/2016).",C14.3f1 C14.3f3,,,yes
C14.3-4,YES,"50% of debt determined by DRT, reducible to not less than 25% for reasons recorded in writing.",C14.3f1 C14.3f3,,,yes
C14.3-5,YES,50% of debt determined by DRT at filing (reducible to not less than 25%; pre-2016 was 75% fully waivable).,C14.3f1 C14.3f4,,,yes
C14.3-6,YES,"50% of debt due, reducible to not less than 25% by DRAT for recorded reasons.",C14.3f1 C14.3f3,,,yes
C14.3-7,YES,"50% of debt due, reducible by DRAT to not less than 25% for recorded reasons.",C14.3f1 C14.3f3,,,yes
C14.3-8,YES,"50% of debt determined by DRT, reducible to not less than 25% for reasons recorded in writing.",C14.3f1 C14.3f4,,,yes
C14.3-9,YES,DRAT may reduce the 50% s.21 pre-deposit to not less than 25% for written reasons; full waiver is barred post-2016.,C14.3f1 C14.3f3,,,not given
C14.3-10,YES,"50% of debt due, reducible to not less than 25% for written reasons.",C14.3f1 C14.3f3,,,yes
C14.3-11,YES,"50% of Rs 20 lakh = Rs 10 lakh (min 25% = Rs 5 lakh). It is a mandatory pre-deposit, not a fee.",C14.3f1 C14.3f4,,,yes
C14.3-12,YES,50% of amount determined by DRT at time of filing (Option C; reducible to not less than 25%).,C14.3f1 C14.3f4,,,yes
C14.3-13,YES,50% of debt due at filing (debtor appeals only; reducible to not less than 25% for recorded reasons).,C14.3f1 C14.3f2 C14.3f3,,,not given
C14.3-14,YES,50% of debt determined by DRT (reducible to not less than 25% for recorded reasons; debtor appeals only).,C14.3f1 C14.3f2,,,yes
C14.3-15,PARTLY,"Under RDB s.21 (Act 44/2016), DRAT appeal pre-deposit is 50% (reducible to 25%); Mardia Chemicals concerned SARFAESI s.17(2).",C14.3f1,Mardia Chemicals (2004) holding (striking down 75% deposit for first-time DRT applications under SARFAESI) is missing from facts.,,yes
C14.4-3,NO,"Proceedings do not restart; under RDB Act s.14, they continue from the stage at which the vacancy is filled.",,RDB Act s.14 continuation rule on vacancy/change of Presiding Officer or Chairperson is missing.,,yes
C14.4-4,YES,DRAT Chairperson transfers cases between DRTs within jurisdiction under s.17A(2) after notice and hearing to both parties.,C13.2f1 C13.2f5 C13.2f6,,C13.2,no (printed HC/SC permission for special cases; actual s.17A(2) gives power to DRAT Chairperson)
C14.4-5,PARTLY,DRAT Chairperson transfers cases between DRTs (s.17A(2)); Central Govt establishes/shifts DRTs by notification (s.3(1)).,C13.2f1 C13.2f6,Central Govt's power to establish/relocate a DRT under RDB Act s.3(1) is missing.,C13.2,yes
C14.5-1,YES,"3 years from cause of action for ordinary loans under Limitation Act, 1963 (Option B; 12 years for mortgage).",C14.5f1 C14.5f2 C20.5f2,,,yes
C15.1-4,YES,"Executes/implements the Recovery Certificate issued by the Presiding Officer via attachment/sale, possession, arrest, or receiver.",C15.1f1 C15.1f2 C15.1f3 C15.2f3,,,yes
C15.1-5,YES,Yes—Recovery Officer can attach a joint account by garnishee notice; joint-holders' shares are presumed equal until proved otherwise.,C15.4f1 C15.4f3,,C15.4,"no (printed No, cannot attach joint account; actual s.28(3)(ii)-(iii) allows attaching joint accounts)"
C15.1-6,YES,Executes the Recovery Certificate issued by the DRT Presiding Officer; cannot amend or question its amount.,C15.1f1 C15.2f3,,,yes
C15.1-7,NO,"Under s.51 & Order XXI Rule 37 CPC, civil prison requires wilful refusal/dishonest neglect despite means to pay (not mere poverty).",,Jolly George Varghese v. Bank of Cochin (1980) ruling under CPC s.51 (not SARFAESI) is missing.,,no (printed attributes to SARFAESI; actual CPC s.51)
C15.2-1,YES,No; only the DRT Presiding Officer can withdraw the Recovery Certificate or correct clerical/arithmetical mistakes.,C15.2f1 C15.2f2 C15.2f4,,,yes
C15.2-2,YES,The Presiding Officer of the DRT issues the Recovery Certificate to the Recovery Officer.,C14.1f20 C15.2f2 C15.2f4,,,yes
C15.2-3,YES,Defendant cannot dispute the RC before the Recovery Officer; only the Presiding Officer can withdraw or correct clerical/arithmetical errors.,C15.2f1 C15.2f2 C15.2f3 C15.2f4,,,yes
C15.2-4,YES,No; the Recovery Officer cannot rectify it—only the DRT Presiding Officer can withdraw or correct clerical/arithmetical mistakes.,C15.2f1 C15.2f2 C15.2f4,,,yes
C15.7-3,YES,Chairperson of the Appellate Tribunal (DRAT) having jurisdiction over those DRTs (s.17A(2)).,C13.2f1 C13.2f6,,C13.2,yes
C15.7-4,YES,By order of the DRAT Chairperson (on application of any party or suo motu) after notice and hearing to the parties (s.17A(2)).,C13.2f5 C13.2f6,,C13.2,not given
C15.7-5,YES,Chairperson of the Debt Recovery Appellate Tribunal (DRAT) having jurisdiction (s.17A(2)).,C13.2f1 C13.2f6,,C13.2,yes
C16.1-5,YES,"A corporate person (company, LLP, etc., excluding FSPs) who owes a debt to any person (s.3(8)).",C16.1f3 C16.1f2,,,yes
C16.1-6,YES,"Debt disbursed against consideration for the time value of money, including principal and interest (s.5(8)).",C16.1f9 C16.5f6,,,yes
C16.1-7,PARTLY,Inability to meet debt obligations as they become due (Option D); IBC s.3(12) triggers on 'default' (non-payment when due).,C16.1f6,General definition of 'insolvency' (inability to pay debts as they fall due) is not explicitly stated alongside s.3(12) 'default'.,,yes
C16.1-8,PARTLY,"Employment dues are operational debt (s.5(21)), while PF/pension/gratuity fund sums are excluded from the liquidation estate (s.36(4)(a)(iii)).",C16.1f11 C16.14f11,Explicit distinction between unpaid employee PF dues as operational debt vs exclusion of PF fund assets from liquidation estate.,,yes
C16.1-9,GARBLED,,,"Bare recall 'IBC 2016 (1-2 questions asked)' with no specific question, section, or figures.",,not given
C16.1-10,GARBLED,,,Bare recall 'Multiple questions asked on Insolvency and Bankruptcy Code (IBC)' with no specific questions.,,not given
C16.1-11,GARBLED,,,Bare recall 'Question on NCLT (National Company Law Tribunal)' with no specific question asked.,,not given
C16.2-3,YES,"Rs 1 crore (Option B), raised from Rs 1 lakh by Central Govt S.O. 1205(E) effective 24 March 2020 (PPIRP stays Rs 10 lakh).",C16.4f1 C16.4f2,,C16.4,yes
C16.2-4,YES,"IBC covers companies, LLPs, notified limited-liability bodies, personal guarantors to CDs, partnerships/proprietorships, and individuals.",C16.2f1,,,yes
C16.2-5,YES,"Minimum default: Rs 1 cr for CIRP (since 24 Mar 2020; bare s.4 Rs 1L), Rs 10L for PPIRP, Rs 1,000 (max Rs 1L) for Part III.",C16.4f1 C16.4f2 C16.2f7,,,yes
C16.3-4,YES,"Information Exchange is not a pillar; the 4 pillars are IBBI, IPs/IPAs, Information Utilities (IUs), and Adjudicating Authorities (NCLT/DRT).",C16.3f1,,,yes
C16.3-5,YES,"The 4 institutional pillars of IBC are IBBI, IPs/IPAs, Information Utilities (IUs), and Adjudicating Authorities (NCLT/DRT).",C16.3f1,,,yes
C16.3-6,YES,"Under ss.213-214, IUs (e.g., NeSL) store, authenticate, and provide financial info in accessible format; FI IU record proves default u/s 7(5).",C16.3f3 C16.3f20 C16.6f4,,,not given
C16.3-7,YES,"IBBI regulates Information Utilities, issues registration certificates (7-day ack), and can suspend/cancel registrations.",C16.3f3 C16.3f14,,,yes
C16.3-8,YES,IBBI regulates IPs/RPs (enrolment with IPA plus IBBI registration mandatory u/s 206) and oversees IPAs as frontline agencies.,C16.3f14 C16.3f18 C16.3f6,,,yes
C16.3-9,YES,"Four pillars of IBC: IBBI, Adjudicating Authority (NCLT/DRT), Information Utilities (IUs), and Insolvency Professionals (IPs/IPAs).",C16.3f1,,,yes
C16.3-10,YES,"IBBI is the statutory regulator (body corporate, NCR HQ, 10 members incl. RBI nominee) overseeing IPAs, IPs, and IUs under IBC.",C16.3f1 C16.3f2 C16.3f14,,,yes
C16.3-11,YES,"IPs, IPAs, IUs, IBBI (and Adjudicating Authority) are IBC pillars; financial and operational creditors are stakeholders, not pillars.",C16.3f1 C16.3f6,,,yes
C16.3-12,PARTLY,NCLT is AA for Part II corporate debtors & personal guarantors (s.60(5) residuary power; 30+15d appeal to NCLAT; s.64 10d extension).,C16.1f8 C16.2f4 C16.3f4 C16.3f8 C16.3f10,"Companies Act 2013 ss.408-409 constitution, s.420(2) 2-yr rectification, s.421(3) 45+45d appeal",,not given
C16.3-13,YES,"Four pillars of IBC: IBBI (regulating IPs, IPAs, IUs), IPs/IPAs, Information Utilities, and Adjudicating Authority (NCLT/DRT).",C16.3f1 C16.3f6,,,yes
C16.3-14,YES,"Four pillars of IBC: IBBI, Adjudicating Authority (NCLT/DRT), Information Utilities, and IPs/IPAs.",C16.3f1 C16.3f6,,,yes
C16.3-15,YES,"Four institutional pillars of IBC: IPs/IPAs, Information Utilities (IUs), IBBI (Board), and Adjudicating Authority (NCLT/DRT).",C16.3f1 C16.3f6,,,yes
C16.3-16,YES,IBBI is the statutory regulator of Insolvency/Resolution Professionals under s.196; dual IPA+IBBI registration required u/s 206.,C16.3f14 C16.3f18 C16.3f6,,,yes
C16.3-17,YES,NCLT adjudicates companies/LLPs (and personal guarantors u/s 60); DRT adjudicates individuals and partnership firms (s.179).,C16.1f8 C16.2f4 C16.2f11,,,yes
C16.4-6,PARTLY,"After 10-day s.8 demand notice with no payment/dispute, OC files s.9; NCLT has 14d (7d to cure defects); IRP proposal optional.",C16.4f4 C16.4f5 C16.11f5,"s.9(3) mandatory filing attachments (invoice, no-dispute affidavit, bank cert/IU record) and Mobilox test for pre-existing dispute",,not given
C16.4-7,YES,Default of Rs 1.2 cr (>= Rs 1 cr threshold) by company XYZ Ltd is adjudicated by NCLT (Part II Adjudicating Authority).,C16.1f8 C16.2f4 C16.4f1,,,yes
C16.4-8,YES,"CIRP may be initiated by a financial creditor (s.7), an operational creditor (s.9), or the corporate debtor/applicant itself (s.10).",C16.4f3,,,yes
C16.4-9,YES,"Appeal from NCLAT to Supreme Court lies only on a question of law within 45 days, extendable by up to 15 days (max 60 days) u/s 62.",C16.3f5,,C16.3,no (printed 45 days (30+15); actual 45+15=60 days max u/s 62)
C16.5-12,YES,"Appeal against an NCLT order lies to NCLAT within 30 days, extendable by at most 15 days on sufficient cause (max 45 days) u/s 61.",C16.3f4,,C16.3,yes
C16.5-13,YES,"CIRP applies for default >= Rs 1 cr (s.4, since 24 Mar 2020); CoC needs 66% voting share for resolution plan/extension/RP change.",C16.4f1 C16.5f2 C16.12f2,,,yes
C16.5-14,GARBLED,,,"No specific topic, scenario, or sub-question recorded ('Case study questions asked on IBC.').",,not given
C16.5-15,YES,Minimum default to initiate CIRP under IBC s.4 is Rs 1 crore (raised from Rs 1 lakh w.e.f. 24 Mar 2020).,C16.4f1 C16.4f2,,C16.4,yes
C16.5-16,YES,"No direct NCLT-to-SC appeal under IBC: NCLT to NCLAT is 30+15 days (s.61); NCLAT to SC is 45+15 days (s.62, question of law only).",C16.3f4 C16.3f5,,C16.3,"no (printed 30 days; no direct NCLT->SC appeal: 30+15d to NCLAT, 45+15d to SC)"
C16.5-17,YES,Minimum default amount to initiate CIRP under IBC s.4 is Rs 1 crore (effective 24 Mar 2020; principal + interest count).,C16.4f1 C16.4f2 C16.5f6,,C16.4,yes
C16.5-18,YES,"The two stages under IBC Part II are Corporate Insolvency Resolution Process (CIRP) and, if resolution fails, Liquidation.",C16.1f8 C16.9f1 C16.14f1,,,yes
C16.5-19,YES,"Financial creditor (s.7), operational creditor (s.9), and corporate debtor (s.10) can initiate CIRP; owner/shareholder cannot.",C16.4f3 C16.8f1 C16.8f2,,C16.4,yes
C16.5-20,YES,"Appeal from NCLAT to Supreme Court under IBC s.62 must be filed within 45 days (+ up to 15 days condonable, question of law only).",C16.3f5,,C16.3,yes
C16.5-21,YES,Maximum time limit to appeal an NCLT order to NCLAT u/s 61 is 45 days (30 days + up to 15 days condonable extension).,C16.3f4,,C16.3,yes
C16.5-22,YES,Appeal against an NCLT order to NCLAT u/s 61 must be filed within 30 days (condonable by at most 15 days; max 45 days).,C16.3f4,,C16.3,yes
C16.6-3,YES,Minimum default to initiate CIRP is Rs 1 crore (effective 24 Mar 2020; raised from bare s.4 Rs 1 lakh).,C16.4f1 C16.4f2,,C16.4,yes
C16.6-4,YES,"All of the above: financial creditor (s.7), operational creditor (s.9), and corporate debtor (s.10) can initiate CIRP.",C16.4f3,,C16.4,yes
C16.6-5,YES,"Yes, valid: s.7(1) proviso requires min(100, 10% of 1,500=150) = 100 allottees; 120 homebuyers >= 100.",C16.6f1,,,"no (printed No/150; actual Yes — min(100, 150)=100 <= 120)"
C16.6-6,YES,"FC, OC, or CD can initiate CIRP; timeline is 180 days, extendable once by up to 90 days (66% CoC), max 330 days overall.",C16.4f3 C16.9f1,,,yes
C16.6-7,GARBLED,,,"No actual question asked; missing default amount, creditor type, and dispute status.",,not given
C16.6-8,YES,"Only FC (s.7), OC (s.9), and CD (s.10) can initiate CIRP; anyone else (or s.11-barred entities) cannot.",C16.4f3 C16.8f1 C16.8f2,,C16.4,yes
C16.8-1,YES,"None of the above: CD in CIRP, CD under liquidation order, and FC of CD in PPIRP are all barred from applying u/s 11.",C16.8f1 C16.8f2,,,yes
C16.8-2,YES,"Section 11 lists persons not entitled to apply for CIRP (CD in CIRP/PPIRP, 12-mo cooling-off, liquidation order; CD can still sue debtors).",C16.8f1 C16.8f2 C16.8f3,,,yes
C16.9-4,YES,66% CoC voting share is required to extend CIRP beyond 180 days by up to 90 days (overall cap 330 days; was 75% pre-2018).,C16.9f1,,,yes
C16.9-5,YES,Maximum overall extended time limit for CIRP (including extension and litigation) under s.12 proviso is 330 days.,C16.9f1,,,yes
C16.9-6,YES,"CIRP timeline: 180 days initial, extendable once by up to 90 days (66% CoC vote), max 330 days overall incl. litigation.",C16.9f1,,,yes
C16.9-7,YES,90% CoC voting share u/s 12A (26 May 2026: barred before CoC constitution & after 1st EoI/plan invite; AA decides in 30d).,C16.9f2 C16.9f4,,,yes
C16.9-8,YES,"CIRP: 180 days initial + up to 90 days extension (66% CoC vote), with an overall cap of 330 days u/s 12.",C16.9f1,,,"no (printed 60 days extension; actual up to 90 days u/s 12, 330d cap)"
C16.9-9,YES,Overall maximum outer time limit for completion of CIRP (including extensions and legal proceedings) is 330 days.,C16.9f1,,,yes
C16.9-10,YES,Appeal from NCLAT to Supreme Court u/s 62 must be filed within 45 days (extendable by up to 15 days; question of law only).,C16.3f5,,C16.3,yes
C16.9-11,YES,NCLT handles companies/LLPs; DRT handles individuals/partnerships; NCLT-to-NCLAT appeal is 30 days (+15 days extendable).,C16.1f8 C16.2f11 C16.3f4,,C16.3,yes
C16.9-12,YES,66% CoC voting share is required to instruct RP to seek a one-time CIRP extension of up to 90 days beyond 180 days.,C16.9f1,,,yes
C16.9-13,YES,"CIRP: 180+90, max 330 days (s.12); PPIRP: 120 days (s.54D); Part III individual IRP moratorium: 180 days (s.101).",C16.9f1 C16.4f9 C16.2f10,,,not given
C16.9-14,YES,Maximum CIRP timeline is 330 days (180 days initial + up to 90 days extension on 66% CoC vote + litigation).,C16.9f1,,,yes
C16.11-1,YES,"IRP manages CD, verifies/collates claims (2026: value too), constitutes CoC, takes custody; cannot file liquidation application.",C16.11f3 C16.11f4 C16.11f6,,,yes
C16.12-8,YES,"66% CoC voting share is needed to appoint/replace RP, extend CIRP, approve resolution plan, or take s.28 actions (51% routine).",C16.12f2 C16.13f1 C16.9f1,,,yes
C16.12-9,YES,"CoC = all unrelated FCs (or 18 largest OCs + 2 reps if no unrelated FC); 51% routine, 66% key/plan/extension, 90% s.12A.",C16.12f1 C16.12f2 C16.12f5,,,yes
C16.12-10,YES,"At the 1st CoC meeting (within 7 days of constitution), 66% CoC voting share is needed to appoint/continue or replace IRP as RP (s.22).",C16.13f1 C16.13f2 C16.13f3,,C16.13,yes
C16.12-11,YES,Minimum 66% CoC voting share is required to approve a resolution plan under IBC (reduced from 75% in 2018).,C16.5f2 C16.12f2,,,yes
C16.13-3,PARTLY,"Facts cover s.29A, 66% CoC vote, 2026 30d NCLT clock, clean slate u/s 31(6), asset-wise plans, and dissenting FC floor.",C16.5f1 C16.5f2 C16.5f3 C16.5f5 C16.5f12 C16.5f14 C16.5f15 C16.1f16,"5 specific sub-questions unrecorded; s.30(2)(c)-(f) mandatory plan contents (post-approval management, supervision, law compliance)",,not given
C16.14-2,YES,"On non-approval/rejection, NCLT orders liquidation and appoints liquidator (since 26 May 2026, RP is barred u/s 34(4) from becoming liquidator).",C16.14f1 C16.14f3 C16.14f10,,,yes
C16.14-3,PARTLY,"Facts cover liquidation order, moratorium, claims omission (2026), excluded estate assets (s.36(4)), and s.52 security option.",C16.14f1 C16.14f5 C16.14f11,"s.35(1)(f) liquidator sale modes (public auction, private contract, parcels) and bar on selling to s.29A-ineligible buyers",,not given
C16.15-5,YES,s.53: (a) CIRP/liq costs; (b) 24m workmen+relinq secured; (c) 12m employees; (d) unsecured FCs; (e) 2yr Govt+unpaid sec; (f) others; (g) pref; (h) equity.,C16.15f1 C16.15f2 C16.15f3 C16.15f4 C16.15f5,,,not given
C16.15-6,YES,"s.53 waterfall covers 8 tiers (pari passu within class, pro-rata liq fees); 2026 Act keeps Govt dues at (e), overruling Rainbow Papers.",C16.15f1 C16.15f2 C16.15f3 C16.15f4 C16.15f5,,,not given
C16.15-7,YES,Full 8-tier waterfall: (d) unsecured FCs rank strictly BEFORE (e) 2-yr Govt/Crown dues + unpaid enforced secured balance.,C16.15f1 C16.15f2 C16.15f3 C16.15f4 C16.15f5,,,no (printed groups unsecured creditors & Crown debts; actual (d) unsecured FCs beat (e) 2-yr Govt dues)
C16.15-8,YES,"Strict 8-tier s.53 waterfall starts with (a) CIRP/liq costs, (b) 24m workmen dues + relinquished secured (value cap w.e.f. 26 May 2026).",C16.15f1 C16.15f2 C16.15f3 C16.15f4 C16.15f5,,,yes
C16.15-9,YES,Option B: CIRP costs and liquidation costs rank first under s.53(1)(a) IBC.,C16.15f1 C16.15f2,,,yes
```

