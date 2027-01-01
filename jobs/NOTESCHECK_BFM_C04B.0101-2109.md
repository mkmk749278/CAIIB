# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C04b · 2027-01-01 21:09 IST

Another Gemini wrote these notes. Thousands of bank officers will learn from them the night before the exam. **Find what is wrong. Do not praise, do not polish.**
Go through the notes page by page, line by line, and look up every statement in the words of the class below:
1. **Wrong or twisted:** a fact, figure, date, limit, condition, name or direction (buy / sell, more / less, who pays whom) that the class says differently, or that the shortening made untrue (an "only", "always", "never", "no limit" the class does not say; an exception lost so that the line misleads).
2. **Not in the class:** a statement that stands nowhere in its words. 3. **Sums:** do every sum again on a basic calculator, each key, each rounding, and each answer under "The answers".
4. **Questions:** is each answer right, is there only one right answer, is everything given that one needs? 5. **Missing:** a rule, limit, exception or trap an exam can ask from this class that stands on no page.
6. **Not clear:** a line an officer new to the topic cannot understand or reads the wrong way.

Save **from_gemini.md** in this folder: one JSON list and nothing before it; an empty list [] if nothing is wrong. Each fault:
{"page": 4, "kind": 1, "old": "words copied exactly from the notes", "new": "the words to put there instead", "proof": "the class's own words that show it, with [second]"}
"old" stands once in the notes, exactly as written there with its two stars, and lies inside one text. "new" is no longer than needed, in simple English, without dashes. For something missing (kind 5) "old" is the text it should join, "new" that text with the addition.
Only real faults: a fault without a proof from the class does not count. Under the list: "MODEL:" with which Gemini and model you are, and "READ:" with the number of pages you checked and how many sums you did again.

