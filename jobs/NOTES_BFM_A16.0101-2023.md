# Write the notes of one class: CAIIB Bank Financial Management · class A16: LRS and TCS, USD 2,50,000 Limit, Gifts, Education and Sums · 2027-01-01 20:23 IST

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
"id": "A16", "video" and "rule" exactly as: {"video": "muQA6Omb1vw", "rule": "Rules as at 31 December 2026"}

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
[0] Mrs Lakshmi, a teacher in Coimbatore, walks up to your forex counter wanting to send ten lakh rupees to the US for her son's fees, his rent, and a gift to his friend. Tonight money leaves India, and we stand at the counter that lets it go.
[16] First, last class's homework. The standard policy paid ninety per cent of a forty thousand dollar loss. Ten thousand came back. How much goes to ECGC?
[32] Nine thousand dollars. Recoveries are shared in the ratio of the loss: ninety-ten.
[38] And from two classes back. A bank's net funded exposure to a C-two country is above one per cent of its assets. Provision?
[50] One hundred per cent. Good. Today, no exporters. A family.
[55] Put Mrs Lakshmi's request on the board: her son studies in the US, and she wants to send ten lakh rupees.
[61] She wants to send ten lakh rupees: six for his fees, three for his rent, one as a gift for his friend's wedding.
[69] All ten lakh allowed, or not the gift since his friend isn't family? Keep your answer.
[79] LRS came up in every one of the last seven exams. The limit, the gift, the TCS chart. Worth every minute today.
## Chapter 1 · Current or capital: the first sorting
[88] FEMA, the foreign exchange law, sorts every payment abroad into two lanes. Current account, and capital account.
[95] Capital account: it changes a resident's assets or liabilities, contingent ones included, outside India, or a non-resident's in India. Like buying shares abroad.
[106] Or opening a bank account abroad. Both leave her owning something outside India.
[111] Current account: everything else. Fees, travel, medical bills, gifts, interest.
[118] One quick test: does it leave her owning or owing something abroad? Yes, capital. No, current.
[126] Your turn. Sort four quick ones into current or capital: her son's fees, shares of a US company, the gift to his friend, and an account in a US bank.
[143] Fees: current. Shares: capital. Gift: current. Bank account abroad: capital.
[149] Who rules each lane? Current account is free, except where the Central Government's rules say no. Capital account: only what the rules allow.
[159] Those rules have three lists, called schedules. Schedule one, schedule two, schedule three. Which one is the banned list?
[170] Schedule one. It's easy to think one means permitted. No: one is prohibited.
[177] On it: lottery winnings, lottery tickets, racing income, and call-back phone services.
[182] Also on it: banned magazines, football pools, sweepstakes, interest on Non-Resident Special Rupee, NRSR, accounts, dividends under dividend balancing, and some export commissions.
[194] In statement questions the examiner swaps the schedules. Schedule one bans; Schedule three is the list LRS works under.
[204] Schedule two needs a Government ministry's approval. Like sports prize money above a hundred thousand dollars.
[210] And schedule three is for individuals, within a yearly limit you'll meet shortly.
[215] Separately, the rules allow no foreign exchange at all for travel to Nepal or Bhutan.
[221] Sort these into lanes. One. Buying a flat in Dubai: current or capital?
[230] Capital: an asset abroad. Two, a banned one. Paying abroad for lottery tickets: which schedule?
[241] Schedule one: prohibited. Take this rule with you: one bans, two needs a ministry, three is for individuals.
## Chapter 2 · LRS: who, how much, what for
[249] Now the famous limit. First: is a gift to a friend abroad current or capital?
[259] Current. Now, the scheme itself. The Liberalised Remittance Scheme, LRS. How much can one person send in a year?
[271] Two lakh fifty thousand dollars per financial year, April to March. Per person, not per transaction.
[278] One jar for both lanes. Current and capital purposes share the same two lakh fifty thousand.
[284] So if she has already sent one lakh eighty thousand dollars this financial year, what's left? Two lakh fifty thousand minus one lakh eighty thousand: seventy thousand dollars.
[295] And it is per financial year, not per trip or per course. The jar fills again each April. Investment abroad under LRS sits in this same jar too.
[306] Who can use it? Resident individuals, minors too. For a minor, the natural guardian countersigns the form.
[314] Not companies, partnership firms, HUFs, Hindu Undivided Families, or trusts. A sole proprietor sending from his firm's account? That's his own jar.
[324] December twenty twenty-three put it as a statement: a sole proprietorship gets its own second jar. False. Owner and proprietorship are one person in law, so one jar.
[335] What can she send it for? Almost any current purpose: travel, studies, medical treatment, gifts, and support for relatives abroad.
[344] Medical travel includes an attendant who goes with the patient, up to two lakh fifty thousand dollars a financial year. December twenty twenty-three asked exactly this, against a distractor about a company's expenses for a branch abroad, which is a company's business, never LRS.
[361] Now our opening. Can she gift her son's friend a lakh of rupees?
[369] Yes. A gift under LRS can go to any person abroad. The relative rule is for maintenance, not for gifts.
[376] One gift that can't go. Her sister lives in Chennai, so she's a resident, and she holds a US bank account. Mrs Lakshmi can't use LRS to gift dollars into another resident's account abroad.
[390] Now the reverse: a rupee gift from a resident to an NRI or Person of Indian Origin, PIO, relative. That's allowed inside the donor's two lakh fifty thousand dollars, by crossed cheque or electronic transfer, and it goes to the relative's NRO account, never NRE.
[411] Relative here means the Companies Act list: spouse, parents, children, son's wife, daughter's husband, brothers and sisters, and HUF members.
[422] Money I bring back frees up the limit again. Does it?
[429] No. What's sent is counted. Bring it back, and the jar stays used for that year.
[435] What's barred even inside the limit? Margin money or margin calls to exchanges abroad, forex trading abroad, and Schedule one items.
[448] Also barred: buying Indian companies' FCCBs in the overseas secondary market, capital remittances to countries the Financial Action Task Force, FATF, calls non-co-operative, and anything to persons on terror lists.
[463] And above two lakh fifty thousand? Three cases go higher, without RBI: medical treatment, studies, and emigration.
[471] The bank releases on an estimate: from the hospital, or the university. For emigration, only what the new country asks for, plus incidental expenses there; never extra money to earn immigration points. Falls sick while abroad? The bank can still release.
[480] Up to two lakh fifty thousand dollars, no estimate is needed. Above it, the estimate does the work. December twenty twenty-five asked about a resident needing three lakh fifteen thousand dollars for surgery in the US, on a doctor's estimate: the bank can release it all, without RBI.
[498] Any other purpose above the limit needs RBI.
[501] Credit card spends while she visits him abroad? They don't count against her jar. Her debit or forex card does.
[509] The jar, tested. One. The LRS limit, per person per year?
[516] Two lakh fifty thousand dollars. Two, a big hospital bill. Surgery abroad estimated at three lakh dollars. Can her bank release it without RBI?
[531] Yes, on the hospital's estimate. Medical is one of the three. Hold that line again: one jar of two lakh fifty thousand dollars a year, refills never count.
## Chapter 3 · How: the counter rules
[542] Who may use it, and how. First: can a partnership firm use LRS?
[550] No. Only individuals. Now, at the counter. What does the bank ask Mrs Lakshmi for first?
[561] Her PAN. Every LRS remittance needs PAN, whatever the amount.
[566] Old books say: no PAN up to twenty-five thousand dollars. That was before twenty eighteen. Today, always.
[573] Then Form A-two: purpose, a declaration that the money is hers, and not for a banned purpose. Paper or online.
[583] She uses one designated branch for her LRS remittances. For capital ones, like shares, the bank wants a year's relationship.
[591] Can her bank lend her the money to send?
[598] It depends on the lane. For capital uses, like US shares, no bank credit at all. For current ones, like fees, a loan is fine.
[607] A short fact question may simply say: banks cannot give credit for LRS remittances. That's the capital-use bar; an education loan for fees stays allowed.
[618] And family? Each member has a jar. They can club them, add jars together: Mrs Lakshmi and her husband, for his fees.
[627] For a capital use, like a joint account abroad, only co-owners can club.
[634] The paperwork, tested. One. A remittance of five hundred dollars: is PAN needed?
[641] Yes: every LRS remittance. Two, a loan offer. Her bank offers a loan for her to buy US shares under LRS. Allowed?
[654] No. No credit for capital account remittances. Hold one simple rule here: PAN always, Form A-two, no loans for capital.
## Chapter 4 · TCS: tax collected at the counter
[664] Now the tax at the counter. First: money brought back, does it refill the jar?
[673] No. Now a second law: the income-tax law. When she sends money, the bank may collect tax at source, TCS.
[682] TCS feels like a fee she loses. It isn't. It's an advance on her income tax; it comes back as credit.
[690] The meter starts only after ten lakh rupees in the year. That's the tax law's line, not FEMA's dollar limit.
[698] All her remittances in the year add up, from April, whatever the purpose. The one that crosses the line pays its own rate above it.
[706] Above ten lakh, the rate depends on purpose. For education or medical treatment, two per cent.
[712] For everything else, gifts, travel, investment, twenty per cent. And if the fees come from a bank education loan? Nil. Keep one short line on the board: ten lakh free, then two for study or health, twenty for the rest, nil on a loan; tour packages are the odd one out.
[731] And this TCS is only on LRS, so only on individuals. A company paying for imports? Not this TCS.
[743] A tour package bought from a tour operator is separate: two per cent from the first rupee, collected by the tour operator.
[750] No PAN? The rate becomes twice the normal rate or five per cent, whichever is higher, capped at twenty per cent. So two per cent becomes five, and twenty stays twenty. In practice, an LRS remittance can't go without PAN anyway.
[765] And no double collection: if the tour operator has already collected on the package, the bank does not collect on that amount again.
[773] Careful with dates. TCS came up in June twenty twenty-five and December twenty twenty-six and old and new rates can both sit in the options. In twenty twenty-five to twenty-six, education or medical from own funds was five per cent above ten lakh. Until March twenty twenty-five, the line was seven lakh, and loan-funded education paid half a per cent above it. And for other purposes, five per cent became twenty from the first of October twenty twenty-three. Papers called it the twenty twenty-three amendment.
[797] In that same year, twenty twenty-five to twenty-six, a tour package was five per cent up to ten lakh and twenty per cent above. From April twenty twenty-six, education or medical dropped to two per cent above ten lakh, and a tour package to a flat two per cent.
[813] One more trap. When the remittance is in dollars with a two-way quote, convert to rupees first, then compare with ten lakh. Money is going out, so the bank sells dollars: use the higher, selling rate.
[827] So answer by the year the question names. If none, use today's rates.
[832] Back to Mrs Lakshmi. Ten lakh in total: six fees, three rent, one gift. What is the TCS?
[844] Nil. Ten lakh doesn't exceed ten lakh. The meter hasn't started.
[849] Now suppose instead she sends fifteen lakh this year, all for fees, from her savings. What is the TCS?
[862] Only the five lakh above the line is taxed, at two per cent: ten thousand rupees.
[868] Your turn. Same fifteen lakh, but as a gift to her son. What is the TCS?
[880] One lakh rupees. Five lakh above the line, at twenty per cent.
[884] If you got three lakh, that's twenty per cent of the full fifteen. The first ten lakh is free.
[890] The chart, tested. One. TCS on fees paid from a bank education loan?
[899] Nil. Two, two lines that get mixed up. Is the ten lakh rupee line the same as the LRS limit?
[910] No. Ten lakh is the tax line; the dollar limit is FEMA's. And TCS is tax credit, not a loss.
## Close
[918] Back to our opening. Can she send all ten lakh, gift included?
[927] Yes, all of it. Gifts can go to anyone abroad, within her jar. And at ten lakh, no TCS.
[933] Now a three-step case in today's style, where you work out every figure yourself. The year is twenty twenty-six to twenty-seven. Mr Rao, a resident with PAN on file, comes to South Bank's forex branch. Dollar-rupee is eighty-four point four zero, eighty-four point five zero.
[952] Step one. In June, he sends ten thousand dollars from his savings for his daughter's tuition abroad. Which side of the counter are you on, what is the rupee value, and what is the TCS?
[972] Money is going out, so you sell dollars at the higher rate, eighty-four fifty. Ten thousand, times eighty-four point five: eight lakh forty-five thousand rupees. Under ten lakh, so TCS is nil.
[986] Step two. In September, he sends another ten thousand dollars from savings, a gift to his brother in Singapore, at the same quote. Pause if you need a moment on your calculator: what is the TCS on this gift?
[1009] Again eight lakh forty-five thousand. The year's total: eight lakh forty-five thousand plus eight lakh forty-five thousand, sixteen lakh ninety thousand. Minus ten lakh: six lakh ninety thousand above the line. A gift is an other purpose, at twenty per cent: one lakh thirty-eight thousand rupees.
[1029] Step three. In January, his daughter needs five thousand dollars more for tuition, paid from a bank education loan, and Mr Rao buys a four lakh rupee overseas tour package from a tour operator. What is the TCS on each?
[1051] On the loan-funded tuition, nil. On the tour package, two per cent from the first rupee: two per cent of four lakh is eight thousand rupees, collected by the tour operator.
[1062] Now the past-exam round: six, in mixed forms.
[1066] One, a branch scenario. An NRI visiting Pune asks your branch to send fifty thousand dollars from his NRE account to Europe under LRS. Allow it?
[1080] No. LRS is only for resident individuals.
[1084] Two, a not-correct question. A resident's rupee gift to an NRI relative: one, it counts within the donor's two lakh fifty thousand dollars; two, it goes by crossed cheque or electronic transfer; three, it is credited to the NRE account. Which is not correct?
[1107] Three. It goes to the NRO account.
[1110] Three, which is correct? One: buying a flat in London is a current account deal. Two: travel to Bhutan is allowed within the LRS limit. Three: lottery tickets and call-back phone services are on Schedule one.
[1129] Only three. A flat abroad is capital account, and travel to Nepal or Bhutan gets no foreign exchange at all.
[1137] Four, a short case. A resident emigrating to Canada asks for three lakh dollars more than Canada prescribes, to buy land there and earn immigration points. Can the bank release it?
[1153] No. Only what the country of emigration prescribes, plus incidental expenses there; never money to earn immigration points.
[1161] Five, no options. Two parents and one minor child, no remittances yet this year. Their combined LRS limit, in dollars?
[1175] Seven lakh fifty thousand dollars. Three residents, the minor included, each two lakh fifty thousand.
[1181] Six, no options. A resident sent one lakh ninety thousand dollars this year for foreign shares, then sold them and brought sixty thousand back. How much limit is left?
[1202] Sixty thousand dollars. Money brought back doesn't refill the jar: two lakh fifty thousand minus one lakh ninety thousand.
[1209] And three quick ones of our own. One. Buying shares abroad: which lane?
[1217] Capital. Two. Schedule two: what's needed?
[1223] A ministry's approval. Three. Her only remittance this year: fifteen lakh for medical treatment, own funds. TCS?
[1236] Ten thousand: two per cent of five lakh. Now trace the whole scheme yourself. First node: two lanes?
[1247] Capital changes assets abroad, current is the rest; one bans, two needs a ministry, three is for individuals. Second node: LRS?
[1260] Two lakh fifty thousand dollars a year, refills never count; individuals only; medical, studies, emigration can go higher. Third node: counter rules?
[1274] PAN always, Form A-two, no loans for capital; one branch; family can club. Fourth node: TCS?
[1286] Above ten lakh: two per cent for education and medical, twenty per cent for the rest, nil on a loan; credit, not cost. That's the full scheme.
[1296] Homework. This year she sends six lakh for fees in May, then an eight lakh gift in August: add up first and work out the TCS on the gift.
[1306] Next class, her son wants to buy shares abroad and borrow from his mother, and we see what FEMA says.
[1313] That's money out of India, by the rules. Switch off, rest up; the jar will still be there tomorrow, and so will the next OfficerOS class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
