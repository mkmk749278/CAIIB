# BRBL Class Plans — D34 and D35 (Module D: Commercial & Other Laws — Information Technology Act, 2000 & CTS)

## Input Verification

- `D34_facts.csv`: **46 rows**, last ID `D27.4f9`
- `D34_questions.csv`: **13 rows**, last ID `D27.4-3`
- `D35_facts.csv`: **55 rows**, last ID `D27.9f6`
- `D35_questions.csv`: **16 rows**, last ID `D27.9-1`

---

# Class D34: Signing on a screen: the Information Technology Act

## 1. Goal & Opening

**Goal:** By the end of this class, learners can tell which documents the Information Technology Act, 2000 covers after the 2022 First Schedule amendment, explain how asymmetric keys and hash functions lock an electronic record, apply e-governance and dispatch/receipt rules, and trace the licensing and subscriber duties under the Controller of Certifying Authorities (CCA).

**Opening (Tumakuru Story):** In Tumakuru, Nagaveni's coconut oil company is renewing its working-capital limit at Kumaradhara Bank. Priyanka hands over the sanction checklist, and Raghu pulls out his phone, ready to sign the demand promissory note, the bank's power of attorney, and a land-sale agreement right on the screen. Mr. Sadashiva walks in from the coffee counter next door, smiles, and asks: *"Before you tap 'Accept', who promised what to whom—and which paper does the law still refuse to read on a screen?"* That single question unlocks the entire first half of the Information Technology Act, 2000.

## 2. Teaching Steps

### Step 1: Reach of the Act, the 2022 First Schedule Shift, and Overriding Effect

