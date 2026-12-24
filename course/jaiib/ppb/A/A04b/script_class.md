# A04b · "KYC: video onboarding, the central registry, watching the account" · CLASS EDITION (r1, with cue sheet)

- Status: **r1 (24 Dec 2026)** · Gemini 3 draft · 11 of 11 past questions, 24 of 24 facts · `script_check.py` PASS
- Syllabus: A3.1–A3.5 (Steps 4–8 of A04: V-CIP, periodic KYC updation & PEPs, wire transfers, stale instruments, DD cash rule, PAN & UCIC, CKYCR, transaction monitoring, MLM accounts, Highly Suspicious Account SOP).
- Rule / Edition note (opening card): "JAIIB Principles & Practices of Banking · Module A · May / June 2027".
- Story: Kadamba Bank, Hosapete: Keerthana, Thimmaiah, Gowri; customers: Savithri (software engineer from Hosapete working in Bengaluru), Nagaraj (local hardware shop owner). Case: Netravati Commercial Bank, Mangaluru: Pradeep (officer), Hema, Firoz, Sudhakar.
- Greeting / goodbye: fresh for A04b (not in greetings.md).

---

## Warm-up

N001 · Good to have you back at Kadamba Bank in Hosapete. In the previous class on Know Your Customer, or KYC, Keerthana sorted out the six officially valid documents, the beneficial owners, and the caps on small accounts and one-time password Aadhaar accounts.

> 1 C: "JAIIB Principles & Practices of Banking · Module A · May / June 2027"

N002 · This morning, Keerthana's phone rings at the desk. It is Savithri, a schoolteacher's daughter from Hosapete who now works in Bengaluru.

> 1 C: "Kadamba Bank, Hosapete · Savithri calls from Bengaluru"

N003 · Savithri opened a deposit account with us last year using only a one-time password on Aadhaar. Now her balance is touching one lakh rupees, and she cannot take leave to travel to Hosapete for full verification.

> 1 C: "OTP Aadhaar e-KYC: Rs 1 lakh cap · Savithri cannot visit Hosapete"

N004 · Keerthana looks at Gowri, the branch manager. Do we have to freeze her account, she asks. Gowri shakes her head. We bring the counter to her phone, over a live video call.

> 1 C: "How to complete full KYC without visiting the branch?" · H: 3 s

## Video-Based Customer Identification Process

N005 · That video call has an official name: the Video-Based Customer Identification Process, or V-CIP. The Reserve Bank of India treats a completed V-CIP at par with face-to-face customer verification.

> 1 C: "V-CIP = Video-Based Customer Identification Process · at par with face-to-face KYC"

N006 · Because the officer cannot touch the paper or see the room, every step is tightly guarded. A specially trained bank official runs the call on a live, encrypted audio-video link with a check that the person is genuinely present.

> 1 C: "Specially trained official · live encrypted video · liveness check"

N007 · Banks use V-CIP for three jobs. First, onboarding new customers such as individuals, proprietors, or authorised signatories and beneficial owners of companies and firms. Second, converting one-time password Aadhaar accounts like Savithri's. Third, periodic KYC updation.

> 1 C: "Three uses: 1. New onboarding · 2. Converting OTP e-KYC · 3. Periodic re-KYC"

N008 · Now follow the five steps of Savithri's call in order, because the sequence itself has come up in past exams.

> 1 C: "Five steps of V-CIP in order"

N009 · Step one: the bank obtains the customer's identity document or offline Aadhaar XML file or quick-response, or QR, code, along with her current address. An XML file is simply a digitally signed computer file downloaded from the Aadhaar website.

> 1 C: "Step 1: Obtain OVD or offline Aadhaar XML/QR + current address"

N010 · Why is there a freshness limit on that Aadhaar file? Because an old download could hide a changed address or a tampered file. So the offline Aadhaar XML or QR code must not be older than three working days.

> 1 C: "Offline Aadhaar XML/QR: not older than 3 working days"

N011 · Step two: during the live audio-visual call, the officer confirms Savithri's financial and KYC profile. Step three: Savithri holds up her Permanent Account Number card, or PAN card, to the camera, and the bank captures a clear image of it.

> 1 C: "Step 2: Confirm profile live · Step 3: Capture clear PAN image"

