# Voice parts from `course/bfm/C/C04b/script_class.md`

One teacher voice. Paste each part into ElevenLabs text to speech and generate it in one go;
same voice and settings for every part.

## part_1.mp3 · Warm-up + Chapter 1 · RTGS and NEFT: two pipes for rupees + Chapter 2 · The bank network: INFINET, SFMS, and SWIFT + Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories (N001–N078) (1 turns, 9005 chars)

**1. Teacher** (N001–N078)
```
Hello, everyone. Settle in with your notebook; tonight we trace the pipes that carry India's money and bonds. First, last class's homework. On fifty thousand crore of NDTL: what is the CRR, the ninety per cent daily floor, and the SLR? CRR at three per cent is fifteen hundred crore. The ninety per cent daily floor is thirteen fifty crore. SLR at eighteen per cent is nine thousand crore. If you wrote ninety-nine for the floor, that rule ended on thirty November. Now from earlier in Module A. Which global network carries cross-border payment messages between banks without moving money itself? SWIFT. Keep that rule in mind, because we will meet its Indian twin tonight. Last class I left you a question. At four fifty-five, South Bank's dealer Meera buys three hundred crore of government bonds. Two questions hit her desk at once. Which pipe settles her bond trade, and on which day does the money move? Does RTGS handle everything large? Does CCIL settle the trade on a net basis? Officers split on both. RTGS and NEFT first. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India. Start with RTGS, Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting. Because settlement happens directly in RBI's own books, every RTGS payment is final and irrevocable the moment it posts. Remember the limits. RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI. It began on twenty-six March two thousand four, and runs twenty-four by seven since fourteen December two thousand twenty. Now look at NEFT, National Electronic Funds Transfer. Does it settle each transfer individually? Most officers guess yes. It does not. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day. Batches run from twelve-thirty at night to midnight on all days. NEFT launched in November two thousand five. What minimum and maximum amount does RBI prescribe for NEFT? Think for three seconds. None. RBI sets no minimum or maximum on NEFT, though a bank's board may fix its own risk cap. Watch one exception: a walk-in customer without an account can remit cash via NEFT up to fifty thousand rupees per transaction. Both pipes are credit-push only, meaning only the sender pushes funds out; neither can pull money from another account. Both offer a free beneficiary name look-up before sending, and use an eleven-character IFSC: four bank letters, zero, six branch characters. RBI waived its processing fee in July two thousand nineteen; online NEFT is free for savings bank account holders. For large transfers, any non-individual RTGS or NEFT of fifty crore or more requires a twenty-digit Legal Entity Identifier, or LEI. In India, LEI is issued by Legal Entity Identifier India Limited, or LEIL, a subsidiary of the Clearing Corporation of India Limited, CCIL. Remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code. Under RTGS, banks must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier. If a bank delays returning an RTGS payment, it must pay automatic compensation at current Repo Rate plus two per cent. Let us calculate one. A client sends fifty lakh via RTGS; the account is closed, and return is two days late. Repo Rate today is six per cent, after the December policy. Add two per cent: eight per cent. Your turn on the calculator: multiply fifty lakh by eight per cent, times two, divided by three hundred sixty-five. Two thousand one hundred ninety-one rupees and seventy-eight paise. Watch the trap: Bank Rate plus three is for CRR shortfall, not RTGS. The two pipes, tested. Question one: a customer wants to send one lakh fifty thousand rupees. RTGS or NEFT? NEFT, because RTGS starts at two lakh rupees. Question two: how many batches does NEFT run daily? Forty-eight half-hourly batches. Question three, a large one: a company sends sixty crore by NEFT. Is an LEI needed? Yes, LEI applies to both pipes from fifty crore upward. Remember: RTGS is gross and instant; NEFT is batched and net. Now the wires underneath those pipes. But first: why is an RTGS payment final and irrevocable? Because settlement occurs directly in RBI's books. Good. Now, how do payment messages safely reach RBI from your branch? Over INFINET, the Indian Financial Network. Write this down: INFINET is a private, high-speed Closed User Group MPLS network for Indian banks. It was built in nineteen ninety-nine by the Institute for Development and Research in Banking Technology, IDRBT, in Hyderabad, and is now operated round the clock by IFTAS, Indian Financial Technology and Allied Services. If INFINET is the private road, what are the locked envelopes travelling on it? SFMS, Structured Financial Messaging System. Also created by IDRBT and run by IFTAS, SFMS carries RTGS, NEFT, and government payment messages inside India. Here is the clean contrast with SWIFT: SFMS is India's domestic messaging standard; SWIFT carries cross-border messages worldwide. Watch the limit of this analogy: neither SFMS nor SWIFT settles money. They carry authenticated instructions; bank accounts settle later. The wires, tested. Question one: which organisation operates INFINET and SFMS twenty-four by seven today? IFTAS, the wholly owned RBI subsidiary; IDRBT built them earlier. Question two: does SFMS settle funds between banks? No, messaging only; settlement happens in RBI's books. INFINET is the road, SFMS is the envelope. Now, Meera's bond question. Before we answer it: what is the domestic Indian twin of SWIFT? SFMS. Now follow Meera's three hundred crore G-sec trade from screen to settlement. First, where did she buy the bond? On NDSOM, Negotiated Dealing System: Order Matching. First, clear a famous date trap. RBI launched NDS on fifteen February two thousand two, and launched NDSOM on one August two thousand five. Owned by RBI and managed by Clearcorp, NDSOM is screen-based, anonymous, and purely order-driven for secondary G-sec trading. Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price. Under RBI's current Directions, three access routes exist for NDSOM today. Direct Access covers banks, primary dealers, NBFCs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or SGL, account and CCIL membership. Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach NDSOM via a broker. The moment Meera's order matches, Straight Through Processing, or STP, sends her trade straight to CCIL with zero manual re-keying. Is CCIL a market regulator like RBI or SEBI? Plenty of officers assume so. It is not. CCIL is an authorised payment system and Central Counterparty, regulated by RBI under the Payment and Settlement Systems Act, or PSS Act. Through novation, CCIL steps in the middle: it becomes buyer to every seller and seller to every buyer. It guarantees settlement using a Settlement Guarantee Fund, initial and mark-to-market margins, and committed bank credit lines. Remember Clearcorp's platforms: NDSOM for G-secs, TREPS for triparty repo, CROMS for repo, FX-CLEAR for dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS. Next, how does CCIL prevent Meera from paying cash without receiving bonds? Through Delivery versus Payment, or D-v-P. D-v-P One is gross-gross. D-v-P Two is gross securities, net funds. D-v-P Three is net-net for both legs. Since two April two thousand four, CCIL settles G-secs on D-v-P Three, netting both bonds and cash across the day. And when? Outright G-sec trades settle T plus one, so Meera's four fifty-five deal settles on the next working day. Test D-v-P Three on Meera's desk. She buys three hundred crore at par, and sells one eighty crore at one hundred one. Net the bonds first: three hundred minus one hundred eighty equals one hundred twenty crore of bonds received. Next, sell inflow: one eighty times one hundred one divided by one hundred equals one eighty-one point eight zero crore. Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore net, not three hundred crore gross. Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a mid-day failure leaves principal risk. Finally, where are securities actually stored electronically? Banks hold G-secs in RBI's SGL. Equities, corporate bonds, CPs, and CDs sit in NSDL or CDSL under SEBI. CCIL, tested. Question one: on NDSOM, how are competing orders matched? Strict price-time priority. Question two: under D-v-P Three, are securities settled gross or net? Net, both legs are netted. Question three: which Clearcorp platform handles interbank dollar-rupee spot and swaps? FX-CLEAR. Remember: NDSOM matches anonymously, STP sends it straight, and CCIL guarantees net D-v-P Three settlement.
```

