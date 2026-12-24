# BRBL_PROOF_D2 — Fact-Proof Audit (Part 1 of 2)

Audited all **235** questions (`D1.1-5` through `D17.3-28`) against `facts_1.csv` + `facts_2.csv` + `facts_3.csv` (**588** facts) and the official CAIIB BRBL syllabus.
Because the output is long, it is split across two files:
- `from_gemini.md`: Summary + Proof Table rows 1–120 (`D1.1-5`–`D5.1-18`)
- `from_gemini_part2.md`: Proof Table rows 121–235 (`D5.1-19`–`D17.3-28`) + New Facts Table (20 deduplicated rows)

## 1. Summary

- **Verdict counts (235 rows)**:
  - `YES`: **213** (90.6%)
  - `PARTLY`: **16** (6.8%)
  - `NO`: **6** (2.6%)
  - `GARBLED`: **0** (0.0%)
- **Printed answers (`printed_answer_ok`)**:
  - `yes`: **147** | `no` (wrong): **12** | `partly`: **20** | `n/a`: **56**
  - Wrong (`no`): `D1.2-25`, `D1.3-2`, `D1.3-3`, `D2.1-22`, `D3.4-9`, `D4.1-13`, `D5.4-1`, `D6.2-3`, `D8.2-4`, `D12.9-5`, `D17.1-1`, `D17.3-25`
  - Partly wrong (`partly`): `D1.2-17`, `D2.1-13`, `D2.1-21`, `D2.1-26`, `D2.3-3`, `D3.1-8`, `D3.4-8`, `D4.1-8`, `D4.5-4`, `D4.5-7`, `D4.5-8`, `D6.2-2`, `D9.1-5`, `D10.1-10`, `D10.2-10`, `D11.5-3`, `D12.1-2`, `D17.3-15`, `D17.3-21`, `D17.3-27`
- **Misplaced sub-topics (`right_id` populated, 4 rows)**: D1.1-10→D1.3, D2.1-22→D5.1, D4.6-1→D4.4, D17.1-1→D17.3
- **Weakest sub-topics** (all sub-topics with `PARTLY` or `NO` gaps; all other Module D sub-topics scored 100% `YES`):

| Sub-topic | Total | YES | PARTLY | NO | GARBLED | Gaps (`PARTLY`+`NO`) |
|---|---:|---:|---:|---:|---:|---:|
| D7.1 | 7 | 4 | 3 | 0 | 0 | 3 |
| D3.15 | 2 | 0 | 2 | 0 | 0 | 2 |
| D10.4 | 2 | 0 | 2 | 0 | 0 | 2 |
| D1.3 | 3 | 1 | 0 | 2 | 0 | 2 |
| D4.6 | 4 | 2 | 2 | 0 | 0 | 2 |
| D3.4 | 6 | 4 | 1 | 1 | 0 | 2 |
| D5.2 | 6 | 4 | 1 | 1 | 0 | 2 |
| D1.2 | 17 | 15 | 2 | 0 | 0 | 2 |
| D2.1 | 17 | 15 | 1 | 1 | 0 | 2 |
| D6.6 | 1 | 0 | 1 | 0 | 0 | 1 |
| D16.1 | 3 | 2 | 0 | 1 | 0 | 1 |
| D3.1 | 16 | 15 | 1 | 0 | 0 | 1 |

### Key 2025/2026 Regulatory Updates Verified
- **Small Company thresholds (Companies Act s. 2(85), w.e.f. 1 Dec 2025)**: paid-up capital ≤ ₹10 crore AND turnover ≤ ₹100 crore (superseding Sep 2022 ₹4 cr / ₹40 cr; old OPC mandatory conversion threshold omitted w.e.f. 1 Apr 2021; OPC minimum paid-up capital omitted w.e.f. 29 May 2015).
- **Income-tax Act, 2025** (w.e.f. 1 Apr 2026): Keyman insurance policy proceeds remain excluded from tax exemption under s. 11 r/w Schedule II (carrying forward ITA 1961 s. 10(10D)(b)).
- **Indian Stamp Act, 1899 s. 18(1)**: instruments executed outside India (other than bills/promissory notes) must be stamped within **3 months** of first receipt in India (not 30 days).

## 2. Proof Table (Rows 1–120 of 235)