## The notes
{
 "id": "C04b",
 "title": "RTGS, NEFT, SFMS, NDS-OM, CCIL & PSS Act",
 "line": "Trace rupee pipes, bond settlement, CCIL netting, and PSS Act rules.",
 "video": "OauRB1HKnHQ",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Rupee pipes to bond settlement", "arms": [ [ "RTGS and NEFT", [ "RTGS: gross, instant, ₹2 lakh minimum", "NEFT: 48 half-hourly net batches", "LEI mandatory from ₹50 crore" ] ], [ "Bank wires", [ "INFINET is the private MPLS road", "SFMS is the domestic locked envelope", "IDRBT built them; IFTAS runs them" ] ], [ "NDS-OM and CCIL", [ "NDS-OM matches G-secs on price-time", "CCIL guarantees via novation and margins", "DvP III nets bonds and cash, T+1" ] ], [ "PSS Act and PRB", [ "Sec 4 needs RBI authorisation", "Sec 23 protects net settlement finality", "Six-member PRB replaced BPSS in 2025" ] ] ] }
    }
   ]
  },
  {
   "t": "RTGS and NEFT: gross vs net",
   "at": 86,
   "b": [
    { "p": "Both are Centralised Payment Systems owned and operated by Reserve Bank of India (RBI). Both are **credit-push only**, offer free beneficiary name look-up, and use an 11-character Indian Financial System Code (IFSC): 4 bank letters, 0, and 6 branch characters."
    },
    { "sides": [ [ "Real Time Gross Settlement", "RTGS", "One-by-one, instant, zero netting. Final and irrevocable in RBI’s books." ], [ "National Electronic Funds Transfer", "NEFT", "Deferred Net Settlement in 48 half-hourly batches, 12:30 AM to midnight, 24×7." ] ]
    },
    { "trap": "“RTGS settles on a day-end net basis.” False. RTGS settles continuously with zero netting; batch netting belongs to NEFT."
    }
   ]
  },
  {
   "t": "Limits, dates and extra codes",
   "at": 114,
   "b": [
    { "head": [ "Item", "Rule or figure" ], "row": [ [ "RTGS limits & UTR", "Min ₹2 lakh, no RBI max; 22-char Unique Transaction Reference (UTR)" ], [ "NEFT limits & credit", "No RBI min/max (walk-in cash max ₹50,000); credit in 2 hours of batch" ], [ "Fees", "RBI fee waived July 2019; online NEFT free for savings accounts" ], [ "LEI (≥ ₹50 crore)", "20-char Legal Entity Identifier for non-individuals, by LEIL (CCIL arm)" ], [ "Launch & 24×7", "RTGS: 26 Mar 2004 (24×7: 14 Dec 2020); NEFT: Nov 2005" ] ]
    },
    { "trap": "RTGS began live on **26 March 2004** (customer transfers 29 April), while textbooks say fully activated in **October 2004**. Match the exact wording asked."
    }
   ]
  },
  {
   "t": "RTGS return delay penalty",
   "at": 306,
   "b": [
    { "p": "Under RTGS, the beneficiary bank must credit within **30 minutes**, or return uncreditable funds within **1 hour** or before end of day, whichever is earlier. Delay draws automatic compensation at **Repo Rate + 2%**."
    },
    { "calc": { "t": "₹50 lakh delayed 2 days (Repo 6% + 2% = 8%)", "keys": [ "5000000", "×", "0.08", "×", "2", "÷", "365", "=" ], "a": "₹2,191.78" }
    },
    { "trap": "“Use Bank Rate + 3% for RTGS delay.” No. Bank Rate + 3% applies to CRR shortfall, never to RTGS."
    }
   ]
  },
  {
   "t": "INFINET, SFMS and SWIFT",
   "at": 439,
   "b": [
    { "p": "Think of a letter: **INFINET** (Indian Financial Network, 1999) is the private Closed User Group MPLS road; **SFMS** (Structured Financial Messaging System) is the locked envelope for RTGS, NEFT, and government messages."
    },
    { "head": [ "Role", "Institution" ], "row": [ [ "Built INFINET, SFMS & developed RTGS", "IDRBT (Hyderabad)" ], [ "Operates INFINET & SFMS 24×7 today", "IFTAS (wholly owned RBI subsidiary)" ], [ "Owns and operates RTGS & NEFT", "RBI" ], [ "Cross-border payment messages", "SWIFT (global twin of SFMS)" ] ]
    },
    { "key": "Neither SFMS nor SWIFT settles money; settlement happens in RBI’s books."
    }
   ]
  },
  {
   "t": "NDS-OM and three access routes",
   "at": 557,
   "b": [
    { "p": "RBI launched NDS on **15 February 2002** and NDS-OM (Negotiated Dealing System Order Matching) on **1 August 2005**. Owned by RBI and managed by **Clearcorp** (CCIL subsidiary), it is anonymous and matches orders on strict **price-time priority**."
    },
    { "head": [ "Access route", "Who uses it" ], "row": [ [ "Direct Access", "Banks, Primary Dealers, NBFCs, AIFIs, MFs, insurers, pension funds with RBI SGL & CCIL" ], [ "Indirect Access", "Entities routing through a direct member" ], [ "Stock Broker Connect", "Retail demat investors via a SEBI-registered broker" ] ]
    },
    { "key": "Straight Through Processing (STP) sends matched trades straight to CCIL with zero re-keying."
    }
   ]
  },
  {
   "t": "CCIL and Clearcorp’s platforms",
   "at": 648,
   "b": [
    { "p": "Clearing Corporation of India Limited (CCIL) is a Central Counterparty **regulated by RBI** under the PSS Act, not a regulator. Via **novation**, it becomes buyer to every seller and seller to every buyer, backed by a Settlement Guarantee Fund, initial and daily mark-to-market margins, and credit lines."
    },
    { "head": [ "Segment", "Clearcorp platforms" ], "row": [ [ "G-secs & call money", "NDS-OM (G-secs), NDS Call (call and notice money)" ], [ "Repo markets", "TREPS (triparty repo), CROMS (market repo)" ], [ "Forex & derivatives", "FX-Clear (interbank USD-INR, launched by CCIL), ASTROID (OIS)" ] ]
    }
   ]
  },
  {
   "t": "DvP models and security vaults",
   "at": 715,
   "b": [
    { "p": "Delivery versus Payment (DvP) moves cash and securities together. Since **2 April 2004**, CCIL settles outright G-secs on **DvP III** on **T+1**. Cross-border forex faces Herstatt risk across time zones."
    },
    { "head": [ "Model / Vault", "How it works" ], "row": [ [ "DvP I", "Gross securities, gross funds" ], [ "DvP II", "Gross securities, net funds" ], [ "DvP III", "Net securities, net funds (CCIL G-secs)" ], [ "RBI SGL account", "Holds banks’ government securities (G-secs)" ], [ "NSDL / CDSL demat", "Holds equities, corporate bonds, CP, CD under SEBI" ] ]
    }
   ]
  },
  {
   "t": "PSS Act 2007: six key sections",
   "at": 895,
   "b": [
    { "p": "The Payment and Settlement Systems (PSS) Act, 2007 was assented in December 2007 and took effect on **12 August 2008**."
    },
    { "head": [ "Section", "What it lays down" ], "row": [ [ "Section 3", "Designates RBI as regulator" ], [ "Section 4", "No payment system may operate without RBI authorisation" ], [ "Section 9", "Appeal refusal or revocation to Central Govt within 30 days" ], [ "Section 23", "Statutory finality of gross & net settlement, even on insolvency" ], [ "Section 25", "Electronic transfer dishonour (insufficient funds) is a criminal offence" ], [ "Section 34", "Stock exchanges and their clearing corps sit outside this Act" ] ]
    }
   ]
  },
  {
   "t": "Payments Regulatory Board",
   "at": 959,
   "b": [
    { "p": "On **9 May 2025**, the six-member **Payments Regulatory Board (PRB)** replaced BPSS (Board for Regulation and Supervision of Payment and Settlement Systems) under amended Section 3."
    },
    { "sides": [ [ "3 RBI members", "RBI side", "Governor (Chairperson), Deputy Governor and Executive Director in charge of payments." ], [ "3 Govt nominees", "Central Govt side", "Financial Services Secretary, Electronics & IT Secretary, and one external expert." ] ]
    },
    { "p": "RBI’s Principal Legal Adviser attends as a **permanent invitee**."
    },
    { "trap": "“BPSS oversees India’s payment systems.” Outdated. PRB replaced BPSS on 9 May 2025."
    }
   ]
  },
  {
   "t": "Worked case: DvP III netting",
   "at": 1089,
   "b": [
    { "p": "On Monday, South Bank buys ₹240 crore face value of a G-sec at ₹98.50 per ₹100 and sells ₹150 crore at ₹99.20 on NDS-OM."
    },
    { "steps": [ [ "Net bonds & day", "240 − 150 = **₹90 crore** face value received on Tuesday (T+1)." ], [ "Buy outflow", "240 × 98.50 ÷ 100 = ₹236.40 crore." ], [ "Sell inflow", "150 × 99.20 ÷ 100 = ₹148.80 crore." ], [ "Net cash paid", "236.40 − 148.80 = **₹87.60 crore**." ] ]
    },
    { "key": "Under DvP III, only the net bonds and net cash move on T+1."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1179,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Three statements on RTGS: (1) settles on a day-end net basis; (2) settles interbank and customer transfers instantly; (3) minimum ₹2 lakh with no upper ceiling. Which are correct?", "Which Hyderabad institute built INFINET and SFMS, and developed RTGS?", "Clearcorp operates all except one: FX-Clear, TREPS, ASTROID, or SWIFT?", "A startup runs a retail payment app without RBI authorisation, citing Section 34. Is it right?", "Equities, corporate bonds, Commercial Paper, G-secs: which is not held in NSDL or CDSL demat?", "₹36,50,000 RTGS to a closed account is returned 4 days late. Repo Rate is 6%. Find the compensation." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1179,
   "b": [
    { "ask": [ "**2 and 3 only.** RTGS is gross and instant; day-end net batching is NEFT.", "**IDRBT.** IFTAS operates the wires today; RBI owns and operates RTGS.", "**SWIFT.** SWIFT is the global messaging network; the other three are Clearcorp platforms.", "**No.** Section 4 requires RBI authorisation; Section 34 excludes only stock exchanges and their clearing corporations.", "**G-secs.** Banks hold G-secs in RBI’s SGL account; the other three sit in demat under SEBI.", "**₹3,200.** Repo + 2% = 8%: 36,50,000 × 0.08 × 4 ÷ 365 = ₹3,200." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1335,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "RTGS min, max, UTR length?", "₹2 lakh, no max, 22 characters" ], [ "NEFT batches & walk-in cash cap?", "48 half-hourly batches; ₹50,000 cash" ], [ "LEI threshold & length?", "₹50 crore non-individual; 20 characters" ], [ "RTGS return delay penalty?", "Repo Rate + 2% (automatic)" ], [ "Built vs runs INFINET & SFMS?", "IDRBT built; IFTAS operates 24×7" ], [ "NDS-OM owner & operator?", "RBI owns; Clearcorp manages" ], [ "CCIL G-sec DvP model & cycle?", "DvP III (net/net), T+1" ], [ "PSS Act finality & appeal sections?", "Sec 23 finality; Sec 9 appeal (30 days)" ], [ "PRB date & composition?", "9 May 2025; 3 RBI + 3 Govt nominees" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Four fifty-five in the afternoon. Dealer Meera buys three hundred crore rupees of government bonds. Two questions come up at once: which payment pipe settles her bond trade, and on which day does the cash move?
[19] Officers split immediately: some say RTGS handles every large transfer, while others say CCIL settles bonds on a net basis. Keep your choice until the end of class.
[30] First, last class's practice sum on fifty thousand crore rupees of NDTL: what were CRR at three percent, the ninety percent daily floor, and SLR at eighteen percent?
[48] CRR is one thousand five hundred crore rupees, the ninety percent daily floor is one thousand three hundred fifty crore, and SLR is nine thousand crore rupees.
[59] If you used ninety-nine percent for the floor, remember that temporary rule ended on thirtieth November twenty twenty-six.
[66] One quick question from international banking: which global network carries cross-border bank payment messages without moving money itself?
[80] SWIFT. Keep that distinction in mind, because we meet its Indian domestic twin tonight.
## Chapter 1 · RTGS and NEFT: two pipes for rupees
[86] Start with the two rupee pipes: RTGS and NEFT. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India.
[96] RTGS stands for Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting.
[105] Because settlement happens directly in RBI's own books, every RTGS payment is final and irrevocable the moment it posts.
[114] Note the limits: RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI.
[121] It settles both interbank and customer payments in real time, with zero netting at any point in the day.
[128] July twenty twenty-four asked this as a three-statement question, planting a false line that RTGS settles on a day-end net basis. We will test that exact trap in our closing round.
[140] RTGS began operations on twenty-sixth March two thousand four, and has run twenty-four by seven since fourteenth December two thousand twenty.
[149] Watch one date trap: RBI's live launch date is twenty-sixth March two thousand four, with customer transfers from twenty-ninth April, while the IIBF book says fully activated in October two thousand four. So if a question asks when RTGS was fully activated, pick October; if it asks when it began, pick March.
[171] Also separate who owns RTGS from who built its wires. RBI owns and operates RTGS. When July twenty twenty-four asked which institution developed RTGS, the exam answer is IDRBT, the bank technology institute in Hyderabad.
[189] Now NEFT, National Electronic Funds Transfer. Does NEFT settle each transfer one by one?
[201] No. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day.
[210] Batches run from twelve-thirty at night to midnight on all days, twenty-four by seven. NEFT launched in November two thousand five.
[218] What minimum and maximum amount does RBI prescribe for NEFT?
[227] None. RBI sets no minimum or maximum on NEFT, though a bank's Board may fix its own risk cap.
[235] Watch one exception: a walk-in customer without a bank account may remit cash via NEFT up to fifty thousand rupees per transaction.
[244] Both pipes are credit-push only, meaning only the sender pushes funds out; neither pipe can pull money from another account.
[252] Both offer a free beneficiary name look-up before sending, and use an eleven-character IFSC: four bank letters, zero, and six branch characters.
[263] And when should NEFT money reach the other account? Within two hours after its batch is settled.
[269] RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders.
[279] For large transfers, any non-individual RTGS or NEFT of fifty crore rupees or more requires a twenty-character Legal Entity Identifier, or LEI.
[291] In India, LEI is issued by Legal Entity Identifier India Limited, LEIL, a subsidiary of CCIL. Also remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code.
[306] Under RTGS, the beneficiary bank must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier.
[317] If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent.
[324] Let us calculate one. A client sends fifty lakh rupees via RTGS; the account is closed, and return is two days late.
[333] Repo Rate today is six percent after the December policy. Add two percent to get eight percent.
[339] Your turn. Key fifty lakh times zero point zero eight, times two, divided by three hundred sixty-five.
[356] Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS.
[367] Quick check on the rupee pipes. First: a customer wants to send one lakh fifty thousand rupees. RTGS or NEFT?
[379] NEFT, because RTGS starts at two lakh rupees. Second: how many batches does NEFT run daily?
[392] Forty-eight half-hourly batches. Third: a company sends sixty crore rupees by NEFT. Is an LEI required?
[404] Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward. So RTGS is gross and instant from two lakh, while NEFT is batched and net across forty-eight daily windows.
## Chapter 2 · The bank network: INFINET, SFMS, and SWIFT
[419] Now the communication wires underneath those pipes. First: why is an RTGS payment final and irrevocable?
[430] Because settlement happens directly in RBI's books. Now trace how payment messages safely travel from your branch to RBI.
[439] Over INFINET, the Indian Financial Network, a private Closed User Group MPLS network, meaning a dedicated bank-only highway isolated from the public internet.
[450] INFINET was built in nineteen ninety-nine by IDRBT, the Institute for Development and Research in Banking Technology in Hyderabad, and is now operated round the clock by IFTAS, Indian Financial Technology and Allied Services, a wholly owned RBI subsidiary.
[468] IDRBT built the wires, IFTAS runs them today, and RBI owns and operates RTGS itself.
[476] If INFINET is the private road, the locked envelopes travelling on it are SFMS, the Structured Financial Messaging System.
[484] Also created by IDRBT and operated by IFTAS, SFMS carries RTGS, NEFT, and government payment messages inside India.
[494] The split is simple: SFMS is India's domestic messaging standard, while SWIFT carries cross-border messages worldwide.
[502] Neither SFMS nor SWIFT settles money. They carry authenticated instructions; bank and RBI accounts settle later.
[510] Quick check on the wires. Which organisation operates INFINET and SFMS twenty-four by seven today?
[521] IFTAS, the wholly owned RBI subsidiary, while IDRBT built them earlier. And does SFMS settle funds between banks?
[535] No, messaging only; settlement occurs in RBI's books. Think of a letter: INFINET is the road, SFMS is the envelope, and IFTAS runs both.
## Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories
[546] Now back to Meera's three-hundred-crore bond trade. Quick bridge: what is the domestic Indian twin of SWIFT?
[557] SFMS. Now follow Meera's bond trade from screen to settlement. First, she buys the bond on NDS-OM, the Negotiated Dealing System Order Matching platform.
[568] Clear a famous date trap first: RBI launched NDS on fifteenth February two thousand two, and launched NDS-OM on first August two thousand five.
[578] Owned by RBI and managed by Clearcorp, a wholly owned subsidiary of CCIL, NDS-OM is screen-based, anonymous, and purely order-driven for secondary G-sec trading.
[591] June twenty twenty-three asked this as a one-liner: Clearcorp operates the NDS platform on behalf of RBI.
[599] Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price.
[607] Under RBI's current Directions, three access routes open NDS-OM today.
[612] Direct Access covers banks, primary dealers, NBFCs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or SGL, account with RBI for government bonds, plus CCIL membership.
[630] Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach NDS-OM through a SEBI-registered broker.
[639] The moment Meera's order matches, Straight Through Processing, or STP, sends her trade straight to CCIL with zero manual re-keying.
[648] Is CCIL a market regulator like RBI or SEBI?
[656] No. CCIL is an authorised payment system and Central Counterparty, regulated by RBI under the Payment and Settlement Systems Act, or PSS Act.
[667] Through novation, CCIL steps into the middle: it becomes buyer to every seller and seller to every buyer.
[675] It guarantees settlement through a Settlement Guarantee Fund, upfront initial margins, daily mark-to-market margins that collect price swings each evening, and committed bank credit lines.
[686] Clearcorp runs six platforms, in two groups. For bonds and money markets: NDS-OM for G-secs, NDS Call for call and notice money, TREPS for triparty repo, and CROMS for market repo. For forex and derivatives: FX-Clear for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS.
[708] FX-Clear has come up more than once: CCIL launched it, and Clearcorp operates it today.
[715] CCIL prevents Meera from paying cash without receiving her bonds through Delivery versus Payment, or DvP, where cash and securities move simultaneously.
[727] Three models exist: DvP One is gross securities and gross funds; DvP Two is gross securities and net funds; DvP Three is net securities and net funds.
[740] Since second April two thousand four, CCIL settles G-secs on DvP Three, netting both bonds and cash across the day.
[749] Outright G-sec trades settle on T plus one, so Meera's four fifty-five deal settles on the next working day.
[757] Let us test DvP Three on Meera's desk. Bonds quote per hundred rupees of face value. She buys three hundred crore rupees at par, one hundred, and sells one hundred eighty crore at one hundred one.
[770] Net the bonds first: three hundred minus one hundred eighty leaves one hundred twenty crore rupees of bonds received.
[778] Next, calculate sell inflow: one hundred eighty times one hundred one, divided by one hundred, equals one hundred eighty-one point eight zero crore rupees.
[788] Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore rupees net, not three hundred crore gross.
[800] G-secs settle in one time zone, so DvP Three works well. Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a counterparty that fails at midday takes the whole principal with it. That is the Herstatt risk you know.
[817] Once trades settle, each type of security sits in its own electronic vault.
[823] Banks hold G-secs in RBI's SGL account. Equities, corporate bonds, Commercial Paper, and Certificates of Deposit sit in NSDL or CDSL demat accounts under SEBI.
[836] Quick check on CCIL. First: on NDS-OM, how are competing orders matched?
[846] Strict price-time priority. Second: under DvP Three, are securities settled gross or net?
[857] Net, because both legs are netted. Third: which Clearcorp platform handles interbank dollar-rupee spot and swaps?
[870] FX-Clear. Follow one bond trade through: NDS-OM matches it anonymously, STP sends it straight on, and CCIL guarantees net DvP Three settlement on T plus one.
## Chapter 4 · The law and the new overseer: PSS Act and PRB
[882] Last piece: the law behind every pipe. Quick check: is CCIL a regulator or a regulated entity?
[895] Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven.
[902] Assented in December two thousand seven, it took effect on twelfth August two thousand eight. Note six key sections, in two short sets.
[912] Section three makes RBI the designated regulator. Section four forbids operating any payment system without RBI authorisation.
[922] Watch Section thirty-four: stock exchanges and clearing corporations set up under stock exchanges sit outside this Act.
[929] Second set, covering appeals and settlement protection. If RBI refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under Section nine.
[942] Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent.
[951] Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque.
[959] Now the biggest twenty twenty-five update. Older books still name BPSS, the Board for Regulation and Supervision of Payment and Settlement Systems, as the oversight board.
[970] On ninth May two thousand twenty-five, the Payments Regulatory Board, or PRB, replaced BPSS under amended Section three.
[979] Of its six members, three are from RBI: the Governor as Chairperson, plus the Deputy Governor and Executive Director in charge of payments.
[988] The Central Government nominates three members: the Financial Services Secretary, the Electronics and IT Secretary, and one external expert.
[998] RBI's Principal Legal Adviser attends as a permanent invitee.
[1002] Quick check on the law. Which board oversees India's payment systems today, and since what date?
[1012] The Payments Regulatory Board, from ninth May two thousand twenty-five. And how many days does an operator have to appeal a refusal under Section nine?
[1024] Thirty days. And the two facts of law asked most: the PSS Act protects net finality under Section twenty-three, and the six-member PRB leads oversight.
## Close
[1036] Now settle Meera's opening desk in one mixed check. First: how does her three hundred crore G-sec trade settle?
[1047] Via STP to CCIL, net on DvP Three, on T plus one, final under Section twenty-three. So the net view was right.
[1060] Second: a walk-in customer arrives with forty thousand rupees in cash. Which pipe handles it?
[1071] NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate RTGS transfer needs what extra code?
[1084] A twenty-character LEI, mandatory from fifty crore rupees upward.
[1089] One more trade, and you compute every number yourself. On Monday, South Bank's treasury does two outright trades in the same G-sec on NDS-OM.
[1098] Meera buys two hundred forty crore rupees face value at ninety-eight rupees fifty paise per hundred, and later sells one hundred fifty crore face value at ninety-nine rupees twenty paise.
[1112] Step one: what net face value of bonds does South Bank receive under DvP Three, and on which day?
[1125] Ninety crore rupees face value, two hundred forty minus one hundred fifty, settling on Tuesday, T plus one.
[1133] Step two, pause if you need a calculator: compute the buy outflow, two hundred forty times ninety-eight point five zero over one hundred; the sell inflow, one hundred fifty times ninety-nine point two zero over one hundred; and the net cash South Bank pays on Tuesday.
[1166] Eighty-seven crore sixty lakh rupees. The buy costs two hundred thirty-six crore forty lakh, the sale brings one hundred forty-eight crore eighty lakh, and only the net difference moves.
[1179] Now six exam-style questions. Question one, three statements on RTGS. One: it settles on a day-end net basis. Two: it settles interbank and customer transfers instantly. Three: its minimum is two lakh rupees with no upper ceiling. Which are correct?
[1204] Two and three only. Day-end net is NEFT's batching, never RTGS.
[1210] Question two: which institution in Hyderabad built INFINET and SFMS, and is the expected answer when papers ask who developed RTGS?
[1223] IDRBT, not IFTAS which runs the wires today, and not RBI which owns and operates RTGS.
[1231] Question three: Clearcorp operates all of these except one. FX-Clear, TREPS, ASTROID, or SWIFT?
[1243] SWIFT, the global messaging network; the other three are Clearcorp platforms.
[1248] Question four: a startup launches a retail payment app without RBI authorisation, claiming clearing corporations are outside the Act. Is it right?
[1262] No. Section four requires RBI authorisation for any payment system, and Section thirty-four carves out only stock exchanges and clearing corporations set up under them.
[1273] Question five: a bank holds equities, corporate bonds, Commercial Paper, and G-secs. Which one is not held in a demat account with NSDL or CDSL?
[1287] The G-secs, which banks hold in RBI's SGL account; the other three sit in demat under SEBI.
[1294] Question six, no options: a client sends thirty-six lakh fifty thousand rupees by RTGS to a closed account, and return is four days late. Repo Rate is six percent. What compensation is due?
[1321] Three thousand two hundred rupees exactly. Repo plus two is eight percent: thirty-six lakh fifty thousand times zero point zero eight, times four, divided by three hundred sixty-five.
[1335] Trace the whole chain once: RTGS and NEFT carry rupees, INFINET and SFMS carry the messages, NDS-OM and CCIL settle bonds net on DvP Three, and the PSS Act stands behind it all with the six-member PRB.
[1355] One quick review before next time: jot down the launch years of NDS, RTGS, NDS-OM, and NEFT without peeking.
[1364] Next class, we stay on Meera's bond desk to see why bond prices drop the moment RBI raises interest rates.
[1373] Next time you send an RTGS at the counter, you'll know every step behind it. Keep those four launch years ready for the next class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
