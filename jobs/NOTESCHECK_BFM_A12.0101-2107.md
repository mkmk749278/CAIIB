# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A12 · 2027-01-01 21:07 IST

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
 "id": "A12",
 "title": "Export Bill Discounting and Crystallisation",
 "line": "Discount export bills, compute upfront interest, and crystallise unpaid bills.",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Export bill: discount to unpaid", "arms": [ [ "Three terms and rate", [ "Sight purchased, usance discounted, LC negotiated", "Use bill buying rate or forward rate", "Usance adds completed months of premium" ] ], [ "Interest up front", [ "After sight adds 25 days NTP", "Fixed date skips transit period", "Early payment: bank refunds extra interest" ] ], [ "Crystallisation", [ "Bank policy sets the crystallisation day", "Unpaid turns to rupees on TT selling", "Overdue interest runs from due date" ] ], [ "Late money and EDPMS", [ "Late dollars land on TT buying", "Value date stops interest clock", "Rupee payoff leaves EDPMS open" ] ] ] }
    }
   ]
  },
  {
   "t": "Three words for export bills",
   "at": 65,
   "b": [
    { "head": [ "Bill type", "Bank word", "Short form" ], "row": [ [ "Sight / demand bill", "Purchased", "EDBP (Export Documentary Bills Purchased)" ], [ "Usance bill (non-LC)", "Discounted", "EBD (Export Bill Discounting)" ], [ "Bill under an LC", "Negotiated", "Bank buys against LC documents" ] ]
    },
    { "p": "All three pay the exporter now and collect later. The bank does **not** buy the buyer’s risk: if unpaid, the exporter owes the dollars."
    },
    { "key": "Sight is purchased, usance discounted, LC negotiated."
    }
   ]
  },
  {
   "t": "Building the bill buying rate",
   "at": 131,
   "b": [
    { "p": "Bank receives dollars, so pick **spot buying** (lower side) and **subtract** margin. Sight adds no premium; usance adds **completed months’** premium first. Forward rate beats board."
    },
    { "calc": { "t": "Spot 85.50 + 2m premium 0.4375, less 0.16% margin", "keys": [ "85.50", "+", "0.4375", "=", "×", "0.9984", "=" ], "a": "85.80", "note": "Round to nearest 0.0025 if asked. USD 100,000 × 85.80 = ₹85,80,000." }
    }
   ]
  },
  {
   "t": "Interest up front and NTP",
   "at": 281,
   "b": [
    { "p": "Interest is taken **up front**. Add **NTP** (Normal Transit Period, 25 days) to find the **notional due date**."
    },
    { "sides": [ [ "Sight or after-sight", "Add 25d NTP", "60d after sight = 85d. Sight = 25d." ], [ "Fixed date from shipment", "Skip NTP", "Due date is already known." ] ]
    },
    { "key": "After sight adds transit, fixed date skips it. Early payment gets a refund."
    }
   ]
  },
  {
   "t": "When a bill goes unpaid",
   "at": 477,
   "b": [
    { "p": "Unpaid on due date (usance) or after NTP plus grace (sight) means **overdue**. The bank **crystallises** the unpaid dollar debt into a fixed **rupee debt**."
    },
    { "p": "**Each bank’s policy** sets the crystallisation day (old rule: 30 days). Even with country **externalisation** blocks, crystallisation still applies."
    },
    { "trap": "“Collection bills are crystallised on day 30.” Wrong. No advance was paid, so nothing is crystallised; proceeds convert at TT buying when credited to Nostro."
    }
   ]
  },
  {
   "t": "Crystallisation rate and dues",
   "at": 572,
   "b": [
    { "p": "On crystallisation day, the dollars never arrived, so the bank **sells** dollars to the exporter at **TT selling** (higher spot plus selling margin)."
    },
    { "p": "Overdue interest runs from the due date to crystallisation day on the original advance, then on the **crystallised rupee debt** after that."
    },
    { "key": "Unpaid turns to rupees on TT selling."
    },
    { "trap": "“Crystallisation uses bill buying because it is an export bill.” Wrong. The exporter owes missing dollars, so the bank sells at TT selling."
    }
   ]
  },
  {
   "t": "Late dollars, dishonour, EDPMS",
   "at": 700,
   "b": [
    { "p": "Late dollars after crystallisation convert at **TT buying**. Interest stops on the **Nostro value date**, even if advice comes later."
    },
    { "p": "**Dishonoured before crystallisation**: recover bill plus foreign charges at **TT selling**."
    },
    { "p": "Clearing a rupee advance from own rupees leaves **EDPMS** open until forex arrives. After a **guarantee default**, export proceeds close EDPMS first, then the bank may **set off** dues."
    },
    { "key": "Late dollars land on TT buying, value date stops the clock."
    }
   ]
  },
  {
   "t": "Worked case: discount & credit",
   "at": 882,
   "b": [
    { "p": "Pune exporter: **USD 200,000**, 60d after sight, 25d NTP (85d). Spot **84.70 / 84.80**, 2m premium **0.30**, buy margin **0.20%**, interest **7.3%** (365d)."
    },
    { "calc": { "t": "Bill buying rate and rupee value", "keys": [ "84.70", "+", "0.30", "=", "×", "0.998", "=", "×", "200000", "=" ], "a": "₹1,69,66,000", "note": "Rate is 84.83 exact." }
    },
    { "calc": { "t": "Upfront interest (85d at 7.3%)", "keys": [ "16966000", "×", "0.073", "×", "85", "÷", "365", "=" ], "a": "₹2,88,422", "note": "Net credit: ₹1,69,66,000 − ₹2,88,422 = ₹1,66,77,578." }
    }
   ]
  },
  {
   "t": "Worked case: crystallisation",
   "at": 1014,
   "b": [
    { "p": "Bill unpaid; crystallised **30 days** later. Spot **85.90 / 86.00**, sell margin **0.25%**, overdue rate **10.95%** on ₹1,69,66,000."
    },
    { "calc": { "t": "TT selling debt (86.00 × 1.0025 = 86.215)", "keys": [ "86", "×", "1.0025", "=", "×", "200000", "=" ], "a": "₹1,72,43,000", "note": "Exchange loss: ₹1,72,43,000 − ₹1,69,66,000 = ₹2,77,000." }
    },
    { "calc": { "t": "30-day overdue interest (10.95%)", "keys": [ "16966000", "×", "0.1095", "×", "30", "÷", "365", "=" ], "a": "₹1,52,694", "note": "Total dues on crystallisation day: ₹1,73,95,694." }
    }
   ]
  },
  {
   "t": "Packing credit quick check",
   "at": 1125,
   "b": [
    { "head": [ "Statement", "True or False?" ], "row": [ [ "Unclosed in 360d: loses export status ab initio", "True" ], [ "No export: bank keeps export interest rate", "False (domestic + penal)" ], [ "Any exporter can open a running account", "False (good record, EOU/SEZ)" ], [ "RBI fixes limit as lower of FOB and cost", "False (RBI says need-based)" ], [ "Failed PCFC settles at TT selling", "True (must buy dollars)" ] ]
    },
    { "trap": "“RBI mandates lower of FOB and cost.” Wrong. RBI says need-based; lower of FOB and cost is bank practice."
    }
   ]
  },
  {
   "t": "Your turn: five questions",
   "at": 1246,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Demand export bill USD 50,000; spot 83.40 / 83.50; buy margin 0.10%. Buying rate rounded to 0.0025?", "Unpaid USD 80,000 bill crystallised; spot 84.90 / 85.00; sell margin 0.25%. Rupee debt?", "90d export bill; spot 82.60 / 82.70; 3m premium 0.40; buy margin 0.15%. Rate rounded to 0.0025?", "Sight bill USD 60,000 bought at 85.50. Interest at 7.3% for 25d NTP?", "Fixed-date bill due 90d from shipment: add 25d NTP? Does rupee payoff close EDPMS?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1246,
   "b": [
    { "ask": [ "**83.3175.** No premium on demand bill: 83.40 × 0.999 = 83.3166, rounds to 83.3175.", "**₹68,17,000.** TT selling: 85.00 × 1.0025 = 85.2125, × 80,000.", "**82.8750.** (82.60 + 0.40) × 0.9985 = 82.8755, rounds to 82.8750.", "**₹25,650.** ₹51,30,000 × 0.073 × 25 ÷ 365. Net credit ₹51,04,350.", "**No and no.** Fixed-date skips NTP; EDPMS closes only when forex arrives." ]
    },
    { "p": "Got one wrong? Go back to that page, not the whole class."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1480,
   "b": [
    { "p": "Cover the right side with your hand. Say each answer, then look."
    },
    { "gaps": [ [ "Sight, usance, LC words?", "Purchased, discounted, negotiated" ], [ "Rate for discounting?", "Bill buying (or forward rate)" ], [ "When to add 25d NTP?", "Sight and after-sight; skip for fixed date" ], [ "Who sets crystallisation day?", "Each bank’s own published policy" ], [ "Crystallisation rate?", "TT selling (higher side + margin)" ], [ "Late dollars after crystallisation?", "TT buying; Nostro value date stops clock" ], [ "Collection bill unpaid?", "Not crystallised (no advance paid)" ], [ "Rupee payoff of overdue bill?", "Stops interest, but EDPMS stays open" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Our Tiruppur exporter's second Hamburg bill sits unpaid on its due date. Your branch already paid her rupees in March, and today we find out who carries the risk.
[11] First, a quick check from last class. What normally repays her packing credit?
[19] The export bill, when the bank buys or discounts it. Today we work that discounting sum in full, and then watch what happens when the bill goes unpaid.
[29] Why it matters: this came in the papers we studied as linked case questions. Discounting, then crystallisation.
[36] Put the case on the board: a hundred thousand dollars, payable sixty days after sight, discounted on the first of March.
[44] Her bank discounts it on the first of March. On the due date, Hamburg doesn't pay.
[49] Hamburg doesn't pay on the due date. Does your branch just wait, or turn her dollar debt into rupees?
[60] Keep your answer. We settle it in chapter three, with the rule and the numbers.
## Chapter 1 · Discounting the bill
[65] Banks use three words here. A sight bill is purchased. A usance bill is discounted. A bill under an LC is negotiated. Hold this one line: sight is purchased, usance discounted, LC negotiated.
[81] In exam papers, a sight bill purchase is often shortened to EDBP, Export Documentary Bills Purchased, and a usance bill discount to EBD, Export Bill Discounting.
[93] Both give the exporter money now, before the overseas buyer pays. Cases on export bill rates and discounting came up in June twenty twenty-three, December twenty twenty-three, July twenty twenty-four, as five marks, and June twenty twenty-five.
[107] All three are the same idea. The bank pays her now, and collects from Hamburg later.
[112] Has the bank bought the risk too? No. If Hamburg doesn't pay, she owes the bank those dollars.
[119] Her bill is payable sixty days after sight, not under an LC. Which word fits?
[127] Discounted. It's a usance bill, not under an LC.
[131] Which rate does the bank use? Think back to the counter. The bank receives dollars, so it buys them.
[140] The bill buying rate. Or, if she booked a forward contract, that contracted rate.
[145] Let's build it, as we did before. Spot buying, eighty-five fifty. The bill's sixty days, plus twenty-five in transit: eighty-five days. So two completed months of premium.
[156] Premium forty-three point seven five paise, taking it to eighty-five point nine three seven five. Less a margin of point one six per cent, so multiply by zero point nine nine eight four. Work it out.
[178] Eighty-five rupees eighty paise, exact. That's the bank's bill buying rate.
[186] Her rupee value? A hundred thousand times eighty-five rupees eighty paise.
[194] Eighty-five lakh eighty thousand rupees. Hold on to that number. It's what the bank pays out.
[201] Watch how the examiner frames these rate sums. You are usually given a two-way interbank quote, such as eighty-four seventy, eighty-four eighty, and a percentage exchange margin.
[212] Because the bank is buying dollars from the exporter, always pick the lower, buying side of the quote, and subtract the exchange margin rather than adding it.
[222] For a demand or sight bill there is no forward premium: spot buying minus the margin. For a usance bill, add the premium for the completed months first. Some papers loosely call that the ready rate plus premium.
[236] And if the question asks for it, round the rate to the nearest zero point zero zero two five.
[242] On bills not under an LC, many banks also hold back a margin. That's bank practice; the case will say. Here, none.
[250] The three words, tested. One. A bill under an LC: purchased, discounted, or negotiated?
[261] Negotiated. Two, she hedged. She had booked a forward purchase contract with the bank at eighty-six rupees, illustrative. Which rate now?
[274] Eighty-six, the contracted rate. So: bank receives dollars, bill buying rate, unless there's a forward.
## Chapter 2 · Interest up front
[281] Now the discount sum. First: which rate for discounting, if there's no forward?
[289] Bill buying. Now, the bank pays today but gets the dollars later. So it charges interest, and it takes it up front.
[297] For how many days? Sixty days after sight. But sight happens only when the bill reaches Hamburg.
[304] So we add the normal transit period, NTP, twenty-five days for a foreign currency bill. Sixty plus twenty-five: eighty-five days.
[312] Nobody knows when Hamburg will see the bill, so the bank assumes a date: eighty-five days on. That assumed date is the notional due date.
[322] A bill due a fixed date after shipment needs no transit period. Its due date is already known. Write one clean rule beside it: after sight adds transit, fixed date skips it.
[334] As last class: under RBI directions, post-shipment credit on a usance bill cannot exceed three hundred and sixty-five days from the date of shipment, including the normal transit period and any grace period.
[346] Interest at seven point three per cent a year, illustrative, on eighty-five lakh eighty thousand, for eighty-five days. Try it on the calculator; stop the video if you need longer.
[369] Eighty-five lakh eighty thousand, at seven point three per cent, so times zero point zero seven three, times eighty-five, divided by three sixty-five: one lakh forty-five thousand eight hundred sixty rupees.
[382] So she gets eighty-five lakh eighty thousand, less the interest. Eighty-four lakh thirty-four thousand one hundred forty rupees.
[390] Your turn. A sight bill for sixty thousand dollars, bought at eighty-five rupees fifty paise. First, its rupee value?
[405] Fifty-one lakh thirty thousand. Now interest at seven point three per cent, for the transit period. How many days, and how much?
[422] Twenty-five days: twenty-five thousand six hundred fifty rupees. Her credit, fifty-one lakh four thousand three hundred fifty.
[431] It's easy to forget the transit period for a sight bill. It's paid at sight, but the bill still takes time to reach the buyer.
[438] What if Hamburg pays early? The bank refunds interest for the days it didn't need.
[444] Ten days early, on the eighty-five lakh eighty thousand the bank paid her: seventeen thousand one hundred sixty rupees back.
[451] Check the interest logic. One. Interest on a discounted bill is taken when?
[459] Up front. Two, a fixed-date bill. Payable ninety days from shipment. Do we add the transit period?
[469] No. Its due date is fixed. Say that short rule back: after sight adds transit, fixed date skips it.
## Chapter 3 · Unpaid: crystallisation
[477] Then Hamburg goes silent. Her bill's notional due date was how many days after discounting?
[486] Eighty-five. From the first of March, that's the twenty-fifth of May. Hamburg doesn't pay. From that day, the bill is overdue.
[494] That's the rule for a usance bill: not paid on the due date. A sight bill is overdue if not paid within the transit period, plus any grace.
[506] Remember, she owes the bank those hundred thousand dollars. The bank paid rupees for dollars it still doesn't have. And the rate keeps moving.
[515] So the bank moves that risk to her. It turns her dollar debt into a fixed rupee debt. The exam word is crystallisation.
[523] On which day? Today, FEDAI sets no day. Each bank makes its own policy, and keeps it open to customers.
[531] Older books gave a fixed day: thirty days after the transit period for sight bills, after the due date for usance bills.
[538] A holiday moved it to the next working day. In the exam, the case tells you the day.
[543] What if the buyer's country faces externalisation problems, meaning the buyer's country blocks foreign-currency remittances? Under FEDAI rules, the bill is still crystallised as per the bank's policy, even if a local-currency payment advice has arrived.
[561] Her bank's policy: thirty days after the due date. Twenty-fifth of May plus thirty. Which date?
[572] The twenty-fourth of June. Now the big question. Which rate does your branch apply? Think about which side of the counter the bank is on.
[585] Bill buying again? No. The dollars never came, and she owes them. So the bank sells her the dollars.
[592] The TT selling rate on that day. Say it in one short line: unpaid turns to rupees on TT selling. Here, eighty-six rupees forty paise, illustrative. On her hundred thousand dollars, what's her rupee debt?
[612] Eighty-six lakh forty thousand rupees. Crystallisation cases came up in July twenty twenty-four, and December twenty twenty-five asked the rate from a two-way spot quote and a selling margin.
[624] The favourite trap is the side of the counter. On crystallisation day the bank sells dollars to the exporter, so pick the higher, selling side, and add the margin.
[634] With that eighty-six lakh forty thousand rupee debt against the bank's advance of eighty-five lakh eighty thousand, that sixty thousand gap is her exchange loss, for now.
[645] And interest for the overdue days. The bank takes it on the crystallisation day, from the due date.
[651] Overdue rate ten point nine five per cent, illustrative. Till today the advance was eighty-five lakh eighty thousand. Thirty days. Multiply by zero point one zero nine five, times thirty, divided by three sixty-five. Pause the video and work it out.
[677] Seventy-seven thousand two hundred twenty rupees, paid that day. The eighty-six lakh forty thousand stays as her rupee debt.
[685] So on that day, her total dues are eighty-seven lakh seventeen thousand two hundred twenty rupees.
[691] So our opening question. The bank doesn't simply wait. Unpaid turns to rupees on TT selling, plus overdue interest.
[700] Then Hamburg pays. The dollars land in the bank's Nostro account abroad on the fourteenth of July. Which rate converts them?
[713] TT buying. At eighty-five rupees ninety-five paise, illustrative: eighty-five lakh ninety-five thousand.
[720] Remember that landing date: it's when her bill is realised. Count interest to it, even if the advice reaches the branch later. Keep this line with you: late dollars land on TT buying, value date stops the clock.
[735] Contrast this with a bill sent purely for collection, where the bank made no advance. Because nothing was paid up front, nothing is crystallised; the bank simply converts the proceeds at TT buying, or the contract rate, only after the funds credit its Nostro account.
[751] Her debt is now in rupees, so overdue interest at the same ten point nine five per cent runs on eighty-six lakh forty thousand. Twenty days from the twenty-fourth of June to the fourteenth of July: fifty-one thousand eight hundred forty rupees.
[766] Debt eighty-six lakh forty thousand, dollars bring eighty-five lakh ninety-five thousand, plus fifty-one thousand eight hundred forty in interest. What does she still pay?
[787] Forty-five thousand short, plus fifty-one thousand eight hundred forty. Ninety-six thousand eight hundred forty rupees.
[794] One more case: the bill comes back dishonoured before crystallisation. The bank recovers the bill, plus foreign charges, at TT selling.
[803] And her export entry in EDPMS stays open till Hamburg pays. Paying the bank isn't the same as the export being paid for.
[812] EDPMS stands for Export Data Processing and Monitoring System. Under RBI rules, an exporter may extinguish an overdue rupee post-shipment advance from her own rupee resources to stop interest, yet the EDPMS entry stays open until actual foreign-exchange proceeds are realised.
[831] One more branch situation from December twenty twenty-five: export proceeds arrive after the same customer has defaulted on a performance guarantee the bank issued.
[840] The proceeds first realise her export bill, so its EDPMS entry can close. What she owes the bank on the invoked guarantee, the bank can then recover from those funds under its right of set-off, and it credits her the balance.
[855] Unpaid bills, tested. One. Crystallisation uses which rate?
[863] TT selling. Two, the money turns up late. After crystallisation, the dollars arrive. Which rate?
[873] TT buying. Unpaid turns to rupees on TT selling; late dollars land on TT buying, value date stops the clock.
[882] Now a full branch case in today's style, where you derive every middle number yourself.
[888] A Pune engineering exporter hands South Bank's Pune branch a sixty-day after-sight bill for two hundred thousand US dollars on the first of April, not under an LC and with no forward cover.
[901] Interbank spot is eighty-four point seven zero, eighty-four point eight zero. Two-month forward premium is thirty paise, or zero point three zero. Bank exchange margin is zero point two zero per cent for buying, and zero point two five per cent for selling.
[918] Post-shipment interest is seven point three per cent a year on a three-sixty-five-day year, normal transit period is twenty-five days, and overdue interest is ten point nine five per cent.
[929] Step one: the bill buying rate and the rupee value. Your calculator, your pace; pause whenever you need to.
[949] The bank receives dollars, so it buys. Eighty-four point seven zero, plus the thirty paise premium, is eighty-five. Times zero point nine nine eight: eighty-four point eight three, exactly. Times two hundred thousand: one crore sixty-nine lakh sixty-six thousand.
[967] Step two: find the upfront interest and net credit. Sixty days after sight plus twenty-five days normal transit period is eighty-five days. One crore sixty-nine lakh sixty-six thousand, at seven point three percent, so times zero point zero seven three, times eighty-five, divided by three sixty-five. Pause the video and subtract it from the rupee value.
[1004] Interest: two lakh eighty-eight thousand four hundred and twenty-two rupees. Net credit: one crore sixty-six lakh seventy-seven thousand five hundred and seventy-eight.
[1014] Now the bill goes unpaid on its notional due date. Under bank policy, you crystallise it thirty days later, when interbank spot is eighty-five point nine zero, eighty-six point zero zero.
[1027] Step three: the crystallisation rate and her rupee debt. Press it through yourself first, and pause me if you're mid-way.
[1047] The dollars never came, so the bank sells dollars to her: the selling side, eighty-six, plus zero point two five per cent. Eighty-six, times one point zero zero two five: eighty-six point two one five. Her crystallised debt: one crore seventy-two lakh forty-three thousand.
[1066] Step four: find her exchange loss and the thirty-day overdue interest payable on crystallisation day. Subtract the original advance from the crystallised debt, and run ten point nine five per cent for thirty days on the original advance of one crore sixty-nine lakh sixty-six thousand: times zero point one zero nine five, times thirty, divided by three sixty-five. Run the keys once on your own; I can wait if you pause.
[1108] Exchange loss: two lakh seventy-seven thousand. Overdue interest: one lakh fifty-two thousand six hundred and ninety-four. Total dues on crystallisation day: one crore seventy-three lakh ninety-five thousand six hundred and ninety-four rupees.
## Chapter 4 · The packing-credit statements
[1125] Now the exam case, start to finish. First: who decides the crystallisation day today?
[1134] The bank's own policy. Now the second case the exam likes: five statements on packing credit. True or false? Say it before I do.
[1143] One. Packing credit not closed by export documents in three hundred and sixty days stops being export credit from the start. True or false?
[1157] True. Ab initio. Two. If the export never happens, the bank keeps charging the export credit rate. True or false?
[1170] False. Domestic lending rate, plus penal charges. Three. Packing credit is normally repaid by the export bill's proceeds. True or false?
[1182] True. That's liquidation. Four. Any exporter may have a running account, with no order in hand. True or false?
[1194] False. Only exporters with a good track record, or EOU and SEZ units. Five. RBI fixes the limit as the lower of FOB and cost. True or false?
[1211] False, and it's a sharp one. RBI says need-based. The lower of the two is bank practice, and how exam sums are set.
[1219] Two from across the module. One. The outer limit for packing credit, in days?
[1228] Three sixty. Two, the dollar loan that never shipped. A PCFC where export never happens: which rate settles it?
[1240] TT selling, as she must buy dollars. And in case questions, read every word of a statement.
[1246] Before our closing map, five past-exam questions with fresh numbers, mixed forms.
[1251] Question one, no options: a demand export bill for fifty thousand US dollars arrives when interbank spot is eighty-three point four zero, eighty-three point five zero and bank buying margin is zero point one zero per cent. Find the buying rate rounded to the nearest zero point zero zero two five.
[1280] Eighty-three point three one seven five. A demand bill adds no forward premium; spot buying eighty-three point four zero less zero point one zero per cent gives eighty-three point three one six six, which rounds to eighty-three point three one seven five.
[1296] Question two, no options: a negotiated export bill for eighty thousand US dollars remains unpaid and is crystallised when spot is eighty-four point nine zero, eighty-five point zero zero and selling margin is zero point two five per cent. How many rupees does the customer owe the bank now? Stop the video if you want a few more seconds.
[1327] Sixty-eight lakh seventeen thousand rupees. Crystallisation uses TT selling, so take eighty-five point zero zero plus zero point two five per cent to get eighty-five point two one two five, times eighty thousand.
[1342] Question three, statements one, two, and three. Statement one: export bill discounting gives the exporter immediate liquidity before the buyer pays. Statement two: a fixed-date usance bill requires adding twenty-five days of normal transit period. Statement three: paying off an overdue rupee export advance from the exporter's own rupee funds closes the EDPMS entry. Which statements are correct?
[1375] Only statement one. Fixed-date bills need no transit period, and extinguishing a rupee advance from rupee resources still leaves EDPMS open until export proceeds are realised.
[1388] Question four, pick the one that is not true about crystallisation. A: each bank sets its own published crystallisation policy. B: crystallisation converts the foreign-currency debt at TT selling. C: bills sent purely for collection are crystallised on the thirtieth day if unpaid. D: proceeds arriving after crystallisation are converted at TT buying.
[1418] C. Collection bills involve no bank advance, so nothing is crystallised.
[1424] Question five, rate sum: a ninety-day export bill is presented when spot is eighty-two point six zero, eighty-two point seven zero, three-month forward premium is forty paise, and exchange margin is zero point one five per cent. Find the buying rate rounded to the nearest zero point zero zero two five. Stop the video here if you'd like to press the keys yourself.
[1459] Eighty-two point eight seven five zero. Spot buying eighty-two point six zero plus zero point four zero is eighty-three point zero zero; less zero point one five per cent gives eighty-two point eight seven five five, which rounds to the nearest zero point zero zero two five tick, eighty-two point eight seven five zero.
## Close
[1480] Now trace her bill back off the board. First node: discounting?
[1488] Sight is purchased, usance discounted, LC negotiated, at bill buying or the forward rate. Second node: interest up front?
[1502] After sight adds transit, fixed date skips it; early payment, a refund. Third node: overdue?
[1514] Usance, not paid on the due date; sight, not paid within transit and grace. Fourth node: crystallisation?
[1526] Bank's policy for the day; unpaid turns to rupees on TT selling, plus overdue interest. Fifth node: after crystallisation?
[1539] Late dollars land on TT buying, value date stops the clock; dishonour at TT selling; EDPMS open till paid. That's the whole board.
[1550] Homework. Change the TT selling rate to eighty-seven, and work out her crystallised debt and her exchange loss.
[1557] Next class, we cross the counter: an importer's bill arrives, the bank must pay out dollars, and we see which rate applies.
[1565] That's the full case, start to finish. Breathe out; you've just walked through the hardest sum in exports, and OfficerOS will have the importer's side ready next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