- **Territorial and extra-territorial reach (`D27.1f1`):** The IT Act, 2000 extends to the whole of India and also applies to any offence or contravention committed outside India by any person, if the act involves a computer, computer system, or computer network located in India (Sec 1(2) read with Sec 75).
- **First Schedule exclusions — updated on 26 September 2022 (`D27.1f2`, `D27.2-1`):** Under Sec 1(4) read with the First Schedule (amended by S.O. 4720(E) dated 26 September 2022), the Act does **not** apply to:
  1. Negotiable instruments, **except** a cheque and **except** a demand promissory note or bill of exchange issued in favour of or endorsed by an entity regulated by RBI, NHB, SEBI, IRDAI, or PFRDA;
  2. A power of attorney, **except** one that empowers such a regulated entity to act for the person;
  3. A trust;
  4. A will. *(Before 26 September 2022, every negotiable instrument other than a cheque, every power of attorney, and any contract for sale or conveyance of immovable property were excluded. Today, a bank's electronic demand promissory note, a PoA empowering a regulated bank, and an electronic contract for sale of immovable property are all covered by the Act.)*
- **Overriding effect with IP carve-out (`D27.1f11`):** Under Sec 81 (with proviso inserted by the 2008 Amendment), the IT Act overrides inconsistent laws, **provided** nothing in the Act restricts any person from exercising rights conferred under the Copyright Act, 1957 or the Patents Act, 1970.

### Step 2: What Counts as "Data", "Computer System", and the Key Players

- **"Data" is technology-neutral (`D27.1f5`, `D27.1-1`, `D27.1-3`):** Under Sec 2(1)(o), "data" means a representation of information, knowledge, facts, concepts, or instructions prepared in a formalised manner and intended to be, being, or having been processed in a computer system or network, in **any form**—including computer printouts, magnetic or optical storage media, punched cards, punched tapes, or stored internally in memory. It covers text, images, sound, and signals and is **not** limited to financial records.
- **"Computer system" excludes basic calculators (`D27.1f7`):** Under Sec 2(1)(l), "computer system" expressly excludes calculators that are not programmable and not capable of being used in conjunction with external files.
- **Originator, Addressee, and Intermediary (`D27.1f4`, `D27.1f6`, `D27.1f9`):**
  - **Originator** (Sec 2(1)(za)): the person who sends, generates, stores, or transmits an electronic message—**excluding** an intermediary.
  - **Addressee** (Sec 2(1)(b)): the person intended by the originator to receive the electronic record—**excluding** an intermediary.
  - **Intermediary** (Sec 2(1)(w)): explicitly includes telecom service providers, network service providers, ISPs, web-hosting providers, search engines, online payment sites, online auction sites, online marketplaces, and cyber cafes.
- **Subscriber (`D27.1f10`):** Under Sec 2(1)(zg), "subscriber" means the person in whose name an Electronic Signature Certificate is issued—not any general internet or telecom customer.

### Step 3: Locking a File — Asymmetric Crypto, Hash Functions, and Electronic Signatures

- **Asymmetric crypto system (`D27.1f3`, `D27.4f4`, `D27.1-5`, `D27.1-6`, `D27.1-7`, `D27.4-1`, `D27.4-2`, `D27.4-3`):** A secure key pair consisting of:
  - **Private key** (Sec 2(1)(zc)): used to **create** a digital signature; kept secret by the subscriber.
  - **Public key** (Sec 2(1)(zd)): used to **verify** a digital signature and **listed in the Digital Signature Certificate**; under Sec 3(3), any person can verify the electronic record using the subscriber's public key.
- **Hash function (`D27.2f1`, `D27.2f16`):** Authentication by digital signature uses an asymmetric crypto system **and** a hash function (Sec 3). Under the Explanation to Sec 3(2), a "hash function" maps or translates one sequence of bits into another, generally smaller, set (a "hash result") so that the same electronic record always yields the same hash result—a one-way, deterministic fingerprint to detect tampering.
- **Electronic signature vs Digital signature (`D27.1f8`, `D27.2f7`):** Under Sec 2(1)(ta)–(tb), "electronic signature" means authentication by a technique in the Second Schedule (such as Aadhaar eSign under Sec 3A, inserted in 2008) and **includes** digital signature; "Electronic Signature Certificate" includes Digital Signature Certificate. Under Sec 3A(2), an electronic signature is reliable only if signature creation data are linked solely to the signatory, under the signatory's exclusive control at signing, and any post-signing alteration to the signature or information is detectable.
- **Secure electronic record and secure electronic signature (`D27.2f15`):** Under Sec 14 and Sec 15, an electronic record is "secure" from the time a prescribed security procedure is applied until verification, and an electronic signature is "secure" if the signature creation data were under the signatory's exclusive control and stored/affixed in the prescribed exclusive manner.

### Step 4: Legal Recognition, E-Governance (Sec 6 vs Sec 9), Retention, Audit, E-Gazette, and E-Contracts

- **Legal recognition and e-contracts (`D27.2f2`, `D27.2f3`, `D27.2-3`):** Legal requirements for information to be in writing/printed (Sec 4) or signed (Sec 5) are satisfied in electronic form with an electronic signature. Under Sec 10A (inserted 2008), a contract formed through electronic offer, acceptance, or revocation is not unenforceable solely because electronic means were used.
- **Government agencies — Sec 6 vs Sec 9 (`D27.2f4`, `D27.1-2`):** Under Sec 6, electronic records and electronic signatures apply to Government and its agencies for filing documents, issuing licences/permits/approvals, and receiving/paying money. However, under **Sec 9**, no person has a right to insist that any Ministry, Department, or Government-funded body accept, issue, or retain documents in electronic form.
- **Retention, audit, and Electronic Gazette (`D27.2f8`, `D27.2f9`, `D27.2f10`):**
  - **Retention (Sec 7(1)):** Statutory document-retention rules are satisfied electronically if the information remains accessible for subsequent reference, stays in its original or demonstrably accurate format, and retains origin/destination/date/time details (excluding auto-generated transmission metadata). *(Sec 7(2) excludes laws that already expressly provide for electronic retention.)*
  - **Audit (Sec 7A):** Wherever any law provides for audit of documents, records, or information, it also applies to electronic records.
  - **Electronic Gazette (Sec 8 proviso):** Where a rule, regulation, order, bye-law, or notification is published in both the Official Gazette and the Electronic Gazette, the date of publication is the date of whichever Gazette was **first** published.

### Step 5: Attribution, Acknowledgement, and Time/Place of Dispatch and Receipt

- **Attribution (`D27.2f11`, `D27.2-2`):** Under Sec 11, an electronic record is attributed to the originator if sent by the originator personally, by an authorised person, or by an information system programmed by or on behalf of the originator to operate automatically.
- **Acknowledgement (`D27.2f6`, `D27.2f12`):**
  - **Stipulated binding condition (Sec 12(2)):** If the originator stipulates that the record is binding only on receipt of acknowledgement, until acknowledgement arrives the record is **deemed never to have been sent**.
  - **Not stipulated (Sec 12(3)):** If not stipulated and no acknowledgement arrives within the agreed/reasonable time, the originator may give notice setting a reasonable deadline and, if still unacknowledged, give further notice treating the record as never sent.
- **Time of dispatch (`D27.2f5`):** Under Sec 13(1), unless otherwise agreed, dispatch occurs when the electronic record enters a computer resource **outside the control of the originator** (not when the addressee reads it).
- **Time of receipt (`D27.2f13`):** Under Sec 13(2), if the addressee designated a computer resource, receipt occurs when the record enters it—or, if sent to a non-designated resource, when **retrieved** by the addressee. If no resource was designated, receipt occurs when it enters the addressee's computer resource.
- **Place of dispatch and receipt (`D27.2f14`):** Under Sec 13(3)–(5), an electronic record is deemed despatched at the originator's place of business and received at the addressee's place of business (principal place if multiple; usual residence if none; registered office for a body corporate), regardless of where the mail server sits.

### Step 6: The Root Authority — Controller of Certifying Authorities (CCA) and CA Licensing

- **Role and functions (`D27.3f1`, `D27.3f10`, `D27.3-1`):** Central Government appoints the Controller of Certifying Authorities (CCA) as India's Root Certifying Authority to supervise Certifying Authorities (CAs), certify their public keys, and lay down standards. Under **Sec 18(g)**, the CCA specifies the **form and content** of an Electronic Signature Certificate (including DSC) and the key.
- **Grant, fee caps, and renewal (`D27.3f2`, `D27.3f5`, `D27.3f6`):**
  - Any eligible person may apply for a CA licence (valid for 5 years under rules; non-transferable and non-heritable); the Controller grants or rejects after giving a reasonable opportunity of being heard.
  - **Application fee cap (Sec 22(2)(c)):** must include certification practice statement, identification procedures statement, and fee **not exceeding ₹25,000**.
  - **Renewal (Sec 23):** fee **not exceeding ₹5,000**, filed **not less than 45 days** before expiry.
- **Suspension, revocation, 24×7 database, and surrender penalty (`D27.3f3`, `D27.3f7`, `D27.3f9`):**
  - The Controller may revoke a CA's licence for false statements, breach of conditions, or contravention, and may suspend it pending inquiry for up to **10 days without a hearing** (beyond 10 days requires show-cause opportunity).
  - Under Sec 26(2) proviso, the Controller's database of suspension/revocation notices must be accessible via a **round-the-clock (24×7) website**.
  - Under Sec 33(1)–(2) (amended by **Jan Vishwas Act, 2023 w.e.f. 30 Nov 2023**), a suspended/revoked CA must immediately surrender its licence; failure attracts a civil **penalty up to ₹5 lakh** (decriminalised from the old 6 months / ₹10,000).
- **Foreign CAs, investigation, and security (`D27.3f4`, `D27.3f8`):**
  - Recognition of a foreign CA (Sec 19) requires **previous approval of the Central Government**.
  - Under Sec 28(2), while investigating contraventions, the Controller exercises powers of Income-tax authorities under Chapter XIII of the Income-tax Act, 1961 *(note: the IT Act text still cites the 1961 Act, though the Income-tax Act, 2025 replaced it from 1 April 2026)*.
  - Under Sec 29, the Controller may access any computer system/data on reasonable suspicion of contravention; under Sec 30, every CA must use hardware, software, and procedures secure from intrusion and misuse.

### Step 7: Electronic Signature Certificates — Issue, Suspension, Revocation, and Subscriber Duties

- **Application and rejection (`D27.4f1`, `D27.4f6`):** Any person may apply to a CA for an Electronic Signature Certificate with a fee **not exceeding ₹25,000** (Sec 35(2)) and certification practice statement. Under Sec 35(4) proviso, a CA may reject an application only for **reasons recorded in writing** and after giving a reasonable opportunity of showing cause.
- **Suspension (`D27.4f2`):** A CA may suspend a DSC on subscriber request or in public interest, for **not more than 15 days** without giving the subscriber an opportunity of being heard *(contrast: 10 days for a CA licence)*.
- **Revocation (`D27.4f3`, `D27.4f7`):** A CA may revoke a DSC on subscriber request, subscriber's death, dissolution of a firm/company, material falsity, private key compromise, or insolvency. Under Sec 38(3)–(4), revocation under Sec 38(2) requires an opportunity of being heard and must be communicated to the subscriber; notice of suspension/revocation must be published in the repository (Sec 39).
- **Deemed acceptance and private key duty (`D27.4f5`, `D27.4f8`, `D27.4f9`):**
  - Under Sec 41(1)–(2), a subscriber is deemed to have accepted a DSC by publishing or authorising its publication, thereby certifying possession of the corresponding private key and truth of all representations.
  - Under Sec 42(1)–(2), the subscriber must exercise reasonable care to retain control of the private key, prevent disclosure, and report any compromise to the CA without delay. Under the **Explanation to Sec 42(2)**, the subscriber **remains legally liable** for misuse of a compromised private key **until the subscriber informs the CA**.

## 3. Depth Guide

- **Master cold (repeatedly tested):** Definition of `data` u/s 2(1)(o) (asked 9×), CCA supervision & Sec 18(g) form/content (asked 3×), private key (creates) vs public key (verifies & listed in DSC), Sec 6 vs Sec 9 for Government agencies, and the 26 Sep 2022 First Schedule amendment covering bank electronic DPNs, regulated-entity PoAs, and property sale contracts.
- **Solid working grasp:** Sec 11 attribution (including automated systems), Sec 12(2) vs 12(3) acknowledgement, Sec 13 dispatch/receipt time & place (designated vs non-designated resource, place of business vs server location), CA fee caps (₹25,000 / ₹5,000) & 45-day renewal, 10-day vs 15-day suspension caps, and Sec 33(2) ₹5 lakh decriminalised penalty.
- **Quick awareness:** Sec 2(1)(l) non-programmable calculator exclusion, Sec 8 first-published Gazette rule, Sec 28(2) Income-tax Act Chapter XIII powers, and Sec 81 Copyright/Patents proviso.

## 4. Common Confusions (Exam Traps)

1. **"Electronic bank DPNs and property sale contracts are outside the IT Act."** — Wrong since **26 September 2022** (S.O. 4720(E)): First Schedule now covers DPNs/BoEs in favour of or endorsed by RBI/NHB/SEBI/IRDAI/PFRDA regulated entities, PoAs empowering them, and contracts for sale/conveyance of immovable property. Trusts and wills remain excluded.
2. **"Private key is listed in the DSC / public key creates the signature."** — Backwards. The **private key** creates the digital signature and stays secret; the **public key** verifies it and is listed in the DSC.
3. **"Sec 6 means citizens can force a Government office to accept e-filings."** — No. Sec 6 enables Government e-governance, while **Sec 9** expressly bars anyone from insisting that Government accept or issue records electronically.
4. **"Intermediary is treated as the originator or addressee."** — No. Sec 2(1)(za) and Sec 2(1)(b) expressly exclude intermediaries from both definitions.
5. **"10 days vs 15 days suspension without hearing."** — CA licence suspension without hearing is capped at **10 days** (Sec 25), whereas DSC suspension without hearing is capped at **15 days** (Sec 37).

## 5. Mind Map

- **IT Act Foundations (D34)**
  - **Reach & Exclusions**
    - Whole India + extra-territorial
    - First Schedule (2022 shift)
    - Trusts & wills excluded
    - Sec 81: Copyright/Patents safe
  - **Core Definitions**
    - Data: any form
    - Calc excluded: non-programmable
    - Originator/Addressee ≠ Intermediary
    - Subscriber holds ESC
  - **Signatures & Crypto**
    - Private key signs
    - Public key verifies
    - Hash: one-way digest
    - Sec 3A: reliable eSign
  - **E-Governance & Rules**
    - Sec 6 enabled; Sec 9 no right
    - Sec 7 retention; 7A audit
    - Sec 8: first Gazette wins
    - Sec 10A: valid e-contracts
    - Sec 11–13: attribution & receipt
  - **CCA & DSC Lifecycle**
    - CCA: Root + Sec 18(g)
    - CA fee ≤ ₹25k; renewal ≤ ₹5k
    - Renew ≥ 45 days early
    - Suspend: CA 10d / DSC 15d
    - Sec 33(2): ₹5L penalty
    - Compromised key: liable till notice

## 6. Worked Sums (Basic Calculator)

### Sum 1: CA Licence Renewal Deadline and Fee Cap Comparison

**Problem:** Malabar CertTrust Pvt Ltd holds a 5-year CA licence expiring on **31 March 2027**. Under Sec 23 of the IT Act, 2000, what is the latest date by which it must apply for renewal, and how much lower is the statutory renewal fee cap than the initial licence fee cap under Sec 22(2)(c)?

**Work-through 1 (Step-by-step subtraction):**

- Count 45 days backwards from 31 March 2027:
  - Days in March up to 31 March = 31 days.
  - Remaining days to subtract in February 2027 (non-leap year, 28 days) = `45 - 31 = 14` days.
  - `28 - 14 = 14` → **14 February 2027**.
- Fee cap difference: `25,000 - 5,000 = ₹20,000`.

**Work-through 2 (Forward verification):**

- From 14 February 2027 to 28 February 2027 = `28 - 14 = 14` days.
- Add 31 days of March = `14 + 31 = 45` days exactly (meets "not less than 45 days before expiry").
- Fee cap check: `₹5,000 + ₹20,000 = ₹25,000`. Verified.

### Sum 2: Suspension Gap & Jan Vishwas Penalty Multiple

**Problem:** Compare the maximum no-hearing suspension period for a DSC (Sec 37) against a CA licence (Sec 25), and compute how many times the maximum monetary penalty under Sec 33(2) increased after the Jan Vishwas Act, 2023 replaced the old ₹10,000 fine cap with ₹5,00,000.

**Work-through 1:**

- Suspension difference: `15 - 10 = 5` days longer for a DSC.
- Penalty multiple: `5,00,000 / 10,000 = 50` times.

**Work-through 2 (Reverse check):**

- `10 + 5 = 15` days; `10,000 × 50 = 5,00,000`. Verified.

## 7. Case Study & Practice Questions

### 5-Mark Case Study: Kochi FinTech Solutions Ltd

**Facts:** Kochi FinTech Solutions Ltd (registered office in Kochi, Kerala; mail server hosted in Singapore) executes an electronic demand promissory note in favour of Ernakulam Urban Bank (an RBI-regulated bank) and emails a loan acceptance notice from Managing Director Sajith Nair's office. Ernakulam Urban Bank had designated `credit@ernakulamurban.in` for formal notices, but Operations Head Anjali Menon accidentally sent the acceptance to a personal clerk's address, which the clerk opened two days later. Meanwhile, Sajith Nair's DSC private key token was misplaced on Monday; he reported the compromise to Malabar CertTrust Pvt Ltd on Wednesday, after an unauthorised filing was signed on Tuesday.

**Questions:**

1. Is the electronic demand promissory note valid under the IT Act, 2000?
2. When and where is the loan acceptance legally deemed received?
3. Who bears legal liability for Tuesday's unauthorised filing using Sajith Nair's private key?
4. If Malabar CertTrust Pvt Ltd wants to suspend Sajith Nair's DSC in public interest without a hearing, what is the maximum duration?

**Model Answers:**

1. **Yes.** Under the First Schedule as amended by S.O. 4720(E) dated 26 September 2022 (`D27.1f2`), a demand promissory note issued in favour of an RBI-regulated entity is covered by the IT Act.
2. **Time:** When **retrieved** by the addressee (two days later), because it was sent to a non-designated computer resource (Sec 13(2), `D27.2f13`). **Place:** Ernakulam Urban Bank's place of business/registered office, not Singapore where the server is located (Sec 13(3)–(5), `D27.2f14`).
3. **Sajith Nair (the subscriber).** Under the Explanation to Sec 42(2) (`D27.4f9`), a subscriber remains legally liable for misuse of a compromised private key until informing the CA (Wednesday).
4. **Up to 15 days** without a hearing (Sec 37, `D27.4f2`); beyond 15 days requires an opportunity of being heard.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Which device is expressly excluded from "computer system" under Sec 2(1)(l) of the IT Act, 2000?**
   - *Answer:* Calculators that are not programmable and not capable of being used in conjunction with external files (`D27.1f7`).
2. **A Central Government notification is published in the Electronic Gazette on 4 May and in the printed Official Gazette on 9 May. Under Sec 8 proviso, what is its legal date of publication?**
   - *Answer:* **4 May**—the date of whichever Gazette was first published (`D27.2f10`).
3. **An originator stipulates that an electronic offer is binding only upon receipt of acknowledgement, and none is received. What is the legal status under Sec 12(2)?**
   - *Answer:* The electronic record is **deemed never to have been sent** (`D27.2f6`).
4. **What prior approval is mandatory before the Controller can recognise a foreign Certifying Authority under Sec 19?**
   - *Answer:* **Previous approval of the Central Government** (`D27.3f4`).
5. **Under Sec 81 proviso of the IT Act, 2000, rights under which two intellectual property statutes cannot be restricted by the IT Act?**
   - *Answer:* The **Copyright Act, 1957** and the **Patents Act, 1970** (`D27.1f11`).

## 8. Homework

1. Write down the 4 items still excluded by the First Schedule (and the exact 2022 bank/regulated-entity carve-ins) on one index card.
2. Draw a 2-column table contrasting **CA Licence** (₹25k app / ₹5k renewal / 45 days / 10-day suspension / ₹5L surrender penalty) with **DSC** (₹25k max fee / 15-day suspension / written reasons + show-cause before rejection / subscriber liable till CA notified).

## 9. Coverage Map (D34)

```
lesson,step,fids,qids
D34,1,D27.1f1 D27.1f2 D27.1f11,D27.2-1
D34,2,D27.1f4 D27.1f5 D27.1f6 D27.1f7 D27.1f9 D27.1f10,D27.1-1 D27.1-3
D34,3,D27.1f3 D27.1f8 D27.2f1 D27.2f7 D27.2f15 D27.2f16 D27.4f4,D27.1-5 D27.1-6 D27.1-7 D27.4-1 D27.4-2 D27.4-3
D34,4,D27.2f2 D27.2f3 D27.2f4 D27.2f8 D27.2f9 D27.2f10,D27.1-2 D27.2-3
D34,5,D27.2f5 D27.2f6 D27.2f11 D27.2f12 D27.2f13 D27.2f14,D27.2-2
D34,6,D27.3f1 D27.3f2 D27.3f3 D27.3f4 D27.3f5 D27.3f6 D27.3f7 D27.3f8 D27.3f9 D27.3f10,D27.3-1
D34,7,D27.4f1 D27.4f2 D27.4f3 D27.4f5 D27.4f6 D27.4f7 D27.4f8 D27.4f9,
```

---

# Class D35: Misuse, penalties, and the cheque that became a picture

## 1. Goal & Opening

**Goal:** By the end of this class, learners can distinguish civil penalties (updated for the Jan Vishwas Act, 2023 and the 3-phase DPDP Rules 2025 transition) from criminal cyber offences, trace appeals from the Adjudicating Officer to TDSAT and the High Court, apply investigation and protected-system rules, and explain Cheque Truncation System (CTS) duties under the NI Act and IT Act Sec 81A.

**Opening (Tumakuru Story):** Back in Tumakuru, an unauthorised login hits Raghu's office computer, copies customer KYC files, and alters the scanned image of a supplier cheque before it reaches Kumaradhara Bank's clearing desk. Priyanka halts the clearing run immediately. Mr. Sadashiva sets down his coffee cup and asks four crisp questions: *"Who pays civil compensation, who faces prison, which tribunal hears the appeal—and once a cheque becomes a picture, who keeps the original paper?"*

## 2. Teaching Steps

### Step 1: Civil Liability — Sec 43, Sec 43A & the 3-Phase DPDP Transition, and Jan Vishwas 2023 Penalty Hikes

- **Sec 43 civil compensation (`D27.5f3`, `D27.5-1`):** Unauthorised access, downloading, virus introduction, damage, disruption, or denial of access to a computer system makes the person liable to pay damages by way of compensation to the affected person. *(The 2008 Amendment removed the old ₹1 crore ceiling.)*
- **Sec 43A data negligence & DPDP 3-phase commencement (`D27.5f4`, `D27.5f10`):** Under Sec 43A, a body corporate handling sensitive personal data or information that is negligent in maintaining reasonable security practices is liable to pay compensation. Under the **DPDP Act, 2023** (enacted 11 Aug 2023) and **DPDP Rules, 2025** (G.S.R. 846(E), notified 13 Nov 2025), commencement runs in **3 phases**:
  1. **13 Nov 2025:** Data Protection Board & RTI Sec 8(1)(j) amendment (s. 44(3));
  2. **13 Nov 2026:** Consent Manager registration (s. 6(9), Rule 4);
  3. **13 May 2027:** Core Data Fiduciary obligations, penalties up to ₹250 crore, and **omission of IT Act Sec 43A** (s. 44(2)). *Critical exam point:* **Sec 43A remains in force until 12 May 2027** (active on 24 December 2026).
- **Sec 44 & Sec 45 hikes under Jan Vishwas Act, 2023 (w.e.f. 30 Nov 2023) (`D27.5f5`, `D27.5f12`, `D27.5-7`):**
  - **Sec 44(a)** (failure to furnish document/return/report): hiked 10× to **up to ₹15 lakh** (old: ₹1.5 lakh).
  - **Sec 44(b)** (failure to file return/info within time): hiked 10× to **up to ₹50,000 per day** (old: ₹5,000/day).
  - **Sec 44(c)** (failure to maintain books/records): hiked 10× to **up to ₹1 lakh per day** (old: ₹10,000/day).
  - **Sec 45** (residuary contravention): **penalty up to ₹1 lakh PLUS compensation** to the affected person up to **₹10 lakh** (intermediary, company, or body corporate) or **₹1 lakh** (any other person) *(old: compensation OR penalty up to ₹25,000)*.

### Step 2: Adjudication, Compounding, Recovery, and Intermediary Safe Harbour

- **Adjudicating Officer (AO) rank, cap, and widened scope (`D27.5f1`, `D27.5f2`, `D27.5f13`, `D27.6f1`, `D27.5-2`, `D27.5-3`):**
  - Appointed by Central Government; rank **not below Director to Government of India** or equivalent State officer.
  - Handles claims for injury or damage **not exceeding ₹5 crore**; claims **above ₹5 crore** go to the competent **civil court**.
  - Post-Jan Vishwas Act, 2023 (w.e.f. 30 Nov 2023), Sec 46(1) extends AO jurisdiction to the **entire Act** (previously limited to Chapter IX).
- **Quantum factors (Sec 47) (`D27.5f14`):** The AO must consider (a) quantifiable gain of unfair advantage, (b) amount of loss caused to any person, and (c) repetitive nature of the default.
- **Compounding of contraventions (Sec 63) & recovery (Sec 64) (`D27.5f15`, `D27.5f16`):**
  - Under Sec 63, any contravention may be compounded (before or after adjudication) by the Controller/authorised officer or AO for up to the maximum penalty; barred if repeated within **3 years** (after 3 years it counts as a first contravention).
  - Under Sec 64, unpaid penalty or compensation is recovered as an **arrear of land revenue**, and the licence or Electronic Signature Certificate stands **suspended** till paid.
- **Intermediary safe harbour (Sec 79) (`D27.5f9`):** An intermediary gets immunity for third-party information/data/links only if its role is limited to access/conduit/hosting, it does not initiate/select receiver/modify content, and it observes due diligence under the **IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021** (amended 2022/2023, replacing the 2011 Rules). Safe harbour is lost if the intermediary conspires/abets, fails due diligence, or ignores actual-knowledge takedown orders (Sec 79(3)).

### Step 3: Appeals & UNCITRAL Roots — TDSAT (4 Acts, 45 Days) and High Court (60 + 60 Days)

- **UNCITRAL Model Law origin (`D27.6f9`, `D27.6-4`):** The IT Act, 2000 gives effect to **UN General Assembly Resolution A/RES/51/162 dated 30 January 1997** adopting the **UNCITRAL Model Law on Electronic Commerce**.
- **TDSAT as Appellate Tribunal (`D27.6f2`, `D27.6f4`, `D27.6f10`, `D27.6f11`, `D27.6-1`, `D27.6-2`, `D27.6-3`, `D27.6-5`, `D27.6-6`, `D27.6-7`):**
  - Under Sec 48(1) (substituted by **Finance Act, 2017 w.e.f. 26 May 2017**), the **Telecom Disputes Settlement and Appellate Tribunal (TDSAT)** (established under Sec 14 TRAI Act, 1997) replaced the Cyber Appellate Tribunal (omitting ss. 49–52C, 53, 54, 56).
  - **4 Acts under TDSAT:** (1) TRAI Act, 1997; (2) IT Act, 2000; (3) **AERA Act, 2008** (Sec 17, amended by Finance Act, 2017 Sec 170); and (4) **Aadhaar Act, 2016** (Sec 33C(1), inserted by 2019 Amendment).
  - **Filing window:** Appeal against a Controller or AO order lies to TDSAT within **45 days** (condonable for sufficient cause); **no appeal** lies against a **consent order**.
- **Disposal target, procedure, and civil court bar (`D27.6f5`, `D27.6f6`, `D27.6f7`):**
  - TDSAT must endeavour to dispose of appeals within **6 months** (Sec 57(6)).
  - Under Sec 58(1)–(2), TDSAT is **not bound by CPC 1908**, is guided by natural justice, and has Civil Court powers (summoning witnesses on oath, discovery/production of e-records, affidavits, commissions, reviewing its own decisions, ex parte/default disposal).
  - Under Sec 61, **civil courts are barred** from entertaining matters within AO/TDSAT jurisdiction or granting injunctions.
- **Appeal to High Court (Sec 62) (`D27.6f3`, `D27.6f8`):** Appeal from TDSAT lies to the High Court within **60 days** on any question of **fact or law**; the High Court may condone delay for sufficient cause for a further period **not exceeding 60 days** (**max 120 days total**).

### Step 4: Core Cyber Offences (Sec 65–67B) and Jan Vishwas 2023 Decriminalisation

- **Core offences & fine caps (`D27.5f6`, `D27.5f8`, `D27.5f11`, `D27.5f18`, `D27.5f19`, `D27.5f20`, `D27.5-4`, `D27.5-6`):**
  - **Sec 65** (tampering with computer source code): up to **3 years**, or fine up to **₹2 lakh**, or both.
  - **Sec 66** (dishonestly/fraudulently doing any Sec 43 act): up to **3 years**, or fine up to **₹5 lakh**, or both.
  - **Sec 66B** (dishonestly receiving/retaining stolen computer resource/communication device): up to **3 years**, or fine up to **₹1 lakh**, or both.
  - **Sec 66C** (identity theft) & **Sec 66D** (cheating by personation using computer resource): up to **3 years** AND fine up to **₹1 lakh**. *(Note: exam Q `D27.5-6` pairs this with Prevention of Corruption Act Sec 7, taught in D36.)*
  - **Sec 66E** (violation of privacy — private area image): up to **3 years**, or fine up to **₹2 lakh**, or both.
  - **Sec 66F** (cyber terrorism): imprisonment **up to life** (the only IT Act offence with life imprisonment).
  - **Sec 67** (obscene material): 1st conviction up to **3 years + ₹5 lakh**; subsequent up to **5 years + ₹10 lakh**.
  - **Sec 67A** (sexually explicit) & **Sec 67B** (child sexual abuse material; child = under 18): 1st conviction up to **5 years + ₹10 lakh**; subsequent up to **7 years + ₹10 lakh**.
- **Sec 66A struck down & omitted (`D27.5f17`):** Struck down in *Shreya Singhal v. Union of India* (2015) under Art 19(1)(a), and formally **omitted** by the Jan Vishwas Act, 2023 w.e.f. 30 Nov 2023.
- **Jan Vishwas 2023 decriminalisation (`D27.5f7`):** Imprisonment was **removed** (converted to civil penalties) w.e.f. 30 Nov 2023 for:
  - **Sec 67C(2)** (failure to preserve intermediary info), **Sec 68(2)** (failure to comply with Controller direction), and **Sec 72A** (disclosure of info in breach of lawful contract): now **penalty up to ₹25 lakh** each.
  - **Sec 72** (breach of confidentiality/privacy) and **Sec 33(2)** (licence not surrendered): now **penalty up to ₹5 lakh** each.

### Step 5: Surveillance, Blocking, Certificate Offences, Confiscation, and Corporate Liability

- **Interception & website blocking (`D27.5f21`, `D27.5-5`):**
  - **Sec 69:** Central **or State** Government may direct interception, monitoring, or decryption of computer information; failure to assist carries up to **7 years + fine**.
  - **Sec 69A:** Only **Central Government** may direct blocking for public access; failure to comply carries up to **7 years + fine**.
- **Traffic data monitoring (`D27.5f22`):** Under **Sec 69B(4)** (amended by Jan Vishwas Act, 2023 w.e.f. 30 Nov 2023), an intermediary failing to assist Central Government in monitoring/collecting traffic data faces up to **1 year** imprisonment and fine up to **₹1 crore** *(reduced from 3 years + unlimited fine)*.
- **Certificate offences still criminal (`D27.5f23`):** **Sec 71** (misrepresentation to Controller/CA), **Sec 73** (publishing false/unaccepted/revoked ESC), and **Sec 74** (fraudulent/unlawful ESC) remain criminal offences carrying up to **2 years**, or fine up to **₹1 lakh**, or both *(NOT decriminalised by Jan Vishwas 2023)*.
- **Confiscation & company liability (`D27.5f24`, `D27.5f25`):**
  - **Sec 76:** Contravening computer/storage media/accessories are liable to confiscation, **except** where the court is satisfied the possessor is not responsible.
  - **Sec 85:** For contraventions by a company (expressly **including a partnership firm** or association of individuals), every person in charge and responsible is liable unless proving lack of knowledge or due diligence; any consenting, conniving, or neglectful director/partner/manager/officer is also liable.

### Step 6: Protected Systems, Critical Information Infrastructure, NCIIPC, and CERT-In

- **Protected systems & CII (`D27.8f2`, `D27.8f3`, `D27.8f4`, `D27.8-1`):**
  - Under Sec 70(1) Explanation, **Critical Information Infrastructure (CII)** means computer resources whose incapacitation or destruction would have a debilitating impact on national security, economy, public health, or safety. **NCIIPC** is designated under Sec 70A.
  - The **appropriate Government** (Central or State) may by Gazette notification declare any computer resource affecting CII a **"protected system"** (Sec 70(1)), and **by order in writing** authorise who may access it (Sec 70(2)). Central Government prescribes security practices (Sec 70(4)).
- **10-year punishment (`D27.5f27`, `D27.8f1`):** Under **Sec 70(3)**, anyone who secures access **or attempts to secure access** to a protected system faces imprisonment up to **10 years AND fine** (cognizable, non-bailable, and non-compoundable).
- **CERT-In & Jan Vishwas 100× fine hike (`D27.5f26`, `D27.8f5`):**
  - Sec 70B designates **CERT-In**. Under **Sec 70B(7)** (amended by Jan Vishwas Act, 2023 w.e.f. 30 Nov 2023), failure to provide information or comply with CERT-In directions under Sec 70B(6) carries up to **1 year** imprisonment, or fine **up to ₹1 crore** (hiked 100× from ₹1 lakh), or both.
  - Under **Sec 70B(8)**, no court may take cognizance of a Sec 70B offence except on a **complaint by an authorised CERT-In officer**.

### Step 7: Investigation, Cognizability, Bail, Compounding, and Examiner of Electronic Evidence

- **Investigating rank & public-place powers (`D27.7f1`, `D27.7f2`, `D27.7f6`):**
  - Under Sec 78 (amended 2008), a police officer **not below the rank of Inspector** investigates IT Act offences *(lowered from DSP in 2008)*.
  - Under Sec 80(1), a police officer not below Inspector (or authorised Central/State officer) may enter any public place and search/arrest without warrant. Under Sec 80(2), a non-police authorised officer making an arrest must without unnecessary delay produce the person before a **Magistrate** or **SHO**.
- **Cognizable, bailable, and compoundable (`D27.7f3`, `D27.7f4`):**
  - **Sec 77B:** Offences punishable with **3 years and above** are **cognizable**; offences punishable with **3 years** are **bailable**. *(So Sec 66 is cognizable AND bailable!)*
  - **Sec 77A:** Offences punishable with **3 years or less** may be compounded by a competent Court—**excluding** repeat offenders or offences affecting socio-economic conditions, a child, or a woman.
- **Examiner of Electronic Evidence (`D27.7f5`):** Under **Sec 79A**, Central Government may by Gazette notification specify any **Central or State Government Department, body, or agency** (not private labs) as an Examiner of Electronic Evidence.

### Step 8: The Cheque That Became a Picture — CTS Rules under NI Act & IT Act Sec 81A

- **Expanded cheque definition & statutory bridge (`D27.9f1`, `D27.9f2`, `D27.9f3`, `D27.9-1`):**
  - IT Act, 2000 originally amended IPC, Indian Evidence Act 1872, Bankers' Books Evidence Act 1891, and RBI Act 1934; electronic and truncated cheques were inserted into **NI Act Sec 6** by the **NI (Amendment and Miscellaneous Provisions) Act, 2002** (w.e.f. 6 Feb 2003).
  - Under **NI Act Sec 6**, "cheque" includes both an **electronic image of a truncated cheque** and a **cheque in electronic form**; terms like digital signature, asymmetric crypto system, computer resource, and electronic form borrow their meanings directly from the IT Act, 2000.
- **CTS operational duties (`D27.9f4`, `D27.9f5`):**
  - **Sec 64(2):** Drawee bank may demand further information or the **physical truncated cheque** on reasonable suspicion of fraud or forgery.
  - **Sec 81(2)–(3):** The **presenting/collecting banker** (who received payment)—not the drawee bank—retains the physical truncated cheque; a paying-bank certificate on the image printout is prima facie proof of payment.
  - **Sec 89(2)–(3):** Any difference in apparent tenor between the electronic image and the truncated cheque is a **material alteration**; the bank/clearing house must ensure exactness of apparent tenor.
  - **Sec 131 Explanation II:** The collecting banker must verify **prima facie genuineness** and apparent fraud/forgery/tampering before truncation to keep statutory protection.
- **IT Act Sec 81A (`D27.9f6`):** The IT Act applies to electronic cheques and truncated cheques subject to modifications notified by the **Central Government in consultation with RBI** (laid before each House of Parliament for 30 days).

## 3. Depth Guide

- **Master cold (repeatedly tested):** TDSAT as Appellate Tribunal (asked 11×; merged 26 May 2017; 4 Acts; 45-day window; 60+60 day HC appeal), Jan Vishwas 2023 changes (Sec 44 10× hikes, Sec 45 ₹1L + ₹10L/₹1L, decriminalised ss. 33(2)/67C(2)/68(2)/72/72A, Sec 70B(7) ₹1 cr, Sec 66A omitted), AO rank (Director) & ₹5 cr cap, Sec 43A still active till 13 May 2027, Sec 70(3) 10-year protected system penalty, and NI Act CTS rules (Sec 6, 64(2), 81(2), 89(2)–(3), 131 Expl. II).
- **Solid working grasp:** Sec 65–67B fine/prison tiers, Sec 77A/77B (Inspector rank, 3-year = cognizable & bailable), Sec 79 safe harbour under 2021 Rules, Sec 63 compounding vs Sec 77A compounding, and Sec 81A Central Govt + RBI notification.
- **Quick awareness:** UNGA Res A/RES/51/162 (30 Jan 1997), Sec 69 vs 69A (Central+State vs Central only), Sec 76 innocent-possessor carve-out, Sec 79A Government-only Examiners, and Sec 70B(8) CERT-In complaint requirement.

## 4. Common Confusions (Exam Traps)

1. **"Sec 43A is already repealed by the DPDP Act."** — Wrong. DPDP Act Sec 44(2) omitting Sec 43A takes effect only on **13 May 2027** (Phase 3 of G.S.R. 846(E)); Sec 43A remains in force today.
2. **"Sec 67C(2), 68(2), 72, and 72A still carry imprisonment, and Sec 70B(7) fine is ₹1 lakh."** — Outdated pre-2023 text! Jan Vishwas Act, 2023 decriminalised ss. 67C(2)/68(2)/72A (₹25L penalty) and s. 72 (₹5L penalty), and raised s. 70B(7) fine 100× to **₹1 crore**.
3. **"All cognizable IT Act offences are non-bailable."** — No. Under **Sec 77B**, 3-year offences (like Sec 66) are **cognizable AND bailable**.
4. **"The drawee/paying bank keeps the physical truncated cheque after CTS payment."** — Wrong. Under **NI Act Sec 81(2)**, the **presenting/collecting banker** retains it; the drawee bank can only demand it on reasonable suspicion under Sec 64(2).
5. **"TDSAT hears appeals only under TRAI and IT Acts."** — No. TDSAT hears appeals under **four** Acts: TRAI Act 1997, IT Act 2000, AERA Act 2008, and Aadhaar Act 2016.

## 5. Mind Map

- **Misuse, Appeals & CTS (D35)**
  - **Civil Penalties (Post-2023)**
    - Sec 43: uncapped comp
    - Sec 43A: active till 13 May 2027
    - Sec 44: ₹15L / ₹50k/d / ₹1L/d
    - Sec 45: ₹1L + ₹10L/₹1L
    - AO: Director, ≤ ₹5 cr
    - Sec 64: land revenue arrear
  - **Appeals & Safe Harbour**
    - TDSAT: 45d (4 Acts)
    - High Court: 60d (+60d)
    - Sec 61: civil courts barred
    - Sec 79: 2021 Rules due diligence
    - UNCITRAL: 30 Jan 1997
  - **Offences & Protected Systems**
    - Sec 65/66: 3y + ₹2L/₹5L
    - Sec 66B/C/D: 3y + ₹1L
    - Sec 66F: life (cyber terror)
    - Sec 70(3): 10y (attempt too)
    - Sec 70B(7): 1y / ₹1 cr
    - Decriminalised: 67C/68/72/72A
  - **Investigation & CTS**
    - Inspector rank (Sec 78/80)
    - Sec 77B: 3y = cognizable + bailable
    - Sec 77A: compound ≤ 3y
    - CTS: Sec 6/64/81/89/131
    - Sec 81A: CG + RBI rules

## 6. Worked Sums (Basic Calculator)

### Sum 1: Continuing Daily Penalties under Sec 44(b) & 44(c) (Post-Jan Vishwas 2023)

**Problem:** A regulated intermediary delays filing a statutory return by **12 days** (Sec 44(b)) and fails to maintain required electronic books of account for **8 days** (Sec 44(c)). Compute its maximum statutory penalty today (post-30 Nov 2023) and compare it with the old pre-2023 maximum.

**Work-through 1 (Direct multiplication):**

- Sec 44(b) post-2023: `12 × 50,000 = ₹6,00,000`.
- Sec 44(c) post-2023: `8 × 1,00,000 = ₹8,00,000`.
- Total post-2023 maximum: `6,00,000 + 8,00,000 = ₹14,00,000`.
- Pre-2023 total: `(12 × 5,000) + (8 × 10,000) = 60,000 + 80,000 = ₹1,40,000`.

**Work-through 2 (10× check):**

- Every Sec 44 rate rose exactly 10×: `1,40,000 × 10 = ₹14,00,000`. Verified.

### Sum 2: Appeal Deadlines — AO to TDSAT to High Court

**Problem:** An Adjudicating Officer's order is received on **10 January 2027**. What is the last date to appeal to TDSAT (45 days)? If TDSAT's final order is later received on **1 September 2027**, what is the standard last date to appeal to the High Court (60 days), and the absolute outer limit with maximum condonation (60 + 60 days)?

**Work-through 1 (Calendar count):**

- **AO → TDSAT (45 days from 10 Jan 2027):** Days left in Jan = `31 - 10 = 21` days. Remaining = `45 - 21 = 24` days in Feb → **24 February 2027**.
- **TDSAT → High Court standard (60 days from 1 Sep 2027):** Days left in Sep = `30 - 1 = 29` days. Remaining = `60 - 29 = 31` days in Oct → **31 October 2027**.
- **Max condonation (+60 days from 31 Oct 2027):** All of Nov = 30 days; remaining = `60 - 30 = 30` days in Dec → **30 December 2027**.

**Work-through 2 (Total-day check):**

- `21 + 24 = 45` days.
- `29 + 31 = 60` days; `60 + 30 + 30 = 120` days total. Verified.

## 7. Case Study & Practice Questions

### 5-Mark Case Study: Nagpur Vidarbha Mercantile Bank & Wardha Agro Mills

**Facts:** Santosh Joshi, an outside IT vendor, dishonestly enters Nagpur Vidarbha Mercantile Bank's customer server without authority, downloads customer records, and causes ₹4.2 crore in quantified loss. Separately, Branch Clearing Officer Hemant Deshmukh processes a truncated cheque drawn by customer Pallavi Kulkarni in favour of Wardha Agro Mills Pvt Ltd; the electronic image omits a crossing that was present on the paper cheque, and the paying bank suspects tampering and asks to see the physical cheque.

**Questions:**

1. Which forum has jurisdiction to adjudicate the bank's ₹4.2 crore civil compensation claim, and what is the minimum rank of that officer?
2. If Santosh Joshi is prosecuted criminally under Sec 66, is the offence cognizable and bailable, and what is the minimum rank of the investigating police officer?
3. Under NI Act CTS rules, what is the legal effect of the missing crossing in the electronic image, and who retains the physical truncated cheque after payment?
4. Can the paying bank legally demand the physical truncated cheque before paying?

**Model Answers:**

1. The **Adjudicating Officer** (since ₹4.2 crore ≤ ₹5 crore cap, `D27.5f2`, `D27.6f1`), who must be **not below the rank of Director to Government of India** or equivalent State rank (`D27.5f1`).
2. Under **Sec 77B** (`D27.7f3`), Sec 66 (punishable up to 3 years) is **cognizable AND bailable**. The minimum investigating rank is **Inspector** (Sec 78, `D27.7f1`).
3. Under **NI Act Sec 89(2)** (`D27.9f4`), any difference in apparent tenor between the electronic image and the truncated cheque is a **material alteration**. Under **Sec 81(2)** (`D27.9f4`), the **presenting/collecting banker** retains the physical truncated cheque after payment.
4. **Yes.** Under **NI Act Sec 64(2)** (`D27.9f4`), the drawee bank may demand further information or the physical truncated cheque on reasonable suspicion of fraud or forgery.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Who can file a complaint for a court to take cognizance of non-compliance with CERT-In directions under Sec 70B(8)?**
   - *Answer:* Only an **officer authorised in this behalf by CERT-In** (`D27.8f5`).
2. **Which Government(s) may issue website-blocking directions under Sec 69A versus interception directions under Sec 69?**
   - *Answer:* Only the **Central Government** under Sec 69A; **Central or State Government** under Sec 69 (`D27.5f21`).
3. **Under Sec 63 of the IT Act, 2000, within how many years is compounding barred for a repeated same/similar civil contravention?**
   - *Answer:* **3 years** (a contravention repeated after 3 years is deemed a first contravention, `D27.5f15`).
4. **If an IT Act penalty remains unpaid, how is it recovered under Sec 64?**
   - *Answer:* As an **arrear of land revenue**, and the licence or Electronic Signature Certificate is suspended until paid (`D27.5f16`).
5. **Can a private forensic laboratory be notified as an Examiner of Electronic Evidence under Sec 79A?**
   - *Answer:* **No**—only a Central or State Government Department, body, or agency may be notified (`D27.7f5`).

## 8. Homework

1. Build a 1-page "Jan Vishwas 2023 Before-vs-After" cheat sheet listing Sec 33(2), 44(a)–(c), 45, 46(1), 66A, 67C(2), 68(2), 69B(4), 70B(7), 72, and 72A.
2. Memorise the 4 CTS sections in one chain: **Sec 6** (definition) → **Sec 64(2)** (drawee demands paper on suspicion) → **Sec 81(2)** (collecting bank keeps paper) → **Sec 89(2)–(3) & Sec 131 Expl. II** (exact tenor & prima facie genuineness).

## 9. Coverage Map (D35)

```
lesson,step,fids,qids
D35,1,D27.5f3 D27.5f4 D27.5f5 D27.5f10 D27.5f12,D27.5-1 D27.5-7
D35,2,D27.5f1 D27.5f2 D27.5f9 D27.5f13 D27.5f14 D27.5f15 D27.5f16 D27.6f1,D27.5-2 D27.5-3
D35,3,D27.6f2 D27.6f3 D27.6f4 D27.6f5 D27.6f6 D27.6f7 D27.6f8 D27.6f9 D27.6f10 D27.6f11,D27.6-1 D27.6-2 D27.6-3 D27.6-4 D27.6-5 D27.6-6 D27.6-7
D35,4,D27.5f6 D27.5f7 D27.5f8 D27.5f11 D27.5f17 D27.5f18 D27.5f19 D27.5f20,D27.5-4 D27.5-6
D35,5,D27.5f21 D27.5f22 D27.5f23 D27.5f24 D27.5f25,D27.5-5
D35,6,D27.5f26 D27.5f27 D27.8f1 D27.8f2 D27.8f3 D27.8f4 D27.8f5,D27.8-1
D35,7,D27.7f1 D27.7f2 D27.7f3 D27.7f4 D27.7f5 D27.7f6,
D35,8,D27.9f1 D27.9f2 D27.9f3 D27.9f4 D27.9f5 D27.9f6,D27.9-1
```

---

## Closing Notes

### (a) Dependencies on Later Classes

- **D36 (Prevention of Corruption Act, 1988):** Past question `D27.5-6` pairs IT Act penalties with Prevention of Corruption Act Sec 7 (`D28.3f1`, `D28.3f6`), which is taught in the next class (D36).
- **Module C cross-link:** CTS rules in D35 Step 8 (`NI Act Sec 6, 64(2), 81(2)–(3), 89(2)–(3), 131 Expl. II`) build directly on Negotiable Instruments Act concepts from Module C.

### (b) Load & Split Check (35-Fact Ceiling)

Both classes exceed the 35-fact ceiling and should be split into two sessions each when scheduled:

- **D34 (46 facts > 35):** Split into **D34A** (Steps 1–4: **22 facts** — Reach, 2022 First Schedule shift, Definitions, Asymmetric Crypto/Hash/E-Signatures, E-Governance & E-Contracts) and **D34B** (Steps 5–7: **24 facts** — Attribution/Acknowledgement/Dispatch/Receipt, CCA & CA Licensing, DSC Lifecycle & Subscriber Duties).
- **D35 (55 facts > 35):** Split into **D35A** (Steps 1–3: **23 facts** — Civil Penalties, DPDP 3-Phase Transition, AO Adjudication, Intermediary Safe Harbour, and TDSAT/High Court Appeals) and **D35B** (Steps 4–8: **32 facts** — Cyber Offences, Jan Vishwas Decriminalisation, Surveillance/Corporate Liability, Protected Systems/CERT-In, Investigation/Bail/Compounding, and CTS Rules).

### (c) NUMBERS WE ADDED

- **D34 Sum 1:** Illustrative licence expiry date `31 March 2027` (yielding `14 February 2027` for the 45-day rule).
- **D34 Practice Q2:** Illustrative Gazette dates `4 May` and `9 May`.
- **D34 Case Study:** Illustrative 2-day retrieval delay and Monday–Wednesday compromise timeline.
- **D35 Sum 1:** Illustrative `12 days` late return and `8 days` non-maintenance of books.
- **D35 Sum 2:** Illustrative order receipt dates `10 January 2027` and `1 September 2027` (yielding `24 February 2027`, `31 October 2027`, and `30 December 2027`).
- **D35 Case Study:** Illustrative civil claim amount `₹4.2 crore` (chosen to sit below the ₹5 crore AO ceiling).
