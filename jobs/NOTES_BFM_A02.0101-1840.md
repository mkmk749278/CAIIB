# Write the notes of one class: CAIIB Bank Financial Management · class A02: Nostro, Vostro, SWIFT and Correspondent Banking Explained · 2027-01-01 18:40 IST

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
"id": "A02", "video" and "rule" exactly as: {"video": "4SeRCALxWsU", "rule": "Rules as at 31 December 2026"}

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
[0] A father just paid rupees at your branch counter to wire eighteen thousand dollars abroad for his daughter's college fees, and as he folds the receipt he asks a fair question. Do those dollar notes fly to America on a plane tonight?
[19] Keep that question in mind for a minute. It brings us right to the one from our last class, what actually happens inside the Nostro account when the father's dollars go out, and why money moving together earns the tighter TT rate. By the end of this class you'll trace every step yourself.
[41] Let me put one dollar note on the board and follow it out of the branch. Where does it actually sit, and how does it move?
[52] Quick check before we map the accounts: when an exporter's buyer in New York pays him, does the money arrive inside a Mumbai vault, or stay with a bank in New York?
[65] It stays with a bank in New York, and the father's dollars never fly anywhere either. Only the record moves. Hold that picture, because questions on these accounts, on SWIFT and on RTGS came up in three of the seven recent exams we checked.
## Chapter 1 · One account, three names
[81] Your bank in Chennai wants to pay and receive dollars, yet it has no branch in New York. What does it do?
[93] It opens an account with a bank in New York. That bank becomes its correspondent. Your bank is the respondent.
[100] In this relationship, the foreign correspondent acts on your bank's behalf, as its agent abroad, handling payments and collections there, so your bank can work across the world without opening a branch in every country.
[114] Correspondent banking means one bank giving banking services to another. The New York bank can make and receive dollar payments for yours, advise and confirm its letters of credit and pay out under them, collect its bills, give guarantees and credit lines, and invest your bank's spare dollars.
[133] Some of these need money sitting in an account, paying, receiving, investing spare balances, and reimbursing, which means paying back another bank that has paid under your letter of credit. Others need only a secure message link between the two banks, called SWIFT, which we'll open up in a minute. Advising a letter of credit, passing it on to the exporter, is one of those.
[155] Now let's write the three names on the board. Your bank's dollar account in New York. Ours. Our money, sitting in their bank. So when your bank speaks, it calls it the Nostro, from the Italian word for ours.
[170] The New York bank keeps that exact same account in its own books. When New York speaks to you, it says your account with us, so it calls it a Vostro, meaning yours.
[182] Nostro and Vostro sound like two different accounts. They're not. It's one account, seen from two sides.
[189] Then a third name on the board, Loro, meaning theirs. That's when two banks talk about a third bank's account.
[197] Keep one simple hook for all three: whose account, whose mouth. Ours is Nostro, yours is Vostro, theirs is Loro. Before you pick an option, ask whose account it is and whose mouth is speaking.
[212] Picture a junior colleague at your desk reading an email from Bank B in New York about this account, and getting puzzled by the name it uses. Bank A in Mumbai keeps a dollar account with Bank B in New York. When Bank A writes to Bank B about it, what does Bank A call it?
[234] Nostro. Its own account, over there. Now Bank B replies about that very same account. What does Bank B call it?
[246] Vostro, and that's the word your colleague saw in New York's email. Now suppose Bank C in London writes to Bank B about Bank A's account. What does Bank C call it?
[261] Loro. Their account, a third bank speaking. If you swapped Nostro and Vostro on the first one, pause for a second and check whose mouth is speaking, and it settles straight away.
[273] One more word. Your bank also keeps its own copy of the Nostro in its books. That copy is the mirror account. It's checked against the New York statement.
[283] Questions on Nostro, Vostro, Loro and mirror accounts have come up in past exams, in July twenty twenty-four and again in June twenty twenty-six. Recent papers often tuck them into a short branch story and change who is speaking, hoping you'll swap Nostro and Vostro.
[300] Now, opening a Nostro means trusting a foreign bank with your money, and the foreign bank is trusting you. So the rules ask every bank to check the other side first. It needs a Board-approved policy on correspondent banks. Before opening one, it checks the other bank's business, how well it is supervised, and its controls against money laundering.
[322] Senior management approves it first. The Board, or its committee, approves it afterwards. And never with a shell bank, a bank with no real physical presence in the country where it's licensed and not part of a properly supervised group. A brass plate, a local agent, nothing more.
[340] These rules follow the world standard, Recommendation thirteen of FATF, the Financial Action Task Force, the global body that sets the rules against money laundering.
[350] Let's check what we have on the board so far, the names and the rules. Pause here if you'd like a little longer. First, an Indian bank's euro account with a bank in Frankfurt. What does the Indian bank call it?
[367] Nostro, ours. Second, a Japanese bank holds a rupee account with your bank in Mumbai. What do you call it?
[379] Vostro. To the Japanese bank, it's your account with us. Third, watch carefully. Can an Indian bank keep a correspondent relationship with a shell bank, if the Board approves?
[395] No. Never. Not with any approval.
[399] Fourth, advising a letter of credit to an exporter. Does your bank need an account with the foreign bank?
[409] No. A secure SWIFT link is enough. Paying and receiving money, that needs the account.
[416] So look at what we've built in chapter one. One account, three names by whose mouth is speaking, and never a shell bank.
## Chapter 2 · Messages, not money
[423] The account is open in New York. Now, how does your bank tell New York to pay someone? With a message, sent through SWIFT.
[435] SWIFT, the Society for Worldwide Interbank Financial Telecommunication, is a cooperative owned by its member financial institutions, incorporated in Belgium in nineteen seventy-three, with its head office in La Hulpe, Belgium. Listen carefully to this one. Messages. Not money. SWIFT sends the letter, never the cash.
[456] Watch one origin slip as well. When asked where SWIFT started or is headquartered, some candidates pick Basel, Switzerland, mixing up SWIFT with the Bank for International Settlements. Keep them separate, because SWIFT is in Belgium, not Switzerland.
[471] The money moves when the New York bank debits your Nostro, and credits the other bank. The message is the instruction.
[478] Each message carries a number. Message Type, MT one-oh-three, a customer's payment. MT two-oh-two, a payment between banks. MT seven hundred, a letter of credit is issued. MT seven-oh-seven, it's amended.
[493] For cross-border payments, the period when the old MT codes ran alongside the newer global payment-messaging standard, ISO two zero zero two two, ended in November twenty twenty-five. So MT one-oh-three moved to pacs dot zero zero eight, and MT two-oh-two moved to pacs dot zero zero nine, though the MT numbers still appear in exam questions.
[516] For trade, MT seven hundred goes from the issuing bank to the advising bank with the full terms of the credit, and a change goes as MT seven-oh-seven. SWIFT's full form and MT seven hundred have come up in past exams, in June twenty twenty-three, December twenty twenty-three and June twenty twenty-six, once as a statement one, two, three question.
[539] So come back to our father at the counter. His bank sends one payment message through SWIFT to its correspondent bank in New York, the kind the exam still calls an MT one-oh-three, pay eighteen thousand dollars to the university at its bank. The New York bank debits your Nostro and pays the university's bank. That's all that happened. The dollars stayed in New York the whole time, only the balance changed hands.
[566] Quick check on the codes. An Indian bank issues a letter of credit for an importer. Which message goes to the bank abroad?
[578] MT seven hundred.
[579] Now follow the money itself. If the university banks with a different New York bank, the dollars have to cross between the two New York banks through America's payment system. Let me write two questions at the top of the board for every payment system we meet: who runs it, and is it gross or net?
[601] Gross means each payment is settled on its own, in full, as it goes. Net means payments are matched and offset first, and only the difference moves.
[612] Gross needs more money in the account. Net needs less. Now the systems. Start with America. Two systems for dollars.
[620] Fedwire, run by the Federal Reserve. Real-time gross. Each payment final the moment it's done.
[627] CHIPS, the Clearing House Interbank Payments System, run by The Clearing House, a private body, in New York. It matches and offsets payments, so it needs far less money. The net type.
[639] Plenty of notes say CHIPS belongs to the Federal Reserve. It doesn't. Keep this clean pair in mind: Fed runs Fedwire, CHIPS is private net.
[649] In Britain, CHAPS, the Clearing House Automated Payment System, run by the Bank of England, sterling and gross. In Europe, T two, the euro payment system, run by the Eurosystem, which is the European Central Bank with the euro countries' central banks. It replaced the older TARGET two in March twenty twenty-three. Euro and gross.
[672] One older name still turns up from legacy textbooks: RTGS plus, Germany's former hybrid euro real-time gross settlement system run by the Deutsche Bundesbank before Europe moved to TARGET two and then to today's live platform, T two, in March twenty twenty-three.
[690] Look at those four foreign systems on the board for a moment. Fedwire, the Fed, gross. CHIPS, private, net. CHAPS, the Bank of England, gross. T two, the Eurosystem, gross. Which one of the four is private and net?
[711] CHIPS. Good. Now let's come home to India's own systems.
[716] First, RTGS, Real Time Gross Settlement, run by RBI. Each payment settles on its own, at once. Open twenty-four by seven since December twenty twenty. Minimum two lakh rupees, no maximum.
[730] NEFT, National Electronic Funds Transfer, also run by RBI. It settles in half-hourly batches, round the clock, with no minimum amount.
[740] And the messages for both travel on SFMS, the Structured Financial Messaging System, India's own messaging system, a little like a home-grown SWIFT.
[750] Now a detail people often mix up. Who built RTGS? IDRBT, the Institute for Development and Research in Banking Technology, set up by RBI in Hyderabad. It also built SFMS and the banks' private network, called INFINET, the Indian Financial Network. RTGS went live in March twenty-oh-four. Yet RBI owns and runs it.
[774] So on the India side of the board, RBI runs both RTGS and NEFT, SFMS carries their messages, and IDRBT only built them.
[786] Payment-system traps are usually one-word swaps inside a statement, calling CHAPS a net system, tying CHIPS to the Federal Reserve, or slipping day-end net settlement into an RTGS statement.
[799] One RTGS rule to keep clear. The receiving bank must credit the customer within thirty minutes. If it can't, it returns the money within one hour.
[808] If it's late, it pays compensation at repo rate plus two percent. Automatically. The customer doesn't have to ask.
[816] Let's test all four pipes. First, which American system is run by the Federal Reserve?
[826] Fedwire. Second, a customer wants to send one lakh rupees by RTGS. Can he?
[836] No. RTGS starts at two lakh, so he uses NEFT.
[840] Third, who developed RTGS, RBI or IDRBT?
[850] IDRBT developed it, and RBI runs it. Fourth, does SWIFT settle the payment?
[860] No. It only carries the message.
[862] Keep that split sharp on the board. SWIFT sends the letter, never the cash, while the money settles in the accounts and the payment systems.
## Chapter 3 · Time, rules and rupee trade
[872] Now connect the dots back to our opening question. We know where the dollar sits and how it moves. So why does the TT rate beat the bill rate?
[885] Look straight at the Nostro on the board. With a TT, the dollars land in the Nostro today, and the bank pays the rupees today. Nothing waits.
[894] With a bill bought, the bank pays the rupees today. But the dollars reach the Nostro weeks later. The bank's rupees are out, and its dollars aren't in yet.
[904] So the bill rate carries a wider margin for the risk and work of paying first, and the waiting days are charged as interest separately. One short line locks that in: the bank pays first, so the bill rate is wider. That answers our question from the last class.
[920] Because time in the Nostro costs money, RBI pushes banks to pass inward money on quickly. Under its rules on inward payments, in force since October twenty twenty-six, a bank must inform the customer as soon as the payment message arrives. If it comes after hours, at the start of the next business day.
[940] It must reconcile the Nostro often, which means matching its mirror account, its own copy, with the foreign bank's statement: normally at least once an hour, not just at the end of the day.
[951] And it should try to credit money received in forex market hours the same business day. After hours, the next business day.
[959] For export bills on collection, FEDAI, the dealers' association that frames the forex rules, has the same aim, and an outer limit: credit the exporter within two working days of the Nostro credit. If the bank is late, it pays the exporter interest at its lowest export-credit rate, and makes good any exchange loss, as its own policy sets out.
[984] Now let's work a short branch case together, filtering out distractor figures as you would in the exam. Stop the video here if you'd like to press the keys yourself. Mr. Rao's brother sends forty thousand US dollars from abroad, and the credit has already hit your bank's New York Nostro during forex market hours. The interbank US dollar to rupee spot quote is eighty-four point two zero zero zero buying, eighty-four point two four zero zero selling. Your bank's TT buying margin is zero point one zero percent, and its bill buying margin is zero point two zero percent.
[1022] Step one. Think aloud with me here. Which exchange rate applies, and which interbank base quote do we start from?
[1034] Let's trace it. The dollars are already sitting in our Nostro, no waiting, and the bank is buying them from Mr. Rao. So the TT buying rate applies. We start from the lower buying quote, eighty-four point two zero zero zero, and ignore both the selling quote and the bill buying margin, which are planted distractors.
[1055] Step two. Work through these three figures one by one: first the zero point one zero percent margin on eighty-four point two zero zero zero, then the net TT buying rate to four decimal places, and then Mr. Rao's rupee payout for forty thousand dollars. On your basic calculator, eighty-four point two zero zero zero less zero point one zero percent is times zero point nine nine nine, rather than pressing the percent key. Pause the video here while you press the keys.
[1100] Let's check your screen. Zero point one zero percent is times zero point zero zero one: eighty-four point two zero zero zero times zero point zero zero one gives a margin of zero point zero eight four two. And eighty-four point two zero zero zero times zero point nine nine nine equals eighty-four point one one five eight, the net TT buying rate. Now multiply forty thousand by eighty-four point one one five eight, equals thirty-three lakh sixty-four thousand six hundred thirty-two rupees.
[1135] Step three, connect the RTGS rule on the board. Your branch sends those thirty-three lakh sixty-four thousand six hundred thirty-two rupees to Mr. Rao's account at another bank via RTGS, eligible because it's well above the two lakh rupee minimum. Suppose the receiving bank fails to credit him within thirty minutes or return the funds within one hour, and delays the credit by three days when the illustrative repo rate given in the case is six percent. Using a three hundred sixty-five day year, what automatic delay compensation must the receiving bank pay? Take the time you need on the calculator, and pause me if it helps.
[1189] First find the compensation rate: repo rate plus two percent gives six plus two, which is eight percent per annum. On your calculator, eight percent is times zero point zero eight: type three three six four six three two, times zero point zero eight, times three, divided by three six five, equals two thousand two hundred twelve rupees and thirty-six paise, credited automatically without Mr. Rao asking.
[1219] That inward-remittance rule has come up in past exams, in June twenty twenty-five. Notice the direction: the bank buys, so start from the lower buying quote and take the margin off.
[1231] That covers the speed rule for dollars. Now a fresh angle. There's one more way to cut both the waiting and the dollar risk: trade in rupees instead. For that there's a special account, the Special Rupee Vostro Account, SRVA.
[1248] A foreign bank opens this special rupee account with an authorised bank in India, meaning a bank RBI allows to deal in foreign exchange. An Indian bank's own branch abroad can open one too, with its own bank back home. Exports and imports are then paid in rupees through it. It's kept apart from any ordinary rupee Vostro. An ordinary Vostro is a correspondent's everyday rupee account. The SRVA was made for trade in rupees under RBI's special arrangement, and it's kept separate so those payments can be tracked.
[1283] Why does it matter? The Indian trader can invoice in rupees, so his exchange-rate risk is reduced. And the rules are light: no RBI approval is needed to open one now. The balance can be sent back abroad freely, used for any permitted current or capital account deal, or invested in Indian government and corporate debt.
[1304] And the Indian bank may open an extra current account for an exporter or importer, only for these rupee trade settlements.
[1312] Now compare the ordinary rupee Vostro. A bank opens an ordinary one for its foreign correspondent without RBI approval. There are two exceptions. Branches of Pakistani banks outside Pakistan need RBI's specific approval.
[1326] And so does a rupee Vostro for an Exchange House, a remittance firm abroad that sends workers' money home.
[1334] And your bank's own Nostro accounts abroad need no RBI approval either. The regulations already allow them, and the bank's Board policy governs them.
[1343] Alongside SRVA for rupee trade, there is a regional clearing mechanism to know: the Asian Clearing Union, or ACU, set up in nineteen seventy-four and headquartered in Tehran to settle regional trade payments among member central banks.
[1360] Its nine member countries are Bangladesh, Bhutan, India, Iran, Maldives, Myanmar, Nepal, Pakistan, and Sri Lanka.
[1369] ACU membership came up in June twenty twenty-three as a which country is not a member question. Watch out for Iran: it's easy to leave it out if you think only of South Asia, yet Iran is a member, and the head office is in Tehran. Non-members used as distractors include Afghanistan, China, or Singapore.
[1390] Two quick desk checks before the final round. First, an inward payment message arrives at eight at night, after the bank's hours. When must the bank inform the customer?
[1405] At the start of the next business day. Second, can a bank convert its old rupee Vostro account into an SRVA?
[1417] No. An SRVA is a separate arrangement made for trade in rupees. An old Vostro can't be turned into one, a new SRVA is opened.
## Close
[1428] Final stretch, eight past-exam style questions in mixed forms. Pause the video whenever you want a few extra seconds. First, Bank X in Delhi keeps a yen account with Bank Y in Tokyo. Bank Y writes about it. What does Bank Y call it?
[1449] Vostro. Second, a sterling payment between two banks in London settles one by one, in real time. Which system?
[1461] CHAPS. Third, who approves a new correspondent relationship first?
[1470] Senior management. The Board, after.
[1475] Fourth, a bank in Frankfurt opens a rupee account with your branch in Mumbai. Your head office also keeps a euro account with that Frankfurt bank, and keeps a copy of it in its own books in Mumbai. Name both accounts.
[1494] The Frankfurt bank's rupee account with you is a Vostro. Your own copy of your euro Nostro is the mirror account.
[1502] Fifth, a statement check on MT seven hundred. Statement one, the issuing bank sends it to the advising bank to carry a letter of credit. Statement two, it is also used to amend that credit. Statement three, SWIFT debits the issuing bank's Nostro when it is sent. Which statements are correct?
[1527] Only statement one. An amendment goes as MT seven-oh-seven, and SWIFT sends the letter, never the cash.
[1535] Sixth, watch the word not. Which of these is not a member of the Asian Clearing Union: Iran, Myanmar, Maldives, or Thailand?
[1551] Thailand. Iran, Myanmar and Maldives are all among its nine members.
[1557] Seventh, older questions name RTGS plus, a German euro settlement system. Which platform runs euro real-time gross settlement today?
[1571] T two, run by the Eurosystem. It replaced TARGET two in March twenty twenty-three.
[1578] Eighth, typed answer, no options. Work it on your own first; the pause button is yours. The interbank screen shows eighty-five point zero zero, eighty-five point zero four, and the TT buying margin is point one zero percent. What is the TT buying rate, to four decimals?
[1609] Eighty-four point nine one five zero. Start from the bank's buying quote, eighty-five, and take off point one zero percent by multiplying by point nine nine nine.
[1620] Let's read the whole board back together before we close. Say each part before I do. First, the three account names and the hook?
[1639] Nostro, Vostro, Loro. Whose account, whose mouth: ours, yours, theirs. Next, what carries the message, and where does the money settle?
[1660] SWIFT sends the letter, never the cash. The money settles in the accounts and the payment systems: Fedwire, CHIPS, CHAPS, T two, RTGS, NEFT. And why does TT beat the bill rate?
[1685] The bank pays first, so the bill rate is wider, and the waiting days are charged as interest. Plus the speed rules: tell the customer at once, reconcile at least once an hour, and SRVA for trade in rupees.
[1700] So the next time a father folds his remittance receipt and wonders if his dollar notes are flying abroad tonight, you know the real story: the dollars stayed in New York, SWIFT sent the instruction, and the Nostro balance moved.
[1714] Before the next class, sketch three banks on a page and label every account between them, from every side.
[1721] Next class we step back to the forex counter for full rate calculations across TT, bill buying and bill selling. Which one of those three do you think trips officers up most?
[1736] Good work staying with every pipe today. Close the notebook, take a breather, and we'll pick up the thread next time.
[1744] Until then, this has been OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
