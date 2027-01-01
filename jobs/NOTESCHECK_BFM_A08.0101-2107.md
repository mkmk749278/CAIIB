# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A08 · 2027-01-01 21:07 IST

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
 "id": "A08",
 "title": "Letters of credit: parties, types & risks",
 "line": "Pick the right LC type, name every party, and spot risks.",
 "video": "A08",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Letters of Credit (UCP 600)", "arms": [ [ "Payment ladder", [ "Advance: safest for exporter", "LC: bank’s definite promise", "Collection: URC 522, no guarantee" ] ], [ "Core pillars", [ "Every LC is irrevocable", "Separate from sales contract", "Documents pay, never goods" ] ], [ "Key parties", [ "Applicant and beneficiary", "Issuing and advising banks", "Confirming, nominated, reimbursing" ] ], [ "Special types", [ "Revolving, red, green clause", "Transferable and back-to-back", "Standby LC (ISP 98 / UCP 600)" ] ] ] }
    }
   ]
  },
  {
   "t": "Four trade payment methods",
   "at": 47,
   "b": [
    { "rungs": [ [ "Advance payment", "Safest for exporter", "Buyer pays first; max risk on importer" ], [ "Letter of Credit (LC)", "Balanced", "Issuing bank pays on complying documents" ], [ "Documentary collection", "URC 522", "Banks handle papers only; DP or DA" ], [ "Open account", "Safest for buyer", "Goods ship first; max risk on exporter" ] ]
    },
    { "p": "Collections follow Uniform Rules for Collections (URC 522), not Uniform Customs and Practice (UCP 600)."
    }
   ]
  },
  {
   "t": "Two pillars of every LC",
   "at": 140,
   "b": [
    { "p": "Under UCP 600, every Letter of Credit is irrevocable once issued. Older UCP 500 allowed revocable credits."
    },
    { "sides": [ [ "Pillar 1: Independence", "Separate contract", "An LC stands apart from the underlying sale contract." ], [ "Pillar 2: Documents only", "Papers, not goods", "Banks check documents alone, never the cargo quality." ] ]
    },
    { "key": "Documents pay, never the goods."
    }
   ]
  },
  {
   "t": "The seven LC parties",
   "at": 222,
   "b": [
    { "head": [ "Party", "Role in the LC" ], "row": [ [ "Applicant", "Buyer who asks the bank to open the LC" ], [ "Issuing bank", "Buyer’s bank; sends LC via SWIFT MT 700" ], [ "Advising bank", "Checks apparent authenticity; no payment promise" ], [ "Beneficiary", "Exporter who ships and presents documents" ], [ "Confirming bank", "Adds second definite promise; pays without recourse" ], [ "Nominated bank", "Bank authorised to honour or negotiate documents" ], [ "Reimbursing bank", "Third bank that pays the nominated bank" ] ]
    }
   ]
  },
  {
   "t": "Non-parties and amendments",
   "at": 360,
   "b": [
    { "p": "A confirming bank may refuse to confirm and still advise the LC. Negotiation means buying complying documents early."
    },
    { "p": "Changing or cancelling an LC needs three to agree: issuing bank, confirming bank (if any), and beneficiary."
    },
    { "trap": "“Collecting bank, remitting bank, and trade agent are LC parties.” Wrong. Collecting and remitting banks belong to URC 522 collections; the buyer is the applicant."
    },
    { "trap": "“Partial acceptance of an amendment binds the rest.” Wrong. Partial acceptance counts as full rejection, and silent-acceptance clauses are ignored."
    }
   ]
  },
  {
   "t": "Four ways an LC pays",
   "at": 511,
   "b": [
    { "head": [ "Payment type", "How it works", "Honour or buy?" ], "row": [ [ "Sight LC", "Paid immediately on complying presentation", "Honour" ], [ "Acceptance LC", "Bank signs a usance draft for maturity", "Honour" ], [ "Deferred payment", "Paid on a future date with no draft", "Honour" ], [ "Negotiation LC", "Nominated bank buys documents early", "Negotiate" ] ]
    },
    { "p": "Negotiation can be restricted (one named bank) or freely negotiable (any bank)."
    },
    { "trap": "“A usance draft under an LC can be drawn on the buyer.” Wrong. LC drafts must be drawn on a bank, never on the applicant."
    }
   ]
  },
  {
   "t": "Revolving, red & green clause",
   "at": 609,
   "b": [
    { "head": [ "Special LC", "Core feature & risk" ], "row": [ [ "Revolving LC", "Amount refills by time or value; cumulative (unused rolls over) or non-cumulative" ], [ "Red clause LC", "Unsecured pre-shipment advance to exporter; risk sits on issuing bank and buyer" ], [ "Green clause LC", "Pre-shipment advance secured by goods stored in a warehouse with warehouse receipt" ] ]
    },
    { "key": "Red = unsecured pre-shipment cash; Green = secured by warehouse receipt."
    }
   ]
  },
  {
   "t": "Transferable & back-to-back",
   "at": 690,
   "b": [
    { "sides": [ [ "Transferable LC", "One LC, split once", "First beneficiary transfers once; substitutes invoice for margin." ], [ "Back-to-back LC", "Two separate LCs", "Second LC opens independently, backed by the first." ] ]
    },
    { "p": "Multiple second beneficiaries need partial shipments allowed. Transfer may cut amount, price, or dates; only insurance % may rise."
    },
    { "key": "Non-transferable LCs still allow assignment of proceeds (Art 39): money only, never shipment."
    }
   ]
  },
  {
   "t": "Standby LC and 2026 rules",
   "at": 790,
   "b": [
    { "p": "A Standby LC works like a bank guarantee: it pays only if the applicant defaults and the beneficiary presents a default statement."
    },
    { "p": "It may follow UCP 600 or International Standby Practices (ISP 98)."
    },
    { "p": "Under 2026 guarantee rules, the underlying deal must be allowed under the Foreign Exchange Management Act (FEMA), and the issuing bank reports quarterly in Form GRN."
    },
    { "key": "Commercial LC is meant to be drawn; Standby LC is meant to stay undrawn."
    }
   ]
  },
  {
   "t": "Case: transferable LC split",
   "at": 855,
   "b": [
    { "p": "Dubai buyer opens a transferable LC for USD 150,000 (10,000 shirts at USD 15), partial shipments allowed. Mumbai trader transfers to Mill A (6,000 at USD 12) and Mill B (4,000 at USD 11.50)."
    },
    { "calc": { "t": "Mill A transfer", "keys": [ "6000", "×", "12", "=" ], "a": "USD 72,000" }
    },
    { "calc": { "t": "Mill B transfer", "keys": [ "4000", "×", "11.5", "=" ], "a": "USD 46,000" }
    },
    { "calc": { "t": "Trader’s margin", "keys": [ "150000", "-", "72000", "-", "46000", "=" ], "a": "USD 32,000" }
    }
   ]
  },
  {
   "t": "Risks & the fraud exception",
   "at": 1041,
   "b": [
    { "head": [ "Risk", "How LC rules handle it" ], "row": [ [ "Discrepant papers", "Fix before expiry, or seek buyer’s waiver" ], [ "Issuing bank / country", "Add confirmation by a local confirming bank" ], [ "Bad goods shipped", "Bank still pays complying documents" ], [ "Unpaid red advance", "Loss falls on issuing bank and buyer" ] ]
    },
    { "p": "Banks are not liable for fake shipping papers, goods quality, postal delays, strikes, or wars. Only clear fraud or a court injunction stops payment."
    }
   ]
  },
  {
   "t": "Your turn",
   "at": 1151,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "1. Which is NOT an LC party: applicant, advising bank, collecting bank, or confirming bank?", "2. Which SWIFT message opens a documentary LC?", "3. A Surat USD 90,000 LC gives a 15% pre-shipment advance with no warehouse receipt. Name the type and amount.", "4. On a non-transferable LC, how can the exporter share the payout?", "5. Documents comply, but bearings are faulty with no court order. Must the bank pay?", "6. Can Mill A re-transfer USD 20,000 to its yarn supplier?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1151,
   "b": [
    { "ask": [ "1. Collecting bank. It belongs to URC 522 collections, not LCs.", "2. MT 700. Issuing banks open credits over SWIFT MT 700.", "3. Red clause LC; USD 13,500 (90,000 × 0.15). Unsecured advance means red clause.", "4. Assignment of proceeds (Art 39). Transfers payout only, not shipment.", "5. Yes, honour. Documents pay, not goods; only a court order stops payment.", "6. No. Transferable LCs transfer once; Mill A can only transfer back to the first beneficiary." ]
    }
   ]
  },
  {
   "t": "The night before the exam",
   "b": [
    { "gaps": [ [ "LC rulebook & status?", "UCP 600; every LC is irrevocable" ], [ "SWIFT code to issue?", "MT 700" ], [ "Who approves amendment?", "Issuing bank, confirming bank, beneficiary" ], [ "Payment type with no draft?", "Deferred payment LC" ], [ "Red vs Green clause?", "Red = unsecured; Green = warehouse receipt" ], [ "Max transfers allowed?", "Once only (back to first allowed)" ], [ "Share payout, non-transferable?", "Assignment of proceeds (Art 39)" ], [ "Standby rules & 2026 form?", "UCP 600 or ISP 98; Form GRN" ], [ "What stops complying payment?", "Clear fraud or court stay order" ] ]
    }
   ],
   "at": 1151
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture our Tiruppur exporter back at your desk with a brand-new buyer in Hamburg. Sixty thousand dollars of T-shirts, and she has never met him.
[10] Last class we saw her earlier buyer open an LC, a letter of credit. Today we follow the paper, not the goods, and see what that bank promise really is. LC questions came in six of the seven exam cycles we studied.
[25] Keep that Hamburg order on the board: sixty thousand dollars, two strangers across two countries.
[31] Would you advise her to ship first and trust him, or demand the money upfront and risk him walking away?
[41] Keep that open. By the end of the class, you'll give her a third answer, and name the exact kind.
## Chapter 1 · Four ways to get paid
[47] There are four ways to get paid in trade. Put them on a ladder, safest for the exporter at the top.
[53] Top rung: advance payment. The buyer pays before shipment. Safest for her, riskiest for him.
[60] Bottom rung: open account. She ships, and he pays later. Safest for him, riskiest for her.
[67] In between, two rungs where banks handle the documents. Quick check: which is safer for her, a collection or a letter of credit?
[78] The letter of credit. In a collection, banks only pass the documents; the buyer may still refuse. In an LC, a bank promises to pay.
[87] A documentary collection comes in two forms: DP, documents against payment, where the buyer gets the shipping papers only after paying, and DA, documents against acceptance, where he signs a usance bill and pays later. Collections follow a separate ICC rule book called URC, Uniform Rules for Collections, five twenty-two.
[111] Notice the risk trap on this ladder: advance payment puts maximum risk on the importer, while open account puts maximum risk on the exporter.
[120] Here's the promise in one line. An LC is the issuing bank's definite promise to pay, against documents that comply.
[128] Comply means the documents meet the LC's terms. The right description, amounts and dates, on paper.
[135] UCP six hundred is the rule book for LCs from the ICC, the International Chamber of Commerce. Each LC says it follows it. Under it, every LC is irrevocable, even if it doesn't say so.
[148] Irrevocable means it can't be cancelled or changed without the exporter agreeing. There is no revocable credit.
[155] Older papers still contrast the two. Under the older rules, UCP five hundred, a revocable credit could be amended or cancelled by the issuing bank at any moment, without notice to the beneficiary. UCP six hundred dropped revocable credits altogether.
[171] And two ideas carry the whole subject. First, the LC is separate from the sale contract. The bank isn't bound by what buyer and seller agreed.
[182] Second, write one line on the board: documents pay, never the goods. The bank never checks the goods, whatever people assume. Banks deal in documents, not goods.
[193] Climb the ladder for me. One. Which rung is riskiest for the exporter?
[201] Open account. Two, the uncomfortable one. The goods arrive damaged, but the documents comply. Must the bank pay?
[213] Yes. Documents pay, never the goods. So an LC is a bank's promise, paid on documents, separate from the sale.
## Chapter 2 · The relay
[222] Now the cast of banks.
[227] Picture a relay race, with four runners in a row.
[230] On the left, the buyer. He asks his bank to open the LC. He's the applicant.
[236] His bank is the issuing bank. It makes the promise, and it is bound from the moment it issues the LC.
[243] You will also see it called the opening bank in exam options; opening bank and issuing bank mean the exact same bank.
[250] The issuing bank sends the LC to a bank in India, near the exporter. That's the advising bank.
[257] How does that credit travel from the issuing bank to the advising bank? Over SWIFT, using message type MT seven hundred, the standard code for issuing a documentary letter of credit.
[268] This code has come up repeatedly in past exams, including June twenty twenty-three, July twenty twenty-four, and June twenty twenty-six.
[277] And on the right, our exporter, in whose favour the LC is opened. She's the beneficiary.
[283] Quick check. The advising bank passes on the LC. Does it also promise to pay?
[291] No. Hold one simple rule here: advising passes paper, confirming adds a promise. The advising bank only checks that the LC itself looks genuine, and that its advice matches. No promise to pay.
[306] Now watch it run. The LC travels out: buyer, his bank, our Indian bank, the exporter.
[313] She ships, and hands the documents to her bank: invoice, bill of lading, insurance. They run back to the issuing bank, then to the buyer.
[322] And the money runs out to her. The issuing bank pays, and the buyer pays his bank.
[328] Quick check. Who holds the documents at the very end?
[334] The buyer. He needs them to take his goods.
[337] Now, what if she doesn't trust the issuing bank, or its country? She asks the buyer for a confirmed LC. The issuing bank then asks an Indian bank to add its own promise.
[348] The confirming bank's promise is in addition to the issuing bank's. Two banks now promise her. And if it negotiates, meaning it buys her documents early, it's without recourse: it can't claim the money back from her.
[362] And if the Indian bank won't confirm? It tells the issuing bank at once. It may still advise the LC, without its promise.
[370] The nominated bank is the bank where she can present documents and get paid. Often, it's the same Indian bank. Unless it has confirmed, or agreed, it doesn't have to pay.
[382] Negotiation means the nominated bank buys her documents, paying her before the issuing bank pays it back.
[389] Sometimes a third bank pays the nominated bank, for the issuing bank. That's the reimbursing bank, more on it next class. And that's the whole cast of banks.
[403] Watch the negative trap that has come up in past exams, in July twenty twenty-four and December twenty twenty-six: questions asking which party is not part of a letter of credit.
[414] A collecting bank and a remitting bank belong to documentary collections under URC five twenty-two, not to an LC, and a trade agent is not a party either.
[425] Do not get tripped up on the buyer: the buyer is the applicant, and the applicant is definitely a party to the credit.
[432] Who can change the LC? Not the buyer and his bank alone. To amend or cancel, three must agree: issuing bank, confirming bank if any, and beneficiary.
[443] Can she accept half an amendment? No. Accepting part of it means rejecting all of it. And "accepted unless rejected in five days" is simply ignored.
[454] What are banks not responsible for? Whether her shipping papers are genuine, the goods themselves, delays in the post, strikes, wars.
[462] Careful. The advising bank checks the LC looks real. No bank answers for whether the shipping papers are real. Banks still check that they look right on their face.
[473] Name the players. One. Who asks for the LC to be opened?
[480] The applicant, the buyer. Two. Which bank adds a second promise?
[488] The confirming bank. Three, a fairness check. The advising bank finds the documents comply but doesn't pay. Has it broken a promise?
[500] No. It never promised. Keep that line close: advising passes paper, confirming adds a promise, while the issuing bank made the first promise.
## Chapter 3 · How she gets paid
[511] On to how the money is paid. Quick check: who must agree to amend an LC?
[520] Issuing bank, confirming bank, and beneficiary. Now a quick refresher from JAIIB. A bill of exchange, or draft, is a written order to pay.
[531] At sight, it's paid when shown. Usance means paid later, on its due date, the maturity. Every LC must say which of four ways it pays.
[540] Sight: paid when compliant documents are presented. Acceptance: the bank signs her draft, promising to pay at maturity. That's accepting it.
[551] Deferred payment: also paid later, but with no draft. Just the bank's promise to pay on a date. Keep one short line on the board: acceptance signs a draft, deferred has none.
[564] Paying in any of these first three ways, the rules call honour.
[568] One rule on drafts. An LC can't ask for a draft drawn on the applicant. Drafts go on a bank.
[576] Negotiation: a bank buys the documents and pays early. Restricted, if only one named bank may do it. Freely negotiable, if any bank may.
[586] Match the payment. Paid later, but with no draft?
[592] Deferred payment. Two, mind the drawee. Can an LC ask for a draft drawn on the buyer?
[602] No. Drafts go on a bank. Remember the short rule: acceptance signs a draft, deferred has none.
## Chapter 4 · Special types, by story
[609] Special credits next. Back to her documents: a bank buys them and pays early. What is that?
[620] Negotiation. Now, stories. A buyer reorders the same goods every month. Must he open a new LC each time?
[632] No. One LC that refills itself after each use. A revolving LC.
[638] It can refill by time, such as every month, or by value after each drawing, and it may be cumulative, where an unused balance carries forward, or non-cumulative, where it lapses.
[651] She needs cash to buy cotton before she ships. Can the LC help?
[658] Yes. A red clause lets the bank advance her money before shipment. If that advance is secured by goods warehoused in the bank's name, it's a green clause.
[668] Under a green clause credit, the exporter must show the goods stored in a warehouse, usually in the bank's name, with a warehouse receipt, before drawing the advance.
[679] Red clause and green clause credits have come up in past exams from June twenty twenty-three right through December twenty twenty-six, often as a short story about an advance before shipment. Hold this one line: red is advance alone, green adds the warehouse receipt.
[696] Who carries the risk if she takes the red-clause advance and never ships? Think it through.
[705] The issuing bank, and so the buyer who asked for the clause.
[710] Now a trader in Mumbai. He buys from a mill in Coimbatore and sells to Dubai. He has an LC from Dubai. How does the mill get paid?
[723] Two answers. If the Dubai LC says transferable, the trader asks his bank to pass part of it to the mill. He's the first beneficiary; the mill, the second.
[734] It can be transferred only once. To more than one mill? Only if the LC allows partial drawings or shipments.
[741] The transfer may cut the amount, the unit price and the dates. Only the insurance percentage may go up.
[748] The mill's invoice is cheaper. So the trader replaces it with his own invoice, and keeps the difference. That's his margin.
[755] Even when a credit is not marked transferable, the beneficiary can still assign the proceeds to someone else under Article thirty-nine of UCP six hundred; that passes only the right to receive the money, never the right to ship or perform.
[771] Or, his own bank opens a second, new LC for the mill, backed by the Dubai one. That's back-to-back. Two separate credits.
[783] Last type. A standby LC. The buyer pays the seller as usual. The bank pays only if he fails, when the seller sends a statement of default.
[793] So it works like a guarantee. It can follow UCP six hundred, or its own rules, ISP ninety-eight, the International Standby Practices.
[803] Many older notes list special RBI conditions for import standbys. Not any more. Under the twenty twenty-six guarantee rules, two things matter.
[813] The deal behind it must be allowed under FEMA. And the issuing bank reports it every quarter, in Form GRN, RBI's quarterly guarantee return.
[824] Name the credit from the need. One. An advance before shipment?
[831] Red clause. Two. Advance secured by goods in the bank's name?
[839] Green clause. Three, two credits at once. Separate credits, one backing the other?
[848] Back-to-back. That's the method: read the story, then name the LC. Each type answers one need.
[855] Now let's work through a branch case in today's multi-step style, where you derive the middle numbers yourself.
[862] A Dubai importer opens an irrevocable, transferable letter of credit through his bank in Dubai for one hundred fifty thousand dollars, covering ten thousand cotton shirts at fifteen dollars each, with partial shipments allowed, advised by South Bank in Mumbai. The Mumbai trader asks South Bank to transfer part of the credit to two Coimbatore mills: Mill A for six thousand shirts at twelve dollars each, and Mill B for four thousand shirts at eleven point five dollars each.
[891] Step one: who is the applicant, and who is the first beneficiary?
[901] The Dubai importer is the applicant, and the Mumbai trader is the first beneficiary; the Dubai bank is the issuing bank, and South Bank is the advising bank.
[911] Step two: find the total dollar value transferred to both mills. For Mill A, enter six thousand, times, twelve, equals; for Mill B, enter four thousand, times, eleven point five, equals; then add the two totals. Give the keys a go yourself before I go on.
[941] Seventy-two thousand dollars for Mill A, plus forty-six thousand dollars for Mill B, equals one hundred eighteen thousand dollars transferred in total.
[951] Step three: when both mills ship and the Mumbai trader substitutes his own invoice for one hundred fifty thousand dollars, what is his margin? Enter one hundred fifty thousand, minus, one hundred eighteen thousand, equals.
[972] Thirty-two thousand dollars. Notice how the question makes you compute both mill totals first before you can reach the margin.
[980] Step four: Mill A now asks to transfer twenty thousand dollars of its share to a cotton yarn supplier. Should the bank allow it?
[994] No. Splitting between two second beneficiaries is allowed because partial shipments are permitted, but a second beneficiary can never transfer the credit onward to a third party. Mill A could only give it back to the trader, the first beneficiary.
[1010] Step five: before shipment, the Dubai importer hears a rumour of stitching defects and tells the Dubai bank to cancel the credit at once. Can the Dubai bank cancel it?
[1026] No. Under UCP six hundred every credit is irrevocable, so cancellation needs the agreement of the issuing bank, confirming bank if any, and beneficiary, and documents pay, never the goods.
## Chapter 5 · What can go wrong
[1041] Next up: risks and disputes. Transferable: how many times?
[1050] Once. Now, the risks. The biggest for an exporter: documents that don't comply. Then the bank may refuse to pay. She can correct them before expiry. Or the issuing bank may ask the buyer to waive them.
[1065] Second, the issuing bank or its country may fail, or block payments. That's what confirmation covers.
[1072] Third, disputes over bad goods. The goods were bad, so surely the buyer can stop payment? No. Courts stop it only in rare cases: clear fraud the bank knows of, or harm that can't be undone. That's the fraud exception.
[1088] Watch one operational twist if a dispute does reach court and the court actually issues a stay order: the issuing bank cannot ignore a court injunction; it must hold payment and wait for further court orders.
[1102] Fourth, a red-clause advance that is never repaid. The issuing bank, and its buyer, bear that.
[1109] Two on risk. Which risk does confirmation cover?
[1116] Issuing bank and country risk. Two, a common exam trap. The goods are poor, the documents comply, no fraud. Can the buyer stop payment?
[1129] No. Documents pay, never the goods. Everything in this lesson points one way: an LC pays on correct paper. Get the documents right.
## Close
[1140] Back to Tiruppur. Ship first, or money first? Neither. A third way: ask the buyer for an LC. And since she doesn't know his bank, a confirmed one.
[1151] Before we draw the closing map, six past-exam questions in mixed formats.
[1156] Question one: which of these four banks is not a party to a letter of credit: issuing bank, confirming bank, reimbursing bank, or collecting bank?
[1172] Collecting bank; it belongs to a documentary collection under URC five twenty-two, not a letter of credit.
[1179] Question two, no options: which SWIFT message code does an issuing bank use to transmit a newly opened documentary letter of credit?
[1192] MT seven hundred, the standard SWIFT message for issuing a documentary credit.
[1198] Question three, statement check: one, a deferred payment credit pays on a specified future date; two, it requires a usance draft drawn on the buyer; three, honouring it is the issuing bank's definite undertaking. Which statements are correct?
[1221] Only one and three; acceptance signs a draft, deferred has none, and an LC can never call for a draft drawn on the applicant.
[1231] Question four, short case without options: a Surat textile exporter receives an irrevocable credit for ninety thousand dollars allowing a fifteen percent pre-shipment advance with no warehouse receipt required. Name the credit type, and the maximum advance in dollars. Try it on the calculator; stop the video if you need longer.
[1263] Red clause letter of credit, and thirteen thousand five hundred dollars; red is advance alone, green adds the warehouse receipt.
[1272] Question five, branch scenario: a Pune exporter's credit is not transferable. Can she still let her Nashik supplier receive part of the money?
[1285] Yes, by assigning the proceeds, Article thirty-nine: money only, not the right to ship.
[1292] Question six, branch scenario: a Chennai importer finds faulty bearings in imported machinery, though all shipping documents comply with the credit, and asks his issuing bank to stop payment with no court order. What must the bank do?
[1311] Honour the complying documents; banks deal in documents, not goods, and stop payment only if a court issues a stay order for established fraud or irretrievable injustice.
[1322] Now read the board back yourself. First node: the parties, and who promises?
[1332] Applicant, issuing, advising, confirming, nominated, beneficiary, where advising passes paper, confirming adds a promise. Second node: the types?
[1348] Sight, acceptance, deferred, negotiation; revolving, red and green, transferable, back-to-back, standby. Third node: the risks?
[1363] Documents pay, never the goods; plus issuing bank and country risk, fraud, and the red-clause advance. That's the whole board.
[1372] Homework. Draw the relay from memory: three lanes, and one promise badge for each bank that promises.
[1378] Next class, we open the UCP articles that get asked, starting with how many days a bank has to examine the documents.
[1386] Good run through the whole LC picture today. Keep those four hooks on the desk, and we'll examine the documents next time.
[1392] Until the next one, keep studying with OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
