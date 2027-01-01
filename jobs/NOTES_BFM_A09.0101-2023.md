# Write the notes of one class: CAIIB Bank Financial Management · class A09: UCP 600 Articles That Get Asked, Five Banking Days, 21 Days, Holidays · 2027-01-01 20:23 IST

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
"id": "A09", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Picture an exporter standing at your trade desk on a Tuesday morning with a full set of shipping documents, and an LC that expired two days earlier on Sunday.
[10] Last class, our Tiruppur exporter secured a confirmed LC from her Hamburg buyer. She has shipped, and now she brings her documents to the counter.
[19] Why it matters: LCs are asked almost every cycle, and recent papers repeatedly test how many days a bank or exporter gets.
[28] Here's her week on the board. The LC expires on a Sunday, and Monday is a bank holiday. Does she get more time?
[40] One officer says a holiday always gives her more time; another says expiry is expiry. Who is right?
[52] It depends on why the bank is shut. By the end of the class, you'll answer it, and name the article.
## Chapter 1 · The rule book
[58] Start where last class ended. Banks deal in goods, or in documents?
[66] Documents. And the rule book for those documents is UCP six hundred, Uniform Customs and Practice for Documentary Credits, from the ICC in Paris.
[76] That rule sits in Article five of UCP six hundred: banks deal with documents, and not with goods, services, or performance. Even if the buyer later finds the goods defective, the bank must still pay when the documents comply.
[90] Once written into the credit, UCP six hundred binds every party unless the credit expressly modifies or excludes a rule.
[99] It sounds like a law. It isn't. It applies only when the LC itself says it is subject to UCP six hundred.
[106] How many articles? Thirty-nine. The one before it, UCP five hundred, had forty-nine.
[112] You don't need all thirty-nine. Think of them as seven shelves.
[116] One to five, the basics. Six to thirteen, how a credit works: promises, amendments, reimbursement.
[123] Fourteen to sixteen, checking. Seventeen to twenty-eight, documents. Twenty-nine to thirty-three, dates and tolerances.
[131] Thirty-four to thirty-seven, what banks aren't liable for. Thirty-eight and thirty-nine, transfer.
[141] One quick example from that liability shelf. A bank that passes instructions to another bank isn't liable if that bank fails to act, even when it chose it. That's Article thirty-seven.
[152] Right beside that sits Article thirty-four: banks assume no liability for the form, sufficiency, accuracy, genuineness, falsification, or legal effect of any document. A checker inspects documents on their face, not the truth behind them. So if a forged inspection certificate looks regular on its face, the bank that paid in good faith is protected.
[175] Today we live on three shelves: checking, documents, dates. Plus reimbursement.
[181] Settle the rule book first. One. UCP six hundred, how many articles?
[189] Thirty-nine. Two, the one that surprises people. An LC doesn't mention UCP at all. Does UCP six hundred still apply?
[202] No. It must be written into the credit. Think of UCP as a rule book the LC chooses.
## Chapter 2 · The checking clock
[208] Now the checking itself. Which shelf holds it?
[215] Fourteen to sixteen. Handing the documents to a bank under the LC is called presentation.
[221] Which banks check them? Think it through.
[228] The nominated bank, where she presents, acting on its nomination. Then the confirming bank, and the issuing bank.
[236] They check the documents alone, on their face. Never the goods.
[240] What are they checking against? A complying presentation. That means the LC's terms, the UCP articles, and standard banking practice.
[250] Last class I asked: how many days does each bank get? Five calendar days, or five banking days?
[260] Five banking days, following the day of presentation. Write one clean rule beside it: five banking days, one single notice. A banking day is a day the bank is normally open. Say hers shuts on weekends.
[274] Documents arrive Thursday. Friday is day one. Monday two, Tuesday three, Wednesday four, Thursday five.
[283] A different branch, a different week: watch the clock on closing time too. Under Article thirty-three, a bank has no obligation to accept documents outside its banking hours. If a branch works nine to five and documents arrive at half past five on Monday the second of September, the bank may treat them as presented on the next banking day, Tuesday the third. Assuming only Sundays are holidays, day one is Wednesday the fourth, day two Thursday the fifth, day three Friday the sixth, day four Saturday the seventh, skip Sunday the eighth, and day five ends on Monday the ninth.
[320] Two classic traps here: students count five calendar days instead of five banking days, or start the count on Monday even when documents arrived after closing hours.
[330] And if the LC expires inside those five days? The bank still gets all five. Expiry doesn't shorten the clock.
[338] UCP five hundred said a reasonable time, up to seven banking days. Six hundred made it a firm five.
[346] What does the checker look for? Not identical words. Data must not conflict, within a document, between documents, or with the credit.
[355] Say the LC says goods must be new, but asks for no document to prove it. The checker ignores that line.
[362] And a document may be dated before the LC was issued. Never after it is presented.
[370] A problem the checker finds is a discrepancy. Then the bank may refuse. But it sends one notice: every discrepancy, and what it does with the documents.
[381] Discrepant documents, waiver, and notice all live in Article sixteen, and the five-banking-day limit to send that single refusal notice is Article sixteen sub-article d. Article sixteen and Article sixteen sub-article d came up repeatedly in July twenty twenty-four.
[400] The issuing bank may ask its buyer to waive, that is, accept the discrepancy anyway. That doesn't stop the clock.
[408] A bank that misses the notice, or the five days, loses the right to refuse. The rules say it is precluded.
[414] What if a negotiating bank pays against discrepant documents anyway? It carries the risk if the issuing bank refuses. So in practice it pays under reserve, or against the exporter's indemnity: if the documents are refused, the branch takes the money back from the exporter.
[432] Her bank finds the documents complying, pays her, and posts them to Hamburg. The courier loses them. Must Hamburg still pay?
[444] Yes. Found complying and sent on, they must be paid for, even if lost on the way. That's Article thirty-five.
[452] The clock, tested. One. Five calendar days, or banking?
[460] Banking. Two, a second thought. The refusal notice lists two discrepancies. Next day the bank finds a third. Can it add it?
[473] No. Back to that one line: five banking days, one single notice.
## Chapter 3 · Three documents
[478] Now the third leg. A complying presentation: LC terms, UCP articles, and what else?
[488] Standard banking practice. Its book is ISBP, International Standard Banking Practice. People treat it as a second rule book. It isn't.
[498] It's how checkers apply UCP six hundred. The syllabus calls it ISBP seven forty-five; that's the name you'll see in the exam. The current edition is eight twenty-one, from twenty twenty-three.
[510] Exams frame that contrast directly: UCP six hundred articles such as Article fourteen are binding rules once incorporated unless expressly excluded, while ISBP seven forty-five, and the current eight twenty-one, is guidance on how bankers apply them.
[527] Now the three main documents. First, the invoice. Quick check: must the exporter sign it?
[537] No. Issued by the beneficiary, to the applicant, in the credit's currency. It needn't be signed. Its goods description must correspond with the credit's.
[546] On the other documents, general terms are fine. An invoice above the credit amount? A bank may accept it, but pays no more than the credit.
[555] Second, the bill of lading. Signed by the carrier, the ship's master, or an agent for either. Shipped on board a named vessel. And the full set of originals.
[566] The date on which it was issued and the day the goods went on board may differ. If there is an on-board date, that is the shipment date. Now, the bill of lading says two cartons torn. Can it still be clean?
[577] No. Clean means no note of damaged goods or packing. The word "clean" needn't appear. Goods carried on deck, out in the open: not acceptable.
[589] Third, insurance. It must come from an insurance company or an underwriter, a person who takes the risk, or their agents.
[597] So a broker signing only as broker fails. A broker signing as the insurer's agent is fine. And a cover note, a temporary promise of cover, is never accepted.
[609] Dated no later than shipment, unless it shows cover from the shipment date. Quick check: if the credit names no cover amount, what is the minimum?
[622] At least a hundred and ten per cent of the CIF or CIP value of the goods.
[627] Two from the document desk. One. Is ISBP a rule?
[636] No, practice. Two, read the dates closely. The insurance is dated a day after shipment, but says cover starts from shipment. Accept?
[649] Yes. Cover started in time. The way to study this: each document has a few checks; learn those, not the whole book.
## Chapter 4 · The date calendar
[658] Deadlines next. Insurance from a broker, signing only as broker?
[666] Not accepted. Now three dates rule every presentation. The latest shipment date, the expiry date, and twenty-one days after shipment.
[676] The twenty-one days count when the credit asks for an original transport document, like a bill of lading, and sets no period of its own. Calendar days, not banking days. Say it in one short line: twenty-one calendar days, earlier limit wins.
[692] Her bill of lading shows shipped on board Thursday, the fourth of March. Expiry is Sunday the twenty-eighth. What's her last day?
[705] Thursday the twenty-fifth. Four plus twenty-one, before the expiry.
[710] Only the expiry date matters? No. Two limits; the earlier one wins. Documents presented too late are called stale.
[719] She ships on the eleventh. Eleven plus twenty-one is thirty-two. March has thirty-one days, so that's the first of April.
[727] Now expiry, the twenty-eighth, comes first. But it's a Sunday, and Monday the twenty-ninth is a bank holiday. Her bank is simply closed.
[736] For a closure like that, the expiry moves to the first banking day after: Tuesday the thirtieth. That's Article twenty-nine.
[745] So, our opening question. For a holiday, yes, she gets more time. But one date never moves: the latest shipment date.
[753] That pairing of twenty-one calendar days, five banking days, and the Article twenty-nine holiday extension showed up again in December twenty twenty-six. The twin traps are counting the twenty-one days as banking days, or trying to extend the latest shipment date when it falls on a holiday.
[771] A different story, on its own calendar. Her LC expires on Wednesday the seventeenth. A cyclone shuts her bank from Tuesday the sixteenth to Friday the nineteenth.
[781] The bank reopens on Monday the twenty-second. Can she present then?
[790] No. That's force majeure, Article thirty-six: events nobody can control, like storms, riots, wars or strikes. A credit that expires during the closure is not honoured afterwards.
[803] Her way out: an amendment of the expiry, agreed by the banks, and accepted by her.
[808] Put one line on the board now: holiday extends, twenty-nine; cyclone gives no extra day, thirty-six; shipment never moves.
[818] One more rule from the dates and tolerances shelf. About or approximately in an LC allows ten per cent either way, on whatever it refers to.
[827] Without it, a quantity may still vary five per cent, unless counted in units. Partial shipments are allowed, unless the LC says no.
[836] Count the days with me. One. Twenty-one days: calendar or banking?
[844] Calendar. Two, a tricky calendar. Expiry on Sunday, Monday a holiday, so it moves to Tuesday. But on Tuesday a strike shuts the bank. More days?
[859] No. Tuesday's closure is force majeure, Article thirty-six. A version of this calendar came up in June twenty twenty-five. So a holiday moves the date; force majeure doesn't.
[871] Now work a branch case in today's exam style. You sit on the confirming bank's side of the counter at an Indian branch. A Coimbatore garment exporter presents documents under a confirmed two hundred thousand US dollars CIF credit from a Frankfurt issuing bank. The credit is silent on the presentation period and silent on the insurance percentage. The bill of lading shows shipped on board Monday, the sixth of October twenty twenty-five. The credit expires Sunday, the twenty-sixth of October twenty twenty-five, and Monday, the twenty-seventh of October twenty twenty-five is a bank holiday. Your branch shuts on Saturdays and Sundays.
[910] Step one: find the exporter's last valid day to present documents. First derive the twenty-one-calendar-day limit from the sixth of October, compare it with the expiry date, and then check the holiday rule. Give it a few seconds; pause if it helps.
[934] The sixth of October plus twenty-one days is the twenty-seventh of October. Between expiry on the twenty-sixth of October and the twenty-one-day limit on the twenty-seventh of October, the earlier date is Sunday, the twenty-sixth of October. Sunday and Monday the twenty-seventh are ordinary closed days, not force majeure, so Article twenty-nine extends expiry to the first following banking day: Tuesday, the twenty-eighth of October twenty twenty-five.
[961] Step two: the insurance policy. The credit is silent on cover. What is the minimum insured amount in US dollars?
[977] Two hundred and twenty thousand US dollars: one hundred and ten per cent of the CIF value. Two hundred thousand, times, one point one, equals. That's Article twenty-eight; anything below it is a discrepancy.
[991] Step three: the exporter presents complying documents at two in the afternoon on Tuesday, the twenty-eighth of October twenty twenty-five. What is your branch's last day to examine them and send any refusal notice? Remember you are closed on Saturdays and Sundays. Stay on it a moment; stop me if you need longer.
[1021] Tuesday, the fourth of November twenty twenty-five. Counting five banking days following Tuesday the twenty-eighth: day one is Wednesday the twenty-ninth of October, day two Thursday the thirtieth of October, day three Friday the thirty-first of October, skip Saturday the first of November and Sunday the second of November, day four is Monday the third of November, and day five is Tuesday the fourth of November twenty twenty-five. And note: expiry on the twenty-eighth of October does not shorten your five-day checking clock.
## Chapter 5 · Getting the money back
[1057] Reimbursement last. Which date never moves?
[1064] The latest shipment date. Now, her Indian bank paid her under its confirmation, and needs its dollars back from Hamburg.
[1075] Hamburg says: claim from my dollar account in New York. Its own Nostro, as in our correspondent banking class.
[1082] That's a bank-to-bank reimbursement. Its rule book is Uniform Rules for Bank-to-Bank Reimbursements, URR seven twenty-five, from the ICC. It applies when the authorisation says so.
[1095] URR seven twenty-five appeared as a no-options question in December twenty twenty-three and returned in December twenty twenty-six. Watch the trap when there are no options to pick from: do not write a UCP number or an older publication number, because bank-to-bank reimbursements are governed by URR seven twenty-five.
[1116] Four words. The issuing bank, Hamburg. The claiming bank, her Indian bank. The reimbursing bank, New York. And the reimbursement authorisation.
[1127] The authorisation is Hamburg's instruction to New York: pay the claiming bank. It stands apart from the LC.
[1134] Quick check. Does New York check the documents?
[1141] It's tempting to say yes, yet it never gets them, and it ignores the credit, even if sent a copy. And no one certifies to it that they complied.
[1150] Must New York pay? Only if it gave its own promise, a reimbursement undertaking.
[1156] Take this rule with you: URR takes three banking days, never sees a document. It has up to three banking days after receiving the claim to process it. Its charges go to the issuing bank, unless agreed otherwise.
[1174] Two more. The authorisation carries no expiry date. And a claim for a future date may go in at most ten banking days early; earlier, New York may ignore it.
[1184] And if New York doesn't pay? Hamburg still owes her bank. That's Article thirteen of UCP.
[1191] Two on reimbursement. One. Who checks the documents: the reimbursing bank?
[1200] No. Two, numbers that look alike. Days to process a claim: three or five?
[1209] Three under URR. Five is the checking clock under UCP. Say that short rule back: URR takes three banking days, never sees a document.
[1219] Before we build the closing map, here is a six-question past-exam round, fresh numbers, mixed formats.
[1228] One, statement check. Consider three statements on bank protections under UCP six hundred. Statement one: banks examine documents on their face only. Statement two: under Article thirty-four, banks assume no liability for the genuineness or falsification of any document. Statement three: under Article thirty-seven, a bank that instructs another bank is liable if that second bank fails to act, whenever it chose that bank. Which statements are correct?
[1265] Statements one and two only: Statement three is false because Article thirty-seven protects the instructing bank even when it chose the other bank.
[1274] Two, pick the statement that is not true about refusal under Article sixteen. A: the bank sends a single notice. B: the notice must list every discrepancy. C: asking the buyer for a waiver pauses the five-banking-day clock. D: missing the five-day deadline precludes the bank from refusing.
[1302] C is not true: approaching the applicant for a waiver never pauses or extends the five banking days under Article sixteen.
[1310] Three, branch scenario. An exporter presents documents one day after the credit's expiry date, and the negotiating bank pays anyway without any safeguard. Who bears the risk if the issuing bank refuses, and how could the negotiating bank have protected itself?
[1333] The negotiating bank bears the risk; it should have negotiated under reserve so it could recover funds from the exporter upon refusal.
[1341] Four, no-options numerical. A credit on CIF terms for one hundred and fifty thousand US dollars says nothing about the insurance percentage. What is the minimum insurance cover in US dollars?
[1363] One hundred and sixty-five thousand US dollars: one hundred and ten per cent of one hundred and fifty thousand.
[1369] Five, no-options date count. A branch with working hours ten to four, closed only on Sundays, receives documents at four-thirty in the afternoon on Thursday, the sixth of November twenty twenty-five. Pause the video to count it out: what is the last banking day to send a refusal notice?
[1398] Thursday, the thirteenth of November twenty twenty-five: arrival after closing hours rolls presentation to Friday the seventh of November under Article thirty-three, and five banking days skipping Sunday the ninth of November are Saturday the eighth, Monday the tenth, Tuesday the eleventh, Wednesday the twelfth, and Thursday the thirteenth.
[1419] Six, no-options recall. Which ICC publication governs bank-to-bank reimbursements under a letter of credit, and how many banking days does the reimbursing bank have to process a claim?
[1437] URR seven twenty-five, and a maximum of three banking days following the day of receipt.
## Close
[1443] Now read the five shelves back off the board. First node: UCP six hundred's scope and key articles?
[1455] Thirty-nine articles, only if the LC says so. Second node: the checking clock?
[1465] Five banking days, one single notice, documents only. Third node: the documents?
[1475] Invoice, bill of lading, insurance; ISBP is practice. Fourth node: the dates?
[1485] Twenty-one calendar days, earlier limit wins; holiday extends, twenty-nine; cyclone gives no extra day, thirty-six; shipment never moves. Fifth node: URR seven twenty-five?
[1502] URR takes three banking days, never sees a document. That's the whole board.
[1508] Homework. Take this month's calendar. Pick a shipment date, and mark the last presentation day.
[1514] Next class, a full LC case in exam style, where the buyer asks the bank not to pay and we test whether he can stop it.
[1522] Good work counting every day on the calendar today. Keep those four hooks sharp, and we'll put them to work in the full case next time.
[1530] Bring your calendar; the full case is next on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
