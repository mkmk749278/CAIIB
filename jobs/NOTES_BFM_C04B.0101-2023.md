# Write the notes of one class: CAIIB Bank Financial Management · class C04b: RTGS, NEFT, SFMS, NDS-OM, CCIL and the PSS Act · 2027-01-01 20:23 IST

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
"id": "C04b", "video" and "rule" exactly as: {"video": "OauRB1HKnHQ", "rule": "Rules as at 31 December 2026"}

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
[0] Four fifty-five in the afternoon. Dealer Meera buys three hundred crore rupees of government bonds. Two questions come up at once: which payment pipe settles her bond trade, and on which day does the cash move?
[19] Officers split immediately: some say RTGS handles every large transfer, while others say CCIL settles bonds on a net basis. Keep your choice until the end of class.
[30] First, last class's practice sum on fifty thousand crore rupees of NDTL: what were CRR at three percent, the ninety percent daily floor, and SLR at eighteen percent?
[48] CRR is one thousand five hundred crore rupees, the ninety percent daily floor is one thousand three hundred fifty crore, and SLR is nine thousand crore rupees.
[59] If you used ninety-nine percent for the floor, remember that temporary rule ended on thirtieth November twenty twenty-six.
[66] One quick question from international banking: which global network carries cross-border bank payment messages without moving money itself?
[80] SWIFT. Keep that distinction in mind, because we meet its Indian domestic twin tonight.
## Chapter 1 · RTGS and NEFT: two pipes for rupees
[86] Start with the two rupee pipes: RTGS and NEFT. Both are Centralised Payment Systems owned and operated directly by the Reserve Bank of India.
[96] RTGS stands for Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting.
[105] Because settlement happens directly in RBI's own books, every RTGS payment is final and irrevocable the moment it posts.
[114] Note the limits: RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI.
[121] It settles both interbank and customer payments in real time, with zero netting at any point in the day.
[128] July twenty twenty-four asked this as a three-statement question, planting a false line that RTGS settles on a day-end net basis. We will test that exact trap in our closing round.
[140] RTGS began operations on twenty-sixth March two thousand four, and has run twenty-four by seven since fourteenth December two thousand twenty.
[149] Watch one date trap: RBI's live launch date is twenty-sixth March two thousand four, with customer transfers from twenty-ninth April, while the IIBF book says fully activated in October two thousand four. So if a question asks when RTGS was fully activated, pick October; if it asks when it began, pick March.
[171] Also separate who owns RTGS from who built its wires. RBI owns and operates RTGS. When July twenty twenty-four asked which institution developed RTGS, the exam answer is IDRBT, the bank technology institute in Hyderabad.
[189] Now NEFT, National Electronic Funds Transfer. Does NEFT settle each transfer one by one?
[201] No. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day.
[210] Batches run from twelve-thirty at night to midnight on all days, twenty-four by seven. NEFT launched in November two thousand five.
[218] What minimum and maximum amount does RBI prescribe for NEFT?
[227] None. RBI sets no minimum or maximum on NEFT, though a bank's Board may fix its own risk cap.
[235] Watch one exception: a walk-in customer without a bank account may remit cash via NEFT up to fifty thousand rupees per transaction.
[244] Both pipes are credit-push only, meaning only the sender pushes funds out; neither pipe can pull money from another account.
[252] Both offer a free beneficiary name look-up before sending, and use an eleven-character IFSC: four bank letters, zero, and six branch characters.
[263] And when should NEFT money reach the other account? Within two hours after its batch is settled.
[269] RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders.
[279] For large transfers, any non-individual RTGS or NEFT of fifty crore rupees or more requires a twenty-character Legal Entity Identifier, or LEI.
[291] In India, LEI is issued by Legal Entity Identifier India Limited, LEIL, a subsidiary of CCIL. Also remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code.
[306] Under RTGS, the beneficiary bank must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier.
[317] If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent.
[324] Let us calculate one. A client sends fifty lakh rupees via RTGS; the account is closed, and return is two days late.
[333] Repo Rate today is six percent after the December policy. Add two percent to get eight percent.
[339] Your turn. Key fifty lakh times zero point zero eight, times two, divided by three hundred sixty-five.
[356] Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS.
[367] Quick check on the rupee pipes. First: a customer wants to send one lakh fifty thousand rupees. RTGS or NEFT?
[379] NEFT, because RTGS starts at two lakh rupees. Second: how many batches does NEFT run daily?
[392] Forty-eight half-hourly batches. Third: a company sends sixty crore rupees by NEFT. Is an LEI required?
[404] Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward. So RTGS is gross and instant from two lakh, while NEFT is batched and net across forty-eight daily windows.
## Chapter 2 · The bank network: INFINET, SFMS, and SWIFT
[419] Now the communication wires underneath those pipes. First: why is an RTGS payment final and irrevocable?
[430] Because settlement happens directly in RBI's books. Now trace how payment messages safely travel from your branch to RBI.
[439] Over INFINET, the Indian Financial Network, a private Closed User Group MPLS network, meaning a dedicated bank-only highway isolated from the public internet.
[450] INFINET was built in nineteen ninety-nine by IDRBT, the Institute for Development and Research in Banking Technology in Hyderabad, and is now operated round the clock by IFTAS, Indian Financial Technology and Allied Services, a wholly owned RBI subsidiary.
[468] IDRBT built the wires, IFTAS runs them today, and RBI owns and operates RTGS itself.
[476] If INFINET is the private road, the locked envelopes travelling on it are SFMS, the Structured Financial Messaging System.
[484] Also created by IDRBT and operated by IFTAS, SFMS carries RTGS, NEFT, and government payment messages inside India.
[494] The split is simple: SFMS is India's domestic messaging standard, while SWIFT carries cross-border messages worldwide.
[502] Neither SFMS nor SWIFT settles money. They carry authenticated instructions; bank and RBI accounts settle later.
[510] Quick check on the wires. Which organisation operates INFINET and SFMS twenty-four by seven today?
[521] IFTAS, the wholly owned RBI subsidiary, while IDRBT built them earlier. And does SFMS settle funds between banks?
[535] No, messaging only; settlement occurs in RBI's books. Think of a letter: INFINET is the road, SFMS is the envelope, and IFTAS runs both.
## Chapter 3 · Market plumbing: NDS-OM, CCIL, DvP, STP, and depositories
[546] Now back to Meera's three-hundred-crore bond trade. Quick bridge: what is the domestic Indian twin of SWIFT?
[557] SFMS. Now follow Meera's bond trade from screen to settlement. First, she buys the bond on NDS-OM, the Negotiated Dealing System Order Matching platform.
[568] Clear a famous date trap first: RBI launched NDS on fifteenth February two thousand two, and launched NDS-OM on first August two thousand five.
[578] Owned by RBI and managed by Clearcorp, a wholly owned subsidiary of CCIL, NDS-OM is screen-based, anonymous, and purely order-driven for secondary G-sec trading.
[591] June twenty twenty-three asked this as a one-liner: Clearcorp operates the NDS platform on behalf of RBI.
[599] Orders match strictly on price-time priority: best price first, and earliest order first when two orders quote the same price.
[607] Under RBI's current Directions, three access routes open NDS-OM today.
[612] Direct Access covers banks, primary dealers, NBFCs, All India Financial Institutions, mutual funds, insurers, and pension funds holding a Subsidiary General Ledger, or SGL, account with RBI for government bonds, plus CCIL membership.
[630] Indirect Access goes through a direct member, while Stock Broker Connect lets retail demat investors reach NDS-OM through a SEBI-registered broker.
[639] The moment Meera's order matches, Straight Through Processing, or STP, sends her trade straight to CCIL with zero manual re-keying.
[648] Is CCIL a market regulator like RBI or SEBI?
[656] No. CCIL is an authorised payment system and Central Counterparty, regulated by RBI under the Payment and Settlement Systems Act, or PSS Act.
[667] Through novation, CCIL steps into the middle: it becomes buyer to every seller and seller to every buyer.
[675] It guarantees settlement through a Settlement Guarantee Fund, upfront initial margins, daily mark-to-market margins that collect price swings each evening, and committed bank credit lines.
[686] Clearcorp runs six platforms, in two groups. For bonds and money markets: NDS-OM for G-secs, NDS Call for call and notice money, TREPS for triparty repo, and CROMS for market repo. For forex and derivatives: FX-Clear for interbank dollar-rupee, and ASTROID for Overnight Indexed Swaps, or OIS.
[708] FX-Clear has come up more than once: CCIL launched it, and Clearcorp operates it today.
[715] CCIL prevents Meera from paying cash without receiving her bonds through Delivery versus Payment, or DvP, where cash and securities move simultaneously.
[727] Three models exist: DvP One is gross securities and gross funds; DvP Two is gross securities and net funds; DvP Three is net securities and net funds.
[740] Since second April two thousand four, CCIL settles G-secs on DvP Three, netting both bonds and cash across the day.
[749] Outright G-sec trades settle on T plus one, so Meera's four fifty-five deal settles on the next working day.
[757] Let us test DvP Three on Meera's desk. Bonds quote per hundred rupees of face value. She buys three hundred crore rupees at par, one hundred, and sells one hundred eighty crore at one hundred one.
[770] Net the bonds first: three hundred minus one hundred eighty leaves one hundred twenty crore rupees of bonds received.
[778] Next, calculate sell inflow: one hundred eighty times one hundred one, divided by one hundred, equals one hundred eighty-one point eight zero crore rupees.
[788] Subtract from three hundred crore: Meera's bank pays one hundred eighteen point two zero crore rupees net, not three hundred crore gross.
[800] G-secs settle in one time zone, so DvP Three works well. Cross-border forex is harder: dollars settle in New York hours after rupees in Mumbai, so a counterparty that fails at midday takes the whole principal with it. That is the Herstatt risk you know.
[817] Once trades settle, each type of security sits in its own electronic vault.
[823] Banks hold G-secs in RBI's SGL account. Equities, corporate bonds, Commercial Paper, and Certificates of Deposit sit in NSDL or CDSL demat accounts under SEBI.
[836] Quick check on CCIL. First: on NDS-OM, how are competing orders matched?
[846] Strict price-time priority. Second: under DvP Three, are securities settled gross or net?
[857] Net, because both legs are netted. Third: which Clearcorp platform handles interbank dollar-rupee spot and swaps?
[870] FX-Clear. Follow one bond trade through: NDS-OM matches it anonymously, STP sends it straight on, and CCIL guarantees net DvP Three settlement on T plus one.
## Chapter 4 · The law and the new overseer: PSS Act and PRB
[882] Last piece: the law behind every pipe. Quick check: is CCIL a regulator or a regulated entity?
[895] Regulated, as an authorised payment system. The governing law is the Payment and Settlement Systems Act, two thousand seven.
[902] Assented in December two thousand seven, it took effect on twelfth August two thousand eight. Note six key sections, in two short sets.
[912] Section three makes RBI the designated regulator. Section four forbids operating any payment system without RBI authorisation.
[922] Watch Section thirty-four: stock exchanges and clearing corporations set up under stock exchanges sit outside this Act.
[929] Second set, covering appeals and settlement protection. If RBI refuses or revokes authorisation, the operator may appeal to the Central Government within thirty days under Section nine.
[942] Section twenty-three gives statutory finality to both gross and net settlements, protected even if a participating bank goes insolvent.
[951] Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque.
[959] Now the biggest twenty twenty-five update. Older books still name BPSS, the Board for Regulation and Supervision of Payment and Settlement Systems, as the oversight board.
[970] On ninth May two thousand twenty-five, the Payments Regulatory Board, or PRB, replaced BPSS under amended Section three.
[979] Of its six members, three are from RBI: the Governor as Chairperson, plus the Deputy Governor and Executive Director in charge of payments.
[988] The Central Government nominates three members: the Financial Services Secretary, the Electronics and IT Secretary, and one external expert.
[998] RBI's Principal Legal Adviser attends as a permanent invitee.
[1002] Quick check on the law. Which board oversees India's payment systems today, and since what date?
[1012] The Payments Regulatory Board, from ninth May two thousand twenty-five. And how many days does an operator have to appeal a refusal under Section nine?
[1024] Thirty days. And the two facts of law asked most: the PSS Act protects net finality under Section twenty-three, and the six-member PRB leads oversight.
## Close
[1036] Now settle Meera's opening desk in one mixed check. First: how does her three hundred crore G-sec trade settle?
[1047] Via STP to CCIL, net on DvP Three, on T plus one, final under Section twenty-three. So the net view was right.
[1060] Second: a walk-in customer arrives with forty thousand rupees in cash. Which pipe handles it?
[1071] NEFT, allowed up to fifty thousand rupees in cash. Third: a sixty crore corporate RTGS transfer needs what extra code?
[1084] A twenty-character LEI, mandatory from fifty crore rupees upward.
[1089] One more trade, and you compute every number yourself. On Monday, South Bank's treasury does two outright trades in the same G-sec on NDS-OM.
[1098] Meera buys two hundred forty crore rupees face value at ninety-eight rupees fifty paise per hundred, and later sells one hundred fifty crore face value at ninety-nine rupees twenty paise.
[1112] Step one: what net face value of bonds does South Bank receive under DvP Three, and on which day?
[1125] Ninety crore rupees face value, two hundred forty minus one hundred fifty, settling on Tuesday, T plus one.
[1133] Step two, pause if you need a calculator: compute the buy outflow, two hundred forty times ninety-eight point five zero over one hundred; the sell inflow, one hundred fifty times ninety-nine point two zero over one hundred; and the net cash South Bank pays on Tuesday.
[1166] Eighty-seven crore sixty lakh rupees. The buy costs two hundred thirty-six crore forty lakh, the sale brings one hundred forty-eight crore eighty lakh, and only the net difference moves.
[1179] Now six exam-style questions. Question one, three statements on RTGS. One: it settles on a day-end net basis. Two: it settles interbank and customer transfers instantly. Three: its minimum is two lakh rupees with no upper ceiling. Which are correct?
[1204] Two and three only. Day-end net is NEFT's batching, never RTGS.
[1210] Question two: which institution in Hyderabad built INFINET and SFMS, and is the expected answer when papers ask who developed RTGS?
[1223] IDRBT, not IFTAS which runs the wires today, and not RBI which owns and operates RTGS.
[1231] Question three: Clearcorp operates all of these except one. FX-Clear, TREPS, ASTROID, or SWIFT?
[1243] SWIFT, the global messaging network; the other three are Clearcorp platforms.
[1248] Question four: a startup launches a retail payment app without RBI authorisation, claiming clearing corporations are outside the Act. Is it right?
[1262] No. Section four requires RBI authorisation for any payment system, and Section thirty-four carves out only stock exchanges and clearing corporations set up under them.
[1273] Question five: a bank holds equities, corporate bonds, Commercial Paper, and G-secs. Which one is not held in a demat account with NSDL or CDSL?
[1287] The G-secs, which banks hold in RBI's SGL account; the other three sit in demat under SEBI.
[1294] Question six, no options: a client sends thirty-six lakh fifty thousand rupees by RTGS to a closed account, and return is four days late. Repo Rate is six percent. What compensation is due?
[1321] Three thousand two hundred rupees exactly. Repo plus two is eight percent: thirty-six lakh fifty thousand times zero point zero eight, times four, divided by three hundred sixty-five.
[1335] Trace the whole chain once: RTGS and NEFT carry rupees, INFINET and SFMS carry the messages, NDS-OM and CCIL settle bonds net on DvP Three, and the PSS Act stands behind it all with the six-member PRB.
[1355] One quick review before next time: jot down the launch years of NDS, RTGS, NDS-OM, and NEFT without peeking.
[1364] Next class, we stay on Meera's bond desk to see why bond prices drop the moment RBI raises interest rates.
[1373] Next time you send an RTGS at the counter, you'll know every step behind it. Keep those four launch years ready for the next class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
