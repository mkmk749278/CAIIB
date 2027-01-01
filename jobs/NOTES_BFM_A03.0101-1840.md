# Write the notes of one class: CAIIB Bank Financial Management · class A03: Forex Rate Sums on a Basic Calculator, Step by Step · 2027-01-01 18:40 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
4. **Letters are large, so a page holds little.** Together the blocks of one page hold at most 95 words (a page with a picture or a sum at most 70). Split an idea rather than fill a page.
   Each page has a heading of at most 30 letters that says the idea ("TT sits next to the market"), not a label ("Concept 1").
5. Sums: a basic calculator only. KEYS go from left to right, one number or sign a key, and must give exactly the answer written. Money as ₹34,10,876, dollars as 40,000 dollars or USD 40,000.
6. Every trap block names the wrong idea and why it is wrong. At least three in the notes.

## The form: one JSON file, exactly like the example below
Blocks you may use (each is one object in "b"): {"p": "text"} · {"key": "the one line to remember"} · {"trap": "text"} · {"head": ["…","…"], "row": [["…","…"], …]} a table of two or three columns, 3 to 7 rows ·
{"map": {"root": "…", "arms": [["name", ["leaf", …]], …]}} 4 or 6 arms, 2 or 3 leaves each, a leaf at most 8 words · {"sides": [["small line", "Big words", "text"], ["…", "…", "…"]]} two things against each other ·
{"rungs": [["name", "figure or word", "why"], …], "mid": 2} a ladder or an order, top first, 3 to 6 rungs ("mid" = the number of the rung in the middle, counted from 0; leave it out if there is none) ·
{"calc": {"t": "what we work out", "keys": ["85.40","×","0.9995","="], "a": "85.3573", "note": "only if needed"}} · {"steps": [["Step", "what to do"], …]} · {"ask": ["…", …]} numbered questions or answers · {"gaps": [["question", "short answer"], …]}
**Two stars** make words bold. Inside a text use only ’ “ ” as quote marks, never the straight one. "at" is the second of the video where the idea begins, taken from the lines below. "line" on top: at most 12 words, what the reader can do after this class. "title": at most 45 letters.
"id": "A03", "video" and "rule" exactly as: {"video": "VMhKDqeK_AI", "rule": "Rules as at 31 December 2026"}

Save it as **from_gemini.md** in this folder: the JSON and nothing else before it; under it a line "MODEL:" with which Gemini and model you are, and a line "DOUBTS:" with anything in the class you think is wrong.
Write it yourself, page by page; do not write a program for it. Before you save, read each page as the student: is it clear without the video? Is each sum right, key by key? Is every important point of the class there?