## part_2.mp3 · Chapter 4 · The law and the new overseer: PSS Act and PRB + Close (N079–N103) (1 turns, 2985 chars)

**1. Teacher** (N079–N103)
```
Last, the law behind every pipe. Is CCIL a regulator or a regulated entity? Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven. Assented in December two thousand seven, it took effect on twelve August two thousand eight. Remember the key sections. Section three makes RBI the designated regulator. Section four forbids operating any payment system without RBI authorisation. Watch section thirty-four: stock exchanges and clearing corporations set up under stock exchanges are outside this Act. If RBI refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under section nine. Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent. Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque. Now the biggest twenty twenty-five update. Many old books still name BPSS, the old Board for Regulation and Supervision of Payment and Settlement Systems, as the oversight board. On nine May two thousand twenty-five, the Payments Regulatory Board, or PRB, replaced BPSS under amended section three. Of its six members, three are from RBI: the Governor as Chairperson, and the Deputy Governor and Executive Director for payments. The Government nominates three: the Financial Services Secretary, the Electronics and I-T Secretary, and one expert. RBI's Principal Legal Adviser attends as a permanent invitee. The law, tested. Question one: which board oversees India's payment systems today, and since what date? The Payments Regulatory Board, from nine May two thousand twenty-five. Question two: how many days to appeal a refusal? Thirty days, under section nine. So the PSS Act protects net finality, and the six-member PRB leads oversight. Now settle Meera's desk in one mixed check. First: how does her three hundred crore G-sec trade settle? Via STP to CCIL, net on D-v-P Three, on T plus one, final under section twenty-three. So the net view was right. Second: the walk-in customer with forty thousand rupees in cash? NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate RTGS needs what extra code? A twenty-digit LEI, mandatory from fifty crore upward. Now recall the four parts of today's payment-pipes map from memory. Say all four aloud before I give them: the rupee pipes, the G-sec screen, the central guarantor, and the law. RTGS and NEFT, NDSOM, CCIL, and the PSS Act with PRB. You can now put every payment and bond trade on its right pipe. Homework: sketch that four-node map without looking, and write the launch years of NDS, RTGS, NDSOM, and NEFT. Next class, we stay on Meera's bond desk and ask: when RBI raises rates, why do bond prices drop immediately? Every rupee and every bond now has its pipe. Pour yourself some tea, and I'll catch you in the next class.
```

