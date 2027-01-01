# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A20 · 2027-01-01 21:19 IST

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
 "id": "A20",
 "title": "GIFT City, IFSC, IFSCA & IBU Rules",
 "line": "Apply IFSC, IFSCA, IBU capital, RDRR, and GIFT City FPI rules.",
 "video": "kGerlii5zOo",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "GIFT City, IFSCA & IBUs", "arms": [ [ "IFSC & tax", [ "1 IFSC per SEZ (Sec 18, SEZ Act 2005)", "Non-resident for FEMA only; GIFT began 2015", "100% tax deduction 20 of 25 years" ] ], [ "IFSCA regulator", [ "Set up 27 Apr 2020; 9 members", "Merged RBI, SEBI, IRDAI, PFRDA powers", "No RBI LoLR, Ombudsman, or PSL" ] ], [ "IBU vs IBC", [ "IBU: USD 20M, no CRR/SLR, 3% RDRR", "IBC: USD 50M, statutory CRR/SLR apply", "15 currencies, cashless, ring-fenced" ] ], [ "FPIs & updates", [ "Up to 100% NRI/OCI corpus in GIFT FPIs", "Exporters: 3-month IFSC repatriation", "Rupee NDDCs to NRs for hedging only" ] ] ] }
    }
   ]
  },
  {
   "t": "IFSC scope, GIFT City & tax",
   "at": 98,
   "b": [
    { "p": "An International Financial Services Centre (**IFSC**) sits inside a Special Economic Zone (**SEZ**): Government approves **only 1 IFSC per SEZ** under **Section 18 of SEZ Act, 2005**. Permitted IFSC institutions are **non-resident under FEMA only** (other Indian laws still apply unless exempted)."
    },
    { "p": "India’s first IFSC is **GIFT City** (Gandhinagar), begun in **2015** (Mar 2015 FEMA rules, Apr 2015 IBU rules), with 6 shops: banking, capital markets, fund management, insurance, leasing/bullion, fintech."
    },
    { "key": "Tax (Finance Act 2026): 100% deduction for 20 consecutive years out of 25 (was 10 of 15); zero STT/CTT on FX exchange trades; no non-resident capital gains tax on specified securities."
    },
    { "trap": "GIFT City began in **2015**, not 2019, and FEMA non-resident status does not exempt units from other Indian laws."
    }
   ]
  },
  {
   "t": "IFSCA: one unified regulator",
   "at": 263,
   "b": [
    { "p": "The International Financial Services Centres Authority (**IFSCA**), set up **27 April 2020** under the **IFSCA Act, 2019** (headquartered at GIFT City), replaced **RBI, SEBI, IRDAI, and PFRDA** inside IFSCs from **October 2020**. Its **9 members**: Chairperson, 1 each from RBI/SEBI/IRDAI/PFRDA, 2 Finance Ministry, 2 others (3-year term for Chairperson & non-ex-officio)."
    },
    { "p": "IFSCA (not RBI) licenses IBUs and approves IBU derivatives. IBUs follow IFSCA’s Banking Handbook, home-regulator norms, and IFSCA’s 2022 AML/CFT/KYC Guidelines under PMLA."
    },
    { "trap": "No **RBI Lender of Last Resort**, no **RBI Ombudsman**, no **PSL** on IBU loans, and never assume ₹5 lakh DICGC cover (applies only where DICGC Act applies)."
    }
   ]
  },
  {
   "t": "IBU vs IBC: setup & capital",
   "at": 489,
   "b": [
    { "p": "Public/private Indian banks (excl. **co-operative banks**) and foreign banks apply via **SWIT** (Single Window IT System), submitting a home-regulator **No Objection Letter** (RBI for Indian banks) and a **Letter of Comfort**. The old 1-IBU-per-bank limit was **omitted in July 2023**."
    },
    { "sides": [ [ "IFSC Banking Unit (branch)", "IBU", "Min capital **USD 20 million** at parent level. Non-individual liabilities exempt from CRR/SLR; **3% daily RDRR** on individual deposits." ], [ "IFSC Banking Company (sub)", "IBC", "Min capital **USD 50 million** (since Jul 2023). Must keep statutory **CRR & SLR** under BR Act and RBI Act." ] ]
    },
    { "key": "LCR and NSFR apply (may sit at parent level with IFSCA prior approval)."
    }
   ]
  },
  {
   "t": "RDRR sum & IBU can / cannot",
   "at": 658,
   "b": [
    { "calc": { "t": "Daily 3% RDRR: USD 4.5M individual + USD 12M corporate", "keys": [ "4500000", "×", "0.03", "=" ], "a": "USD 1,35,000", "note": "Corporate deposits are exempt from RDRR." }
    },
    { "head": [ "IBU rule", "Permitted / Barred" ], "row": [ [ "Currencies & cash", "**15** specified FX currencies (up from 11 in Jul 2024); **cash barred**" ], [ "Deposit types", "Individuals: current, savings, term; entities: **current & term only**" ], [ "Accounts & ring-fence", "Separate Nostro + 1 SNRR for admin costs; **barred** from domestic call/forex/RTGS" ], [ "Permitted business", "ECBs, trade finance, factoring, forfaiting, aircraft leasing, ADR escrow, derivatives, RDB underwriting (resident deals only if FEMA allows)" ] ]
    }
   ]
  },
  {
   "t": "GIFT City FPIs & 2024 to 26 updates",
   "at": 843,
   "b": [
    { "p": "GIFT City FPIs trade non-agri commodity, equity, currency derivatives, and Masala Bonds with **zero STT/CTT**, **zero capital gains tax**, lighter onboarding, and nominee accounts. SEBI allows up to **100% NRI/OCI/resident corpus** in GIFT City FPIs (vs < 50% elsewhere)."
    },
    { "head": [ "Date", "RBI / FEMA update" ], "row": [ [ "July 2024", "All permissible LRS remittances allowed into IFSC FX accounts" ], [ "October 2025", "Exporters get **3 months** to repatriate unused IFSC balances (vs next month-end elsewhere)" ], [ "October 2026", "AD Cat-I banks with an IBU may offer rupee NDDCs to non-residents **for hedging only**" ] ]
    }
   ]
  },
  {
   "t": "Worked case: Deccan Bank IBU",
   "at": 1007,
   "b": [
    { "p": "Yesterday’s closing: USD 18M corporate TDs, USD 7M interbank borrowings, USD 8.4M NRI individual deposits, USD 3.6M resident LRS deposits. Eligible RDRR assets: USD 2,95,000. Capital allocated: USD 24M."
    },
    { "steps": [ [ "Daily 3% RDRR", "Individuals only: (8.4 + 3.6) = USD 12M × 0.03 = **USD 3,60,000**." ], [ "Shortfall to add", "3,60,000 − 2,95,000 = **USD 65,000** before close." ], [ "Convert to IBC", "Needs 50 − 24 = **USD 26 million** more capital; loses CRR/SLR exemption." ], [ "Exporter savings a/c", "**Not allowed**: entities get current and term deposits only." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1125,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Statements: (1) IFSC is approved under Sec 18 of SEZ Act; (2) private sector Indian banks cannot open an IBU; (3) a bank may open only 1 IBU per IFSC. Which are correct?", "Not allowed for an IBU: underwriting overseas rupee bonds, an individual’s savings account, joining RTGS, or 1 SNRR account for expenses?", "An officer claims for an Indian bank’s IBU: RBI grants the licence, RBI gives LoLR support, and DICGC insures deposits up to ₹5 lakh. How many are right?", "Statements: (1) IFSC unit deducts 100% eligible income for 20 consecutive years out of 25; (2) IBU keeps CRR/SLR on corporate deposits; (3) eligible FX trades on IFSC exchanges pay no STT. Which are correct?", "An IBU holds USD 6.2 million of individual deposits. Find its daily RDRR." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1125,
   "b": [
    { "ask": [ "**1 only.** Private banks are eligible (only co-op banks excluded), and the 1-IBU cap ended in July 2023.", "**Joining RTGS.** IBUs are ring-fenced from domestic money, forex, and payment systems.", "**None (zero).** IFSCA licenses IBUs, there is no RBI LoLR, and DICGC cover cannot be assumed.", "**1 and 3 only.** Only individual deposits attract a reserve at an IBU (3% RDRR).", "**USD 1,86,000.** 62,00,000 × 0.03 = USD 1,86,000." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1254,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "IFSCs per SEZ & governing Act?", "1 per SEZ; Sec 18 of SEZ Act, 2005" ], [ "IFSCA setup date & members?", "27 Apr 2020 (IFSCA Act 2019); 9 members" ], [ "IFSC 100% tax holiday window?", "20 consecutive years out of 25" ], [ "IBU vs IBC minimum capital?", "IBU: USD 20M; IBC: USD 50M" ], [ "Daily RDRR rate & base?", "3% on previous-day individual deposits only" ], [ "IBU specified FX currencies?", "15 currencies (since July 2024)" ], [ "GIFT City FPI NRI/OCI corpus?", "Up to 100% (vs < 50% elsewhere)" ], [ "Exporter IFSC repatriation window?", "3 months from receipt (Oct 2025)" ], [ "Rupee NDDCs to non-residents?", "Hedging only (Oct 2026)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Deccan Commercial Bank in Mumbai wants to lend forty million dollars to an Indian company's overseas subsidiary, from a desk in Gujarat instead of a branch in Singapore or Dubai. Today we step into that special financial zone right on Indian soil.
[17] Last class's homework: eight crore allotment, Form FC-GPR nine months late. What is the late fee?
[30] Variable fee is fifteen thousand, plus seven thousand five hundred fixed: twenty-two thousand five hundred rupees.
[38] And from three classes back: under twenty twenty-six ECB rules, what is the standard minimum average maturity?
[48] Three years, with one to three years allowed for manufacturing borrowers under conditions.
[54] Today's topic has come up in almost every exam cycle since June twenty twenty-three, most often as who licenses an IBU, its minimum capital, and what it may not do.
[68] Today we cover IFSC scope, GIFT City, IFSCA, IBU rules, and FPI relaxations.
## Opening
[73] Put Deccan Commercial Bank's boardroom file on the board: forty million dollars to an overseas Indian subsidiary.
[81] Instead of opening a branch in Singapore or Dubai, it wants to lend dollars from Gujarat.
[86] Two questions hit the boardroom: which regulator licenses this unit, and is it resident or non-resident under FEMA?
## Chapter 1 · What an IFSC Is, Why GIFT City, and Tax Reliefs
[98] An International Financial Services Centre, or IFSC, is a special financial zone carved inside a Special Economic Zone.
[107] Under Section eighteen of the SEZ Act, two thousand five, Government approves only one IFSC per SEZ.
[114] Under FEMA's IFSC regulations, every permitted IFSC financial institution is treated as a person resident outside India.
[123] Does an IFSC sit outside India for every Indian law?
[130] No. It is non-resident only for FEMA; domestic Indian laws still apply unless specifically exempted.
[138] India's first IFSC sits at GIFT City in Gandhinagar, Gujarat.
[143] Date trap: some classes say GIFT City started in twenty nineteen. When did it actually begin?
[152] Twenty fifteen. FEMA's IFSC rules came in March twenty fifteen, and RBI's IBU, IFSC Banking Unit, rules in April.
[161] Why build it? To onshore international business routed through Singapore, Dubai, London, and Hong Kong.
[169] It also acts as a testing ground for reforms, letting banks test global products before domestic rollout.
[175] Picture six shops inside the fence: banking, capital markets, fund management, insurance, leasing and bullion, and fintech hubs.
[187] Tax reliefs are given by the Finance Acts and the Income-tax Act, twenty twenty-five, effective April twenty twenty-six.
[194] An IFSC unit can deduct a hundred percent of its eligible income for twenty consecutive years of its choice, out of twenty-five.
[203] Older books say ten years out of fifteen. Finance Act twenty twenty-six raised it.
[208] Non-residents pay no capital gains tax on specified securities traded on IFSC exchanges, and specified funds and leasing income get exemptions.
[218] Trades on IFSC exchanges in foreign currency carry no securities or commodities transaction tax.
[225] The island, tested. Question one: how many IFSCs may Government approve inside one SEZ?
[235] Only one, under Section eighteen of the SEZ Act, two thousand five.
[240] Question two: does non-resident status under FEMA exempt an IFSC unit from all other Indian laws?
[251] No, domestic laws still apply unless specifically exempted.
[255] Hold this one line: one IFSC per SEZ, non-resident only for FEMA, twenty of twenty-five tax-free.
## Chapter 2 · IFSCA and the Regulatory Framework
[263] Who regulates the island? First, in what year was GIFT City IFSC notified and operationalised?
[273] Twenty fifteen, not twenty nineteen. Now let us answer Deccan Bank's regulator question.
[279] Does RBI still license and regulate an Indian bank's GIFT City unit?
[287] That ended in twenty twenty. Today one unified regulator governs IFSCs: the International Financial Services Centres Authority, or IFSCA.
[298] Set up on twenty-seven April twenty twenty under the IFSCA Act, twenty nineteen, it sits at GIFT City, Gandhinagar.
[306] Keep two Acts apart, because options mix them. An IFSC itself is approved under section eighteen of the SEZ Act, two thousand five; the regulator, IFSCA, was created by the IFSCA Act, twenty nineteen.
[321] December twenty twenty-six even asked how the Authority is made up: nine members, a chairperson, one each from RBI, SEBI, IRDAI and PFRDA, two from the Finance Ministry and two more. The chairperson and the members who are not ex-officio serve three years.
[340] Watch four badges merge into one: IFSCA took over the powers of RBI, SEBI, and the insurance and pension regulators, IRDAI and PFRDA, from October twenty twenty.
[352] In November twenty twenty, IFSCA's Banking Regulations superseded RBI's twenty fifteen IBU circular.
[359] So IFSCA, not RBI, licenses IBUs and approves IBU derivatives. One desk, one rulebook, no regulatory ping-pong.
[370] Who licenses an IBU came up in June twenty twenty-three, December twenty twenty-four and December twenty twenty-six. The older papers asked it in one line; the newer ones hide prior RBI permission inside a set of statements, so read each one.
[386] An IBU follows IFSCA's Banking Handbook plus its parent's home-regulator norms, unless IFSCA specifies otherwise.
[395] Every Banking Unit follows IFSCA's twenty twenty-two Anti-Money Laundering, Counter-Financing of Terrorism, and KYC Guidelines under PMLA.
[405] Catch two safety-net traps. First, Lender of Last Resort support from RBI is not available.
[411] Second, are IBU deposits insured by DICGC, the Deposit Insurance and Credit Guarantee Corporation, up to five lakh rupees like domestic branch deposits?
[426] Older rules said no deposit insurance at all. Today IFSCA says they are insured only where the DICGC Act applies, so never assume cover.
[436] Also, RBI's Banking Ombudsman does not cover IBUs, and IBU loans are excluded from Priority Sector Lending.
[444] The regulator, tested. Question one: which four domestic regulators did IFSCA replace inside the IFSC?
[457] RBI, SEBI, IRDAI, and PFRDA, from October twenty twenty.
[463] Question two: if an IBU faces a dollar liquidity crunch, can it borrow emergency liquidity from RBI?
[473] No. Lender of last resort support is not available; the parent bank supports it.
[479] Write one clean rule beside it: IFSCA merges four badges into one, AML applies, no RBI lender of last resort.
## Chapter 3 · Setting Up IBUs, Prudential Ratios, and What They Can and Cannot Do
[489] Earlier, when we looked at the regulator: does an IBU follow only IFSCA rules, or also its home regulator?
[499] Both: IFSCA norms plus its home regulator's directions unless IFSCA specifies otherwise.
[507] Now let us set up Deccan Bank's IBU. Indian banks, excluding co-operative banks, and foreign banks apply via SWIT, the Single Window IT System.
[517] So public and private sector Indian banks that deal in foreign exchange can both apply, and so can foreign banks; only co-operative banks are left out. A statement saying private banks cannot open an IBU is false.
[531] And keep the name straight: IBU means IFSC Banking Unit, not International Business Unit, as one recalled paper put it.
[539] Since July twenty twenty-three, a bank may open an IBU branch or an IBC, IFSC Banking Company, subsidiary.
[548] Write this down: minimum regulatory capital is twenty million dollars for an IBU at parent level, and fifty million for an IBC.
[557] That twenty million dollar figure is the single most asked point here: July twenty twenty-four, December twenty twenty-four, and several shifts in June twenty twenty-six.
[567] Note that the old one-IBU-per-bank limit was omitted in July twenty twenty-three.
[574] Some recall answers still pick only one IBU per IFSC. That was the old rule, before July twenty twenty-three; don't fall for it.
[583] The parent bank must submit a home-regulator No Objection Letter and a Letter of Comfort promising liquidity support.
[591] So the licence comes from IFSCA; RBI, as the home regulator of an Indian bank, gives only the No Objection Letter. A statement asking for prior RBI permission reflects the old twenty fifteen circular.
[605] An IBU's non-individual liabilities are exempt from CRR and SLR.
[611] By contrast, an IBC subsidiary must maintain statutory reserves under the Banking Regulation Act and RBI Act.
[618] For individual deposits, an IBU maintains a daily Retail Deposit Reserve Ratio, or RDRR, at three percent of previous-day balances.
[629] Liquidity Coverage Ratio, LCR, and Net Stable Funding Ratio, NSFR, apply, and with IFSCA's prior approval, both may be maintained at parent level.
[640] Older books give exposure limits of five and ten percent of the parent's Tier one. Today they follow IFSCA's directions and the parent's home rules.
[649] In the exam, answer by today's rule. If the options show only the old figure, the question uses the old rule, so pick it.
[658] Worked sum: Deccan Bank's IBU holds twelve million corporate deposits, and four point five million of individual deposits from NRIs such as Meera, an engineer in Singapore.
[669] Corporate deposits are exempt from RDRR. Three percent is times zero point zero three: key four point five million times zero point zero three, one hundred thirty-five thousand dollars.
[681] Try another: resident individuals two point five million, plus one point five million from NRIs. RDRR?
[693] Three percent of four million: one hundred twenty thousand dollars.
[697] Your turn, fifteen seconds. Individual deposits eight million, corporate deposits twenty million. Find the RDRR.
[722] Corporate deposits are exempt, so three percent of eight million: two hundred forty thousand dollars.
[731] Now the IBU can and cannot table. IBUs operate in fifteen specified foreign currencies, expanded from eleven in July twenty twenty-four.
[742] Cash transactions are barred. Companies and other entities hold current and term deposits only.
[749] Older books say IBUs take no savings accounts and no individuals' deposits. Today individuals may hold current, savings or term deposits.
[758] An IBU keeps a separate Nostro account and one Special Non-Resident Rupee account funded from foreign currency for administrative expenses.
[768] It cannot enter Indian domestic call, notice, term money, domestic forex, or Indian payment systems.
[775] The December twenty twenty-three paper used this as the wrong statement in a which-is-incorrect question, hidden next to true points like the CRR and SLR exemption.
[785] Permitted business includes ECBs, trade finance, factoring, forfaiting, aircraft leasing, ADR escrow, derivatives, and underwriting overseas rupee bonds.
[797] Deals with residents in India are allowed only where FEMA permits.
[801] The banking unit, tested. Question one: minimum capital for an IBU versus an IBC?
[811] Twenty million dollars at parent level for an IBU, and fifty million for an IBC.
[816] Question two: can Deccan Bank's IBU take cash from Meera or lend in Mumbai's domestic call money market?
[826] Neither: cash is banned, and IBUs are ring-fenced from domestic money markets.
[832] Say it in one short line: twenty million dollars for an IBU, fifty million for an IBC, three percent RDRR on individuals, cashless and ring-fenced.
## Chapter 4 · FPI Relaxations at GIFT City and 2024–2026 Updates
[843] Quick check from the IBU rules: how many specified foreign currencies may an IBU transact in since July twenty twenty-four?
[853] Fifteen, after adding the Swedish, Norwegian and Danish crowns and the New Zealand dollar.
[859] Now the FPI relaxations card. IFSC exchanges trade for most of the day and night.
[866] FPIs trade non-agri commodity derivatives, equity and currency derivatives, and Masala Bonds with zero securities or commodities transaction tax, STT and CTT, and zero capital gains tax.
[879] Onboarding is lighter, and foreign investors can trade through a nominee account structure.
[884] Ordinary FPIs must keep NRI, OCI and resident money below fifty percent of the corpus.
[890] For GIFT City FPIs regulated by IFSCA, SEBI allows up to one hundred percent NRI, OCI, and resident corpus.
[900] Now lock in three fresh RBI updates up to December twenty twenty-six.
[905] July twenty twenty-four: RBI allowed all permissible LRS remittances into IFSC foreign-currency accounts, for every permissible purpose.
[915] October twenty twenty-five: exporters with an IFSC foreign-currency account get three months to repatriate unused balances, against the end of the next month elsewhere.
[926] October twenty twenty-six: AD Category-One banks with an IBU may offer rupee non-deliverable derivatives to non-residents only for hedging.
[935] Funds and markets, tested. Question one: maximum aggregate NRI and OCI corpus in a GIFT City FPI?
[946] Up to one hundred percent, if the FPI meets SEBI's disclosure or pooling conditions; elsewhere, below fifty percent.
[954] Question two: how long may an Indian exporter keep unutilised export proceeds in an IFSC bank account?
[964] Up to three months from receipt under the October twenty twenty-five FEMA amendment. Keep this line with you: up to a hundred per cent NRI corpus in GIFT City FPIs, and three months for exporters.
## Close
[977] Deccan Bank's case is settled: IFSCA licenses its IBU with twenty million capital, and FEMA treats it as non-resident.
[986] Mixed check: can an AD Category-One bank with an IBU offer a speculative rupee non-deliverable derivative contract, NDDC, to a non-resident now?
[999] No. Since October twenty twenty-six, RBI allows rupee NDDCs to non-residents only for hedging.
[1007] Before the round, one branch file in today's style. Deccan Bank's IBU closed yesterday with eighteen million dollars of corporate term deposits, seven million of inter-bank borrowings, eight point four million of NRI individual deposits, and three point six million of resident individuals' LRS deposits.
[1025] Step one: which deposits attract the three per cent RDRR, and how much must it hold today?
[1037] Only deposits from individuals. Eight point four plus three point six is twelve million dollars; three per cent of twelve million is zero point three six million, three hundred sixty thousand dollars.
[1049] Step two: it now holds two hundred ninety-five thousand dollars in eligible foreign-currency Nostro balances and investment-grade sovereign bills. What must the treasury add before close?
[1065] Three hundred sixty thousand minus two hundred ninety-five thousand: sixty-five thousand dollars.
[1071] Step three: Deccan Bank wants to turn this IBU into an IFSC Banking Company subsidiary. If twenty-four million dollars of capital is allocated today, how much more must it bring, and what changes on reserves?
[1091] An IBC needs fifty million: fifty minus twenty-four is twenty-six million dollars more. And as a subsidiary it loses the IBU's CRR and SLR exemption: statutory reserves apply under the Banking Regulation Act and the RBI Act.
[1109] Step four: an Indian exporting company asks the IBU for a savings account. Can it have one?
[1118] No. Companies and other entities get current and term deposits only; savings accounts are for individuals.
[1125] Now the past-exam round: four questions in today's forms.
[1130] Question one, three statements. One: an IFSC is approved under section eighteen of the SEZ Act. Two: private sector Indian banks cannot open an IBU. Three: a bank may open only one IBU per IFSC. Which are correct?
[1152] Only one. Private banks are eligible, and the one-IBU limit went in July twenty twenty-three.
[1159] Question two, the negative form. Which is not allowed for an IBU: underwriting overseas rupee bonds, an individual's savings account, joining an Indian payment system such as RTGS, or one Special Non-Resident Rupee account for its expenses?
[1181] Joining RTGS. IBUs are kept out of domestic money, forex and payment systems.
[1188] Question three: an officer says that for an Indian bank's IBU, RBI grants the licence, RBI stands as lender of last resort, and DICGC insures its deposits up to five lakh rupees. How many of the three are right?
[1208] None. IFSCA grants the licence, there is no lender-of-last-resort support, and deposit cover can never be assumed: it applies only where the DICGC Act applies.
[1219] Question four, three statements. One: an IFSC unit may deduct all its eligible income for twenty consecutive years of its choice out of twenty-five. Two: an IBU keeps CRR and SLR on deposits from companies. Three: eligible foreign-currency trades on IFSC exchanges pay no Securities Transaction Tax. Which are correct?
[1247] One and three. Only individuals' deposits carry a reserve at an IBU, the three per cent RDRR.
[1254] Four topics today. Name them to yourself before I say them.
[1263] Special zone IFSC, IFSCA replacing four regulators, IBU with twenty million capital, and FPIs at GIFT City.
[1272] You can now handle every sub-topic on IFSC scope, GIFT City, IFSCA, IBUs, and FPIs as at December twenty twenty-six.
[1283] Homework: an IBU holds six point two million dollars of individual deposits. Find the RDRR.
[1292] Next class, back onshore: an airport money-changer, a bank branch, and a travel agent all sell dollars, and we see who licensed each one.
[1302] That is our tour of the special zone complete. Leave GIFT City here for today; the next OfficerOS class brings us back onshore.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
