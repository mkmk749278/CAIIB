# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A15 · 2027-01-01 21:07 IST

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
 "id": "A15",
 "title": "Country risk provisioning and ECGC policies",
 "line": "Classify trade risks, compute RBI country provisions, and pick ECGC policies.",
 "video": "",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Who carries export risk?", "arms": [ [ "Trade risks", [ "Buyer vs seller risk", "Marine insures cargo", "ECGC insures payment" ] ], [ "Country risk & RBI", [ "Transfer and sovereign risk", "7 ECGC grades, A1 to D", "1% net funded trigger, India nil" ] ], [ "ECGC basics", [ "1957 ERIC, GoI owned, IRDAI", "Policies to exporters, covers to banks", "Never insures foreign sellers" ] ], [ "ECGC policies", [ "Whole turnover SCR pays 90%", "Pick-and-choose SSP, BWP pay 80%", "Small SEP pays 95% or 100%" ] ] ] }
    }
   ]
  },
  {
   "t": "Risks in an export deal",
   "at": 78,
   "b": [
    { "p": "Risk is the chance things go wrong and someone loses money. Insurers group risks into **commercial** (buyer’s side) and **political** (country’s side)."
    },
    { "head": [ "Risk", "What fails" ], "row": [ [ "Buyer (credit) risk", "Buyer does not pay; exporter’s worry" ], [ "Seller risk", "Paid in advance, goods never arrive" ], [ "Country risk", "Events in the buyer’s country" ], [ "Exchange risk", "Rate moves before conversion" ], [ "Legal risk", "Contract cannot be enforced abroad" ] ]
    },
    { "p": "Advance payment shifts risk to the importer; open account or collection leaves it on the exporter; a Letter of Credit (LC) puts the issuing bank in between."
    },
    { "trap": "“An old, honest buyer means no risk.” Wrong. Trust lowers buyer risk, never country risk."
    }
   ]
  },
  {
   "t": "Shipping risk vs ECGC",
   "at": 119,
   "b": [
    { "p": "Transport, shipping, or shipment risk means loss, damage, or delay to goods in transit. Whoever holds risk under the agreed **Incoterm** bears it."
    },
    { "sides": [ [ "Physical goods", "Marine insurance", "Covers loss, damage, or delay to cargo in transit." ], [ "Export payment", "ECGC policy", "Covers non-payment for commercial or political reasons." ] ]
    },
    { "key": "Marine insures the cargo, ECGC insures the payment."
    },
    { "trap": "“War along a sea lane is all shipping risk.” Wrong. Cargo damage is marine insurance, but extra freight from a forced diversion outside India is political risk under ECGC."
    }
   ]
  },
  {
   "t": "Country and transfer risk",
   "at": 235,
   "b": [
    { "p": "Buyer insolvency is **commercial risk**. Country risk is a loss caused by the buyer’s country, not the buyer."
    },
    { "sides": [ [ "Government blocks remittance", "Transfer risk", "Buyer is willing and able, but cannot send money out." ], [ "Government itself defaults", "Sovereign risk", "The state borrows and fails to pay, as in Greece’s debt crisis." ] ]
    },
    { "key": "Every transfer-risk loss is country risk, but war is country risk without being transfer risk."
    },
    { "p": "Countries are rated on political stability, economic strength, and foreign debt."
    }
   ]
  },
  {
   "t": "ECGC seven country grades",
   "at": 296,
   "b": [
    { "p": "Export Credit Guarantee Corporation of India (**ECGC**) grades countries into seven rungs on two lists: **short-term** and **medium-to-long-term**. A country can sit on different rungs in each."
    },
    { "head": [ "Grade", "Risk level", "Examples" ], "row": [ [ "A1", "Insignificant", "US, UK" ], [ "A2", "Low", "UAE" ], [ "B1 / B2", "Moderately low / Moderate", "Mid-tier" ], [ "C1 / C2", "Moderately high / High", "Higher risk" ], [ "D", "Very high", "Afghanistan, Yemen" ] ]
    },
    { "p": "Lists come out **quarterly**, with mid-quarter revisions if a major event hits."
    }
   ]
  },
  {
   "t": "RBI country risk rules",
   "at": 344,
   "b": [
    { "p": "RBI places country risk inside **credit risk**. Banks must follow three rules:"
    },
    { "steps": [ [ "Policy", "Board-approved country risk policy with exit plans." ], [ "Rating", "Rate countries at least yearly, never better than an international agency. Until then, use ECGC’s 7 grades." ], [ "Monitor vs provide", "Monitor all funded and non-funded exposure (Indian and foreign branches). Provide only on **net funded exposure** (loans, deposits, investments; no LCs) at **1% of total assets**." ] ]
    },
    { "key": "No country-risk provision on India, however large the exposure."
    },
    { "trap": "“Country risk is market risk, with flat standard-asset provisioning.” Wrong. RBI puts it under credit risk with graded rates from 0.25% to 100%."
    }
   ]
  },
  {
   "t": "RBI provision rates by grade",
   "at": 418,
   "b": [
    { "head": [ "ECGC grade", "Normal rate", "Old RBI label (pre-late 2025)" ], "row": [ [ "A1, A2", "0.25%", "Insignificant / Low" ], [ "B1", "5%", "Moderate" ], [ "B2", "20%", "High" ], [ "C1", "25%", "Very high" ], [ "C2, D", "100%", "Restricted / Off-credit" ] ]
    },
    { "p": "For **short-term exposure** (under 180 days), the bank may hold just **25% of the normal provision**."
    },
    { "key": "Grades by ECGC, provisions by RBI, go by the letter. Letters and rates never moved."
    }
   ]
  },
  {
   "t": "Provision sum with trigger",
   "at": 472,
   "b": [
    { "p": "Bank assets: ₹2,00,000 crore. Country Y (**B2**, 20%) net funded exposure: ₹3,000 crore (₹1,000 crore short-term)."
    },
    { "calc": { "t": "Trigger check (needs 1%)", "keys": [ "3000", "÷", "200000", "×", "100", "=" ], "a": "1.5%" }
    },
    { "calc": { "t": "Long-term ₹2,000 cr at 20%", "keys": [ "2000", "×", "0.20", "=" ], "a": "₹400 crore" }
    },
    { "calc": { "t": "Short-term ₹1,000 cr (25% of 20%)", "keys": [ "1000", "×", "0.20", "×", "0.25", "=" ], "a": "₹50 crore", "note": "Total provision: ₹450 crore." }
    },
    { "trap": "Country X (C1) has ₹1,500 crore exposure: 1,500 ÷ 2,00,000 = 0.75% (below 1%). Provision is **nil**, though the bank still monitors it."
    }
   ]
  },
  {
   "t": "What ECGC is and does",
   "at": 764,
   "b": [
    { "p": "Started in **1957** as ERIC (Export Risks Insurance Corporation). Fully owned by the Government of India, under the **Commerce Ministry**, registered with **IRDAI** (Insurance Regulatory and Development Authority of India)."
    },
    { "head": [ "Core job", "Who it serves" ], "row": [ [ "Policies", "Indian exporters" ], [ "Covers", "Indian banks financing exports" ], [ "Investment insurance", "Indian investments abroad" ] ]
    },
    { "p": "ECGC also publishes country ratings, shares buyer credit-worthiness data, and helps recover bad debts."
    },
    { "key": "Policies to exporters, covers to banks."
    },
    { "trap": "“ECGC insures foreign sellers exporting to India.” Wrong. It only protects Indian exporters and Indian banks."
    }
   ]
  },
  {
   "t": "Covered vs excluded risks",
   "at": 822,
   "b": [
    { "sides": [ [ "Covered by ECGC", "Commercial & political", "Buyer insolvency, default over 4 months past due, refusal of goods; blocked transfer, war, new import ban, forced voyage diversion." ], [ "Not covered", "Exclusions", "Quality disputes, exporter’s fault, exchange loss, cargo damage, buyer’s missing import permit, collecting bank or agent default." ] ]
    },
    { "p": "Political cover per country is **open cover** (no limit) for most countries, or **restricted** (yearly limit or case by case) for riskier ones."
    },
    { "trap": "“ECGC’s Exchange Fluctuation Risk Cover hedges currency loss.” Wrong. That product is no longer offered; hedge currency risk with a forward contract."
    }
   ]
  },
  {
   "t": "Standard policy (SCR) rules",
   "at": 883,
   "b": [
    { "p": "**Shipments Comprehensive Risks (SCR)** policy: for exports **above ₹5 crore/year**, short credit **up to 180 days**, **whole turnover** (LC shipments may be excluded). Cover starts at shipment (post-shipment only)."
    },
    { "head": [ "Rule", "Limit" ], "row": [ [ "Loss share", "ECGC 90%, exporter 10%" ], [ "Term & declarations", "12 months; declare by 15th of next month" ], [ "Overdue report", "Report bills overdue by 30 days" ], [ "Claim window", "360 days from due date or 540 days from expiry (earlier)" ], [ "No-claim bonus", "5% per year, up to 50%" ] ]
    },
    { "calc": { "t": "Country Z loss of USD 80,000", "keys": [ "80000", "×", "0.90", "=" ], "a": "USD 72,000", "note": "Exporter bears USD 8,000 (risk-sharing)." }
    }
   ]
  },
  {
   "t": "Other ECGC policies",
   "at": 981,
   "b": [
    { "head": [ "Policy", "Who / Scope", "Cover" ], "row": [ [ "SEP (Small Exporters)", "Exports up to ₹5 crore", "95% comm. / 100% pol." ], [ "MEP (Micro Exporters)", "Exports up to ₹1 crore", "Micro tier" ], [ "ETP (Export Turnover)", "₹20 lakh+ premium", "Large exporters" ], [ "SSP / BWP", "1 shipment / chosen buyers", "80%" ], [ "Exposure (Buyer / Multi)", "Many shipments; premium on max liability", "Exposure cap" ] ]
    },
    { "p": "**SEP** halves waiting period to **2 months**, allows **60 days** for overdue reports, caps liability at **₹2 crore**, minimum premium **₹5,000**."
    },
    { "p": "Also covers consignment, services, software, construction abroad, and **IT-Enabled Services Policy** (single overseas customer)."
    },
    { "key": "Whole turnover pays 90%, pick-and-choose pays 80%, small reaches up to 100%."
    }
   ]
  },
  {
   "t": "One full case, step by step",
   "at": 555,
   "b": [
    { "p": "Bank assets: **₹2,50,000 crore**. Country M (**C1**, 25%) gross exposure: ₹4,600 crore (₹1,000 crore LCs/guarantees + ₹3,600 crore net funded, with ₹1,200 crore under 180 days). India net funded: ₹8,000 crore."
    },
    { "steps": [ [ "Strip LCs", "Net funded = ₹3,600 crore. Trigger: 3,600 ÷ 2,50,000 × 100 = **1.44%** (above 1%)." ], [ "Long-term", "3,600 − 1,200 = ₹2,400 crore × 25% = **₹600 crore**." ], [ "Short-term", "₹1,200 crore × 25% × 25% = **₹75 crore**. Total Country M: **₹675 crore**." ], [ "India", "₹8,000 crore (3.2% of assets) = **Nil** (home country exempt)." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1124,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Bank assets ₹1,50,000 crore, net funded exposure ₹2,400 crore to a B1 country (all long-term). Find the country-risk provision.", "An Indian exporter ships under an irrevocable LC confirmed by an Indian bank. Which risk still remains: buyer, issuing-bank, country, or exchange?", "A small exporter (turnover ₹3 crore) buys SEP and faces a USD 60,000 commercial loss from buyer insolvency. What does ECGC pay?", "An exporter suffers a USD 50,000 loss under the Specific Shipment Policy (SSP). How much does ECGC pay?", "True or false: Shipping risk is always solely the importer’s responsibility.", "A buyer goes insolvent. Is this commercial risk or country risk?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1124,
   "b": [
    { "ask": [ "**₹120 crore.** 2,400 ÷ 1,50,000 = 1.6% (above 1% trigger); B1 rate is 5%; 5% of 2,400 = 120.", "**Exchange risk.** The confirming bank absorbs buyer, issuing-bank, and country risk, not currency moves.", "**USD 57,000.** Turnover up to ₹5 crore qualifies for SEP, which pays 95% on commercial loss (60,000 × 0.95).", "**USD 40,000.** SSP is pick-and-choose and pays 80% (50,000 × 0.80).", "**False.** Transit risk follows the agreed Incoterm, not automatically the importer.", "**Commercial risk.** Insolvency comes from the buyer, not the buyer’s country." ]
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
    { "gaps": [ [ "Marine vs ECGC?", "Marine: cargo. ECGC: payment" ], [ "RBI puts country risk under?", "Credit risk, 1% net funded trigger" ], [ "Provision on India?", "Nil, however large" ], [ "RBI rates A1/A2, B1, B2, C1, C2/D?", "0.25%, 5%, 20%, 25%, 100%" ], [ "Short-term (<180 days) provision?", "25% of the normal rate" ], [ "ECGC born in & owned by?", "1957 (ERIC), Government of India" ], [ "SCR cover, wait, overdue report?", "90%, 4 months, 30 days" ], [ "SEP cover, wait, cap?", "95% comm. / 100% pol., 2 months, ₹2 cr" ], [ "SSP and BWP cover?", "80% (pick-and-choose)" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Our Tiruppur exporter ships eighty thousand dollars of shirts abroad, the buyer accepts the bill, and then the buyer's government freezes every dollar leaving the country. Today we find out who pays.
[14] First, last class's homework. The third note, five hundred forty days, six point four per cent, two hundred thousand dollars. What did Coimbatore receive?
[30] Discount, nineteen thousand two hundred. It receives a hundred eighty thousand eight hundred dollars.
[37] Put our Tiruppur exporter's shipment on the board: eighty thousand dollars of shirts to a buyer in Country Z, documents against acceptance, or DA, ninety days.
[47] The buyer accepts the bill. Sixty days later, Country Z's government stops all payments abroad.
[53] The buyer is honest and has the money. It still can't reach Tiruppur. Who carries this loss?
[64] The buyer? The exporter? Keep your answer. By the end, a third name joins in.
[70] Country risk and ECGC came up in four of the last seven exams: country grades, the standard policy, even shipping risk.
## Chapter 1 · Risks in trade
[78] What is risk? Simply, the chance that things don't go as agreed, and someone loses money.
[85] In a trade there are always two sides, and each one worries about the other.
[89] The exporter's first worry: the buyer doesn't pay. That's buyer risk, or credit risk.
[96] And the importer's worry? She pays first, and the goods never come, or come short. That's seller risk.
[102] Then risks from outside the deal. Country risk: events in the buyer's country. Exchange risk: the rate moves before conversion.
[111] Transport risk: the goods are lost at sea. That's for cargo insurance. Legal risk: the contract can't be enforced there.
[119] Exams often call transport risk shipping risk or shipment risk: loss, damage, or delay to goods in transit, covered by marine or cargo insurance, never by ECGC. Keep this one-liner in mind: marine insures the cargo, ECGC insures the payment.
[137] Who bears shipping risk? Whoever carries the risk of loss under the agreed Incoterm.
[142] The trap is war along a sea lane. Physical damage or delay to the cargo is shipping risk, for the marine insurer. Extra freight from a forced diversion of the voyage, outside India, is a political risk under ECGC.
[156] Shipping risk has come up in both December twenty twenty-five and June twenty twenty-six, often as a multi-statement check or a war-diversion story.
[165] Insurers group them in two. The buyer's side is commercial risk. The country's side is political risk.
[172] Remember payment methods? With advance payment, who carries the risk?
[179] The importer. With open account or collection, the exporter. With an LC, the issuing bank's promise stands in between.
[188] An old, honest buyer, so no risk. Is that right?
[195] Not quite. Years of trust lower buyer and seller risk. They don't touch country risk. Our Country Z buyer was honest too.
[204] Match each risk to its owner. One. A shipment sinks. Which insurer?
[213] Marine, or cargo, insurance. Two, the uninsured gap. Our DA buyer: whose risk is non-payment, if nobody insured it?
[227] The exporter's. Not the buyer's: he's willing, his government stopped him. Every risk has an owner; find it first.
## Chapter 2 · Country risk
[235] Now risk by country. First: a buyer goes insolvent. Commercial or political risk?
[244] Commercial. Now, country risk. It's a loss caused by the buyer's country, not by the buyer.
[251] Our case has a special name. The buyer can pay, and wants to pay. The government won't let the money out. Any guess?
[263] Transfer risk. One kind of country risk. And if the borrower is the government itself and doesn't pay, sovereign risk.
[271] The example papers love is Greece's debt crisis. In December twenty twenty-four it came as: which risk is this? Country risk.
[280] So every transfer-risk loss is a country-risk loss. Not the other way round: a war is country risk, but not transfer risk.
[288] How do you rate a country? Usually: how stable is its politics, how strong its economy, how much it owes abroad.
[296] ECGC, India's export credit insurer, grades every country. How many grades?
[305] Seven. A-one, A-two, B-one, B-two, C-one, C-two, and D.
[310] A-one is insignificant risk, A-two low. B-one moderately low, B-two moderate.
[317] C-one moderately high, C-two high. And D, very high.
[323] There are two lists: short-term and medium-to-long-term. A country can sit on different rungs in each.
[329] How often? ECGC issues the lists quarter by quarter. Something big happens? It revises in between.
[336] On today's lists, the US and the UK are A-one, the UAE A-two, and Afghanistan and Yemen, D.
[344] Now the bank's side. Her bank has loans and bills in Country Z too. What does RBI ask of the bank?
[355] RBI treats country risk as part of credit risk. Three requirements. First, the bank needs a Board-approved country risk policy, with exit plans.
[365] For watching a country, count everything: funded, like loans; non-funded, like LCs and guarantees. From Indian and foreign branches.
[374] But the hard rules use net funded exposure only: loans, deposits, investments; not LCs. They start at one per cent of total assets.
[384] Two traps here. RBI places country risk inside credit risk, not market or operational risk. And the trigger is one per cent of total assets, on net funded exposure.
[397] Also, never confuse RBI's graded country-risk table of point two five to one hundred per cent with the flat standard-asset provision on ordinary loans.
[407] Second, the bank rates countries itself, at least yearly, never better than an international rating agency. Until then, it may use ECGC's seven grades.
[418] Third, provisions, by grade. A-one and A-two, point two five per cent. B-one, five per cent.
[426] B-two, twenty. C-one, twenty-five. C-two and D, one hundred per cent.
[432] Short-term exposure, under a hundred eighty days? The bank may hold just twenty-five per cent of that provision. And nothing on India itself.
[444] Careful with the words. Until late twenty twenty-five, RBI used other words for the same letters. B-two was high, C-one very high.
[453] C-two was restricted, D off-credit. The letters and percentages never moved. Put one crisp line on the board: grades by ECGC, provisions by RBI, go by the letter.
[467] In the exam, answer by today's rule. If only the old figure is offered, pick it.
[472] A sum on the board. Total assets two lakh crore rupees. Net funded exposure to Country Y, a B-two country, three thousand crore. Is a provision needed?
[491] Three thousand divided by two lakh: one point five per cent. At least one, so yes.
[496] Of the three thousand, one thousand is short-term. Give the keys a go yourself before I go on.
[514] Two thousand at twenty per cent: four hundred. One thousand at twenty per cent, then twenty-five per cent of that: fifty. Four hundred fifty crore.
[523] Your turn. Same bank, Country X, a C-one country. Net funded exposure, one thousand five hundred crore, all long-term. Provision?
[541] Nil. Fifteen hundred over two lakh is point seven five per cent: below one per cent. Easy to jump straight to twenty-five if you skip the trigger check.
[550] The bank still watches that exposure. The provision just doesn't start yet.
[555] Now a full bank-level case in today's style, where you strip out the distractors yourself.
[561] Suppose a commercial bank has total assets of two lakh fifty thousand crore rupees. Across domestic and overseas branches, its gross exposure to Country M, a C-one country, is four thousand six hundred crore rupees.
[574] That four thousand six hundred crore includes one thousand crore of non-funded LCs and guarantees, and three thousand six hundred crore of net funded loans and bills. Of the net funded portion, one thousand two hundred crore matures in under a hundred eighty days.
[591] The same bank also holds eight thousand crore of net funded exposure in India. Step one: which figure do we test against the one per cent trigger for Country M, and what percentage of total assets is it?
[613] Net funded only, so the one thousand crore of LCs and guarantees comes out: three thousand six hundred. Divided by two lakh fifty thousand, times one hundred: one point four four per cent. Above one per cent, so provisions apply.
[629] Step two: grade C-one carries twenty-five per cent, and exposure under a hundred and eighty days may carry twenty-five per cent of the normal requirement. Work out the total provision for Country M.
[654] Long-term: three thousand six hundred minus one thousand two hundred, two thousand four hundred; at twenty-five per cent, six hundred crore. Short-term: one thousand two hundred, at twenty-five per cent, and twenty-five per cent of that: seventy-five crore. Total: six hundred and seventy-five crore rupees.
[674] Step three: what country-risk provision does the bank hold on its eight thousand crore net funded exposure in India, which is three point two per cent of total assets?
[689] Nil. No country-risk provision on the home country, India, however large the exposure.
[696] Country grades, tested. One. How many grades in ECGC's list?
[704] Seven. Two, a blocked payment. A buyer in Country Z is solvent and willing, but the money's blocked. Country risk, transfer risk, or both?
[719] Both. Transfer risk is part of country risk. Say that short rule back: grades by ECGC, provisions by RBI, go by the letter.
## Chapter 3 · ECGC and its policies
[728] Now the insurer. First: grade C-two carries what provision?
[737] One hundred per cent. Now, who protects our exporter? Export credit insurance.
[743] It pays a share of the loss when an export sold on credit isn't paid, for commercial or political reasons.
[750] Does ECGC insure the shirts?
[756] No. Marine insures the cargo, ECGC insures the payment. Shirts lost at sea are for the marine insurer.
[764] ECGC is the Export Credit Guarantee Corporation of India. It began in nineteen fifty-seven as ERIC, the Export Risks Insurance Corporation.
[775] It's fully owned by the Government of India, under the Commerce Ministry, and registered with IRDAI, the insurance regulator.
[784] Three jobs. Policies to exporters. Covers to banks, so exporters get finance. And insurance for Indian investment abroad.
[793] Hold one simple rule here: policies to exporters, covers to banks.
[799] Alongside those three jobs, ECGC also publishes country ratings, shares buyer credit-worthiness information, and helps exporters recover bad debts.
[809] A trap from all three shifts of July twenty twenty-four: ECGC protects Indian exporters and Indian banks against foreign buyers. It never insures a foreign exporter or seller.
[822] What does the policy cover? Commercial risks: the buyer goes insolvent, or simply doesn't pay within four months of the due date.
[830] Or the buyer refuses to accept the goods.
[833] Political risks: the transfer is blocked, a war, a new import ban, or a voyage diverted at extra cost.
[840] How much political cover for each country? For most, open cover: no limit. For riskier ones, restricted: a yearly limit, or case by case.
[851] Not covered: quality disputes, the exporter's own fault, exchange-rate losses, and damage to goods.
[858] Older study material sometimes mentions an Exchange Fluctuation Risk Cover, but it is not on ECGC's product list today; currency risk stays excluded and is hedged with a forward contract.
[869] And two sly ones. The buyer fails to get his own import permit: not covered. The collecting bank or agent defaults: not covered.
[883] Now the standard policy: the Shipments Comprehensive Risks Policy, SCR. For exports above five crore rupees a year, on short credit.
[892] Short means a credit period up to a hundred eighty days. Longer credit is for ECGC's medium-term policies.
[899] Whole turnover: every shipment goes under the policy. She can't insure only the risky buyers.
[906] Now my question. How much of a loss does the standard policy pay?
[915] Ninety per cent. Not a hundred. She keeps ten, so she still chooses buyers carefully. That's risk-sharing.
[923] Our Country Z loss: eighty thousand dollars. What does ECGC pay, and what does she bear?
[935] Seventy-two thousand from ECGC. Eight thousand she bears.
[939] Her side of the deal: declare every shipment by the fifteenth of the next month, and report bills overdue by thirty days.
[947] A few more Standard Policy rules that get asked: it runs for twelve months, shipments under an LC may be excluded, claims must be filed within three hundred sixty days of the due date or five hundred forty days of policy expiry, whichever is earlier, and claim-free exporters earn a five per cent annual no-claim bonus up to fifty per cent.
[970] And the cover starts at shipment. Before shipment, say the buyer cancels? Not under the standard policy. Exams call this pre-shipment and post-shipment risk.
[981] The rest of the shelf, one line each. Exports up to five crore: the Small Exporters Policy, SEP, with a shorter wait.
[989] And richer cover: ninety-five per cent for commercial losses, a hundred for political. The one policy on this shelf that can pay in full.
[998] Specifically, SEP halves the waiting period from four months to two months, gives sixty days instead of thirty to report overdues, caps maximum liability at two crore rupees, and starts at a five thousand rupee minimum premium.
[1014] Very small exporters, up to one crore: MEP, the micro exporters' policy. Large ones, twenty lakh premium or more: the Export Turnover Policy.
[1027] Just one shipment? The Specific Shipment Policy, SSP. Just chosen buyers? The Export Specific Buyers Policy, BWP, buyer-wise. Both pay eighty per cent. Keep one short line on the board: whole turnover pays ninety, pick-and-choose pays eighty, small reaches up to a hundred.
[1047] Many shipments to one buyer: the Buyer Exposure Policy. Many buyers: the Multi-Buyer Exposure Policy. Premium on the most ECGC will pay, not per shipment.
[1058] And policies for consignment exports, services, software, and construction projects abroad.
[1064] One to know by name: the IT-Enabled Services Policy, for an exporter of IT-enabled services to a single overseas customer. Papers have named it.
[1074] The policies, tested. One. ECGC's original name?
[1082] Export Risks Insurance Corporation. Two, a single risky shipment. Can she cover just that one under SCR?
[1093] No. SCR is whole turnover. One shipment: SSP. And ECGC insures payment, usually not all of it.
## Close
[1102] Back to our opening. Country Z blocks the money. Who carries the loss?
[1110] With the standard policy: ECGC, ninety per cent. Our exporter, ten. That's the third name.
[1118] Before we sketch the closing map, six past-exam questions, fresh numbers, mixed formats.
[1124] One, a three-statement check on shipping risk. Statement one: it covers loss, damage, or delay to goods in transit. Statement two: it is insured through marine or cargo insurance, not ECGC. Statement three: it is always solely the importer's responsibility. Which of the three hold true?
[1151] Statements one and two only. Statement three is wrong because transit risk follows the agreed Incoterm, not automatically the importer.
[1160] Two, a scenario. War closes a sea lane. The ship diverts outside India, and the exporter pays extra freight he cannot recover from the buyer. Which risk, and who covers it?
[1176] Political risk, under ECGC's policy. Damage or delay to the cargo itself would be shipping risk, for the marine insurer.
[1184] Three, an except question. An Indian exporter ships under an irrevocable confirmed LC confirmed by a bank in India. This protects the exporter from all of the following except: buyer risk, issuing-bank risk, country risk, or exchange risk?
[1205] Exchange risk. The confirming bank absorbs buyer, issuing-bank, and country risk, while currency movement before conversion stays with the exporter.
[1214] Four, a no-options numerical. A bank has total assets of one lakh fifty thousand crore rupees and net funded exposure of two thousand four hundred crore rupees to a B-one country, all long-term. Work out the country-risk provision in crore rupees. Try it on the calculator; stop the video if you need longer.
[1246] One hundred twenty crore rupees. Two thousand four hundred divided by one lakh fifty thousand is one point six per cent, above the one per cent trigger, and five per cent of two thousand four hundred is one hundred twenty.
[1258] Five, another except question. Which of these is not covered under ECGC's Standard Policy: buyer insolvency, a war blocking payment transfer, a quality dispute raised by the buyer, or a buyer's protracted default after four months?
[1279] A quality dispute raised by the buyer. Commercial disputes, exchange-rate losses, collecting-bank default, and foreign sellers are all outside ECGC's standard cover.
[1289] Six, a quick policy case without options. A small exporter with annual turnover of three crore rupees buys the Small Exporters Policy and suffers a sixty thousand dollar commercial loss when the buyer turns insolvent. How much does ECGC pay, in dollar terms?
[1316] Fifty-seven thousand dollars' worth. Turnover up to five crore qualifies for SEP, which pays ninety-five per cent on commercial losses, and ninety-five per cent of sixty thousand is fifty-seven thousand.
[1329] Now read the risk board back from memory. First node: risks in trade?
[1338] Buyer risk to the exporter, seller risk to the importer; commercial and political; marine insures the cargo, ECGC insures the payment. Second node: country risk?
[1354] Transfer risk inside it; grades by ECGC, provisions by RBI, go by the letter; one per cent, net funded; point two five to a hundred. Third node: ECGC?
[1370] Nineteen fifty-seven, ERIC; Government-owned; policies to exporters, covers to banks. Fourth node: policies?
[1383] Whole turnover pays ninety per cent, pick-and-choose pays eighty, small reaches up to a hundred: SCR ninety per cent, SSP and BWP eighty, SEP ninety-five on commercial and a hundred on political. That's the full set.
[1399] Homework. A loss of fifty thousand dollars under the Specific Shipment Policy: work out what ECGC pays.
[1406] Next class, her bank asks who covers its packing credit: ECGC's covers for banks, claims, and EXIM Bank.
[1414] That's risk, named and shared. Take it easy, let the three owners sink in, and I'll see you back on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
