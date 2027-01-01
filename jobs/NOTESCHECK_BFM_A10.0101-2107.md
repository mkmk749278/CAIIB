# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A10 · 2027-01-01 21:07 IST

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
 "id": "A10",
 "title": "LC Case Study, Solved with a Checklist",
 "line": "Use a five-item checklist to solve any LC or standby case.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "LC case: checklist first", "arms": [ [ "Five-item checklist", [ "Is UCP 600 applied?", "Name every bank and its job", "Payment mode, three dates, what is asked" ] ], [ "Dates and papers", [ "21 calendar days or expiry, whichever earlier", "5 banking days after presentation", "Insurance dated on or before shipment" ] ], [ "Disputes and loss", [ "Only a court order stops payment", "Waiver request never stops the clock", "Pay on bad paper, carry the loss" ] ], [ "Two key variants", [ "Transferable LC: once only", "Standby under ISP 98: statement suffices", "ISP 98: 3 safe, over 7 late, 30 days" ] ] ] }
    }
   ]
  },
  {
   "t": "Five checks before options",
   "at": 107,
   "b": [
    { "p": "Before reading options, run a five-item checklist on every Letter of Credit (LC) case."
    },
    { "steps": [ [ "1. Rules", "Is the LC subject to UCP 600?" ], [ "2. Banks", "Name applicant, beneficiary, and every bank’s job." ], [ "3. Payment", "How is it paid, such as by negotiation?" ], [ "4. Dates", "Latest shipment, expiry, and shipment plus 21 days." ], [ "5. Question", "Check what is actually asked." ] ]
    },
    { "key": "Checklist first, options second."
    }
   ]
  },
  {
   "t": "Who does what in an LC",
   "at": 115,
   "b": [
    { "head": [ "Party", "Job in the LC" ], "row": [ [ "Applicant", "Buyer who opens the LC (Anand)" ], [ "Beneficiary", "Seller who gets paid (Mei)" ], [ "Issuing bank", "Buyer’s bank; honours complying papers" ], [ "Advising bank", "Forwards LC, checks apparent authenticity; no duty to pay" ], [ "Confirming bank", "Adds its own guarantee on complying papers" ], [ "Negotiating bank", "Buys seller’s documents and pays early" ] ]
    },
    { "trap": "“The overseas exporter is the applicant, and the advising bank guarantees payment.” Wrong. The importer is the applicant, and an advising bank has no obligation to pay."
    }
   ]
  },
  {
   "t": "Two ceilings on presentation",
   "at": 221,
   "b": [
    { "p": "Present within **21 calendar days** of shipment or by **expiry**, whichever is earlier. Presentation to the nominated bank counts."
    },
    { "sides": [ [ "Ordinary closure", "Next banking day", "UCP 600 shifts expiry." ], [ "Force majeure", "No extension", "UCP 600 gives none." ] ]
    },
    { "trap": "“21 days beats expiry.” Wrong. Ship 1 June, expiry 15 June: 18 June is refused even inside 21 days."
    }
   ]
  },
  {
   "t": "Goods trouble vs bad paper",
   "at": 332,
   "b": [
    { "p": "Anand says his lathe is a cheaper model. Must his bank stop payment? **No.** Banks deal in **documents, not goods**."
    },
    { "sides": [ [ "Goods complaint", "Bank pays", "Only a court order for established fraud or a sanction stops it." ], [ "Bad paper", "Bank refuses", "Insurance dated after shipment, with no cover from shipment, fails." ] ]
    },
    { "key": "Bank decides on paper; buyer argues on goods."
    }
   ]
  },
  {
   "t": "Five banking days and waivers",
   "at": 364,
   "b": [
    { "p": "The bank gets **five banking days** after presentation (excluding closed days) to decide."
    },
    { "p": "It may ask the buyer to **waive** (accept) a defect, but the **bank** decides. Send **one refusal notice** listing every defect and if papers are **held pending waiver**."
    },
    { "p": "Miss day five and the bank must pay. No second notice can add defects."
    },
    { "trap": "“Asking for a waiver pauses the five-day clock.” Wrong. The clock never stops while waiting for the buyer."
    }
   ]
  },
  {
   "t": "Who bears the loss?",
   "at": 461,
   "b": [
    { "p": "Singapore missed the bad insurance date and paid Mei. Chennai refuses to pay, so **Singapore** bears the loss."
    },
    { "head": [ "Situation", "Who carries the loss?" ], "row": [ [ "Paid on bad paper", "Paying bank; issuer pays only complying papers" ], [ "Confirmed, complying, issuer fails", "Confirming bank (without recourse)" ], [ "Unconfirmed negotiation, unpaid", "Seller (bank usually keeps recourse)" ] ]
    },
    { "p": "Recovery from the seller needs payment **with recourse** (right to recover), **under reserve**, or a **written indemnity**. When papers comply, the issuer relies on margin, limit, and bill of lading to its order."
    },
    { "key": "Pay on bad paper, carry the loss."
    }
   ]
  },
  {
   "t": "Worked case: two shipments",
   "at": 572,
   "b": [
    { "p": "South Bank, Pune issues a **USD 120,000** LC (UCP 600, CIF, partial shipments allowed, **110%** insurance). Latest shipment 20 Aug; expiry **4 Sep**."
    },
    { "calc": { "t": "Minimum insurance on Shipment 1 (USD 50,000)", "keys": [ "50000", "×", "1.1", "=" ], "a": "USD 55,000", "note": "Policy is USD 56,000, dated 3 Aug (before 4 Aug shipment): passes." }
    },
    { "calc": { "t": "Balance left for Shipment 2", "keys": [ "120000", "−", "50000", "=" ], "a": "USD 70,000" }
    }
   ]
  },
  {
   "t": "Worked case: both deadlines",
   "at": 679,
   "b": [
    { "p": "Bank closes weekends. Check each shipment against **21 days** and **4 Sep** expiry."
    },
    { "steps": [ [ "Ship 1", "Shipped 4 Aug (limit 25 Aug). Presented 24 Aug to nominated bank: **Honour**." ], [ "Ship 2", "Shipped 19 Aug (limit 9 Sep). Presented 7 Sep, past 4 Sep expiry: **Refuse**." ], [ "Notice", "5 banking days after Mon 7 Sep (8 to 11, 14): **Mon 14 Sep**." ] ]
    },
    { "key": "Each shipment runs its own clock, shares one expiry."
    }
   ]
  },
  {
   "t": "Transferable LC: once only",
   "at": 820,
   "b": [
    { "p": "A Mumbai trader holds a **USD 100,000** transferable LC, partial shipments allowed. He transfers USD 40,000 to a Surat mill and USD 45,000 to a Ludhiana mill."
    },
    { "p": "Both transfers are allowed because **partial drawings or shipments are allowed**, and his bank agrees to transfer."
    },
    { "p": "Can the Ludhiana mill transfer its part to its cotton supplier? **No.** A credit can be transferred **only once**."
    },
    { "key": "Second beneficiaries are the end of the line, though a part may go back to the first beneficiary."
    }
   ]
  },
  {
   "t": "Standby LC under ISP 98",
   "at": 862,
   "b": [
    { "p": "A standby LC under **ISP 98** (International Standby Practices) is documentary and independent. A **signed, dated statement of default** is enough; the bank does not investigate."
    },
    { "head": [ "Rule", "UCP 600", "ISP 98" ], "row": [ [ "Time to refuse", "Hard 5 banking days", "3 business days always safe; over 7 always too late" ], [ "Closed on expiry", "Next banking day", "30 calendar days after reopening (unless stated otherwise)" ] ]
    },
    { "trap": "“A standby gives only the next banking day on closure, or a hard 5-day limit.” Wrong. ISP 98 gives neither."
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1019,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "German exporter gets an LC forwarded by Frankfurt bank. Is the exporter the applicant? Must Frankfurt pay?", "Shipped 10 Oct, LC expires 28 Oct. Last date to present complying papers?", "Bad papers arrive Tue 3 Nov (weekends off). Waiver asked 5 Nov, no reply. Last refusal date?", "ISP 98 standby expires on a closed Friday. How many days after reopening to present?", "21 days ended 2 Jun, expiry is 15 Jun. Can seller send a corrected insurance policy on 4 Jun?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1019,
   "b": [
    { "ask": [ "**No and no.** Exporter is beneficiary; an advising bank only checks apparent authenticity.", "**28 Oct.** 10 + 21 is 31 Oct, but expiry comes earlier.", "**Tue 10 Nov.** Waiver never pauses 5 banking days: 4, 5, 6, 9, 10 Nov.", "**30 calendar days.** ISP 98 gives 30 days after reopening, not next banking day.", "**No.** Her 21-day presentation period ended on 2 Jun, even though expiry is later." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1170,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Five-item checklist?", "UCP 600, banks, payment, dates, question" ], [ "Presentation deadline?", "21 calendar days or expiry, whichever earlier" ], [ "UCP 600 exam clock?", "5 banking days after presentation" ], [ "Does waiver stop clock?", "No; bank decides, one notice only" ], [ "Goods are poor quality?", "Bank pays; only court fraud order stops" ], [ "Paying bank misses defect?", "Paying bank carries the loss" ], [ "Transferable LC limit?", "Once only; several only if partial allowed" ], [ "ISP 98 clock and closure?", "3 safe, over 7 late, 30 days after reopening" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] A Chennai importer phones his branch in a panic: the eighty-thousand-dollar lathe arriving from Singapore is a cheaper model than he ordered, and he tells his banker not to pay. Today, no new rules; we put the rules to work on one full case.
[17] First, a quick check from last class. Documents reach a bank on Thursday. How many days does it get, and what kind?
[28] Five banking days, following the day of presentation. Good. Today we join the last two classes, LC basics and UCP rules, the way the exam does: one case, five questions.
[41] LC questions came in six of the seven exam cycles we studied, often as a case. Some officers freeze when a long case appears. Don't. A case is old rules, in a story.
## Chapter 1 · Read the case
[54] Here's the case. Read along with me.
[56] Anand, an importer in Chennai, buys a CNC lathe, a computer-run machine tool, from Mei, a seller in Singapore. Eighty thousand dollars, CIF Chennai.
[68] His bank in Chennai opens an irrevocable LC, subject to UCP six hundred. It's available by negotiation with a bank in Singapore.
[77] At the Chennai bank's request, the Singapore bank adds its confirmation.
[82] The LC asks for an original bill of lading, an invoice, and insurance for a hundred and ten per cent. Latest shipment, Friday the fourteenth of May. Expiry, Tuesday the fifteenth of June.
[94] Why insurance from Mei? Under CIF, the seller insures, so the policy is one of her documents. Keep that hundred and ten per cent in mind.
[107] Before the questions, a thirty-second checklist. Do it on every case. One: is it subject to UCP six hundred? Yes.
[115] Two: name every bank, and its job. Quick check: who is the beneficiary?
[124] Mei, the one who gets paid under the LC. Anand is the applicant. Chennai issues, Singapore confirms and negotiates.
[133] One more bank role shows up often in cases: an advising bank, usually the exporter's own bank, which only passes the LC to the beneficiary and checks its apparent authenticity, with no obligation to pay.
[146] A December twenty twenty-five case built a multi-statement question around these exact roles. The favourite traps: calling the overseas exporter the applicant, or saying the advising bank guarantees payment.
[159] Three: how is it paid? By negotiation. Singapore buys her documents and pays her early.
[166] Now the rest of the case. Mei ships on Wednesday the twelfth of May. The bill of lading shows that date on board.
[172] She presents the documents to the Singapore bank on Monday the thirty-first of May. It finds them complying, pays her, and sends them to Chennai.
[181] They reach Chennai on Thursday the third of June. The Chennai checker spots one thing: the insurance is dated the thirteenth of May. The day after shipment, with no cover from shipment.
[193] And Anand phones his bank. He's heard the lathe is a cheaper model than he ordered. He says, don't pay. Keep that call in mind.
[205] Back to the checklist. Four: the three dates. Latest shipment, fourteenth of May. Expiry, fifteenth of June. And shipment plus twenty-one days. Five: what the question actually asks. We'll do that with each question.
[221] First pass through the facts. One. Did she ship in time?
[228] Yes, the twelfth is before the fourteenth. Two, count carefully. Was her presentation on the thirty-first in time?
[241] Twelve plus twenty-one is thirty-three. May has thirty-one days, so that's the second of June. Expiry is later, so the thirty-first is fine.
[251] And Chennai got them on the third, after the second. Stale? No. She presented in time to the nominated bank. That's what counts.
[260] Notice how the two presentation ceilings work together: documents must arrive within twenty-one calendar days of shipment, and on or before the LC expiry date, whichever comes earlier.
[272] Say another exporter ships on the first of June under an LC expiring on the fifteenth of June. Twenty-one days would reach the twenty-second of June, yet presenting on the eighteenth of June is still refused: the LC died on the fifteenth of June.
[288] That exact expiry rejection came up as a full case in June twenty twenty-six. Don't mix up twenty-one calendar days for presenting with five banking days for examining. And under UCP six hundred, an ordinary closure moves expiry to the next banking day; force majeure gives no extension at all.
[308] Put one crisp line on the board: checklist first, options second. Run the five-item checklist before you read a single option.
## Chapter 2 · Five questions
[317] Now the buyer complains. What's the first item on the checklist?
[324] Is it subject to UCP six hundred. Now, the questions. Pause before each if you like, and answer first.
[332] Question one. Anand says the lathe is a cheaper model. Must the Chennai bank stop payment?
[341] No. It's natural to think yes, because it's his money. But the LC is separate from the sale, and banks deal in documents, not goods.
[351] Isn't a wrong machine fraud? His word isn't enough. For a goods complaint, only a court order stops payment, for established fraud.
[360] His real remedy is against Mei, under the sale contract.
[364] Question two. The documents reached Chennai on Thursday the third. By when must it decide? The bank shuts on weekends.
[378] Friday is day one. Monday, Tuesday, Wednesday. Thursday the tenth of June is day five.
[385] Question three. Is the insurance date a real discrepancy?
[392] Yes. Insurance must be dated no later than shipment, unless it shows cover from shipment. Here it's a day late, with no such cover.
[403] So now the story joins up. Anand can't refuse over the goods. But the insurance gives his bank a paper reason.
[410] Question four. The bank asks Anand if he'll waive, that is, accept the insurance anyway. He takes a week to reply. Does the bank's clock stop?
[423] No. Asking for a waiver doesn't extend the five days. The bank chooses to ask, and the bank decides after.
[432] So if he hasn't said yes by Thursday the tenth, it sends one notice to Singapore: refused, the discrepancy, and documents held pending waiver.
[441] Held pending waiver means: we're keeping the papers. If Anand later says yes, we may pay.
[447] And if the bank misses Thursday? It can't refuse later. It must pay, discrepancy or not.
[453] Can Mei send a corrected policy instead? No. Her twenty-one days ended on the second of June, though expiry is later.
[461] Question five. Anand refuses to waive, so Chennai won't pay. Singapore already paid Mei. Who bears the loss?
[473] Singapore. Hold one simple rule here: pay on bad paper, carry the loss. Singapore missed the date. Chennai pays back only for complying documents, and Singapore's confirmation covers only complying documents too.
[487] Can Singapore claim the money back from Mei? Only if it paid her with recourse, meaning with the right to recover, or under reserve, or against her written indemnity. That's why checkers take insurance dates seriously.
[501] A bank that only negotiates, without confirming, normally keeps that recourse. So the loss usually goes back to the seller.
[509] Now flip one fact. Suppose the insurance was fine. Anand still says, don't pay. What happens?
[519] The documents comply, so Chennai must honour, that is, pay. It reimburses Singapore. Anand pays his bank, and argues with Mei.
[528] And how does Chennai protect itself? A margin and a limit from Anand. And the bill of lading made out to its order, so it controls the lathe until he pays.
[538] One more risk: local law. UCP is only part of the contract, so a court order or a sanction can still stop payment.
[547] Decide as the bank would. One. Quality dispute: can the bank stop payment?
[555] No. Two, who holds the pen? Who decides whether to accept a waiver: Anand, or his bank?
[565] His bank. The split to keep: the bank decides on paper, the buyer argues on goods.
[572] LC case studies have come up in almost every cycle since December twenty twenty-three, often five questions for five marks. December twenty twenty-six added a second-shipment layer: two separate shipments under one LC. Let's work one.
[588] First, your side of the counter. You sit at the trade desk of South Bank in Pune, the issuing bank. You honour complying documents and refuse discrepant ones within five banking days.
[600] Your branch opened an irrevocable LC under UCP six hundred for one hundred and twenty thousand dollars, CIF Nhava Sheva, partial shipments allowed, insurance at one hundred and ten per cent of invoice value. Latest shipment: Thursday, the twentieth of August. Expiry: Friday, the fourth of September.
[621] Shipment one goes on board on Tuesday, the fourth of August, for fifty thousand dollars, with an insurance policy dated the third of August for fifty-six thousand dollars. Documents reach the nominated bank on Monday, the twenty-fourth of August, and your Pune desk on Wednesday, the twenty-sixth of August.
[640] Step one: two figures. Find the minimum insurance on shipment one, and the LC balance left for shipment two. Run the keys once on your own; I can wait if you pause.
[661] Fifty thousand, times, one point one, equals: fifty-five thousand dollars minimum, so the fifty-six thousand policy, dated before shipment, passes. Then one hundred and twenty thousand, minus, fifty thousand, equals: seventy thousand dollars left for shipment two.
[679] Step two: shipment one's dates. Shipped the fourth of August, presented to the nominated bank on the twenty-fourth of August. Honour or refuse?
[693] Honour the fifty thousand. Four plus twenty-one is the twenty-fifth of August, so the twenty-fourth of August beats both the twenty-one days and the fourth of September expiry. And presentation to the nominated bank counts.
[708] Shipment two goes on board on Wednesday, the nineteenth of August, for the remaining seventy thousand dollars, insured for seventy-seven thousand, policy dated the eighteenth of August. The exporter presents directly at your Pune desk on Monday, the seventh of September.
[725] Step three: nineteen plus twenty-one reaches the ninth of September, so the seventh of September is inside the twenty-one days. Honour or refuse shipment two?
[740] Refuse. Seven September is within twenty-one days of shipment, but the LC expired on Friday, the fourth of September. Presentation must beat whichever ceiling comes first.
[753] Step four: your bank is closed on Saturday and Sunday. By what date must your desk send its single refusal notice?
[769] Monday, the fourteenth of September. Five banking days following Monday the seventh: Tuesday the eighth, Wednesday the ninth, Thursday the tenth, Friday the eleventh, Monday the fourteenth. State the late presentation in that one notice; a bank that misses the notice risks being precluded.
[788] Keep one short line on the board: each shipment runs its own clock, shares one expiry. Judge each shipment on its own documents, its own twenty-one-day clock, and the shared expiry. A clean first shipment never rescues a late second one.
## Chapter 3 · Two variants
[804] Now we change the facts. Complying documents: must the issuing bank honour?
[813] Yes. Now, the exam often keeps the case and changes one thing. Two favourite changes.
[820] Variant one. A Mumbai trader holds a transferable LC for a hundred thousand dollars. Partial shipments allowed.
[827] He wants to pass forty thousand to a Surat mill, and forty-five thousand to a Ludhiana mill. Allowed?
[837] Yes. Two second beneficiaries are fine, because partial drawings or shipments are allowed. And his bank must agree to transfer.
[845] Now Ludhiana wants to pass its part to its own cotton supplier. Allowed?
[854] No. A credit is transferred only once. The mills are the end of the line, though a part may come back to the trader.
[862] Variant two. Anand's bank issues a standby LC under ISP ninety-eight, the International Standby Practices, for fifty thousand dollars, backing his payment to another supplier.
[874] Anand doesn't pay. The supplier sends a signed, dated statement: payment is due, because Anand has defaulted. Does the bank check whether he really defaulted?
[889] No. A standby is documentary and independent. A signed, dated statement of default is enough, if the standby asks for nothing more.
[899] And if the bank refuses the claim? It must tell the supplier in time. Under ISP ninety-eight, a business day is a day the bank is normally open.
[909] Within three business days is always in time. Beyond seven is always too late. In between, it depends on the facts.
[918] Many mix this with UCP. UCP six hundred gives a hard five banking days; ISP ninety-eight has no hard limit: three business days is always safe, and past seven is always too late.
[934] One more ISP difference. If the bank is closed on the standby's last day, the supplier gets thirty calendar days after it reopens, unless the standby says otherwise.
[946] The trap: options give a standby only the next banking day on closure, or a hard limit. ISP ninety-eight gives neither.
[954] Changed facts, fresh answers. One. Transferable LC: how many times?
[963] Once. Two, a standby this time. Does its issuer investigate the default?
[972] No; it checks the statement. That's the drill for every variant: change one fact, then rerun the checklist.
## Close
[979] Back to Anand. Can he stop payment because the lathe is a cheaper model? No. The bank pays on paper. But he can refuse to waive the bad insurance.
[989] Quick mix. One. A confirming bank negotiated complying documents and paid. The issuing bank later fails. Can it recover from the seller?
[1002] No. Without recourse. Two. Refusal notice sent on day three. On day four, a second discrepancy turns up. Can it be added?
[1015] No. One notice, every discrepancy.
[1019] Before we draw the map, four past-exam questions, fresh scenarios, mixed formats.
[1024] Question one, statement check. An Ahmedabad importer opens an LC through its bank in favour of a German machinery exporter, routed through a Frankfurt bank that only forwards the credit. Statement one: the Ahmedabad bank is the issuing bank. Statement two: the German exporter is the applicant. Statement three: the Frankfurt bank is the advising bank with no obligation to pay. Which statements are correct?
[1057] Statements one and three. The German exporter is the beneficiary, not the applicant, and an advising bank only verifies apparent authenticity.
[1065] Question two, no options, the exact date. Goods are shipped on board on the tenth of October under an LC expiring on the twenty-eighth of October. What is the last calendar date to present complying documents?
[1086] The twenty-eighth of October. Ten plus twenty-one reaches the thirty-first of October, but the expiry comes first.
[1093] Question three, short case. Discrepant documents reach the issuing bank on Tuesday, the third of November, and the bank shuts only on Saturday and Sunday. The bank writes to the applicant for a waiver on Thursday, the fifth of November, and hears nothing back. By what date must the bank send its refusal notice?
[1124] Tuesday, the tenth of November. Asking for a waiver never pauses the five banking days: Wednesday the fourth, Thursday the fifth, Friday the sixth, Monday the ninth, Tuesday the tenth.
[1137] Question four, standby case. A standby under ISP ninety-eight expires on a Friday when the bank is closed, and the bank reopens on Monday, the twelfth of October. If the standby says nothing else, how many calendar days after reopening does the beneficiary get to present?
[1161] Thirty calendar days after reopening. UCP six hundred gives the next banking day; ISP ninety-eight gives thirty calendar days.
[1170] Now read the board back yourself. First node: the case checklist?
[1179] Checklist first, options second: UCP, the banks, how paid, the dates, what's asked. Second node: stop payment?
[1193] Only a court, for established fraud; quality goes to the sale contract. Third node: waiver, loss, and two-shipment cases?
[1207] The bank asks, the clock runs, pay on bad paper, carry the loss, and each shipment runs its own clock, shares one expiry. Fourth node: the variants?
[1223] Transfer once, to several only with partial drawings; a standby pays on a statement; UCP six hundred gives five banking days and the next banking day after closure, while ISP ninety-eight gives three safe business days, past seven is late, and thirty calendar days after closure. That wraps up the whole picture.
[1245] Homework. Change one fact in Anand's case, and write the question an examiner would ask.
[1251] Next class, we move from the LC to the exporter's whole journey, starting with what she must set up before she even ships.
[1259] Strong run through both LC cases today. Keep that five-item checklist on the desk, and every long case breaks open fast. See you at the next OfficerOS class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
