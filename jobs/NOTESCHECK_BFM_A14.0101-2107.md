# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A14 · 2027-01-01 21:07 IST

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
 "id": "A14",
 "title": "Factoring, Forfaiting, Gold Card & Accounts",
 "line": "Tell factoring from forfaiting, and apply Gold Card, EEFC, and DDA rules.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Exporter’s toolkit and accounts", "arms": [ [ "Factoring", [ "Many short invoices; with or without recourse", "Exposure booked on who carries risk", "Kalyanasundaram 1988; TReDS for MSMEs" ] ], [ "Forfaiting", [ "One big medium-term deal; always without recourse", "Avalised notes; 360-day year for dollars", "EXIM Bank, AD banks; URF 800 optional" ] ], [ "Gold Card & Status", [ "Gold Card: 3y, 20% standby, clean list", "Speed: 25d fresh, 15d renewal, 7d ad hoc", "DGFT 5 stars: USD 3M to 800M" ] ], [ "EEFC & DDA", [ "EEFC: 100% credit, no interest, no loan", "Convert EEFC by next month-end (IFSC 3m)", "DDA: 3y, ₹3 cr avg, max 5 USD accounts" ] ] ] }
    }
   ]
  },
  {
   "t": "Factoring: parties & recourse",
   "at": 94,
   "b": [
    { "p": "**Factoring** means assigning receivables to a factor. Three parties: **assignor** (seller), **debtor** (buyer), and **factor**. Four services: part advance, sales ledger, collection, and (without recourse) bad-debt cover."
    },
    { "p": "Banks factor without registering under the Factoring Regulation Act. **NBFC factors** register with RBI (at least **50%** income and **50%** assets in factoring)."
    },
    { "p": "**TReDS** (Trade Receivables Discounting System) lets **MSME** sellers get **without-recourse** bids. RBI’s 1988 study group: **C. S. Kalyanasundaram**."
    },
    { "key": "Recourse follows the risk: with recourse on seller, without on buyer."
    }
   ]
  },
  {
   "t": "Factoring sum (360-day year)",
   "at": 194,
   "b": [
    { "p": "Invoices assigned: **USD 60,000**. Factor advances **80%** (USD 48,000). Fee: **0.5%** of invoices. Interest: **7%** for **90 days** on the **advance** (dollar year = **360 days**; rupee = 365)."
    },
    { "calc": { "t": "Fee (0.5% of USD 60,000) and interest (on USD 48,000)", "keys": [ "48000", "×", "0.07", "×", "90", "÷", "360", "=" ], "a": "USD 840", "note": "Fee = USD 300. Balance paid on collection: 60,000 − 48,000 − 300 − 840 = USD 10,860." }
    }
   ]
  },
  {
   "t": "Forfaiting: outright, no risk",
   "at": 318,
   "b": [
    { "p": "**Forfaiting** buys medium-term (6m to 5+ years) **avalised** (bank-guaranteed) notes **always without recourse**. Charges: non-refundable **commitment fee**, discount, documentation. **EXIM Bank** and **AD banks**; **URF 800** if contracted."
    },
    { "calc": { "t": "Discount on USD 200,000 note (180d, 6.4%, 360d year)", "keys": [ "200000", "×", "0.064", "×", "180", "÷", "360", "=" ], "a": "USD 6,400", "note": "Net: USD 193,600 (360d note: USD 12,800 off -> USD 187,200)." }
    }
   ]
  },
  {
   "t": "Factoring vs forfaiting",
   "at": 475,
   "b": [
    { "head": [ "Feature", "Factoring", "Forfaiting" ], "row": [ [ "Deals & tenure", "Many small invoices, short term", "One big deal, medium term (6m to 5y+)" ], [ "Recourse", "With, without, or limited", "Always without recourse" ], [ "Finance %", "Part paid now (e.g. 80%)", "Up to 100% of value" ], [ "Services", "Sales ledger + collection", "No ledger; avalised negotiable instrument" ] ]
    },
    { "key": "Many small is factoring, one big avalised deal is forfaiting."
    },
    { "trap": "“Forfaiting uses a 365-day year and lets the forfaiter claim back if the buyer defaults.” Wrong. Dollars use 360 days, and forfaiting is always without recourse."
    }
   ]
  },
  {
   "t": "RBI Gold Card scheme",
   "at": 524,
   "b": [
    { "p": "Banks issue **Gold Cards** to creditworthy exporters (small ones included). **Barred**: exporters on **ECGC’s Specific Approval List** or with **overdues above 10%** of last year’s turnover."
    },
    { "head": [ "Gold Card feature", "Rule" ], "row": [ [ "In-principle limit", "3 years, automatic renewal" ], [ "Standby limit", "Not less than 20% of assessed limit" ], [ "Processing speed", "25 days fresh, 15 renewal, 7 ad hoc" ], [ "Other perks", "PCFC preference; collateral/ECGC cover may be waived; normal rate cap" ] ]
    },
    { "key": "Gold Card means 3 years, 20% standby, clean ECGC and overdues."
    }
   ]
  },
  {
   "t": "DGFT status holders",
   "at": 611,
   "b": [
    { "p": "**DGFT** ranks **1 to 5 Star Export Houses** at **USD 3, 15, 50, 200, and 800 million** (micro/small firms count double for 1 Star only)."
    },
    { "p": "Perks: self-declaration clearances, no trade-policy guarantees, direct document dispatch (payment via bank), free exports up to **₹1 crore or 2%** of average exports (lower)."
    },
    { "trap": "“Status holders can still self write-off 10%.” Wrong. Old 5% / 10% slabs ended 1 Oct 2026; today ₹10 lakh per bill is self-declared, above that the bank decides."
    }
   ]
  },
  {
   "t": "EEFC and overseas accounts",
   "at": 699,
   "b": [
    { "p": "Any Indian resident may credit **100%** of eligible forex (exports, advances, fees; **not** loans, investments, or rupee ECGC claims) into an **EEFC** account."
    },
    { "p": "Pays **no interest**, backs **no loan or overdraft**, withdrawn rupees cannot return. Convert unused credits by **next month-end**."
    },
    { "p": "Foreign export accounts: repatriate by **next month-end** (**3 months** in an **IFSC** like GIFT City)."
    },
    { "key": "EEFC parks dollars, pays no interest, backs no loan."
    }
   ]
  },
  {
   "t": "Diamond Dollar Account (DDA)",
   "at": 786,
   "b": [
    { "p": "For firms dealing in rough/cut/polished diamonds or diamond and gold jewellery. Eligibility: **3-year track record** (raised from 2 years in April 2025) and **3-year average annual turnover of at least ₹3 crore**."
    },
    { "p": "Maximum **5 DDAs** in all, strictly **US dollar current accounts**: **no interest**, and the bank maintains **CRR and SLR**. Holder cannot keep other foreign-currency accounts except **EEFC**."
    },
    { "trap": "“A DDA can be held in any foreign currency and earn deposit interest.” Wrong. A DDA is strictly a non-interest-bearing US dollar current account."
    }
   ]
  },
  {
   "t": "Worked case: Surat Star Gems",
   "at": 911,
   "b": [
    { "p": "4-year diamond firm (already holds **4 DDAs**) wants **2 DDAs** (one interest-bearing) and **USD 400,000** EEFC overdraft."
    },
    { "calc": { "t": "3-year average turnover (₹ cr)", "keys": [ "2.4", "+", "3.1", "+", "3.8", "=", "÷", "3", "=" ], "a": "₹3.1 crore", "note": "Clears ₹3 crore average and 3-year record." }
    },
    { "steps": [ [ "DDAs", "Open **1 only** (max 5 total); **no interest** USD current, CRR/SLR applies." ], [ "EEFC", "Credit full **USD 400,000** (convert next month-end); **no overdraft**." ] ]
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1037,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Which 1988 RBI study group recommended factoring in India?", "Unused export money sits in a GIFT City (IFSC) bank account. Bring home within how long?", "Jeweller has 3 years’ record and ₹2.5 crore average turnover. Eligible for a DDA?", "Can an exporter on ECGC’s Specific Approval List get a Gold Card?", "USD 200,000 avalised note, 540 days, 6.4% discount (360d year). Net received by exporter?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1037,
   "b": [
    { "ask": [ "**C. S. Kalyanasundaram** study group.", "**3 months.** Accounts with banks outside IFSC get until the end of next month.", "**No.** Average annual turnover over the past 3 licensing years must be at least ₹3 crore.", "**No.** Exporters on ECGC’s Specific Approval List (or overdues > 10%) are excluded.", "**USD 180,800.** Discount = 200,000 × 0.064 × 540 ÷ 360 = USD 19,200." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1199,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Factoring exposure booked on?", "With recourse: seller; without: buyer" ], [ "Forfaiting recourse & year?", "Always without recourse; 360-day year for USD" ], [ "TReDS seller & factoring group?", "MSME sellers; C. S. Kalyanasundaram (1988)" ], [ "Gold Card tenure & standby?", "3 years; standby not less than 20%" ], [ "Gold Card processing days?", "25 fresh, 15 renewal, 7 ad hoc" ], [ "DGFT 1 to 5 Star thresholds?", "USD 3, 15, 50, 200, 800 million" ], [ "EEFC credit, interest, sweep?", "100%, no interest/loan, convert next month-end" ], [ "DDA eligibility & max accounts?", "3y, ₹3 cr avg; max 5 USD current accounts" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Two exporters walk into your branch on the same morning, both wanting their money today without carrying the buyer's risk. Today we see how they sell what they're owed.
[10] First, last class's homework. Bill selling eighty-six point two, fifty thousand dollars, thirty days at ten point nine five. The total?
[26] Forty-three lakh ten thousand, plus thirty-eight thousand seven hundred ninety. Forty-three lakh forty-eight thousand seven hundred ninety rupees.
[35] Put both exporters on the board. First, our Tiruppur exporter sells shirts every month to about twenty buyers in Europe, on ninety days.
[44] And a machine maker in Coimbatore sells one machine to Nairobi: two million dollars, paid over five years.
[51] Both want cash today, and neither wants the buyer's risk. Can they sell what they're owed?
[59] Yes. Selling receivables, the money owed to you: for many small ones, factoring. For one big deferred deal, forfaiting.
[68] Remember our export bill discounting class? The bank discounted her bill; if the buyer didn't pay, it came back to her. That's recourse.
[77] Here's your call: is forfaiting with recourse, like that bank discount, or without recourse? We'll check when we reach Coimbatore.
[89] Factoring, status holders and the Diamond Dollar Account: all asked in recent papers.
## Chapter 1 · Factoring
[94] Factoring means buying someone's receivables, the money her buyers owe her. She signs that right over to the factor. That's assignment.
[103] Three parties. The seller who's owed, the assignor. The buyer who owes, the debtor. And the factor.
[110] What does a factor do? Four things.
[115] Pays part of the invoice now. Keeps her sales ledger, the record of who owes what.
[120] Collects from the buyers. And, without recourse, protects her from bad debts.
[125] With recourse, if a buyer doesn't pay, the factor comes back to the seller. Without recourse, it can't.
[132] Banks may also offer limited recourse. And the bank books its exposure on whoever carries the risk. Hold this one line: recourse follows the risk: with recourse on seller, without on buyer.
[144] Who may factor? Banks, without registering under the Factoring Regulation Act. And NBFC factors, non-banking financial company factors, registered with RBI.
[155] An NBFC factor must earn at least half its income from factoring, and keep at least half its assets in it.
[162] Quick check: is factoring only for exporters?
[168] No. Domestic factoring is common: one Indian firm selling to another. Export factoring is one kind.
[175] For exports, two factors usually work together: the export factor here, and an import factor in the buyer's country.
[183] The invoice tells the buyer: pay the import factor. Under the twenty twenty-six rules, each bank's own policy covers export and import factoring.
[194] Now a sum on the board. This month she assigns sixty thousand dollars of invoices. The factor advances eighty per cent at once. How much?
[207] Forty-eight thousand. Now her costs. Fee: half a per cent of the invoices. Interest: seven per cent a year on the advance, for ninety days.
[217] Note: three sixty. Dollar interest counts a year as three hundred sixty days; rupees, as in our last two classes, three sixty-five.
[227] When the buyers pay, the factor keeps its advance, fee and interest. Pause if you need a moment on your calculator: what does she get then?
[248] Fee, three hundred. Interest, eight hundred forty: on the advance, forty-eight thousand, not on sixty. She gets ten thousand eight hundred sixty more.
[258] One Indian answer for small sellers: TReDS, the Trade Receivables Discounting System.
[265] The seller must be an MSME. Financiers bid, the seller picks the best bid, and it's without recourse to the seller.
[273] And the idea goes back to RBI's study group of nineteen eighty-eight, under C. S. Kalyanasundaram.
[280] That name came up in December twenty twenty-three as a direct one-liner, planted among other RBI committees. Factoring in India: Kalyanasundaram.
[290] Who carries what, tested. One. Without recourse, on whom does the bank book its exposure?
[300] The debtor, the buyer. Two, a licensing question. Must a bank register under the Factoring Act to factor?
[310] No; banks are exempt. Hold that line again: recourse follows the risk: with recourse on seller, without on buyer.
## Chapter 2 · Forfaiting
[318] Now the other tool. First: on TReDS, who must the seller be?
[327] An MSME. Now Coimbatore. Two million dollars in ten promissory notes, the buyer's written promises to pay: two hundred thousand each, every six months.
[338] Each note carries an aval: the Nairobi buyer's bank signs on the note itself, guaranteeing payment.
[345] A forfaiter buys the notes and pays now. If Nairobi never pays, can the forfaiter come back to Coimbatore?
[354] No. Remember my question at the start? Forfaiting is without recourse. The name is French, à forfait: an outright deal, no claim back.
[364] So the risks leave the exporter: the buyer, the buyer's country, the interest rate, and the currency.
[371] Usually: one big deal, about six months to five years or more, up to the full value, at a fixed rate.
[378] First note, for two hundred thousand dollars, due in one hundred eighty days. Discount six point four per cent a year, three-sixty-day year. Pause if you want a moment on your calculator: what does Coimbatore receive?
[404] Discount, six thousand four hundred. It receives a hundred ninety-three thousand six hundred dollars, today, with no risk left.
[413] Your turn. The second note, due in three hundred sixty days, same rate. Think it through; the pause button is yours.
[431] Twelve thousand eight hundred off. A hundred eighty-seven thousand two hundred dollars.
[436] Got a hundred eighty-seven thousand three hundred seventy-five? You divided by three sixty-five. Dollars use three sixty.
[443] Three charges. A commitment fee, from the promise until the notes are bought. The discount. And documentation.
[451] The deal falls through. Does Coimbatore get its commitment fee back?
[458] Usually not. The forfaiter kept money ready for it, and keeping money ready isn't free.
[464] Who forfaits in India? EXIM Bank and authorised dealer banks. The ICC's Uniform Rules for Forfaiting, URF eight hundred, apply only if the contract says so.
[475] Now the full comparison. Fill it in your head first.
[484] Factoring: many invoices, short term, with or without recourse, part paid now, services included.
[490] Forfaiting: one deal, medium term, always without recourse, up to the full value, a negotiable instrument with an aval.
[499] Factoring versus forfaiting. One. Forfaiting: with or without recourse?
[508] Without. Two, the service side. Which one gives sales-ledger management?
[516] Factoring. Write one clean rule beside it: many small is factoring, one big avalised deal is forfaiting.
## Chapter 3 · What exporters get: Gold Card, status, accounts
[524] Last, the exporter's privileges. First: the fee charged from the forfaiter's promise till the purchase?
[533] The commitment fee. Now, what does a bank give its best exporters? RBI's Gold Card scheme.
[540] Who gets one? Creditworthy exporters with a good track record, small ones included, on the bank's own criteria.
[547] Two are kept out. First, exporters on ECGC's Specific Approval List. ECGC insures export credit; this list holds exporters it covers only case by case.
[559] Second, those with overdue bills above ten per cent of last year's turnover.
[563] The limits: in principle for three years, renewed automatically. Plus a standby. How much?
[573] Not less than twenty per cent of the assessed limit, for sudden orders. Say it in one short line: Gold Card means three years, twenty per cent standby, and a clean record with ECGC and on overdues.
[586] Speed: twenty-five days for a fresh application, fifteen for renewal, seven for an ad hoc limit.
[594] And: preference for PCFC, foreign currency packing credit. Collateral, and ECGC's cover for the bank, may be waived.
[603] And the rate is no higher than the bank's normal export-credit rate.
[611] Now, status holders. The government, through DGFT, the Directorate General of Foreign Trade, recognises top exporters by their export performance.
[622] Five ranks, in million dollars: three, fifteen, fifty, two hundred, eight hundred. One Star Export House to Five Star.
[631] Their privileges include clearances on self-declaration, and no bank guarantees under trade-policy schemes.
[638] They may send documents straight to the buyer, but the money still comes through a bank.
[643] And they may export goods free, to promote sales: up to one crore rupees or two per cent of average exports, whichever is lower.
[651] Micro and small firms' exports count double, but only towards the One Star rank.
[656] In December twenty twenty-four, papers asked whether a status holder can write off ten per cent of its bills itself. Is that still the rule today?
[669] That was the old rule: ten per cent of the previous calendar year's realisations for status holders, five per cent for others.
[677] They were superseded on the first of October twenty twenty-six. Today, the bank may allow a reduction for good reasons, under its policy; the old percentages now appear only as wrong statements.
[689] And where the shipping bill is up to ten lakh rupees, the exporter's own declaration is enough, even if nothing came.
[699] Now, the Hamburg buyer pays. Must our exporter convert every dollar to rupees at once?
[708] No. She may keep it in an EEFC account, the Exchange Earners' Foreign Currency account.
[714] Any person resident in India, an individual, a firm or a company, can open one with an authorised dealer here, and credit up to one hundred per cent of eligible foreign-exchange earnings.
[728] Export proceeds, export advances, professional earnings: yes. Foreign loans or investments, and ECGC claims paid in rupees: no.
[738] Does an EEFC account earn interest, like a savings account?
[745] No. It pays no interest. And no loans against the balance. Rupees taken out can't be put back. Keep this line with you: EEFC parks dollars, pays no interest, backs no loan.
[759] And a month's credits must be converted to rupees by the last day of the next month, after approved uses and forward commitments. It is a parking place for trade money, not a permanent dollar store.
[772] She may also keep an account abroad for export money. Use it for imports, or bring it home by the end of next month.
[780] Three months, if that bank is in an International Financial Services Centre, IFSC, like GIFT City.
[786] Diamond traders have their own: the Diamond Dollar Account, for firms dealing in rough, cut or polished diamonds, or diamond and gold jewellery.
[796] To qualify: a three-year track record, and an average annual turnover of at least three crore rupees over the preceding three licensing years.
[805] Notice the word average: one slow year is fine if the three-year average reaches three crore. And the date trap: older books say a two-year track record; the foreign-exchange rules made it three years in April twenty twenty-five. Answer three; if the options offer only two, that question was set on the old rule, so pick two.
[826] A firm can hold up to five Diamond Dollar Accounts in all. Each is a US dollar current account: no interest, and the bank keeps CRR and SLR on it.
[837] A Diamond Dollar Account holder cannot maintain other foreign currency accounts, except an EEFC account.
[844] Diamond Dollar Account questions came up in June twenty twenty-five, and many times in December twenty twenty-six.
[850] Older books list more: commission to a foreign agent who found the buyer, a cap on reducing invoices, and conditions for refunds.
[863] Since October twenty twenty-six those fixed conditions are gone. The bank's own policy decides, within the new regulations.
[871] In the exam, answer by today's rule. If the options offer only the old figure, the question follows the old rule: pick it.
[879] Privileges, tested. One. The Gold Card standby limit?
[887] Not less than twenty per cent. Two, a near miss. A jeweller: three years' record, but two and a half crore turnover. Does she qualify for a Diamond Dollar Account?
[902] No; turnover must be at least three crore. Who gives what: Gold Card, the bank; status, DGFT.
[911] Now a branch case in today's style. You are at South Bank's Surat forex desk. Surat Star Gems, a four-year-old diamond exporter, wants to open two new Diamond Dollar Accounts with your bank, one of them as an interest-bearing dollar deposit, and also wants to park a four hundred thousand dollar export receipt in an EEFC account.
[933] They already hold four Diamond Dollar Accounts with another bank. Their export turnover for the last three licensing years was two point four crore, three point one crore, and three point eight crore rupees.
[945] Step one: do they pass the turnover test? Work it on your own first; the pause button is yours.
[961] Two point four, plus three point one, plus three point eight: nine point three. Divided by three: three point one crore. Above three crore, and four years clears the track record. They qualify.
[974] Step two: they already hold four Diamond Dollar Accounts elsewhere and want two more. How many can your branch actually open?
[986] Only one. Five is the limit in all, wherever the accounts are held.
[991] Step three: can your branch accept their request to keep that new Diamond Dollar Account as an interest-bearing deposit?
[1002] No. It can only be a dollar current account with no interest, and your branch keeps CRR and SLR on the balance.
[1010] Step four: on the four hundred thousand dollar export receipt, how much can go into their EEFC account, and can your branch sanction a rupee overdraft against that balance?
[1025] All four hundred thousand, one hundred per cent, with unused credits converted by the end of the next month. And no overdraft: no fund-based or non-fund-based credit against EEFC balances.
## Close
[1037] Quick mix. One. A machine sold on five-year avalised notes, no recourse wanted. Which product?
[1047] Forfaiting. Two. Twenty buyers, ninety days, someone to chase them. Which product?
[1056] Factoring. Three. An exporter on ECGC's Specific Approval List. Gold Card?
[1065] No.
[1065] Before the closing map, five past-exam questions, fresh numbers, mixed formats.
[1071] One, direct fact. Which RBI study group of nineteen eighty-eight recommended introducing factoring services in India?
[1083] The C. S. Kalyanasundaram study group.
[1085] Two, no options. An exporter's foreign currency account is with a bank in GIFT City, an IFSC. Unused export money must be used or brought home within how long?
[1101] Three months. With a bank elsewhere abroad, by the end of the next month.
[1106] Three, statement check. Consider three statements on an EEFC account. Statement one: resident individuals, firms, and companies may open one. Statement two: up to one hundred per cent of eligible foreign-exchange earnings can be credited. Statement three: the bank pays savings interest on the balance. Which statements are correct?
[1134] One and two only. An EEFC account is strictly non-interest-bearing.
[1140] Four, spot the exception. Which is not true of a Diamond Dollar Account: it is held in US dollars only; it can be opened in any foreign currency the firm earns; it pays no interest; or the bank keeps CRR and SLR on it?
[1162] Any foreign currency: not true. It is US dollars only.
[1167] Five, old rule versus new rule. Under the October twenty twenty-six export regulations, up to what amount per shipping bill can an exporter settle non-realisation on self-declaration alone, and what was the older self write-off percentage for status holders?
[1189] Ten lakh rupees per shipping bill today. The old rule: ten per cent of the previous calendar year's realisations for status holders, five for others.
[1199] Now read the toolkit back off the board. First node: factoring?
[1206] Assignor, debtor, factor; recourse follows the risk, with recourse on seller, without on buyer; banks and NBFC factors; TReDS for small sellers. Second node: forfaiting?
[1224] Many small is factoring, one big avalised deal is forfaiting; without recourse, commitment fee and discount. Third node: Gold Card?
[1238] Gold Card means three years, twenty per cent standby, clean list: not on ECGC's Specific Approval List, overdues not above ten per cent. Fourth node: status holders?
[1254] DGFT, five stars, three to eight hundred million. Fifth node: accounts?
[1263] EEFC parks dollars, pays no interest, backs no loan; Diamond Dollar Account for diamonds. That's the whole board.
[1271] Homework. A third note for two hundred thousand dollars, due in five hundred forty days, at six point four per cent: work out what Coimbatore receives.
[1281] Next class: no one bought the bill, and the buyer's country shuts its doors. Who pays then? ECGC.
[1288] That's the exporter's toolkit, complete. Look after yourselves; next time on OfficerOS, export risk and ECGC.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
