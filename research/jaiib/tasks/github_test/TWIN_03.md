# TWIN_03: Deposit insurance, Ombudsman, customer rights, electronic fraud liability: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_03.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A20
N045: Older rules said no deposit insurance at all. Today IFSCA says they are insured only where the DICGC Act applies, so never assume cover.
N099p: None. IFSCA grants the licence, there is no lender-of-last-resort support, and deposit cover can never be assumed: it applies only where the DICGC Act applies.

### bfm/A21
N039: RBI compounds all contraventions except section three-a, unauthorised forex dealing, with raised ceilings: AGM sixty lakh, DGM two point five crore.

### bfm/D01
N099: Now five quick ones; say the schedule aloud. One: the premium paid to DICGC, the Deposit Insurance and Credit Guarantee Corporation.
N111: Overdue fixed deposit is Schedule three, Demand Deposits; corporate debenture is Schedule eight, Investments; and the DICGC premium is Schedule sixteen.

### abm/B07b
N074: No. Section sixteen overrides the Right to Information Act and bars revealing identities or inquiry details to the press; leaking them invites service-rule action or a five-thousand-rupee penalty.

### brbl/A04
N048: And here is a quiet condition. Such a bank gets that insurance only if the law of its State lets the RBI put the management aside, for up to five years. So the parent must give the teacher some room.  [DICGC Act: 'eligible co-operative bank' only if State law lets the RBI supersede the management for up to 5 years]