```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
D1.1-5,YES,Option (b): Contract = Agreement + Enforceability by law (Sec 2(h) ICA 1872).,D1.1f7 D1.1f10,,,yes
D1.1-6,YES,"ICA 1872 in force 1 Sep 1872; covers proposal (2a), acceptance/promise (2b), promisor/promisee (2c), consideration (2d), agreement (2e), reciprocal promises (2f), void agreement (2g), contract (2h), voidable contract (2i), and void contract (2j).",D1.1f1 D1.1f3 D1.1f4 D1.1f5 D1.1f6 D1.1f7 D1.1f8 D1.1f9 D1.1f10 D1.1f11 D1.1f12,,,n/a
D1.1-7,YES,Bare topic recall with no case facts; D1.1 definitions (Sec 2(a)-(j)) plus D1.2 essentials cover general contract meaning/basics.,D1.1f1 D1.1f3 D1.1f4 D1.1f6 D1.1f7 D1.1f9 D1.1f10 D1.1f11 D1.1f12 D1.2f7,,,n/a
D1.1-8,YES,Contract = Agreement + Enforceability by law (Sec 2(h) ICA 1872).,D1.1f10,,,yes
D1.1-9,YES,"False. All contracts are agreements, but not all agreements are contracts; only agreements enforceable by law are contracts (Sec 2(e), 2(h)).",D1.1f7 D1.1f10,,,yes
D1.1-10,YES,Contingent contract (Sec 31 ICA 1872): depends on a collateral uncertain event happening or not happening.,D1.3f3,,D1.3,yes
D1.2-13,YES,"Mohori Bibee v. Dharmodas Ghose (1903, Privy Council, ILR 30 Cal 539): minor mortgage for Rs 20,000 was void ab initio u/s 10-11 ICA; Sec 64-65 restitution did not apply (note SRA 1963 Sec 33 equitable restoration caveat if minor seeks cancellation).",D1.2f23 D1.3f13,,,yes
D1.2-14,YES,"Essentials of a valid contract (Sec 10): free consent, competent parties, lawful consideration/object, not declared void, plus certainty (Sec 29) and legal formalities where required.",D1.2f7 D1.2f8 D1.2f9 D1.2f10 D1.2f11 D1.2f17 D1.2f18 D1.2f22 D1.2f34,,,n/a
D1.2-15,YES,"Option (c): vague and indefinite meaning. Uncertain agreements are void u/s 29 ICA; lawful object, lawful consideration, and capacity are essentials u/s 10.",D1.2f7 D1.2f22,,,yes
D1.2-16,YES,"Void ab initio (Mohori Bibee v. Dharmodas Ghose, 1903, PC; Sec 10-11 ICA 1872).",D1.2f8 D1.2f23,,,yes
D1.2-17,PARTLY,"Mohori Bibee holds a minor agreement is void ab initio (D1.2f23); a minor can act as an agent binding the principal vis-a-vis third parties without personal liability to the principal (Sec 184, D1.2f25).",D1.2f23 D1.2f25,Missing rule on a minor entering a contract of bailment (Sec 148 ICA 1872 requires a contract; minor cannot be personally liable as bailee under a bailment contract).,,partly
D1.2-18,YES,"Age of majority is 18 completed years (Majority Act 1875 Sec 3, amended 1999); minor contract is void ab initio, no ratification/estoppel (Mohori Bibee), minor can be agent (Sec 184), property liable for necessaries (Sec 68), equitable restoration u/s 33 SRA 1963.",D1.2f8 D1.2f23 D1.2f24 D1.2f25 D1.3f8 D1.3f13,,,n/a
D1.2-19,YES,"B's request for free delivery adds a new condition, so it is a counter-offer rather than an absolute and unqualified acceptance under Sec 7 ICA (D1.2f5), rejecting the original offer.",D1.2f5,,,yes
D1.2-20,YES,"Under Sec 12 ICA, a person usually of unsound mind may make a contract when he is of sound mind (during lucid intervals).",D1.2f9 D1.2f35,,,yes
D1.2-21,YES,"An agreement with a minor is void ab initio (no Sec 64-65 restitution, no estoppel, no ratification on majority).",D1.2f23,,,yes
D1.2-22,YES,"No, void for unlawful object under Sec 23 ICA 1872 read with Sec 49B of the Wild Life (Protection) Act, 1972 (dealing in tiger skin prohibited).",D1.2f17 D1.2f27,,,yes
D1.2-23,YES,Mohori Bibee v. Dharmodas Ghose (1903): minor agreement is void ab initio.,D1.2f23,,,yes
D1.2-24,YES,"Indian Contract Act, 1872 (Sec 10-11, contractual capacity of minors; void ab initio).",D1.2f23,,,yes
D1.2-25,PARTLY,"Natural persons (major, sound mind, not disqualified) can contract (D1.2f8). Printed answer is wrong on trusts: neither a partnership firm nor a trust is a separate legal entity in India; partners contract for a firm and trustees contract for a trust, while a company and a competent individual can contract in their own name.",D1.2f8,"Missing rule distinguishing separate legal persons (individual, company) from non-juristic entities (partnership firm, trust) that contract only through partners/trustees.",,no
D1.2-26,YES,"Establishing that a minor's agreement is void ab initio under Sec 10-11 ICA 1872, with Sec 64-65 restitution inapplicable.",D1.2f23,,,n/a
D1.2-27,YES,"Rs 10,000 agreement for lawful goods is valid (Sec 10); tiger/leopard skin agreement is void for unlawful object under Sec 23 ICA read with Sec 49B Wild Life (Protection) Act, 1972.",D1.2f7 D1.2f17 D1.2f27,,,yes
D1.2-28,YES,"Both (express promise may be oral or written, D1.2f6), subject to laws requiring writing, witnesses, or registration (D1.2f34).",D1.2f6 D1.2f34,,,yes
D1.2-29,YES,A minor's agreement is void ab initio and cannot be ratified upon attaining majority; a fresh contract (with valid consideration) is needed.,D1.2f23,,,yes
D1.3-1,YES,"Bare topic recall for Module D ICA 1872; covered by D1.1-D1.3 facts (commencement, essentials, bank guarantee claim period >= 1 year, contingent contracts, frustration, appropriation/Clayton's rule, quasi-contract, damages, novation, penalty).",D1.1f1 D1.2f7 D1.3f1 D1.3f3 D1.3f4 D1.3f5 D1.3f6 D1.3f7 D1.3f8 D1.3f9 D1.3f10 D1.3f11 D1.3f12,,,n/a
D1.3-2,NO,"A Keyman Insurance Policy is a life insurance policy taken by a person/company on the life of a key employee or person connected with the business (assigned or not). Printed answer is wrong calling the death benefit tax-free: under Income-tax Act, 1961 s. 10(10D)(b) & Expl. 1 (and Income-tax Act, 2025 s. 11 r/w Sch II w.e.f. 1 April 2026), sums received under a Keyman insurance policy are excluded from exemption and are taxable.",,Keyman Insurance Policy definition and tax treatment (excluded from exemption under IT Act 1961 s. 10(10D)(b) and IT Act 2025 s. 11 r/w Schedule II w.e.f. 1 April 2026) not in all_facts.csv.,,no
D1.3-3,NO,"Under Sec 18(1) of the Indian Stamp Act, 1899, an instrument chargeable with duty executed only out of India (other than a bill of exchange or promissory note) may be stamped within 3 MONTHS after it has been first received in India. Printed answer ""30 days"" is wrong.",,"Indian Stamp Act, 1899 Sec 18 rule (3 months from first receipt in India for instruments executed outside India, excluding bills of exchange and promissory notes) not in all_facts.csv.",,no
D2.1-11,YES,2 parties: Indemnifier (promisor) and Indemnity-holder / Indemnified (promisee).,D2.1f1 D2.1f5,,,yes
D2.1-12,YES,"Contract of indemnity (Sec 124-125): 2 parties (indemnifier and indemnity-holder), recovery of damages/costs/compromise sums, enforceable when liability is absolute (Gajanan Moreshwar).",D2.1f1 D2.1f2 D2.1f3 D2.1f4 D2.1f5 D2.1f6 D2.3f1,,,yes
D2.1-13,YES,"Covered by D2.1-D2.2 facts. Note printed answer ""Insurance"" is only partly accurate: fire/marine/general insurance are indemnity contracts, whereas life/personal accident insurance are NOT.",D2.1f1 D2.1f2 D2.1f3 D2.1f4 D2.1f6 D2.2f5 D2.2f6,,,partly
D2.1-14,YES,"Contract of indemnity has 2 parties only (indemnifier and indemnity-holder), NOT 3 (3 parties is a guarantee).",D2.1f1 D2.1f5,,,n/a
D2.1-15,YES,Indemnifier (promises to compensate) and indemnified / indemnity-holder (whose loss is protected).,D2.1f1 D2.1f5,,,yes
D2.1-16,YES,Indemnifier and Indemnity-holder (indemnified).,D2.1f1 D2.1f5,,,yes
D2.1-17,YES,Party making the promise is the Indemnifier; person to be saved from loss is the Indemnity-holder (Sec 124 ICA).,D2.1f1 D2.1f5,,,yes
D2.1-18,YES,"Once liability becomes absolute/certain, before actual cash payment (Gajanan Moreshwar Parelkar v. Moreshwar Madan Mantri, 1942 Bom HC; Sec 125 is not exhaustive).",D2.1f6 D2.3f1,,,yes
D2.1-19,PARTLY,"Parties are indemnifier and indemnity-holder (D2.1f1, D2.1f5). Limitation period is 3 years when the right to sue accrues (Limitation Act, 1963 Schedule, Article 113 residuary article).",D2.1f1 D2.1f5,"Limitation period (3 years under Limitation Act, 1963 Schedule Art. 113 when the right to sue accrues) for filing suit on a contract of indemnity is missing from all_facts.csv.",,yes
D2.1-20,YES,Indemnifier (fire/shop insurance is a contract of indemnity).,D2.1f1 D2.2f6,,,yes
D2.1-21,YES,Fire/marine/general insurance is a contract of indemnity; life insurance (LIC) and personal accident insurance are NOT contracts of indemnity.,D2.2f5 D2.2f6,,,partly
D2.1-22,NO,"A loan against a Fixed Deposit (FD) is NOT a contract of indemnity; it is a secured loan backed by pledge/lien/charge (right of set-off) over the FD deposit. Printed answer ""indemnity"" is wrong.",,Rule clarifying that a loan against a Fixed Deposit is secured by pledge/lien/charge over the deposit (not a contract of indemnity) is missing from all_facts.csv.,D5.1,no
D2.1-23,YES,"Yes, shopkeeper fire insurance is a contract of indemnity (subject to uberrimae fidei and subrogation).",D2.2f5 D2.2f6,,,yes
D2.1-24,YES,"Bare topic recall on indemnity under ICA 1872; covered by D2.1 and D2.3 facts (definition, 2 parties, rights u/s 125, Gajanan Moreshwar rule, valid contract essentials, Sec 224 bar on criminal acts).",D2.1f1 D2.1f2 D2.1f3 D2.1f4 D2.1f5 D2.1f6 D2.3f1 D2.3f2 D2.3f3,,,n/a
D2.1-25,YES,2 parties: indemnifier and indemnified (indemnity-holder).,D2.1f1 D2.1f5,,,yes
D2.1-26,YES,"For general/fire/marine insurance, it is a contract of indemnity (insurer = indemnifier, insured = indemnity-holder); for life/personal accident insurance, it is NOT a contract of indemnity.",D2.2f5 D2.2f6,,,partly
D2.1-27,YES,Indemnifier (and A is the indemnified / indemnity-holder).,D2.1f1 D2.2f6,,,yes
D2.3-1,YES,Option (b): No. Life insurance (and personal accident insurance) are NOT contracts of indemnity under ICA 1872; fire and marine insurance are.,D2.2f5 D2.2f6,,,yes
D2.3-2,YES,"Once the indemnity-holder's liability becomes absolute/certain, before actual cash payment (Gajanan Moreshwar rule; Sec 125 is not exhaustive).",D2.1f6 D2.3f1,,,yes
D2.3-3,YES,"Option (b) Insurance policy is the intended answer among the four (though strictly only fire/marine/general insurance, not life insurance, is a contract of indemnity).",D2.1f5 D2.2f5 D2.2f6,,,partly
D2.3-4,YES,2 parties: indemnifier and indemnity-holder.,D2.1f1 D2.1f5,,,yes
D2.3-5,YES,"Section 124 of the Indian Contract Act, 1872.",D2.1f1 D2.2f5,,,yes
D2.3-6,YES,When the loss arises / liability becomes absolute and certain (Gajanan Moreshwar rule; need not wait for actual payout).,D2.1f6 D2.3f1,,,yes
D2.3-7,YES,Contract of indemnity (general/fire/marine insurance).,D2.2f5 D2.2f6,,,yes
D2.3-8,YES,Option (b): 2 parties (indemnifier and indemnified).,D2.1f1 D2.1f5,,,yes
D3.1-8,YES,"3 parties: principal debtor, creditor, and surety (guarantor). Note one printed variant erroneously says ""Principal debtor, surety, and debtor"".",D3.1f2,,,partly
D3.1-9,YES,"Bare topic recall for contract of guarantee; covered by D3.1-D3.16 facts (Sec 126 definition, 3 parties, co-extensive liability, continuing guarantee, variance, discharge, subrogation, security).",D3.1f1 D3.1f2 D3.1f3 D3.4f1 D3.5f1 D3.7f1 D3.8f1 D3.11f1,,,n/a
D3.1-10,YES,"Section 126 of the Indian Contract Act, 1872.",D3.1f1 D3.1f3,,,yes
D3.1-11,YES,"Option (c): surety, principal debtor, and creditor.",D3.1f2,,,yes
D3.1-12,PARTLY,"Printed answer ""Sections 126 to 147 of Indian Contract Act, 1872"" is correct. Facts cite Sec 126 (D3.1f3) through Sec 147 (D3.15f2) piecemeal.",D3.1f3 D3.15f2,"No single fact states the overall statutory span ""Sections 126 to 147"", and Sec 128, 129, 138, 146 are not explicitly named by section number in all_facts.csv.",,yes
D3.1-13,YES,"Option (b): Section 126 of the Indian Contract Act, 1872.",D3.1f1 D3.1f3,,,yes
D3.1-14,YES,"Contract of guarantee (Sec 126): perform promise or discharge liability of a third person on default; 3 parties (surety, principal debtor, creditor); oral or written; secondary liability vs indemnity.",D3.1f1 D3.1f2 D3.1f3 D3.1f5,,,n/a
D3.1-15,YES,"Section 126 of the Indian Contract Act, 1872.",D3.1f1 D3.1f2 D3.1f3,,,yes
D3.1-16,YES,Surety gives the guarantee; principal debtor is the person in respect of whose default the guarantee is given (creditor receives the guarantee).,D3.1f2,,,n/a
D3.1-17,YES,"Section 126 of the Indian Contract Act, 1872.",D3.1f2 D3.1f3,,,yes
D3.1-18,YES,"Guarantee (Sec 126): 3 parties, secondary liability on default; Indemnity (Sec 124): 2 parties, primary/independent promise to save from loss.",D3.1f1 D3.1f2 D3.1f5 D2.1f1 D2.1f5,,,n/a
D3.1-19,YES,"3 parties: principal debtor, creditor, and surety.",D3.1f2,,,yes
D3.1-20,YES,"3 persons: principal debtor, creditor, and surety (guarantor).",D3.1f2,,,yes
D3.1-21,YES,"A = Creditor, B = Principal Debtor, C = Surety.",D3.1f2,,,yes
D3.1-22,YES,1 surety (a contract to discharge the liability of a third person on default by a surety).,D3.1f1 D3.1f2,,,yes
D3.1-23,YES,"3 parties: surety, principal debtor, and creditor (Sec 126 ICA 1872).",D3.1f2 D3.1f3,,,yes
D3.4-5,PARTLY,"Section 128 of the Indian Contract Act, 1872. D3.4f1 states the co-extensive liability rule in substance but omits the section number ""Section 128"".",D3.4f1,Explicit citation of Section 128 ICA 1872 is missing from D3.4f1 / all_facts.csv.,,yes
D3.4-6,YES,"Option (b): No. The surety's liability is co-extensive with that of the principal debtor unless provided otherwise (Sec 128), and the creditor can sue the surety directly without exhausting remedies against the principal debtor first.",D3.4f1,,,yes
D3.4-7,YES,"Yes. A surety may cap liability to a specific amount (Rs 30 lakh) by express clause (D3.4f2), and a member's guarantee in a company limited by guarantee is limited to the undertaking on winding up (D17.2f5).",D3.4f2 D17.2f5,,,yes
D3.4-8,YES,"Distinguish: a member's guarantee in a company limited by guarantee can be called up only on winding up / within 1 year after ceasing to be a member (D17.2f5, D17.2f9); a personal guarantor's liability under Sec 128 ICA is co-extensive and immediate on default without exhausting company assets first (D3.4f1).",D3.4f1 D17.2f5 D17.2f9,,,partly
D3.4-9,NO,"A surety is called a ""favoured debtor"" in law because he is bound strictly to the letter of his engagement and cannot be made liable for more than he has undertaken (State of Maharashtra v. M.N. Kaul, AIR 1967 SC 1634, quoting Blest v. Brown). Printed answer (""when required to pay only if principal debtor defaults"") misses the strict-construction principle.",,"Doctrine that a surety is a ""favoured debtor"" (strict construction of guarantee to the letter of engagement; State of Maharashtra v. M.N. Kaul, AIR 1967 SC 1634) is missing from all_facts.csv.",,no
D3.4-10,YES,"3 parties (principal debtor, creditor, surety); surety's liability is co-extensive with principal debtor's upon default unless contract provides otherwise.",D3.1f2 D3.4f1,,,yes
D3.5-1,YES,Continuing guarantee (extends to a series of transactions).,D3.5f1,,,yes
D3.7-1,YES,Variance made without surety's consent discharges the surety as to transactions subsequent to the variance (Sec 133 ICA); past transactions already incurred remain covered.,D3.7f1 D3.7f2,,,n/a
D3.10-1,YES,More than one co-surety is permitted; release of one co-surety does NOT discharge the remaining co-surety(ies) and does NOT free the released co-surety from internal contribution.,D3.10f1 D3.10f2 D3.10f3 D3.10f4,,,yes
D3.10-2,YES,"Release of the principal debtor discharges the surety (Sec 134, D3.8f1); release of one co-surety does NOT discharge the other co-sureties (Sec 138, D3.10f1/D3.10f3).",D3.8f1 D3.10f1 D3.10f3,,,yes
D3.10-3,YES,No; releasing one co-surety does not discharge the other co-sureties from liability.,D3.10f1 D3.10f3,,,yes
D3.11-1,YES,"Right of subrogation (Sec 140 ICA): once surety pays or performs all he is liable for after default, he is automatically invested with all rights the creditor had against the principal debtor.",D3.1f1 D3.11f1 D3.11f2 D3.11f3,,,n/a
D3.11-2,YES,"Right of Subrogation: once the surety pays or performs all he is liable for after default, he is automatically invested with all rights the creditor had against the principal debtor (s. 140).",D3.11f1 D3.11f2 D3.11f3,,,yes
D3.15-1,PARTLY,"Facts state that co-sureties for the same debt/duty must contribute equally in the absence of a contract to the contrary, but do not cite the section number (Section 146 of the Indian Contract Act, 1872).",D3.15f1 D3.15f3,"Explicit citation of Section 146 of the Indian Contract Act, 1872 for equal contribution by co-sureties.",,yes
D3.15-2,PARTLY,"Co-sureties are governed by Sections 146 (equal contribution) and 147 (different sums); D3.15f2 mentions Sec 147 in trap and D3.1f3 mentions Sec 126, but Section 146 and the overall guarantee range Sections 126–147 are not explicitly stated.",D3.1f3 D3.15f1 D3.15f2,"Explicit citation of Section 146 and the overall Contract of Guarantee range Sections 126–147 of the Indian Contract Act, 1872.",,yes
D4.1-7,YES,"Bare topic (""Case study asked on Contract of Bailment""). Facts cover definition, parties, actual/constructive delivery, ownership vs possession, standard of care, unauthorised use strict liability, mixing of goods, return without demand, and bailee liens.",D4.1f1 D4.1f2 D4.2f1 D4.2f2 D4.4f1 D4.4f2 D4.4f3 D4.4f4 D4.5f1 D4.5f2 D4.5f3 D4.6f1 D4.6f2,,,n/a
D4.1-8,YES,"Contract of Bailment is defined under Section 148 of the Indian Contract Act, 1872 as delivery of goods for some purpose under a contract to return or dispose of the same goods when the purpose is accomplished. (Section 124 defines Indemnity, not Bailment.)",D4.1f1 D4.1f2 D4.2f7,,,partly
D4.1-9,YES,Bailor delivers movable goods for a purpose under a contract for return/disposal; bailee receives possession (not ownership) and owes ordinary prudent care.,D4.1f1 D4.1f2 D4.2f2 D4.4f1,,,n/a
D4.1-10,YES,Lessor and lessee (not bailor and bailee).,D4.1f1,,,yes
D4.1-11,YES,"Bare topic recall on Contract of Bailment; covered comprehensively across D4 facts (definition, essentials, care, mixing, return, lien).",D4.1f1 D4.1f2 D4.2f1 D4.2f2 D4.4f1 D4.4f2 D4.5f1 D4.5f2 D4.5f3 D4.6f1 D4.7f1,,,n/a
D4.1-12,YES,Ownership remains with the bailor; only possession passes to the bailee.,D4.2f2,,,yes
D4.1-13,YES,"Bailee and Bailor (bank = bailee, customer = bailor) under safe custody of a sealed box/valuables. Printed answer ""Trustee and Beneficiary (Option D)"" is wrong per D4.1f1.",D4.1f1 D4.1f2,,,no
D4.1-14,YES,"Bailor (person delivering the goods, retaining ownership) and Bailee (person receiving temporary possession for a specific purpose).",D4.1f1 D4.1f2 D4.2f2,,,yes
D4.1-15,YES,Bailment (s. 148) is delivery of movable goods for a specific purpose to be returned/disposed of; Pledge (s. 172) is a special bailment of goods as security for payment of a debt or performance of a promise.,D4.1f1 D4.2f2 D4.2f7 D5.1f1 D5.3f1,,,yes
D4.1-16,YES,"Bare topic (""Question on bailment""); covered by D4 facts.",D4.1f1 D4.1f2 D4.2f1 D4.2f2 D4.4f1 D4.4f2 D4.6f1,,,n/a
D4.1-17,YES,"Bare topic (""Question on bailment under Indian Contract Act""); covered by D4 facts including s. 148.",D4.1f1 D4.1f2 D4.2f7 D4.4f1 D4.4f2 D4.6f1,,,n/a
D4.1-18,YES,"Bare topic (""Factual question on a contract of bailment under the Indian Contract Act, 1872""); covered by D4 facts.",D4.1f1 D4.1f2 D4.2f7 D4.4f1 D4.4f2 D4.4f4 D4.5f1 D4.5f2 D4.5f3 D4.6f1,,,n/a
D4.2-5,YES,Option B: delivery of goods from one person to another for some purpose upon a contract that they shall be returned or disposed of according to directions (s. 148).,D4.1f1 D4.2f2 D4.2f7,,,yes
D4.4-1,YES,"Option B: Yes. A bailee making unauthorised use of bailed goods beyond agreed terms is strictly liable for any damage arising during such use, even without negligence/with due care.",D4.4f4,,,yes
D4.4-2,YES,"Safe custody is a bailment; if the bank took ordinary prudent care (s. 151), it is not liable for loss, destruction, or deterioration absent a special contract (s. 152).",D4.1f1 D4.4f1 D4.4f2,,,yes
D4.4-3,YES,"Yes; riding the horse outside the agreed place is inconsistent with bailment conditions (voidable at bailor option) and unauthorised use, making the bailee strictly liable to compensate.",D4.4f3 D4.4f4,,,yes
D4.4-4,YES,"B is strictly liable to compensate A for damage during unauthorised use beyond agreed terms, even without negligence.",D4.4f3 D4.4f4,,,yes
D4.5-3,YES,"With consent: proportionate interest in mixture (s. 155). Without consent, separable: ownership stays separate and bailee bears separation expenses and damage (s. 156). Without consent, inseparable: bailee compensates bailor for full loss (s. 157).",D4.5f1 D4.5f2 D4.5f3,,,yes
D4.5-4,YES,"With consent: proportionate interest in mixture. Without consent: bailee bears separation cost/damage if separable, or full loss if inseparable. Printed answer is imprecise (""Not liable if mixed with consent"" and omits separable vs inseparable distinction).",D4.5f1 D4.5f2 D4.5f3,,,partly
D4.5-5,YES,"Covered by D4.5f1–f3 (mixing with/without consent, separable vs inseparable) and D4.1f1, D4.4f1.",D4.5f1 D4.5f2 D4.5f3 D4.1f1 D4.4f1,,,n/a
D4.5-6,YES,Both statements A and B are true (D4.5f1 and D4.5f2).,D4.5f1 D4.5f2 D4.5f3,,,yes
D4.5-7,YES,"With consent: proportionate interest (s. 155). Without consent and separable: bailee bears separation expenses and damage (s. 156). Without consent and inseparable: full compensation for loss (s. 157). Printed answer omits the ""with consent"" rule.",D4.5f1 D4.5f2 D4.5f3,,,partly
D4.5-8,YES,"With consent: proportionate interest. Without consent: bailee bears separation cost/damage if separable, or full loss if inseparable. Printed answer omits the ""with consent"" case.",D4.5f1 D4.5f2 D4.5f3,,,partly
D4.5-9,YES,Both statements are true: with consent = proportionate share; without consent = bailee bears separation cost/damage.,D4.5f1 D4.5f2 D4.5f3,,,yes
D4.6-1,YES,"Option B: Yes, A is strictly liable because A used the horse inconsistently with the condition of bailment (unauthorised route), even though he took due care.",D4.4f3 D4.4f4,,D4.4,yes
D4.6-2,PARTLY,"D5.2f5 states the rule that if a third party wrongfully deprives or injures bailed/pledged goods, either the bailor/pawnor or bailee/pawnee can sue and relief is apportioned by respective interests, but does not cite Section 180 or Section 181.",D5.2f5,"Explicit citation of Section 180 (suit by bailor or bailee against wrongdoer) and Section 181 (apportionment of relief/compensation) of the Indian Contract Act, 1872.",,yes
D4.6-3,YES,The bailee must return or deliver the goods according to the bailor directions without demand once the time expires or purpose is accomplished.,D4.6f1,,,yes
D4.6-4,PARTLY,"D5.2f5 states the substantive rule (either bailor or bailee may sue third party depriving/injuring goods, relief apportioned), but omits explicit citation of Sections 180 and 181.",D5.2f5,"Explicit citation of Section 180 (suit by bailor or bailee against wrongdoer) and Section 181 (apportionment of relief/compensation) of the Indian Contract Act, 1872.",,n/a
D5.1-9,YES,The creditor (pawnee) holds possession (actual or constructive) of the pledged goods.,D5.1f1 D5.1f2 D5.3f1,,,yes
D5.1-10,YES,Pledge is bailment of movable goods as security for a debt/promise; bailment is delivery of movable goods for a specific purpose to be returned/disposed of once accomplished.,D4.1f1 D4.2f2 D5.1f1 D5.1f2 D5.3f1,,,yes
D5.1-11,YES,"Bare topic (""Multiple questions on contract of pledge""); covered across D5 facts.",D5.1f1 D5.1f2 D5.1f3 D5.1f4 D5.2f1 D5.2f2 D5.2f3 D5.2f4,,,n/a
D5.1-12,YES,"Bare topic (""Two questions asked on Contract of Pledge""); covered across D5 facts.",D5.1f1 D5.1f2 D5.1f3 D5.1f4 D5.2f1 D5.2f2 D5.2f3 D5.2f4,,,n/a
D5.1-13,YES,Pledge is the bailment of goods as security for payment of a debt or performance of a promise.,D5.1f1 D5.1f2,,,yes
D5.1-14,YES,Pawnee / pledgee (the bank) holds possession during the pledge.,D5.1f1 D5.1f2 D5.3f1,,,yes
D5.1-15,YES,Ramesh Sharma (borrower) is the pawnor; Bharat Bank (lender) is the pawnee.,D5.1f1,,,yes
D5.1-16,YES,"Pledge is bailment of goods as security for debt/promise; constructive delivery includes handing over godown keys or documents of title such as bill of lading, railway receipt, warehouse keeper certificate, dock warrant.",D5.1f1 D5.1f2 D4.2f1 D7.1f5 D7.1f13,,,yes
D5.1-17,YES,Handing over warehouse/godown keys constitutes constructive delivery to create a valid pledge.,D4.2f1 D5.1f1 D5.1f2,,,yes
D5.1-18,YES,"Pawnor is owner/borrower; pawnee is lender/bank. Advantage of pledge over hypothecation: bank holds possession, gains s. 176 right of sale after reasonable notice, and prevents borrower from transferring goods to a bona fide buyer without notice.",D5.1f1 D5.1f2 D5.2f2 D5.3f2 D5.3f3,,,yes
```
