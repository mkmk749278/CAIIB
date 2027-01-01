# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A07 · 2027-01-01 21:07 IST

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
 "id": "A07",
 "title": "Incoterms 2020: all 11 rules & LC desk",
 "line": "Place all 11 rules on one road and check LC insurance.",
 "video": "A07",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Incoterms 2020 (11 rules)", "arms": [ [ "What they set", [ "Delivery point and risk transfer", "Who pays which costs", "Export and import customs" ] ], [ "Four groups", [ "E: seller’s door (least)", "F: main freight on buyer", "C: risk early, cost paid", "D: delivered at destination" ] ], [ "Transport mode", [ "4 sea and inland waterway only", "7 work for any mode", "Containers fit FCA and CIP" ] ], [ "Insurance & LC", [ "Only CIF and CIP need cover", "Minimum 110% of CIF or CIP", "Dated on or before shipment" ] ] ] }
    }
   ]
  },
  {
   "t": "What Incoterms 2020 decide",
   "at": 190,
   "b": [
    { "p": "Published by the International Chamber of Commerce (ICC), Incoterms 2020 took effect on 1 January 2020. They are not law; write the version into the contract."
    },
    { "sides": [ [ "Incoterms decide", "3 contract duties", "Where delivery and risk pass, who pays costs, and who clears export and import customs." ], [ "Sales contract decides", "Outside Incoterms", "Price, how or when payment is made, and when ownership passes." ] ]
    },
    { "key": "Risk (who bears loss) and cost (who pays freight) are two separate things."
    }
   ]
  },
  {
   "t": "The road: E and F rules",
   "at": 332,
   "b": [
    { "head": [ "Rule", "Delivery & risk point", "Key duty" ], "row": [ [ "EXW (Ex Works)", "Seller’s premises", "Least for seller; buyer loads and clears export" ], [ "FCA (Free Carrier)", "Handed to buyer’s carrier", "Seller loads if at own premises; clears export" ], [ "FAS (Free Alongside Ship)", "Next to ship at port", "Buyer pays main sea freight" ], [ "FOB (Free on Board)", "Loaded on board ship", "Buyer pays main sea freight" ] ]
    },
    { "key": "In all F rules, the seller is free of main freight; the buyer pays it."
    }
   ]
  },
  {
   "t": "C rules split risk from cost",
   "at": 378,
   "b": [
    { "key": "C rules split the baton from the bill: risk passes early, cost runs to destination."
    },
    { "head": [ "Rule", "Risk passes at", "Seller pays to destination" ], "row": [ [ "CFR", "On board ship", "Main sea freight" ], [ "CIF", "On board ship", "Main sea freight + insurance" ], [ "CPT", "First carrier", "Main carriage" ], [ "CIP", "First carrier", "Main carriage + insurance" ] ]
    },
    { "trap": "“Under CIF, the seller insured the cargo, so sea loss is hers.” Wrong. Risk passes on board at shipment; under Uniform Customs and Practice (UCP 600) Article 5, banks pay compliant documents."
    }
   ]
  },
  {
   "t": "D rules: delivered at end",
   "at": 426,
   "b": [
    { "head": [ "Rule", "Delivery & risk point", "Special point" ], "row": [ [ "DAP (Delivered at Place)", "Destination, ready to unload", "Buyer unloads goods" ], [ "DPU (Delivered at Place Unloaded)", "Destination, unloaded", "Only rule where seller unloads; replaced DAT" ], [ "DDP (Delivered Duty Paid)", "Destination, import cleared", "Most for seller (best deal for buyer)" ] ]
    },
    { "key": "EXW leaves export clearance to the buyer; DDP leaves import clearance to the seller."
    }
   ]
  },
  {
   "t": "Transport modes and containers",
   "at": 537,
   "b": [
    { "key": "Four touch the ship; seven travel any way (11 rules in 4 groups, not old 13)."
    },
    { "sides": [ [ "Sea & waterway only (4)", "FAS, FOB, CFR, CIF", "Use the ship itself as the delivery point." ], [ "Any mode (7)", "EXW, FCA, CPT, CIP, DAP, DPU, DDP", "Work for air, rail, road, sea, or multimodal." ] ]
    },
    { "trap": "“Use FOB or CIF for containers.” Wrong. Containers are handed over at a terminal before loading, so ICC says FCA and CIP fit better."
    }
   ]
  },
  {
   "t": "Insurance: CIF vs CIP",
   "at": 625,
   "b": [
    { "key": "CIF wears C, CIP wears A, both at 110%."
    },
    { "p": "Only CIF and CIP require the seller to buy insurance for the buyer. Cover must be in the contract currency and at least 110% of CIF or CIP value (UCP 600 Article 28)."
    },
    { "sides": [ [ "CIF (sea bulk)", "Institute Cargo Clauses C", "Basic minimum cover unless parties agree otherwise." ], [ "CIP (manufactured)", "Institute Cargo Clauses A", "Wide all-risks cover under the 2020 upgrade." ] ]
    }
   ]
  },
  {
   "t": "CIF price and 110% cover",
   "at": 723,
   "b": [
    { "p": "Tiruppur knitwear to Rotterdam: FOB value USD 45,000, sea freight USD 2,400, insurance premium USD 600."
    },
    { "calc": { "t": "CIF price (Cost + Insurance + Freight)", "keys": [ "45000", "+", "2400", "+", "600", "=" ], "a": "USD 48,000" }
    },
    { "calc": { "t": "Minimum insurance cover (110%)", "keys": [ "48000", "×", "1.1", "=" ], "a": "USD 52,800" }
    },
    { "trap": "Taking 110% of FOB gives USD 49,500, which is wrong. Always apply 110% to the full CIF or CIP value."
    }
   ]
  },
  {
   "t": "Checking documents at LC desk",
   "at": 805,
   "b": [
    { "head": [ "Letter of credit (LC) check", "What the bank verifies" ], "row": [ [ "LC states CIF or CIP", "Seller must present an insurance document" ], [ "LC states FOB or FCA", "Buyer insures; no seller insurance document needed" ], [ "Insurance date (Art 28)", "Not after shipment date, unless cover started by then" ], [ "Bill of lading freight (C/D)", "Usually marked “freight prepaid”" ], [ "Bill of lading freight (F)", "Usually marked “freight collect”" ] ]
    }
   ]
  },
  {
   "t": "Worked case: Coimbatore CIP",
   "at": 917,
   "b": [
    { "p": "A pump maker ships a container on CIP Hamburg, Incoterms 2020 under an LC. Carrier price 31,000 euros, carriage 1,800, insurance 200."
    },
    { "steps": [ [ "1. CIP price", "31,000 + 1,800 + 200 = 33,000 euros." ], [ "2. Cover (110%)", "33,000 × 1.1 = 36,300 euros, Institute Cargo Clauses A." ], [ "3. Depot drop", "Forklift drops it after carrier takes charge: buyer’s risk." ], [ "4. Policy date", "Dated 2 days after shipment with no earlier cover: rejected (Art 28)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six quick questions",
   "at": 1033,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Under CPT, where does risk pass: at the destination or when goods go to the first carrier?", "A CIF price is 1,25,400 dollars and the LC is silent on insurance amount. What is the minimum cover?", "How many Incoterms 2020 rules exist, and in how many groups?", "In which single rule is export customs clearance the buyer’s job?", "Which of these is not a sea-only rule: FAS, FOB, CFR, or FCA?", "A CIP price is 30,000 euros. What is the minimum insurance cover?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1033,
   "b": [
    { "ask": [ "First carrier. CPT is a C rule: risk passes early, though the seller pays carriage.", "USD 1,37,940. Multiply 1,25,400 by 1.1 for the 110% UCP 600 minimum.", "11 rules in 4 groups (E, F, C, and D).", "EXW. In all other ten rules, the seller clears export customs.", "FCA. It works for any mode of transport.", "33,000 euros. Minimum cover is 110% of CIP: 30,000 × 1.1." ]
    },
    { "p": "Missed one? Revisit only that page, not the whole set."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1142,
   "b": [
    { "p": "Cover the right column. Say each answer aloud, then check."
    },
    { "gaps": [ [ "Least vs most for seller?", "EXW (least) vs DDP (most)" ], [ "Only rule seller unloads?", "DPU (replaced DAT in 2020)" ], [ "4 sea-only rules?", "FAS, FOB, CFR, CIF" ], [ "Better rules for containers?", "FCA and CIP" ], [ "Rules needing seller insurance?", "CIF (Clauses C) and CIP (Clauses A)" ], [ "Minimum insurance cover?", "110% of CIF or CIP (UCP 600 Art 28)" ], [ "Insurance document date rule?", "Not later than shipment date" ], [ "Who clears export / import?", "Seller export (except EXW); buyer import (except DDP)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Three letters on a sales contract decide who eats the loss when a ship's container goes overboard in a storm.
[7] A calculator will help today, but only for one small job at the end.
[12] Think back to your branch desk: whether you handle export and import files every day or have never touched one, you're in the right place.
[20] Because today's topic is Incoterms, and the exam keeps coming back to it. Incoterms questions have turned up in almost every recent paper, and in December twenty twenty-three as a full case study.
[34] Only eleven rules, and one road on the board holds all of them.
## Opening
[39] So, picture this. A knitwear exporter from Tiruppur. She has a buyer in Rotterdam, in the Netherlands. The deal is for forty-eight thousand US dollars, and it's backed by a letter of credit opened by the buyer's bank.
[52] In the contract and in the LC, the price is written like this: CIF Rotterdam, Incoterms twenty twenty. Keep that line on the board. We'll come back to it again and again.
[65] Now, she packs the goods, sends them to Chennai port, and the container is loaded on the ship. She gets the bill of lading. Everything looks perfect.
[74] Two days later, there's a storm at sea. And her container goes overboard. Lost. All forty-eight thousand dollars of knitwear, at the bottom of the sea.
[86] Next morning she's at your branch, very worried, asking whether she will still get her money and whose loss this is.
[93] So tell me: under CIF, whose loss is it? The seller's, or the buyer's?
## Chapter 1 · What a three-letter word decides
[103] The name pulls most people one way. CIF means cost, insurance and freight. She paid the freight, she bought the insurance, so the sea journey feels like her job, and the loss feels like hers.
[116] And a few of you are thinking, hmm, wait. Maybe once the goods are on the ship, they're the buyer's problem.
[123] Well, that second group is right. Under CIF, the risk moves to the buyer the moment the goods are on board the ship at the port of shipment. Here, Chennai. After that, the sea is the buyer's risk.
[137] So why does the seller pay for freight and insurance at all? She is paying for a journey that is already at the buyer's risk. She arranges the ship and buys the insurance, but the insurance protects the buyer.
[150] So what happens now? She hands her documents to the bank. The bill of lading, the invoice, the insurance policy. If they match the LC, the bank pays. Remember, banks deal with documents, not goods. That's UCP, Uniform Customs and Practice, six hundred, article five.
[169] And the buyer? He gets the insurance policy along with the documents. So he claims from the insurer. Nobody is left holding the loss. That's the whole point.
[180] If you said "seller", don't feel bad. Almost everybody does the first time. The word "insurance" in the name makes it sound like the seller is carrying the risk. She isn't.
[190] So, what is an Incoterm? It's a set of rules published by the International Chamber of Commerce, the ICC. Three letters, a place, and the version. Like CIF Rotterdam, Incoterms twenty twenty.
[205] And those three letters answer three questions for the buyer and seller: where the seller delivers and risk passes, who pays which costs, and who handles export and import customs.
[217] Listen carefully to this boundary. Incoterms do not decide the price. They don't decide how or when payment is made. And they don't decide when ownership of the goods passes. That's for the sales contract.
[230] Also, Incoterms are not law. They apply only when the parties write them into the contract. That's why we always add the version, Incoterms twenty twenty. An old contract could still say twenty ten.
[244] And the version we follow today is Incoterms twenty twenty. It came into force on the first of January, twenty twenty. ICC has only just begun work on the next version, so for your exam, twenty twenty is the answer.
[258] So the storm at Chennai has taught us the key idea already: risk and cost are two different things. Hold on to that.
[266] Now stretch for a second if you like. Part two is the picture that holds all eleven rules. I need full attention for this one.
## Chapter 2 · The road
[273] So, here's our picture. A road. On the left, the seller's door. On the right, the buyer's door. And seven stops in between. Let me walk you through them.
[284] Stop one, the seller's own premises. Stop two, the goods are handed over to the carrier. Stop three, alongside the ship at the port. Stop four, on board the ship.
[296] Then comes the sea, or the air, or the long road. Stop five, the goods arrive at the destination, ready to be unloaded. Stop six, unloaded. And stop seven, cleared through import customs, with the duty paid.
[310] And two markers move on this road. The red baton is the risk. Wherever the baton is handed over, from there, any loss is the buyer's. The blue line is the cost. It shows how far the seller pays.
[323] Now let's put the eleven rules on the road, from the seller's door to the buyer's door. Just watch, don't write. The card at the end has all of it.
[332] First, EXW. Ex Works. The seller just keeps the goods ready at her own premises. The buyer comes, loads the truck, and does everything after that. Even the export clearance. This is the least the seller can do.
[347] Next, FCA. Free Carrier. The seller hands the goods to the carrier the buyer has chosen. If that happens at the seller's own premises, the seller also loads them. And she clears them for export.
[361] FAS, Free Alongside Ship. The goods are placed next to the ship at the port of shipment. And FOB, Free on Board. The goods are loaded on board the ship. In all these F rules, the buyer pays the main freight.
[378] Now the C rules. These are the clever ones. CFR, cost and freight. And CIF, cost, insurance and freight. The risk passes on board the ship, same place as FOB. But the seller pays the freight all the way to the destination port.
[397] Then CPT, Carriage Paid To. And CIP, Carriage and Insurance Paid To. Here the risk passes when the goods are handed to the first carrier. But again, the seller pays the carriage up to the destination.
[412] So see what happens with the C rules: C rules split the baton from the bill. The baton is handed over at the start, but the blue line keeps running to the end. That's exactly where our Tiruppur exporter's case sits.
[426] And finally, the D rules. Delivered. DAP, Delivered at Place. The goods arrive at the destination, ready to be unloaded, and the buyer unloads them.
[437] DPU, Delivered at Place Unloaded. Same, but the seller also unloads them. It's the only rule where the seller unloads at the destination. And DDP, Delivered Duty Paid. The seller even clears import customs and pays the duty. This is the most the seller can do.
[458] So, EXW at one end, seller does the least. DDP at the other end, seller does the most. Everything else sits in between. December twenty twenty-five asked this three different ways, and one paper turned it round: which rule is the best deal for the buyer? Same answer, DDP.
[478] And customs gives us one clean line: EXW leaves export to the buyer, DDP leaves import to the seller. Export clearance is the seller's job in every rule except EXW. Import clearance is the buyer's job in every rule except DDP.
[496] Easy way to remember the four groups: E for exit, the goods leave from the seller's door. F for free, the seller is free of the main freight. C for carriage paid, but the risk has already gone. And D for delivered, right there at the destination.
[512] Try the road on a new rule. Under CPT, where does the risk pass: at the destination, because carriage is paid till there, or when the goods go to the carrier?
[528] When it's handed to the first carrier. It's a C rule: C rules split the baton from the bill, same story as CIF.
[537] Now look at the road once more for one short rule: four touch the ship, seven travel any way. Four of these rules use the ship itself as the point: FAS alongside the ship, and FOB, CFR and CIF on board. Those four are only for sea and inland waterway transport. The other seven work for any mode, even air, rail or road, or more than one together.
[566] Watch a common trap with containers. A container is usually handed over at the container terminal, before it goes on board. So for container cargo, ICC says FCA and CIP fit better than FOB and CIF.
[582] And how many rules in all? Eleven, in four groups, E, F, C and D. Seven for any mode, four for sea. In July twenty twenty-four that question came up again and again: how many rules, how many groups. Don't let anyone tell you thirteen. Thirteen was the old two thousand set.
[602] One more thing that changed in twenty twenty. There used to be a rule called DAT, Delivered at Terminal. In twenty twenty it became DPU, because now the goods can be unloaded at any place, not only a terminal.
[616] That was the heaviest part. Eleven rules, one road. Now the part that touches your desk at the branch: insurance and the LC.
## Chapter 3 · Insurance and the bank's desk
[625] So, in which rules does the seller have to buy insurance? Only two. CIF and CIP. The letter I in the name is the clue. In every other rule, if anybody insures the goods, it's the buyer, for his own protection.
[643] December twenty twenty-six asked it plainly: under CIF, whose job are the cost, the insurance and the freight? The seller's. Just don't let that pull the risk along with it.
[656] And for the twenty twenty change, keep this line: CIF wears C, CIP wears A, both at one hundred and ten percent. Under CIP, the seller must buy wide cover, the Institute Cargo Clauses A, the all-risks kind. Under CIF, the minimum is still Clauses C, the basic kind, unless the parties agree something else.
[681] Why the difference? ICC's thinking is this. CIF is used a lot for bulk commodities at sea, where basic cover is the custom. CIP is used more for manufactured goods. So CIP got the bigger umbrella.
[697] And how much cover? At least one hundred and ten percent of the contract price. Not one hundred. One hundred and ten. And the cover must be in the currency of the contract.
[707] The LC side says the same thing. Under UCP six hundred, article twenty-eight, if the LC is silent on the amount, the cover must be at least one hundred and ten percent of the CIF or CIP value.
[723] Now let's run the numbers on your calculator. Our exporter's price: her goods on board at Chennai cost forty-five thousand dollars, her FOB value. Sea freight to Rotterdam, two thousand four hundred. Insurance premium, six hundred.
[737] Add them up. Forty-five thousand, plus two thousand four hundred, plus six hundred. Forty-eight thousand dollars. That's her CIF price. Cost, plus insurance, plus freight. The name is the formula.
[751] Now the minimum insurance cover. Forty-eight thousand, into one point one, equals. Fifty-two thousand eight hundred dollars. Simple. The same multiplier habit as before, no percent key needed.
[765] Your turn. A CIP price of thirty thousand euros. What's the minimum cover? Pause the video and press the keys.
[783] Thirty thousand, into one point one. Thirty-three thousand euros.
[788] Watch where people slip here. A common mistake is taking one hundred and ten percent of the FOB value. That's wrong. The base is the CIF or CIP value. On our numbers, FOB would give you forty-nine thousand five hundred, the wrong option.
[805] Now think about what this means at the LC desk. If the LC says CIF or CIP, the seller's documents must include an insurance document. If it says FOB or FCA, the buyer insures, so the seller won't send one.
[821] And the insurance document must not be dated after the shipment date, unless it shows the cover started by then. Cover that starts after the goods have sailed is no cover at all. That's also article twenty-eight.
[834] And the bill of lading usually tells you who paid the freight. Under C and D rules you'd usually see "freight prepaid". Under F rules, "freight collect". It's a quick way to see whether the documents fit the term.
## Recap and practice
[847] So let's go back to Tiruppur. Under CIF, the risk passed on board at Chennai. Her documents comply, so the LC pays her. The buyer claims on the insurance. Her lost container is the buyer's problem, and the buyer is covered.
[862] Three quick ones before the case. Answer each before I do.
[866] One. Under which rule does the seller carry the most obligations?
[875] DDP. Delivered Duty Paid. Even import duty.
[879] Two. Which rule replaced DAT in twenty twenty?
[887] DPU. Delivered at Place Unloaded.
[890] Three. A CIF price of one lakh twenty-five thousand four hundred dollars. The LC says nothing about the insurance amount. What's the minimum cover?
[910] One lakh twenty-five thousand four hundred, into one point one. One lakh thirty-seven thousand nine hundred and forty dollars.
[917] Before the round, one branch file in today's style. A Coimbatore pump maker ships a container to Hamburg on CIP Hamburg, Incoterms twenty twenty, under an LC from the buyer's bank. The container is handed to the carrier at an inland container depot.
[934] Step one: her price to the carrier is thirty-one thousand euros, the carriage to Hamburg one thousand eight hundred, the insurance premium two hundred. What is her CIP price?
[953] Thirty-one thousand plus one thousand eight hundred plus two hundred: thirty-three thousand euros.
[959] Step two: the LC says nothing about the insurance amount. What minimum cover, and what kind of cover, does CIP ask for?
[977] Thirty-three thousand into one point one: thirty-six thousand three hundred euros. And under CIP, wide cover: Institute Cargo Clauses A, unless the parties agree otherwise.
[989] Step three: a forklift drops the container at the depot after the carrier has taken charge. Whose risk?
[999] The buyer's. Under CIP the risk passes when the goods are handed to the first carrier, even though she pays the carriage to Hamburg.
[1008] Step four: her insurance document is dated two days after the shipment date and does not show that cover started earlier. Will the documents pass?
[1022] No. The insurance must be dated no later than the shipment date, unless it shows the cover started by then. UCP six hundred, article twenty-eight.
[1033] Now the past-exam round: five questions in the forms the paper uses today.
[1038] Question one: how many Incoterms twenty twenty rules are there, and in how many groups?
[1048] Eleven rules, four groups: E, F, C and D.
[1053] Question two, three statements. One: under CIF, the risk passes when the goods reach the destination port. Two: under CIP, the seller's default insurance is Institute Cargo Clauses A. Three: FAS may be used for air cargo. Which are correct?
[1080] Only two. CIF risk passes on board at the port of shipment, and FAS is a sea rule.
[1088] Question three, the negative form. Which of these is not a sea-only rule: FAS, FOB, CFR, FCA?
[1103] FCA. It works for any mode.
[1106] Question four: in which single rule is export clearance the buyer's job?
[1116] EXW. In every other rule, the seller clears for export.
[1121] Question five: for container cargo handed over at a terminal, which two rules does the ICC say fit better than FOB and CIF?
[1135] FCA and CIP. The container leaves the seller's hands before it goes on board.
[1142] So here's the whole lesson on one card. Step one: three letters decide three things. Where risk passes, who pays, who clears customs.
[1152] Step two: put the rule on the road. E at the seller's door, F at the carrier or the ship, D at the buyer's end. Four touch the ship, seven travel any way; and EXW leaves export to the buyer, DDP leaves import to the seller.
[1170] Step three: C rules split the baton from the bill. The risk goes early, the cost goes all the way.
[1177] And for insurance: only CIF and CIP, at least one hundred and ten percent. CIF wears C, CIP wears A, both at one hundred and ten percent.
[1189] So next time an LC lands on your desk with three letters on it, you'll know exactly what they mean.
[1195] That's the road for today. Next class, we open the LC itself, and the UCP articles the exam keeps asking.
[1203] One small drill for tonight: draw the road once from memory and place all eleven rules on it, then try the practice questions. Keep the baton and the blue line in your head.
[1214] The LC opens next on OfficerOS; see you there.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
