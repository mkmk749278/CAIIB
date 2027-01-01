# Read the finished notes of one class against the class itself: CAIIB Bank Financial Management · class A04 · 2027-01-01 21:07 IST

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
 "id": "A04",
 "title": "Cross rates and the chain rule",
 "line": "Build any cross rate or chain cleanly on a basic calculator.",
 "video": "A04",
 "rule": "Rules as at 31 December 2026",
 "pages": [
  {
   "t": "The class on one map",
   "b": [
    { "map": { "root": "Cross rates and chain rule", "arms": [ [ "Quote basics", [ "Left currency is always 1 unit", "Direct quote: rupees per foreign unit", "Indirect quote: flip and swap" ] ], [ "Multiply rule", [ "Dollar on opposite sides: multiply", "Multiply bid with bid, ask with ask", "EUR, GBP, AUD, NZD always multiply" ] ], [ "Divide rule", [ "Dollar on same side: divide", "Cross sides: small over big for bid", "Yen quoted per 100 units" ] ], [ "Chain rule", [ "Links rings by matching currency", "Right side on top, left below", "Works from two links upward" ] ] ] }
    }
   ]
  },
  {
   "t": "Base currency and quotes",
   "at": 48,
   "b": [
    { "p": "In any pair, the left currency is the base (always 1 unit) and the right currency shows its price. Bid buys the base; ask sells it."
    },
    { "sides": [ [ "Direct (India)", "Buy low, sell high", "Rupees per 1 foreign unit, such as USD/INR 85.60 / 85.62." ], [ "Indirect", "Buy high, sell low", "Foreign units per 100 rupees. Flip and swap: indirect bid = 100 ÷ direct ask." ] ]
    },
    { "key": "Indirect quote: 100 ÷ direct ask = indirect bid; 100 ÷ direct bid = indirect ask."
    }
   ]
  },
  {
   "t": "Cross rate vs chain rule",
   "at": 162,
   "b": [
    { "sides": [ [ "Cross rate", "The final rate", "Exchange rate between two currencies found through a third, usually the dollar." ], [ "Chain rule", "The method", "Arithmetic method used to derive that cross rate when no direct quote exists." ] ]
    },
    { "p": "Around 1:30 PM daily, Financial Benchmarks India Limited (FBIL) publishes USD, EUR, GBP, and JPY reference rates. FBIL quotes yen per 100 to two decimals; merchant cross rates use four decimals."
    }
   ]
  },
  {
   "t": "Opposite sides multiply",
   "at": 256,
   "b": [
    { "p": "In EUR/USD (1.0850 / 1.0855) and USD/INR (85.60 / 85.62), USD sits on opposite sides. Multiply like with like: bid with bid, ask with ask."
    },
    { "calc": { "t": "EUR/INR bid", "keys": [ "1.085", "×", "85.6", "=" ], "a": "92.8760" }
    },
    { "calc": { "t": "EUR/INR ask", "keys": [ "1.0855", "×", "85.62", "=" ], "a": "92.9405" }
    },
    { "trap": "Getting 92.8977 means you multiplied EUR/USD bid by USD/INR ask. Always keep bid with bid and ask with ask."
    }
   ]
  },
  {
   "t": "Which pairs always multiply",
   "at": 350,
   "b": [
    { "p": "By market convention, four major currencies quote the dollar on the right, so they always multiply with USD/INR. The same rules also apply to forward quotes."
    },
    { "head": [ "Currency", "Market pair", "Action with USD/INR" ], "row": [ [ "Euro (EUR)", "EUR/USD", "Multiply like with like" ], [ "Pound (GBP)", "GBP/USD", "Multiply like with like" ], [ "Australian dollar (AUD)", "AUD/USD", "Multiply like with like" ], [ "New Zealand dollar (NZD)", "NZD/USD", "Multiply like with like" ] ]
    },
    { "key": "Never round early. Keep all decimals while multiplying and round only the final cross rate to four decimals."
    }
   ]
  },
  {
   "t": "Same side divides and crosses",
   "at": 457,
   "b": [
    { "key": "Same side divides, small over big for bid."
    },
    { "p": "USD/INR (85.60 / 85.62) and USD/JPY (149.50 / 149.60) both put USD on the left. Divide and cross sides, then × 100 for yen."
    },
    { "calc": { "t": "JPY/INR bid (per 100)", "keys": [ "85.6", "÷", "149.6", "×", "100", "=" ], "a": "57.2193" }
    },
    { "calc": { "t": "JPY/INR ask (per 100)", "keys": [ "85.62", "÷", "149.5", "×", "100", "=" ], "a": "57.2709" }
    },
    { "trap": "Dividing bid by bid gives a bid (57.2575) higher than the ask (57.2326). Always verify bid is below ask, and remember × 100 for yen."
    }
   ]
  },
  {
   "t": "The chain rule: link the rings",
   "at": 655,
   "b": [
    { "p": "Chain rule links rates like rings: each new line starts with the currency that ended the previous line. Example: 1 GBP = 1.17 EUR, 1 EUR = 1.085 USD, 1 USD = 85.60 INR."
    },
    { "calc": { "t": "Rupees per 1 pound", "keys": [ "1.17", "×", "1.085", "×", "85.6", "=" ], "a": "108.6649" }
    },
    { "trap": "“Chain rule needs at least three links.” Wrong. Even a two-link GBP to USD to INR cross rate uses the chain rule."
    }
   ]
  },
  {
   "t": "Right on top, left below",
   "at": 745,
   "b": [
    { "key": "Multiply all right-hand numbers, divide by all left-hand numbers."
    },
    { "p": "Suppose 1 GBP = 1.17 EUR, 0.9217 EUR = 1 USD, 1 USD = 149.5 JPY, and 100 JPY = 57.22 INR."
    },
    { "calc": { "t": "Rupees per 1 pound", "keys": [ "1.17", "×", "149.5", "×", "57.22", "÷", "0.9217", "÷", "100", "=" ], "a": "108.5889" }
    },
    { "trap": "Multiplying by 0.9217 gives 92.2496, which is far too low. Any number on the left side of a ring must divide."
    }
   ]
  },
  {
   "t": "Working backwards and Vostro",
   "at": 979,
   "b": [
    { "p": "Given EUR/INR (92.8760 / 92.9405) and EUR/USD (1.0850 / 1.0855), EUR is the base in both. Same side divides and crosses sides."
    },
    { "calc": { "t": "Implied USD/INR bid", "keys": [ "92.876", "÷", "1.0855", "=" ], "a": "85.5606", "note": "Ask is 92.9405 ÷ 1.085 = 85.6594." }
    },
    { "p": "When a foreign bank funds its rupee Vostro account by sending dollars to your Nostro, your bank buys dollars at telegraphic transfer (TT) buying."
    }
   ]
  },
  {
   "t": "Worked case: two branch deals",
   "at": 1094,
   "b": [
    { "p": "Screen: USD/INR 83.24 / 83.26, GBP/USD 1.2670 / 1.2680, USD/JPY 154.40 / 154.60. Margin: 0.10% on both deals."
    },
    { "steps": [ [ "1. Export 80,000 GBP", "Bid × bid: 1.2670 × 83.24 = 105.4651." ], [ "2. Buying margin", "105.4651 × 0.999 = 105.3596; × 80,000 = ₹84,28,768." ], [ "3. Import 15 lakh JPY", "Ask ÷ bid × 100: 83.26 ÷ 154.4 × 100 = 53.9249." ], [ "4. Selling margin", "53.9249 × 1.001 = 53.9788; × 15,000 = ₹8,09,682." ] ]
    }
   ]
  },
  {
   "t": "Your turn: six quick questions",
   "at": 1335,
   "b": [
    { "p": "Answer them on paper first. The next page has the answers."
    },
    { "ask": [ "Direct USD/INR is 85.60 / 85.62. Which figure gives the indirect bid per 100 rupees?", "USD/INR is 82.5445 / 82.6025 and GBP/USD is 1.2212 / 1.2413. Find the GBP/INR bid to four decimals.", "At ₹108.6649 per pound, how many pounds do you get for ₹5,00,000?", "True or false: the chain rule is used even when a direct quote is already available.", "An importer needs 10 lakh yen. USD/INR is 84.00 / 84.10 and USD/JPY is 150.00 / 150.20. Ignore margin. How many rupees?", "GBP/USD is 1.2800 / 1.2820 and USD/INR is 83.00 / 83.10. Find the GBP/INR bid." ]
    }
   ]
  },
  {
   "t": "The answers, with the reason",
   "at": 1335,
   "b": [
    { "ask": [ "85.62 (direct ask). Flip and swap: indirect bid = 100 ÷ direct ask.", "100.8033. Opposite sides multiply bid with bid: 1.2212 × 82.5445 = 100.80334.", "4,601.30 pounds. You have rupees and want pounds, so divide: 5,00,000 ÷ 108.6649.", "False. The chain rule is used specifically when no direct quote exists.", "₹5,60,667. Selling rate = 84.10 ÷ 150 × 100 = 56.0667 per 100 yen; × 10,000 hundreds.", "106.2400. Opposite sides multiply bid with bid: 1.28 × 83.00 = 106.2400." ]
    },
    { "p": "Missed one? Revisit only that page, not the whole set."
    }
   ]
  },
  {
   "t": "The night before the exam",
   "at": 1683,
   "b": [
    { "p": "Cover the right column. Say each answer aloud, then check."
    },
    { "gaps": [ [ "Left currency in a pair?", "Base currency, always 1 unit" ], [ "Indirect bid rule?", "Flip and swap: 100 ÷ direct ask" ], [ "Dollar on opposite sides?", "Multiply like with like (bid × bid)" ], [ "Dollar on same side?", "Divide, small over big for bid" ], [ "Four pairs that multiply?", "EUR, GBP, AUD, NZD with USD/INR" ], [ "Yen quote unit?", "Per 100 yen (multiply by 100)" ], [ "Chain rule fraction?", "Right side on top, left side below" ], [ "Quick check after dividing?", "Confirm bid is below ask" ] ]
    }
   ]
  }
 ]
}