## The example: another class, as it should look (do not copy its words)
{"id": "A01", "title": "Forex buying and selling rates", "line": "Pick the side, build the four rates, name the rate for any deal.", "video": "…", "rule": "FEDAI Rules, 10th edition, as at 31 Dec 2026",
 "pages": [
  {"t": "The class on one page", "b": [
    {"map": {"root": "Whose price? The bank’s", "arms": [
      ["Which side?", ["In: the bank buys", "Out: the bank sells", "B for buying, B for below"]],
      ["Which rung?", ["TT: money moves together", "Bill means burden: one rung further out", "Collection means TT buying"]],
      ["Which margin?", ["The bank sets its own", "Buying: taken off the bid", "Selling: added to the ask, then the bill margin on TT selling"]],
      ["Deal undone?", ["Flip the side, on TT", "Unpaid import bill: no flip", "A booked contract beats the board"]]]}}]},
  {"t": "Which side of the counter?", "at": 79, "b": [
    {"p": "The rate on the board is the **bank’s** price, not the customer’s. So ask one thing: is the foreign currency coming in, or going out?"},
    {"sides": [["Dollars come in", "Bank buys", "It pays fewer rupees. An exporter’s bill, money a son sends home."], ["Dollars go out", "Bank sells", "It takes more rupees. College fees abroad, an importer paying his supplier."]]},
    {"key": "B for buying, B for below: the buying rate is the lower number."},
    {"trap": "“The father is **buying** dollars, so he gets the buying rate.” No. His dollars leave the bank, so the bank sells. He pays the higher rate."}]},
  {"t": "The ladder: five rungs", "at": 235, "b": [
    {"p": "Market today: 85.40 bid, 85.42 ask. The bank adds its own margin on both sides."},
    {"rungs": [["Bill selling", "85.6337", "Import bill: documents to handle"], ["TT selling", "85.5054", "Money goes out, nothing more to do"], ["Market", "85.40 / 85.42", "Bid and ask. The gap is the spread: 2 paise"], ["TT buying", "85.3573", "Dollars already in the Nostro"], ["Bill buying", "85.2719", "Bank pays now, dollars come weeks later"]], "mid": 2},
    {"key": "TT sits next to the market. Bill means burden, so one rung further out."}]},
  {"t": "Build the two buying rates", "at": 509, "b": [
    {"p": "Turn the margin into a multiplier: divide it by 100, then take it from 1. Both buying rates come off the **bid**."},
    {"calc": {"t": "TT buying, margin 0.05%", "keys": ["85.40", "×", "0.9995", "="], "a": "85.3573"}},
    {"calc": {"t": "Bill buying, margin 0.15%", "keys": ["85.40", "×", "0.9985", "="], "a": "85.2719"}},
    {"p": "The exporter’s bill of 40,000 dollars, bought today:"},
    {"calc": {"t": "Rupees for the exporter", "keys": ["40000", "×", "85.2719", "="], "a": "₹34,10,876", "note": "Before the interest for the waiting days, which is charged separately."}}]},
  {"t": "Build the two selling rates", "at": 475, "b": [
    {"p": "Selling is a staircase. First the ask becomes TT selling. Then bill selling is built **on TT selling**."},
    {"calc": {"t": "TT selling, margin 0.10%", "keys": ["85.42", "×", "1.001", "="], "a": "85.50542", "note": "On the board: 85.5054. Carry the full figure to the next step."}},
    {"calc": {"t": "Bill selling, margin 0.15%", "keys": ["85.50542", "×", "1.0015", "="], "a": "85.6337"}},
    {"calc": {"t": "The father’s 18,000 dollars", "keys": ["18000", "×", "85.5054", "="], "a": "₹15,39,097.20"}},
    {"trap": "85.5481 means you added the bill margin to the ask. If a question names another base, follow the question."}]},
  {"t": "Which rate for which deal", "at": 694, "b": [
    {"row": [["Money received from abroad", "TT buying"], ["Export bill bought, discounted or negotiated", "Bill buying"], ["Export bill sent on collection, once the dollars arrive", "TT buying"], ["Money sent abroad", "TT selling"], ["Advance payment for an import", "TT selling"], ["Import bill paid (retired)", "Bill selling"], ["Any of these with a forward contract", "The contract rate"]], "head": ["The deal", "The rate"]},
    {"trap": "Collection looks like a bill, so many write bill buying. But the bank pays only after the money has come. It waits for nothing: **TT buying**."}]},
  {"t": "When a deal goes wrong", "at": 809, "b": [
    {"key": "Undo means flip, on TT."},
    {"row": [["Export bill bought, buyer does not pay", "TT selling"], ["His dollars come after all", "TT buying, or the contract rate"], ["Forward purchase contract cancelled on its date or after", "TT selling"], ["Forward sale contract cancelled on its date or after", "TT buying"], ["Import bill paid under an LC, importer does not pay", "Bill selling, or the contract rate"]], "head": ["What happened", "The rate"]},
    {"p": "The last row is **not** an undo: the bank did sell the dollars, and the sale stands."},
    {"p": "Turning unpaid dollars into a rupee debt is called **crystallisation**. Each bank’s own policy sets the day; in a sum, the case gives it."}]},
  {"t": "One full case, as asked today", "at": 1110, "b": [
    {"p": "An importer retires a bill for **25,000 dollars**. No forward contract. Market 84.60 / 84.64. Margins: TT selling 0.15%, bill selling 0.20%, TT buying 0.05%."},
    {"steps": [["Side and rung", "Dollars go out, import bill: bill selling."], ["TT selling", "84.64 × 1.0015 = 84.76696"], ["Bill selling", "× 1.002 = 84.9365"], ["Rupees", "25,000 × 84.9365 = **₹21,23,412.50**"]]},
    {"trap": "The TT buying margin is given only to tempt you. And 84.8093 is the planted option: the bill margin put straight on the ask."}]},
  {"t": "Your turn: six questions", "at": 1255, "b": [
    {"p": "Answer all six on paper first. The next page has the answers."},
    {"ask": ["Market 84.60 / 84.64, TT buying margin 0.05%. A customer receives 10,000 dollars. How many rupees?", "An exporter cancels his forward purchase contract on the due date. Which rate?", "True or false: FEDAI fixes the margin banks charge.", "The bank negotiates an export bill today. Which rate?", "Bill selling margin 0.20%. What do you multiply TT selling by?", "Which rate is the lowest on the board, and why?"]}]},
  {"t": "The answers, with the reason", "at": 1255, "b": [
    {"ask": ["**₹8,45,577.** Dollars come in, already in the Nostro: 84.60 × 0.9995 = 84.5577, then × 10,000.", "**TT selling.** The bank had agreed to buy, so it undoes that by selling.", "**False.** FEDAI says which rate fits which deal. Each bank sets its own margin.", "**Bill buying.** The bank pays now and waits weeks for the dollars.", "**1.002.** Divide the percent by 100 and add it to 1.", "**Bill buying.** The bank carries the bill until the money arrives, so it pays least."]},
    {"p": "Got one wrong? Go back to that page, not to the whole class."}]},
  {"t": "The night before the exam", "at": 1428, "b": [
    {"p": "Cover the right side with your hand. Say each answer, then look."},
    {"gaps": [["Dollars in, dollars out?", "In: buys. Out: sells"], ["Which number is buying?", "The lower one"], ["Five rungs, top first?", "Bill selling, TT selling, market, TT buying, bill buying"], ["Bill selling is built on?", "TT selling, not the ask"], ["0.15% up, 0.15% down?", "× 1.0015, × 0.9985"], ["Export bill on collection?", "TT buying"], ["A deal is undone?", "Flip the side, on TT"], ["Unpaid import bill?", "No flip: bill selling"], ["He has a booked contract?", "The contract rate"]]}]}
 ]}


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
