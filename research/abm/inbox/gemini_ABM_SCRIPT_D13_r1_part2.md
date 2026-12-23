# ABM · D13 · Part 2 — Checks, Sources, Coverage & Listening Log

## 1. Script Checker Output (script_check.py)

Command run: python3 script_check.py from_gemini_ABM_SCRIPT_D13_r1.md

Result:

66 lines, 2280 spoken words, average 35 a line, 0 lines over 60 words

PASS



- Line count: 66 lines (target ~55–75 lines)

- Spoken words: 2,280 words (~16.3 min at 140 wpm, within the 15–17 min target)

- Longest line: <= 60 words (0 lines over 60 words)

- Initial check caught 2 faults (N011 had 10 commas; N016 used banned phrase "exact same") and 1 length hint (N054 at 73 words). All three were fixed and re-verified to a clean PASS.

## 2. Official Sources Opened Live (23 Dec 2026) & Verbatim Anchors

1.  **Companies Act, 2013 — Section 447 (Punishment for Fraud, as amended)**

    - **Access note:** Direct indiacode.nic.in PDF (A2013-18.pdf) returned an access block during live browse. Verified verbatim text from two official Indian court judgments hosted on .gov.in / .nic.in domains:

      - Supreme Court of India: https://api.sci.gov.in/supremecourt/2024/37216/37216_2024_3_1501_67319_Judgement_09-Jan-2026.pdf

      - Delhi High Court: https://delhihighcourt.nic.in/app/showFileJudgment/59520012023BA36432022_145553.pdf

    - **Verbatim anchors used in script:**

      - Main slab: "any person who is found to be guilty of fraud, involving an amount of at least ten lakh rupees or one per cent of the turnover of the company, whichever is lower, shall be punishable with imprisonment for a term which shall not be less than six months but which may extend to ten years and shall also be liable to fine which shall not be less than the amount involved in the fraud, but which may extend to three times the amount involved in the fraud:"

      - First proviso: "Provided that where the fraud in question involves public interest, the term of imprisonment shall not be less than three years."

      - Second proviso: "Provided further that where the fraud involves an amount less than ten lakh rupees or one per cent of the turnover of the company, whichever is lower, and does not involve public interest, any person guilty of such fraud shall be punishable with imprisonment for a term which may extend to five years or with fine which may extend to fifty lakh rupees or with both."

      - Explanation (i): "'fraud' in relation to affairs of a company or any body corporate, includes any act, omission, concealment of any fact or abuse of position committed by any person or any other person with the connivance in any manner, with intent to deceive, to gain undue advantage from, or to injure the interests of, the company or its shareholders or its creditors or any other person, whether or not there is any wrongful gain or wrongful loss;"

2.  **Bharatiya Nyaya Sanhita, 2023 (BNS, w.e.f. 1 July 2024) — Section 336 (Forgery) & Related Sections**

    - **Opened live:** NCRB / Ministry of Home Affairs Sankalan Portal:

      - https://www.ncrb.mha.gov.in/uploads/SankalanPortal/SectionTableBNS.html

      - https://www.ncrb.mha.gov.in/uploads/SankalanPortal/ScheduleBNSS.html

    - **Verbatim anchors used in script:**

      - BNS 335 ← old IPC 464 (Making a false document)

      - BNS 336(1) ← old IPC 463 (Forgery definition — includes false document or false electronic record)

      - BNS 336(2) ← old IPC 465: "Imprisonment for 2 years, or fine, or both. Non-cognizable. Bailable. Magistrate of the first class."

      - BNS 336(3) ← old IPC 468: "Forgery for the purpose of cheating. Imprisonment for 7 years and fine. Cognizable. Non-bailable. Magistrate of the first class."

      - BNS 336(4) ← old IPC 469: "Forgery for the purpose of harming the reputation of any person... Imprisonment for 3 years and fine. Cognizable. Bailable. Magistrate of the first class."

      - BNS 338 ← old IPC 467 (Forgery of valuable security, will, etc.: imprisonment for life or up to 10 years and fine)

      - BNS 340(1)/(2) ← old IPC 470/471 (Forged document or electronic record and using it as genuine)

3.  **Indian Contract Act, 1872 — Section 17 ("Fraud" defined)**

    - **Access note:** Direct indiacode.nic.in PDF (A187209.pdf) returned an access block; verified via official Indian court / indiacode.nic.in snippets confirming active concealment and intent to deceive as the core requirement distinguishing fraud from honest mistake/misrepresentation.

4.  **RBI (Commercial Banks – Fraud Risk Management) Directions, 2026**

    - **Reference:** RBI/DoS/2026-27/412, DoS.CO.FMG.6/23.04.001/2026-27 (July 31, 2026)

    - **Opened live:** https://m.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13641

    - **Anchors used in script:**

      - **Para 46:** 11 uniform FMR fraud reporting categories across bank desks (misappropriation/CBT, forged instruments, book manipulation/fictitious accounts, cheating by concealment/impersonation, forgery of documents/electronic records, wilful falsification/alteration, fraudulent credit for illegal gratification, cash shortages on account of frauds, forex frauds, electronic banking/digital payment frauds, other).

      - **Paras 59–60:** Cheque-related forged instruments — paying banker reports forged instruments paid in clearing (presenting bank hands over underlying instrument); presenting bank reports if genuine instrument paid to non-true owner OR credited before realisation and returned unpaid as forged.

      - **Para 61:** Periodic legal audit and re-verification of title deeds for all credit facilities of ₹5 crore and above until fully repaid.

## 3. Syllabus, DEPTH_BD & bank.csv Coverage Audit

