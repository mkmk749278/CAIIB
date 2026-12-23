# ABM · D14 · Banking and Cyber Frauds

- Module: D · Compliance in Banks and Corporate Governance

- Syllabus: D7.4 (Cyber and Digital Banking Frauds, Attack Taxonomy, Bank & Customer Controls)

- Place and people: Teesta Bank, Siliguri branch — Sunanda (Chief Compliance Officer), Tenzin (branch operations officer), Zubin (junior operations officer), Bikram (local retail customer). Case: Beas Bank, Shimla branch — Nandkishore (branch manager), Sheetal (retail customer), Ishan (IT security officer), Kalyani (compliance officer).

## Warm-up

N001 · First, the three Bharatiya Nyaya Sanhita Section three hundred thirty-six jail terms from last time: up to two years for simple forgery, up to three years for forgery harming reputation, and up to seven years for forgery with intent to cheat.

> 1 B: "D13 homework answers: BNS s. 336 — 2 yrs (simple) · 3 yrs (reputation) · 7 yrs (cheating)"

N002 · Now for the question that brings us here: today most banking frauds never touch paper or cash at a counter, so how do cyber attackers steal money and credentials?

> 1 N: "Siliguri branch helpdesk · morning rush"

N003 · Look across the Siliguri customer desk, where a young buyer named Bikram has just arrived holding a brand-new smartphone and a police notice.

> 1 N: "Bikram placing a phone box and police notice on Tenzin's desk"

N004 · Three weeks ago, Bikram paid twenty thousand rupees on a sleek discount shopping website and even received the genuine phone by courier. Today the police called him because that phone was paid for using a third person's stolen credit card.

> 1 N: "Three-way flow: Bikram -> fake shop site -> real merchant paid with stolen card"

N005 · Zubin glances at the invoice and wonders aloud: is this just ordinary phishing, or is there a specific exam name for a three-party shopping trap like this?

> 1 B: "Two speech bubbles: 'Normal phishing' / 'Triangulation fraud — a third party's stolen card bought the phone'"

N006 · Pause for a moment and pick the bubble that fits Bikram's story.

> 1 B: "Two speech bubbles held · H: 5 s"

N007 · Chief Compliance Officer Sunanda walks over and tells Bikram he is caught in triangulation fraud, not ordinary phishing. He lost twenty thousand rupees to a fake storefront, while an innocent cardholder lost money to the real merchant.

> 1 N: "Sunanda joins Tenzin and Zubin at the helpdesk"

N008 · By the end of this class, you will spot every major cyber fraud from a short real-world story, separate look-alike attack pairs cleanly, recognize malware by what it does, and know the exact duties of banks and customers.

> 1 B: "Today: Human tricks · Channel hijacks · Malware & APT · Rare terms board · Bank & customer controls"

## Tricking the human: triangulation and the phishing family

N009 · Sunanda starts with the simplest truth in cyber security: before attackers break any software, they usually try to trick a human being. That broad art of manipulating people into giving away secrets or money is called social engineering.

> 1 B: "Social engineering: Manipulating people into revealing credentials or sending money"

N010 · Bikram's case is a classic social engineering trap called triangulation fraud. A fraudster builds a fake online store, collects twenty thousand rupees from the buyer, and ships the real product from a genuine retailer using someone else's stolen card.

> 1 B: "Triangulation fraud: Fake store takes buyer's ₹20,000 -> orders real goods with 3rd party's stolen card"

N011 · Notice the difference between triangulation and phishing. In triangulation, three parties sit in a triangle around a real product delivery. In phishing, the attacker sends a deceptive email or fake website link posing as a trusted bank to steal your password, PIN, or card details directly.

> 1 B: "Pair 1 · Triangulation (fake store + 3rd party stolen card) vs Phishing (fake email/site stealing credentials)"

N012 · Now separate the phishing family by the exact channel used, because examiners love testing these look-alike names in pairs. Ordinary phishing arrives through email or a counterfeit web link.

> 1 B: "Phishing = Email / counterfeit web link"

N013 · When an attacker researches one specific employee or customer and crafts a customised email using their real name, branch, or role, that targeted attack is called spear phishing.

> 1 B: "Spear phishing = Targeted phishing aimed at one specific person"

N014 · Change the channel from email to a text message on your phone, and the name changes to smishing — short for SMS phishing. A fake KYC-expiry text with a clickable link is textbook smishing.

