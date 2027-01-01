# Write the notes of one class: CAIIB Bank Financial Management · class A21: FEMA, FEDAI and Authorised Persons: New 2026 Rules, Penalties · 2027-01-01 20:23 IST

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
"id": "A21", "video" and "rule" exactly as: {"video": "3tThPQArru4", "rule": "Rules as at 31 December 2026"}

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
[0] Mr Ramesh in Bengaluru needs US dollars for a conference in Singapore, and three counters offer them: an airport money-changer, his bank branch, and his neighbourhood travel agent. Tonight we leave the counter and meet the referees who write its rules.
[17] Your homework from the GIFT City class first: the reserve at three per cent on six point two million dollars of individual deposits?
[30] One hundred eighty-six thousand dollars: three per cent of six point two million. And from the same class: who regulates an IBU inside GIFT City?
[44] IFSCA regulates it, not RBI, and under FEMA an IBU is treated as a non-resident.
[52] One more from a couple of classes back: within how many days must an Indian company allot FDI shares?
[61] Sixty days from receiving the money, with fifteen more days to refund if shares are not allotted.
[68] By the end, you will place every forex referee without guessing.
## Opening
[72] Put Mr Ramesh's day on the board: Bengaluru, US dollars for a conference in Singapore next week.
[78] Three counters offer him dollars: an airport money-changer, his bank branch, and his neighbourhood travel agent.
[85] Who allowed these counters to sell dollars, and which one might be breaking the law? Keep your answer.
## Chapter 1 · RBI, Exchange Control History, FEMA Structure & Compounding
[96] First referee: the Reserve Bank of India and Parliament's law, FEMA, nineteen ninety-nine.
[101] Exchange control in India began after independence in nineteen forty-seven? It's older than that.
[110] Actually, exchange control started earlier, on three September nineteen thirty-nine, under the wartime Defence of India Rules.
[119] Statutory backing arrived with FERA, the Foreign Exchange Regulation Act, nineteen forty-seven, then the strict FERA nineteen seventy-three, a criminal law, from one January nineteen seventy-four.
[131] Then came FEMA nineteen ninety-nine, enacted twenty-nine December nineteen ninety-nine and effective from one June two thousand.
[139] Quick check: what shifted from FERA to FEMA? Conservation or facilitation, criminal or civil?
[150] FEMA is a civil law built to facilitate external trade and develop an orderly forex market.
[156] Reflecting that shift, RBI renamed its Exchange Control Department to Foreign Exchange Department on thirty-one January two thousand four.
[164] Today RBI runs exchange control through its Regulations, Master Directions and circulars to banks.
[170] It also manages India's forex reserves and steps into the market to curb wild swings in the rupee.
[177] FEMA's scope: all of India, plus overseas branches controlled by Indian residents.
[183] Notice residency too: FEMA checks over one hundred eighty-two days in the preceding year plus intention.
[190] Do not mix this with the Income-tax Act twenty twenty-five, effective one April twenty twenty-six.
[197] Sections three to eight cover dealing, holding, current and capital accounts, and exports.
[203] Remember section six's split: RBI regulates debt capital instruments, while the Central Government regulates non-debt equity instruments.
[212] Sections ten to twelve cover Authorised Persons: RBI licenses them, issues directions, and inspects their books.
[221] Two duties sit on every Authorised Person. Section ten, sub-section four: follow RBI's directions and never step outside its authorisation. Section ten, sub-section five: before a customer's deal, take a declaration that it will not break FEMA. If the customer won't give it, the bank refuses in writing and, if it suspects a breach, reports to RBI.
[245] December twenty twenty-three asked about exactly these compliance duties of AD Category-One banks. Keep the order clear: the bank's authorisation comes first. A customer's declaration never lets a bank do a deal outside it.
[260] Under section eleven, sub-section three, RBI can fine a non-compliant Authorised Person ten thousand rupees plus two thousand daily.
[268] The same fine applies if it fails to file a return, such as the daily LRS return or the ECB Two form.
[275] Sections thirteen to fifteen cover penalties and compounding, while sections thirty-six to thirty-seven-A empower the Enforcement Directorate.
[284] Under section thirteen, sub-section one, maximum penalty is three times a quantifiable sum, or two lakh rupees otherwise.
[293] Continuing contraventions add five thousand rupees per day, and undisclosed foreign assets under thirteen-one-A carry up to five years' prison.
[302] A penalty unpaid for ninety days invites civil imprisonment under section fourteen.
[307] Who makes FEMA Rules and who makes Regulations? Say both section numbers.
[316] Section forty-six gives the Central Government power to make Rules; section forty-seven gives RBI power to make Regulations.
[327] Now compounding under the twenty twenty-four Rules and RBI's October twenty twenty-six Master Direction.
[334] Application fee is ten thousand rupees plus eighteen percent GST, filed physically or on RBI's online applications portal, PRAVAAH.
[343] Authorities must pass the order within one hundred eighty days, and the applicant must pay within fifteen days.
[351] RBI compounds all contraventions except section three-a, unauthorised forex dealing, with raised ceilings: AGM sixty lakh, DGM two point five crore.
[363] GM covers up to five crore, CGM above five crore, while the Enforcement Directorate compounds section three-a cases.
[372] Watch one big trap: some notes claim every compounding penalty is capped at two lakh rupees.
[379] False. The ceiling is three hundred percent of the sum involved. The two-lakh cap is only an optional relief for some late-reporting cases.
[388] Not compoundable: a repeat within three years, an unquantifiable amount, a section thirty-seven-A case, or suspected money laundering.
[397] Three quick ones on the history. One: what exact year did exchange control begin in India?
[407] Two: who makes FEMA Regulations, and under which section? Three: who compounds a section three-a contravention?
[418] Answers: nineteen thirty-nine under Defence of India Rules; RBI under section forty-seven; Enforcement Directorate for section three-a.
[427] Take this rule with you: thirty-nine wartime, seventy-three criminal, ninety-nine civil; Government makes rules, RBI writes regulations.
## Chapter 2 · Authorised Persons under the 2026 Regulations & Money Changing
[438] Who actually gets licensed to deal in forex? And which FEMA section empowers RBI to license them?
[447] Section ten, sub-section one. Now let us look at RBI's new Authorised Persons Regulations from six May twenty twenty-six.
[456] Older books put regional rural and co-operative banks under AD Two, with no trade and short licences. That is history now.
[465] From six May twenty twenty-six, fresh authorisations via PRAVAAH come in three categories, and stay valid until revoked or surrendered.
[474] No fresh money-changer licences, but existing Full-Fledged Money Changers, FFMCs, stay as a fourth category and can renew.
[483] Let us walk the four categories. AD Category-One is an RBI-licensed bank handling all permissible current and capital transactions.
[492] The AD categories came up in July twenty twenty-four, and December twenty twenty-four asked what an AD Category-One bank needs to become a trading and clearing member on an exchange's currency segment.
[505] Four things: net worth of at least five hundred crore rupees, the minimum prescribed capital, net NPA of three per cent or less, and a net profit in each of the last three years. Older lists say CRAR of ten per cent; today's text asks for the minimum prescribed capital, buffer included.
[526] AD Category-Two covers banks, NBFCs, or two-year FFMCs and Forex Correspondents averaging fifty crore annual forex turnover.
[535] AD Two also needs a positive net worth of ten crore rupees.
[540] Here is the big exam update: write this down. AD Category-Two can now handle trade transactions up to twenty-five lakh rupees.
[549] For non-trade current account transactions, AD Category-Two can handle every permissible item except gifts and donations.
[557] AD Category-Three needs two crore net worth and handles forex incidental to its business or innovative forex products.
[565] Existing FFMCs renew with twenty-five lakh net worth, or fifty lakh with many branches, and must reach ten crore turnover.
[574] Now look at money-changing franchisees. From six May twenty twenty-six, no fresh franchisees are permitted.
[581] Existing franchisees must wind down within two years, by six May twenty twenty-eight, replaced by Forex Correspondents.
[589] Only AD One or Two can appoint Forex Correspondents, as their agents, and they can both buy and sell travel forex.
[598] Old franchisees could only buy forex, not sell it; Forex Correspondents can do both, recorded in the principal's books.
[609] Let us run three quick sums on our basic calculator. Worked example: a firm contravenes FEMA by forty lakh rupees.
[617] The breach continues for ten extra days. Press forty lakh times three equals one crore twenty lakh rupees.
[625] Then ten times five thousand equals fifty thousand. Add them: one crore twenty lakh fifty thousand rupees maximum penalty.
[633] Common mistake: applying the two-lakh cap instead of three times when the amount is clearly quantifiable.
[640] Try another: an Authorised Person ignores an RBI direction for fifteen extra days under section eleven, sub-section three. What is the maximum penalty?
[658] Key fifteen times two thousand equals thirty thousand, plus ten thousand fixed equals forty thousand rupees maximum.
[667] Your turn, fifteen seconds. A three-year-old FFMC turned over forty-four and fifty-eight crore in the last two financial years. AD Two?
[691] Forty-four plus fifty-eight equals one hundred two; divided by two is fifty-one crore, above fifty crore, so yes if net worth hits ten crore.
[702] The licence ladder, tested. One: what is AD Category-Two's per-transaction trade limit?
[712] Two: can an FFMC appoint a Forex Correspondent? Three: by when must existing franchisees wind down?
[724] Answers: twenty-five lakh rupees; no, only AD One or Two can; six May twenty twenty-eight.
[731] What twenty twenty-six changed, in one line: perpetual licences in three AD lanes; AD Two trades up to twenty-five lakh, correspondents replace franchisees.
## Chapter 3 · FEDAI, Month-End Revaluation & International Bodies
[742] Now FEDAI and the global referees. Warm-up: which FEMA section lets RBI inspect an Authorised Person's books?
[755] Section twelve. Keep that in mind because many bankers confuse FEDAI with a banking supervisor.
[763] FEDAI, the Foreign Exchange Dealers' Association of India, began in nineteen fifty-eight as an association of banks dealing in forex; today it is a not-for-profit company.
[774] The full form of FEDAI was itself a June twenty twenty-three question. Expect it next to the roles it does not have: bank supervisor, or the daily reference rate, which is FBIL's.
[788] On fourteen January twenty twenty-six, RBI recognised FEDAI as the self-regulatory body for all Authorised Dealers.
[797] Even as an SRO, FEDAI supervises no bank; RBI does. And ICC India represents India at the International Chamber of Commerce.
[807] So what does FEDAI do? Five jobs: forex rules, month-end revaluation rates, voice broker accreditation, staff training, and advising RBI.
[819] Members follow FEDAI's Code of Conduct, and each April confirm their dealers signed it; FEDAI also lists banks under the global FX Code.
[829] Its tenth edition, updated twenty August twenty twenty-six, has five general guidelines and eight rules, and lets banks set their own charges.
[838] Key rules: hours nine to five, overdue forwards cancelled within three working days, inward remittances credited within two working days.
[848] Credit late, and the bank pays the savings rate plus two percent.
[852] Rule seven: dealers use only brokers accredited by FEDAI or platforms authorised by RBI, never dealing with a broker as principal.
[862] Every deal confirmation carries the clause subject to FEDAI rules.
[867] Rule eight: a bank that delivers interbank funds late pays two percent over that currency's overnight benchmark, such as SOFR, the Secured Overnight Financing Rate for US dollars.
[879] Some notes say remittances up to ten thousand dollars must be converted at once. Today each bank sets that amount in its own policy.
[889] Rule four point six: when funds move between Vostro accounts at two banks in India, the remitting bank sends Form A-three separately.
[897] The form must reach the beneficiary bank within five working days. After that, the remitting bank pays one thousand rupees a day.
[905] The beneficiary bank should claim within fifteen days of the transfer. A claim lodged later is capped at ten thousand rupees.
[913] Quick sum: Form A-three arrives twelve days after the transfer, and the claim came in time. What does the remitting bank pay?
[926] Press twelve, minus five, equals seven; times one thousand, equals seven thousand rupees. Claimed after fifteen days, it could never pass ten thousand.
[937] On the last working day of each month, FEDAI publishes revaluation rates, so all banks value their positions the same way.
[946] Do not mix it up: FBIL, Financial Benchmarks India Limited, not FEDAI, has published the daily reference rate since twenty eighteen.
[956] Finally, four global referees. One: BIS, the Bank for International Settlements, in Basel, Switzerland, opened nineteen thirty.
[966] BIS is the bank for central banks and hosts the Basel Committee on Banking Supervision, set up in nineteen seventy-four.
[974] Two: ICC in Paris, France, founded nineteen nineteen. Its Banking Commission writes UCP six hundred; ICC also publishes Incoterms.
[985] Three: SWIFT in La Hulpe, Belgium, founded nineteen seventy-three, a secure messaging cooperative, never a bank or settlement system.
[994] Four: the World Bank in Washington, DC, conceived in nineteen forty-four, with five group institutions led by its main lending arms, IBRD, the International Bank for Reconstruction and Development, and IDA, the International Development Association.
[1011] The referees, tested. One: who represents India at the ICC? Two: how many rules are in FEDAI's tenth edition?
[1024] Three: where is the Basel Committee on Banking Supervision headquartered?
[1032] Answers: ICC India; eight rules; at the BIS in Basel, Switzerland. Put one crisp line on the board: Basel at BIS, rules in Paris, messages in Belgium, lenders in Washington.
[1047] Hold one simple rule here: FEDAI writes rules and month-end rates, FBIL sets daily reference, RBI alone supervises.
## Close
[1058] Back to Mr Ramesh in Bengaluru. The airport FFMC and his AD bank branch can legally sell him dollars.
[1065] His neighbourhood travel agent can sell dollars only if appointed as a Forex Correspondent; otherwise it breaches FEMA section three-a.
[1073] Mixed check before we map. One: a non-bank AD Two wants to settle a thirty-lakh import bill. Allowed?
[1084] Two: an Indian firm wants to compound a section three-a breach. Does it apply to RBI or ED?
[1094] Answers: no, AD Two's trade cap is twenty-five lakh per transaction; and section three-a goes only to ED.
[1102] Before the round, one branch file in today's style. A customer at a South Bank branch in Mysuru wants to send money abroad, but refuses to sign the section ten, sub-section five declaration. What must the branch do?
[1120] Refuse the deal in writing, and report to RBI if it suspects a breach. No declaration, no deal.
[1128] Step two: an audit at the same bank finds a late-reporting contravention of one crore twenty lakh rupees, its first. Who can compound it, and at what level?
[1143] RBI, because it is not a section three-a case. One crore twenty lakh is above sixty lakh and within two point five crore, so a Deputy General Manager.
[1154] Step three: what does the application cost, and how fast must the money be paid once the order comes?
[1165] Ten thousand rupees plus eighteen per cent GST: eleven thousand eight hundred. The order comes within one hundred eighty days, and the sum must be paid within fifteen days of it.
[1176] Step four: two years later, the same kind of breach happens again. Can it be compounded?
[1186] No. A similar contravention repeated within three years cannot be compounded again.
[1192] Now the past-exam round: four questions in today's forms.
[1196] Question one, three statements on a bank becoming a trading and clearing member in the exchange currency segment. One: net worth of at least five hundred crore rupees. Two: net NPA up to five per cent. Three: a net profit in each of the last three years. Which are correct?
[1221] One and three. Net NPA must be three per cent or less.
[1226] Question two, the negative form. Which is not valid conduct for an AD Category-One bank: taking the section ten, sub-section five declaration, refusing a doubtful deal and reporting it, putting through a deal outside its authorisation on an exporter's promise, or filing its returns on time?
[1250] The deal outside its authorisation. Section ten, sub-section four never allows that.
[1256] Question three: under the twenty twenty-six regulations, a non-bank AD Category-Two with twelve crore rupees of net worth is asked to settle a twenty-two lakh rupee import bill, and wants to appoint a travel agency as its Forex Correspondent. Are both allowed?
[1277] Yes, both. Twenty-two lakh is within the twenty-five lakh limit per trade transaction, and AD Two may appoint Forex Correspondents.
[1287] Question four, three statements. One: FEDAI is the Foreign Exchange Dealers' Association of India. Two: since its recognition as an SRO, FEDAI supervises banks alongside RBI. Three: FEDAI publishes month-end revaluation rates, while FBIL publishes the daily reference rate. Which are correct?
[1315] One and three. Supervision stays with RBI.
[1319] Our map has five referee branches. Say them aloud before the recap.
[1331] Here is the full branch: RBI, FEMA, FEDAI, AD categories, and international bodies.
[1340] Homework: a quantifiable breach of twenty-five lakh rupees continues six more days. Work out the maximum penalty.
[1348] Next class, we look at how international banking moved from paper and telex to ISO two-zero-zero-two-two and blockchain.
[1357] Every referee now has a clear job on your map. Give the notebook a rest; the players will feel familiar from here on, class by class on OfficerOS.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