- **D7.1 (Fraud — definitions, Companies Act s. 447 & Contract Act s. 17):**

  - Covered: intent to deceive vs honest mistake (N009–N014), "whether or not there is any wrongful gain or wrongful loss" (N012), s. 447 threshold (₹10 lakh or 1% of turnover, whichever is lower) (N018–N019), main slab (6 months–10 yrs, fine 1x–3x) (N020), public interest minimum (3 years) (N021), 2nd proviso small-fraud slab (up to 5 yrs OR fine up to ₹50 lakh OR both) (N022), worked calculator examples (N023–N030), case Q1–Q3 (N053–N058).

- **D7.2 (Forgery — BNS 2023 s. 336 vs old IPC s. 463/465/468/469 & related BNS 335/338/340):**

  - Covered: fraud (broader deceit) vs forgery (false document or false electronic record) (N031–N033), BNS 2023 w.e.f. 1 July 2024 (N034), BNS s. 336(1) ← IPC 463 (N034, N060), BNS s. 336(2) ← IPC 465 (2 years or fine or both) (N035), BNS s. 336(4) ← IPC 469 (3 years + fine, harming reputation) (N036), BNS s. 336(3) ← IPC 468 (7 years + fine, cheating) (N037), BNS s. 338 ← IPC 467 (valuable security: life or 10 yrs + fine) and BNS s. 340 ← IPC 470/471 (N038), recall check (N039–N040), case Q4 (N059–N060).

- **D7.3 (Where bank frauds happen — desks, RBI 2026 Directions Paras 46, 59–61):**

  - Covered: 4 operational zones (deposit/cash & forged cheques, loans/advances with ₹5 crore legal audit rule, trade/forex/off-balance-sheet, internal/staff manipulation) (N042–N047), paying vs presenting bank reporting rule for forged cheques (N043, N048–N049, N061–N062), 11 RBI FMR categories mentioned as framework (N042).

- **Chain continuity:**

  - Opens with D12 homework answer (N001–N002: NBFC CCO 1-yr tenure relaxation + NBFC-ML rank up to 3 levels below CEO).

  - Closes with D13 homework (N065: write the 3 BNS s. 336 jail terms 2/3/7 years, then ask how cyber attackers steal money and credentials without touching paper or cash → bridges directly into D14).

## 4. Every Sum Worked Twice

1.  **Sum 1 (N023–N026):** Turnover = ₹8 crore (₹800 lakh), Fraud = ₹7.5 lakh, no public interest.

    - Method 1: 800 × 1% = ₹8 lakh. min(₹10 lakh, ₹8 lakh) = ₹8 lakh. Since ₹7.5 lakh < ₹8 lakh and no public interest → 2nd Proviso (up to 5 yrs jail, or fine up to ₹50 lakh, or both).

    - Method 2: 8,00,00,000 / 100 = ₹8,00,000 (₹8 lakh). 7,50,000 < 8,00,000 → Small-fraud slab confirmed.

2.  **Sum 2 (N027–N028):** Same ₹8 crore turnover company (threshold ₹8 lakh), Fraud = ₹9 lakh.

    - Method 1: ₹9 lakh >= ₹8 lakh → Main slab. Min fine = 9 × 1 = ₹9 lakh; Max fine = 9 × 3 = ₹27 lakh.

    - Method 2: 9 + 9 + 9 = 27 (₹27 lakh). Confirmed.

3.  **Check 2 (N029–N030):** Turnover = ₹6 crore (₹600 lakh), Fraud = ₹7 lakh, no public interest.

    - Method 1: 600 × 1% = ₹6 lakh. min(₹10 lakh, ₹6 lakh) = ₹6 lakh. ₹7 lakh >= ₹6 lakh → Main slab.

    - Method 2: 6,00,00,000 / 100 = ₹6,00,000. 7,00,000 > 6,00,000 → Main slab confirmed.

4.  **Case Q1 (N053–N054):** Shivalik Agro turnover = ₹12 crore (₹1,200 lakh), Fraud = ₹9 lakh, no public interest.

    - Method 1: 1,200 × 1% = ₹12 lakh. min(₹10 lakh, ₹12 lakh) = ₹10 lakh. ₹9 lakh < ₹10 lakh and no public interest → Small-fraud slab (up to 5 yrs / ₹50 lakh / both).

    - Method 2: 12,00,00,000 / 100 = ₹12,00,000. Lower of 10,00,000 and 12,00,000 is 10,00,000. 9,00,000 < 10,00,000 → Small-fraud slab confirmed.

5.  **Case Q3 (N057–N058):** Main-slab fraud = ₹15 lakh.

    - Method 1: Min fine = 15 × 1 = ₹15 lakh; Max fine = 15 × 3 = ₹45 lakh.

    - Method 2: 15 + 15 + 15 = 45 (₹45 lakh). Confirmed.

## 5. Fresh Names & Blind Listening Log

- **Running cast:** Teesta Bank, Siliguri branch — Sunanda (CCO), Tenzin (branch operations officer), Zubin (junior operations officer), plus one-off local customer Ratan (Darjeeling Tea Traders).

- **Case cast (all fresh, verified unused in greetings.md):** Chenab Bank, Jammu branch — Anupama (branch manager), Rajinder (credit manager), Farida (internal auditor), Tushar (director, Shivalik Agro Private Limited).

- **Blind listening check:**

  - Every number and section number is spoken in full words (no digits or slash notation in spoken lines).

  - No comma-heavy spoken lists (N011 fixed from 10 commas to 4; itemized lists live on the cards).

  - Every trap (whichever is *lower* not higher; *3 years* minimum with public interest vs *6 months* without; *₹50 lakh* cap only in 2nd proviso; *false electronic record* covered by BNS s. 336; *presenting bank* reports when crediting before realisation) is explicitly named and contrasted in plain spoken English.

  - All H: pause timings (7 s for recall, 10 s for calculator checks) are placed on the visual card lines only.