> 1 B: "Smishing = SMS text-message phishing"

N015 · Change the channel again to a live voice call, and it becomes vishing — voice phishing. In the Reserve Bank's BE(A)WARE booklet, vishing callers pose as bankers or government officials, share your name or birth date to build trust, and create fake urgency to extract your OTP or CVV.

> 1 B: "Vishing = Voice-call phishing (imposter creates urgency for OTP / PIN / CVV)"

N016 · Quick check at the desk. A fraudster calls a Siliguri depositor claiming to be from the bank's card department and demands an OTP to stop a fake penalty. Is this phishing, smishing, or vishing?

> 1 B: "Check 1: Fake bank phone call demanding OTP — Phishing, Smishing, or Vishing? · H: 5 s"

N017 · Vishing, because the deception happens over a voice phone call. Keep the channel cue sharp: email is phishing, SMS is smishing, and voice is vishing.

> 1 B: "Vishing (Voice call = Vishing · SMS = Smishing · Email = Phishing)"

## Hijacking the channel: spoofing, session hijacking, SIM swap, skimming and DDoS

N018 · Zubin asks Sunanda: what if the customer never falls for a fake email or phone call, yet the attacker still takes over their account or card?

> 1 N: "Zubin sketches a customer-to-bank arrow on his notepad"

N019 · Sunanda points to the middle of Zubin's arrow. Here the attacker targets the communication channel, the telecom network, or the physical machine itself. Let us learn these in clear pairs so you never mix them up.

> 1 B: "Lane 2 · Hijacking the channel: Spoofing · MITM & Session Hijacking · SIM Swap · Skimming · DDoS"

N020 · First pair: spoofing versus session hijacking. Spoofing means disguising or falsifying an identity — such as a caller ID, email address, IP address, or website — to pose as a trusted entity and gain access or trick a user.

> 1 B: "Spoofing: Faking an identity (caller ID, email, IP, or site) to pose as trusted"

N021 · Now suppose a customer is already logged into internet banking. If an attacker secretly sits between the customer and the bank to intercept or alter data traveling between them, that is a Man-in-the-Middle attack.

> 1 B: "Man-in-the-Middle (MITM): Attacker sits between user and bank to intercept or alter traffic"

N022 · Inside a Man-in-the-Middle attack, if the attacker replaces the client's IP address with their own or steals the active session token to stay inside the customer's live banking session, the exact exam name is session hijacking.

> 1 B: "Session hijacking: MITM replacing client IP / stealing token to take over an active session"

N023 · Remember that pair cleanly: spoofing fakes an identity to get in the door, while session hijacking steals a live, already-authenticated session.

> 1 B: "Pair 2 · Spoofing (fakes identity) vs Session Hijacking (takes over active logged-in session)"

N024 · Next pair: SIM swapping versus card skimming. In SIM swapping — also called SIM cloning — a fraudster gathers a customer's identity details, often posing as telecom staff offering a free upgrade, and obtains a duplicate SIM or e-SIM for the customer's bank-registered mobile number.

> 1 B: "SIM swapping / cloning: Duplicate SIM for registered mobile -> intercepts bank OTPs"

N025 · The customer's own phone suddenly loses mobile network signal, while every bank OTP goes straight to the fraudster's duplicate SIM. That sudden loss of signal in a normal coverage area is the biggest red flag noted by the Reserve Bank.

> 1 B: "Warning sign: Sudden loss of mobile signal in normal area -> call telecom immediately"

N026 · Compare that with ATM or debit card skimming. Here the attacker attaches a hidden hardware skimmer to the card slot of an ATM or payment machine to copy the card's magnetic stripe data, while a tiny hidden camera or dummy keypad captures the PIN to make a duplicate card.

> 1 B: "Card skimming: Hidden slot device copies magstripe + camera/keypad steals PIN"

N027 · Notice the split in that pair: SIM swapping hijacks your mobile number to steal OTPs, whereas card skimming copies your physical card strip and PIN at an ATM or merchant terminal.

> 1 B: "Pair 3 · SIM Swap (hijacks mobile SIM for OTPs) vs Card Skimming (copies card magstripe + PIN)"

N028 · One more network attack belongs in this lane: Distributed Denial of Service, or DDoS. Here an attacker uses many infected machines at once to flood a bank's website or server with junk traffic, overwhelming system resources so genuine customers cannot get through.

