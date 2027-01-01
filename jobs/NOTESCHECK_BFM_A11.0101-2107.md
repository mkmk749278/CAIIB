# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A11 · 2027-01-01 21:07 IST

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
 "id": "A11",
 "title": "Export Rules Under FEMA 2026, EDF and EDPMS",
 "line": "Follow every export from IEC and EDF to realisation and EDPMS.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Export trail under FEMA 2026", "arms": [ [ "Two regulators", [ "DGFT gives the 10-character IEC", "RBI tracks cash via AD banks", "Update IEC online every April to June" ] ], [ "Declare on EDF", [ "EDI port: shipping bill is EDF", "Services: 30 days from invoice month-end", "Only traveller’s personal effects exempt" ] ], [ "Realisation clock", [ "9 months normally, 12 in rupees", "Warehouse: 9 months from sale", "AD bank extends; no fixed cap" ] ], [ "EDPMS and defaults", [ "10 lakh on her word (3 uses)", "Set-off: goods, services, group allowed", "1 year overdue: advance or irrevocable LC" ] ] ] }
    }
   ]
  },
  {
   "t": "Two offices, one export",
   "at": 56,
   "b": [
    { "sides": [ [ "Goods side", "DGFT", "Runs Foreign Trade Policy under Commerce Ministry. Issues the 10-character IEC (Importer-Exporter Code), matching PAN." ], [ "Money side", "RBI and AD bank", "Runs FEMA (Foreign Exchange Management Act) 2026 rules, effective 1 Oct 2026. More decisions sit with the AD bank." ] ]
    },
    { "key": "DGFT gives the code, RBI tracks the cash."
    }
   ]
  },
  {
   "t": "Who needs an IEC, and upkeep",
   "at": 92,
   "b": [
    { "p": "Both **importers and exporters** of goods need a 10-character **IEC** (matching PAN) from DGFT. Service exporters need it only to claim Foreign Trade Policy benefits."
    },
    { "p": "An IEC never expires, but must be updated online every **April to June**, even with no change, or it is deactivated."
    },
    { "trap": "“Surrendering a licence with DGFT is part of realising an export bill.” Wrong. Realisation is strictly an RBI and AD bank process tracked in EDPMS."
    }
   ]
  },
  {
   "t": "Declaring value: the EDF",
   "at": 157,
   "b": [
    { "p": "Every exporter declares full export value on the **EDF** (Export Declaration Form) under the 2026 rules."
    },
    { "head": [ "Export type", "Where to file EDF", "Rule or timeline" ], "row": [ [ "Goods (EDI port)", "Customs", "Shipping bill itself is the EDF" ], [ "Goods (DTA vs SEZ)", "Commissioner of Customs / Dev. Commissioner", "DTA = outside SEZ; SEZ = Special Economic Zone" ], [ "Services / software", "AD bank (software also STPI)", "Within 30 days from invoice month-end" ] ]
    },
    { "p": "Older books called software forms **SOFTEX**; today every declaration is the **EDF**."
    },
    { "trap": "“Free samples and gifts are exempt from EDF.” Wrong. The 2026 rules keep only one exemption: a traveller’s personal effects."
    }
   ]
  },
  {
   "t": "Deemed EDF for services",
   "at": 219,
   "b": [
    { "p": "Under a relief notified in **November 2026**, a service exporter who gives payment details to the AD bank is **deemed** (treated as) to have filed the EDF."
    },
    { "sides": [ [ "Individual", "Any amount", "Payment details to the bank count as the EDF at any value." ], [ "Firm or company", "Up to ₹10 lakh", "Deemed filed if the remittance is up to ₹10 lakh." ] ]
    },
    { "key": "No separate EDF form needed when deemed filing applies."
    }
   ]
  },
  {
   "t": "How the money comes in",
   "at": 300,
   "b": [
    { "p": "Most countries pay in any foreign currency or rupees through a bank. **Nepal and Bhutan** pay in rupees; **Asian Clearing Union** members (like Sri Lanka, Bangladesh) settle through the union."
    },
    { "p": "The AD bank checks the deal is genuine **before** crediting, and closes **EDPMS** at once. Third-party payment (like a parent company) is allowed if genuine."
    },
    { "p": "Advance and balance come through the **same AD bank**, with no fixed RBI shipment cap. The bank’s own published policy sets document timelines, and it **cannot** charge a regulatory delay penalty."
    }
   ]
  },
  {
   "t": "The realisation clock",
   "at": 441,
   "b": [
    { "p": "**Realisation** means receiving and bringing full export value into India within the allowed period."
    },
    { "head": [ "Export case", "Realisation period" ], "row": [ [ "Goods (foreign currency)", "9 months from date of shipment" ], [ "Services (foreign currency)", "9 months from date of invoice" ], [ "Invoiced or settled in rupees", "12 months (3 months extra)" ], [ "Overseas warehouse", "9 months from date of sale (12 in rupees)" ], [ "Project exports", "As per contract payment terms" ] ]
    },
    { "p": "No separate period for SEZ units. The **AD bank** grants extensions on a reasoned request, with no fixed RBI cap."
    }
   ]
  },
  {
   "t": "Two old-rule traps on time",
   "at": 519,
   "b": [
    { "trap": "“Realisation is 15 months, and warehouse exports get 15 months from shipment.” Wrong. 15 months was a temporary window (Nov 2025 to Jun 2026) and an old warehouse rule. Today: **9 months** (12 in rupees), and warehouse runs from **sale**."
    },
    { "trap": "“RBI fixes 21 days to submit shipping documents and caps extensions at 6 months.” Wrong. The 2026 rules leave document timelines to each AD bank’s policy and set no fixed extension cap."
    },
    { "key": "Nine normally, twelve in rupees, warehouse from sale."
    }
   ]
  },
  {
   "t": "EDPMS and the ₹10 lakh rule",
   "at": 639,
   "b": [
    { "p": "**EDPMS** (Export Data Processing and Monitoring System, since 2014) replaced old **XOS** statements. Every export stays open until realised."
    },
    { "p": "EDI shipping bills flow from Customs; the AD bank enters **manual (non-EDI)** and **services** EDFs within **5 working days**."
    },
    { "key": "Ten lakh on her word for services, closure, and reduction."
    },
    { "p": "For a bill up to **₹10 lakh**, the exporter’s own declaration closes EDPMS or reduces export value. Above ₹10 lakh, the **AD bank** decides reduction on a reasoned request (old 5% / 10% self write-off slabs are gone)."
    }
   ]
  },
  {
   "t": "Set-off and one year overdue",
   "at": 786,
   "b": [
    { "p": "An AD bank may allow **set-off** of export receivables against import payables within the realisation (or extended) period, including **group and associate** companies, and matching **goods against services**."
    },
    { "p": "If an export stays unpaid **more than one year** past its realisation due date, a self-acting rule triggers automatically: future exports only against **full advance** or an **irrevocable LC**."
    },
    { "p": "Exporters already on RBI’s old caution list on **30 September 2026** remain on it until removed."
    },
    { "key": "One year overdue means full advance or irrevocable LC."
    }
   ]
  },
  {
   "t": "Worked case: three files",
   "at": 935,
   "b": [
    { "calc": { "t": "File 1: 4,000 shirts × USD 2.50 × ₹85", "keys": [ "4000", "×", "2.5", "×", "85", "=" ], "a": "₹8,50,000", "note": "Within ₹10 lakh: her declaration alone reduces and closes EDPMS." }
    },
    { "calc": { "t": "File 2: 20,000 shirts × ₹600 (15 Apr 2027)", "keys": [ "20000", "×", "600", "=" ], "a": "₹1,20,00,000", "note": "Rupees: due 15 Apr 2028 (12m). Over ₹10 lakh: bank decides." }
    },
    { "p": "File 3: old bill over 1 year overdue. Open-account shipment? **No**: full advance or irrevocable LC only."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1095,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Software invoiced 10 Mar in dollars. Realise by when?", "Company receives ₹8 lakh for a service. Separate EDF needed?", "Goods go to Dubai warehouse in Feb, sold 1 May in dollars. Clock starts when, for how long?", "Can export of goods be set off against import of services from a group company?", "Exporter submits documents 25 days after shipment. Can bank levy an RBI delay penalty?", "Manual non-EDI EDF reaches AD bank. How many working days to enter in EDPMS?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1095,
   "b": [
    { "ask": [ "**10 Dec.** Services in foreign currency get 9 months from invoice date.", "**No.** Up to ₹10 lakh, payment details to the bank count as deemed EDF.", "**1 May, for 9 months.** Warehouse clock runs from date of sale, not shipment.", "**Yes.** Goods against services and group companies are allowed inside the realisation period.", "**No.** Bank policy sets document timing, and no regulatory delay penalty is allowed.", "**5 working days.** Both manual EDFs and services EDFs have this 5-day limit." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1342,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "DGFT vs RBI?", "DGFT gives IEC; RBI tracks cash" ], [ "IEC yearly update?", "Online every April to June, or deactivated" ], [ "EDI port EDF?", "The shipping bill itself" ], [ "Only EDF exemption?", "Traveller’s personal effects" ], [ "Realisation periods?", "9m normal, 12m rupees, warehouse from sale" ], [ "Manual / services in EDPMS?", "AD bank enters within 5 working days" ], [ "Three ₹10 lakh rules?", "Services EDF, EDPMS closure, value reduction" ], [ "Over 1 year overdue?", "Full advance or irrevocable LC only" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Our Tiruppur exporter walks up to your forex desk with a fresh Hamburg shirt order shipping in January. Today we follow that shipment from the first form to the last dollar.
[11] First, a quick check from last class. The buyer says the goods are poor and asks the bank to stop paying. Can he?
[22] No. Banks deal in documents; only proven fraud stops payment. Today we leave the LC and walk the export itself.
[31] Why it matters: export rules came up in all seven exam cycles we studied, realisation most of all.
[38] Keep her January shipment on the board: forty thousand shirts, a hundred and twenty thousand dollars.
[43] Here's her question to you: how long does she have to bring the money home? Nine months, or fifteen?
[54] By the end, you'll know which is right now.
## Chapter 1 · Two regulators and the declaration
[56] First, what must she do before she ships? That was last class's question. Two offices watch every export.
[63] Who decides what she may export, and who watches her dollars?
[71] The goods side is the Foreign Trade Policy, run by DGFT, the Directorate General of Foreign Trade, under the Commerce Ministry.
[79] The money side is FEMA, the Foreign Exchange Management Act. RBI writes its regulations, and her bank applies them.
[87] Her bank is an AD bank: an authorised dealer, allowed to deal in foreign exchange.
[92] Hold this one line: DGFT gives the code, RBI tracks the cash. Step one is DGFT's: no export or import of goods without an IEC, the Importer-Exporter Code.
[105] It's a ten-character code, the same as her PAN, but issued separately by DGFT, online.
[111] Who needs an IEC, both importers and exporters, and its ten-character link to PAN came up again and again in July twenty twenty-four.
[119] For services, an IEC is required on the date of rendering services only when the exporter wants to avail Foreign Trade Policy benefits.
[128] An IEC, once issued, needs nothing more? It never expires, but she must update it online every year, April to June.
[136] Even with no change. Miss it, and her code is deactivated.
[140] Step two, declare, is RBI's. Its new rule book: the Export and Import of Goods and Services Regulations, twenty twenty-six. In force from the first of October, twenty twenty-six.
[152] Why new? Fewer fixed RBI limits; more decisions by her bank.
[157] The first RBI duty: declare the full export value. The form is the EDF, the Export Declaration Form.
[164] For goods, she declares to Customs. Shipping from an EDI, or Electronic Data Interchange, port linked to Customs' computer system? The shipping bill itself counts as her EDF.
[175] For Domestic Tariff Area units, meaning regular Indian units outside a Special Economic Zone, the specified authority for goods is the Commissioner of Customs; for Special Economic Zone units, it is the Development Commissioner.
[189] Now her cousin sells software design to a client in Berlin. A service. Does he file an EDF at the port?
[200] No port. He declares to his AD bank, or for software also to STPI, Software Technology Parks of India. Within thirty days from the end of the invoice month.
[211] Older books call the software form SOFTEX, certified at STPI. The new rules call every declaration the EDF.
[219] And a newer relief, notified in November twenty twenty-six. When he gives his bank the payment details, he's deemed to have filed the EDF: treated as filed.
[230] For an individual, at any amount. For a firm or company, if the remittance is up to rupees ten lakh.
[240] Who needn't declare? Older books carried a long exempt list for samples and gifts. The new rules keep just one: a traveller's personal effects.
[251] So a garment firm sending free sample shirts abroad today files the EDF like any other export; the old exempt list for samples and gifts is gone. Questions still pair the old exemptions against the twenty twenty-six rules: check which rule book the option belongs to.
[268] Before the goods move, check yourself. One. Who issues the IEC?
[277] DGFT. Two, a small-ticket case. A company gets a remittance of rupees eight lakh for a service. Must it fill a separate EDF?
[290] No. Up to ten lakh, the payment details to the bank count as the EDF. Keep that line close: DGFT gives the code, RBI tracks the cash.
## Chapter 2 · The money comes in
[300] Now the money comes in. But first: at a port linked to Customs, which document is her EDF?
[310] The shipping bill. She ships. Now Hamburg pays. In which currency may Hamburg pay her?
[320] For most countries, Germany included, any foreign currency, or rupees. Always through a bank.
[327] Two exceptions. Nepal and Bhutan pay in rupees.
[331] And Asian Clearing Union members, central banks of our region like Sri Lanka's and Bangladesh's, settle through that union.
[338] Her bank gets the dollars. Can it credit her account the same minute?
[346] Only after it is satisfied the deal is genuine. At the same moment, it closes or updates her export in EDPMS, RBI's online list of unpaid exports.
[357] What if Hamburg pays in advance, before she ships? The advance, and any balance later, come through the same AD bank.
[365] Older books give a fixed time to ship against an advance. The new rules fix none. Her bank matches the advance to her shipping bill when she ships.
[374] Can someone other than Hamburg pay her, say its parent company in London? Yes, if her bank is satisfied the deal is genuine.
[382] And her shipping documents? Older books say: give them to the bank within twenty-one days, the old RBI rule. Now her bank's own published policy sets the timeline.
[393] That old twenty-one-day time limit from the date of shipment showed up as recently as December twenty twenty-five, before the twenty twenty-six rules took over.
[402] Every AD bank must have that policy: documents, timelines, charges, on its website. And it can't charge her any fee or penalty when she's late under these regulations.
[413] Follow the money. One. Nepal buys from her. In what currency?
[421] Rupees. Two, about timing. Her bank receives the dollars. When does it close the EDPMS entry: after a month, or at once?
[433] At once, with the credit. The flow is simple: the money comes through the bank, and the bank checks before it credits.
## Chapter 3 · The realisation clock
[441] Now the clock. Older books said twenty-one days for documents. Who sets the timeline now?
[449] Her AD bank, in its policy. Now, realisation. That means the money is received and brought into India. The full value, within a fixed time.
[458] For goods: nine months from the date of shipment. For services: nine months from the date of invoice.
[465] She ships on Wednesday the twentieth of January, twenty twenty-seven. Her last day?
[474] The twentieth of October. Count nine months, same date.
[477] Now she invoices Hamburg in rupees, not dollars. Same shipment. Take a guess: last day?
[488] Twelve months: the twentieth of January, twenty twenty-eight. Rupee invoicing gets three months more.
[494] A third case. She ships to her own warehouse in Rotterdam, and sells from there later. When does the clock start?
[504] From the date of sale from the warehouse, not the shipment. Nine months from that sale. Older books say fifteen months from shipment. Not now. Write one clean rule beside it: nine normally, twelve in rupees, warehouse from sale.
[519] Watch the overseas warehouse trap. Older questions paired nine months for normal exports with fifteen months from shipment for warehouse exports, whereas the twenty twenty-six rules run nine months from the date of sale from the warehouse, or twelve months if invoiced or settled in rupees.
[536] And project exports, like building a bridge abroad, follow the contract's payment terms. There's no separate period for special economic zone units.
[545] Hamburg is late. Who can give her more time: RBI, or her bank?
[553] Her AD bank, on her request with reasons. Older books say six months at a time. The new rules set no cap.
[562] Now back to our opening question, nine months or fifteen.
[565] For years it was nine. From November twenty twenty-five to June twenty twenty-six, it was fifteen. Then back to nine.
[574] If your notes still say fifteen, cross it out. At our cut-off, it's nine months, or twelve in rupees.
[581] So both answers, nine and fifteen, were right, just not in the same year.
[586] Because the fifteen-month window briefly existed between November twenty twenty-five and June twenty twenty-six before flipping back to nine months, options can carry both nine and fifteen. At our December twenty twenty-six cut-off: nine months, or twelve in rupees.
[604] Run the clock yourself. One. Software invoiced on the tenth of March, in dollars. Realise by?
[615] The tenth of December. Two, goods parked abroad. Shipped to her warehouse in May, sold from it in August. From when do nine months run?
[629] From August, the sale. Remember the short rule: nine normally, twelve in rupees, warehouse from sale; and her bank can extend.
## Chapter 4 · EDPMS, and when the money doesn't come
[639] And when the money doesn't come? First, who extends the realisation period?
[647] Her AD bank. Now, how does RBI know if her money came? Through EDPMS, the Export Data Processing and Monitoring System.
[657] It's RBI's online system, running since twenty fourteen. Every export sits there as an open entry until it's realised.
[665] Who opens her entry? At a Customs-linked port, the shipping-bill data flows in from Customs.
[671] At a port without that link, the EDF is on paper, a manual EDF. That one, and a services EDF, her bank enters within five working days.
[682] Her bank records the money in, follows her up, and marks the entry off only once it's realised.
[688] Before EDPMS, banks sent RBI statements of outstanding export bills, called XOS. EDPMS replaced them.
[697] Small exports have a short cut. A shipping bill or invoice up to rupees ten lakh? Her bank may close the entry on her own declaration.
[709] Now suppose Hamburg pays only a hundred thousand dollars out of her hundred-and-twenty-thousand-dollar order. Older books say she may write off the rest herself. What now?
[724] She asks her bank, with reasons, to reduce the export value to a hundred thousand. If satisfied, it agrees, and her entry can close.
[733] Her bill is far above rupees ten lakh, so she needs that approval. Up to ten lakh a bill, her declaration alone is enough.
[741] Older editions taught self write-off five per cent, status holders ten. That table went with the old Master Direction.
[749] Under that table, a regular exporter could write off up to five per cent of last calendar year's realised exports, status holders ten, the AD bank ten. Today it's reduction in value, decided by her bank.
[763] Notice ten lakh three times. Say it in one short line: ten lakh on her word for services, closure, and reduction. Services up to ten lakh, payment details count as the EDF; EDPMS up to ten lakh, close on her word; reduction up to ten lakh, on her word.
[786] Another way out. She also buys fabric from Hamburg's sister company. Can the two bills cancel out?
[796] Yes. Her bank may allow set-off against imports from the same buyer, or its group and associate companies. Within the realisation period.
[806] And the set-off can match goods against services. Our exporter can ask her bank to set off her shirt receivable against a design-service invoice payable to Hamburg's group company, as long as it falls inside her nine-month window.
[819] Watch for not-correct statements on set-off: one claiming goods can't be set off against services, or that group companies are excluded. Both are wrong.
[830] And if the money never comes? A full year past her realisation deadline, still unpaid. What happens to her next exports?
[842] Keep this line with you: one year overdue means full advance or irrevocable LC. RBI no longer needs to list her; the rule acts by itself.
[852] Exporters already on RBI's old caution list on the thirtieth of September twenty twenty-six stay on it until removed.
[860] The tracking system, tested. One. A manual EDF reaches her bank. Days to enter it in EDPMS?
[871] Five working days. Two, a set-off. Her bill is still inside the nine months, and she owes Hamburg's sister company for fabric. Allowed?
[883] Yes, group and associates, within the realisation period. And remember who closes the loop: every export stays open in EDPMS until her bank closes it.
[895] Notice also what is not part of realising an export bill: surrendering an import or export licence with DGFT. Realisation is strictly an RBI and AD bank foreign-exchange process tracked in EDPMS, while DGFT sits on the trade-policy side.
[912] In December twenty twenty-three, a trick statement on export bill realisation slipped in surrendering a licence with DGFT as the odd one out. For example, when our Tiruppur exporter receives dollars from Hamburg, her bank checks that the deal is genuine and closes EDPMS: she never surrenders any licence to DGFT to realise the bill.
## Close
[935] Now a branch case in today's style. You sit at the forex desk of South Bank, an AD bank, in April twenty twenty-seven. A garment exporter brings three export files in one morning, and you check each one under the twenty twenty-six regulations.
[951] File one: she shipped four thousand shirts to Milan in March at two dollars fifty a shirt, and the shipping bill used eighty-five rupees a dollar. The buyer paid only nine thousand five hundred dollars, and she asks you to reduce the export value and close EDPMS on her own declaration.
[969] First, find the rupee value of the shipping bill. Is her own declaration enough? Stop the video here if you'd like to press the keys yourself.
[988] Four thousand, times, two point five, equals: ten thousand dollars. Times eighty-five, equals: eight lakh fifty thousand rupees. That is within rupees ten lakh, so her declaration alone is enough, both for the reduction in value and for closing EDPMS.
[1006] File two: she shipped twenty thousand shirts to Paris on the fifteenth of April twenty twenty-seven, invoiced in Indian rupees at six hundred rupees a shirt. What is her realisation due date, and if Paris short-pays by rupees five lakh, can she close the entry on her declaration alone? Take the time you need on the calculator, and pause me if it helps.
[1041] Invoiced in rupees, so twelve months from shipment: the fifteenth of April twenty twenty-eight. And twenty thousand, times, six hundred, equals: one crore twenty lakh rupees, far above ten lakh.
[1057] So her declaration alone is not enough; she must give a reasoned request, and your bank decides whether to approve the reduction.
[1065] File three: an older Berlin bill is still unpaid more than a year after its due date. She now wants to ship a fresh open-account order worth fifteen thousand dollars. Can your branch clear it?
[1082] No. Unpaid beyond one year from the due date, the self-acting rule applies on its own: no open-account shipment. She may export only against full advance payment or an irrevocable LC.
[1095] Now seven past-exam questions, rewritten for the twenty twenty-six rules.
[1101] One, a direct fact. Who must obtain an Importer-Exporter Code from DGFT for trade in goods?
[1113] Both importers and exporters. The ten-character code matches the PAN, and it must be updated online every year, April to June.
[1122] Two, statement check. Statement one: at an EDI port, the shipping bill counts as the EDF. Statement two: a resident individual exporting services is deemed to have filed the EDF on giving payment details to the bank, at any amount. Statement three: trade samples up to rupees ten lakh are exempt from export declaration. Which statements are correct?
[1152] Statements one and two only. Under the twenty twenty-six regulations, the old sample and gift exempt list is gone; only a traveller's personal effects stay outside the exporter definition.
[1165] Three, pick the incorrect statement on export bill realisation. A: proceeds are brought into India through an authorised bank. B: the AD bank closes the EDPMS entry on verifying the receipt. C: the exporter must surrender an export licence with DGFT to realise the bill. D: the AD bank may extend the realisation period on a reasoned request.
[1196] C is incorrect. Realisation is an RBI and AD bank process tracked in EDPMS; surrendering a licence with DGFT is not part of realising an export bill.
[1209] Four, another not-correct check. Under the twenty twenty-six regulations, which statement about set-off of export receivables against import payables is not correct? A: set-off with overseas group or associate companies is permitted. B: set-off must happen within the realisation or extended period. C: export of goods cannot be set off against import of services. D: the AD bank may approve the set-off.
[1244] C is not correct. Goods may be set off against services, and group and associate set-off is allowed, inside the realisation or extended period.
[1254] Five, a branch scenario. An exporter submits shipping documents to her AD bank twenty-five days after shipment and worries about an RBI late penalty. Under the twenty twenty-six regulations, does RBI fix a twenty-one-day cap or allow the bank to charge a regulatory delay penalty?
[1278] Neither. The AD bank's own published policy sets the document timeline, and the bank cannot charge a fee or penalty for a customer's regulatory delay under these regulations.
[1290] Six, no options, the exact number. An exporter hands a paper non-EDI EDF to her AD bank. Within how many working days must the bank enter it in EDPMS?
[1306] Five working days. Both non-EDI paper EDFs and services EDFs must be entered in EDPMS within five working days of receipt.
[1315] Seven, no options. Goods go to a warehouse in Dubai in February, are sold from the warehouse on the first of May, and are invoiced in dollars. From which date does the realisation period run, and how long is it?
[1334] From the date of sale, the first of May, for nine months. Not fifteen months from shipment: that was the old rule.
[1342] Now read the five milestones back off the board. First node: two regulators?
[1351] DGFT gives the code, RBI tracks the cash: the IEC and the twenty twenty-six rules. Second node: declare?
[1364] EDF, full value; shipping bill at a Customs-linked port; services within thirty days, or deemed. Third node: receive?
[1377] Through the bank; genuine first; advance through the same bank. Fourth node: realise?
[1387] Nine normally, twelve in rupees, warehouse from sale; the bank extends. Fifth node: EDPMS?
[1398] Open till realised; ten lakh on her word for services, closure, reduction; set-off allowed; and one year overdue means full advance or irrevocable LC. That's the whole board.
[1411] Homework: draw the export trail, one rule at each milestone.
[1415] Next class, the money before the money: she has the order, no cash to buy fabric, and we see who funds her.
[1423] That's the whole export trail under the twenty twenty-six rules. Keep those four hooks close; here on OfficerOS, export finance comes next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
