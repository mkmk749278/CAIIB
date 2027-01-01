# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A09 · 2027-01-01 21:07 IST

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
 "id": "A09",
 "title": "UCP 600: five banking days, 21 days, URR",
 "line": "Count every LC deadline, check documents, and apply URR 725.",
 "video": "A09",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "UCP 600 & URR 725", "arms": [ [ "Rulebook", [ "39 articles if stated", "Art 5: documents only", "Art 34 & 37: shields" ] ], [ "Checking", [ "5 banking days max", "1 refusal notice (16d)", "After hours rolls next" ] ], [ "Documents", [ "Invoice, BL, insurance", "ISBP 745 / 821: guide", "Min cover: 110% CIF/CIP" ] ], [ "Dates & URR", [ "21 calendar days limit", "Holiday extends, cyclone no", "URR 725: 3 days" ] ] ] }
    }
   ]
  },
  {
   "t": "UCP 600 scope & protections",
   "at": 58,
   "b": [
    { "p": "Uniform Customs and Practice for Documentary Credits (UCP 600) from the International Chamber of Commerce (ICC) has 39 articles (UCP 500 had 49). It applies only when written into the Letter of Credit (LC)."
    },
    { "head": [ "Article", "What it says" ], "row": [ [ "Art 5", "Banks deal in documents, never goods or services" ], [ "Art 34", "No liability for genuineness or falsification of papers" ], [ "Art 35", "Complying docs lost in transit must still be paid" ], [ "Art 37", "No liability if an instructed bank fails to act" ] ]
    }
   ]
  },
  {
   "t": "The five-banking-day clock",
   "at": 208,
   "b": [
    { "p": "Nominated, confirming, and issuing banks each get 5 banking days following the day of presentation (UCP 500 allowed up to 7). Expiry inside those 5 days never shortens the clock."
    },
    { "p": "Under Article 33, documents arriving after banking hours may be treated as presented on the next banking day."
    },
    { "trap": "“Count five calendar days, or start on Monday when papers arrive at 5:30 pm after a 5 pm close.” Wrong. Count five banking days from Tuesday (day 1 = Wednesday)."
    }
   ]
  },
  {
   "t": "Discrepancies & single notice",
   "at": 346,
   "b": [
    { "p": "Data must not conflict across documents. Non-documentary conditions are ignored. A document may be dated before LC issue, never after presentation."
    },
    { "p": "Under Article 16(d), a refusing bank sends one single notice listing every discrepancy within 5 banking days. Missing it precludes refusal."
    },
    { "trap": "“Asking the buyer for a waiver pauses the 5-day clock, or a bank can add a missed discrepancy next day.” Wrong. One notice only, and waiver talks never pause the clock."
    }
   ]
  },
  {
   "t": "ISBP & commercial invoice",
   "at": 478,
   "b": [
    { "sides": [ [ "UCP 600", "Binding rules", "Applies once incorporated in the LC unless expressly excluded." ], [ "ISBP 745 / 821", "Practice guide", "International Standard Banking Practice (821 in 2023) guides checkers; not law." ] ]
    },
    { "p": "Commercial invoice: issued by beneficiary to applicant in LC currency; need not be signed; goods description must correspond with the LC. Over-amount invoice may be accepted, paid up to LC limit."
    }
   ]
  },
  {
   "t": "Bill of lading & insurance",
   "at": 555,
   "b": [
    { "head": [ "Document", "Key checks" ], "row": [ [ "Bill of lading", "Signed by carrier, master, or agent; full set of originals; shipped on board named vessel" ], [ "BL date & clean", "On-board date = shipment date; no damage note (word “clean” unneeded); no on-deck" ], [ "Insurance issuer", "Insurer, underwriter, or agent (broker as broker fails; cover note never accepted)" ], [ "Insurance date", "On or before shipment, unless cover starts from shipment; min 110% of CIF/CIP (Art 28)" ] ]
    }
   ]
  },
  {
   "t": "21 calendar days & tolerances",
   "at": 658,
   "b": [
    { "key": "21 calendar days, earlier limit wins."
    },
    { "p": "When an LC needs an original transport document and sets no period, present within 21 calendar days after shipment and not after expiry. Late documents are stale."
    },
    { "head": [ "Tolerance rule", "Allowed variation" ], "row": [ [ "“About” or “approximately”", "±10% on amount, quantity, or unit price" ], [ "Quantity (no “about”)", "±5%, unless goods are counted in units" ], [ "Partial shipments", "Allowed unless the LC prohibits them" ] ]
    }
   ]
  },
  {
   "t": "Holidays vs force majeure",
   "at": 719,
   "b": [
    { "sides": [ [ "Article 29: Holiday", "Extends expiry", "Ordinary weekend or bank holiday moves expiry to the next banking day." ], [ "Article 36: Force majeure", "No extra day", "Cyclone, strike, riot, or war gives no extension; needs agreed amendment." ] ]
    },
    { "key": "Holiday extends (29); cyclone gives no extra day (36); latest shipment date never moves."
    },
    { "trap": "“A holiday also extends the latest shipment date.” Wrong. Latest shipment date never moves."
    }
   ]
  },
  {
   "t": "Case: Coimbatore CIF credit",
   "at": 871,
   "b": [
    { "p": "Confirmed USD 200,000 CIF LC. Shipped Mon 6 Oct 2025; expiry Sun 26 Oct; Mon 27 Oct holiday; Sat to Sun closed. Presented Tue 28 Oct, 2 pm."
    },
    { "steps": [ [ "Last presentation", "6 Oct + 21 = 27 Oct; earlier is Sun 26 Oct -> Art 29 moves to Tue 28 Oct." ], [ "Refusal deadline", "5 banking days after Tue 28 Oct (skip Sat to Sun) = Tue 4 Nov 2025." ] ]
    },
    { "calc": { "t": "Min insurance (110%)", "keys": [ "200000", "×", "1.1", "=" ], "a": "USD 220,000" }
    }
   ]
  },
  {
   "t": "URR 725: bank reimbursements",
   "at": 1057,
   "b": [
    { "key": "URR 725 takes 3 banking days, never sees a document."
    },
    { "head": [ "URR 725 rule", "Detail" ], "row": [ [ "Rulebook", "Uniform Rules for Bank-to-Bank Reimbursements (when stated)" ], [ "Authorisation", "Separate from LC; carries no expiry date" ], [ "Obligation", "Reimbursing bank pays only if it gave an undertaking" ], [ "Time & charges", "Max 3 banking days; future claim max 10 banking days early; issuing bank pays fees" ], [ "Fallback (Art 13)", "If reimbursing bank does not pay, issuing bank still owes" ] ]
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1219,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. Under Art 37, is an instructing bank liable if its chosen bank fails to act?", "2. A bank pays after expiry without safeguard. Who bears the risk, and what safeguard protects it?", "3. A USD 150,000 CIF LC is silent on insurance. Minimum insured amount?", "4. Branch (10 to 4, Sundays closed) gets papers at 4:30 pm Thu 6 Nov 2025. Last refusal day?", "5. Which ICC rules govern bank reimbursements, and how many banking days to process?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1219,
   "b": [
    { "ask": [ "1. No. Art 37 protects the instructing bank even when it chose the other bank.", "2. Negotiating bank. It should have paid under reserve (or against indemnity) to recover funds if refused.", "3. USD 165,000 (150,000 × 1.1). Art 28 requires at least 110% of CIF value.", "4. Thu 13 Nov 2025. After-hours rolls to Fri 7 Nov (Art 33); 5 banking days skipping Sun 9 Nov end Thu 13 Nov.", "5. URR 725; max 3 banking days after receiving the claim." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1443,
   "b": [
    { "gaps": [ [ "UCP 600 articles & trigger?", "39 articles; applies only if stated" ], [ "Checking clock & refusal?", "5 banking days; 1 notice (Art 16d)" ], [ "Arrival after banking hours?", "Rolls to next banking day (Art 33)" ], [ "ISBP 745 / 821 status?", "Standard banking practice, not law" ], [ "Default presentation period?", "21 calendar days; earlier wins" ], [ "Holiday vs force majeure?", "Art 29 extends; Art 36 does not" ], [ "Date that never moves?", "Latest shipment date" ], [ "Min CIF/CIP insurance?", "110% (Art 28); no cover note" ], [ "Reimbursement rules & days?", "URR 725; 3 days; no documents" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture an exporter standing at your trade desk on a Tuesday morning with a full set of shipping documents, and an LC that expired two days earlier on Sunday.
[10] Last class, our Tiruppur exporter secured a confirmed LC from her Hamburg buyer. She has shipped, and now she brings her documents to the counter.
[19] Why it matters: LCs are asked almost every cycle, and recent papers repeatedly test how many days a bank or exporter gets.
[28] Here's her week on the board. The LC expires on a Sunday, and Monday is a bank holiday. Does she get more time?
[40] One officer says a holiday always gives her more time; another says expiry is expiry. Who is right?
[52] It depends on why the bank is shut. By the end of the class, you'll answer it, and name the article.
## Chapter 1 · The rule book
[58] Start where last class ended. Banks deal in goods, or in documents?
[66] Documents. And the rule book for those documents is UCP six hundred, Uniform Customs and Practice for Documentary Credits, from the ICC in Paris.
[76] That rule sits in Article five of UCP six hundred: banks deal with documents, and not with goods, services, or performance. Even if the buyer later finds the goods defective, the bank must still pay when the documents comply.
[90] Once written into the credit, UCP six hundred binds every party unless the credit expressly modifies or excludes a rule.
[99] It sounds like a law. It isn't. It applies only when the LC itself says it is subject to UCP six hundred.
[106] How many articles? Thirty-nine. The one before it, UCP five hundred, had forty-nine.
[112] You don't need all thirty-nine. Think of them as seven shelves.
[116] One to five, the basics. Six to thirteen, how a credit works: promises, amendments, reimbursement.
[123] Fourteen to sixteen, checking. Seventeen to twenty-eight, documents. Twenty-nine to thirty-three, dates and tolerances.
[131] Thirty-four to thirty-seven, what banks aren't liable for. Thirty-eight and thirty-nine, transfer.
[141] One quick example from that liability shelf. A bank that passes instructions to another bank isn't liable if that bank fails to act, even when it chose it. That's Article thirty-seven.
[152] Right beside that sits Article thirty-four: banks assume no liability for the form, sufficiency, accuracy, genuineness, falsification, or legal effect of any document. A checker inspects documents on their face, not the truth behind them. So if a forged inspection certificate looks regular on its face, the bank that paid in good faith is protected.
[175] Today we live on three shelves: checking, documents, dates. Plus reimbursement.
[181] Settle the rule book first. One. UCP six hundred, how many articles?
[189] Thirty-nine. Two, the one that surprises people. An LC doesn't mention UCP at all. Does UCP six hundred still apply?
[202] No. It must be written into the credit. Think of UCP as a rule book the LC chooses.
## Chapter 2 · The checking clock
[208] Now the checking itself. Which shelf holds it?
[215] Fourteen to sixteen. Handing the documents to a bank under the LC is called presentation.
[221] Which banks check them? Think it through.
[228] The nominated bank, where she presents, acting on its nomination. Then the confirming bank, and the issuing bank.
[236] They check the documents alone, on their face. Never the goods.
[240] What are they checking against? A complying presentation. That means the LC's terms, the UCP articles, and standard banking practice.
[250] Last class I asked: how many days does each bank get? Five calendar days, or five banking days?
[260] Five banking days, following the day of presentation. Write one clean rule beside it: five banking days, one single notice. A banking day is a day the bank is normally open. Say hers shuts on weekends.
[274] Documents arrive Thursday. Friday is day one. Monday two, Tuesday three, Wednesday four, Thursday five.
[283] A different branch, a different week: watch the clock on closing time too. Under Article thirty-three, a bank has no obligation to accept documents outside its banking hours. If a branch works nine to five and documents arrive at half past five on Monday the second of September, the bank may treat them as presented on the next banking day, Tuesday the third. Assuming only Sundays are holidays, day one is Wednesday the fourth, day two Thursday the fifth, day three Friday the sixth, day four Saturday the seventh, skip Sunday the eighth, and day five ends on Monday the ninth.
[320] Two classic traps here: students count five calendar days instead of five banking days, or start the count on Monday even when documents arrived after closing hours.
[330] And if the LC expires inside those five days? The bank still gets all five. Expiry doesn't shorten the clock.
[338] UCP five hundred said a reasonable time, up to seven banking days. Six hundred made it a firm five.
[346] What does the checker look for? Not identical words. Data must not conflict, within a document, between documents, or with the credit.
[355] Say the LC says goods must be new, but asks for no document to prove it. The checker ignores that line.
[362] And a document may be dated before the LC was issued. Never after it is presented.
[370] A problem the checker finds is a discrepancy. Then the bank may refuse. But it sends one notice: every discrepancy, and what it does with the documents.
[381] Discrepant documents, waiver, and notice all live in Article sixteen, and the five-banking-day limit to send that single refusal notice is Article sixteen sub-article d. Article sixteen and Article sixteen sub-article d came up repeatedly in July twenty twenty-four.
[400] The issuing bank may ask its buyer to waive, that is, accept the discrepancy anyway. That doesn't stop the clock.
[408] A bank that misses the notice, or the five days, loses the right to refuse. The rules say it is precluded.
[414] What if a negotiating bank pays against discrepant documents anyway? It carries the risk if the issuing bank refuses. So in practice it pays under reserve, or against the exporter's indemnity: if the documents are refused, the branch takes the money back from the exporter.
[432] Her bank finds the documents complying, pays her, and posts them to Hamburg. The courier loses them. Must Hamburg still pay?
[444] Yes. Found complying and sent on, they must be paid for, even if lost on the way. That's Article thirty-five.
[452] The clock, tested. One. Five calendar days, or banking?
[460] Banking. Two, a second thought. The refusal notice lists two discrepancies. Next day the bank finds a third. Can it add it?
[473] No. Back to that one line: five banking days, one single notice.
## Chapter 3 · Three documents
[478] Now the third leg. A complying presentation: LC terms, UCP articles, and what else?
[488] Standard banking practice. Its book is ISBP, International Standard Banking Practice. People treat it as a second rule book. It isn't.
[498] It's how checkers apply UCP six hundred. The syllabus calls it ISBP seven forty-five; that's the name you'll see in the exam. The current edition is eight twenty-one, from twenty twenty-three.
[510] Exams frame that contrast directly: UCP six hundred articles such as Article fourteen are binding rules once incorporated unless expressly excluded, while ISBP seven forty-five, and the current eight twenty-one, is guidance on how bankers apply them.
[527] Now the three main documents. First, the invoice. Quick check: must the exporter sign it?
[537] No. Issued by the beneficiary, to the applicant, in the credit's currency. It needn't be signed. Its goods description must correspond with the credit's.
[546] On the other documents, general terms are fine. An invoice above the credit amount? A bank may accept it, but pays no more than the credit.
[555] Second, the bill of lading. Signed by the carrier, the ship's master, or an agent for either. Shipped on board a named vessel. And the full set of originals.
[566] The date on which it was issued and the day the goods went on board may differ. If there is an on-board date, that is the shipment date. Now, the bill of lading says two cartons torn. Can it still be clean?
[577] No. Clean means no note of damaged goods or packing. The word "clean" needn't appear. Goods carried on deck, out in the open: not acceptable.
[589] Third, insurance. It must come from an insurance company or an underwriter, a person who takes the risk, or their agents.
[597] So a broker signing only as broker fails. A broker signing as the insurer's agent is fine. And a cover note, a temporary promise of cover, is never accepted.
[609] Dated no later than shipment, unless it shows cover from the shipment date. Quick check: if the credit names no cover amount, what is the minimum?
[622] At least a hundred and ten per cent of the CIF or CIP value of the goods.
[627] Two from the document desk. One. Is ISBP a rule?
[636] No, practice. Two, read the dates closely. The insurance is dated a day after shipment, but says cover starts from shipment. Accept?
[649] Yes. Cover started in time. The way to study this: each document has a few checks; learn those, not the whole book.
## Chapter 4 · The date calendar
[658] Deadlines next. Insurance from a broker, signing only as broker?
[666] Not accepted. Now three dates rule every presentation. The latest shipment date, the expiry date, and twenty-one days after shipment.
[676] The twenty-one days count when the credit asks for an original transport document, like a bill of lading, and sets no period of its own. Calendar days, not banking days. Say it in one short line: twenty-one calendar days, earlier limit wins.
[692] Her bill of lading shows shipped on board Thursday, the fourth of March. Expiry is Sunday the twenty-eighth. What's her last day?
[705] Thursday the twenty-fifth. Four plus twenty-one, before the expiry.
[710] Only the expiry date matters? No. Two limits; the earlier one wins. Documents presented too late are called stale.
[719] She ships on the eleventh. Eleven plus twenty-one is thirty-two. March has thirty-one days, so that's the first of April.
[727] Now expiry, the twenty-eighth, comes first. But it's a Sunday, and Monday the twenty-ninth is a bank holiday. Her bank is simply closed.
[736] For a closure like that, the expiry moves to the first banking day after: Tuesday the thirtieth. That's Article twenty-nine.
[745] So, our opening question. For a holiday, yes, she gets more time. But one date never moves: the latest shipment date.
[753] That pairing of twenty-one calendar days, five banking days, and the Article twenty-nine holiday extension showed up again in December twenty twenty-six. The twin traps are counting the twenty-one days as banking days, or trying to extend the latest shipment date when it falls on a holiday.
[771] A different story, on its own calendar. Her LC expires on Wednesday the seventeenth. A cyclone shuts her bank from Tuesday the sixteenth to Friday the nineteenth.
[781] The bank reopens on Monday the twenty-second. Can she present then?
[790] No. That's force majeure, Article thirty-six: events nobody can control, like storms, riots, wars or strikes. A credit that expires during the closure is not honoured afterwards.
[803] Her way out: an amendment of the expiry, agreed by the banks, and accepted by her.
[808] Put one line on the board now: holiday extends, twenty-nine; cyclone gives no extra day, thirty-six; shipment never moves.
[818] One more rule from the dates and tolerances shelf. About or approximately in an LC allows ten per cent either way, on whatever it refers to.
[827] Without it, a quantity may still vary five per cent, unless counted in units. Partial shipments are allowed, unless the LC says no.
[836] Count the days with me. One. Twenty-one days: calendar or banking?
[844] Calendar. Two, a tricky calendar. Expiry on Sunday, Monday a holiday, so it moves to Tuesday. But on Tuesday a strike shuts the bank. More days?
[859] No. Tuesday's closure is force majeure, Article thirty-six. A version of this calendar came up in June twenty twenty-five. So a holiday moves the date; force majeure doesn't.
[871] Now work a branch case in today's exam style. You sit on the confirming bank's side of the counter at an Indian branch. A Coimbatore garment exporter presents documents under a confirmed two hundred thousand US dollars CIF credit from a Frankfurt issuing bank. The credit is silent on the presentation period and silent on the insurance percentage. The bill of lading shows shipped on board Monday, the sixth of October twenty twenty-five. The credit expires Sunday, the twenty-sixth of October twenty twenty-five, and Monday, the twenty-seventh of October twenty twenty-five is a bank holiday. Your branch shuts on Saturdays and Sundays.
[910] Step one: find the exporter's last valid day to present documents. First derive the twenty-one-calendar-day limit from the sixth of October, compare it with the expiry date, and then check the holiday rule. Give it a few seconds; pause if it helps.
[934] The sixth of October plus twenty-one days is the twenty-seventh of October. Between expiry on the twenty-sixth of October and the twenty-one-day limit on the twenty-seventh of October, the earlier date is Sunday, the twenty-sixth of October. Sunday and Monday the twenty-seventh are ordinary closed days, not force majeure, so Article twenty-nine extends expiry to the first following banking day: Tuesday, the twenty-eighth of October twenty twenty-five.
[961] Step two: the insurance policy. The credit is silent on cover. What is the minimum insured amount in US dollars?
[977] Two hundred and twenty thousand US dollars: one hundred and ten per cent of the CIF value. Two hundred thousand, times, one point one, equals. That's Article twenty-eight; anything below it is a discrepancy.
[991] Step three: the exporter presents complying documents at two in the afternoon on Tuesday, the twenty-eighth of October twenty twenty-five. What is your branch's last day to examine them and send any refusal notice? Remember you are closed on Saturdays and Sundays. Stay on it a moment; stop me if you need longer.
[1021] Tuesday, the fourth of November twenty twenty-five. Counting five banking days following Tuesday the twenty-eighth: day one is Wednesday the twenty-ninth of October, day two Thursday the thirtieth of October, day three Friday the thirty-first of October, skip Saturday the first of November and Sunday the second of November, day four is Monday the third of November, and day five is Tuesday the fourth of November twenty twenty-five. And note: expiry on the twenty-eighth of October does not shorten your five-day checking clock.
## Chapter 5 · Getting the money back
[1057] Reimbursement last. Which date never moves?
[1064] The latest shipment date. Now, her Indian bank paid her under its confirmation, and needs its dollars back from Hamburg.
[1075] Hamburg says: claim from my dollar account in New York. Its own Nostro, as in our correspondent banking class.
[1082] That's a bank-to-bank reimbursement. Its rule book is Uniform Rules for Bank-to-Bank Reimbursements, URR seven twenty-five, from the ICC. It applies when the authorisation says so.
[1095] URR seven twenty-five appeared as a no-options question in December twenty twenty-three and returned in December twenty twenty-six. Watch the trap when there are no options to pick from: do not write a UCP number or an older publication number, because bank-to-bank reimbursements are governed by URR seven twenty-five.
[1116] Four words. The issuing bank, Hamburg. The claiming bank, her Indian bank. The reimbursing bank, New York. And the reimbursement authorisation.
[1127] The authorisation is Hamburg's instruction to New York: pay the claiming bank. It stands apart from the LC.
[1134] Quick check. Does New York check the documents?
[1141] It's tempting to say yes, yet it never gets them, and it ignores the credit, even if sent a copy. And no one certifies to it that they complied.
[1150] Must New York pay? Only if it gave its own promise, a reimbursement undertaking.
[1156] Take this rule with you: URR takes three banking days, never sees a document. It has up to three banking days after receiving the claim to process it. Its charges go to the issuing bank, unless agreed otherwise.
[1174] Two more. The authorisation carries no expiry date. And a claim for a future date may go in at most ten banking days early; earlier, New York may ignore it.
[1184] And if New York doesn't pay? Hamburg still owes her bank. That's Article thirteen of UCP.
[1191] Two on reimbursement. One. Who checks the documents: the reimbursing bank?
[1200] No. Two, numbers that look alike. Days to process a claim: three or five?
[1209] Three under URR. Five is the checking clock under UCP. Say that short rule back: URR takes three banking days, never sees a document.
[1219] Before we build the closing map, here is a six-question past-exam round, fresh numbers, mixed formats.
[1228] One, statement check. Consider three statements on bank protections under UCP six hundred. Statement one: banks examine documents on their face only. Statement two: under Article thirty-four, banks assume no liability for the genuineness or falsification of any document. Statement three: under Article thirty-seven, a bank that instructs another bank is liable if that second bank fails to act, whenever it chose that bank. Which statements are correct?
[1265] Statements one and two only: Statement three is false because Article thirty-seven protects the instructing bank even when it chose the other bank.
[1274] Two, pick the statement that is not true about refusal under Article sixteen. A: the bank sends a single notice. B: the notice must list every discrepancy. C: asking the buyer for a waiver pauses the five-banking-day clock. D: missing the five-day deadline precludes the bank from refusing.
[1302] C is not true: approaching the applicant for a waiver never pauses or extends the five banking days under Article sixteen.
[1310] Three, branch scenario. An exporter presents documents one day after the credit's expiry date, and the negotiating bank pays anyway without any safeguard. Who bears the risk if the issuing bank refuses, and how could the negotiating bank have protected itself?
[1333] The negotiating bank bears the risk; it should have negotiated under reserve so it could recover funds from the exporter upon refusal.
[1341] Four, no-options numerical. A credit on CIF terms for one hundred and fifty thousand US dollars says nothing about the insurance percentage. What is the minimum insurance cover in US dollars?
[1363] One hundred and sixty-five thousand US dollars: one hundred and ten per cent of one hundred and fifty thousand.
[1369] Five, no-options date count. A branch with working hours ten to four, closed only on Sundays, receives documents at four-thirty in the afternoon on Thursday, the sixth of November twenty twenty-five. Pause the video to count it out: what is the last banking day to send a refusal notice?
[1398] Thursday, the thirteenth of November twenty twenty-five: arrival after closing hours rolls presentation to Friday the seventh of November under Article thirty-three, and five banking days skipping Sunday the ninth of November are Saturday the eighth, Monday the tenth, Tuesday the eleventh, Wednesday the twelfth, and Thursday the thirteenth.
[1419] Six, no-options recall. Which ICC publication governs bank-to-bank reimbursements under a letter of credit, and how many banking days does the reimbursing bank have to process a claim?
[1437] URR seven twenty-five, and a maximum of three banking days following the day of receipt.
## Close
[1443] Now read the five shelves back off the board. First node: UCP six hundred's scope and key articles?
[1455] Thirty-nine articles, only if the LC says so. Second node: the checking clock?
[1465] Five banking days, one single notice, documents only. Third node: the documents?
[1475] Invoice, bill of lading, insurance; ISBP is practice. Fourth node: the dates?
[1485] Twenty-one calendar days, earlier limit wins; holiday extends, twenty-nine; cyclone gives no extra day, thirty-six; shipment never moves. Fifth node: URR seven twenty-five?
[1502] URR takes three banking days, never sees a document. That's the whole board.
[1508] Homework. Take this month's calendar. Pick a shipment date, and mark the last presentation day.
[1514] Next class, a full LC case in exam style, where the buyer asks the bank not to pay and we test whether he can stop it.
[1522] Good work counting every day on the calendar today. Keep those four hooks sharp, and we'll put them to work in the full case next time.
[1530] Bring your calendar; the full case is next on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
