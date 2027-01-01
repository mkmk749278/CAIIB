# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A15b · 2027-01-01 21:07 IST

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
 "id": "A15b",
 "title": "ECGC bank covers, claims and EXIM Bank",
 "line": "Pick ECIB covers, track claim deadlines, and separate EXIM Bank from ECGC.",
 "video": "FA5xhJo70nA",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Bank covers and EXIM Bank", "arms": [ [ "ECIB bank covers", [ "Protects bank against exporter default", "PC before, PS after shipment", "Individual vs whole turnover" ] ], [ "Duties and clocks", [ "Advance premium, buyer limits, approvals", "Bank reports in 4m or 1m recall", "Recall before claim, claim in 6m" ] ], [ "Claims and splits", [ "Exporter waits 4m (1m insolvency)", "Subrogation and written assignment", "Expenses first, split in loss ratio" ] ], [ "EXIM Bank", [ "1981 Act, 1982 start, RBI-regulated", "LOC, buyer’s and supplier’s credit", "Lends under Finance, never insures" ] ] ] }
    }
   ]
  },
  {
   "t": "Her policy vs bank’s ECIB",
   "at": 77,
   "b": [
    { "p": "To exporters ECGC sells a **policy**. To banks it issues a **cover**, called **ECIB** (Export Credit Insurance for Banks)."
    },
    { "sides": [ [ "Exporter’s policy", "Buyer defaults", "Protects the exporter when the foreign buyer fails to pay." ], [ "Bank’s ECIB cover", "Exporter defaults", "Protects the bank against the exporter’s protracted default or insolvency." ] ]
    },
    { "p": "Covers follow the loan: **Packing Credit (PC)** before shipment, **Post-Shipment (PS)** after shipment. Banks pick **individual** accounts or **whole turnover** (usually 50+ accounts, higher cover, lower premium)."
    },
    { "key": "Her policy covers her buyer’s default, ECIB covers her own default."
    }
   ]
  },
  {
   "t": "ECIB cover percentages",
   "at": 156,
   "b": [
    { "head": [ "ECIB cover", "Share paid by ECGC" ], "row": [ [ "Individual PC", "66.67% (two-thirds)" ], [ "Individual PS (with WT policy, non-associate)", "75%" ], [ "Individual PS (no policy, non-associate)", "60% (0% on associate buyer)" ], [ "Whole-turnover PC", "50% to 75% (claims-linked)" ], [ "Whole-turnover PS", "50% to 95% (claims-linked)" ], [ "Whole-turnover eligible small exporters", "90%" ] ]
    },
    { "trap": "“All ECIB covers pay 75%.” Wrong. Check two things first: before or after shipment, and individual or whole turnover."
    }
   ]
  },
  {
   "t": "ECIB premium and other covers",
   "at": 231,
   "b": [
    { "p": "Premium is in **paise per ₹100 per month** on the highest amount outstanding that month. Individual PC rate: **12 paise** (₹0.12)."
    },
    { "calc": { "t": "Highest PC ₹50,00,000 at 12 paise", "keys": [ "5000000", "÷", "100", "×", "0.12", "=" ], "a": "₹6,000", "note": "Convert paise to rupees first; typing 12 gives ₹6,00,000." }
    },
    { "head": [ "Other ECIB cover", "What it protects (up to 75%)" ], "row": [ [ "Surety cover", "Bank guarantees like bid and performance bonds (old: export performance guarantee)" ], [ "Export Finance (EF) cover", "Advances against export incentives like duty drawback" ], [ "Buyer’s credit cover", "Bank lending directly to a foreign buyer" ] ]
    }
   ]
  },
  {
   "t": "Duties before a claim sticks",
   "at": 340,
   "b": [
    { "sides": [ [ "Exporter’s duties", "Monthly by 15th", "Pay advance premium deposit, hold buyer credit limit, get prior approval to extend due date or switch DP (Documents Against Payment) to DA (Documents Against Acceptance), declare shipments and 30-day overdues." ], [ "Bank’s duties", "10th or month-end", "Declare advances with premium by 10th (individual) or end of next month (WT). Get prior approval for PC over 360 days, compromise, restructuring, or sale to an ARC (Asset Reconstruction Company)." ] ]
    },
    { "trap": "“File the claim first and finish approvals later.” Wrong. A late report, missing recall, or unapproved compromise lets ECGC refuse the claim."
    }
   ]
  },
  {
   "t": "Two four-month clocks",
   "at": 416,
   "b": [
    { "sides": [ [ "Bank’s ECIB clock", "A deadline", "Report default within **4 months** of due date or **1 month** of recall (earlier). Recall whole loan first. File claim within **6 months** of Report of Default." ], [ "Exporter’s policy clock", "A waiting period", "Wait **4 months** after due date (protracted default) or event (war). For buyer insolvency, **1 month** after debt is admitted." ] ]
    },
    { "key": "Report in 4 months, or 1 month after recall, whichever is earlier; recall before claim; claim in 6."
    },
    { "trap": "“Both four-month rules are waiting periods.” Wrong. For the bank it is a strict reporting deadline; for the exporter it is a waiting period."
    }
   ]
  },
  {
   "t": "Subrogation, assignment, splits",
   "at": 502,
   "b": [
    { "p": "After paying, ECGC steps into the insured’s shoes (**subrogation**). An exporter may **assign** policy proceeds to her bank only with ECGC’s prior written approval; it still covers her buyer, not her loan."
    },
    { "key": "Expenses come off first, net recovery splits in the loss ratio."
    },
    { "calc": { "t": "USD 20,000 recovered (90/10 policy)", "keys": [ "20000", "×", "0.90", "=" ], "a": "USD 18,000", "note": "ECGC gets USD 18,000; exporter keeps USD 2,000." }
    },
    { "calc": { "t": "Individual PC loss ₹30 lakh (2/3)", "keys": [ "30", "×", "2", "÷", "3", "=" ], "a": "₹20 lakh", "note": "₹22.5 lakh would wrongly use the 75% PS rate." }
    }
   ]
  },
  {
   "t": "ECGC vs EXIM Bank",
   "at": 646,
   "b": [
    { "p": "**EXIM Bank** (Export-Import Bank of India) was set up by an **Act of 1981** (in force Jan 1982, operations March 1982, HQ Mumbai). It finances both **exports and imports** and co-ordinates trade finance."
    },
    { "sides": [ [ "ECGC (1957)", "Insures under Commerce", "Government-owned company, Ministry of Commerce, registered with IRDAI." ], [ "EXIM Bank (1981 Act)", "Lends under Finance", "Statutory corporation (not a commercial bank), Ministry of Finance, regulated by RBI like NABARD and SIDBI." ] ]
    },
    { "key": "ECGC insures under Commerce, EXIM lends under Finance."
    },
    { "trap": "“EXIM Bank started in 1957.” Wrong. 1957 is ECGC’s founding year; EXIM Bank came from the 1981 Act."
    }
   ]
  },
  {
   "t": "EXIM Bank lending tools",
   "at": 731,
   "b": [
    { "head": [ "Facility", "Who borrows and how it works" ], "row": [ [ "Lines of Credit (LOC)", "Foreign government or bank; GoI IDEAS (Indian Development and Economic Assistance Scheme) needs at least 75% Indian sourcing" ], [ "Buyer’s credit", "Foreign buyer borrows from EXIM Bank; Indian exporter gets cash without recourse" ], [ "NEIA buyer’s credit", "Big project loans to foreign governments backed by National Export Insurance Account (run by ECGC)" ], [ "Supplier’s credit", "Indian exporter gives buyer time to pay, then raises finance against the receivable" ] ]
    },
    { "trap": "“Import buyer’s credit and EXIM buyer’s credit are the same.” Wrong. Opposite direction: EXIM lends to a foreign buyer, not an Indian importer."
    }
   ]
  },
  {
   "t": "EXIM domestic schemes & limits",
   "at": 823,
   "b": [
    { "p": "At home, EXIM gives packing and post-shipment credit, export-unit term loans, overseas JV loans, **Ubharte Sitaare** (promising small firms: funding plus handholding), and **Export Vendor Development Lending Programme** (rupee loans to build vendors)."
    },
    { "p": "It also refinances banks, gives **guarantees**, opens LCs, runs trade research and marketing advisory, holds the statutory **Export Development Fund** (GoI prior approval), and ran the World Bank-funded **Export Marketing Fund (EMF)**."
    },
    { "head": [ "EXIM Bank cannot do", "Reason" ], "row": [ [ "Export credit insurance", "That is ECGC’s job" ], [ "Savings / current accounts", "Deposits only for 12 months or more" ], [ "Loans against own bonds", "Barred by the EXIM Bank Act" ] ]
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 943,
   "b": [
    { "p": "Pune exporter wins a **₹40 crore** machinery order from a foreign utility. South Bank gives an ₹18 crore Individual PC limit (October highest outstanding: ₹15 crore)."
    },
    { "steps": [ [ "NEIA buyer’s credit (85%)", "40 × 85 ÷ 100 = **₹34 crore** lent to the foreign utility; exporter paid cash without recourse." ], [ "IDEAS LOC (75% Indian)", "40 × 75 ÷ 100 = **₹30 crore** minimum Indian sourcing." ], [ "Oct PC premium (12p)", "₹15,00,00,000 ÷ 100 × 0.12 = **₹1,80,000** (on ₹15 crore highest outstanding, not ₹18 crore limit)." ], [ "PC default ₹12 crore", "ECGC pays 2/3 = **₹8 crore**; bank bears ₹4 crore." ], [ "Recovery ₹3 cr (₹0.3 cr cost)", "Net ₹2.7 crore × 2 ÷ 3 = **₹1.8 crore** to ECGC; ₹0.9 crore to bank." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1163,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Packing credit falls due on 10 June; the bank recalls it on 20 August. What is the last date to file the Report of Default?", "South Bank holds Individual PS cover (exporter has WT policy, non-associate buyer). After claim, ₹8 lakh is recovered with no expenses. What is ECGC’s share?", "The Standard Policy paid 90% of a USD 40,000 loss. Later USD 10,000 is recovered with no expenses. How much goes to ECGC?", "An Indian pump maker gives a Kenyan buyer 2 years to pay on supplier’s credit. Who extends credit, and to whom?", "Which facility can EXIM Bank give: guarantees, or export credit insurance?", "A bank issues a performance bond for an exporter. Which ECIB cover protects it?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1163,
   "b": [
    { "ask": [ "**20 September.** One month after recall (20 Sept) is earlier than four months after due date (10 Oct).", "**₹6 lakh.** Cover is 75%, so recovery splits 75%: 8 × 75 ÷ 100 = 6 lakh.", "**USD 9,000.** Net recovery splits in the 90/10 loss ratio: 10,000 × 0.90 = 9,000.", "**Indian supplier to Kenyan buyer.** In supplier’s credit the exporter extends credit; in buyer’s credit a bank lends to the buyer.", "**Guarantees.** The Act permits guarantees; export credit insurance belongs only to ECGC.", "**Surety cover.** Once called export performance guarantee, it covers bid and performance bonds up to 75%." ]
    },
    { "p": "Got one wrong? Go back to that page, not to the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1329,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Exporter policy vs ECIB?", "Policy: buyer defaults. ECIB: exporter defaults" ], [ "Individual PC and PS rates?", "PC 66.67%; PS 75% (with WT) or 60%" ], [ "Individual PC premium?", "12 paise per ₹100/month on highest balance" ], [ "Bank’s claim clock?", "Report 4m or 1m recall; recall; claim 6m" ], [ "Recovery sharing rule?", "Expenses off first, split in loss ratio" ], [ "ECGC vs EXIM ministries?", "ECGC: Commerce (IRDAI). EXIM: Finance (RBI)" ], [ "EXIM Bank Act & start?", "1981 Act, Jan 1982 in force, March 1982 ops" ], [ "IDEAS minimum Indian share?", "At least 75%" ], [ "EXIM deposit minimum term?", "12 months or more (no savings/current)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Your branch just sanctioned fifty lakh rupees of packing credit to our Tiruppur exporter, and today we sit on the bank's side of the desk to ask who protects the lender.
[11] First, last class's homework. A fifty thousand dollar loss under the Specific Shipment Policy. What does ECGC pay?
[25] Eighty per cent: forty thousand dollars. She bears ten thousand.
[29] One from two classes back. In factoring with recourse, who keeps the risk of a buyer not paying?
[39] The seller. The factor can come back to her.
[42] Our Tiruppur exporter again. Her bank gave her a packing credit of fifty lakh rupees to make the shirts.
[48] Last class, her ECGC policy protected her if the buyer didn't pay. Now your branch asks who covers the loan if she doesn't repay.
[57] Her policy, or nobody, leaving the bank alone? Keep your answer.
[66] ECGC came up in four of the last seven exams. EXIM Bank drew four to five questions in one June twenty twenty-six shift, and came back in December twenty twenty-six.
## Chapter 1 · ECGC's covers for banks
[77] Her policy pays when the buyer abroad fails. But who is the bank's borrower?
[85] The exporter herself. So the bank needs its own insurance, against her failing. ECGC calls it ECIB: export credit insurance for banks.
[97] Two words for that failing. Protracted default: she just doesn't repay by the due date. Insolvency: she goes bankrupt.
[105] Does the bank's cover pay when the buyer abroad fails?
[111] No. Hold this one line: her policy covers her buyer's default, ECIB covers her own default.
[119] And the word, from last class. To an exporter, ECGC sells a policy. To a bank?
[129] A cover. And the covers follow the loan. Before shipment, packing credit covers, PC. After shipment, post-shipment covers, PS.
[139] Then a choice. The bank covers all its export accounts in one go: whole turnover. Or it picks accounts one by one: individual.
[147] Whole turnover suits a big exporting bank, generally fifty accounts or more. Because it covers everything, cover is higher and premium lower.
[156] How much does a cover pay? Take a guess for the individual packing credit cover.
[165] Two-thirds. Sixty-six and two-thirds per cent.
[168] Individual post-shipment: seventy-five per cent, if she holds her own whole-turnover policy and the buyer isn't her associate. Otherwise sixty per cent, and nothing at all on an associate buyer if she has no policy.
[182] Whole-turnover covers move in a band, set by the bank's own claims record: before shipment, fifty to seventy-five per cent; after shipment, fifty to ninety-five.
[190] And for eligible small exporters' accounts, whole turnover now offers ninety per cent, so banks can lend to them cheaper.
[197] So when a question says ECIB pays, ask: which cover, which account? Two-thirds, seventy-five and ninety each belong to one.
[207] Watch how the exam frames this. It mixes sixty-six and two-thirds, seventy-five and ninety per cent across covers, or slips in an old name like export performance guarantee where today's name is surety cover.
[221] So check two things first: whether the advance is before or after shipment, and whether the cover is for one exporter or the bank's whole turnover.
[231] Premium is in paise per hundred rupees per month. Individual packing credit: twelve paise, on the highest amount outstanding that month.
[239] Quick sum on the board. Her highest packing credit this month: fifty lakh rupees. The premium at twelve paise per hundred?
[255] Twelve paise is point one two rupees. So, fifty lakh divided by a hundred, times point one two: six thousand rupees.
[263] Got six lakh? You typed twelve, not point one two. Paise first become rupees.
[269] Three more names. Surety cover, once called export performance cover, protects the bank's guarantees for exporters: bid bonds, performance bonds.
[279] Export finance cover: advances against export incentives, like duty drawback. These two pay up to seventy-five per cent.
[286] And buyer's credit cover. Here the bank lends to a buyer abroad. Same rule: the cover is against its own borrower, now the foreign buyer.
[296] Old books say export performance guarantee, export finance guarantee. Today: surety cover, EF cover. Answer with today's names; old ones only if nothing else fits.
[308] Whose default, tested. One. ECIB protects the bank against whose default?
[317] The exporter-borrower's. Two, two exporters, two numbers. Individual post-shipment cover: why seventy-five per cent for one, sixty for another?
[331] She holds her own whole-turnover policy; the other doesn't. Keep that line close: her policy covers her buyer, ECIB covers her.
## Chapter 2 · Duties and claims
[340] Now the paperwork that makes a claim stick. First: the individual packing credit cover pays what share?
[350] Two-thirds. Now, cover isn't automatic. Both sides have duties. The exporter's first.
[356] Her premium is paid in advance, on her projected exports, into a deposit. A shipment with no premium behind it is not insured.
[365] Each buyer needs a credit limit from ECGC. Commercial risk on that buyer is covered only up to that limit.
[372] Want to give a buyer more time, or switch from DP, documents against payment, to DA, documents against acceptance? Ask ECGC first. Without prior approval, that bill isn't covered.
[386] Every month, by the fifteenth, she declares her shipments, and her bills thirty days overdue.
[392] Her bank declares its advances monthly too, with premium: by the tenth for individual covers, by the end of the next month for whole turnover.
[400] Before some steps, the bank needs ECGC's approval: packing credit beyond three hundred sixty days, a compromise, restructuring, or a sale to an ARC, an Asset Reconstruction Company.
[416] Now the bank's clock. Her packing credit falls due, and she doesn't pay. When must the bank report the default?
[428] Within four months of the due date, or within one month of recalling the advance, whichever is earlier.
[434] Then it recalls the whole loan before claiming, and files its claim within six months of the Report of Default. Write one clean rule beside it: report in four months, or one month after recall, whichever is earlier; recall before claim; claim in six.
[451] Claim first, paperwork later. Is that safe?
[458] No. A late report, no recall, or a compromise without approval, and ECGC can refuse the claim. Duties come before money.
[467] The exporter's claim has its own clock. When the buyer simply doesn't pay, ECGC waits four months after the due date.
[475] If the buyer goes insolvent, it can be sooner: one month after the debt is admitted. For a war, four months after the event.
[483] Two "four months", so don't mix them. The bank must report within four months: a deadline. Her claim waits four months: a waiting period.
[493] A trap swaps these two four-month clocks. Another forgets that recovery expenses come off first, before any recovery is shared with ECGC.
[502] After paying, ECGC steps into the insured's shoes. When it asks, she assigns it her rights, bills and securities. That's subrogation, from JAIIB insurance.
[514] Now, money after a claim. On her eighty thousand dollar loss, ECGC paid seventy-two thousand.
[521] Later, twenty thousand dollars is recovered from Country Z. Whose is it?
[530] Shared, in the same ratio as the loss: ninety-ten. ECGC gets eighteen thousand. She keeps two thousand. Say it in one short line: expenses come off first, net recovery splits in the loss ratio.
[544] Your turn, the bank's side. Packing credit loss, thirty lakh rupees, under the individual cover. What does ECGC pay?
[562] Twenty lakh rupees. Thirty lakh, times two, divided by three.
[563] Did you get twenty-two and a half lakh? That's seventy-five per cent: the post-shipment figure.
[568] One more idea. Can she hand her policy to her bank, so the bank gets her claim money?
[576] Yes, but only with ECGC's prior written approval. That's assignment. It's still her policy on her buyer, not the bank's own cover.
[586] Deadlines, tested. One. The exporter's monthly declaration: by which date?
[594] The fifteenth. Two, two dates in play. Packing credit due on the first of March; the bank recalls it on the tenth of April. Report by when?
[608] By the tenth of May. One month after recall comes before four months after the due date, the first of July.
[615] Remember the short rule: report in four months, or one month after recall, whichever is earlier; recall before claim; claim in six. And recoveries are shared.
## Chapter 3 · EXIM Bank
[627] Now the bank behind our exports. First: how are recoveries after a claim shared?
[635] Expenses come off first, net recovery splits in the loss ratio. Now, insurance is one leg. Who lends for exports where ordinary banks hesitate? EXIM Bank.
[646] The Export-Import Bank of India. Set up by its own Act of nineteen eighty-one, in force from January nineteen eighty-two, with operations starting that March, head office Mumbai.
[657] Fully owned by the Government of India. Not a company, not a commercial bank: a statutory corporation.
[664] RBI regulates it as an all-India financial institution, like NABARD and SIDBI.
[669] Keep this line with you: ECGC insures under Commerce, EXIM lends under Finance. ECGC is a Government-owned company, registered with IRDAI as an insurer, under the Ministry of Commerce. EXIM Bank is a statutory corporation under the Ministry of Finance, regulated by RBI.
[687] July twenty twenty-four asked exactly this: which authority governs ECGC.
[693] And the founding-year trap. ECGC began in nineteen fifty-seven, to insure export credit. EXIM Bank came from the nineteen eighty-one Act and started work in nineteen eighty-two, to lend.
[707] So nineteen fifty-seven with export credit insurance points to ECGC, never EXIM Bank.
[714] EXIM Bank only finances exports? Look at its name again.
[722] Export and import. The Act lets it finance imports too, and makes it the principal body co-ordinating export-import finance.
[731] What does it do? Its biggest tool: lines of credit. It lends to a foreign government or bank, so buyers there can import Indian goods.
[741] Many are Government of India lines, under the Indian Development and Economic Assistance Scheme, IDEAS. At least seventy-five per cent of the value must come from India.
[751] Next, buyer's credit: a loan to one overseas buyer, so he pays our exporter in cash, with no recourse to her.
[760] Careful. This isn't the import buyer's credit from our imports class, where an Indian importer borrows abroad. Same name, opposite direction.
[770] And a second pair the examiner likes to swap: buyer's credit and supplier's credit. Always ask who gives the credit, and to whom.
[778] In buyer's credit, EXIM Bank lends to the overseas buyer, and our exporter is paid in cash. In supplier's credit, the Indian exporter, the supplier, extends the credit himself: the overseas buyer gets time to pay, and the exporter may then raise finance from his bank or EXIM Bank against that deferred receivable.
[800] So the credit goes to the overseas buyer either way. What changes is who extends it: a bank in buyer's credit, the supplier in supplier's credit.
[810] For big projects, EXIM Bank gives buyer's credit to foreign governments, backed by the National Export Insurance Account, NEIA, run by ECGC.
[823] At home, it gives exporters packing and post-shipment credit, term loans to export units, and loans to invest in joint ventures abroad.
[832] And for small firms with promise, a programme called Ubharte Sitaare: money plus handholding.
[838] Recalls from July twenty twenty-four name one more scheme: rupee loans to exporters for building up their vendors, called the Export Vendor Development Lending Programme. If that name comes up, the answer is EXIM Bank.
[852] The Act also lets it refinance banks, give guarantees, open LCs, and run research on trade. Its site adds marketing advisory services for exporters.
[863] And it keeps an Export Development Fund, for loans banks wouldn't ordinarily give, each with the Government's prior approval.
[871] Don't mix that fund with the older Export Marketing Fund, EMF, which the World Bank funded and EXIM Bank ran to help exporters open markets abroad.
[882] An exam trap: which facility can't EXIM Bank give: guarantees, or export credit insurance?
[892] Guarantees, it gives: the Act says so. Export credit insurance, it can't: that's ECGC's job.
[900] And two limits in its Act. Deposits only for twelve months or more, no savings or current accounts. And no loans against its own bonds.
[909] EXIM Bank, tested. One. Its Act is of which year?
[917] Nineteen eighty-one, in force from January eighty-two; work started that March. Two, follow the loan. Under a line of credit, whom does it lend to?
[931] The foreign side: a government or bank abroad. Our exporter simply gets paid. Back to that one line: ECGC insures under Commerce, EXIM lends under Finance.
[943] Now a case in today's style. A Pune engineering exporter, banking with South Bank, wins a forty crore rupee machinery contract from a foreign government utility, on deferred payment.
[954] First, EXIM Bank steps in with buyer's credit under NEIA, at the usual ceiling of eighty-five per cent of the contract value. Who is EXIM Bank's borrower, and how much is the loan? Your calculator, your pace; pause whenever you need to.
[980] Eighty-five per cent of forty crore: forty, times eighty-five, divided by a hundred, thirty-four crore rupees. The foreign government utility is the borrower, and our Pune exporter is paid in cash, without recourse.
[994] Second, suppose the same contract came under a Government of India line of credit, under the scheme called IDEAS. What is the least value that must be sourced from India?
[1010] At least seventy-five per cent: forty, times seventy-five, divided by a hundred, thirty crore rupees.
[1017] Third, back to South Bank before shipment. It gives the exporter an eighteen crore rupee packing credit limit under the Individual Packing Credit cover. In October, the highest amount outstanding on any day is fifteen crore. What is the bank's October premium, at twelve paise per hundred rupees?
[1047] Fifteen crore is fifteen followed by seven zeros. Divide by a hundred, times zero point one two: one lakh eighty thousand rupees. The fifteen crore highest outstanding, not the eighteen crore limit.
[1060] Fourth, the exporter defaults, and the eligible packing credit loss is twelve crore. What does ECGC pay?
[1074] Two-thirds of twelve: eight crore rupees. South Bank bears four crore.
[1079] Finally, South Bank later recovers three crore, after spending thirty lakh on recovery. How much of that goes to ECGC?
[1097] Expenses come off first: three minus zero point three, two point seven crore. Two-thirds of that, one point eight crore, goes to ECGC, and zero point nine crore stays with South Bank.
## Close
[1110] Back to the bank manager. If she doesn't repay the packing credit, who covers it?
[1119] ECGC, under the bank's own ECIB cover, not her policy. Two-thirds, with the individual packing credit cover.
[1127] Quick mix. One. A bank's guarantee for an exporter's performance bond: which ECIB cover?
[1137] Surety cover. Two. Under her policy, the buyer simply doesn't pay. When is her claim payable?
[1147] Four months after the due date. Three. Lines of credit to foreign governments: ECGC or EXIM Bank?
[1157] EXIM Bank. Before we map the whole class, a past-exam round of six, in exam-hall rhythm.
[1163] One. The World Bank-funded Export Marketing Fund, EMF: under which Indian institution did it operate?
[1174] EXIM Bank: June twenty twenty-six asked exactly this. And it is not the same as the Export Development Fund in EXIM Bank's Act.
[1183] Two, a statement check on EXIM Bank. One: it gives lines of credit to foreign governments and institutions abroad. Two: it gives marketing advisory and trade research. Three: it sells export credit insurance policies to Indian exporters. Which hold true?
[1205] One and two only. Export credit insurance belongs to ECGC.
[1209] Three, a not-true question. Which is not true? A: ECGC is under the Ministry of Commerce and registered with IRDAI. B: EXIM Bank came from a nineteen eighty-one Act and is regulated by RBI. C: EXIM Bank takes savings accounts and six-month deposits from exporters. D: ECGC began in nineteen fifty-seven, before EXIM Bank.
[1239] C. EXIM Bank takes deposits only for twelve months or more, and has no savings or current accounts.
[1246] Four, spot the parties. An Indian pump maker gives a Kenyan buyer two years to pay, on supplier's credit. To whom is the credit extended, and by whom?
[1260] To the Kenyan buyer, by the Indian supplier. In buyer's credit, a bank lends to the buyer instead. A question like this came up in December twenty twenty-five.
[1269] Five, no options. South Bank holds an Individual Post-shipment cover on an exporter who has her own whole-turnover ECGC policy, and the buyer is not an associate. After the claim, eight lakh rupees is recovered, with no expenses. Work out ECGC's share, in lakh.
[1293] Six lakh. The cover here is seventy-five per cent, so recoveries are shared the same way: eight times seventy-five, divided by a hundred, six lakh.
[1304] Six, no options. A packing credit falls due on ten June, and the bank recalls the advance on twenty August. What is the last date to file the Report of Default?
[1322] Twenty September. One month from the recall comes before four months from the due date, which is ten October.
[1329] Now read the whole board back from memory. First node: bank covers?
[1339] Her policy covers her buyer, ECIB covers her; PC and PS; whole turnover or individual; two-thirds, seventy-five, ninety. Second node: duties?
[1355] Premium in advance, credit limits, approval before extensions, monthly declarations. Third node: claims?
[1367] Report in four months, or one month after recall; recall before claim; claim in six; expenses come off first, net recovery splits in the loss ratio. Fourth node: EXIM Bank?
[1385] ECGC insures under Commerce, EXIM lends under Finance; Act of nineteen eighty-one, RBI-regulated; lines of credit, buyer's credit, Ubharte Sitaare. That's the whole board.
[1398] You can now name the bank's covers, the duties, both clocks, and what EXIM Bank does, and doesn't.
[1405] Homework. The standard policy paid ninety per cent of a forty thousand dollar loss, and later ten thousand is recovered: work out how much goes to ECGC.
[1416] Next class, money goes the other way: a mother in Coimbatore wants to send money to her son abroad, and we see how much she can send.
[1424] That's the lender's safety net, and the bank behind our exports. Sleep well; trade finance is behind you, and OfficerOS turns to remittances next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
