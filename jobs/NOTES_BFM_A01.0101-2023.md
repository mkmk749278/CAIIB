# Write the notes of one class: CAIIB Bank Financial Management · class A01: Forex Buying and Selling Rates, TT and Bill Rates Explained · 2027-01-01 20:23 IST

You are a great teacher making the notes that a tired Indian bank officer reads on a phone after the class, prints on paper, and opens again the night before the exam.
The notes are not a transcript and not a summary in long sentences. **One page is one idea**, shown as a picture, a table, a sum with its keys, or a few plain lines.

## Rules
1. **Only what this class teaches** (its words are at the end, each line with its second in the video). Every fact, figure and date must stand there. Nothing from memory, nothing from outside.
   Leave nothing out that an exam can ask from this class: every rule, limit, exception, formula, sum and trap of the class is on some page.
2. Simple English, short sentences, spoken to the reader. Explain a short form the first time. No em dashes. Never say "the class says", "as discussed", or that something was asked in an exam.
3. 9 to 16 pages. First page: the class as a map. Then the ideas in the order of the class. Then one full case or sum worked in steps (if the class has one), "Your turn" with 5 or 6 questions,
   (its first line: "Answer them on paper first. The next page has the answers."), "The answers, with the reason", and last "The night before the exam" with 7 to 9 rows to cover and say. Questions come from the class, and no page before them shows the same question with its answer.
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
"id": "A01", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Stand behind a branch forex counter for ten seconds. A customer points at the rate board and asks which line applies. That brings back the question from last class: at a forex counter, is the rate on the board the bank buying, or the bank selling?
[20] Keep your pick in mind. In a few minutes, you'll read any rate board cleanly. And it matters: forex rate sums came up in all seven recent exams we checked.
## Opening
[31] Picture a forex counter in a busy branch on a Monday morning. The rate board shows four different dollar rates, two higher ones and two lower ones.
[41] Two customers walk in. A father sending eighteen thousand dollars abroad for his daughter's college fees. And an exporter with a bill, his written demand for payment from a foreign buyer, for forty thousand dollars.
[53] Easy one first. The exporter's dollars. Coming into the bank, or going out?
[61] In. Good. Keep that word, in. Now the harder one.
[66] The father sending money abroad: does he get one of the higher rates on the board, or one of the lower ones? Make your choice.
## Chapter 1 · Which side of the counter?
[79] The usual first thought: the father is buying dollars, so he pays the bank's buying rate.
[85] It sounds logical. But it's wrong. And here's why.
[88] The rate on that board is not the customer's price. It is the bank's price. Buying and selling are always from the bank's side.
[98] So ask one thing only: whether the foreign currency is coming into the bank, or going out.
[104] Coming in, the bank buys it. Going out, the bank sells it. In means buy. Out means sell.
[112] Now, which number is which? Think of a money-changer at an airport. He buys low and sells high, and keeps the difference. The bank works the same way. Only here, the difference is small, and the bank sets it.
[126] And remember how India quotes the dollar: so many rupees for one dollar, the direct quote from last class. When the bank buys a dollar, it pays fewer rupees. When it sells one, it takes more rupees. Keep this hook on the board: B for buying, B for below. The buying rate is the lower number.
[147] Back to the father. His dollars are leaving the bank, going to the university. Out. So the bank sells. He pays the higher rate.
[156] And the exporter? His bill brings dollars in. In. So the bank buys. He gets the lower rate.
[163] If you said "buying rate" for the father, you were standing on the customer's side. Come round to the bank's side, and it's easy.
[170] Let's see if in and out has landed. Three quick ones; answer each before I do. One. A son abroad sends two thousand five hundred dollars home to his mother. Bank buying, or selling?
[187] Buying. The dollars come in. Two. A customer sends five thousand dollars abroad for his sister's medical treatment. Buying or selling?
[201] Selling. The dollars go out. Three. An importer comes for dollars to pay his supplier abroad. Bank buying, or selling?
[214] Selling. Those dollars leave the bank to pay the supplier. It's tempting to say the importer buys, but always take the bank's side, never the customer's.
[225] So here's the whole first idea on the board. In means the bank buys, out means the bank sells. And B for buying, B for below.
## Chapter 2 · The rate ladder
[235] Good. But the board showed two lower rates, and two higher ones. Which buying rate, then? To answer that, we start where every rate comes from.
[245] Banks deal with each other first, in the market we met last class: the interbank market. Say today it quotes eighty-five forty, eighty-five forty-two. Which of these two is the bank's buying price?
[262] The lower one, eighty-five forty. That is called the bid, the price at which a bank buys. The higher one, eighty-five forty-two, is the ask, or offer, the price at which it sells.
[274] The gap between them is called the spread. Here, just two paise.
[279] In an exam sum, the spread is just the ask minus the bid, nothing more. A short case on a direct quote and its spread has come up in past exams, in June twenty twenty-three, so keep this simple subtraction ready.
[292] Your counter is different: it's the merchant market, a bank dealing with its customer. Here the bank adds its own margin. Its selling rates go up from the ask, and its buying rates come down from the bid. Picture a ladder with the market rate in the middle: selling rungs above it, buying rungs below it.
[312] How big is that margin? Each bank decides its own. FEDAI, the Foreign Exchange Dealers' Association of India, the banks' own body that frames the rules for forex dealing, does not fix it. In an exam sum, the margin is always given to you.
[328] So which rung does each deal get? It depends on timing. Watch two things: the rupees at your counter, and the dollars in the bank's Nostro account, its own account abroad.
[339] When the rupees and the dollars move at the same moment, the bank waits for nothing, so it uses the rungs nearest the market. These are the TT rates. TT means telegraphic transfer: money sent electronically, at once.
[353] TT buying sits just below the bid. TT selling sits just above the ask.
[358] When there's more for the bank to do, either paying out before the money comes in, or handling trade documents, it goes one rung further out. These are the bill rates.
[368] Keep one short line on the board: bill means burden. Bill buying is for an exporter's bill: the bank pays him rupees today, but his dollars reach the Nostro only weeks later. Bill selling is for an importer's bill: the bank handles his shipping documents and pays his supplier abroad, and that extra work is priced in. The interest for the waiting days is recovered from the exporter separately; that comes in the export bills class.
[396] So the ladder, top to bottom. Bill selling. TT selling. Then the market rate in the middle: one rung, holding both its bid and its ask. TT buying. Bill buying. Five rungs. Your customer never sees the middle one; the board shows only the other four.
[416] Now close your eyes and say the five rungs, top to bottom. Then tell me: which rate is the very highest?
[428] Bill selling, at the top. And at the bottom, bill buying. The bank pays first, and carries the bill until the dollars arrive. So it sits furthest out on the buying side.
[438] Now let's build the board ourselves on your calculator. Today's margins, so you have them in one place: TT selling, plus point one percent. TT buying, less point zero five percent. And both bill rates, point one five percent. Your calculator, your pace; pause whenever you need to. One tip before the first press: use a multiplier, not the percent key. Divide the percent by a hundred; add that to one when the rate goes up, take it from one when the rate comes down. It works the same on every basic calculator.
[475] TT selling first. It's the ask, plus point one percent. Adding point one percent is the same as multiplying by one point zero zero one. So press eighty-five point four two, times one point zero zero one, equals.
[496] Your display shows eighty-five point five zero five four two. Keep that full figure on paper; we'll use it again in a minute. On the board, rounded to four decimals, it reads eighty-five point five zero five four.
[509] TT buying next. It's the bid, less point zero five percent. Taking off point zero five percent means multiplying by point nine nine nine five. Press eighty-five point four zero, times point nine nine nine five, equals.
[529] Eighty-five point three five seven three.
[532] Your turn. Bill buying also comes off the bid, with the bigger margin: less point one five percent. What do you multiply by? Press it through yourself first, and pause me if you're mid-way.
[555] Eighty-five point four zero, times point nine nine eight five. Eighty-five point two seven one nine.
[561] Last one, and here people slip: the two sides are built differently. On the buying side, both margins come off the bid. On the selling side, think of an import bill as an outward payment with extra work on top. So the exam builds bill selling on TT selling, and adds the bill margin, point one five percent, there.
[584] So take the full TT selling figure you wrote down, eighty-five point five zero five four two, times one point zero zero one five. Press it.
[603] Eighty-five point six three three seven. If you got eighty-five point five four eight one, you added it to the ask. And if an exam question names a different base, simply follow the question.
[615] Sums like this one, an ask rate with a margin and then the rupee total, have come up in past exams; one June twenty twenty-six paper had about eight forex sums. So the order you just used, TT selling first and the bill margin on top, is worth real marks.
[632] Now look. These four numbers are exactly the board the father and the exporter saw on Monday morning.
[639] Two quick checks on the ladder. One. TT rates, or bill rates: which sit closer to the market?
[649] TT rates. The money moves at the same time, so there's nothing to wait for. Two. Who fixes the bank's margin: FEDAI, RBI, or the bank?
[663] The bank itself. FEDAI tells banks which rate to use for which deal. It does not decide how big the margin is.
[672] Hold the ladder on the board: TT rates sit next to the market, bill rates sit one rung further out because bill means burden.
## Chapter 3 · Which rate for which deal
[681] You know the ladder. One quick check before we use it: bill selling, is its margin added to the ask, or to TT selling?
[693] On top of TT selling, as we built it. Now let's put real counter deals on the ladder. FEDAI's rules decide each one, so it isn't a matter of taste. I give the deal, you say the rate, before I do.
[708] One. A remittance from abroad, paid out in rupees.
[716] TT buying. The dollars are already in the Nostro.
[719] Two. A family sends money abroad for their son's living expenses, an outward remittance.
[729] TT selling.
[730] Three. An exporter brings his bill, and the bank buys it the same day. The rules also call this discounting or negotiating the bill; for our purpose, all three mean the bank pays him now.
[747] Bill buying. The bank pays now and waits.
[750] Four. An export bill is sent on collection. On collection means the bank only collects the money for the exporter: it pays him rupees after the dollars reach its Nostro.
[765] If you said bill buying, look again. The bank pays only once the money has arrived, so it waits for nothing. Hold this one line: collection means TT buying.
[775] Five. An importer pays the bank for his import bill. The banks call this retiring the bill. He has no forward contract.
[787] Bill selling.
[788] And one rule sits above all five. Sometimes the customer has booked a rate with the bank in advance; this is called a forward contract. If he has one, that booked rate applies, not the board. The full forward sums come in a later class. Today you need only this rule, and one more about cancelling a contract, which comes in a minute.
[809] Now a case where something goes wrong. The bank bought an exporter's bill and paid him rupees. On the due date, the foreign buyer doesn't pay. So the bank turns the unpaid dollars into a rupee debt that the exporter owes. Which rate?
[829] It was a bill, so bill buying? Or bill selling? Neither. It's TT selling.
[834] Think it through. The bank paid him rupees for dollars that never came. Now he owes the bank those dollars. In effect, the bank sells them to him.
[843] No documents move now; it's a plain conversion. So, TT selling. Turning an unpaid foreign currency bill into a rupee debt like this is called crystallisation. How many days after the due date the bank does it is each bank's own published policy; in an exam sum, the case gives you the day.
[862] And if the buyer's dollars do turn up later after all? The bank is buying those dollars now, and they are already in its Nostro, so TT buying; or, if the exporter had booked a rate for them in advance, his contract rate.
[880] Now that cancelling rule. Take the bank's forward purchase contract with an exporter: the bank had agreed to buy his dollars on a fixed date. On that date, or after it, he cancels, so those dollars never come. The bank undoes its purchase by doing the opposite: it sells him the dollars, at TT selling.
[900] The bank's forward sale contract with an importer is the mirror. The bank had agreed to sell him dollars. He cancels on or after the date, so the bank undoes its sale by buying them back: TT buying. And if a contract is cancelled before its date, a rate for that future date is used, called a forward rate; we do those sums in the forward contracts class.
[922] Write one clean rule beside it: undo means flip on TT. Whenever a deal the bank already did is undone, you go to the other side of the counter, on the TT rung.
[934] Now a case that looks like an undo, but isn't, and it's a common trap. The bank paid an importer's supplier under a letter of credit, which is the bank's promise to pay that supplier once the right documents arrive. The importer doesn't pay the bank on time, and the bank crystallises the debt. Does the side flip?
[957] No. Put the two side by side. On the unpaid export bill, the bank had bought dollars that never came, so it undid that purchase by selling: TT selling. Here, the bank already sold dollars and paid the supplier. That sale stands; nothing is undone. The importer simply owes for it, so the rate is the one he'd have paid by retiring the bill on time: bill selling, or his contract rate.
[983] Three more counter cases, your call each time. One. An importer sends an advance payment abroad, before any import bill arrives. Which rate?
[996] TT selling. It's a remittance going out, not an import bill. Two. The bank bought an exporter's bill and later crystallised it, because the buyer didn't pay. A month on, the buyer's dollars finally arrive. Which rate now?
[1014] TT buying. The dollars are coming in, and they're already in the Nostro. Three. An exporter has a forward purchase contract with the bank at eighty-five thirty. The bank buys his bill today. Which rate?
[1031] His contract rate, eighty-five thirty. A booked contract beats the board.
[1035] Remember the short rule: undo means flip on TT. And an unpaid import bill is not an undo, so it doesn't flip.
## Close
[1044] Now back to our two customers. The father's eighteen thousand dollars go out. Which rate first?
[1054] TT selling. On our board, that's eighty-five point five zero five four. Now the rupees: eighteen thousand times that. Press the keys.
[1074] Fifteen lakh, thirty-nine thousand, ninety-seven rupees, twenty paise.
[1079] Now the exporter's forty thousand dollar bill, bought today. Which rate?
[1088] Bill buying. On our board, eighty-five point two seven one nine. How many rupees?
[1104] Thirty-four lakh, ten thousand, eight hundred seventy-six rupees, before the interest for the waiting days.
[1110] Now one full case in today's exam style. The paper gives you the screen and the margins, and you build every middle rate yourself. Pause the video whenever you want extra time on your calculator.
[1123] An importer comes to retire his import bill for twenty-five thousand US dollars. He has no forward contract. The interbank screen shows eighty-four point six zero, eighty-four point six four. Your bank's margins: TT selling, point one five percent. Bill selling, point two zero percent. TT buying, point zero five percent.
[1145] Step one. Which side of the counter, and which rung?
[1154] Dollars go out, so the bank sells. It's an import bill, so bill selling. And the TT buying margin? Not needed. The examiner adds it on purpose, to see if you'll use it.
[1166] Step two. TT selling first: the ask, plus point one five percent. Press eighty-four point six four, times one point zero zero one five, equals.
[1187] Eighty-four point seven six six nine six. Keep the full figure on your display.
[1193] Step three. Now the bill margin on top of that: point two zero percent. Press times one point zero zero two, equals, and round to four decimals.
[1213] Eighty-four point nine three six five. If you got eighty-four point eight zero nine three, you added the bill margin straight to the ask: that's the option the examiner plants.
[1224] Step four. How many rupees for twenty-five thousand dollars? Press two five zero zero zero, times eighty-four point nine three six five, equals.
[1245] Twenty-one lakh, twenty-three thousand, four hundred twelve rupees and fifty paise. Each step fed the next. That's how today's cases are built.
[1255] Now six past-exam questions on the ladder, asked the way recent papers ask them. Answer in the pause, before I do.
[1262] One, watch the word not. Which of these is not correct? A: an export bill sent on collection is converted at TT buying, once the dollars reach the Nostro. B: an unpaid import bill under a letter of credit is crystallised without flipping sides. C: FEDAI fixes the margin banks must charge. D: a booked forward contract beats the board rate.
[1295] C. FEDAI says which rate applies to which deal. Each bank sets its own margin.
[1302] Two, a statement check. Statement one: TT rates sit closer to the market than bill rates. Statement two: bill buying is the lowest rate on the board. Statement three: in the exam, bill selling is the ask plus the bill margin. Which are correct?
[1325] One and two. Statement three is the trap: bill selling is built on TT selling, not on the ask.
[1332] Three. An exporter booked a forward purchase contract with the bank to sell his dollars. On the due date, he cancels it. At which rate does the bank undo the deal?
[1348] TT selling. The bank had agreed to buy, so it undoes its purchase by selling, on the TT rung.
[1354] Four, typed answer, no options. The interbank screen shows eighty-four point six zero, eighty-four point six four, and the TT buying margin is point zero five percent. A customer receives a remittance of ten thousand dollars. How many rupees does he get?
[1383] Eight lakh, forty-five thousand, five hundred seventy-seven rupees. Eighty-four point six zero, times point nine nine nine five, gives eighty-four point five five seven seven; then times ten thousand.
[1395] Five. A bank negotiates an exporter's bill today, and the dollars will reach its Nostro weeks later. Which rate?
[1406] Bill buying. The bank pays now and waits for the money.
[1410] Six. The bill selling margin is point two zero percent. What do you multiply the TT selling rate by?
[1422] One point zero zero two. Adding a percentage is multiplying by one plus that percentage.
[1428] Now build the whole board yourself. Say each answer before I show it. Step one. What do you ask first, at any counter?
[1441] Is the currency coming in, or going out? In, the bank buys, and B for buying, B for below. Out, it sells. Step two. TT or bill: how do you choose?
[1461] Money moving together, TT. Bank paying first or handling documents, bill: bill means burden. And collection means TT buying. Step three. What happens when a deal is undone? Say an importer cancels the bank's forward sale contract on its due date: which rate?
[1486] Undo means flip on TT: the bank's sale contract is undone at TT buying. An unpaid import bill is not an undo, so it doesn't flip. That's the whole lesson.
[1498] You can now pick the side, build the four rates, and name the rate for any deal, even when it goes wrong. If one step made you pause, go back to that part: the ladder, or the counter cases.
[1510] Small homework. Tonight, draw the ladder from memory, five rungs, top to bottom. Two minutes.
[1517] Next class, we follow the father's dollars across the sea into the Nostro account, and see what actually happens there when the money goes out.
[1525] Well done today. Rest a little, and keep that five-rung ladder in your head.
[1531] I'll see you here on OfficerOS for the Nostro story.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