N012 · What if Savithri has an electronic PAN, called e-PAN? Then she need not hold up a physical card, and the bank verifies the e-PAN directly from the issuing authority's database or DigiLocker. But a printed paper copy of an e-PAN or any electronic document is never valid.

> 1 C: "e-PAN verified from issuing database/DigiLocker · printed copy of e-PAN is INVALID"

N013 · Step four: the officer matches Savithri's live photograph and spoken details against her Aadhaar or identity record. Step five: before Savithri's account becomes operational, the completed video file goes through concurrent audit, which is an independent check done right away by another auditor.

> 1 C: "Step 4: Match live photo & details · Step 5: Concurrent audit BEFORE account turns operational"

N014 · Keerthana asks why the bank cannot let Savithri use the account right after the call. Because if a fake video slipped past one tired officer, money would vanish before anyone noticed. Concurrent audit is the second pair of eyes.

> 1 C: "Account operational ONLY after concurrent audit"

N015 · Three more guardrails protect the video call under the RBI Commercial Banks Know Your Customer Directions of twenty twenty-five. First, Savithri must be physically located inside India, verified by live Global Positioning System, or GPS, location tagging and an Indian internet protocol address.

> 1 C: "Customer must be physically in India (live GPS + Indian IP)"

N016 · Any connection coming from an internet address outside India, or from a spoofed address hiding the real location, must be blocked at once.

> 1 C: "Foreign IP or spoofed IP = BLOCK immediately"

N017 · Second, if the officer notices anyone prompting Savithri off camera, the bank must reject the account opening right away. Prompting often means someone else is coaching a dummy account holder.

> 1 C: "Any prompting at customer end = REJECT account opening"

N018 · Third, all V-CIP data and video recordings must be stored exclusively in India, and preserved for five years after the business relationship ends. And whenever Aadhaar authentication is not required for a paper copy, the Aadhaar number must be blacked out, or redacted.

> 1 C: "V-CIP recordings: stored in India · kept 5 years after relationship ends · redact Aadhaar when auth not needed"

N019 · Let us check this right away. An Indian citizen working in Dubai joins a V-CIP call using a virtual private network that shows a Mumbai internet address, and holds up a printed sheet of his e-PAN. Can the bank open the account?

> 1 C: "Check: Customer in Dubai on VPN + printed e-PAN · Can bank open?" · H: 6 s

N020 · No, for two separate reasons. First, the customer is outside India on a spoofed internet address, which the system must block. Second, a printed copy of an e-PAN is invalid in V-CIP.

> 1 C: "No: 1. Outside India / spoofed IP blocked · 2. Printed e-PAN is invalid"

## Keeping KYC fresh and spotting foreign political risk

N021 · Savithri's account is now fully verified. Keerthana closes the folder and says, good, we never have to check her papers again. Thimmaiah laughs from the next chair. People move houses, change jobs, and change risk levels, he says.

> 1 C: "Why KYC cannot be a one-time check"

N022 · That is why banks must do periodic KYC updation. How often depends on the risk group the customer sits in, and there are three groups.

> 1 C: "Periodic KYC updation: 3 risk groups"

N023 · First, high-risk customers must be updated at least once every two years. Second, medium-risk customers once every eight years. Third, low-risk customers once every ten years.

> 1 C: "Re-KYC: High risk = 2 yrs · Medium = 8 yrs · Low = 10 yrs"

N024 · Keerthana asks what happens if a customer simply forgets her due date. A bank cannot freeze an account out of the blue. Before the due date, the bank must send at least three advance intimations, and at least one of those three must be by letter.

> 1 C: "Before due date: at least 3 advance intimations · at least 1 by letter"

N025 · Speaking of high risk, Gowri points to one special group called Politically Exposed Persons, or PEPs. Under RBI KYC rules, a PEP is a person entrusted with prominent public functions by a foreign country.

> 1 C: "PEP = prominent public functions in a FOREIGN country (not domestic)"

N026 · Notice that word: foreign. Domestic Indian politicians are not PEPs under RBI's KYC Directions. Because foreign public office carries higher corruption and cross-border money-laundering risk, opening or continuing a PEP account needs senior management approval and ongoing enhanced monitoring.

> 1 C: "PEP account: senior management approval + ongoing enhanced monitoring"

