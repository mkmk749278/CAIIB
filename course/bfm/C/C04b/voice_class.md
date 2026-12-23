# Voice parts from `course/bfm/C/C04b/script_class.md`

One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;
same voice and settings for every part.

## part_1.mp3 · Warm-up + Chapter 1 · RTGS and NEFT: two pipes for rupees + Chapter 2 · The bank network: INFINET, SFMS, and SWIFT + Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories (N001–N064a) (1 turns, 9041 chars)

**1. Teacher** (N001–N064a)
```
Four fifty-five in the afternoon at South Bank's treasury desk. Dealer Meera buys three hundred crore rupees of government bonds. Two questions hit her desk at once: which payment pipe settles her bond trade, and on which day does the cash move? Officers split immediately: some say RTGS handles every large transfer, while others say CCIL settles bonds on a net basis. Keep your choice until the end of class. First, last class's practice sum on fifty thousand crore rupees of NDTL: what were CRR at three percent, the ninety percent daily floor, and SLR at eighteen percent? CRR is one thousand five hundred crore rupees, the ninety percent daily floor is one thousand three hundred fifty crore, and SLR is nine thousand crore rupees. If you used ninety-nine percent for the floor, remember that temporary rule ended on thirtieth November twenty twenty-six. One quick reach back to forex: which global network carries cross-border bank payment messages without moving money itself? SWIFT. Keep that distinction in mind, because we meet its Indian domestic twin tonight. Start with the two rupee pipes: RTGS and NEFT. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India. RTGS stands for Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting. Because settlement happens directly in RBI's own books, every RTGS payment is final and irrevocable the moment it posts. Note the limits: RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI. It settles both interbank and customer payments in real time, with zero netting at any point in the day. July twenty twenty-four asked this as a three-statement question, planting a false line that RTGS settles on a day-end net basis. We will test that exact trap in our closing round. RTGS began operations on twenty-sixth March two thousand four, and has run twenty-four by seven since fourteenth December two thousand twenty. Watch one date trap: RBI's live launch date is twenty-sixth March two thousand four, with customer transfers from twenty-ninth April, while the IIBF book says fully activated in October two thousand four. So if a question asks when RTGS was fully activated, pick October; if it asks when it began, pick March. Also separate who owns RTGS from who built its wires. RBI owns and operates RTGS. When July twenty twenty-four asked which institution developed RTGS, the exam answer is IDRBT, the bank technology institute in Hyderabad. Now NEFT, National Electronic Funds Transfer. Does NEFT settle each transfer one by one? No. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day. Batches run from twelve-thirty at night to midnight on all days, twenty-four by seven. NEFT launched in November two thousand five. What minimum and maximum amount does RBI prescribe for NEFT? None. RBI sets no minimum or maximum on NEFT, though a bank's Board may fix its own risk cap. Watch one exception: a walk-in customer without a bank account may remit cash via NEFT up to fifty thousand rupees per transaction. Both pipes are credit-push only, meaning only the sender pushes funds out; neither pipe can pull money from another account. Both offer a free beneficiary name look-up before sending, and use an eleven-character IFSC: four bank letters, zero, and six branch characters. And when should NEFT money reach the other account? Within two hours after its batch is settled. RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders. For large transfers, any non-individual RTGS or NEFT of fifty crore rupees or more requires a twenty-character Legal Entity Identifier, or LEI. In India, LEI is issued by Legal Entity Identifier India Limited, LEIL, a subsidiary of CCIL. Also remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code. Under RTGS, the beneficiary bank must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier. If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent. Let us calculate one. A client sends fifty lakh rupees via RTGS; the account is closed, and return is two days late. Repo Rate today is six percent after the December policy. Add two percent to get eight percent. Your turn. Key fifty lakh times zero point zero eight, times two, divided by three hundred sixty-five. Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS. Quick check on the rupee pipes. First: a customer wants to send one lakh fifty thousand rupees. RTGS or NEFT? NEFT, because RTGS starts at two lakh rupees. Second: how many batches does NEFT run daily? Forty-eight half-hourly batches. Third: a company sends sixty crore rupees by NEFT. Is an LEI required? Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward. Hold the two pipes in one line: RTGS is gross and instant from two lakh, while NEFT is batched and net across forty-eight daily windows. Now the communication wires underneath those pipes. First: why is an RTGS payment final and irrevocable? Because settlement happens directly in RBI's books. Now trace how payment messages safely travel from your branch to RBI. Over INFINET, the Indian Financial Network, a private Closed User Group MPLS network, meaning a dedicated bank-only highway isolated from the public internet. INFINET was built in nineteen ninety-nine by IDRBT, the Institute for Development and Research in Banking Technology in Hyderabad, and is now operated round the clock by IFTAS, Indian Financial Technology and Allied Services. Three names, three clear jobs: IDRBT built the wires, IFTAS runs them today, and RBI owns and operates RTGS itself. If INFINET is the private road, the locked envelopes travelling on it are SFMS, the Structured Financial Messaging System. Also created by IDRBT and operated by IFTAS, SFMS carries RTGS, NEFT, and government payment messages inside India. Here is the clean contrast: SFMS is India's domestic messaging standard, while SWIFT carries cross-border messages worldwide. Keep the boundary sharp: neither SFMS nor SWIFT settles money. They carry authenticated instructions; bank and RBI accounts settle later. Quick check on the wires. Which organisation operates INFINET and SFMS twenty-four by seven today? IFTAS, the wholly owned RBI subsidiary, while IDRBT built them earlier. And does SFMS settle funds between banks? No, messaging only; settlement occurs in RBI's books. Keep the wire picture simple: INFINET is the road, SFMS is the envelope, and IFTAS runs both. Now back to Meera's three-hundred-crore bond trade. Quick bridge: what is the domestic Indian twin of SWIFT? SFMS. Now follow Meera's bond trade from screen to settlement. First, she buys the bond on NDS-OM, the Negotiated Dealing System Order Matching platform. Clear a famous date trap first: RBI launched NDS on fifteenth February two thousand two, and launched NDS-OM on first August two thousand five. Owned by RBI and managed by Clearcorp, a wholly owned subsidiary of CCIL, NDS-OM is screen-based, anonymous, and purely order-driven for secondary G-sec trading. June twenty twenty-three asked this as a one-liner: Clearcorp operates the NDS platform on behalf of RBI. Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price. Under RBI's current Directions, three access routes open NDS-OM today. Direct Access covers banks, primary dealers, NBFCs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or SGL, account with RBI for government bonds, plus CCIL membership. Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach NDS-OM through a SEBI-registered broker. The moment Meera's order matches, Straight Through Processing, or STP, sends her trade straight to CCIL with zero manual re-keying. Is CCIL a market regulator like RBI or SEBI? No. CCIL is an authorised payment system and Central Counterparty, regulated by RBI under the Payment and Settlement Systems Act, or PSS Act. Through novation, CCIL steps into the middle: it becomes buyer to every seller and seller to every buyer. It guarantees settlement through a Settlement Guarantee Fund, upfront initial margins, daily mark-to-market margins that collect price swings each evening, and committed bank credit lines. Note Clearcorp's six platforms in two groups. For bonds and money markets: NDS-OM for G-secs, NDS Call for call and notice money, TREPS for triparty repo, and CROMS for market repo. For forex and derivatives: FX-Clear for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS. FX-Clear has come up more than once: CCIL launched it, and Clearcorp operates it today.
```

