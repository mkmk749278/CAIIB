# Write the notes of one class: CAIIB Bank Financial Management · class A16b: FEMA Sections, ODI vs OPI, NRI Loans and Travel Forex Limits · 2027-01-01 20:23 IST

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
"id": "A16b", "video" and "rule" exactly as: {"video": "_j3GCexpCqg", "rule": "Rules as at 31 December 2026"}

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
[0] Mrs Lakshmi's son Karthik calls from the US with two bigger plans: owning a stake in a start-up there, and borrowing rupees from his mother. Today it is money that owns things abroad, plus the travel counter rules.
[15] First, last class's homework. Six lakh for fees in May, then an eight lakh gift in August. TCS on the gift?
[28] Eighty thousand rupees. The total reaches fourteen lakh; four lakh is above the line, all in the gift, at twenty per cent.
[37] And from two classes back. EXIM Bank takes deposits, but only for at least how long?
[46] Twelve months. Good. Now, put Karthik's two plans from the US on the board.
[51] One: he and a friend are starting a software company there. He wants his mother to put money in, for a twenty per cent stake.
[59] Two: he wants to borrow five lakh rupees from her, for his rent there. Some say both are fine. Others: a loan abroad? Never.
[71] Keep your answer. By the end, you'll settle both plans, and the travel rules exams ask, like notes for Iraq.
## Chapter 1 · The law behind the counter
[78] LRS stands on a few sections of FEMA, the foreign exchange law. First, the starting rule.
[85] Section four: a resident may not hold foreign exchange, foreign securities or property abroad, unless the Act allows it.
[93] So the ban comes first, and LRS is a door through it. Which section opens the capital door?
[103] Section six. Capital deals only as permitted: RBI sets the debt ones, the Government the rest, like shares.
[111] Now the counter. Section ten, sub-section five. Ten-five: before any forex deal, the bank takes her declaration that it breaks no rule.
[122] Then ten-six. She buys dollars for his fees, but spends them on lottery tickets there. What has she done?
[132] Broken the law. Ten-six covers three things: not using it as declared, using it for a barred purpose, or not surrendering it in time.
[141] Surrendering means selling unused foreign exchange back to a bank or money changer. And switching to another permitted purpose? RBI allows that.
[150] Who disciplines the banks? Section eleven: RBI directs them, and can fine a bank up to ten thousand rupees, plus two thousand a day.
[159] Anyone at all? Section thirteen: up to three times the sum, or two lakh if it can't be counted. Plus five thousand a day, ongoing.
[168] A FEMA breach means jail? Mostly not. It's a money penalty, set by an officer who hears the case.
[175] Prison comes only in two cases: assets kept abroad against section four, above a set value; or a penalty left unpaid.
[184] And section fifteen: she can apply to compound, that is, settle by paying. It's decided within one hundred and eighty days.
[192] Sections, tested. One. Which section makes her sign a declaration before the deal?
[201] Ten-five. Two, dollars never used. She bought dollars for a trip, never went, and never sold them back. Which section?
[213] Ten-six: not surrendered. Hold this one line: four bans, six permits, ten declares, thirteen fines.
## Chapter 2 · Owning abroad, and lending to family
[222] Now the capital uses. Shares abroad aren't debt. So who writes their rules, RBI or the Government?
[233] The Government. Now, what can Mrs Lakshmi own abroad under LRS? Guess how many routes.
[243] Four. An account with a bank abroad. Property abroad. Investments abroad. And a loan to a relative who lives abroad.
[250] Why are all four capital account? Because each one creates or changes something she owns, or is owed, outside India. That is FEMA's test.
[261] All four share her one jar of two lakh fifty thousand dollars. And no bank credit for any of them.
[267] Compare the current side. Medical treatment and studies can go above two lakh fifty thousand dollars on an estimate, emigration on what the country prescribes. A capital use like ODI never can.
[280] July twenty twenty-four asked both: whether buying a foreign company's shares is capital account, and whether a bank can lend for it.
[288] The trap options: a bank loan for investment abroad, or the old joint-venture wording where the twenty twenty-two rules say ODI.
[297] Investments come in two kinds. Portfolio: a few shares of a listed US company. That's Overseas Portfolio Investment, OPI.
[306] Direct: a real stake in a business. Overseas Direct Investment, ODI.
[312] The line: unlisted shares, or ten per cent or more of a listed company, or any stake with control. That's ODI.
[320] Karthik's start-up: twenty per cent, unlisted. Which kind?
[328] ODI. Can an individual do that? Yes, if the company is an operating business, not in financial services. Write one clean rule beside it: unlisted, or ten per cent of a listed company, or control, means ODI; and an individual invests only in an operating, non-financial company.
[348] Can LRS fund a property business abroad?
[354] No. Owning a flat abroad, yes. A stake in a real-estate trading business, no. And no gambling business either.
[362] A software start-up qualifies. One more start-up rule: her own money, not borrowed. And she can't lend to the company.
[370] Before the first remittance, her bank registers the foreign company and gets it a Unique Identification Number, the UIN.
[378] Then proof of her shares within six months. She can sell only after a year; the money comes home within ninety days.
[385] And a yearly performance report, by thirty-first December. For an unlisted stake below ten per cent without control, no yearly performance report is needed.
[399] Now Karthik's second plan. He has gone abroad to study, so for FEMA he's a non-resident. Can she lend him rupees?
[410] Yes, under LRS. Interest-free, for at least one year, paid into his NRO account: his rupee account in India as a non-resident.
[420] Some say "for at most one year". No: one year is the minimum.
[424] Where can he spend it? Only in India: his own needs, or his business here. It can't be sent abroad.
[432] One more door. GIFT City has India's International Financial Services Centre, the IFSC. LRS money can go there, just as abroad.
[441] Older books say idle money there must come back in fifteen days. That rule went in twenty twenty-three. Now it's one hundred and eighty days.
[451] Investing abroad, tested. One. Ten per cent of a listed foreign company: OPI or ODI?
[461] ODI. Two, Karthik again. His five lakh loan, to pay his rent in the US. Allowed?
[471] No. The loan is used only in India. His rent can go as an ordinary remittance for his studies or upkeep instead.
[479] Hold the shape of it: four capital uses, one jar, no bank credit.
## Chapter 3 · Reporting, and money outside L-R-S
[484] Next, how banks keep count. The rupee loan to an NRI relative: the minimum period?
[494] One year. Now a puzzle. She sends money through two banks. How does the second bank know what the first sent?
[505] Daily reporting. Every bank uploads each LRS remittance to RBI by close of the next working day. Nothing that day? A nil report.
[514] The return goes on RBI's Centralised Information Management System, CIMS. And from the first of January twenty twenty-six, Category-two dealers and money changers file it directly too, so each of them can see a customer's PAN-wise total before the next remittance. Say it in one short line: daily on CIMS by next working day, nil if none.
[537] Old answers to know. The monthly LRS return ended in September twenty twenty-four. July twenty twenty-four recalls answer XBRL, an older reporting format, for the platform. Today it is the daily return on CIMS.
[552] Why daily? The limit is per person across all banks. Only one central record, by PAN, keeps the jar honest.
[561] Now, money outside LRS. Karthik's father goes to a conference in Boston, and his employer pays. Whose jar?
[571] Nobody's. Employer-paid business travel is the employer's own payment: no limit, once the bank sees it's genuine.
[578] Companies, firms and trusts have no LRS of their own. For LRS-type purposes, they get the same two lakh fifty thousand cap.
[588] Most of their other payments have no limit. A few need RBI above set lines, like a donation for a university chair.
[596] The line: one per cent of three years' forex earnings, or five million dollars, whichever is less.
[603] And remittance apps. Since May twenty twenty-six, a bank can tie up with a non-bank app without RBI's approval.
[611] But the bank stays responsible. The app shows the rate and charges, and her money never passes through the app's account.
[618] Who else sells forex? Category-two dealers, with a smaller licence than a bank: most payments not linked to trade, but no gifts or donations.
[628] Reporting, tested. One. When does a bank report its LRS remittances?
[637] Next working day; nil if none. Two, two banks, one person. Bank A sent two lakh dollars for her this year. How much can bank B send?
[652] Fifty thousand dollars: bank B sees her total. That's why every bank reports every day: one jar per person.
## Chapter 4 · At the travel counter
[660] Last, cash and notes for travel. A remittance app makes a mistake. Who answers for it, the app or the bank?
[672] The bank. Now another trip, his own: Karthik's father flies out to see him. How much can he carry in notes?
[683] Up to three thousand dollars in notes per trip. The rest on a forex card, traveller's cheques or a remittance.
[690] Three exceptions. Iraq or Libya: up to five thousand. Iran, Russia and the former Soviet states, the CIS: the whole amount, in notes.
[701] And Haj or Umrah pilgrims: either the full entitlement in cash, or up to the cash limit the Haj Committee of India sets.
[709] These limits are asked often: Iraq, Libya and Haj in December twenty twenty-four, Russia in July twenty twenty-four.
[717] How can he pay? Cash only below fifty thousand rupees for the whole trip. Fifty thousand or more: cheque, transfer, draft or card.
[726] Up to fifty thousand in cash? Up to, or below? One word, one mark.
[735] Below. Fifty thousand itself can't be cash.
[738] Try it. He buys five hundred and ninety dollars at eighty-four point six zero rupees. Can he pay cash? Press it through yourself first, and pause me if you're mid-way.
[758] Five-nine-zero times eighty-four point six: forty-nine thousand, nine hundred and fourteen rupees. Below fifty thousand: cash is fine.
[767] Your turn. Next day, same trip, he buys three hundred dollars more. Cash again?
[783] No. Eight hundred and ninety dollars for the trip: seventy-five thousand, two hundred and ninety-four rupees.
[790] The limit counts the whole trip, not each purchase. Splitting it to stay below is what auditors look for.
[796] He comes home with two thousand six hundred dollars in notes, and some coins. What must he do?
[806] He may keep up to two thousand dollars in notes and traveller's cheques, for his next trip. Coins, any amount.
[812] The other six hundred he must surrender, that is, sell to a bank or money changer, within one hundred and eighty days of coming home. He may take rupee cash for it, since it is not above one thousand dollars; above that, only by cheque, draft or transfer.
[820] Older books say ninety days for notes. Today that's only for firms and companies. For an individual: one hundred and eighty.
[828] June twenty twenty-six asked this one hundred and eighty days again. Watch two things: add the notes and traveller's cheques together before you take off the two thousand, and ignore the old ninety days among the options.
[841] Notes and cash, tested. One. Notes for a trip to Dubai: at most?
[850] Three thousand dollars. Two, the leftover notes. A year later he still holds fifteen hundred dollars in notes. Must he surrender them?
[861] No: within the two thousand he may keep. Keep this line with you: three thousand out, below fifty thousand in cash, two thousand kept, one-eighty to surrender.
## Close
[872] Back to our opening. The start-up stake, and the loan for his rent. Both fine?
[882] The stake, yes: ODI in an operating software company, from her own money, inside her jar. The loan, yes, but not for rent abroad.
[892] Now a full branch case, built the way today's paper builds it.
[896] October twenty twenty-six, South Bank's forex counter. Mr Rajesh, a resident, sent eighty-five thousand dollars in May for his daughter's university fees. In July he lent his NRI brother thirty-four lakh rupees, when the dollar was eighty-five rupees.
[913] Today he wants to put seventy thousand dollars into an unlisted software company in Singapore, and buy six thousand five hundred dollars for a self-funded business trip to Baghdad, Iraq, paid from his own pocket, as much as possible in notes.
[928] Step one. Pause the video to add all four figures: after both new deals, how much of his jar is left?
[946] First the loan in dollars: thirty-four lakh divided by eighty-five, forty thousand. Used so far: eighty-five thousand plus forty thousand, one lakh twenty-five thousand. Add seventy thousand and six thousand five hundred: two lakh one thousand five hundred. Left: forty-eight thousand five hundred dollars.
[966] The Singapore stake is ODI in an operating, non-financial company: fine from his own money, with a UIN before the remittance, and no bank credit.
[977] Step two. Of the six thousand five hundred for Baghdad, how much can you give in notes? And can he pay you in cash for any part of it? Run the keys once on your own; I can wait if you pause.
[998] Iraq allows five thousand in notes, so one thousand five hundred goes on a forex card or traveller's cheques. The whole trip's forex is six thousand five hundred times eighty-five, five lakh fifty-two thousand five hundred rupees: fifty thousand or more for one journey, so no cash at all, not even for a part. A cheque, transfer, draft or his own card.
[1021] Step three. He comes back with two thousand nine hundred dollars in notes, four hundred and fifty in traveller's cheques, and twenty in coins. What must he surrender, and how do you pay him when he sells it?
[1043] Notes plus cheques: three thousand three hundred and fifty. He keeps two thousand and all the coins, and surrenders one thousand three hundred and fifty within one hundred and eighty days.
[1054] One thousand three hundred and fifty is above the thousand-dollar line, so no rupee cash. Pay by account-payee cheque, draft or transfer.
[1068] Before we rebuild the map, a past-exam round of five.
[1071] One, a direct fact. A resident lends his NRI sister five lakh rupees under LRS. What interest may he charge, and what is the shortest maturity?
[1087] None: it must be interest-free, for at least one year, paid into her NRO account.
[1093] Two, a statement check. One: buying a foreign company's shares is capital account. Two: a resident can take a bank loan for ODI under LRS. Three: medical treatment abroad can go above two lakh fifty thousand dollars on a hospital estimate. Which hold true?
[1116] One and three. No bank credit for capital uses.
[1120] Three, spot the exception. Which traveller is not held to three thousand dollars in notes: a tourist to London, a visitor to Tokyo, a consultant flying to Moscow, or a family going to Singapore?
[1138] The consultant to Moscow. Russia, Iran and the CIS states may get the whole amount in notes.
[1145] Four. A pilgrim going for Haj: how much foreign currency may he carry in cash?
[1154] Either the full entitlement in cash, or up to the cash limit the Haj Committee of India sets.
[1160] Five. Where and how often do banks report LRS deals today: monthly on XBRL, monthly on CIMS, or daily on CIMS?
[1174] Daily on CIMS, by the close of the next working day, with a nil report if none.
[1180] Now say the four parts back to me from memory. First: FEMA sections?
[1190] Four bans, six permits, ten-five declares, ten-six catches misuse, eleven fines banks, thirteen fines anyone, fifteen settles. Second: capital uses?
[1206] Account, property, ODI or OPI, a loan to a relative; one jar, no credit; ODI only in operating, non-financial companies. Third: reporting?
[1222] Daily on CIMS by next working day, nil if none; employer travel and most company payments sit outside LRS. Fourth: travel forex?
[1237] Three thousand dollars in notes, five for Iraq and Libya; cash below fifty thousand; keep two thousand; surrender the rest in one-eighty days.
[1247] Homework. This year: sixty thousand dollars for fees, forty thousand into the start-up, and a loan worth fifty thousand dollars. Work out how much is left in her jar.
[1258] Next class, people who live abroad, and the four accounts they can hold in India.
[1263] That's the rest of the remittance story. Rest your eyes now; next on OfficerOS, money coming home from NRIs.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