N027 · Try two quick questions on this. A State legislator in Karnataka walks into Kadamba Bank to open a savings account. Is he a PEP under RBI KYC rules? And for a low-risk schoolteacher, how many years before her periodic KYC falls due?

> 1 C: "Check: 1. Karnataka MLA = PEP? · 2. Low-risk re-KYC period?" · H: 8 s

N028 · First, no: under RBI KYC Directions, PEP covers foreign public officials, not domestic politicians. Second, ten years for a low-risk customer.

> 1 C: "1. No (foreign officials only) · 2. Every 10 years"

## Wire transfers, stale cheques, cash drafts, PAN and UCIC

N029 · Just before lunch, Nagaraj, who runs a hardware shop near the market, walks up to Keerthana's window. He has four errands today, and each one triggers a daily counter rule.

> 1 C: "Nagaraj (hardware shop owner): 4 errands at the counter"

N030 · First, Nagaraj wants to send money electronically for a cousin who has no account with Kadamba Bank. An electronic transfer carried out on behalf of a sender, called the originator, through a financial institution to put funds with a receiver, called the beneficiary, is a wire transfer.

> 1 C: "Wire transfer = electronic transfer from originator to beneficiary via a financial institution"

N031 · Why does RBI care who sent a wire transfer? Because criminals love moving cash through walk-in transfers without leaving a name. So full originator and beneficiary information is compulsory in three situations.

> 1 C: "Full originator + beneficiary info required in 3 cases"

N032 · First, all cross-border wire transfers, regardless of the rupee amount. Second, all domestic wire transfers made by existing account holders. Third, walk-in or non-account-holder domestic wire transfers of fifty thousand rupees and above.

> 1 C: "1. ALL cross-border · 2. ALL account-holder domestic · 3. Walk-in domestic >= Rs 50,000"

N033 · Hear that threshold clearly, because a common wrong option claims it is five lakh rupees. The rule is fifty thousand rupees, and deliberately splitting a larger transfer into smaller pieces below fifty thousand rupees to dodge the rule, called structuring, is strictly banned.

> 1 C: "Threshold = Rs 50,000 (NOT Rs 5 lakh) · structuring below Rs 50,000 is prohibited"

N034 · What if a walk-in domestic transfer below fifty thousand rupees does not carry full originator data and another bank or authority asks for it? The bank must make that information available within three working days of receiving the request.

> 1 C: "Walk-in domestic without full data attached: furnish within 3 working days of request"

N035 · And in a cross-border wire transfer, if technical limits stop the originator details from staying attached to a linked domestic transfer, the intermediary bank must preserve those records for at least five years.

> 1 C: "Intermediary bank (technical limit on cross-border info): keep records >= 5 years"

N036 · Let us check Nagaraj's cousin right away. A walk-in customer with no account asks to send thirty thousand rupees by National Electronic Funds Transfer, or NEFT, in the morning and another thirty thousand rupees that afternoon to the very same person, saying each slip is below fifty thousand. Must the bank collect full originator details?

> 1 C: "Check: Walk-in sends Rs 30,000 + Rs 30,000 same day to same person · Full originator info?" · H: 5 s

N037 · Yes. The two transfers are structured to total sixty thousand rupees, which crosses fifty thousand, so full originator and beneficiary information is mandatory.

> 1 C: "Yes: structured transfers totalling Rs 60,000 >= Rs 50,000"

N038 · Now Nagaraj's second errand. He pulls a folded cheque out of his pocket dated four months ago and asks for cash. Thimmaiah hands it right back.

> 1 C: "Nagaraj's 4-month-old cheque"

N039 · Banks must not pay cheques, demand drafts, pay orders, or banker's cheques presented more than three months after the date written on the instrument. An old book says six months; that changed in April twenty twelve.

> 1 C: "Stale after 3 months (cheque, DD, PO, BC) · old rule: 6 months prior to Apr 2012"

N040 · Nagaraj also hands over an account payee cheque drawn in his brother's name and asks Keerthana to put it into Nagaraj's own account. No, says Gowri. A bank must never collect an account payee cheque for anyone other than the named payee.

> 1 C: "Account payee cheque: collect ONLY for the named payee"