> 1 B: "DDoS: Many hosts flood a server with traffic -> blocks genuine customer access"

N029 · Quick check. An attacker slips into the middle of an active online banking transfer and replaces the customer's IP address with their own to keep the session open. Is that spoofing, SIM swapping, or session hijacking?

> 1 B: "Check 2: MITM replaces client IP to hold active net-banking session — name the attack? · H: 5 s"

N030 · Session hijacking. Spoofing only fakes an identity, and SIM swapping targets the mobile SIM card — taking over an active logged-in session is always session hijacking.

> 1 B: "Session hijacking (takes over active authenticated session)"

## Infecting the machine: malware by what it does and APT

N031 · Tenzin now asks: what about malicious software that gets installed quietly on a bank computer or a customer's phone? How do we tell the main malware names apart in the exam?

> 1 N: "Tenzin opens the branch incident register"

N032 · Sunanda tells him to ignore scary jargon and classify every malware strictly by what it does once it lands on the machine. Let us walk through the four exam favourites one by one.

> 1 B: "Lane 3 · Infecting the machine: Trojan · Spyware · Ransomware · APT"

N033 · First is the Trojan, or Trojan horse. Just like the wooden horse of Troy, it is a computer program that pretends to be useful, legitimate software while hiding malicious code inside to evade security and grant unauthorised access.

> 1 B: "Trojan horse: Disguised as legitimate software -> hides malicious code for unauthorised access"

N034 · Watch a common exam trap here: unlike a self-replicating worm, a Trojan relies on disguise to trick someone into running it.

> 1 B: "Trap check: Trojan = disguised useful program (does NOT simply self-replicate like a worm)"

N035 · Second is spyware. Spyware is secretly installed on a device to watch and collect information on people or organisations without their knowledge — including keyloggers that record every keystroke you type.

> 1 B: "Spyware: Secretly installed to monitor and steal data (includes keyloggers)"

N036 · The Reserve Bank's BE(A)WARE booklet flags practical clues that spyware may be running on a phone: unfamiliar apps appearing, unusually fast battery drain, the phone heating up, or a sudden surge in mobile data usage.

> 1 B: "RBI BE(A)WARE spyware signs: Unknown apps · fast battery drain · phone heating · data surge"

N037 · Third is ransomware — one of the most repeated exam topics in recent cycles. Ransomware is malicious software that encrypts or locks a victim's files and systems, denying access until a ransom payment is made to unlock them.

> 1 B: "Ransomware: Encrypts / locks files and demands ransom to restore access"

N038 · Fourth is Advanced Persistent Threat, or APT. Under the National Institute of Standards and Technology glossary, an APT is a sophisticated, well-resourced adversary that breaks into an organisation's network and stays inside quietly over an extended period to steal information continuously or undermine critical systems.

> 1 B: "APT: Sophisticated adversary · long-term covert presence · continuous data exfiltration"

N039 · Pair APT right next to DDoS, because examiners love testing this exact trap: a DDoS attack causes immediate, noisy service disruption, whereas an APT is stealthy and long-term, avoiding sudden noise so it can remain undetected.

> 1 B: "Pair 4 · DDoS (immediate noisy traffic flood) vs APT (stealthy, long-term network intrusion)"

N040 · Quick check. A multi-statement exam question claims that an Advanced Persistent Threat causes immediate short-term disruption with no long-term presence. True or false?

> 1 B: "Check 3: 'APT causes immediate short-term disruption with no long-term presence' — True or False? · H: 5 s"

N041 · False. The word persistent is right in the name — an APT maintains stealthy, long-term unauthorised access, while immediate disruption belongs to DDoS.

> 1 B: "False — APT is stealthy and long-term (immediate disruption is DDoS)"

## Rare and emerging terms on one board

N042 · Before moving to controls, Sunanda puts the less frequent but recently asked cyber terms onto one clean reference board so a surprise match-the-following question never catches you off guard.

> 1 B: "One-board reference: Pharming · Whaling · Juice Jacking · Malvertising · Sniffing · Zero-day · QR & Mule scams"

N043 · First pair on the board: pharming and whaling. Pharming uses technical tampering — such as corrupting a domain name system — to redirect users silently to a fake website even when they type the real address. Whaling is spear phishing aimed specifically at top executives like a Chief Executive Officer or Chief Financial Officer.