### brbl/A12
N031: You ask only one thing. Where was the hole? There are three possible places. The first, in the bank. It sent no message, or its system was open. Then the customer pays nothing. Even if she has not reported it.  [1. BANK'S negligence → ZERO liability, reported or not]
N032: The second, somewhere in between, at a payment app or the telephone company. Neither she nor the bank did anything wrong. Then she pays nothing if she reports it within five days. After that, it depends on the policy of the bank.  [2. THIRD-PARTY breach → ZERO liability if reported within 5 CALENDAR DAYS · later: bank's policy]
N047: Girija cannot write to him. If the bank wants to reject a complaint, or gives her only a part of it, the case goes to the Internal Ombudsman automatically. He looks at it before the answer goes out.  [No direct complaints · every REJECTED or PARTLY resolved complaint goes to the IO automatically (within 20 days)]
N048: Can the bank overrule his decision? Only one person can, the director in charge of customer service. And there is no appeal against him. One paper asked just that. But the customer must be told that she can go on, to the RBI.  [IO overruled only by the COMPETENT AUTHORITY (director in charge of customer service) · NO appeal against the IO · customer told: RBI Ombudsman]
N049: And this is the second door, the ombudsman of the RBI. It costs nothing. The scheme is new, since the first of July twenty twenty-six. Older complaints still go by the one from twenty twenty-one.  [RBI OMBUDSMAN: Integrated Ombudsman Scheme, 2026 (RB-IOS), from 1 JULY 2026]
N050: First she writes to the bank. Then she waits thirty days. If there is no answer, or a bad one, she has ninety days for the ombudsman. In the old scheme it was a whole year.  [Bank first → wait 30 DAYS → complain within 90 DAYS (2021 scheme: 1 year)]
N062: Nothing. It is within five days.  [Zero liability: within 5 calendar days]

### brbl/A13
N031: No, says Vikrant, and he is happy to know it. There is an insurance for this. If your bank fails, you get up to five lakh back. And nobody asked you for a premium, the bank pays it.  [DEPOSIT INSURANCE (DICGC): up to ₹5 LAKH per depositor per bank · since 4 February 2020 · the BANK pays the premium]
N039: So who is this DICGC, the Deposit Insurance and Credit Guarantee Corporation? One paper asked who runs it, and offered the Finance Ministry and the insurance regulator. It is neither. All its shares belong to the RBI, and the chairman of its Board is the Governor or a Deputy Governor.  [DICGC: statutory corporation (DICGC Act, 1961) · 100% owned by RBI · chair: RBI Governor or a DEPUTY GOVERNOR]
N040: Its directors are appointed for three years, and may serve six at most. And it keeps three separate funds: one for deposit insurance, one for credit guarantees, and one general fund.  [Nominated directors: 3 years, max 6 · 3 FUNDS: Deposit Insurance, Credit Guarantee, General · RBI may advance up to ₹5 crore]
N044: Whoever gives false statements can go to prison, up to three years. And for other breaches, since January twenty twenty-four, the corporation itself can set a penalty of up to one and a half lakh.  [s. 47: false statements: up to 3 years + fine · other defaults: penalty by DICGC up to ₹1.5 lakh + ₹7,500 a day (from 22 January 2024)]
N045: In the old days a bank could be frozen, and people stood outside for years. They were not poor, and still could not buy medicine. This was changed in twenty twenty-one. When the RBI freezes a bank, people get their insured money within ninety days.  [s. 18A (2021): RBI restricts withdrawals → DICGC pays INTERIM amount within 90 DAYS]

### brbl/A17
N040: But who can live on two hundred and fifty rupees, asks Vikrant? Nobody. And that is why this queue is hardly used today. Our deposits are insured, and for insured banks, the rule of two hundred and fifty rupees does not apply at all. The insurance pays, much more, and then it takes its own share from what is left.  [Insured bank (DICGC liable): ₹250 rules do NOT apply · DICGC pays depositors, then recovers from the assets]

### brbl/A18
N034: And if a finance company takes deposits that it isn't allowed to take? Three years, and up to twice the deposits.  [s. 58B(5): unauthorised NBFC deposits: up to 3 YEARS + up to TWICE the deposit]
N038: And the third list belongs to the deposit insurance. If a bank doesn't send its returns there, the D-I-C-G-C takes one and a half lakh, and seven and a half thousand a day.  [DICGC ACT, s. 47: returns or books not given: ₹1,50,000 + ₹7,500 a DAY · pay in 14 days]

### brbl/A25
N046: And those who collect deposits without being allowed to? There section forty-five K helps the RBI. It can give orders, it can ask for information, and it can stop a company from taking deposits.  [s. 45K, RBI Act: RBI may direct and stop DEPOSITS of any non-bank · s. 45J: advertisements · s. 45NA: no unauthorised collecting]

### brbl/B13
N002: Eight hundred dollars, for a phone that a sailor brought along. Bought from a man in a blue shirt, behind the fish market. Yusuf writes it down. That's section three. Only with an authorised person.  [USD 800 from an unauthorised dealer → contravention of s. 3(a)]
N021: To whom does one go for it? For almost everything to the RBI. Only for section three, money from an unauthorised dealer, you go to the Enforcement Directorate.  [s. 3(a), unauthorised dealing: ENFORCEMENT DIRECTORATE only · others: RBI]

### brbl/C01
N006: Integrated. The Integrated Ombudsman Scheme. And since the first of July twenty twenty-six there's a new edition. Anyone who complained before that day stays in the old one.  [INTEGRATED OMBUDSMAN SCHEME, 2026: from 1 JULY 2026 · earlier complaints stay under 2021]
N031: In Hindi one says Lokpal for both, and so the examiner once mixed in the other Lokpal, the one against corruption. That Lokpal sits for five years, or until what age? Seventy.  [RBI OMBUDSMAN 3 years · LOKPAL 5 years / 70]
N032: So three for ours, and five for the other.  [RBI OMBUDSMAN 3 years · LOKPAL 5 years / 70]
N033: And do I have to travel to Bengaluru? No. It's all the same where you live. One country, one Ombudsman.  [ONE NATION, ONE OMBUDSMAN: no territory]
N044: No. The Lok Adalat has no such rule. Thirty days, that's ours.  [✗ · 30 DAYS = Ombudsman scheme]
N049: Now it's the bank's turn. The Ombudsman asks us for our side, in writing. How many days do we get? Fifteen.  [The bank's written reply within 15 DAYS]
N052: Last, the money. How big may the dispute be? There's no limit. Even ten crore. But what the Ombudsman may give as compensation has a lid. For actual financial loss caused by the bank's mistake, the cap is thirty lakh. What was it in the old scheme? Twenty lakh.  [DISPUTE: no limit · compensation for LOSS up to ₹30 LAKH · old scheme 20 lakh]

### brbl/C02
N022: Who throws out what doesn't fit? He doesn't have to do it himself. His deputy may do that. Both are officers of the RBI, and they're appointed for three years at a time.  [REJECTION: also by the DEPUTY OMBUDSMAN]
N052: Five marks from Maski. Money's been stolen from Farzana's account at Maski Rock Bank. She's reported it to the police, and written to the bank. After forty days without an answer, she writes to the Ombudsman. Her loss is thirty-two lakh, and for her trouble she asks for two. Hanumantha is the bank's nodal officer, a General Mana  [Case · Maski Rock Bank · Farzana: fraud, police complaint, no reply for 40 days · loss ₹32 lakh, harassment ₹2 lakh · Hanumantha, General Manager, nod]

### brbl/C25
N012: Yes. Both may. What's not yet in court is called pre-litigation. And there's no waiting time and no last day for coming here. The thirty days that you know belong to the Ombudsman.  [✓ PRE-LITIGATION]

### brbl/C27
N003: Three commissions. In the district, in the State, and one for the whole country. By the Consumer Protection Act of twenty nineteen, the amount decides. In the Act, the district one takes up to one crore. Since the end of twenty twenty-one, it's less, only up to fifty lakh.  [DISTRICT COMMISSION: ≤ ₹50 LAKH since the 2021 RULES · Act says 1 crore]

### brbl/D32
N003: Before two thousand five that would've been the end of it. Today she's got a right to an answer. And your own bank, Priyanka, sits on the other side of this counter. Today, who may ask, whom, and for what.  [RIGHT TO INFORMATION ACT, 2005 ( RTI ): WHO may ask? · WHOM? · for WHAT?]

### ppb/A07
N054: One question he asks last, and very quietly. And if a bank goes down? Then the deposit insurance pays. Its name is D-I-C-G-C. When an insured bank is closed, it pays every depositor up to five lakh rupees, interest included. And our passbook must tell you that this cover exists.  [Insured bank wound up → DICGC pays each depositor up to Rs 5 LAKH (principal + interest) · passbook shows cover details]

### ppb/A07b
N040: So the tax office may take a little from your account, by the law. But what if a thief takes something? Kumaraswamy comes in with his phone in his hand. Forty thousand rupees are gone, he says, and I gave my O-T-P to nobody.  [Unauthorised debit · customer shared nothing]
N042: If you tell us within three working days after our message, you lose nothing. And within ten working days the bank must put the money back into your account, even before it knows who took it. That is the shadow credit.  [Report within 3 working days → zero liability · shadow credit within 10 working days]
N061: And Kannan has a message on his phone. Thirty thousand rupees went out yesterday, and he gave his code to nobody.  [Kannan · unauthorised debit yesterday · shared nothing]

### ppb/A21
N081: On those stairs sits a tailor, Bhaskara. He is not our customer. His bank across the street has not answered him for six weeks, and forty thousand rupees are missing. May he go to RBI now? Take that home.  [Homework: no answer for six weeks, Rs 40,000 missing → may Bhaskara go to the RBI Ombudsman now?]
N082: Parvathi leaves the hundred and fifty rupees in her account. For needles and thread, she says.  [Next: the Ombudsman of RBI]

### ppb/A21b
N003: May he go to RBI now, that was your question. Yes, he may. After thirty days without an answer the door is open.  [Homework: YES · no reply within 30 DAYS → RBI Ombudsman]
N005: Not a judge with a hammer. He is an officer, and RBI appoints him. Not the government in Delhi, and not the banks.  [RBI OMBUDSMAN: an officer appointed by the RESERVE BANK]
N009: On the twelfth of November twenty twenty-one RBI made one out of three. One nation, one Ombudsman. Therefore it is called the Integrated Scheme.  [12 Nov 2021: INTEGRATED Ombudsman Scheme · ]
N026: Not every complaint can go to the Ombudsman. Our manager was rude, or the boss of that bank is a bad man? A complaint against the people at the top he does not take.  [NOT: general grievances against management or executives]
N058: Five of the sort that comes every time. One. Who appoints the Ombudsman? A: the central government. B: RBI. C: the banks' association.  [1. Ombudsman appointed by? A Govt · B RBI · C IBA]

### ppb/A22
N003: There is. The Consumer Protection Act of twenty nineteen. And it is not only for sewing machines. It is for us too, because a bank also sells something.  [CONSUMER PROTECTION ACT, 2019]
N004: There was one before it, from nineteen eighty-six. A good law, but nobody had a telephone in his pocket then, and nobody bought shoes on it.  [Replaced the Consumer Protection Act, 1986]
N063: The Consumer Protection Act of nineteen eighty-six.  [Act of 1986]

### ppb/A23
N001: We have taken a day off for this. You, Keerthana, Thimmaiah, and Bhaskara with his best shirt on. We sit on a long bench in Ballari, inside the District Consumer Commission.  [JAIIB Principles & Practices of Banking · Module A · May / June 2027]

### ppb/A24
N003: He may. And they must. It is one of the strongest rights that a small man has, and it costs ten rupees.  [RIGHT TO INFORMATION ACT, 2005]
N004: In the middle of the Right to Information Act there is one very short sentence. All citizens have the right to information.  [s. 3: ALL CITIZENS shall have the right to information]
N050: Five from the paper now. One. Who has the right to information? A: every person in India. B: every citizen. C: every company.  [1. Right to information: A every person · B every citizen · C every company]

### ppb/A24c
N041: This one. If the two disagree, the Right to Information wins.  [RTI Act OVERRIDES the Official Secrets Act, 1923]

### ppb/AR
N112: After thirty days. And from then on he has ninety days to write to the Ombudsman.  [30 days without answer → within 90 DAYS]
N120: The Right to Information Act of two thousand five. Thirty days.  [RTI ACT, 2005: 30 DAYS · fee Rs 10]
N125: One, notes and lien. Two, cheques. Three, those from abroad. Four, sending. And before five, complaints.  [1 cash, lien · 2 cheques · 3 NRI, FEMA · 4 payments, locker · 5 Ombudsman, consumer, RTI]

### ppb/B13b
N030: And two that you have met before. A customer who goes to the consumer commission has two years.  [CONSUMER PROTECTION ACT 2019: complaint within 2 YEARS]
N031: And one who goes to RBI's Ombudsman has ninety days after the bank's answer, or after its thirty days are over. In old notes it is one year.  [RBI OMBUDSMAN scheme 2026: within 90 DAYS (old: 1 year)]
N033: The consumer commission, with two years.  [2 years]

### ppb/B22
N006: And if you go broke, asks Thimmaiah? In our bank five lakh rupees of each depositor are insured. Here nothing is.  [3. NO DEPOSIT INSURANCE (DICGC: Rs 5 lakh, only for banks)]

### ppb/C05c
N014: So the clock. If she tells us within three working days, she loses nothing.  [Within 3 WORKING DAYS: ZERO liability]

### ppb/C11b
N037: Anyone who breaks into somebody else's computer, or damages it, pays for the damage. That is Section forty-three.  [Section 43: damage, unauthorised access → COMPENSATION]

### rbwm/B01b
N057: If he tells us within three working days, he loses nothing.  [Reported within 3 WORKING DAYS → ZERO liability]

### rbwm/B06
N005: Three reasons, says Rahmath. It is safe. If our bank fails, the deposit insurance still pays up to five lakh.  [1. SAFE: insured up to Rs 5 LAKH]

### rbwm/C03
N019: Then the customer bears nothing. Even if she reports it only after months, or never.  [ZERO liability, whether reported or not]
N050: Then it is five calendar days, instead of three working days.  [Zero liability: 5 CALENDAR days]

### rbwm/C06
N014: Which banks need an internal ombudsman? Commercial banks with ten or more banking outlets.  [Commercial banks with 10 or MORE outlets (not small finance, payments, local area banks)]
N020: In twenty twenty-one they became one. One nation, one ombudsman.  [Merged in 2021: ]
N028: After that you have ninety days to go to the ombudsman.  [Then file within 90 DAYS]
N034: But there is a limit on the compensation that the ombudsman can award. For a financial loss, up to thirty lakh rupees.  [Compensation for LOSS: up to Rs 30 LAKH]

### rbwm/C06b
N044: It supervises the offices of the ombudsman, twenty-four of them.  [Over 24 ombudsman offices · 32 consumer cells]
N049: And if a customer is not happy with the ombudsman? Banking is a service, so he can also go to the consumer commission, under the Consumer Protection Act of twenty nineteen.  [CONSUMER PROTECTION ACT, 2019: IN ADDITION to other laws · banking is a SERVICE]

### ieifs/A03
N045: The law about it draws one line. You may earn by selling cookers. You may not earn just by bringing in new members. That is a pyramid scheme, and it is forbidden.  [Consumer Protection (Direct Selling) Rules, 2021: PYRAMID and money circulation schemes prohibited]

### ieifs/C17
N017: And if you put a fixed deposit there and the company fails, deposit insurance pays nothing. With a bank, it covers up to five lakh rupees.  [Deposits there: NO DEPOSIT INSURANCE (DICGC) · bank: up to Rs 5 lakh]

### ieifs/C18
N004: Somebody who promises more than the law allows is either careless or in trouble. So today we cover five parts of the NBFC rule book: deposit limits, RBI Act sections and net owned fund, bank lending rules, customer rights and the ombudsman, and the four layers.  [1. Deposits 2. Profit and own money 3. Our bank and them 4. The customer 5. Complaints 6. The layers again]
N057: And if the company still refuses to listen, first she complains to the company itself, and if it does not answer in thirty days or says no, she can go to the Reserve Bank's ombudsman free of cost.  [1. Complain to the NBFC · 30 DAYS → 2. RBI OMBUDSMAN]
N059: The scheme is new since July twenty twenty-six.  [RESERVE BANK - INTEGRATED OMBUDSMAN SCHEME, 2026, from 1 July 2026]
N062: How much can the ombudsman give? Up to thirty lakh rupees for the loss, and up to three lakh for trouble and worry.  [UP TO Rs 30 LAKH for loss + UP TO Rs 3 LAKH for harassment]
N065: And large companies need an Internal Ombudsman of their own: deposit-taking ones with ten or more branches, and non-deposit ones with five thousand crore or more in assets.  [INTERNAL OMBUDSMAN: deposit-taking with 10 branches · others from Rs 5,000 CRORE]

### ieifs/C21
N074: Every depositor is insured up to five lakh rupees in one bank. This is done by DICGC, a company that belongs fully to the Reserve Bank, a wholly owned subsidiary.  [DICGC: DEPOSIT INSURANCE up to Rs 5 LAKH per depositor per bank]
N078: And if a bank does not answer her complaint within thirty days? Then there is the ombudsman of the Reserve Bank.  [COMPLAINT not solved in 30 DAYS → RBI OMBUDSMAN]
N080: DICGC is one of five wholly owned subsidiaries of the Reserve Bank; the second is the Note Mudran company, which prints currency notes.  [RBI's 5 SUBSIDIARIES: DICGC · BRBNMPL (prints notes)]

### ieifs/D34
N004: These two schemes bring more questions than all the rest of insurance. So we learn them so well that nobody can trick us. Then come two other schemes, the bank as a seller, and the ombudsman.  [1. The life scheme 2. The accident scheme 3. Health and crops 4. The bank as seller 5. The ombudsman]
N060: First she writes to the company. If there is no reply after one month, or she is not satisfied with the reply, she can go to the Insurance Ombudsman.  [1. Write to the INSURER · 2. After 1 MONTH without reply → INSURANCE OMBUDSMAN]

### afm/B17
N034: Good. Three words describe what he has protected. Confidentiality, nobody sees what he should not see.  [C: CONFIDENTIALITY: no unauthorised eyes]
