# ABM · D14 · Part 2 — Checks, Sources, Coverage & Listening Log

## 1. Script Checker Output (script_check.py)

Command run: python3 script_check.py from_gemini_ABM_SCRIPT_D14_r1.md

Result:

70 lines, 2440 spoken words, average 35 a line, 0 lines over 60 words

PASS



- Line count: 70 lines

- Spoken words: 2,440 words (~17.4 min at 140 wpm)

- Longest line: <= 60 words (0 lines over 60 words)

- Clean PASS on first run.

## 2. Official Sources Opened Live (23 Dec 2026) & Verbatim Anchors

1.  **RBI Public Booklet — BE(A)WARE – A Booklet on Modus Operandi of Financial Frauds (March 7, 2022)**

    - **Opened live:** https://m.rbi.org.in/commonperson/Upload/english/Content/PDFs/English%20BEAWARE.pdf

    - **Verbatim anchors used in script:**

      - **Part A, Item 1 (Phishing links, p. 3):** "Fraudsters create a third-party phishing website which looks like an existing genuine website, such as - a bank's website or an e-commerce website or a search engine, etc." / "Do not click on unknown / unverified links"

      - **Part A, Item 2 (Vishing calls, p. 4):** "Imposters call or approach the customers through telephone call / social media posing as bankers / company executives / insurance agents / government officials, etc." / "imposters pressurize / trick customers into sharing confidential details such as passwords / OTP / PIN / Card Verification Value (CVV) etc., by citing an urgency / emergency"

      - **Part A, Item 5 (ATM card skimming, p. 7):** "Fraudsters install skimming devices in ATM machines and steal data from the customer's card. Fraudsters may also install a dummy keypad or a small / pinhole camera, well-hidden from plain sight to capture ATM PIN."

      - **Part A, Item 6 (Screen sharing app / Remote access, p. 8):** "Using such app, the fraudsters can watch / control the customer's mobile / laptop and gain access to the financial credentials of the customer."

      - **Part A, Item 7 (SIM swap / SIM cloning, p. 9):** "Fraudsters gain access to the customer's Subscriber Identity Module (SIM) card or may obtain a duplicate SIM card (including electronic-SIM) for the registered mobile number connected to the customer's bank account. Fraudsters use the OTP received on such duplicate SIM to carry out unauthorised transactions." / "If there is no mobile network in your phone for a considerable amount of time in a regular environment, immediately contact the mobile operator"

      - **Part A, Item 9 (Scam through QR code scan, p. 11):** "Never scan any QR code to receive money. Transactions involving receipt of money do not require scanning barcodes / QR codes or entering mobile banking PIN (m-PIN), passwords, etc."

      - **Part A, Item 11 (Juice jacking, p. 13):** "Fraudsters use public charging ports to transfer malware to customer phones connected there and take control / access / steal data sensitive data such as emails, SMS, saved passwords, etc. from the customers' mobile phones (Juice Jacking)."

      - **Part A, Item 14 (Money mules, p. 16):** "Money Mule is a term used to describe innocent victims who are duped by fraudsters into laundering stolen / illegal money via their bank account/s."

      - **Part C (Spyware signs & post-fraud action, p. 27):** Unfamiliar apps, faster battery drain, phone turning hot, unusual surge in data consumption; "Block not only the debit card / credit card but also freeze the debit in the bank account linked to the card" and "Dial helpline number 155260 or 1930 or report the incident on National Cybercrime Reporting Portal (www.cybercrime.gov.in)."

    - **Note on *Raju and the Forty Thieves*:** Opened RBI Financial Education landing page (https://www.rbi.org.in/Commonman/English/Scripts/BasicBankingNew.aspx); BE(A)WARE provided the full structured modus-operandi definitions used for every retail cyber fraud in the script.

2.  **RBI Master Direction on Information Technology Governance, Risk, Controls and Assurance Practices, 2023**

    - **Reference:** RBI/2023-24/107, DoS.CO.CSITEG/SEC.7/31.01.015/2023-24 (November 7, 2023; effective April 1, 2024; page last updated July 31, 2026)

    - **Opened live:** https://m.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12562

    - **Verbatim anchors used in script:**

      - **Para 1(c):** "These Directions shall come into effect from April 1, 2024."

      - **Para 3(a):** "'Cyber-attack' - Malicious attempt(s) to exploit vulnerabilities through the cyber medium to damage, disrupt or gain unauthorized access to assets."

      - **Para 6(a)–(c):** Board-level IT Strategy Committee (ITSC): "Minimum of three directors as members; The Chairperson of the ITSC shall be an independent director and have substantial IT expertise... The ITSC shall meet at least on a quarterly basis."

      - **Para 19(c) & Para 20(b):** Multi-factor authentication for privileged users of critical information systems and enterprise remote access to critical systems.

      - **Para 24(c):** "A senior level executive (preferably in the rank of a General Manager or an equivalent position) shall be designated as the Chief Information Security Officer (CISO). The CISO shall not have any direct reporting relationship with the Head of IT Function and shall not be given any business targets."

      - **Para 26(a):** "For critical information systems and/ or those in the De-Militarized Zone (DMZ) having customer interface, VA shall be conducted at least once in every six months and PT at least once in 12 months."

      - **Para 27(d):** "REs shall pro-actively notify CERT-In and RBI regarding incidents, as per regulatory requirements. REs are also encouraged to report the incidents to Indian Banks – Centre for Analysis of Risks and Threats (IB-CART) set up by IDRBT."

      - **Para 29(a) & (e):** "Periodicity of DR drills for critical information systems shall be at least on a half-yearly basis" and "REs shall backup data and periodically restore such backed-up data to check its usability."

3.  **CERT-In (Indian Computer Emergency Response Team, MeitY, Government of India)**

    - **Opened live:** https://www.cert-in.org.in/Downloader?pageid=5&type=2&fileName=CIPS-2026-0076.pdf (*Vulnerability Assessment, Attack Prevention & Application Security Best Practices*, CERT-In)

    - **Verbatim anchors used in script:**

      - **Page 3 & Page 29:** "CERT-In Directions under Section 70B of the IT Act (28 April 2022): Report specified cyber incidents within 6 hours of noticing; Keep ICT logs of all systems for at least 180 days"

      - **Page 16:** Ransomware: "Malicious software that locks your files and demands money to unlock them"; Flooding attacks: "A website is overwhelmed with junk traffic so genuine users cannot access it"

      - **Page 20:** "Backups kept separately (offline) and restore tests done"

4.  **NIST Computer Security Resource Center (CSRC) Glossary**

    - **Opened live:**

      - Phishing: https://csrc.nist.gov/glossary/term/phishing — "A technique for attempting to acquire sensitive data, such as bank account numbers, through a fraudulent solicitation in email or on a web site, in which the perpetrator masquerades as a legitimate business or reputable person."

      - Advanced Persistent Threat (APT): https://csrc.nist.gov/glossary/term/advanced_persistent_threat — "The advanced persistent threat pursues its objectives repeatedly over an extended period; adapts to defenders' efforts to resist it; and is determined to maintain the level of interaction needed to execute its objectives."

      - Trojan Horse: https://csrc.nist.gov/glossary/term/trojan_horse — "A computer program that appears to have a useful function, but also has a hidden and potentially malicious function that evades security mechanisms, sometimes by exploiting legitimate authorizations of a system entity that invokes the program."

      - Additional NIST CSRC Glossary snippets verified via site:csrc.nist.gov/glossary: Spyware (term/spyware), Pharming (term/pharming), Spoofing (term/spoofing), Man-in-the-Middle (term/man_in_the_middle_attack), Distributed Denial of Service (term/distributed_denial_of_service), Active Attack / Session Hijacking (term/active_attack).

## 3. Syllabus, DEPTH_BD & bank.csv Coverage Audit (D7.4)

- **Core high-frequency bank.csv items covered:**

  - Triangulation fraud (₹20,000 phone fake storefront + third party stolen card): N003–N007, N010–N011.

  - Phishing / Spear Phishing / Smishing / Vishing & Social Engineering: N009, N011–N017, Case Q1 (N057–N058).

  - Spoofing vs Man-in-the-Middle (MITM) & Session Hijacking (replacing client IP / stealing active session token): N020–N023, Check 2 (N029–N030).

  - SIM Swapping / SIM Cloning (duplicate SIM / e-SIM, sudden signal loss, OTP theft): N024–N025, N027, Case Q2 (N059–N060).

  - ATM / Card Skimming (hidden slot reader + pinhole camera / dummy keypad): N026–N027.

  - DDoS (flooding servers with traffic from many hosts): N028, N039, Case Q3 (N061–N062).

  - Malware family — Trojan Horse (disguised legitimate software, not self-replicating worm), Spyware / Keyloggers, Ransomware (encrypts/locks files & demands ransom + negative MCQ: clicking links in unsolicited emails is NOT a best practice): N032–N037, Case Q4 (N063–N064).

  - APT (stealthy, long-term network presence vs DDoS immediate disruption): N038–N041, Case Q3 (N061–N062).

- **Additional DEPTH_BD / D_status.md rare & emerging terms on one board:**

  - Pharming, Whaling, Juice Jacking, Malvertising, Sniffing, Zero-day vulnerability, plus Screen-sharing, QR code scan scam, and Money mules: N042–N046.

- **Bank & Customer Controls (RBI IT Governance 2023 + CERT-In 2022 + RBI BE(A)WARE):**

  - ITSC (min 3 directors, quarterly), independent CISO (no business targets, not reporting to Head of IT), MFA, VA (6 months) / PT (12 months), DR drills (half-yearly) & tested backups, CERT-In 6-hour reporting & 180-day log retention, helpline 1930 / cybercrime.gov.in: N047–N053, Case Q5 (N065–N066).

- **Chain continuity:**

  - Opens with D13 homework answer (N001–N002: BNS s. 336 jail terms 2 / 3 / 7 years).

  - Closes with D14 homework (N069: 1-line definitions for triangulation, session hijacking, and APT + ₹5 crore fraud / cyber heist reporting, days, provisioning → bridges directly into D15).

## 4. Sums Audit

- No numerical calculations required for D14 per gemini_ABM_PLAN_D_r1_part2.md ("Sums: None"). All monetary amounts (twenty thousand rupees, four lakh fifty thousand rupees, five crore rupee) are spoken in Indian English word order.

## 5. Fresh Names & Blind Listening Log

- **Running cast:** Teesta Bank, Siliguri branch — Sunanda (CCO), Tenzin (branch operations officer), Zubin (junior operations officer), plus one-off local customer Bikram.

- **Case cast (all fresh, verified unused in greetings.md, D06, and D13):** Beas Bank, Shimla branch — Nandkishore (branch manager), Sheetal (retail customer), Ishan (IT security officer), Kalyani (compliance officer).

- **Blind listening check:**

  - Every attack is introduced as a short story or concrete desk event before its technical label, and look-alike names are paired explicitly (Triangulation vs Phishing, Phishing vs Smishing vs Vishing, Spoofing vs Session Hijacking, SIM Swap vs Card Skimming, DDoS vs APT).

  - Rare terms sit cleanly on one structured board (N042–N046) without long comma-heavy spoken lists.

  - Zero actionable exploitation instructions; strictly exam-level definitions and defensive controls.

  - Every spoken line is under 60 words (average 35 words/line), with all pause durations (H: 5 s, H: 7 s) placed only inside the visual card cues.