> 1 B: "Pharming = DNS/technical redirect to fake site · Whaling = Phishing aimed at CEO/CFO"

N044 · Second pair: juice jacking and malvertising. In juice jacking, described in RBI's BE(A)WARE booklet, fraudsters tamper with public USB charging ports to slip malware onto plugged-in phones and steal saved data. In malvertising, attackers embed malicious code inside online advertisements so clicking the ad delivers malware.

> 1 B: "Juice jacking = Malware/data theft via public USB charger · Malvertising = Malicious online ads"

N045 · Third pair: sniffing and zero-day vulnerability. Sniffing means intercepting and capturing data packets as they travel across a network. A zero-day vulnerability is a freshly discovered software weakness that attackers exploit before the software maker has released a patch.

> 1 B: "Sniffing = Capturing network data in transit · Zero-day = Flaw exploited before a patch exists"

N046 · Finally, remember three everyday retail traps from RBI's BE(A)WARE booklet: screen-sharing apps that hand remote device control to fraudsters, fake QR code scans where scanning sends money instead of receiving it, and money mules — people duped into letting stolen funds pass through their bank account for a small commission, landing them in police money-laundering probes.

> 1 B: "RBI retail traps: Screen-sharing remote access · QR scan sends money · Money mules (laundering risk)"

## What the bank does and what the customer does

N047 · Zubin asks: when a branch faces all these threats every single day, what must the bank put in place, and what is the customer's own responsibility?

> 1 N: "Sunanda opens RBI's IT Governance Directions on her screen"

N048 · Start with the bank's side under the Reserve Bank of India's Master Direction on Information Technology Governance, Risk, Controls and Assurance Practices, two thousand twenty-three, effective from one April two thousand twenty-four.

> 1 B: "RBI IT Governance Master Direction, 2023 (w.e.f. 1 Apr 2024): Board, CISO, MFA, VAPT, DR"

N049 · Governance begins at the top: every bank must have a Board-level IT Strategy Committee with at least three directors, chaired by an independent director with substantial IT expertise, meeting at least quarterly, plus a senior Chief Information Security Officer who carries no business targets and does not report to the Head of IT.

> 1 B: "IT Strategy Committee (min 3 directors, quarterly) · Independent CISO (no business targets)"

N050 · At the technical layer, the bank enforces multi-factor authentication for privileged and critical access, runs Vulnerability Assessments at least every six months and Penetration Testing at least every twelve months on critical and customer-facing systems, and conducts half-yearly Disaster Recovery drills with tested, protected backups — the strongest operational shield against ransomware.

> 1 B: "Controls: MFA · VA every 6 months · PT every 12 months · Half-yearly DR drills & tested backups"

N051 · When a cyber incident strikes, two mandatory reporting clocks run immediately: under CERT-In's Directions of April two thousand twenty-two, organisations must report specified cyber incidents to CERT-In within six hours and preserve system logs for at least one hundred eighty days, while banks must also proactively notify the Reserve Bank and share threat details with IB-CART.

> 1 B: "CERT-In (Apr 2022): Report within 6 hours · Keep ICT logs >= 180 days · Notify RBI & IB-CART"

N052 · Now turn to the customer's side from RBI's BE(A)WARE booklet. Never click links or attachments in unsolicited emails, never share your PIN, password, CVV, or OTP with anyone, never enter a PIN or scan a QR code to receive money, and avoid public USB charging ports.

> 1 B: "Customer hygiene: No unsolicited links · Never share OTP/PIN/CVV · No PIN/QR to receive · Avoid public USB"

N053 · If a fraud still happens, the customer must immediately block the card and freeze debits on linked channels through the bank's official number, and report the incident on the national cybercrime helpline nineteen thirty or on cybercrime dot gov dot in.

> 1 B: "After fraud: Block card & freeze channels via official bank number · Call 1930 or cybercrime.gov.in"

## Case study: Beas Bank, Shimla branch

N054 · Now step out of Siliguri and visit Beas Bank's Shimla branch on a busy Friday afternoon. Branch manager Nandkishore, IT security officer Ishan, and compliance officer Kalyani are handling three cyber alerts at once.

> 1 N: "Beas Bank, Shimla branch · Friday afternoon alert"

N055 · Retail customer Sheetal received a text message warning that her KYC would expire in two hours. She clicked the link and typed her net-banking ID. Within an hour, her phone lost all mobile signal while an attacker activated a duplicate SIM, captured her OTP, and transferred four lakh fifty thousand rupees.