## The words of this class: [second] line
## Warm-up
[0] Picture an exporter in Tiruppur walking up to your desk. She ships T-shirts to Germany and gets paid in euros, yet your dealing screen shows only euro-dollar and dollar-rupee. There is no euro-rupee quote on the board.
[15] Forex sums came up in all seven exam cycles we checked, and cross rates sit right inside that core.
[22] That answers the question from our last class, how a bank builds a rate when no direct quote exists. It crosses through a third currency, creating a cross rate.
[33] So what rupee rate does our Tiruppur exporter get for her euros? Keep that picture on the board.
[43] By the end of this class, you'll build any cross rate cleanly in under a minute.
## Chapter 1 · Reading a quote
[48] Every quote is a pair of currencies. Euro-dollar one point zero eight five zero means one euro costs one point zero eight five zero dollars.
[59] The currency on the left is the base. Always one unit. The one on the right is the quote currency. It tells you the price.
[68] Quick check. In dollar-rupee eighty-five point six zero, which currency is the base?
[77] The dollar. One dollar costs eighty-five point six zero rupees. That's a direct quote: so many rupees for one unit of foreign currency. India quotes directly.
[89] Turn it round, and you get an indirect quote: either per one rupee, as we saw earlier, or in exam sums, foreign currency for a hundred rupees. A hundred, divided by eighty-five point six. One point one six eight two dollars per hundred rupees.
[107] With two sides, use two simple words: flip and swap. The indirect bid is where the bank buys rupees and sells dollars, equal to a hundred divided by the direct ask. The indirect ask is where the bank sells rupees and buys dollars, equal to a hundred divided by the direct bid.
[128] Listen carefully to why. Here the rupee is the base. In an indirect quote you are pricing foreign currency per hundred rupees, so when the bank buys dollars it wants more dollars for its hundred rupees, the higher figure one point one six eight two. When it sells dollars it gives fewer dollars, the lower figure. That's why indirect quotes follow buy high, sell low.
[154] And remember the two sides. The bid is where the bank buys the base currency. The ask is where it sells it.
[162] Now the word for today. A cross rate is the rate between two currencies, fixed through a third. Usually the dollar.
[170] Keep two names straight right from the start. Cross rate is the exchange rate you get between two currencies through a third currency when no direct market quote exists; chain rule is the arithmetic method used to work out that cross rate.
[186] You see cross rates in India every working day. Around one-thirty in the afternoon, FBIL, Financial Benchmarks India Limited, publishes reference rates for dollar-rupee, euro-rupee, pound-rupee, and yen-rupee. Those last three are crossed through dollar-rupee, with yen quoted per hundred to two decimals and the others to four, while merchant and exam cross rates go to four decimals.
[210] Let's check three quick points before we touch the keys. First, in pound-dollar, which currency is the base?
[220] The pound. Second, rupees for one dollar, direct or indirect?
[228] Direct. Third, slower this time. The direct quote is eighty-five point six zero, eighty-five point six two. Which figure gives the indirect bid?
[242] The direct ask. A hundred divided by eighty-five point six two. Flip and swap.
[249] Look at the two anchors on the board: base on the left, one unit, and a cross rate travels through a third currency.
## Chapter 2 · Cross rates: multiply or divide
[256] Our Tiruppur exporter's euros are still waiting. Remind me, in euro-dollar, which currency is the base?
[266] The euro. Now look where the dollar sits. In euro-dollar, it's on the right. In dollar-rupee, it's on the left. Opposite sides.
[275] Rule one on the board. Opposite sides multiply, like with like. When the dollar sits on opposite sides, multiply. The dollars cancel out and leave you with euro-rupee.
[285] And multiply like with like: bid with bid, ask with ask. Small times small gives the smallest answer, which is the bank's bid.
[295] Press along. Euro-dollar: bid one point zero eight five zero, ask one point zero eight five five. Dollar-rupee: bid eighty-five point six zero, ask eighty-five point six two.
[308] Bid: key one point zero eight five, you don't need the trailing zero, times eighty-five point six, equals.
[321] Ninety-two point eight seven six zero.
[324] Ask: one point zero eight five five, times eighty-five point six two, equals.
[336] Ninety-two point nine four zero five.
[338] Watch one common slip: multiplying the euro-dollar bid by the dollar-rupee ask gives ninety-two point eight nine seven seven. That's wrong, because bid must go with bid.
[350] A cross rate's spread, in percent, is about the two spreads added. So a cross costs a little more.
[356] By market convention, euro, pound, Australian dollar, and New Zealand dollar are quoted with the dollar on the right, so they always multiply with dollar-rupee.
[365] Pound-rupee and euro-rupee cross sums have come up in past exams again and again: December twenty twenty-four, June twenty twenty-five, December twenty twenty-five, June twenty twenty-six, and December twenty twenty-six.
[380] Notice how the examiner asks it. In December twenty twenty-four the pound-rupee bid came with four-decimal quotes and no options at all: you typed the rate. Other papers use round figures with close options. Either way, the side decides the mark.
[396] So never round either leg before you multiply. Key all four decimals into your twelve-digit calculator, multiply straight through, and round only the final cross rate to four decimal places.
[408] Your turn on your calculator. Your calculator, your pace; pause whenever you need to. Pound-dollar: bid one point two six five zero, ask one point two six six zero. Same dollar-rupee: eighty-five point six zero, eighty-five point six two. Find pound-rupee, bid and ask.
[443] Bid, one point two six five, times eighty-five point six. One hundred eight point two eight four zero. Ask, one point two six six, times eighty-five point six two. One hundred eight point three nine four nine.
[457] Now rule two. Look at dollar-rupee and dollar-yen. Dollar-yen: bid one hundred forty-nine point five zero, ask one hundred forty-nine point six zero. The dollar is the base in both. Same side.
[472] When the dollar sits on the same side in both, divide. Here, rupees per dollar, divided by yen per dollar, gives rupees per yen.
[480] And here the sides cross. For the bid, divide the rupee bid by the yen ask. For the ask, divide the rupee ask by the yen bid.
[490] Why? The bid must be the smallest answer you can make. So put the smaller rupee figure on top, and the bigger yen figure below.
[498] Keep this hook on the board: same side divides, small over big for bid. Small on top, big below gives the smallest answer, the bid. The ask is the reverse: big on top, small below.
[512] Press along. Eighty-five point six, divided by one forty-nine point six, times a hundred, for per hundred yen, equals.
[527] Fifty-seven point two one nine three.
[530] Ask: eighty-five point six two, divided by one forty-nine point five, times a hundred, equals.
[544] Fifty-seven point two seven zero nine.
[547] If you divided bid by bid and ask by ask, you landed on fifty-seven point two five seven five, and fifty-seven point two three two six.
[556] Look. That bid is above that ask. That can't be. So always check: is my bid below my ask?
[568] Same side works on the right too. Euro-dollar and pound-dollar: the dollar is the quote currency in both. Divide, and cross the sides, for euro-pound.
[578] Two classic traps sit right here: dividing bid by bid instead of crossing sides, and forgetting to multiply by a hundred for yen, which leaves you with a per-one-yen figure a hundred times too small.
[592] Let's check the operation before we move on. First, euro-dollar and dollar-rupee: multiply or divide?
[603] Multiply. The dollar sits on opposite sides. Second, dollar-rupee and dollar-yen?
[612] Divide. The dollar is on the same side. Third, the step people mix up most. For the yen-rupee bid, which yen figure do you divide by?
[626] The yen ask, the bigger one. So the bid comes out smaller.
[630] Read both rules back off the board. Opposite sides multiply, like with like. Same side divides, small over big for bid.
[640] One quick bridge before we move on. If an exam gives you forward quotes instead of spot quotes for both legs, the very same two rules apply once you have each leg's forward bid and ask, which we'll build in our next class.
## Chapter 3 · The chain rule
[653] Longer chains next.
[655] Whether a question has two links through the dollar or three or four links across several currencies, the arithmetic method behind it is the chain rule. Think of rings, each holding the next.
[668] The chain rule came up in June twenty twenty-three, December twenty twenty-three, and December twenty twenty-four, including a multi-statement question. Remember what is true about it: it derives an exchange rate indirectly through an intermediary currency, it produces a cross rate, and it is used when a direct quote is absent.
[690] Watch the statement trap here: claiming the chain rule always requires more than three currencies or three-plus links is false, because even a two-link pound-to-dollar-to-rupee cross rate uses the chain rule.
[704] How many rupees for one pound? On another day's rates: one pound is one point one seven euro. One euro is one point zero eight five dollars. One dollar is eighty-five point six zero rupees.
[718] See how each ring starts with the currency the last one ended in? Pound, euro, dollar, rupee.
[725] So multiply along the chain. One point one seven, times one point zero eight five, times eighty-five point six, equals.
[742] One hundred eight point six six four nine.
[745] Sometimes a ring starts with a number other than one, such as a hundred yen. Then keep this hook on the board: right side on top, left side below. Multiply the right-hand numbers, and divide by the left-hand ones.
[759] Your turn. One pound is one point one seven euro. Zero point nine two one seven euro is one dollar.
[766] One dollar is one forty-nine point five yen. A hundred yen is fifty-seven point two two rupees. Rupees for one pound? Press it through yourself first, and pause me if you're mid-way.
[794] Right side: one point one seven, times one forty-nine point five, times fifty-seven point two two. Then divide by zero point nine two one seven, and by a hundred.
[804] One hundred eight point five eight eight nine. If you multiplied by zero point nine two one seven, you got ninety-two point two four nine six. Too small. Check the left side.
[815] One more before we test the logic. At the first chain's rate, one hundred eight point six six four nine rupees per pound, how many pounds do you get for five lakh rupees? Stop and think before pressing multiply. Pause if you like.
[840] Divide. The rate is rupees for one pound. You have rupees and want pounds, so divide. Five lakh, divided by one hundred eight point six six four nine.
[856] Four thousand, six hundred one pounds, thirty pence.
[860] Two quick checks on chains. First, in a chain, what joins each ring to the next?
[869] The same currency. Second, mind the units. A ring starts with a hundred yen. Multiply by that hundred, or divide?
[880] Divide. It's on the left-hand side.
[883] So chains come down to one clean line: link the rings, right side on top, left side below.
## Chapter 4 · Exam case
[890] Now bring our Tiruppur exporter back to the counter. Forty thousand euros come in, so the bank buys euros. Which side of the cross rate applies?
[903] The bid. The bank buys the base, the euro: ninety-two point eight seven six zero. Round the cross rate to four decimals first, as we did in our last class. Before the bank's margin, how many rupees? Pause if you want to key it.
[928] Forty thousand times ninety-two point eight seven six. Thirty-seven lakh, fifteen thousand, forty rupees. Then the bank's margin comes off.
[937] Now the opposite deal. A Coimbatore importer pays twenty lakh yen to Japan. Using our yen-rupee quote, fifty-seven point two one nine three, fifty-seven point two seven zero nine per hundred, the bank sells yen. Which side, and how many rupees? Take a moment with it; pause me if you need.
[968] The ask, fifty-seven point two seven zero nine per hundred. Twenty lakh yen is twenty thousand hundreds. Eleven lakh, forty-five thousand, four hundred eighteen rupees.
[979] Now one with no options. Work backwards. Euro-rupee is ninety-two point eight seven six zero, ninety-two point nine four zero five.
[989] Euro-dollar is one point zero eight five zero, one point zero eight five five. Find dollar-rupee, bid and ask. Pause and press.
[1012] Here the euro is the link, the base in both. Same side, so divide, and cross the sides. Bid: ninety-two point eight seven six, divided by one point zero eight five five.
[1024] Eighty-five point five six zero six. Ask: ninety-two point nine four zero five, divided by one point zero eight five. Eighty-five point six five nine four.
[1035] If you got exactly eighty-five point six zero, you divided bid by bid. It looks right. It's the trap.
[1042] One more. A London bank wants fifty lakh rupees in its rupee Vostro account with us, and pays dollars into our Nostro. Which rate applies?
[1055] The bank is buying its dollars, and they're already in our Nostro. So TT buying, as for any inward remittance.
[1062] Interbank bid eighty-five point six zero, less point zero eight percent. Eighty-five point five three one five. Fifty lakh, divided by that.
[1077] Fifty-eight thousand, four hundred fifty-eight dollars. Divide by the ask, and you'd ask for fewer dollars. Wrong side: the bank is buying.
[1086] Now let's work through a branch case in today's exam style, where you derive the cross rates yourself before touching the customer's amount.
[1094] Picture an afternoon at your branch. A garment exporter in Ludhiana brings in an export remittance of eighty thousand pounds. At the same desk, a machine-parts importer needs to remit fifteen lakh yen to Tokyo.
[1108] Your dealing room screen shows three interbank quotes: dollar-rupee eighty-three point two four zero zero, eighty-three point two six zero zero; pound-dollar one point two six seven zero, one point two six eight zero; and dollar-yen one hundred fifty-four point four zero, one hundred fifty-four point six zero. The bank charges an exchange margin of point one zero percent on both deals.
[1133] Step one. Find the interbank pound-rupee buying rate, rounded to four decimal places. Keep all digits unrounded while multiplying. Pause if you want to try it first.
[1157] The dollar sits on opposite sides in pound-dollar and dollar-rupee, so multiply bid with bid. Key one point two six seven zero, times, eighty-three point two four zero zero, equals. Your calculator shows one hundred five point four six five zero eight. Rounded to four decimals, that is one hundred five point four six five one.
[1179] Step two. Apply the point one zero percent buying margin to get the customer TT buying rate, and find the rupee amount credited to the Ludhiana exporter for eighty thousand pounds. Pause and press.
[1206] On a buying deal, the bank deducts its point one zero percent margin, so times point nine nine nine. Key one hundred five point four six five one, times point nine nine nine, equals one hundred five point three five nine six three and a few extra digits, which rounds to one hundred five point three five nine six. Now key one hundred five point three five nine six, times eighty thousand, equals eighty-four lakh, twenty-eight thousand, seven hundred sixty-eight rupees.
[1238] Step three. Now for the Tokyo importer who needs fifteen lakh yen. First find the interbank yen-rupee selling rate per hundred yen to four decimals, then add the point one zero percent selling margin, and calculate the rupee amount debited. Pause if you want to work all three steps yourself.
[1275] The dollar is on the left in both dollar-rupee and dollar-yen, so divide and cross the sides. For the selling rate, put the higher dollar-rupee ask on top and the lower dollar-yen bid below. Key eighty-three point two six, divided by, one fifty-four point four, times, one hundred, equals. That gives fifty-three point nine two four eight seven, which rounds to fifty-three point nine two four nine per hundred yen.
[1303] Now add the selling margin of point one zero percent, so times one point zero zero one. Key fifty-three point nine two four nine, times one point zero zero one, equals fifty-three point nine seven eight eight two, which rounds to fifty-three point nine seven eight eight. Fifteen lakh yen is fifteen thousand hundreds. Key fifteen thousand, times fifty-three point nine seven eight eight, equals eight lakh, nine thousand, six hundred eighty-two rupees.
[1335] Eight past-exam questions on cross rates now, in the forms recent papers use. Pause the video whenever you want extra time on your calculator.
[1345] Question one, concept check. When no direct quote is available between two currencies, what is the arithmetic method used to work out their exchange rate through a third intermediary currency called?
[1361] The chain rule, and the exchange rate it produces is called a cross rate.
[1366] Question two, statements. One, the chain rule finds a rate through a third currency. Two, it can be used even when a direct quote is available. Three, two links through the dollar are enough for it. Which statements are correct?
[1388] One and three. Statement two is the trap: the chain rule is for when there's no direct quote.
[1395] Question three, watch the word not. Which of the following statements is not correct? A, in an indirect quote, the bank buys high and sells low. B, when the dollar sits on opposite sides, you multiply bid with bid and ask with ask. C, when the dollar is the base in both quotes, you divide bid by bid to get the cross bid. D, a valid cross bid must always be lower than the cross ask.
[1429] Option C is not correct. When the dollar is the base in both quotes, same side divides, small over big for bid, so you divide the rupee bid by the foreign ask.
[1441] Question four, no options, type to four decimal places. Dollar-rupee is eighty-two point five four four five, eighty-two point six zero two five. Pound-dollar is one point two two one two, one point two four one three. What is the pound-rupee bid rate? Think it through; the pause button is yours.
[1474] One hundred point eight zero three three. Multiply one point two two one two by eighty-two point five four four five without rounding early, giving one hundred point eight zero three three four three four, which rounds to one hundred point eight zero three three.
[1490] Question five, spot the slip. Dollar-rupee is eighty-four point one zero zero zero, eighty-four point two zero zero zero. Pound-dollar is one point two five zero zero, one point two five two zero. One candidate gets one hundred five point two five zero zero for the pound-rupee bid, and another gets one hundred five point one two five zero. Which one is right, and why?
[1521] One hundred five point one two five zero is right, because bid times bid is one point two five times eighty-four point one zero. One hundred five point two five zero zero is the bid-times-ask slip.
[1534] Question six, branch deal. A customer sells one lakh pounds to your branch. Pound-dollar is one point two six five zero, one point two six seven zero, and dollar-rupee is eighty-three point two zero, eighty-three point three zero. Ignore margin. What cross rate applies, and how many rupees does the customer receive? Pause and press.
[1568] The bank is buying pounds, so use the bid cross rate: one point two six five times eighty-three point two zero equals one hundred five point two four eight zero. Times one lakh pounds gives one crore, five lakh, twenty-four thousand, eight hundred rupees.
[1584] Question seven, mini-case. An importer needs ten lakh yen. Dollar-rupee is eighty-four point zero zero, eighty-four point one zero, and dollar-yen is one fifty point zero zero, one fifty point two zero. Ignore margin. What yen-rupee selling rate per hundred yen applies, and how many rupees are debited? Pause and press.
[1620] Divide dollar-rupee ask by dollar-yen bid and multiply by a hundred: eighty-four point one zero divided by one fifty equals point five six zero six six seven, times a hundred equals fifty-six point zero six six seven per hundred yen. Ten lakh yen is ten thousand hundreds, so five lakh, sixty thousand, six hundred sixty-seven rupees.
[1644] Question eight, last one, no options. Pound-dollar is one point two eight zero zero, one point two eight two zero, and dollar-rupee is eighty-three point zero zero, eighty-three point one zero. What is the pound-rupee bid cross rate?
[1671] One hundred six point two four zero zero. Dollar is on opposite sides, so multiply bid with bid: one point two eight times eighty-three equals one hundred six point two four.
## Close
[1683] Let's read the board back together before we close. First, which currency sits on the left, and what's our rule for indirect quotes?
[1700] The base sits on the left, one unit, and indirect quotes flip and swap. Next, dollar on opposite sides?
[1714] Opposite sides multiply, like with like. Dollar on the same side?
[1725] Same side divides, small over big for bid. And the chain rule?
[1736] Right side on top, left side below.
[1738] So the next time a Tiruppur exporter brings euros to a screen showing only euro-dollar and dollar-rupee, you know the quote in seconds, and you can solve any cross rate or chain cleanly.
[1750] Homework. Make up your own dollar-yen and dollar-rupee quotes, and find yen-rupee per hundred. Then check: is your bid below your ask?
[1764] Next class: forward rates. Why is the dollar dearer three months from now?
[1773] Solid work with the keys today. Run one yen cross rate tonight, and check that your bid sits below your ask.
[1781] Forward rates are next, right here on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
