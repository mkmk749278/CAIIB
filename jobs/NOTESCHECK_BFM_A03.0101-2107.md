# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A03 · 2027-01-01 21:07 IST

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
 "id": "A03",
 "title": "Forex rate sums on a basic calculator",
 "line": "Build all four rates, handle paise and yen, pick the right rate.",
 "video": "VMhKDqeK_AI",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one page",
   "b": [
    { "map": { "root": "Fast, exact 4-decimal rates", "arms": [ [ "The five rungs", [ "Buying comes down from bid", "Selling climbs up from ask", "Bill selling sits on TT selling" ] ], [ "Percent vs paise", [ "Percent: multiply by 1 ± rate", "Paise: divide by 100, + or −", "Round to show, keep full to build" ] ], [ "Special rules", [ "Outward cheaper, inward richer", "Yen: divide by 100 first", "Booked forward beats card rate" ] ], [ "Eight branch deals", [ "Inward / FCNR payout: TT buying", "Import bill / cheque bought: Bill", "Returned export bill: TT selling" ] ] ] }
    }
   ]
  },
  {
   "t": "The ladder and multipliers",
   "at": 41,
   "b": [
    { "rungs": [ [ "Bill selling", "Ask + TT + Bill", "Two steps on full TT selling" ], [ "TT selling", "Ask + margin", "Climbs up from ask" ], [ "Market", "Bid / Ask", "Spot interbank quote" ], [ "TT buying", "Bid − margin", "Comes down from bid" ], [ "Bill buying", "Bid − bigger margin", "Straight off bid, not TT buying" ] ], "mid": 2
    },
    { "key": "To add a percent, multiply by 1 + it. To take off, multiply by 1 − it."
    }
   ]
  },
  {
   "t": "Percent vs flat paise",
   "at": 102,
   "b": [
    { "sides": [ [ "Margin in percent", "Multiply", "Less 0.15% = × 0.9985. Plus 0.12% = × 1.0012." ], [ "Margin in flat paise", "Plus or minus", "Divide paise by 100 (25p = 0.25), then − bid or + ask." ] ]
    },
    { "calc": { "t": "USD 80.0025 / 80.0075, 25 paise margin", "keys": [ "80.0025", "−", "0.25", "=" ], "a": "79.7525", "note": "TT buying. TT selling: 80.0075 + 0.25 = 80.2575." }
    },
    { "trap": "“Write 30 paise as 0.0030 or multiply it.” No. 30 paise is 0.30 rupees; add or subtract it directly."
    }
   ]
  },
  {
   "t": "Four rates from one quote",
   "at": 197,
   "b": [
    { "p": "Quote: 85.60 / 85.62. Margins: TT buy 0.08%, bill buy 0.15%, TT sell 0.12%, bill sell +0.15%."
    },
    { "calc": { "t": "TT buying (off bid)", "keys": [ "85.60", "×", "0.9992", "=" ], "a": "85.5315" }
    },
    { "calc": { "t": "Bill buying (off bid)", "keys": [ "85.60", "×", "0.9985", "=" ], "a": "85.4716" }
    },
    { "calc": { "t": "TT selling (off ask)", "keys": [ "85.62", "×", "1.0012", "=" ], "a": "85.722744", "note": "Show 85.7227; keep full figure on screen." }
    },
    { "calc": { "t": "Bill selling (off full TT selling)", "keys": [ "85.722744", "×", "1.0015", "=" ], "a": "85.8513" }
    }
   ]
  },
  {
   "t": "Rounding and two-step trap",
   "at": 277,
   "b": [
    { "p": "If the 5th decimal is 5 or more, round up. For rupees, multiply by the 4-decimal rounded rate. Under FEDAI Rule 5.8, each bank decides whether to round final rupees or settle in actual paise."
    },
    { "p": "For forwards, put premium or discount on spot first, then apply margin. A booked forward contract overrides the card rate."
    },
    { "key": "Round to show, keep full to build."
    },
    { "trap": "“Add 0.12% + 0.15% = 0.27% in one step.” No. Two-step compounding changes the 4th decimal (e.g., 114.8595 vs 114.8593)."
    }
   ]
  },
  {
   "t": "Comparing two bank quotes",
   "at": 592,
   "b": [
    { "sides": [ [ "Outward remittance", "Lower rupee rate", "Bank sells at TT selling (ask). Customer wants fewer rupees paid per dollar." ], [ "Inward remittance", "Higher rupee rate", "Bank buys at TT buying (bid). Customer wants more rupees received per dollar." ] ]
    },
    { "key": "Outward wants cheaper, inward wants richer."
    },
    { "trap": "“Pick the lower rate for an inward remittance.” No. That pays fewer rupees; inward wants the higher bid."
    }
   ]
  },
  {
   "t": "Eight everyday branch deals",
   "at": 643,
   "b": [
    { "head": [ "Branch deal", "Rate applied" ], "row": [ [ "Inward remittance / maturing FCNR(B) to INR", "TT buying" ], [ "Outward remittance / NRE INR into FCNR(B)", "TT selling" ], [ "Export bill or foreign cheque bought today", "Bill buying" ], [ "Foreign cheque sent for collection (after credit)", "TT buying" ], [ "Import bill retired without forward cover", "Bill selling" ], [ "Traveller buys foreign currency notes", "Notes selling rate (widest)" ], [ "Export bill bought earlier, returned unpaid", "TT selling (+ charges & interest)" ] ]
    },
    { "p": "FCNR(B) is a foreign-currency NRI deposit; NRE is an NRI rupee account."
    }
   ]
  },
  {
   "t": "Watch the Japanese yen",
   "at": 921,
   "b": [
    { "p": "Japanese yen is quoted per 100 yen, not per 1 yen. Build the 4-decimal rate per 100 yen, then divide the yen amount by 100 before multiplying."
    },
    { "calc": { "t": "Send 5,00,000 yen; ask 57.45, TT sell 0.15%", "keys": [ "57.45", "×", "1.0015", "=" ], "a": "57.5362", "note": "Rate per 100 yen." }
    },
    { "calc": { "t": "Rupees (5,00,000 ÷ 100 = 5,000)", "keys": [ "5000", "×", "57.5362", "=" ], "a": "₹2,87,681" }
    },
    { "trap": "Forgetting to divide by 100 gives a crore-sized rupee figure. Always check that rupees look sensible."
    }
   ]
  },
  {
   "t": "Full case: branch desk (1)",
   "at": 981,
   "b": [
    { "p": "Spot USD: 84.4000 / 84.4400. RBI repo 6% (distractor, ignore). Margins: TT buy 0.10%, TT sell 0.10%, bill sell +0.15% on TT sell."
    },
    { "calc": { "t": "Q1: Inward 15,000 dollars (TT buy)", "keys": [ "84.4000", "×", "0.999", "=" ], "a": "84.3156" }
    },
    { "calc": { "t": "Rupees credited", "keys": [ "15000", "×", "84.3156", "=" ], "a": "₹12,64,734" }
    },
    { "calc": { "t": "Q2: Outward 12,000 dollars (TT sell)", "keys": [ "84.4400", "×", "1.001", "=" ], "a": "84.5244", "note": "Full: 84.52444. 12,000 × 84.5244 = ₹10,14,292.80." }
    }
   ]
  },
  {
   "t": "Full case: branch desk (2)",
   "at": 1135,
   "b": [
    { "p": "Same desk: full TT selling is 84.52444, rounded TT selling is 84.5244."
    },
    { "calc": { "t": "Q3: Sight import bill 10,000 dollars", "keys": [ "84.52444", "×", "1.0015", "=" ], "a": "84.6512", "note": "10,000 × 84.6512 = ₹8,46,512." }
    },
    { "calc": { "t": "Q4: Unpaid export bill 8,000 dollars", "keys": [ "8000", "×", "84.5244", "=" ], "a": "₹6,76,195.20", "note": "Flips to TT selling, before interest & charges." }
    },
    { "trap": "“Recover an unpaid export bill at bill buying.” No. Undoing a purchase flips to TT selling."
    }
   ]
  },
  {
   "t": "Your turn: six questions",
   "at": 1252,
   "b": [
    { "p": "Press each sum on a basic calculator before checking the next page."
    },
    { "ask": [ "Spot USD 79.5025 / 79.5075, TT selling margin 30 paise. Find TT selling to 4 decimals.", "Inward remittance of 25,000 dollars at TT buying rate 83.1200. How many rupees?", "Which is NOT settled at TT buying: inward remittance, maturing FCNR(B) to INR, cheque sent for collection, or foreign cheque bought today?", "Customer sends 10,000 dollars abroad. Bank A quotes 85.40 / 85.48; Bank B quotes 85.38 / 85.52. Which bank is better, and at what rate?", "Spot GBP 110.20 / 110.25. TT selling 0.10%, bill selling +0.15% on TT selling. Find bill selling to 4 decimals.", "Spot USD 85.40 / 85.42, TT buying 0.08%. Maturing FCNR(B) of 30,000 dollars paid in rupees. How many rupees?" ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1252,
   "b": [
    { "ask": [ "79.8075. Flat paise: 79.5075 + 0.30 = 79.8075.", "₹20,78,000. 25,000 × 83.1200.", "Foreign cheque bought today. Bank pays first and collects later, so bill buying applies.", "Bank A at 85.48. Outward wants cheaper: lower ask rate costs fewer rupees.", "110.5258. 110.25 × 1.001 = 110.36025, then × 1.0015 = 110.52579, rounded to 110.5258.", "₹25,59,951. 85.40 × 0.9992 = 85.3317, then × 30,000." ]
    },
    { "p": "Wrong 4th decimal? Check if you kept the full TT selling figure."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1486,
   "b": [
    { "p": "Cover the right column with your hand. Say each rule before looking."
    },
    { "gaps": [ [ "Buying starts from?", "The bid (subtract margin)" ], [ "Selling starts from?", "The ask (add margin)" ], [ "Bill selling is built on?", "Full unrounded TT selling" ], [ "Percent vs flat paise?", "Percent: multiply. Paise: + or −" ], [ "Outward vs inward quote?", "Outward cheaper, inward richer" ], [ "Returned export bill rate?", "TT selling (undo flips)" ], [ "Cheque bought vs collection?", "Bought: bill buying. Collection: TT buying" ], [ "Japanese yen rule?", "Build per 100 yen; divide yen by 100" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] You have a little over a minute per question in the exam hall, and on many forex sums today there are no four options to rescue you if your fourth decimal is off by one digit. Today we put your fingers through live practice.
[15] Last time I asked which of the three rate sums trips officers up most, TT, bill buying, or bill selling. Many learners find bill selling the hardest. Today we make all four rates automatic, and fast.
[29] Later in this class we'll also walk through eight everyday branch deals and name the rate for each one, so keep the five-rung ladder close.
## Chapter 1 · The ladder in one minute
[41] Start by putting the ladder back on the board. Say all five rungs, top to bottom, before I write them.
[53] Bill selling. TT selling. The market, bid and ask. TT buying. Bill buying.
[61] Selling rates climb up from the ask. Buying rates come down from the bid. And bill selling sits on top of TT selling.
[70] One more tool. To add a percent, multiply by one plus it. To take a percent off, multiply by one minus it.
[79] Quick warm-up on multipliers. Less point one five percent. What do you multiply by?
[88] Point nine nine eight five. And plus point one two percent?
[97] One point zero zero one two. Good. That's the multiplier habit set.
[102] Now one detail on how margins are written. Sometimes the exam gives the margin not as a percent, but in flat paise, say twenty-five paise or thirty paise.
[113] Convert paise to rupees by dividing by one hundred: twenty-five paise is point two five, and thirty paise is point three zero. Then simply press minus on the bid for buying, or plus on the ask for selling. Keep this split handy: percent means multiply, paise means plus or minus.
[134] Watch the common slip here: writing thirty paise as point zero zero three zero instead of point three zero, or pressing multiply when the question gave flat paise.
[145] Try one right now. Interbank dollar is eighty point zero zero two five, eighty point zero zero seven five, and the margin is twenty-five paise. What are the TT buying and TT selling rates?
[168] For TT buying, press eighty point zero zero two five, minus point two five, equals seventy-nine point seven five two five. For TT selling, press eighty point zero zero seven five, plus point two five, equals eighty point two five seven five.
[186] Flat-paise TT rate sums like this turned up in the December twenty twenty-five exam, and margin-based exchange-rate calculations showed up again in December twenty twenty-six.
## Chapter 2 · Four rates from one quote
[197] Sum one, press along with me. Let me put the quote on the board: interbank dollar is eighty-five point six zero, eighty-five point six two.
[209] Margins: TT buying point zero eight percent. Bill buying point one five. TT selling point one two. Bill selling, another point one five on TT selling.
[220] TT buying first. Which number do we start from, the bid or the ask?
[228] The bid. Buying comes down from the bid. Eighty-five point six zero, times point nine nine nine two, equals.
[241] Eighty-five point five three one five.
[245] Bill buying. Straight off the bid, with a bigger margin. Not off TT buying. Eighty-five point six zero, times point nine nine eight five.
[259] Eighty-five point four seven one six.
[262] TT selling. From the ask. Eighty-five point six two, times one point zero zero one two.
[274] Eighty-five point seven two two seven four four.
[277] Rounded to four decimals, eighty-five point seven two two seven. The exam convention: if the fifth decimal is five or more, round up. Never just cut it off.
[288] Full figure. Keep that full figure on your screen for one job only, building bill selling. Don't clear it. Remember: round to show, keep full to build.
[297] Bill selling. Press times one point zero zero one five, right on that full figure.
[308] Eighty-five point eight five one three.
[311] One bridge for when a sum asks for a forward TT or bill rate. The forward premium or discount goes onto the spot bid or ask first, and the margin comes after. We drill those in the forwards class.
[323] Four rates, one quote. That's sum one. Now sum two, and you do the last step.
[329] A euro remittance of five thousand euros comes in. Interbank euro is ninety-nine point two zero, ninety-nine point two four. TT buying margin, point zero eight percent.
[339] Let's think aloud for a second. Euros coming in electronically, no waiting, bank buying. So TT buying. Ninety-nine point two zero, times point nine nine nine two, gives ninety-nine point one two zero six.
[352] And the exam convention for every rupee amount: multiply by the rate rounded to four decimals.
[359] Under FEDAI Rule five point eight, each bank decides whether to round the final rupee settlement or settle in actual paise; quoting rates to four decimals is market and exam convention, so always follow any other rounding the question states.
[374] Now your step. How many rupees for five thousand euros? Give the keys a go yourself before I go on.
[390] Five thousand times ninety-nine point one two zero six. Four lakh, ninety-five thousand, six hundred three rupees.
[396] Sum three is all yours. An importer retires a bill of eight thousand pounds, with no forward cover. Interbank pound, one hundred fourteen point five zero, one hundred fourteen point five five.
[409] TT selling margin point one two percent. Bill selling, another point one five. First decide which rate, then build the rate, then find the rupees. Pause the video and take your time.
[440] Bill selling, for an import bill without cover. One fourteen point five five, times one point zero zero one two. Then times one point zero zero one five. One fourteen point eight five nine five.
[454] Times eight thousand, using the rounded rate. Nine lakh, eighteen thousand, eight hundred seventy-six rupees.
[461] Now check your screen. Did anyone get one fourteen point eight five nine three? If you did, you added both margins to the ask in one go, point two seven percent. That gives a different fourth decimal.
[474] In the exam, both numbers may be in the options. The two-step answer is right, unless the question says the margin is on the market rate.
[484] Remember the override rule too: if the customer already has a booked forward contract, that booked rate applies, not the card.
[493] Watch how exam cases test this: the question may hand you an extra rate you don't need, such as a spot bid when you're retiring an import bill, or place both the one-step and two-step numbers among the options.
[506] Sum four, briskly. Twenty-five thousand dollars, an export bill bought at sight, meaning payable when presented, on sum one's quote: bid eighty-five point six zero, bill buying margin point one five percent. Rate first, then rupees. Try it on the calculator; stop the video if you need longer.
[540] Bill buying, eighty-five point four seven one six. Times twenty-five thousand. Twenty-one lakh, thirty-six thousand, seven hundred ninety rupees. Before interest for the transit days, the days the bill takes to be paid.
[554] Let's check two common slips before we move on. First, for TT selling, do you start from the bid or the ask?
[564] The ask. Second, look closely at your screen. You've rounded TT selling to four decimals. Do you load bill selling on the rounded figure, or the full one?
[578] The full one. Round to show, keep full to build, so you're never one digit off.
[584] So what we've built on the board so far: buying from the bid, selling from the ask, and bill selling in two steps off the full figure.
[592] Before we test the eight branch deals, picture a customer walking into your branch with a rate slip from a rival bank across the street, asking which bank gives him the better deal.
[602] Suppose he is remitting funds abroad. The bank sells foreign currency at TT selling, so the better quote for the customer is the lower rupee rate, fewer rupees paid per dollar. If he is receiving an inward remittance, the bank buys at TT buying, so the better quote is the higher rupee rate, more rupees received per dollar. Keep it in six words: outward wants cheaper, inward wants richer.
[629] That two-bank comparison has come up in past exams as far back as June twenty nineteen, and the slip is picking the lower rate for an inward remittance or mixing up TT buying with TT selling.
## Chapter 3 · Eight deals, eight rates
[643] Now let's test those rules on eight common branch deals.
[647] I'll call out each branch deal, and you name the rate before I do.
[651] First, an inward remittance paid in rupees. Which rate?
[658] TT buying. Second, a fee sent abroad as an outward remittance?
[666] TT selling. Third, an export bill bought at sight?
[673] Bill buying. Fourth, an import bill retired with no forward cover?
[681] Bill selling. Now four trickier ones. Fifth, a traveller buys dollar notes for a trip. Which rate?
[693] The bank's selling rate for notes. Notes have their own rate, with the widest spread. In a sum, it's given.
[700] Sixth, an NRI has an FCNR B deposit, a foreign currency fixed deposit an NRI keeps in India. It matures, and he wants rupees. Which rate?
[715] TT buying. The dollars are with the bank, and the bank buys them. The other way, his NRE rupees into a new FCNR deposit, is TT selling. NRE is an NRI's rupee account in India. That's the in-and-out rule as exam sums use it.
[732] Seventh, a customer brings a dollar cheque drawn on a bank abroad, and the bank buys it today. Which rate?
[744] Bill buying, as exam sums treat it. The bank pays first and collects later, just like a bill. If it only sends the cheque for collection, TT buying, after the Nostro is credited.
[755] Eighth, listen carefully to this one. An export bill the bank bought comes back unpaid, before the bank has turned it into a rupee debt. People often guess bill buying, the same rate as the purchase. Which rate is it?
[774] TT selling. The bank undoes its purchase, so it flips to the bank's selling side. It also recovers the foreign bank's charges, plus interest.
[784] How many of the eight did you call before I said them? If you got six or more, well done.
[789] Look at what all eight deals on that board boiled down to: is the foreign currency coming in or going out, does it move at once or does the bank pay first, and if a deal is undone, flip.
## Chapter 4 · No options
[801] Now, some exam sums come with no options. You key in the answer. Earlier papers gave four options on every forex sum, so you could work back from them or guess. In recent papers, December twenty twenty-six most of all, candidates report fifteen to twenty questions with no options, forex rates to four decimals among them. So all four decimals, and the paise, must be right. Three quick ones.
[833] First, an NRI's FCNR deposit of thirty thousand dollars matures, paid in rupees. Interbank eighty-five point four zero, eighty-five point four two. TT buying margin point zero eight percent. Rupees? Stop the video if you want a few more seconds.
[862] TT buying, eighty-five point three three one seven. Times thirty thousand, twenty-five lakh, fifty-nine thousand, nine hundred fifty-one rupees.
[872] Second, an export bill of twenty thousand dollars, bought earlier, comes back unpaid. Sum one's quote again: eighty-five point six zero, eighty-five point six two, with sum one's four margins: TT buying point zero eight percent, bill buying point one five, TT selling point one two, and bill selling another point one five on TT selling. Which rate, and how much to recover before interest? Pause and press.
[912] TT selling, eighty-five point seven two two seven. Times twenty thousand, seventeen lakh, fourteen thousand, four hundred fifty-four rupees.
[921] Third, watch the yen. Yen is quoted per hundred yen: fifty-seven point four zero, fifty-seven point four five per hundred. Build the rate per hundred, then multiply by the yen divided by a hundred. Remember: yen comes in hundreds, divide before you multiply.
[940] A customer sends five lakh yen abroad. TT selling margin point one five percent. Rupees? Pause and press.
[960] Fifty-seven point four five, times one point zero zero one five. Fifty-seven point five three six two, per hundred. Times five thousand. Two lakh, eighty-seven thousand, six hundred eighty-one rupees.
[974] If you forgot to divide by a hundred, you got a crore-sized answer. Always check that the rupees look sensible.
[981] Now let's work a full branch case study in today's exam style. Multi-question forex cases have come up in past exams in almost every cycle since February twenty twenty-two. Today's cases rarely hand you the intermediate rate, so you derive each one yourself and ignore distractor data.
[1000] Here is the branch desk for the day on the board. Interbank dollar is eighty-four point four zero zero zero, eighty-four point four four zero zero. The case also gives the RBI repo rate, six percent. The branch's margins: TT buying, point one zero percent off the bid; TT selling, point one zero percent on the ask; bill selling, a further point one five percent on TT selling; bill buying, point one five percent off the bid.
[1029] Notice that repo rate? Pure distractor data. Ignore it completely.
[1035] Case question one. An exporter receives an inward remittance of fifteen thousand dollars. Find the TT buying rate and the rupees credited to the exporter's account. Pause if you want to press it first.
[1059] Inward remittance means TT buying, from the bid, less point one zero percent. Press eighty-four point four zero zero zero, times point nine nine nine, equals eighty-four point three one five six. Now press fifteen thousand, times eighty-four point three one five six, equals twelve lakh, sixty-four thousand, seven hundred thirty-four rupees.
[1082] Case question two, no options, key in the rate to four decimals. A corporate client remits twelve thousand dollars abroad for software licensing. Key in the TT selling rate to four decimal places, and find the rupee debit.
[1108] Outward remittance means TT selling, from the ask, plus point one zero percent. Press eighty-four point four four zero zero, times one point zero zero one, equals eighty-four point five two four four four, which rounds to eighty-four point five two four four. Now press twelve thousand, times eighty-four point five two four four, equals ten lakh, fourteen thousand, two hundred ninety-two rupees and eighty paise.
[1135] Case question three, again no options. An importer retires a sight import bill of ten thousand dollars with no forward cover. Key in the bill selling rate to four decimals, and find the rupees debited.
[1162] Import bill without cover means bill selling, in two steps from the ask. Press eighty-four point four four zero zero, times one point zero zero one zero, equals eighty-four point five two four four four. Keep that full figure on your screen, and press times one point zero zero one five, equals eighty-four point six five one two two and a few extra digits. Rounded to four decimals, eighty-four point six five one two. If you added point two five percent in one step, you got eighty-four point six five one one, one digit off and wrong in a typed box. Now multiply by the rounded rate: ten thousand, times eighty-four point six five one two, equals eight lakh, forty-six thousand, five hundred twelve rupees.
[1209] Case question four. An export bill of eight thousand dollars, bought earlier, comes back unpaid. Which rate applies, and how many rupees do you recover before interest and foreign bank charges?
[1234] Returned export bill means undo and flip to TT selling, the same eighty-four point five two four four you built for the remittance. Press eight thousand, times eighty-four point five two four four, equals six lakh, seventy-six thousand, one hundred ninety-five rupees and twenty paise.
[1252] Before we close, six past-exam style questions in mixed forms. Pause the video whenever you need extra seconds on your calculator.
[1261] Question one, no options. Interbank dollar is seventy-nine point five zero two five, seventy-nine point five zero seven five, and the TT selling margin is thirty paise. Key in the TT selling rate to four decimals.
[1286] Seventy-nine point eight zero seven five. Add point three zero for thirty paise directly to the ask of seventy-nine point five zero seven five.
[1295] Question two. An exporter receives an inward remittance of twenty-five thousand dollars at a TT buying rate of eighty-three point one two zero zero. How many rupees are credited?
[1317] Twenty lakh, seventy-eight thousand rupees, from twenty-five thousand times eighty-three point one two zero zero.
[1323] Question three, statements one, two, and three. Statement one: TT buying comes down from the spot bid. Statement two: bill selling is built in two steps on the unrounded TT selling rate. Statement three: a dishonoured export bill is recovered at bill buying. Which statements are correct: only one and two, only two and three, or all three?
[1354] Only one and two. A returned export bill flips to TT selling, never bill buying.
[1360] Question four, watch the word not. Which of these is not settled at TT buying: an inward remittance paid in rupees, a maturing FCNR B deposit paid in rupees, a foreign cheque sent for collection after Nostro credit, or a foreign cheque purchased by the bank today?
[1382] A foreign cheque purchased by the bank today. Because the bank pays rupees before collecting abroad, exam sums apply bill buying.
[1393] Question five. A customer must remit ten thousand dollars abroad. Bank A quotes eighty-five point four zero, eighty-five point four eight, and Bank B quotes eighty-five point three eight, eighty-five point five two, with no extra margin. Which bank gives the better rate, and what rate applies?
[1418] Bank A at eighty-five point four eight. Outward wants cheaper: an outward remittance uses the bank's selling ask rate, so the customer wants the lower rupee cost per dollar.
[1430] Question six. Interbank pound is one hundred ten point two zero, one hundred ten point two five. TT selling margin is point one zero percent, and bill selling margin is point one five percent on TT selling. What is the bill selling rate to four decimals?
[1463] One hundred ten point five two five eight. Press one hundred ten point two five, times one point zero zero one zero, equals one hundred ten point three six zero two five, then times one point zero zero one five, equals one hundred ten point five two five seven nine, which rounds to one hundred ten point five two five eight.
## Close
[1486] Let's read the board back together before we finish. First, where do buying rates start, where do selling rates start, and what's our rule for paise versus percent?
[1507] Buying from the bid, selling from the ask, bill selling in two steps off the full figure: round to show, keep full to build. And percent means multiply, paise means plus or minus. Next, a returned export bill, and a yen quote?
[1534] Returned export bill flips to TT selling. And yen comes in hundreds, divide before you multiply.
[1541] Now when a typed answer box appears, you can build all four rates with percentage or flat-paise margins, compare bank quotes, pick the rate for eight common deals, work a multi-step branch case, and trust all four decimals. If a sum went wrong, replay chapter two and press along.
[1560] Homework. Take any quote you like, and build the four rates. Two minutes, on the calculator.
[1566] Next class: cross rates. When the bank has no direct quote for a currency, how does it make one?
[1577] Steady work on your calculator today. Your fingers learn these steps faster than your notes ever will.
[1583] Keep practising, and keep learning with OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