## part_2.mp3 · Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories + Chapter 4 · The law and the new overseer: PSS Act and PRB + Close (N065–N103) (1 turns, 7789 chars)

**1. Teacher** (N065–N103)
```
CCIL prevents Meera from paying cash without receiving her bonds through Delivery versus Payment, or DvP, where cash and securities move simultaneously. Three models exist: DvP One is gross securities and gross funds; DvP Two is gross securities and net funds; DvP Three is net securities and net funds. Since second April two thousand four, CCIL settles G-secs on DvP Three, netting both bonds and cash across the day. Outright G-sec trades settle on T plus one, so Meera's four fifty-five deal settles on the next working day. Let us test DvP Three on Meera's desk. Bonds quote per hundred rupees of face value. She buys three hundred crore rupees at par, one hundred, and sells one hundred eighty crore at one hundred one. Net the bonds first: three hundred minus one hundred eighty leaves one hundred twenty crore rupees of bonds received. Next, calculate sell inflow: one hundred eighty times one hundred one, divided by one hundred, equals one hundred eighty-one point eight zero crore rupees. Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore rupees net, not three hundred crore gross. G-secs settle in one time zone, so DvP Three works cleanly. Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a mid-day counterparty failure creates principal risk. Once trades settle, each type of security sits in its own electronic vault. Banks hold G-secs in RBI's SGL account. Equities, corporate bonds, Commercial Paper, and Certificates of Deposit sit in NSDL or CDSL demat accounts under SEBI. Quick check on CCIL. First: on NDS-OM, how are competing orders matched? Strict price-time priority. Second: under DvP Three, are securities settled gross or net? Net, because both legs are netted. Third: which Clearcorp platform handles interbank dollar-rupee spot and swaps? FX-Clear. Hold the market plumbing in one line: NDS-OM matches anonymously, STP sends it straight, and CCIL guarantees net DvP Three settlement on T plus one. Last piece: the law behind every pipe. Quick check: is CCIL a regulator or a regulated entity? Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven. Assented in December two thousand seven, it took effect on twelfth August two thousand eight. Note six key sections, in two short sets. Section three makes RBI the designated regulator. Section four forbids operating any payment system without RBI authorisation. Watch Section thirty-four: stock exchanges and clearing corporations set up under stock exchanges sit outside this Act. Second set, covering appeals and settlement protection. If RBI refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under Section nine. Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent. Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque. Now the biggest twenty twenty-five update. Older books still name BPSS, the Board for Regulation and Supervision of Payment and Settlement Systems, as the oversight board. On ninth May two thousand twenty-five, the Payments Regulatory Board, or PRB, replaced BPSS under amended Section three. Of its six members, three are from RBI: the Governor as Chairperson, plus the Deputy Governor and Executive Director in charge of payments. The Central Government nominates three members: the Financial Services Secretary, the Electronics and I-T Secretary, and one external expert. RBI's Principal Legal Adviser attends as a permanent invitee. Quick check on the law. Which board oversees India's payment systems today, and since what date? The Payments Regulatory Board, from ninth May two thousand twenty-five. And how many days does an operator have to appeal a refusal under Section nine? Thirty days. Hold the law in one line: the PSS Act protects net finality under Section twenty-three, and the six-member PRB leads oversight. Now settle Meera's opening desk in one mixed check. First: how does her three hundred crore G-sec trade settle? Via STP to CCIL, net on DvP Three, on T plus one, final under Section twenty-three. So the net view was right. Second: a walk-in customer arrives with forty thousand rupees in cash. Which pipe handles it? NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate RTGS transfer needs what extra code? A twenty-character LEI, mandatory from fifty crore rupees upward. One more trade, and you compute every number yourself. On Monday, South Bank's treasury does two outright trades in the same G-sec on NDS-OM. Meera buys two hundred forty crore rupees face value at ninety-eight rupees fifty paise per hundred, and later sells one hundred fifty crore face value at ninety-nine rupees twenty paise. Step one: what net face value of bonds does South Bank receive under DvP Three, and on which day? Ninety crore rupees face value, two hundred forty minus one hundred fifty, settling on Tuesday, T plus one. Step two, pause if you need a calculator: compute the buy outflow, two hundred forty times ninety-eight point five zero over one hundred; the sell inflow, one hundred fifty times ninety-nine point two zero over one hundred; and the net cash South Bank pays on Tuesday. Eighty-seven crore sixty lakh rupees. The buy costs two hundred thirty-six crore forty lakh, the sale brings one hundred forty-eight crore eighty lakh, and only the net difference moves. Now six exam-style questions. Question one, three statements on RTGS. One: it settles on a day-end net basis. Two: it settles interbank and customer transfers instantly. Three: its minimum is two lakh rupees with no upper ceiling. Which are correct? Two and three only. Day-end net is NEFT's batching, never RTGS. Question two: which institution in Hyderabad built INFINET and SFMS, and is the expected answer when papers ask who developed RTGS? IDRBT, not IFTAS which runs the wires today, and not RBI which owns and operates RTGS. Question three: Clearcorp operates all of these except one. FX-Clear, TREPS, ASTROID, or SWIFT? SWIFT, the global messaging network; the other three are Clearcorp platforms. Question four: a startup launches a retail payment app without RBI authorisation, claiming clearing corporations are outside the Act. Is it right? No. Section four requires RBI authorisation for any payment system, and Section thirty-four carves out only stock exchanges and clearing corporations set up under them. Question five: a bank holds equities, corporate bonds, Commercial Paper, and G-secs. Which one is not held in a demat account with NSDL or CDSL? The G-secs, which banks hold in RBI's SGL account; the other three sit in demat under SEBI. Question six, no options: a client sends thirty-six lakh fifty thousand rupees by RTGS to a closed account, and return is four days late. Repo Rate is six percent. What compensation is due? Three thousand two hundred rupees exactly. Repo plus two is eight percent: thirty-six lakh fifty thousand times zero point zero eight, times four, divided by three hundred sixty-five. All four layers of India's payment plumbing are now locked in: RTGS and NEFT on the rupee pipes, INFINET and SFMS on the wires, NDS-OM and CCIL on net DvP Three, and the PSS Act with the six-member PRB. One quick review before next time: jot down the launch years of NDS, RTGS, NDS-OM, and NEFT without peeking. Next class, we stay on Meera's bond desk to see why bond prices drop the moment RBI raises interest rates. Every rupee and every bond now has its pipe. Pour yourself some tea, and bring those four launch years along to the next OfficerOS class.
```