N041 · There is just one narrow exception. A bank may collect an account payee cheque up to fifty thousand rupees for a co-operative credit society that holds an account with the bank, when the society's own members are the payees.

> 1 C: "Sole exception: up to Rs 50,000 for co-operative credit society customers (constituents = payees)"

N042 · Third errand. Nagaraj places sixty thousand rupees in cash on the counter to buy a demand draft for a cement supplier. Keerthana stops him.

> 1 C: "Rs 60,000 cash for a demand draft?"

N043 · Any remittance of fifty thousand rupees and above must be paid by debiting a bank account or by cheque, never in cash. This covers demand drafts, mail or telegraphic transfers, NEFT, Immediate Payment Service or IMPS, and traveller's cheques.

> 1 C: "DD / MT / TT / NEFT / IMPS / TC >= Rs 50,000: account debit or cheque ONLY (no cash)"

N043a · And whenever a bank issues a demand draft, pay order, or banker's cheque, the purchaser's name must appear on the face of the instrument.

> 1 C: "Purchaser's name MUST appear on the face of DD / PO / BC"

N044 · For tax tracking at account opening and specified transactions under Income Tax Rule one hundred fourteen B, the bank must obtain and verify the customer's PAN or equivalent electronic PAN. If the customer has no PAN, the bank takes Form sixty.

> 1 C: "Income Tax Rule 114B: verify PAN / e-PAN (or Form 60 if no PAN)"

N045 · Fourth errand. Nagaraj already has a savings account at Kadamba Bank and now wants to open a recurring deposit. Keerthana reaches for a fresh KYC bundle, and Thimmaiah taps her screen. Look at his customer number first, he says.

> 1 C: "Existing customer opening a second account: fresh KYC needed?"

N046 · Every bank must allot a Unique Customer Identification Code, or UCIC, to all new and existing individual and legal-entity customers. This topic has come up several times in past exams.

> 1 C: "UCIC = Unique Customer Identification Code · allotted to all new & existing customers"

N047 · Why does one code matter? First, customer due diligence applies at the UCIC level, so an existing KYC-compliant customer like Nagaraj needs no fresh identity verification to open another account with the same bank. Second, UCIC pulls all of a customer's accounts and transactions across branches into one view for monitoring and risk rating.

> 1 C: "UCIC: 1. No fresh ID CDD for new account in same bank · 2. Consolidates all accounts across branches for AML monitoring"

## The Central KYC Records Registry

N048 · Nagaraj smiles and asks a smart question. Fine, Kadamba Bank knows me through my UCIC, he says. Why do I still have to carry my papers when I open a demat account or a mutual fund with another company?

> 1 C: "Why repeat KYC at every new bank or financial company?"

N049 · Gowri says, you should not have to, and that is why India built the Central KYC Records Registry, called CKYCR. The Government of India authorised CERSAI to act as and operate this central registry.

> 1 C: "CKYCR = Central KYC Records Registry · operated by CERSAI (authorised by GoI)"

N050 · CERSAI stands for the Central Registry of Securitisation Asset Reconstruction and Security Interest of India. Keep the short name CERSAI clearly in mind, because both the operator and the upload deadline have come up repeatedly in past exams.

> 1 C: "Operator of CKYCR = CERSAI"

N051 · Under Prevention of Money Laundering Rule nine, sub-rule one A, whenever a bank begins an account-based relationship with a customer, it must capture and upload the customer's electronic KYC records to CKYCR within ten days.

> 1 C: "PML Rule 9(1A): upload new KYC records to CKYCR within 10 days"

N052 · From when did this upload become mandatory for scheduled commercial banks? Two dates stand side by side. For all new individual accounts, from first January twenty seventeen. For all legal entity accounts, from first April twenty twenty-one.

> 1 C: "Mandatory CKYCR upload: Individuals from 1 Jan 2017 · Legal Entities from 1 Apr 2021"

N053 · Now watch the second deadline, which officers often mix up with the first. Whenever a bank receives updated KYC information from an existing customer, it must upload that updated data to CKYCR within seven days.

> 1 C: "New account upload = 10 days · Updated KYC upload = 7 days"

N054 · Once the file sits in CKYCR, the customer gets a KYC Identifier. When another bank downloads current compliant KYC records from CKYCR using that KYC Identifier, it does not need to re-verify the customer's identity or address, unless details have changed or are outdated.

