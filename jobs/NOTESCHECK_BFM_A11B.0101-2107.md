# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A11b · 2027-01-01 21:07 IST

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
 "id": "A11b",
 "title": "Export Finance: Packing Credit and PCFC",
 "line": "Compute packing credit limits, liquidate bills, and apply PCFC rules.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Export finance: before and after", "arms": [ [ "Packing credit limit", [ "Lower of FOB and cost, less margin", "Never use CIF; strip freight and insurance", "Staged drawals: never deduct margin twice" ] ], [ "Time and liquidation", [ "360 days max; ab initio if missed", "Export bill liquidates; never sister concerns", "EEFC or rupees only to exports done" ] ], [ "Post-shipment credit", [ "Bills bought, collection advance, duty drawback", "Sight: transit period; usance: 365 days", "Overdue paid in rupees: EDPMS stays open" ] ], [ "PCFC and EBR", [ "Dollar loan for cash exports only", "No export on PCFC means TT selling", "EBR rediscount: up to 180 days" ] ] ] }
    }
   ]
  },
  {
   "t": "What packing credit covers",
   "at": 63,
   "b": [
    { "p": "**Pre-shipment credit** (or **packing credit**, started by RBI in 1967) funds buying, making, or packing goods, or working costs for services."
    },
    { "p": "Before releasing funds, banks check an **LC** or **confirmed irrevocable export order**, valid IEC, and no RBI caution or **ECGC** (Export Credit Guarantee Corporation) specific approval list."
    },
    { "p": "Banks waive order-by-order checks for good-record exporters. **Pre-shipment and post-shipment limits** must be interchangeable. Separate account per packing credit, released in one go or stages."
    }
   ]
  },
  {
   "t": "Running account and sub-supply",
   "at": 118,
   "b": [
    { "sides": [ [ "Before any order", "Running account", "For good-record exporters, or EOU (export-oriented) and SEZ units. Export bills mark off the oldest loan first (FIFO)." ], [ "Export house supplier", "Inland LC only", "Sub-suppliers get packing credit against an inland LC for the first stage of production only." ] ]
    },
    { "trap": "“Sub-suppliers of an export house can get a running account.” Wrong. Running account facility is barred for sub-suppliers."
    }
   ]
  },
  {
   "t": "How much: FOB vs domestic cost",
   "at": 173,
   "b": [
    { "p": "RBI requires **need-based** limits. Practice: **lower of FOB and domestic cost, less margin**. Never use CIF; strip freight and insurance."
    },
    { "calc": { "t": "FOB ₹102L vs cost ₹90L; 10% margin", "keys": [ "90", "×", "0.9", "=" ], "a": "₹81 lakh", "note": "Drawn ₹35L + ₹28L = ₹63L. Balance left: ₹18L (never deduct margin twice)." }
    },
    { "trap": "“Use CIF value, and deduct margin on each tranche.” Wrong. Strip freight and insurance first, and deduct margin once."
    }
   ]
  },
  {
   "t": "Tenure: 360 days and ab initio",
   "at": 378,
   "b": [
    { "p": "The bank fixes packing credit tenure **case by case** (no fixed 180+180 slab today) and sets rupee interest under its Board policy."
    },
    { "p": "Outer limit is **360 days** from the advance (450 days applied only to credit disbursed up to 30 June 2026)."
    },
    { "p": "If no export bill closes it in 360 days, it stops being export credit **ab initio** (from day one). If no export happens, the bank charges its **domestic lending rate plus penal charges**."
    },
    { "key": "Three-sixty before shipment, three-sixty-five after."
    }
   ]
  },
  {
   "t": "Liquidation and substitution",
   "at": 482,
   "b": [
    { "p": "Normally, buying or discounting the export bill **liquidates** (repays) packing credit and turns it into post-shipment credit."
    },
    { "head": [ "Allowed route", "Condition" ], "row": [ [ "Export bill proceeds", "Normal route; partial shipment repays part" ], [ "EEFC account or own rupees", "Only to the extent exports actually happened" ], [ "Substitution of contract", "Good record, unavoidable, no packing credit taken elsewhere" ] ]
    },
    { "trap": "“Packing credit can be liquidated with a sister concern’s export order.” Wrong. Substitution is never allowed with sister, associate, or group concerns."
    }
   ]
  },
  {
   "t": "Post-shipment: three forms",
   "at": 612,
   "b": [
    { "head": [ "Post-shipment form", "How it works" ], "row": [ [ "Bills bought / discounted / negotiated", "Bank pays now against export bill" ], [ "Advance on collection bills", "Loan against bills sent for collection" ], [ "Duty drawback advance", "Loan once Customs certifies input-duty refund provisionally" ] ]
    },
    { "p": "Banks may also finance **undrawn balances** (when bills cover 90% to 98% of FOB) and **consignment exports** (same interest as cash sales)."
    },
    { "p": "**Sight bill** runs for the **normal transit period** (e.g., 25 days non-LC). **Usance bill** runs up to **365 days from shipment**, transit and grace included. Paying an overdue loan in rupees keeps **EDPMS open** until the buyer pays."
    }
   ]
  },
  {
   "t": "PCFC and EBR in dollars",
   "at": 1052,
   "b": [
    { "p": "**PCFC** (Pre-shipment Credit in Foreign Currency) funds domestic and imported inputs for **cash exports only**, priced on a dollar benchmark, up to **360 days**."
    },
    { "p": "If no export happens in 360 days, the exporter buys dollars to repay the loan at the **TT selling** rate."
    },
    { "p": "After shipment, the bank discounts the dollar bill and rediscounts it abroad under **EBR** (Export Bills Rediscounting): up to **180 days from shipment** (transit and grace included), usually **with recourse** (limit restored only on realisation)."
    },
    { "key": "No export on PCFC means TT selling."
    }
   ]
  },
  {
   "t": "Worked case: limit and drawal",
   "at": 810,
   "b": [
    { "p": "Coimbatore exporter: CIF **USD 160,000** (freight USD 6,500, insurance USD 3,500), rate **₹84**, domestic cost **₹125 lakh**, margin **15%**."
    },
    { "calc": { "t": "FOB value in rupees (USD 150,000 × ₹84)", "keys": [ "150000", "×", "84", "=" ], "a": "₹1,26,00,000", "note": "Cost ₹125 lakh is lower than FOB ₹126 lakh." }
    },
    { "calc": { "t": "Sanctioned limit (85% of ₹125 lakh)", "keys": [ "125", "×", "0.85", "=" ], "a": "₹106.25 lakh", "note": "Drawn ₹42L + ₹38L = ₹80L. Next request ₹30L: release max ₹26.25L." }
    }
   ]
  },
  {
   "t": "Worked case: bill liquidation",
   "at": 932,
   "b": [
    { "p": "Full ₹106.25 lakh drawn; interest **₹2.15 lakh**. She ships CIF **USD 160,000**. Spot **84.30 / 84.40**, bill buying margin **₹0.10**."
    },
    { "calc": { "t": "Bill proceeds (bank buys: 84.30 − 0.10 = 84.20)", "keys": [ "160000", "×", "84.20", "=" ], "a": "₹1,34,72,000" }
    },
    { "calc": { "t": "Net credit (dues ₹106.25L + ₹2.15L = ₹108.40L)", "keys": [ "134.72", "−", "108.40", "=" ], "a": "₹26.32 lakh", "note": "If zero export in 360 days: fails ab initio, domestic rate + penalty." }
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1160,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "CIF USD 80,000 (freight and insurance USD 5,000), rate ₹82, cost ₹64 lakh, margin 20%. Packing credit limit?", "Limit after margin is ₹54 lakh. Drawn ₹19 lakh and ₹23 lakh. Max next release on a ₹16 lakh request?", "State the max days for packing credit, usance post-shipment credit, and EBR.", "PCFC of USD 50,000 has no export in 360 days. TT buying 83.90, TT selling 84.35. Rupees payable?", "Can an exporter liquidate packing credit with her own unfinanced London order?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1160,
   "b": [
    { "ask": [ "**₹49.20 lakh.** FOB USD 75,000 × ₹82 = ₹61.50L (lower than ₹64L); × 0.80 = ₹49.20L.", "**₹12 lakh.** ₹54L − (₹19L + ₹23L) = ₹12L. Never deduct margin twice.", "**360, 365, and 180 days.** Usance and EBR count from shipment, including transit and grace.", "**₹42,17,500.** No dollars came in, so bank sells at TT selling: 50,000 × 84.35.", "**Yes**, if good record and bank verifies no packing credit was taken elsewhere on it." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1417,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Packing credit limit rule?", "Lower of FOB and cost, less margin (never CIF)" ], [ "Who cannot get running account?", "Sub-suppliers of an export house" ], [ "Packing credit outer limit?", "360 days; fails ab initio if missed" ], [ "If no export happens?", "Domestic lending rate plus penal charges" ], [ "Substitution barred for?", "Sister, associate, or group concerns" ], [ "Post-shipment usance cap?", "365 days from shipment (transit + grace)" ], [ "No export on PCFC?", "Settle at TT selling rate" ], [ "EBR maximum period?", "180 days from shipment, usually with recourse" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Our Tiruppur exporter walks into your branch with a Hamburg order for forty thousand shirts. She needs fabric today, and Hamburg pays months later.
[10] Before we fund her, one quick check from last class. Goods invoiced in dollars, shipped on the tenth of March. Realise by when?
[22] The tenth of December, nine months. Last class was the rules. Today, the money that keeps her running until then.
[30] Why it matters: packing credit showed up in June twenty twenty-three as a five-mark limit and drawdown case, and again in December twenty twenty-three in statement questions on liquidation and tenure.
[42] Put her Hamburg order on the board: forty thousand shirts, cash needed upfront, export dollars months away.
[49] She asks your branch for a loan. Do you lend the full order value, or only what the shirts cost to make?
[60] Keep your answer. The numbers will settle it in a minute.
## Chapter 1 · Packing credit, and how much
[63] A loan to an exporter before shipment has two names. Pre-shipment credit, or packing credit.
[69] It pays to buy, process, make or pack the goods. For a service exporter, the working costs.
[76] RBI started this export finance scheme in nineteen sixty-seven, to give exporters working capital at rates like the world's.
[83] Before your branch releases a single rupee, what does the bank want to see first?
[92] An LC in her favour, or a confirmed, irrevocable export order. Or other proof of an order.
[99] Banks also check she has an IEC, and isn't on RBI's caution list or the specific approval list of ECGC, the Export Credit Guarantee Corporation of India. That's bank practice.
[111] For exporters with a good record, banks shall waive showing each order. Orders exist; she just sends a regular list of them.
[118] Some exporters must buy cotton in season, before any order arrives. For them there's the running account.
[125] A running account goes further: packing credit before any order exists, for exporters with a good track record, or EOU and SEZ units, that is, export-oriented units and units in special economic zones. Bills mark off the oldest loan first. Running account facility is barred for sub-suppliers of an export house, who receive packing credit against an inland LC for the first stage of production only.
[154] The bank keeps a separate account for each packing credit, and releases it in one go, or in stages.
[160] If a maker supplies an export house, she can still get packing credit. The export house's bank opens an inland LC for her.
[168] And her pre-shipment and post-shipment limits are interchangeable. Banks must allow that.
[173] Now, how much? RBI gives no formula. It says limits must be need-based, and not refused just for want of collateral.
[183] In practice, banks usually lend the lower of two numbers, the FOB value and her domestic cost, less a margin. Hold this short rule: lower of FOB and cost, less margin, never CIF.
[198] The margin is her own share. The bank won't fund every rupee; she puts in some herself. This is the method exam sums use.
[207] FOB, free on board, is the goods' value at our port. No freight, no insurance.
[214] Her order is CIF a hundred and twenty-five thousand dollars. Freight and insurance cost five thousand. What's the FOB?
[225] A hundred and twenty thousand dollars. It's tempting to take the CIF value. Don't: freight and insurance aren't her export.
[234] Take a rate of eighty-five rupees, for illustration. Her domestic cost is ninety lakh, with a ten per cent margin. Work it on your own first; the pause button is yours.
[256] Let's walk the board. FOB in rupees: one twenty thousand times eighty-five, one crore two lakh. Compare with her domestic cost, ninety lakh. The lower figure is ninety lakh.
[269] Less ten per cent: ten per cent of ninety lakh is nine lakh. The bank funds ninety per cent, so on your calculator press ninety lakh, times zero point nine, equals eighty-one lakh.
[281] So our opening question. Neither the full order, nor the full cost. The lower value, less her own margin.
[288] She doesn't take it all at once. Yarn first, thirty-five lakh. Stitching, twenty-eight lakh. Each drawal in its own account.
[297] Now she asks for twenty-five lakh for packing. How much can the branch release?
[309] Thirty-five plus twenty-eight is sixty-three lakh already drawn. Eighty-one minus sixty-three: eighteen lakh, not twenty-five. The margin is already taken; never take it twice.
[322] Watch how the examiner frames these limit sums. You will often get a CIF value with freight and insurance listed separately, so your first job is stripping them out to find FOB.
[333] And when a limit question comes without options, don't round halfway; carry the exact rupee figure to the end.
[340] Now you set the limit. One. Packing credit is given before, or after, shipment?
[349] Before. Two, the numbers flip. Domestic cost ninety-five lakh, FOB value eighty lakh, margin ten per cent. The limit?
[366] Seventy-two lakh: this time the lower is the FOB, eighty lakh less ten per cent. Back to that one line: lower of FOB and cost, less margin, never CIF.
## Chapter 2 · Time, and paying it back
[378] Next, how the loan comes back. First: which value do we never use for the limit?
[386] CIF. Now time. How long may her packing credit run?
[396] The bank sets the period case by case: time to buy, make and ship. It can extend for a genuine delay, but never past the outer line.
[404] If no export bill closes it within three hundred and sixty days from the loan, it stops being export credit from the start. Exam word: ab initio.
[415] Released on the fifteenth of January twenty twenty-seven? Day three sixty is the tenth of January twenty twenty-eight. Miss it, and it fails from the fifteenth.
[425] And if she never exports at all? The bank charges its domestic lending rate, plus any penal charge in its Board policy.
[432] You may have read four hundred and fifty days. Banks could allow that, as trade relief, only on credit disbursed up to thirtieth June twenty twenty-six.
[442] For any new packing credit, it's three sixty.
[446] Under the current RBI directions there is no fixed slab. The bank fixes the period case by case to match buying, making, and shipping, and sets rupee export credit interest under its Board-approved policy.
[458] Some older notes, and recalled answers from twenty twenty-three, still say one-eighty days, extendable by another one-eighty to three-sixty. That split is not in today's directions.
[470] Today's rule: period case by case, three-sixty days from the advance as the outer line. Put one crisp line on the board: three-sixty before shipment, three-sixty-five after.
[482] How is packing credit repaid? Not from her own pocket, normally.
[486] When she ships, the bank buys or discounts her export bill. Those proceeds repay the packing credit. The exam word is liquidation.
[495] By agreement, she may also repay from her EEFC account, her Exchange Earners' Foreign Currency account, or from her rupees, but only as far as she has exported.
[506] Hamburg cancels part of the order. Can a bill for a Dubai order repay this loan?
[516] Yes, for a good-record exporter, if truly unavoidable. It's called substitution of contract. But not with sister or group concerns. Hold one simple rule here: export bill liquidates, never a sister concern.
[530] Liquidation is where the statement questions live, so get every permitted route clear.
[535] First, when the bank buys or discounts the export bill, those proceeds liquidate the packing credit and turn pre-shipment credit into post-shipment credit.
[544] Second, a good-track-record exporter can also mark off packing credit with export documents of another order on which no packing credit was drawn: after the bank checks no packing credit was taken from another bank on those bills. For example, if our Tiruppur exporter funded a separate London shipment from her own cash, her bank can let those bill proceeds close the Hamburg packing credit.
[568] Two traps to watch: substitution is never allowed with sister, associate or group concerns, and repaying from EEFC or rupees is allowed only to the extent exports have actually taken place.
[584] The repayment rules, tested. One. The outer limit for packing credit: three sixty or three sixty-five days?
[595] Three sixty. Two, the bad day. Her export never happens. Which rate?
[604] Domestic lending rate, plus penal charges. In normal life, though, the export bill repays the packing credit.
## Chapter 3 · After shipment
[612] After shipment, a new loan takes over. What normally liquidates, that is, repays, packing credit?
[622] The export bill. Now, post-shipment credit, the finance after she ships. Three main forms. Can you name one?
[634] One, the bank purchases, discounts or negotiates her export bill. Two, an advance against a bill sent for collection. Three, an advance against her duty drawback.
[646] Duty drawback is the Customs refund of duties on her inputs. The bank lends against it once Customs certifies it provisionally.
[655] Let's repay her packing credit on the board. She sold CIF, so her bill is the full hundred and twenty-five thousand dollars. Bill buying rate: eighty-four rupees eighty paise, illustrative. Work out the rupee proceeds.
[679] One crore six lakh. Her packing credit was eighty-one lakh, fully drawn. Add interest of, say, one lakh thirty-five thousand, and she owes eighty-two lakh thirty-five thousand.
[691] So the bank keeps eighty-two lakh thirty-five, and credits her the rest: twenty-three lakh sixty-five thousand.
[698] Suppose she ships only half: a bill of sixty-two thousand five hundred dollars. Proceeds, fifty-three lakh.
[705] That repays part. Eighty-one minus fifty-three leaves twenty-eight lakh as packing credit for her next shipment, inside the three sixty days.
[714] How long can post-shipment credit run? For a sight bill, the normal transit period. FEDAI sets it, for example twenty-five days for a foreign currency bill not under an LC.
[726] For a usance bill, up to three hundred and sixty-five days from shipment, transit and grace included.
[732] Hold that line again: three-sixty before shipment, three-sixty-five after. Keep those two ceilings apart.
[743] Two smaller forms, quickly. First, the undrawn balance. Some trades draw bills for ninety to ninety-eight per cent of FOB; the rest may be financed too.
[753] Second, consignment exports, sent to be sold abroad later. They carry the same interest as cash sales.
[761] Hamburg is late. Can she pay off the overdue loan from her own rupees? Yes. But her export entry stays open in EDPMS until Hamburg pays.
[774] Post-shipment, tested. One. Name the three forms of post-shipment credit.
[784] Bills bought or discounted, advance on collection bills, advance on duty drawback. Two, mind the start date. A usance bill: three sixty-five days from what?
[800] From shipment, not from the bill date. The periods side by side: sight bills get the transit period; usance bills, up to a year from shipment.
[810] Now a full branch case, pre-shipment to post-shipment, the way today's paper sets a five-mark block. A Coimbatore engineering exporter holds a confirmed irrevocable order for machine parts worth CIF one lakh sixty thousand dollars. Ocean freight is six thousand five hundred dollars, and marine insurance is three thousand five hundred dollars. Her domestic cost of production is one crore twenty-five lakh rupees, the bank's margin is fifteen per cent, and the notional conversion rate is eighty-four rupees per dollar.
[843] Step one. Derive her FOB value and calculate her packing credit limit. Give the keys a go yourself before I go on.
[863] Strip freight and insurance: one lakh sixty thousand, minus six thousand five hundred, minus three thousand five hundred, equals one lakh fifty thousand dollars FOB. Times eighty-four, equals one crore twenty-six lakh rupees. Domestic cost is one crore twenty-five lakh, the lower figure. Fifteen percent margin is eighteen point seven five lakh, so the bank funds eighty-five percent: press one twenty-five, times zero point eight five, equals a limit of one hundred and six point two five lakh rupees.
[895] Step two. She draws forty-two lakh rupees for raw steel and thirty-eight lakh rupees for machining, each in a separate account. Now she requests thirty lakh rupees for export packing. How much can the branch release?
[919] Forty-two plus thirty-eight: eighty lakh already drawn. One hundred and six point two five, minus eighty: twenty-six point two five lakh. That is the cap, not thirty, and the margin is not taken again.
[932] Step three. She draws the full one hundred and six point two five lakh and ships the entire CIF one lakh sixty thousand dollar order. The branch purchases her sight bill. Interbank spot is eighty-four point three zero, eighty-four point four zero, and the bank's bill buying margin is zero point one zero rupees. Accrued packing credit interest is two point one five lakh rupees. How much net rupee amount is credited to her current account? Pause the video to run all four steps, and check which side of the counter the bank is on.
[979] She hands over dollars, so the bank buys, at the lower side, eighty-four point three zero, less its margin of ten paise: a bill buying rate of eighty-four point two zero. One lakh sixty thousand, times eighty-four point two, equals one crore thirty-four lakh seventy-two thousand rupees. Dues: one hundred and six point two five plus two point one five, equals one hundred and eight point four lakh. Proceeds minus dues: twenty-six point three two lakh. Twenty-six lakh thirty-two thousand rupees go to her account.
[1012] Step four. Suppose instead she fails to lodge export documents within three-sixty days from the date of advance, and the order is cancelled with zero exports. How does the branch treat the advance?
[1030] It ceases to be export credit ab initio, from day one. And because no export took place, the branch charges its domestic lending rate plus penal charges under its Board-approved policy.
[1042] That chain, FOB, compare with cost, staged drawals, then the bank's buying side to liquidate, is the backbone of a packing credit case.
## Chapter 4 · In foreign currency
[1052] Last, the dollar version. First: a sight bill's post-shipment period is called?
[1061] The normal transit period. Now, her loan could be in dollars, not rupees: PCFC, pre-shipment credit in foreign currency.
[1070] Why? Dollar loans often cost less than rupee loans. Her bank prices it on a dollar benchmark rate, and funds it from foreign currency deposits or lines abroad.
[1080] It covers domestic and imported inputs, for cash exports only. Same three sixty days. Keep one short line on the board: no export on PCFC means TT selling.
[1092] Why selling? No dollars came in. To repay a dollar loan she must buy dollars, and the bank sells them.
[1099] After shipment, her export bill in dollars repays the PCFC. Her bank discounts the bill, then sells it on to a bank abroad.
[1107] That second discount is a rediscount. The scheme is EBR, Export Bills Rediscounting, mainly for usance bills up to a hundred and eighty days.
[1117] That one-eighty-day cap for EBR runs from the date of shipment, including normal transit period and grace period, and is usually with recourse, so the exporter's limit is restored only when the bill is actually realised.
[1131] Dollars in, dollars out; the rupee waits outside.
[1134] Two on PCFC. One. Cash exports only?
[1141] Yes. Two, the failed export again. No export in three sixty days. Which rate settles it?
[1151] TT selling. No export on PCFC means TT selling. In short, PCFC follows the rupee rules, in dollars.
## Close
[1160] Before we draw our closing map, six past-exam questions, fresh numbers, mixed formats.
[1165] Question one, statements. Statement one: purchasing or discounting the export bill liquidates packing credit and converts it into post-shipment credit. Statement two: a good-track-record exporter can mark off packing credit with export documents of another order on which no packing credit was drawn from any bank. Statement three: packing credit may be liquidated using an export order of a sister concern. Which statements are correct?
[1200] Statements one and two only; substitution or cross-liquidation is never allowed with sister, associate, or group concerns.
[1208] Question two, spot the false one. Which of the following is not true about a running account for packing credit? A, credit can be released before a firm export order arrives. B, export bills mark off drawals on a first-in, first-out basis. C, it can be granted to sub-suppliers of an export house. D, each drawal is limited to the sanction period or three-sixty days, whichever is earlier.
[1242] C is not true; running account facility is barred for sub-suppliers, who receive packing credit against an inland LC for the first stage of production only.
[1253] Question three, no options. A Moradabad brassware exporter holds a CIF order of eighty thousand dollars, including five thousand dollars of freight and insurance. The notional rate is eighty-two rupees per dollar, domestic cost is sixty-four lakh rupees, and margin is twenty per cent. How much packing credit can she get, in lakh rupees? Pause here if you'd like a little longer.
[1286] Forty-nine point two zero lakh rupees. FOB is seventy-five thousand dollars, times eighty-two equals sixty-one point five zero lakh, which is lower than sixty-four lakh; less twenty per cent margin of twelve point three zero lakh leaves forty-nine point two zero lakh.
[1304] Question four, no options. An exporter's sanctioned packing credit limit after margin is fifty-four lakh rupees. She has drawn nineteen lakh and twenty-three lakh in two tranches, and now asks for sixteen lakh more. What is the maximum the branch can release, in lakh rupees?
[1330] Twelve lakh rupees. Nineteen plus twenty-three is forty-two lakh already drawn, leaving fifty-four minus forty-two equals twelve lakh; never deduct margin twice.
[1341] Question five, quick ceilings match. State the maximum period for packing credit, for post-shipment usance bills, and for Export Bills Rediscounting abroad.
[1357] Three-sixty days for packing credit, three-sixty-five days from shipment for usance post-shipment credit, and one-eighty days from shipment for EBR, with normal transit period and grace included in the post-shipment caps.
[1372] Question six, foreign currency trap. An exporter draws PCFC of fifty thousand dollars, fails to export within three-sixty days, and settles in rupees. The bank's TT buying rate is eighty-three point nine zero and TT selling rate is eighty-four point three five. Which rate applies, and how many rupees must she pay?
[1403] TT selling rate of eighty-four point three five, giving forty-two lakh seventeen thousand five hundred rupees; because no export dollars arrived, she must buy dollars from the bank to repay the dollar loan.
[1417] Now read the five nodes back off the board. First node: packing credit?
[1425] Before shipment, against an order; running account for good records. Second node: how much?
[1436] Lower of FOB and cost, less margin, never CIF; need-based. Third node: time and repayment?
[1448] Three-sixty before shipment; export bill liquidates, never a sister concern. Fourth node: post-shipment?
[1460] Bills bought, collection, drawback; transit period, or three-sixty-five after shipment. Fifth node: PCFC?
[1473] Dollars, cash exports, no export on PCFC means TT selling; EBR after, up to one-eighty days. That's the whole board.
[1483] Homework. Make up your own order, and work out its packing credit limit.
[1487] Next class, the full case on our Tiruppur exporter: Hamburg doesn't pay on the due date, and we see what your branch does with her bill.
[1496] That's export finance done for today. Keep those four hooks close, give the numbers a night to settle, and come back to OfficerOS for the bills.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