> 1 B: "Sheetal: KYC SMS link -> entered ID -> phone lost signal -> duplicate SIM stole OTP -> ₹4.5 lakh lost"

N056 · At the same hour, Ishan watches Shimla's customer web portal grind to a halt under a massive flood of junk requests from thousands of machines, while Kalyani stops a clerk from clicking an unsolicited email attachment promising an urgent salary update.

> 1 B: "Portal flooded by junk traffic · Clerk almost clicked unsolicited email attachment"

N057 · Five exam-style questions on Shimla. Question one: what is the exact name of the SMS-based attack that tricked Sheetal into clicking the fake KYC link?

> 1 B: "Q1: Fake KYC link sent via SMS — name this attack? · H: 7 s"

N058 · Smishing. Do not answer phishing or vishing here, because phishing refers to email and vishing refers to a voice phone call.

> 1 B: "A1: Smishing (SMS phishing — not email phishing or voice vishing)"

N059 · Question two: what attack caused Sheetal's phone to lose network signal while the fraudster intercepted her bank OTP?

> 1 B: "Q2: Phone lost signal + duplicate SIM intercepted OTP — name this attack? · H: 7 s"

N060 · SIM swapping, also called SIM cloning. Remember that sudden network loss in a normal signal zone is the classic warning sign.

> 1 B: "A2: SIM swapping / SIM cloning"

N061 · Question three: name the traffic-flood attack slowing down Shimla's customer web portal, and state how it differs from an Advanced Persistent Threat.

> 1 B: "Q3: Portal slowed by traffic flood from many machines — name it and contrast with APT? · H: 7 s"

N062 · Distributed Denial of Service, or DDoS. It disrupts service immediately by overloading traffic, whereas an Advanced Persistent Threat hides quietly inside a network over a long period to steal data without making sudden noise.

> 1 B: "A3: DDoS (immediate traffic overload) vs APT (stealthy, long-term covert intrusion)"

N063 · Question four: if that unsolicited email attachment had instead encrypted the branch's loan files and demanded payment to unlock them, what malware would that be, and which action is clearly not a best practice against it?

> 1 B: "Q4: Encrypts files & demands payment — name malware + what is NOT a best practice? · H: 7 s"

N064 · Ransomware; and clicking links or attachments in unsolicited emails is never a best practice against it. Tested offline backups, timely patching, and ignoring unsolicited links are the real defences.

> 1 B: "A4: Ransomware · NOT a best practice: clicking links in unsolicited emails"

N065 · Question five: under CERT-In's April two thousand twenty-two Directions, within how many hours must Beas Bank report a specified cyber incident to CERT-In, and for how many days must it retain system logs?

> 1 B: "Q5: CERT-In reporting window and mandatory ICT log retention period? · H: 7 s"

N066 · Within six hours of noticing the incident, and system logs must be preserved for at least one hundred eighty days. Do not confuse the six-hour CERT-In clock with the fourteen-day fraud return clock we cover next time.

> 1 B: "A5: Report within 6 hours · Preserve ICT logs >= 180 days"

## Closing recall and homework

N067 · Before we close, take a quiet breath and recall the three attack pairs from today: phishing versus smishing versus vishing, spoofing versus session hijacking, and DDoS versus Advanced Persistent Threat.

> 1 B: "Recall: Phishing/Smishing/Vishing · Spoofing vs Session Hijacking · DDoS vs APT · H: 7 s"

N068 · Email, SMS, and voice; faking an identity versus stealing an active logged-in session; and an immediate noisy traffic flood versus a stealthy long-term network intruder.

> 1 B: "Email/SMS/Voice · Fake ID vs Active session · Immediate flood vs Long-term stealth"

N069 · Your homework before our next class: write one-line definitions for triangulation, session hijacking, and Advanced Persistent Threat — then ask yourself: once a branch detects a five crore rupee fraud or a cyber heist, who gets informed, in how many days, and how is it provisioned?

> 1 B: "Homework: 1-line defs for Triangulation, Session Hijacking, APT · Next: Fraud reporting & provisioning (D15)"

N070 · Carry that story-before-name habit into every cyber question on exam day, and we will open the branch fraud reporting register together next time.

> 1 N: "Siliguri helpdesk lights dim at closing hour"