> 1 C: "Download compliant KYC via KYC Identifier → no need to re-verify identity/address"

N055 · And who carries the legal responsibility for that identity and address check? Under the rule added from twenty-ninth December twenty twenty-five, the last regulated entity that uploaded the record bears that responsibility.

> 1 C: "Responsibility for ID/address check = last uploading RE (w.e.f. 29 Dec 2025)"

N056 · Quick check on those two timelines. On Monday, Kadamba Bank opens a brand-new savings account for a college student. On Tuesday, an existing customer walks in to update her residential address. Within how many days must each record be uploaded to CKYCR?

> 1 C: "Check: New account opened Monday · Address updated Tuesday · CKYCR deadlines?" · H: 6 s

N057 · Ten days for the new savings account under PML Rule nine, sub-rule one A, and seven days for the updated address of the existing customer.

> 1 C: "New account = 10 days · Updated KYC = 7 days"

## Watching the account after it opens

N058 · Afternoon settles over Hosapete. Keerthana thinks the KYC work is over once the CKYCR upload succeeds. Gowri turns her monitor toward Keerthana and opens the daily alert screen. Opening the door cleanly is only half the job, she says. Watching what moves through the account is the other half.

> 1 C: "Opening the account cleanly is half the job · ongoing monitoring is the other half"

N059 · Four kinds of patterns must draw immediate attention at the branch. First, large or complex transactions, including high-value Real Time Gross Settlement, or RTGS, transfers. Second, repeated threshold breaches.

> 1 C: "Watch: 1. Large/complex transactions (incl. RTGS) · 2. Threshold breaches"

N060 · Third, very high turnover that does not match the small balance sitting in the account. Fourth, third-party cheques deposited into an account and quickly followed by large cash withdrawals.

> 1 C: "Watch: 3. High turnover vs low balance · 4. Third-party cheques → large cash withdrawals"

N061 · Gowri clicks on one alert flagged as a Multi-level Marketing company, or MLM, where members recruit other members in layers. Banks must watch MLM company accounts closely.

> 1 C: "MLM (Multi-level Marketing) company accounts: close monitoring"

N062 · If an MLM account shows multiple small cash deposits arriving from across the country, or bulk cheques of similar amounts pouring in, the bank must report it immediately to two bodies: the Reserve Bank of India and the Financial Intelligence Unit – India, or FIU-IND.

> 1 C: "MLM red flags (small nationwide cash deposits / bulk similar cheques) → report immediately to RBI AND FIU-IND"

N063 · Finally, Gowri mentions a brand-new Standard Operating Procedure for Highly Suspicious Accounts, aimed at suspected money mule accounts where criminals rent ordinary people's accounts to hide stolen funds. RBI inserted this procedure in November twenty twenty-six, and it takes effect from first July twenty twenty-seven, or earlier if a bank adopts it.

> 1 C: "Highly Suspicious Account / Money Mule SOP (inserted Nov 2026 · eff. 1 Jul 2027 or earlier adoption)"

N064 · Two calendar-day timelines sit inside this new procedure. First, once the bank receives the customer's explanation on a flagged account, it must decide on that explanation within seven calendar days from receipt.

> 1 C: "SOP Timeline 1: decide on customer's explanation within 7 calendar days"

N065 · Second, if the bank places a debit hold on the account and no police or competent authority direction arrives within thirty calendar days to keep it, the bank must lift the hold on the thirty-first day if satisfied after enhanced due diligence.

> 1 C: "No authority direction in 30 calendar days → lift debit hold on 31st day (if EDD ok)"

N065a · And any customer grievance raised under this suspicious-account procedure must be resolved within thirty calendar days.

> 1 C: "SOP customer grievances: resolve within 30 calendar days"

## Mangaluru, Netravati Commercial Bank

N066 · Now let us put these rules to work at another branch, Netravati Commercial Bank in Mangaluru. Officer Pradeep faces five situations before closing time. Answer each one before Pradeep does.

> 1 C: "Case: Netravati Commercial Bank, Mangaluru · Officer Pradeep · 5 questions"

N067 · First. Hema joins a V-CIP call from Mangaluru using an offline Aadhaar XML file she downloaded five working days ago. Everything looks clear, so Pradeep wants to activate her account right after hanging up, before concurrent audit. Which two V-CIP rules would Pradeep break?