## Line order (for the edit)
- N001: Hello, everyone. Settle in with your notebook; tonight we trace the pi
- N002: First, last class's homework.
- N003: On fifty thousand crore of NDTL: what is the CRR, the ninety per cent 
- N004: CRR at three per cent is fifteen hundred crore. The ninety per cent da
- N004a: SLR at eighteen per cent is nine thousand crore. If you wrote ninety-n
- N005: Now from earlier in Module A. Which global network carries cross-borde
- N006: SWIFT. Keep that rule in mind, because we will meet its Indian twin to
- N007: Last class I left you a question. At four fifty-five, South Bank's dea
- N008: Two questions hit her desk at once. Which pipe settles her bond trade,
- N009: Does RTGS handle everything large? Does CCIL settle the trade on a net
- N011: RTGS and NEFT first. Both are Centralised Payment Systems owned and op
- N012: Start with RTGS, Real Time Gross Settlement. It settles fund transfers
- N013: Because settlement happens directly in RBI's own books, every RTGS pay
- N014: Remember the limits. RTGS carries a minimum of two lakh rupees, and no
- N015: It began on twenty-six March two thousand four, and runs twenty-four b
- N016: Now look at NEFT, National Electronic Funds Transfer. Does it settle e
- N017: It does not. NEFT uses Deferred Net Settlement, grouping transfers int
- N018: Batches run from twelve-thirty at night to midnight on all days. NEFT 
- N019: What minimum and maximum amount does RBI prescribe for NEFT? Think for
- N020: None. RBI sets no minimum or maximum on NEFT, though a bank's board ma
- N021: Watch one exception: a walk-in customer without an account can remit c
- N022: Both pipes are credit-push only, meaning only the sender pushes funds 
- N023: Both offer a free beneficiary name look-up before sending, and use an 
- N024: RBI waived its processing fee in July two thousand nineteen; online NE
- N025: For large transfers, any non-individual RTGS or NEFT of fifty crore or
- N026: In India, LEI is issued by Legal Entity Identifier India Limited, or L
- N027: Under RTGS, banks must credit within thirty minutes, or return uncredi
- N028: If a bank delays returning an RTGS payment, it must pay automatic comp
- N029: Let us calculate one. A client sends fifty lakh via RTGS; the account 
- N030: Repo Rate today is six per cent, after the December policy. Add two pe
- N031: Your turn on the calculator: multiply fifty lakh by eight per cent, ti
- N032: Two thousand one hundred ninety-one rupees and seventy-eight paise. Wa
- N033: The two pipes, tested. Question one: a customer wants to send one lakh
- N034: NEFT, because RTGS starts at two lakh rupees. Question two: how many b
- N035: Forty-eight half-hourly batches. Question three, a large one: a compan
- N036: Yes, LEI applies to both pipes from fifty crore upward. Remember: RTGS
- N037: Now the wires underneath those pipes. But first: why is an RTGS paymen
- N038: Because settlement occurs directly in RBI's books. Good. Now, how do p
- N039: Over INFINET, the Indian Financial Network. Write this down: INFINET i
- N041: It was built in nineteen ninety-nine by the Institute for Development 
- N043: If INFINET is the private road, what are the locked envelopes travelli
- N044: Also created by IDRBT and run by IFTAS, SFMS carries RTGS, NEFT, and g
- N045: Here is the clean contrast with SWIFT: SFMS is India's domestic messag
- N046: Watch the limit of this analogy: neither SFMS nor SWIFT settles money.
- N047: The wires, tested. Question one: which organisation operates INFINET a
- N048: IFTAS, the wholly owned RBI subsidiary; IDRBT built them earlier. Ques
- N049: No, messaging only; settlement happens in RBI's books. INFINET is the 
- N050: Now, Meera's bond question. Before we answer it: what is the domestic 
- N051: SFMS. Now follow Meera's three hundred crore G-sec trade from screen t
- N052: On NDSOM, Negotiated Dealing System: Order Matching. First, clear a fa
- N053: RBI launched NDS on fifteen February two thousand two, and launched ND
- N054: Owned by RBI and managed by Clearcorp, NDSOM is screen-based, anonymou
- N055: Orders match strictly on price-time priority: best price first, and ea
- N056: Under RBI's current Directions, three access routes exist for NDSOM to
- N057: Direct Access covers banks, primary dealers, NBFCs, All India Financia
- N058: Indirect Access goes through a direct member, while Stock Broker Conne
- N059: The moment Meera's order matches, Straight Through Processing, or STP,
- N060: Is CCIL a market regulator like RBI or SEBI? Plenty of officers assume
- N061: CCIL is an authorised payment system and Central Counterparty, regulat
- N062: Through novation, CCIL steps in the middle: it becomes buyer to every 
- N063: It guarantees settlement using a Settlement Guarantee Fund, initial an
- N064: Remember Clearcorp's platforms: NDSOM for G-secs, TREPS for triparty r
- N065: Next, how does CCIL prevent Meera from paying cash without receiving b
- N066: D-v-P One is gross-gross. D-v-P Two is gross securities, net funds. D-
- N067: Since two April two thousand four, CCIL settles G-secs on D-v-P Three,
- N067a: And when? Outright G-sec trades settle T plus one, so Meera's four fif
- N068: Test D-v-P Three on Meera's desk. She buys three hundred crore at par,
- N069: Net the bonds first: three hundred minus one hundred eighty equals one
- N070: Next, sell inflow: one eighty times one hundred one divided by one hun
- N071: Subtract from three hundred crore: Meera's bank pays one hundred eight
- N072: Cross-border forex is harder: dollars settle in New York hours after r
- N073: Finally, where are securities actually stored electronically?
- N074: Banks hold G-secs in RBI's SGL. Equities, corporate bonds, CPs, and CD
- N075: CCIL, tested. Question one: on NDSOM, how are competing orders matched
- N076: Strict price-time priority. Question two: under D-v-P Three, are secur
- N077: Net, both legs are netted. Question three: which Clearcorp platform ha
- N078: FX-CLEAR. Remember: NDSOM matches anonymously, STP sends it straight, 
- N079: Last, the law behind every pipe. Is CCIL a regulator or a regulated en
- N080: Regulated, as an authorised payment system. The governing law is the P
- N081: Assented in December two thousand seven, it took effect on twelve Augu
- N082: Section three makes RBI the designated regulator. Section four forbids
- N083: Watch section thirty-four: stock exchanges and clearing corporations s
- N084: If RBI refuses or revokes authorisation, the operator may appeal to th
- N085: Section twenty-three gives statutory finality to both gross and net se
- N086: Section twenty-five makes dishonour of an electronic fund transfer for
- N087: Now the biggest twenty twenty-five update. Many old books still name B
- N088: On nine May two thousand twenty-five, the Payments Regulatory Board, o
- N090: Of its six members, three are from RBI: the Governor as Chairperson, a
- N091: The Government nominates three: the Financial Services Secretary, the 
- N091a: RBI's Principal Legal Adviser attends as a permanent invitee.
- N092: The law, tested. Question one: which board oversees India's payment sy
- N093: The Payments Regulatory Board, from nine May two thousand twenty-five.
- N094: Thirty days, under section nine. So the PSS Act protects net finality,
- N095: Now settle Meera's desk in one mixed check. First: how does her three 
- N096: Via STP to CCIL, net on D-v-P Three, on T plus one, final under sectio
- N096a: Second: the walk-in customer with forty thousand rupees in cash?
- N097: NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty cror
- N098: A twenty-digit LEI, mandatory from fifty crore upward. Now recall the 
- N099: Say all four aloud before I give them: the rupee pipes, the G-sec scre
- N100: RTGS and NEFT, NDSOM, CCIL, and the PSS Act with PRB. You can now put 
- N101: Homework: sketch that four-node map without looking, and write the lau
- N102: Next class, we stay on Meera's bond desk and ask: when RBI raises rate
- N103: Every rupee and every bond now has its pipe. Pour yourself some tea, a
