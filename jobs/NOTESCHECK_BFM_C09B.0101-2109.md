# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class C09b · 2027-01-01 21:09 IST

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
 "id": "C09b",
 "title": "RBI’s derivative rules, bodies and FERR",
 "line": "Apply derivative user rules, ISDA precedence, 2026 RBI updates, and FERR.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "RBI derivative rules & FERR", "arms": [ [ "Players & checks", [ "Sec 45V needs RBI entity/CCP", "Non-retail: ₹500cr NW or ₹1,000cr TO", "13-month plain-vanilla FX exempt" ] ], [ "ISDA & bodies", [ "Confirmation > Schedule > Master", "FEDAI 1958, FIMMDA 1998", "FBIL Dec 2014 runs benchmarks" ] ], [ "2026 RBI rules", [ "No rebooking cancelled forwards", "USD 5M no-proof; no PV01 cap", "Novation MM-to-MM only" ] ], [ "FERR 20% reserve", [ "Zero-interest cash with RBI", "Any size post-3 Dec (MSEs exempt)", "Excludes exporters & user capital" ] ] ] }
    }
   ]
  },
  {
   "t": "Who may deal in derivatives",
   "at": 101,
   "b": [
    { "p": "Under **RBI Act Sec 45V**, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty. **Market-makers** quote prices without an underlying; everyone else is a **user**."
    },
    { "head": [ "Credit derivative market-makers", "Excluded" ], "row": [ [ "Scheduled commercial banks", "SFBs, Payments, LABs, RRBs" ], [ "Standalone primary dealers", "Regulators (RBI, SEBI) never make markets" ], [ "Upper & middle layer NBFCs (incl. HFCs)", "Smaller NBFCs" ], [ "5 AIFIs: EXIM, NABARD, NHB, SIDBI, NaBFID", "Individuals barred from CDS & TRS" ] ]
    },
    { "p": "Insurers, mutual funds, pension funds, and **AIFs** (Alternative Investment Funds) deal per sectoral regulators. **CDS** (Credit Default Swaps) are also barred on related companies."
    }
   ]
  },
  {
   "t": "Retail vs non-retail & checks",
   "at": 168,
   "b": [
    { "p": "Non-retail threshold: **₹500 crore net worth OR ₹1,000 crore turnover**. Non-retail users may freely opt into retail; retail moves up only on request if the bank is satisfied with its risk management."
    },
    { "p": "Retail users must receive the **mid-market mark** before dealing and on confirmation. Non-retail users may write covered options and take customised structured products; **leveraged products are barred for all**."
    },
    { "p": "Market-makers need a Board-approved policy and front/back office split. **Suitability and appropriateness checks** apply, **except** plain-vanilla FX forwards and European FX options **up to 13 months**. If a user insists on an unsuitable deal, document and escalate both sides."
    }
   ]
  },
  {
   "t": "ISDA documents and precedence",
   "at": 340,
   "b": [
    { "p": "RBI expects standard contracts like the **ISDA** (International Swaps and Derivatives Association) Master Agreement. Under **Sec 1(b)**, precedence runs top down:"
    },
    { "rungs": [ [ "Confirmation", "Wins for its own trade", "Overrides Schedule and Master Agreement for that specific trade only" ], [ "Schedule", "Beats Master Agreement", "Custom negotiated terms between the two parties" ], [ "Master Agreement", "Base printed form", "Standard legal terms for all trades" ] ]
    },
    { "trap": "“The ISDA Schedule overrides a trade’s Confirmation.” Wrong. Under Sec 1(b), the Confirmation always wins for its own trade."
    }
   ]
  },
  {
   "t": "FEDAI, FIMMDA, FBIL & dates",
   "at": 392,
   "b": [
    { "head": [ "Body", "Founded", "Role" ], "row": [ [ "FEDAI (Foreign Exchange Dealers’ Assoc.)", "**1958**", "Forex market & AD self-regulatory body" ], [ "FIMMDA (Fixed Income Money Market & Derivatives Assoc.)", "**1998**", "Bond/money/derivative conventions; accredits brokers" ], [ "FBIL (Financial Benchmarks India Pvt Ltd)", "**Dec 2014**", "Set up by FIMMDA, FEDAI, IBA; RBI-regulated; 6 benchmarks (Overnight MIBOR, Modified MIFOR, USD/INR reference rate)" ] ]
    },
    { "p": "Milestones: forwards only till 1998; rate swaps 1999; currency options 2003; rate futures 2003 & 2009; **NSE currency futures 29 Aug 2008**; rate options 2017."
    },
    { "trap": "“FIMMDA was set up in 1958.” Wrong. 1958 is FEDAI; FIMMDA came 40 years later in 1998."
    }
   ]
  },
  {
   "t": "2026 RBI derivative changes",
   "at": 545,
   "b": [
    { "head": [ "Rule (2026)", "Effective / Requirement" ], "row": [ [ "No rebooking", "10 Oct 2026: cannot rebook cancelled INR FX derivatives (deliverable/NDDC); **rollover on maturity** still allowed" ], [ "No-proof limit", "**USD 5 million** (not USD 100M) + undertaking against double hedging" ], [ "NDDCs (Non-Deliverable)", "Via bank IFSC units or standalone PDs; from 12 Oct 2026 non-residents **hedging only**" ], [ "Related parties", "20 Apr 2026: no INR FX derivatives with bank’s related parties (except cancel/rollover or back-to-back for unrelated non-residents)" ], [ "Gross PV01 cap", "**Deleted** 19 Oct 2026 (was 0.25% of net worth)" ], [ "Novation", "22 Sept 2026: **market-maker to market-maker only** (never user-to-user); needs consent, upfront MTM, 3-way deed, TR report" ] ]
    }
   ]
  },
  {
   "t": "Reporting: LEI, CCIL, and UTI",
   "at": 613,
   "b": [
    { "head": [ "Identifier / System", "Rule" ], "row": [ [ "LEI (Legal Entity Identifier)", "**20-character** code, compulsory for every non-individual’s OTC deal" ], [ "CCIL Trade Repository", "Banks report OTC deals here; INR interest rate swaps within **30 minutes**" ], [ "UTI (Unique Transaction Identifier)", "Up to **52 characters**; takes effect **1 January 2027**" ] ]
    }
   ]
  },
  {
   "t": "FERR: 20% cash reserve with RBI",
   "at": 675,
   "b": [
    { "p": "**FERR** (Foreign Exchange Risk Reserve, since 10 Oct 2026): **20% of rupee notional** in **zero-interest cash** in bank’s RBI current account, from **next working day** till 1 day after contract ends, reported daily by **5 PM**. Sits **above CRR**; not HQLA."
    },
    { "sides": [ [ "Carries FERR", "Buying forex", "User buying forex vs INR for a **current-account payment** (any size after **3 Dec 2026**; **MSEs exempt**), plus bank’s **own balance-sheet hedges** buying forex (not trading)." ], [ "Outside FERR", "Exempt deals", "Exporters selling forex, MSEs, and user **capital-account** hedges (incl. foreign loan interest & dividends)." ] ]
    },
    { "trap": "“Only import hedges above USD 2 million carry FERR.” Wrong. That October threshold was scrapped after 3 December 2026."
    }
   ]
  },
  {
   "t": "FERR sum: Ms Kavitha’s import",
   "at": 758,
   "b": [
    { "p": "In mid-December, Ms Kavitha (large importer, not MSE) buys **USD 3 million** forward at **₹86** for machinery."
    },
    { "calc": { "t": "Rupee notional (in crore)", "keys": [ "3", "×", "86", "÷", "10", "=" ], "a": "₹25.80 crore", "note": "30 lakh dollars × ₹86 = ₹25,80,00,000." }
    },
    { "calc": { "t": "FERR reserve at 20%", "keys": [ "25.80", "×", "0.20", "=" ], "a": "₹5.16 crore", "note": "Check: 20% of USD 3M = USD 6 lakh × ₹86 = ₹5.16 crore." }
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 831,
   "b": [
    { "p": "15 Dec 2026. South Bank books 4 forwards at **₹86.50**: (A) large manufacturer buys USD 1.8M for raw-material import; (B) registered MSE buys USD 2.4M for machine import; (C) exporter sells USD 3.5M; (D) South Bank buys USD 1.2M to hedge its own foreign borrowing."
    },
    { "steps": [ [ "Filter deals", "**A** carries FERR (any size post-3 Dec). **B** exempt (MSE). **C** outside (selling). **D** carries FERR (bank’s own balance-sheet hedge; capital exclusion is for users only)." ], [ "Eligible notional", "USD 1.8M + USD 1.2M = **USD 3 million** × ₹86.50 = **₹25.95 crore**." ], [ "FERR at 20%", "₹25.95 crore × 0.20 = **₹5.19 crore**, held from next working day." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 989,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "On 18 Dec, a large importer buys USD 2.2 million forward at ₹85. What is the FERR reserve in crore?", "In late Dec, a large importer buys USD 1.5 million at ₹87. Does FERR apply, and how much?", "An importer (not MSE) buys USD 4 million at ₹85.50 for a current-account import. What is the FERR reserve?", "Among RBI, SEBI, IRDAI, and NABARD, who may act as a market-maker in credit derivatives?", "A company has ₹400 crore net worth and ₹900 crore turnover. Is it retail or non-retail, and does its 6-month plain-vanilla USD/INR forward need a suitability check?", "Can two group companies novate a swap directly between themselves?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 989,
   "b": [
    { "ask": [ "**₹3.74 crore.** Notional = 2.2M × 85 = ₹18.70 crore; 20% of 18.70 = ₹3.74 crore.", "**Yes, ₹2.61 crore.** Post-3 Dec any size counts: 1.5M × 87 = ₹13.05 crore; 20% = ₹2.61 crore.", "**₹6.84 crore.** Notional = 4M × 85.50 = ₹34.20 crore; 20% = ₹6.84 crore.", "**NABARD.** The 5 AIFIs qualify; regulators never make markets.", "**Retail; no suitability check.** Misses both ₹500cr NW and ₹1,000cr TO; plain-vanilla FX forwards up to 13 months are exempt.", "**No.** Since 22 Sept 2026, novation is market-maker to market-maker only." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1132,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "OTC validity section?", "RBI Act Sec 45V (RBI entity or CCP)" ], [ "Non-retail user thresholds?", "₹500cr net worth OR ₹1,000cr turnover" ], [ "Suitability check exemption?", "Plain-vanilla FX forwards/European options <=13m" ], [ "ISDA precedence (Sec 1(b))?", "Confirmation > Schedule > Master" ], [ "FEDAI, FIMMDA, FBIL years?", "1958, 1998, Dec 2014" ], [ "NSE currency futures launch?", "29 August 2008" ], [ "Cancelled forward rebooking?", "Barred since 10 Oct 2026 (rollover OK)" ], [ "Gross PV01 cap & LEI/UTI?", "PV01 cap deleted; LEI 20 chars; UTI 52 chars" ], [ "FERR rate & post-3 Dec rule?", "20% zero-interest cash; any size (MSEs exempt)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] One November morning at South Bank's dealing desk in Chennai, exporter Mr. Thomas cancels his dollar-rupee forward after the rupee moves his way, and immediately asks Imran to book a fresh forward at the better rate.
[14] Can South Bank rebook that cancelled forward under RBI's October twenty twenty-six rule?
[24] Keep your answer in mind for our final part. First, last class's protective put sum: Mr. Iqbal bought one hundred shares at five hundred, bought puts at five hundred for twelve, and the shares ended at four hundred fifty. What was his net result?
[44] A net loss of one thousand two hundred rupees: the shares lose five thousand, the put pays five thousand back, and the premium costs twelve hundred.
[57] And from the futures class: when is a resident company a non-retail user, and how much may it hedge without showing underlying papers?
[71] Five hundred crore net worth, or one thousand crore turnover. And five million dollars without proof, with a separate limit on the exchanges.
[83] In one recent full paper, treasury carried twenty-seven of one hundred questions, and one of them was simply when currency futures began.
[91] And RBI rewrote several of these rules in late twenty twenty-six, the last one in December. Each change gives a clean exam answer.
## Opening Branch Moment (~0.7 min)
## Chapter 1 · Who May Deal and User Protection (~2.9 min)
[101] Part one: who may deal in derivatives in India.
[105] Under Section forty-five V of the RBI Act, an OTC derivative is legally valid only if at least one party is an RBI-regulated entity or authorised central counterparty.
[117] You met the two camps in the futures class: market-makers quote prices and need no underlying; everyone else is a user.
[125] Credit derivatives have four groups of market-makers: scheduled commercial banks, leaving out small finance, payments, local area, and regional rural banks; standalone primary dealers; upper and middle layer NBFCs, the larger RBI-categorised non-bank lenders, including housing finance companies; and five All India Financial Institutions, EXIM Bank, NABARD, NHB, SIDBI, and NaBFID. Regulators like RBI or SEBI never make markets.
[156] December twenty twenty-three asked repeatedly who can be a market-maker in credit derivatives: the answer wanted was NABARD. A commercial bank qualifies too; a regulator never does.
[168] Every user then goes into one of two buckets, retail or non-retail, using the thresholds you just recalled.
[175] Quick check: can a non-retail company choose to be treated as retail?
[184] Yes, freely. A retail user moves up only on request, and only if the bank is satisfied with its risk management.
[193] Before any deal, a retail user must be told the mid-market mark, the fair middle price, and it goes on the confirmation.
[201] Non-retail users may also write covered options, meaning sell options backed by an underlying asset, and take customised structured products; leveraged ones, as you saw last class, are barred for all.
[215] Insurers, mutual funds, pension funds, and Alternative Investment Funds, or AIFs, deal only as far as their own sectoral regulators allow.
[225] Credit default swaps on corporate bonds are allowed too, but never for individuals, and never on a related company.
[233] Part two: protection. Every market-maker needs a Board-approved derivative policy, and a front office kept apart from the back office.
[242] Before a deal, the bank checks suitability, does the product fit the goal, and appropriateness, can this user understand and bear it.
[251] Do suitability and appropriateness checks apply to every forex forward?
[260] They don't. Plain-vanilla forex forwards and European forex options up to thirteen months are exempt.
[267] If a product is unsuitable yet the user insists, the bank must document it and escalate approval on both sides.
[275] Quick check on users and protection.
[277] First: four hundred crore net worth and nine hundred crore turnover. Retail or non-retail?
[287] Retail. It misses both tests, five hundred crore net worth and one thousand crore turnover.
[294] Second: a retail exporter books a six-month plain-vanilla dollar-rupee forward. Is the suitability check mandatory?
[305] No. Plain-vanilla forex forwards up to thirteen months are exempt.
[310] So classify the user, check that the product suits a retail user, and remember the thirteen-month exemption for plain-vanilla forex forwards and European options.
## Chapter 2 · Documents, Market Bodies, and Milestones (~2.6 min)
[320] The papers and the market bodies are next. First, though: can an individual take a credit default swap?
[330] No. Market-makers cannot offer credit default swaps, or total return swaps that pass on a bond's full return and price risk, to individuals.
[340] Part three: legal documents. To control legal risk, RBI expects standard contracts, such as the Master Agreement of ISDA, the International Swaps and Derivatives Association.
[352] The ISDA chain has three layers: the printed Master Agreement, the negotiated Schedule, and each trade's Confirmation.
[359] When the Schedule and the Confirmation clash on a specific trade, which one wins?
[368] Under Section one-b of the ISDA agreement, the Schedule beats the printed Master Agreement, and the Confirmation beats both for its own trade.
[378] Picture a lease: standard printed form, custom schedule, and a signed memo for one room's rent.
[384] That analogy stops at one trade: a Confirmation overrides the Schedule only for that specific transaction.
[392] Part four: three market bodies, FEDAI, FIMMDA, and FBIL.
[399] FEDAI, the Foreign Exchange Dealers' Association of India, set up in nineteen fifty-eight, is the self-regulatory body of India's forex market and its authorised dealers.
[410] FIMMDA, the Fixed Income Money Market and Derivatives Association of India, for bonds, money markets, and derivatives, came forty years later, in nineteen ninety-eight, never fifty-eight.
[422] A favourite trap swaps the years: FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight.
[431] FIMMDA sets market conventions for bonds and rupee derivatives, and accredits brokers in those markets.
[437] FBIL, Financial Benchmarks India Private Limited, was set up in December twenty fourteen by FIMMDA, FEDAI, and the Indian Banks' Association to run benchmarks independently.
[451] RBI regulates FBIL, and its six significant benchmarks include Overnight MIBOR, Modified MIFOR, and the dollar-rupee reference rate.
[460] Two milestones from the futures class: currency futures began on NSE on twenty-ninth August two thousand eight.
[468] Rate futures first arrived in two thousand three and came back in two thousand nine. And before all this, only forwards existed, until nineteen ninety-eight.
[478] Then came rate swaps in ninety-nine, currency options in two thousand three, and rate options in twenty seventeen.
[485] Quick check on documents and bodies.
[488] First: a swap Confirmation clashes with the ISDA Schedule. Which one governs that swap?
[498] The Confirmation. Under section one-b, it wins for its own trade.
[503] Second: which body dates from nineteen fifty-eight, and which publishes the dollar-rupee reference rate?
[513] FEDAI dates from nineteen fifty-eight, and FBIL publishes the reference rate.
[519] The Confirmation wins its trade, FEDAI is nineteen fifty-eight, FIMMDA nineteen ninety-eight, and FBIL runs the benchmarks.
## Chapter 3 · The 2025–2026 RBI Changes and FERR (~4.5 min)
[528] Now the twenty twenty-six rule changes. And which three bodies set up FBIL?
[538] FIMMDA, FEDAI, and the Indian Banks' Association. Now back to Mr. Thomas at Imran's desk.
[545] He cancelled that forward in November, and now he wants to rebook at a better rate.
[550] On tenth October twenty twenty-six, RBI barred banks from letting users rebook any cancelled rupee forex derivative, deliverable or non-deliverable.
[560] So Imran has to say no. What's still allowed is rolling a contract over on maturity.
[567] The same circular set the no-proof limit at five million dollars, not a hundred million, and added an undertaking against double hedging.
[575] Rupee non-deliverable derivative contracts, or NDDCs, which settle in dollars rather than exchanging rupees, run only through banks' units in the International Financial Services Centre, the IFSC, or standalone primary dealers.
[591] And since twelve October twenty twenty-six, non-residents may use them only for hedging.
[597] Since twenty April twenty twenty-six, banks can't do rupee forex derivatives with their own related parties.
[604] Two exceptions: cancelling or rolling over existing deals, and back-to-back deals for unrelated non-resident users.
[613] For reporting, a twenty-character Legal Entity Identifier, or LEI, is already compulsory for every non-individual's OTC deal.
[623] Banks also report these OTC deals to CCIL's trade repository, with rupee rate swaps reported within thirty minutes.
[631] The Unique Transaction Identifier, or UTI, up to fifty-two characters, is issued and takes effect on first January twenty twenty-seven.
[640] Two more changes: on nineteenth October twenty twenty-six, RBI deleted the gross PV zero one cap of zero point two five percent of net worth, which used to limit a bank's total rate-sensitivity risk on swaps.
[654] And since twenty-second September twenty twenty-six, novation, handing a deal to a new counterparty, runs market-maker to market-maker only, never between two users.
[665] It needs the remaining party's consent, the mark-to-market paid upfront, a three-way agreement, and a report to the trade repository.
[675] Now the big numerical of late twenty twenty-six: the Foreign Exchange Risk Reserve, or FERR.
[683] Since tenth October twenty twenty-six, banks keep twenty percent of the rupee notional in zero-interest cash with RBI on certain user hedges.
[693] It applies when a user buys foreign currency against rupees to hedge a current-account payment, such as an import.
[700] October's rule also had a size test: only deals above two million dollars. For deals after the third of December, that line is gone.
[710] Now the reserve applies whatever the size, except on deals with micro and small enterprises.
[717] Banks also keep it on hedges of their own balance sheet where they buy foreign currency, but not on trading positions.
[723] FERR earns no interest, sits on top of CRR, does not count as high-quality liquid assets, and is reported daily.
[733] It sits in the bank's current account with RBI from the next working day until a day after the contract ends, reported to RBI by five in the evening.
[743] A user's hedges on the capital account stay outside it, and so do the outflows that come from them, such as interest on a foreign loan or a dividend.
[752] And an exporter selling dollars is outside it altogether: the user has to be buying foreign currency.
[758] Let's work one. Ms. Kavitha, a large importer, buys three million dollars forward at eighty-six for machinery, in mid-December.
[767] She's buying dollars for a current-account import, and she isn't a small enterprise, so the reserve applies.
[774] Notional first: three million times eighty-six is twenty-five crore eighty lakh rupees.
[780] Then times twenty percent: five crore sixteen lakh rupees, held in cash with RBI.
[786] Commonest slip: still using October's two-million-dollar line. For deals after the third of December, every size counts, on the full notional.
[796] Check it another way: twenty percent of three million is six lakh dollars; times eighty-six, again five crore sixteen lakh.
[804] Your turn: an importer buys four million dollars at eighty-five fifty for a current-account import. What is the FERR reserve?
[825] Thirty-four crore twenty lakh notional, so the reserve is six crore eighty-four lakh rupees.
[831] Now one trade blotter, a desk's daily deal log, in today's exam style: sort first, then calculate. On fifteen December twenty twenty-six, South Bank's forex desk books four dollar forwards, all at eighty-six fifty.
[846] Deal A: a large manufacturer, not a small enterprise, buys one point eight million dollars for raw-material imports. Deal B: a registered micro and small enterprise buys two point four million for a machine import.
[860] Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.
[873] Step one: between the large importer, the micro and small enterprise, the exporter, and the bank's own borrowing hedge, which deals carry FERR, and on how many dollars in total?
[897] A and D, three million dollars. A is a buyer of dollars, booked after the third of December, so any size counts. B is a small enterprise, exempt. C sells dollars, outside it. D is the bank's own balance-sheet hedge, which carries it. The capital-account exclusion is for users, not for the bank's own hedges.
[919] Step two: what is the rupee FERR reserve?
[933] Three million times eighty-six fifty is twenty-five crore ninety-five lakh rupees. Twenty percent of that is five crore nineteen lakh rupees, kept from the next working day.
[944] Quick check on the twenty twenty-six rules.
[946] First: what is RBI's cap today on gross PV zero one in rupee swaps?
[956] None. RBI deleted it on nineteenth October twenty twenty-six.
[961] Second: can two group companies novate a swap directly between themselves?
[969] No. Novation moves a deal from one market-maker to another, never from user to user.
[976] So twenty twenty-six changed four things: no rebooking, five million dollars without proof, twenty percent FERR on import-side hedges of any size except MSEs, and no PV zero one cap.
## Close
[989] Five exam-style questions to close Module C. Question one: among RBI, SEBI, the insurance regulator, and NABARD, who may be a market-maker in credit derivatives?
[1005] NABARD. Regulators do not make markets.
[1009] Question two, two statements. One: a non-retail user may choose to be treated as retail. Two: a nine-month plain-vanilla dollar forward needs a full suitability check. Which is correct?
[1027] Only one. Plain-vanilla forwards and European options up to thirteen months are exempt from that check.
[1034] Question three: all of these are outside FERR except one. An exporter selling dollars forward, a hedge of interest on a foreign loan, a micro and small enterprise's import, or a large company buying one million dollars for an import on twentieth December. Which one carries FERR?
[1059] The large company's import hedge. After the third of December, every size counts.
[1064] Question four, no options: on eighteenth December, a large importer buys two point two million dollars forward at eighty-five. What is the FERR reserve, in crore?
[1088] Three point seven four crore rupees. Two point two million times eighty-five is eighteen crore seventy lakh, and twenty percent of that is three crore seventy-four lakh.
[1100] Question five, three statements. One: under the ISDA master agreement, the Schedule overrides a trade's Confirmation. Two: FIMMDA was set up in nineteen fifty-eight. Three: FBIL publishes the dollar-rupee reference rate. Which is correct?
[1125] Only three. The Confirmation wins for its own trade, and nineteen fifty-eight is FEDAI.
[1132] Two last parts, and Module C is taught. What did we cover on benchmarks and bodies, and on twenty twenty-six?
[1145] First, derivative rules: user classes, the thirteen-month exemption, ISDA precedence, and FEDAI, FIMMDA, and FBIL.
[1156] Second, the twenty twenty-six changes: no rebooking, five million dollars, FERR, related parties, novation, LEI and UTI, and no PV zero one cap.
[1168] You're now up to date on India's derivative market bodies and RBI's rules as of thirty-first December twenty twenty-six.
[1176] One practice sum before the next module: a large importer buys one point five million dollars at eighty-seven in late December. Work out whether FERR applies and how much.
[1193] Next class, we don't start anything new. We go through the whole of Module C in one sitting.
[1199] That was the last new class of treasury. Take a proper break. That FERR sum gets its answer when Module D opens.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