> 1 C: "1. Aadhaar XML 5 working days old + activate before concurrent audit · 2 breaches?" · H: 8 s

N068 · Two breaches. First, the offline Aadhaar XML must not be older than three working days, so five working days is stale. Second, a V-CIP account becomes operational only after concurrent audit is completed.

> 1 C: "Breach 1: XML > 3 working days · Breach 2: activation before concurrent audit"

N069 · Second. Firoz already holds a fully KYC-compliant savings account at Mangaluru and wants to open a fixed deposit at the Udupi branch of Netravati Commercial Bank. A clerk asks him for a fresh set of identity papers. Is the clerk right, and why?

> 1 C: "2. Existing KYC-compliant customer opens FD at Udupi branch of same bank · fresh ID CDD?" · H: 6 s

N070 · The clerk is wrong. Because customer due diligence applies at the Unique Customer Identification Code level, an existing KYC-compliant customer needs no fresh identification check to open another account with the same bank.

> 1 C: "No fresh ID CDD needed: CDD applies at UCIC level across branches of same bank"

N071 · Third. Sudhakar brings fifty-five thousand rupees in cash to buy a demand draft for a timber merchant. May Pradeep take the cash, and whose name must appear on the face of the demand draft?

> 1 C: "3. Rs 55,000 cash for a DD · allowed? Whose name on face?" · H: 6 s

N072 · Pradeep must refuse cash. Any demand draft of fifty thousand rupees and above must be paid by account debit or cheque. And the purchaser's name, Sudhakar's name, must appear on the face of the demand draft.

> 1 C: "No cash (>= Rs 50,000 = account debit or cheque) · purchaser's name on face of DD"

N073 · Fourth. A local co-operative credit society that banks with Pradeep presents an account payee cheque of forty-five thousand rupees made payable to one of its members. May Pradeep collect it into the society's account?

> 1 C: "4. Account payee cheque of Rs 45,000 for co-op credit society member · allowed?" · H: 6 s

N074 · Yes. While banks cannot collect account payee cheques for third parties in general, there is an exception up to fifty thousand rupees for co-operative credit society customers whose constituents are the payees. Forty-five thousand is within that limit.

> 1 C: "Yes: co-op credit society exception up to Rs 50,000"

N075 · Fifth. Pradeep's alert screen shows an MLM company account receiving hundreds of small cash deposits from twenty towns and bulk cheques of identical amounts. Which two authorities must the bank report this to immediately?

> 1 C: "5. MLM account with nationwide small cash deposits + bulk similar cheques · report to whom?" · H: 6 s

N076 · Both the Reserve Bank of India and FIU-IND. Reporting to only one of them is incomplete.

> 1 C: "Report immediately to BOTH RBI and FIU-IND"

## Five questions, the way they come in the paper

N077 · Now five short questions, the way they appear in the paper, on points we have not yet tested. One. Where must a bank store V-CIP video recordings, and for how long must it preserve them?

> 1 C: "1. V-CIP recordings: where stored, and preserved how long?" · H: 6 s

N078 · Stored exclusively in India, and preserved for five years after the termination of the business relationship. Cloud storage outside India is not allowed.

> 1 C: "Exclusively in India · 5 years after termination of relationship"

N079 · Two. How often must periodic KYC updation be carried out for a high-risk customer and a medium-risk customer, and at least how many advance intimations must the bank give before the due date?

> 1 C: "2. Re-KYC: High-risk & Medium-risk periodicity · min advance intimations?" · H: 8 s

N080 · Every two years for high-risk, and every eight years for medium-risk. Before the due date, the bank must send at least three advance intimations, including at least one by letter.

> 1 C: "High = 2 yrs · Medium = 8 yrs · >= 3 advance intimations (>= 1 by letter)"

N081 · Three. A statement says that intentionally structured domestic wire transfers require full originator information only when they reach five lakh rupees. Is that true or false? And if technical limits stop cross-border originator data from staying with a linked domestic transfer, how many years must the intermediary bank keep the record?

> 1 C: "3. Structured domestic wire = Rs 5 lakh (T/F)? · Intermediary bank retention years?" · H: 8 s

