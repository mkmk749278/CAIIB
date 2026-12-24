# BRBL_PROOF_B3 — Audit Summary, Table 1 & Table 2 (All 98 Questions)

## Summary

- **Total questions audited**: 98 (`B1.1-10` to `B7.5-8`) against 488 facts (`facts_1.csv` + `facts_2.csv` + `facts_3.csv`).
- **Verdict counts**:
  - **YES**: 86
  - **PARTLY**: 5
  - **NO**: 2
  - **GARBLED**: 5
- **New facts added (Table 2)**: 10 deduplicated facts covering every `PARTLY` and `NO` gap, with verbatim quotes from opened `_law/` texts and official web pages (or `not opened` where not opened).

### Printed Answers Found Wrong or Outdated (10)

- **B1.3-11**: no (printed conflates with suspicious transaction and cites Rs 10 lakh; s.12AA covers high-value/prescribed EDD transactions)
- **B1.7-22**: no (printed "Rs 10 lakh or more"; actual Rule 3 is strictly "exceeding Rs 10 lakh")
- **B1.7-23**: no (printed 3 years; actual 5 years from transaction date)
- **B1.10-15**: no (printed STR "within 7 days"; removed 17 Oct 2023 by G.S.R. 745(E) — now "promptly")
- **B1.10-16**: no (printed "Rs 10 lakh and above"; actual Rule 3(1)(A) is strictly "exceeding Rs 10 lakh")
- **B2.2-32**: no (printed S3 false/S4 true; under B2.2f11 a holder/payee can also strike out "or bearer" to convert to order, though only drawer can convert order to bearer)
- **B2.4-88**: no (printed Statements 1 and 3; actual Statement 1 only)
- **B2.4-93**: no (printed date of dishonour; actual 30 days from receipt of bank return memo)
- **B2.5-11**: no (printed drawer only; actual either drawer or holder for bearer to order)
- **B6.5-12**: no (printed Pledge; actual Assignment / Banker's General Lien / Right of Set-off)

### Weakest Sub-Topics (Most `NO` + `PARTLY` Gaps)

- **B2.2**: 2 of 5 questions have gaps (1 NO, 1 PARTLY)
- **B6.3**: 1 of 2 questions have gaps (1 NO, 0 PARTLY)
- **B2.4**: 1 of 20 questions have gaps (0 NO, 1 PARTLY)
- **B3.2**: 1 of 3 questions have gaps (0 NO, 1 PARTLY)
- **B5.1**: 1 of 2 questions have gaps (0 NO, 1 PARTLY)
- **B6.4**: 1 of 1 questions have gaps (0 NO, 1 PARTLY)

---

## Table 1 — Question Audit (All 98 Rows, `B1.1-10` to `B7.5-8`)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
B1.1-10,YES,"Under PMLA s. 12AA Explanation, high-value (not low-value) import or remittance transactions are specified transactions.",B1.5f7,,B1.5,yes
B1.2-17,YES,"Rigorous imprisonment of 3 to 7 years plus unlimited fine; up to 10 years if the scheduled offence is under the NDPS Act (Para 2, Part A).",B1.2f1 B1.2f2,,,yes
B1.2-18,YES,"Under PMLA s. 4, rigorous imprisonment is 3 to 7 years plus fine (extended up to 10 years for NDPS Act offences under Para 2, Part A).",B1.2f1 B1.2f2,,,yes
B1.3-10,YES,"Under s. 13(2)(d), FIU-IND may impose Rs 10,000 to Rs 1 lakh per failure (Rs 60,000 to Rs 6 lakh total across 6 failures).",B1.3f7,,,yes
B1.3-11,YES,"Under s. 12AA Explanation, specified transactions cover cash/forex above prescribed limits, high-value imports/remittances, or other notified ML/TF-risk transactions (distinct from STRs under Rule 2(1)(g)).",B1.5f7 B1.5f1 B1.5f2 B1.5f3 B1.5f4 B1.5f5,,B1.5,no (printed conflates with suspicious transaction and cites Rs 10 lakh; s.12AA covers high-value/prescribed EDD transactions)
B1.3-12,YES,"Chapter IV of PMLA, 2002 deals with obligations of banking companies, financial institutions, and intermediaries.",B1.3f22 B1.3f19 B1.4f1,,,yes
B1.3-13,YES,"Chapter IV (4th chapter) of PMLA, 2002 deals with obligations of banking companies.",B1.3f22 B1.3f19 B1.4f1,,,yes
B1.3-14,YES,"Chapter IV of PMLA, 2002 deals with obligations of banking companies.",B1.3f22 B1.3f19 B1.4f1,,,yes
B1.3-15,YES,"PMLA s. 13(2)(d) prescribes no separate daily rate (Rs 10,000 to Rs 1 lakh per failure); however, PML Rule 8(4) treats each day of reporting/rectification delay as a separate violation (60 days = Rs 6 lakh to Rs 60 lakh).",B1.3f7 B1.10f4,,,yes
B1.3-16,YES,"Director (FIU-IND) may impose Rs 10,000 to Rs 1 lakh per failure on the reporting entity, its Designated Director, or employees, plus issue warnings or compliance directions (s. 13(2)).",B1.3f7 B1.3f20 B1.4f4,,,yes
B1.7-22,YES,"Under Rule 3, banks must record cash transactions exceeding Rs 10 lakh (single or integrally connected monthly series) and NPO receipts exceeding Rs 10 lakh.",B1.7f1 B1.7f2 B1.7f3,,,"no (printed ""Rs 10 lakh or more""; actual Rule 3 is strictly ""exceeding Rs 10 lakh"")"
B1.7-23,YES,Transaction records must be maintained for 5 years from the date of transaction under PMLA s. 12(3) (reduced from 10 years w.e.f. 15 Feb 2013).,B1.9f2 B1.12f1,,B1.9,no (printed 3 years; actual 5 years from transaction date)
B1.7-24,YES,"5 years from the date of transaction for both domestic and foreign transactions (cut from 10 years by PMLA Amendment Act, 2012, eff. 15 Feb 2013).",B1.9f2,,B1.9,yes
B1.7-25,YES,"Above Rs 10 lakh (or foreign currency equivalent); strictly exceeding Rs 10 lakh (exact Rs 10,00,000 is excluded unless integrally connected).",B1.7f1,,,yes
B1.7-26,YES,5 years from the date of transaction under PMLA s. 12(1)(a)/(3).,B1.9f2,,B1.9,yes
B1.7-27,YES,"Neither statement is correct: transaction records are kept 5 years (not 10) from transaction date, and identity records 5 years after account closure/end of relationship.",B1.9f2 B1.12f1,,B1.9,yes
B1.7-28,YES,"5 years from the date of transaction under PMLA (as amended 2012, eff. 15 Feb 2013).",B1.9f2,,B1.9,yes
B1.7-29,YES,"Strictly exceeding Rs 10 lakh (or foreign currency equivalent) under Rule 3 of PML (Maintenance of Records) Rules, 2005.",B1.7f1,,,yes
B1.7-30,YES,"5 years from transaction date for transaction records, and 5 years after closure/end of relationship for identity records.",B1.9f2 B1.12f1,,B1.9,yes
B1.7-31,YES,"At least 5 years from the date of transaction under PMLA, 2002.",B1.9f2,,B1.9,yes
B1.10-13,YES,Freezing/restricting an account merely because an STR is filed is incorrect — it risks tipping off the customer in breach of Rule 8(6).,B1.10f4 B1.10f5 B1.7f5,,,yes
B1.10-14,YES,"Deposits total Rs 3.8 + 3.5 + 3.2 = Rs 10.5 lakh (> Rs 10 lakh), so the bank must file a CTR by the 15th day of the succeeding month.",B1.7f2 B1.10f1,,,yes
B1.10-15,YES,CTR/CBWTR (>Rs 5 lakh) due 15th of succeeding month; immovable property (>=Rs 50 lakh) due quarterly by 15th of following month; STR due promptly (old 7-working-day limit removed 17 Oct 2023 by G.S.R. 745(E)).,B1.10f1 B1.10f2 B1.10f3 B1.7f6 B1.7f7,,,"no (printed STR ""within 7 days""; removed 17 Oct 2023 by G.S.R. 745(E) — now ""promptly"")"
B1.10-16,YES,Cash transactions strictly exceeding Rs 10 lakh (or foreign currency equivalent) must be reported in a CTR.,B1.7f1,,,"no (printed ""Rs 10 lakh and above""; actual Rule 3(1)(A) is strictly ""exceeding Rs 10 lakh"")"
B1.11-1,YES,"Statements 1, 3, and 4 are correct: company >10%, unincorporated association >15%, trust 10% or more; partnership firm was cut from >15% to >10% (4 Sep 2023).",B1.11f3 B1.11f4 B1.11f5 B1.11f6,,,yes
B2.1-24,GARBLED,Cannot answer because the question recall has no stem or options.,,Unclear recall with no question stem or options (caption unclear); ambiguous between tort of conversion (s. 131) and converting bearer/order cheque.,B2.7,not given
B2.2-29,YES,An allonge is an annexed slip of paper attached to a negotiable instrument for additional endorsements under NI Act s. 15.,B2.1f4,,B2.1,yes
B2.2-30,PARTLY,Amount in words prevails (s. 18) and neither order/bearer stated is an order cheque (s. 13); banking practice treats both order+bearer present as bearer and returns undated cheques.,B2.1f15 B2.1f2,"Rule that a cheque showing both ""order"" and ""bearer"" (neither struck out) is treated as a bearer cheque, and rule that an undated cheque is returned unpaid by the paying bank.",,yes
B2.2-31,NO,"Statement 1 only: a post-dated cheque is not payable before its date (drawer may stop payment before that date), and a stale cheque can be revalidated any number of times by the drawer.",,Post-dated cheque rules (not payable before its date; drawer may stop payment before that date) and stale cheque revalidation rule (drawer may revalidate any number of times with full signature).,,yes
B2.2-32,YES,"Bearer cheque is payable to bearer/less secure and negotiable by delivery; order cheque requires indorsement; either drawer or holder may strike out ""or bearer"" to make it order, but only drawer can convert order to bearer.",B2.2f11 B2.1f7 B2.1f2 B2.4f32,,,"no (printed S3 false/S4 true; under B2.2f11 a holder/payee can also strike out ""or bearer"" to convert to order, though only drawer can convert order to bearer)"
B2.2-33,GARBLED,Cannot answer because this is a bare topic label with no case facts or question.,,"Bare topic recall with no case facts, figures, or question asked; cannot determine which bill/note/cheque rule is tested.",,not given
B2.3-7,YES,"The three main parties to a cheque are Drawer, Drawee (specified banker), and Payee.",B2.3f3,,,yes
B2.3-8,YES,"Under NI Act s. 31, a bank wrongfully dishonouring a cheque is liable to compensate only the drawer (customer), not the payee.",B2.3f2,,,yes
B2.3-9,YES,"Notice on day 28 (<=30) is valid; after 15 days unpaid, complaint on day 35 (>1 month/31 days max) is late and survives only if the court condones delay on sufficient cause.",B2.4f5 B2.4f6 B2.4f7,,B2.4,yes
B2.3-10,YES,On Rs 18 lakh cheque: max fine under s. 138 is 2x = Rs 36 lakh; max interim compensation under s. 143A is 20% = Rs 3.6 lakh.,B2.4f4 B2.4f9,,B2.4,yes
B2.3-11,YES,Statements 1 and 3 only: offences are compoundable (s. 147) and return memo is prima facie proof (s. 146); Govt/SFC nominee directors are exempt (s. 141) and lack of reason to believe is no defence (s. 140).,B2.4f24 B2.4f21 B2.4f20,,B2.4,yes
B2.3-12,YES,"Under s. 148, the appellate court may order deposit of at least 20% of the fine/compensation awarded: 20% of Rs 24 lakh = Rs 4,80,000 (not 20% of the Rs 15 lakh cheque).",B2.4f11,,B2.4,yes
B2.3-13,YES,"Drawer gets 15 days (not 30 days) from receipt of demand notice to pay under s. 138; notice is 30 days, jurisdiction is payee collection branch, and legally enforceable debt is required.",B2.4f5 B2.4f6 B2.4f8 B2.4f13,,B2.4,yes
B2.4-77,YES,"Under NI Act s. 26, a minor may negotiate/present a cheque binding all other parties and give a valid discharge as payee, though banks apply enhanced KYC/AML scrutiny to large sums (e.g., Rs 5 crore).",B2.4f30 B2.1f16,,,not given
B2.4-78,YES,"CTS truncates physical cheques into electronic images (s. 6 Expl II); continuous clearing Phase 1 live from 4 Oct 2025 (9 AM-3 PM present, 9 AM-7 PM confirm, Phase 2 T+3 hrs postponed Dec 2025); no alterations except date validation; 10-yr physical retention.",B2.2f14 B2.4f15 B2.4f25 B2.4f26 B2.4f27 B2.4f33 B2.6f2 B2.6f4 B2.7f9,,,not given
B2.4-79,YES,"Paying banker protection under s. 85 applies strictly when payment is made in due course (good faith, without negligence, apparent tenor, person in possession).",B2.4f1 B2.4f2 B2.2f4 B2.7f1,,,yes
B2.4-80,YES,"Statements 1 and 3 only: interim compensation is up to 20% (s. 143A), payable within 60 days (+30 days extension = 90 max), and ordered when drawer pleads not guilty.",B2.4f9 B2.4f10 B2.4f29,,,yes
B2.4-81,YES,"NI Act s. 138 covers dishonour of a cheque for insufficiency of funds or exceeding arrangement with the bank (30-day notice, 15-day payment window).",B2.4f4 B2.4f5 B2.4f6,,,yes
B2.4-82,YES,Maximum interim compensation under s. 143A is 20% of the cheque amount.,B2.4f9,,,yes
B2.4-83,YES,Section 143A of the NI Act empowers the trial court to order interim compensation up to 20% of the cheque amount.,B2.4f9 B2.4f29,,,yes
B2.4-84,YES,"Under NI Act s. 31, the bank is liable to compensate the drawer (Mr Akash Mehra) for loss or damage caused by wrongful dishonour.",B2.3f2,,B2.3,yes
B2.4-85,PARTLY,"Bank can pursue both a criminal complaint under NI Act s. 138 (if legally enforceable debt, e.g. revived under ICA s. 25(3)) and recovery before DRT since Rs 22 lakh >= Rs 20 lakh.",B2.4f4 B2.4f5 B2.4f13,"DRT pecuniary jurisdiction threshold (Rs 20 lakh and above under RDB Act, 1993), parallel availability of civil/DRT recovery alongside s. 138 criminal remedy, and Limitation Act s. 19 effect of EMI part-payment extending the 3-year limitation period.",,yes
B2.4-86,YES,"Statements 1 and 3 only: paying banker is protected for forged payee endorsement (s. 85(1)) and non-apparent material alteration (s. 89), but never for forged drawer signature or crossed cheque paid in cash over counter (s. 129).",B2.4f1 B2.4f12 B2.6f1,,,yes
B2.4-87,YES,"Section 131 is the odd one out because it protects the collecting banker, whereas ss. 85(1), 89, and 128 protect the paying banker.",B2.7f1 B2.7f8 B2.4f1 B2.6f1 B2.4f18,,,yes
B2.4-88,YES,"Under NI Act s. 143A, interim compensation is up to 20% of cheque amount, payable within 60 days (+30 days extension max), and applies when the drawer pleads NOT guilty (or upon framing of charge). Only statement 1 is true.",B2.4f9 B2.4f10 B2.4f29,,,no (printed Statements 1 and 3; actual Statement 1 only)
B2.4-89,GARBLED,Cannot be answered as stated because no case facts question or figures are recorded.,,"Bare recall with no case facts, question, or numbers",,not given
B2.4-90,YES,"Up to 20% of the cheque amount payable within 60 days of the court order, extendable by up to 30 days on sufficient cause (NI Act s. 143A).",B2.4f9 B2.4f10 B2.4f29,,,yes
B2.4-91,YES,"Section 138 criminalises dishonour of a cheque for insufficiency of funds or exceeding arrangement, provided it was drawn for a legally enforceable debt or liability.",B2.4f4 B2.4f13,,,yes
B2.4-92,YES,"Under RBI instructions, cheques must be presented within 3 months from the date of the instrument (overriding the older 6-month text in s. 138 proviso (a)).",B2.2f5,,,yes
B2.4-93,YES,"Under NI Act s. 138(b), the payee or HDC must send a written demand notice within 30 days of receiving the bank's return memo (not the date of dishonour itself).",B2.4f5,,,no (printed date of dishonour; actual 30 days from receipt of bank return memo)
B2.4-94,YES,"Yes. Notice received 12 Jan 2025; 15-day payment period ends 27 Jan 2025; cause of action arises 28 Jan 2025; 1-month limitation expires 28 Feb 2025, so 5 Feb 2025 (day 9) is within time.",B2.4f6 B2.4f7,,,yes
B2.4-95,YES,"Imprisonment up to 2 years, or fine up to twice the cheque amount, or both (NI Act s. 138).",B2.4f4,,,yes
B2.4-96,YES,30 days from receiving bank's return memo; drawer then gets 15 days from receipt of notice to pay (NI Act s. 138(b)-(c)).,B2.4f5 B2.4f6,,,yes
B2.5-11,YES,Either the drawer or a holder may convert a bearer cheque into an order cheque by striking out 'or bearer' (s. 85(2) still protects the paying bank). Only the drawer can convert order to bearer with full signature.,B2.2f11,,B2.2,no (printed drawer only; actual either drawer or holder for bearer to order)
B2.5-12,YES,"Different inks alone do not invalidate a cheque under CTS/NI Act unless tampering or unauthorized addition occurred. If '5,000' was added later without consent, it is a material alteration void under s. 87 and rejected under CTS-2010.",B2.5f1 B2.5f7 B2.4f27 B2.4f33,,,yes
B2.5-13,YES,Crossing an uncrossed cheque (or strengthening a crossing) is statutorily authorised under NI Act s. 125 and is NOT a material alteration.,B2.5f5,,,yes
B2.7-16,YES,"Both A and R are true, and R correctly explains A. Crediting an account-payee cheque to a third party without enquiry constitutes negligence and forfeits s. 131 protection.",B2.7f1 B2.7f4 B2.4f34,,,yes
B3.1-29,YES,"Taking a loan is a capital account transaction because it alters cross-border assets or liabilities; buying goods, dividends, and services are current account transactions.",B3.1f3 B3.1f4,,,yes
B3.1-30,YES,"Capital account transactions alter assets/liabilities (incl. contingent liabilities) outside India for residents or in India for non-residents; current account transactions are residual and do not (e.g., travel, education).",B3.1f3 B3.1f4,,,yes
B3.1-31,YES,"Both statements are correct under FEMA s. 2(v): leaving India to take employment abroad makes an individual PROI regardless of 200 days' prior stay, and an overseas branch owned/controlled by a PRI is treated as PRI.",B3.1f5 B3.1f11,,,yes
B3.1-32,YES,Borrowing funds from a foreign lender alters cross-border liabilities and is a capital account transaction under FEMA s. 2(e).,B3.1f3 B3.1f4,,,yes
B3.2-20,YES,"Remittance for medical treatment is the odd one out because it is a current account transaction; guarantees, foreign currency borrowing, and buying immovable property abroad are capital account transactions.",B3.1f3 B3.1f4 B3.2f8,,,yes
B3.2-21,PARTLY,"Statements 1, 2, 3, and 5 are correct: buying property abroad is a capital account transaction permissible under LRS up to USD 250,000/FY without prior RBI approval, prohibited in FATF non-cooperative jurisdictions, subject to FEMA guidelines.",B3.1f3 B3.2f2 B3.2f8,Missing LRS prohibition on capital account remittances to FATF 'non-cooperative countries and territories',,yes
B3.2-22,YES,"Remitting money abroad to buy immovable property alters foreign assets and is a capital account transaction under FEMA, 1999.",B3.1f3 B3.1f4,,,yes
B3.3-8,YES,"Section 10 of FEMA, 1999 empowers RBI to authorise any person to deal in foreign exchange or foreign securities as an Authorised Person.",B3.1f2 B3.3f1 B3.3f6,,,yes
B3.5-34,YES,"Under FEMA s. 13(1), max penalty for a quantifiable contravention of Rs 10 lakh is 3x = Rs 30 lakh.",B3.4f1,,B3.4,yes
B3.5-35,YES,"Under FEMA s. 13(1), a continuing contravention attracts further penalty up to Rs 5,000 for every day after the first day.",B3.4f1,,B3.4,yes
B3.5-36,YES,Special Director (Appeals) appeal = 45 days; High Court appeal (question of law) = 60 days; compounding payment = 15 days; compounding disposal = 180 days.,B3.5f4 B3.5f6 B3.4f6 B3.4f2,,,yes
B3.5-37,YES,"Statements 1, 3, and 4 are correct: ED compounds s. 3(a) while RBI compounds others; 3-year repeat bar applies; fee is Rs 10,000 + GST (2024 Rules). Statement 2 is false because s. 37A cases cannot be compounded.",B3.4f2 B3.4f3 B3.4f6 B3.4f8,,B3.4,yes
B3.5-38,YES,"Up to 3x the sum involved if quantifiable; up to Rs 2 lakh if non-quantifiable; up to Rs 5,000/day for continuing contravention (FEMA s. 13(1)).",B3.4f1,,B3.4,yes
B4.4-3,YES,"Under PSS Act s. 23, RBI-approved gross (e.g., RTGS, settled one by one) and netting (e.g., NEFT/CTS/UPI) procedures are final and irrevocable, overriding BR Act, Companies Act, and IBC.",B4.4f1 B4.4f3,,,not given
B5.1-15,YES,"A mortgage is the transfer of an interest in specific immoveable property for securing payment of money advanced/to be advanced, a debt, or performance of an engagement giving rise to pecuniary liability (TPA s. 58(a)).",B5.1f2,,,yes
B5.1-16,PARTLY,"Bank B has priority under Registration Act, 1908 s. 47: a registered document operates from its date of execution (28 Jan 2019), not its registration date (11 Feb 2019), so it precedes Bank A's 1 Feb 2019 equitable mortgage.",B5.1f14,"Missing Registration Act, 1908 s. 47 relation-back rule (registered document operates from date of execution, not registration)",,yes
B5.2-1,YES,"A Memorandum of Entry records a past deposit of title deeds as evidence in court; if it merely records the past deposit it is exempt from compulsory registration under central law, though State stamp duty/NOI laws may apply.",B5.1f15,,,yes
B6.1-16,YES,"Clayton's Case (Rule of Clayton), codified in ICA s. 61: debits of 10k+20k+8k=38k minus 20k repayment clears 10k first then 10k of 20k, leaving 18k.",B6.1f3,,,yes
B6.1-17,YES,"None of the above — a company can offer mortgage of property, book debts, and pledge of securities as finance security.",B5.1f2 B6.4f5 B6.3f1,,,yes
B6.1-18,YES,"Both A and R are true, and R explains A. Under ICA s. 60, a creditor may apply an unappropriated payment to any lawful debt actually due and payable, including a time-barred debt.",B6.1f2,,,yes
B6.1-19,YES,"Under ICA s. 60, when the debtor omits to intimate and circumstances do not indicate the debt, the creditor has the discretion to appropriate the payment to any lawful debt due.",B6.1f2,,,yes
B6.2-5,YES,"Under TPA s. 130, assignment of book debts requires a written instrument signed by the transferor (2); express written notice to the debtor (3) is required to bind the debtor.",B6.2f1 B6.2f2 B6.4f5,,,yes
B6.2-6,GARBLED,Cannot be answered as a specific question because only the topic label ('book debts as security') was recalled.,,"Bare recall with no actual question, options, or figures",,not given
B6.3-7,NO,"Gold ornaments are advantageous as security because they are easily and precisely valued, durable/easy to store, and easily liquidated (2, 3, and 4); prices fluctuate and are not guaranteed never to fall.",,Missing banker's perspective advantages/risks of gold ornaments as loan security,,yes
B6.3-8,YES,"A pledge requires delivery of possession, which may be actual or constructive; if the arrangement gives the bank effective control over the machinery, constructive possession sustains a valid pledge.",B6.3f1,,,yes
B6.4-13,PARTLY,Statements 2 and 3 are correct: banks need actual/constructive possession for pledged goods (not hypothecated goods) and are liable if they fail to take reasonable care of pledged goods (ICA s. 151).,B6.3f1 B6.4f1,Missing bailee/pawnee statutory duty of reasonable care under ICA s. 151 (and liability protection under s. 152),,yes
B6.5-11,YES,"Banker's general lien (ICA s. 171) is the right to retain goods and securities owned by the debtor in the ordinary course of banking until the general balance of account is paid (and for negotiable securities, acts as an implied pledge).",B6.5f2 B6.5f3,,,yes
B6.5-12,YES,"A loan against a bank's own FDR is secured by Assignment (TPA s. 130) / Banker's General Lien / Right of Set-off — NOT Pledge, because an FDR is an actionable claim, not goods.",B6.2f8 B6.5f5 B6.6f5,,,no (printed Pledge; actual Assignment / Banker's General Lien / Right of Set-off)
B6.5-13,YES,"Bonds received in the ordinary course of banking when an overdraft is overdue attract general lien (D), unlike safe deposit locker contents or securities held solely to sell and remit proceeds (specific purpose exceptions).",B6.5f2 B6.5f4,,,yes
B6.5-14,YES,"No. Under ICA s. 171, banker's general lien does not extend to jewellery or valuables entrusted specifically for safe custody (inconsistent purpose).",B6.5f4,,,yes
B6.6-7,YES,The bank can apply its right of set-off (or s. 60 appropriation) to adjust the unallocated deposit toward the overdue loan of the same customer in the same capacity. Note: recalled deposit (Rs 20k vs 25k) and loan (Rs 10k vs 1L) figures conflict.,B6.6f5 B6.1f2,,,yes
B6.6-8,YES,"Max set-off is Rs 4 lakh (min of Rs 4L personal savings and Rs 5L overdue personal loan). The Rs 1.5L minor-guardian account fails same-capacity mutuality, and the un-invoked guarantee is not yet due.",B6.6f2 B6.6f4 B6.6f5,,,yes
B6.6-9,YES,No. A loan owed individually by A cannot be set off against a joint deposit account held by A and B due to lack of mutuality of capacity.,B6.6f2,,,yes
B7.2-19,GARBLED,Cannot be answered because only the bare topic label ('registration of charges') was recalled.,,"Bare recall with no question, options, or numbers",,not given
B7.5-7,YES,"Under Companies Act, 2013 s. 77(1), every charge created on company property (incl. hypothecation, mortgage, and pledge — 1956 pledge exemption removed) requires RoC registration.",B7.1f1 B7.1f2 B7.1f7,,B7.1,yes
B7.5-8,YES,"Under Companies Act, 2013 s. 77(1), a company must register creation or modification of a charge with the RoC within 30 days with normal fees (hard cap 120 days with additional/ad valorem fees).",B7.2f1 B7.2f2 B7.2f10,,B7.2,yes
```

---

## Table 2 — New Facts to Add (10 rows)

```
syllabus_id,point,kind,source,quote,other_version,trap
B2.2,"Under banking practice, if a cheque shows both ""order"" and ""bearer"" and neither is struck out, it is treated as a bearer cheque.",rule,Banking practice / CAIIB BRBL B2.2,not opened,,Do not treat it as an order cheque or automatically return it unpaid when both words remain.
B2.2,An undated cheque presented for payment must be returned unpaid by the paying banker as it is incomplete/cannot verify validity period.,rule,Banking practice / NI Act s. 20 & s. 138,not opened,,"Unlike a holder filling in a date on an inchoate instrument under s. 20, the paying banker should return an undated cheque rather than insert a date."
B2.2,"A post-dated cheque is not payable before the date written on it; paying it prematurely exposes the bank to liability, and the drawer may stop payment before that date.",rule,Banking practice / CAIIB BRBL B2.2,not opened,,Paying a post-dated cheque early risks liability if the drawer later stops payment or subsequent valid cheques bounce for lack of funds.
B2.2,A stale cheque (presented beyond 3 months from its date) can be revalidated by the drawer any number of times by changing the date and authenticating it with full signature.,rule,RBI 3-month cheque validity / banking practice,not opened,,Exam trap: claiming a stale cheque can be revalidated only once.
B2.4,"A bank may pursue parallel recovery before the DRT (where debt due is Rs 20 lakh and above under the RDB Act, 1993) simultaneously with a criminal complaint under NI Act s. 138.",rule,RDB Act 1993 & NI Act s. 138,not opened,Old DRT threshold was Rs 10 lakh (raised to Rs 20 lakh w.e.f. 6 Sep 2018).,Assuming a bank must choose either NI Act s. 138 OR DRT recovery rather than filing both concurrently.
B2.4,"Under Limitation Act s. 19, part-payment of a loan (such as an EMI paid before expiry of the 3-year period) gives a fresh 3-year limitation period from the date of payment.",rule,Limitation Act 1963 s. 19,not opened,,Counting 3 years solely from the original loan sanction date and ignoring subsequent EMI payments.
B3.2,"Under RBI's Liberalised Remittance Scheme (LRS), capital account remittances (directly or indirectly) to countries identified by FATF as 'non-cooperative countries and territories' are strictly prohibited.",rule,https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=1834,"Capital account remittances, directly or indirectly, to countries identified by the Financial Action Task Force (FATF) as “non- cooperative countries and territories”, from time to time.",,"Assuming the USD 250,000/FY LRS limit permits capital account remittances (e.g., buying property) to any country without FATF restrictions."
B5.1,"Under Section 47 of the Registration Act, 1908, a registered document operates from the date it would have commenced to operate if no registration were required (i.e., date of execution), NOT from the date of its actual registration.",rule,https://barelex.vakilpedia.com/registration/section/47,"A registered document shall operate from the time which it would have commenced to operate if no registration thereof had been required or made, and not from the time of its registration.",,Confusing Registration Act s. 47 relation-back (earlier execution date of a later-registered deed beats an intervening equitable mortgage) with TPA s. 48 (earlier valid equitable mortgage beats a later-executed registered deed).
B6.3,"Gold ornaments are preferred by bankers as security because they offer easy and precise valuation, durability and ease of storage, and high liquidity/easy sale; however, gold prices fluctuate and are NOT guaranteed to remain stable or never decrease.",concept,not opened,not opened,,Assuming gold prices never fall (price fluctuation risk is managed through margin/LTV ratios).
B6.4,"Under Section 151 of the Indian Contract Act, 1872, a bailee (including a bank as pawnee of pledged goods) must take as much care of the goods bailed as a person of ordinary prudence would take of their own goods of the same bulk, quality, and value; under s. 152, if that standard of care is met, the bailee is not liable for loss, destruction, or deterioration absent a special contract.",rule,_law/contract_act_1872.txt,"In all cases of bailment the bailee is bound to take as much care of the goods bailed to him as a man of ordinary prudence would, under similar circumstances, take of his own goods of the same bulk, quality and value as the goods bailed.",,Assuming a bank as pawnee is strictly liable for any loss of pledged goods even after taking ordinary prudent care under s. 151.
```