## Line order (for the edit)
- N001: Four fifty-five in the afternoon at South Bank's treasury desk. Dealer
- N002: Officers split immediately: some say RTGS handles every large transfer
- N003: First, last class's practice sum on fifty thousand crore rupees of NDT
- N004: CRR is one thousand five hundred crore rupees, the ninety percent dail
- N004a: If you used ninety-nine percent for the floor, remember that temporary
- N005: One quick reach back to forex: which global network carries cross-bord
- N006: SWIFT. Keep that distinction in mind, because we meet its Indian domes
- N011: Start with the two rupee pipes: RTGS and NEFT. Both are Centralised Pa
- N012: RTGS stands for Real Time Gross Settlement. It settles fund transfers 
- N013: Because settlement happens directly in RBI's own books, every RTGS pay
- N014: Note the limits: RTGS carries a minimum of two lakh rupees, and no upp
- N014a: It settles both interbank and customer payments in real time, with zer
- N014b: July twenty twenty-four asked this as a three-statement question, plan
- N015: RTGS began operations on twenty-sixth March two thousand four, and has
- N015a: Watch one date trap: RBI's live launch date is twenty-sixth March two 
- N015b: Also separate who owns RTGS from who built its wires. RBI owns and ope
- N016: Now NEFT, National Electronic Funds Transfer. Does NEFT settle each tr
- N017: No. NEFT uses Deferred Net Settlement, grouping transfers into forty-e
- N018: Batches run from twelve-thirty at night to midnight on all days, twent
- N019: What minimum and maximum amount does RBI prescribe for NEFT?
- N020: None. RBI sets no minimum or maximum on NEFT, though a bank's Board ma
- N021: Watch one exception: a walk-in customer without a bank account may rem
- N022: Both pipes are credit-push only, meaning only the sender pushes funds 
- N023: Both offer a free beneficiary name look-up before sending, and use an 
- N023a: And when should NEFT money reach the other account? Within two hours a
- N024: RBI waived its processing fee in July two thousand nineteen, and onlin
- N025: For large transfers, any non-individual RTGS or NEFT of fifty crore ru
- N026: In India, LEI is issued by Legal Entity Identifier India Limited, LEIL
- N027: Under RTGS, the beneficiary bank must credit within thirty minutes, or
- N028: If a bank delays returning an RTGS payment, it must pay automatic comp
- N029: Let us calculate one. A client sends fifty lakh rupees via RTGS; the a
- N030: Repo Rate today is six percent after the December policy. Add two perc
- N031: Your turn. Key fifty lakh times zero point zero eight, times two, divi
- N032: Two thousand one hundred ninety-one rupees seventy-eight paise. Watch 
- N033: Quick check on the rupee pipes. First: a customer wants to send one la
- N034: NEFT, because RTGS starts at two lakh rupees. Second: how many batches
- N035: Forty-eight half-hourly batches. Third: a company sends sixty crore ru
- N036: Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward.
- N037: Now the communication wires underneath those pipes. First: why is an R
- N038: Because settlement happens directly in RBI's books. Now trace how paym
- N039: Over INFINET, the Indian Financial Network, a private Closed User Grou
- N041: INFINET was built in nineteen ninety-nine by IDRBT, the Institute for 
- N041a: Three names, three clear jobs: IDRBT built the wires, IFTAS runs them 
- N043: If INFINET is the private road, the locked envelopes travelling on it 
- N044: Also created by IDRBT and operated by IFTAS, SFMS carries RTGS, NEFT, 
- N045: Here is the clean contrast: SFMS is India's domestic messaging standar
- N046: Keep the boundary sharp: neither SFMS nor SWIFT settles money. They ca
- N047: Quick check on the wires. Which organisation operates INFINET and SFMS
- N048: IFTAS, the wholly owned RBI subsidiary, while IDRBT built them earlier
- N049: No, messaging only; settlement occurs in RBI's books. Keep the wire pi
- N050: Now back to Meera's three-hundred-crore bond trade. Quick bridge: what
- N051: SFMS. Now follow Meera's bond trade from screen to settlement. First, 
- N052: Clear a famous date trap first: RBI launched NDS on fifteenth February
- N054: Owned by RBI and managed by Clearcorp, a wholly owned subsidiary of CC
- N054a: June twenty twenty-three asked this as a one-liner: Clearcorp operates
- N055: Orders match strictly on price-time priority: best price first, and ea
- N056: Under RBI's current Directions, three access routes open NDS-OM today.
- N057: Direct Access covers banks, primary dealers, NBFCs, All India Financia
- N058: Indirect Access goes through a direct member, while Stock Broker Conne
- N059: The moment Meera's order matches, Straight Through Processing, or STP,
- N060: Is CCIL a market regulator like RBI or SEBI?
- N061: No. CCIL is an authorised payment system and Central Counterparty, reg
- N062: Through novation, CCIL steps into the middle: it becomes buyer to ever
- N063: It guarantees settlement through a Settlement Guarantee Fund, upfront 
- N064: Note Clearcorp's six platforms in two groups. For bonds and money mark
- N064a: FX-Clear has come up more than once: CCIL launched it, and Clearcorp o
- N065: CCIL prevents Meera from paying cash without receiving her bonds throu
- N066: Three models exist: DvP One is gross securities and gross funds; DvP T
- N067: Since second April two thousand four, CCIL settles G-secs on DvP Three
- N067a: Outright G-sec trades settle on T plus one, so Meera's four fifty-five
- N068: Let us test DvP Three on Meera's desk. Bonds quote per hundred rupees 
- N069: Net the bonds first: three hundred minus one hundred eighty leaves one
- N070: Next, calculate sell inflow: one hundred eighty times one hundred one,
- N071: Subtract from three hundred crore: Meera's bank pays one hundred eight
- N072: G-secs settle in one time zone, so DvP Three works cleanly. Cross-bord
- N073: Once trades settle, each type of security sits in its own electronic v
- N074: Banks hold G-secs in RBI's SGL account. Equities, corporate bonds, Com
- N075: Quick check on CCIL. First: on NDS-OM, how are competing orders matche
- N076: Strict price-time priority. Second: under DvP Three, are securities se
- N077: Net, because both legs are netted. Third: which Clearcorp platform han
- N078: FX-Clear. Hold the market plumbing in one line: NDS-OM matches anonymo
- N079: Last piece: the law behind every pipe. Quick check: is CCIL a regulato
- N080: Regulated, as an authorised payment system. The governing law is the P
- N081: Assented in December two thousand seven, it took effect on twelfth Aug
- N082: Section three makes RBI the designated regulator. Section four forbids
- N083: Watch Section thirty-four: stock exchanges and clearing corporations s
- N084: Second set, covering appeals and settlement protection. If RBI refuses
- N085: Section twenty-three gives statutory finality to both gross and net se
- N086: Section twenty-five makes dishonour of an electronic fund transfer for
- N087: Now the biggest twenty twenty-five update. Older books still name BPSS
- N088: On ninth May two thousand twenty-five, the Payments Regulatory Board, 
- N090: Of its six members, three are from RBI: the Governor as Chairperson, p
- N091: The Central Government nominates three members: the Financial Services
- N091a: RBI's Principal Legal Adviser attends as a permanent invitee.
- N092: Quick check on the law. Which board oversees India's payment systems t
- N093: The Payments Regulatory Board, from ninth May two thousand twenty-five
- N094: Thirty days. Hold the law in one line: the PSS Act protects net finali
- N095: Now settle Meera's opening desk in one mixed check. First: how does he
- N096: Via STP to CCIL, net on DvP Three, on T plus one, final under Section 
- N096a: Second: a walk-in customer arrives with forty thousand rupees in cash.
- N097: NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty cror
- N098: A twenty-character LEI, mandatory from fifty crore rupees upward.
- N098a: One more trade, and you compute every number yourself. On Monday, Sout
- N098b: Meera buys two hundred forty crore rupees face value at ninety-eight r
- N098c: Step one: what net face value of bonds does South Bank receive under D
- N098d: Ninety crore rupees face value, two hundred forty minus one hundred fi
- N098e: Step two, pause if you need a calculator: compute the buy outflow, two
- N098f: Eighty-seven crore sixty lakh rupees. The buy costs two hundred thirty
- N098g: Now six exam-style questions. Question one, three statements on RTGS. 
- N098h: Two and three only. Day-end net is NEFT's batching, never RTGS.
- N098i: Question two: which institution in Hyderabad built INFINET and SFMS, a
- N098j: IDRBT, not IFTAS which runs the wires today, and not RBI which owns an
- N098k: Question three: Clearcorp operates all of these except one. FX-Clear, 
- N098l: SWIFT, the global messaging network; the other three are Clearcorp pla
- N098m: Question four: a startup launches a retail payment app without RBI aut
- N098n: No. Section four requires RBI authorisation for any payment system, an
- N098o: Question five: a bank holds equities, corporate bonds, Commercial Pape
- N098p: The G-secs, which banks hold in RBI's SGL account; the other three sit
- N098q: Question six, no options: a client sends thirty-six lakh fifty thousan
- N098r: Three thousand two hundred rupees exactly. Repo plus two is eight perc
- N099: All four layers of India's payment plumbing are now locked in: RTGS an
- N101: One quick review before next time: jot down the launch years of NDS, R
- N102: Next class, we stay on Meera's bond desk to see why bond prices drop t
- N103: Every rupee and every bond now has its pipe. Pour yourself some tea, a