N082 · The statement is false: the walk-in domestic threshold, including structured transfers, is fifty thousand rupees, not five lakh. And the intermediary bank must keep those cross-border records for at least five years.

> 1 C: "False (Rs 50,000, not Rs 5 lakh) · Intermediary retention: >= 5 years"

N083 · Four. A cheque dated first March is presented for payment on tenth June. May the bank pay it?

> 1 C: "4. Cheque dated 1 March presented on 10 June · pay?" · H: 5 s

N084 · No. Cheques, drafts, pay orders, and banker's cheques cannot be paid beyond three months from the date of the instrument. First March to tenth June is over three months, so the cheque is stale.

> 1 C: "No: stale beyond 3 months (1 Mar → 10 Jun)"

N085 · Five. Which body operates CKYCR, from what date did CKYCR upload become mandatory for legal entities, and when a bank downloads current compliant KYC using a KYC Identifier, who bears responsibility for verifying identity and address?

> 1 C: "5. CKYCR operator · Legal Entity start date · who bears ID/address responsibility?" · H: 8 s

N086 · CERSAI operates CKYCR. Upload became mandatory for legal entities from first April twenty twenty-one. And the last uploading regulated entity bears responsibility for verifying identity and address.

> 1 C: "CERSAI · Legal Entities: 1 Apr 2021 · Responsibility: last uploading RE"

## From memory

N087 · Pen down now, and four quick figures from memory. First: what is the maximum age of an offline Aadhaar XML or QR code used in V-CIP?

> 1 C: "1. V-CIP offline Aadhaar XML/QR max age?" · H: 4 s

N088 · Three working days. Second: state the periodic KYC updation cycle for high-risk, medium-risk, and low-risk customers.

> 1 C: "3 working days · 2. Re-KYC: High / Medium / Low?" · H: 5 s

N089 · Two years, eight years, and ten years. Third: above what rupee threshold must a walk-in domestic wire transfer carry full originator and beneficiary information?

> 1 C: "2 / 8 / 10 years · 3. Walk-in domestic wire threshold?" · H: 4 s

N090 · Fifty thousand rupees. Fourth: within how many days must a bank upload a new account's KYC to CKYCR, and within how many days an update?

> 1 C: "Rs 50,000 · 4. CKYCR: new upload vs update?" · H: 5 s

N091 · Ten days for a new account, and seven days for updated KYC.

> 1 C: "10 days (new) · 7 days (update)"

N092 · Today you followed Savithri through a live video onboarding call, kept her record fresh across risk cycles, enforced wire-transfer and cheque safeguards with Nagaraj, shared clean files through CKYCR, and spotted red flags on the live monitoring screen.

> 1 M: centre "A04b: KYC in Action" · "V-CIP: par with F2F; XML <=3 working days; PAN/e-PAN (no print); Indian IP/GPS; no prompting; concurrent audit; store in India 5 yrs" · "Ongoing & PEPs: Re-KYC 2/8/10 yrs; >=3 intimations (>=1 letter); PEP = foreign official + senior mgmt approval" · "Wires & Counter: Wire >=Rs 50k walk-in (all cross-border/a/c holder); 3 workdays info; 5 yr intermediary; stale 3 mo; a/c payee Rs 50k co-op; DD >=Rs 50k no cash; Rule 114B PAN/Form 60; UCIC" · "CKYCR & Monitoring: CERSAI; 10d new / 7d update; Ind 1 Jan 2017 / LE 1 Apr 2021; last uploading RE liable; MLM → RBI+FIU-IND; Mule SOP (Jul 2027): 7d decision, 31st day lift hold, 30d grievance"

N093 · One small question before we meet next. Tomorrow morning at Kadamba Bank, a thirteen-year-old schoolgirl comes in with her mother to open a savings account and asks for a two thousand rupee overdraft. Gowri says yes to the account and no to the overdraft. Find out why, and what changes at eighteen.

> 1 C: "Homework: 13-year-old SB account (yes) vs Rs 2,000 overdraft (no) · what changes at 18?"

N094 · Savithri's video call ends with a clear green tick on Gowri's monitor, and Keerthana locks her KYC register for the evening. Next class, we open accounts for minors, special customers, and joint holders.

> 1 C: "Next: Opening accounts (minors, special customers, CA discipline, LEI & joint accounts)"
