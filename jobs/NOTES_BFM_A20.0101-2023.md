# Write the notes of one class: CAIIB Bank Financial Management · class A20: GIFT City, IFSC and IBUs: Who Licenses, How Much Capital · 2027-01-01 20:23 IST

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
"id": "A20", "video" and "rule" exactly as: {"video": "kGerlii5zOo", "rule": "Rules as at 31 December 2026"}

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
[0] Deccan Commercial Bank in Mumbai wants to lend forty million dollars to an Indian company's overseas subsidiary, from a desk in Gujarat instead of a branch in Singapore or Dubai. Today we step into that special financial zone right on Indian soil.
[17] Last class's homework: eight crore allotment, Form FC-GPR nine months late. What is the late fee?
[30] Variable fee is fifteen thousand, plus seven thousand five hundred fixed: twenty-two thousand five hundred rupees.
[38] And from three classes back: under twenty twenty-six ECB rules, what is the standard minimum average maturity?
[48] Three years, with one to three years allowed for manufacturing borrowers under conditions.
[54] Today's topic has come up in almost every exam cycle since June twenty twenty-three, most often as who licenses an IBU, its minimum capital, and what it may not do.
[68] Today we cover IFSC scope, GIFT City, IFSCA, IBU rules, and FPI relaxations.
## Opening
[73] Put Deccan Commercial Bank's boardroom file on the board: forty million dollars to an overseas Indian subsidiary.
[81] Instead of opening a branch in Singapore or Dubai, it wants to lend dollars from Gujarat.
[86] Two questions hit the boardroom: which regulator licenses this unit, and is it resident or non-resident under FEMA?
## Chapter 1 · What an IFSC Is, Why GIFT City, and Tax Reliefs
[98] An International Financial Services Centre, or IFSC, is a special financial zone carved inside a Special Economic Zone.
[107] Under Section eighteen of the SEZ Act, two thousand five, Government approves only one IFSC per SEZ.
[114] Under FEMA's IFSC regulations, every permitted IFSC financial institution is treated as a person resident outside India.
[123] Does an IFSC sit outside India for every Indian law?
[130] No. It is non-resident only for FEMA; domestic Indian laws still apply unless specifically exempted.
[138] India's first IFSC sits at GIFT City in Gandhinagar, Gujarat.
[143] Date trap: some classes say GIFT City started in twenty nineteen. When did it actually begin?
[152] Twenty fifteen. FEMA's IFSC rules came in March twenty fifteen, and RBI's IBU, IFSC Banking Unit, rules in April.
[161] Why build it? To onshore international business routed through Singapore, Dubai, London, and Hong Kong.
[169] It also acts as a testing ground for reforms, letting banks test global products before domestic rollout.
[175] Picture six shops inside the fence: banking, capital markets, fund management, insurance, leasing and bullion, and fintech hubs.
[187] Tax reliefs are given by the Finance Acts and the Income-tax Act, twenty twenty-five, effective April twenty twenty-six.
[194] An IFSC unit can deduct a hundred percent of its eligible income for twenty consecutive years of its choice, out of twenty-five.
[203] Older books say ten years out of fifteen. Finance Act twenty twenty-six raised it.
[208] Non-residents pay no capital gains tax on specified securities traded on IFSC exchanges, and specified funds and leasing income get exemptions.
[218] Trades on IFSC exchanges in foreign currency carry no securities or commodities transaction tax.
[225] The island, tested. Question one: how many IFSCs may Government approve inside one SEZ?
[235] Only one, under Section eighteen of the SEZ Act, two thousand five.
[240] Question two: does non-resident status under FEMA exempt an IFSC unit from all other Indian laws?
[251] No, domestic laws still apply unless specifically exempted.
[255] Hold this one line: one IFSC per SEZ, non-resident only for FEMA, twenty of twenty-five tax-free.
## Chapter 2 · IFSCA and the Regulatory Framework
[263] Who regulates the island? First, in what year was GIFT City IFSC notified and operationalised?
[273] Twenty fifteen, not twenty nineteen. Now let us answer Deccan Bank's regulator question.
[279] Does RBI still license and regulate an Indian bank's GIFT City unit?
[287] That ended in twenty twenty. Today one unified regulator governs IFSCs: the International Financial Services Centres Authority, or IFSCA.
[298] Set up on twenty-seven April twenty twenty under the IFSCA Act, twenty nineteen, it sits at GIFT City, Gandhinagar.
[306] Keep two Acts apart, because options mix them. An IFSC itself is approved under section eighteen of the SEZ Act, two thousand five; the regulator, IFSCA, was created by the IFSCA Act, twenty nineteen.
[321] December twenty twenty-six even asked how the Authority is made up: nine members, a chairperson, one each from RBI, SEBI, IRDAI and PFRDA, two from the Finance Ministry and two more. The chairperson and the members who are not ex-officio serve three years.
[340] Watch four badges merge into one: IFSCA took over the powers of RBI, SEBI, and the insurance and pension regulators, IRDAI and PFRDA, from October twenty twenty.
[352] In November twenty twenty, IFSCA's Banking Regulations superseded RBI's twenty fifteen IBU circular.
[359] So IFSCA, not RBI, licenses IBUs and approves IBU derivatives. One desk, one rulebook, no regulatory ping-pong.
[370] Who licenses an IBU came up in June twenty twenty-three, December twenty twenty-four and December twenty twenty-six. The older papers asked it in one line; the newer ones hide prior RBI permission inside a set of statements, so read each one.
[386] An IBU follows IFSCA's Banking Handbook plus its parent's home-regulator norms, unless IFSCA specifies otherwise.
[395] Every Banking Unit follows IFSCA's twenty twenty-two Anti-Money Laundering, Counter-Financing of Terrorism, and KYC Guidelines under PMLA.
[405] Catch two safety-net traps. First, Lender of Last Resort support from RBI is not available.
[411] Second, are IBU deposits insured by DICGC, the Deposit Insurance and Credit Guarantee Corporation, up to five lakh rupees like domestic branch deposits?
[426] Older rules said no deposit insurance at all. Today IFSCA says they are insured only where the DICGC Act applies, so never assume cover.
[436] Also, RBI's Banking Ombudsman does not cover IBUs, and IBU loans are excluded from Priority Sector Lending.
[444] The regulator, tested. Question one: which four domestic regulators did IFSCA replace inside the IFSC?
[457] RBI, SEBI, IRDAI, and PFRDA, from October twenty twenty.
[463] Question two: if an IBU faces a dollar liquidity crunch, can it borrow emergency liquidity from RBI?
[473] No. Lender of last resort support is not available; the parent bank supports it.
[479] Write one clean rule beside it: IFSCA merges four badges into one, AML applies, no RBI lender of last resort.
## Chapter 3 · Setting Up IBUs, Prudential Ratios, and What They Can and Cannot Do
[489] Earlier, when we looked at the regulator: does an IBU follow only IFSCA rules, or also its home regulator?
[499] Both: IFSCA norms plus its home regulator's directions unless IFSCA specifies otherwise.
[507] Now let us set up Deccan Bank's IBU. Indian banks, excluding co-operative banks, and foreign banks apply via SWIT, the Single Window IT System.
[517] So public and private sector Indian banks that deal in foreign exchange can both apply, and so can foreign banks; only co-operative banks are left out. A statement saying private banks cannot open an IBU is false.
[531] And keep the name straight: IBU means IFSC Banking Unit, not International Business Unit, as one recalled paper put it.
[539] Since July twenty twenty-three, a bank may open an IBU branch or an IBC, IFSC Banking Company, subsidiary.
[548] Write this down: minimum regulatory capital is twenty million dollars for an IBU at parent level, and fifty million for an IBC.
[557] That twenty million dollar figure is the single most asked point here: July twenty twenty-four, December twenty twenty-four, and several shifts in June twenty twenty-six.
[567] Note that the old one-IBU-per-bank limit was omitted in July twenty twenty-three.
[574] Some recall answers still pick only one IBU per IFSC. That was the old rule, before July twenty twenty-three; don't fall for it.
[583] The parent bank must submit a home-regulator No Objection Letter and a Letter of Comfort promising liquidity support.
[591] So the licence comes from IFSCA; RBI, as the home regulator of an Indian bank, gives only the No Objection Letter. A statement asking for prior RBI permission reflects the old twenty fifteen circular.
[605] An IBU's non-individual liabilities are exempt from CRR and SLR.
[611] By contrast, an IBC subsidiary must maintain statutory reserves under the Banking Regulation Act and RBI Act.
[618] For individual deposits, an IBU maintains a daily Retail Deposit Reserve Ratio, or RDRR, at three percent of previous-day balances.
[629] Liquidity Coverage Ratio, LCR, and Net Stable Funding Ratio, NSFR, apply, and with IFSCA's prior approval, both may be maintained at parent level.
[640] Older books give exposure limits of five and ten percent of the parent's Tier one. Today they follow IFSCA's directions and the parent's home rules.
[649] In the exam, answer by today's rule. If the options show only the old figure, the question uses the old rule, so pick it.
[658] Worked sum: Deccan Bank's IBU holds twelve million corporate deposits, and four point five million of individual deposits from NRIs such as Meera, an engineer in Singapore.
[669] Corporate deposits are exempt from RDRR. Three percent is times zero point zero three: key four point five million times zero point zero three, one hundred thirty-five thousand dollars.
[681] Try another: resident individuals two point five million, plus one point five million from NRIs. RDRR?
[693] Three percent of four million: one hundred twenty thousand dollars.
[697] Your turn, fifteen seconds. Individual deposits eight million, corporate deposits twenty million. Find the RDRR.
[722] Corporate deposits are exempt, so three percent of eight million: two hundred forty thousand dollars.
[731] Now the IBU can and cannot table. IBUs operate in fifteen specified foreign currencies, expanded from eleven in July twenty twenty-four.
[742] Cash transactions are barred. Companies and other entities hold current and term deposits only.
[749] Older books say IBUs take no savings accounts and no individuals' deposits. Today individuals may hold current, savings or term deposits.
[758] An IBU keeps a separate Nostro account and one Special Non-Resident Rupee account funded from foreign currency for administrative expenses.
[768] It cannot enter Indian domestic call, notice, term money, domestic forex, or Indian payment systems.
[775] The December twenty twenty-three paper used this as the wrong statement in a which-is-incorrect question, hidden next to true points like the CRR and SLR exemption.
[785] Permitted business includes ECBs, trade finance, factoring, forfaiting, aircraft leasing, ADR escrow, derivatives, and underwriting overseas rupee bonds.
[797] Deals with residents in India are allowed only where FEMA permits.
[801] The banking unit, tested. Question one: minimum capital for an IBU versus an IBC?
[811] Twenty million dollars at parent level for an IBU, and fifty million for an IBC.
[816] Question two: can Deccan Bank's IBU take cash from Meera or lend in Mumbai's domestic call money market?
[826] Neither: cash is banned, and IBUs are ring-fenced from domestic money markets.
[832] Say it in one short line: twenty million dollars for an IBU, fifty million for an IBC, three percent RDRR on individuals, cashless and ring-fenced.
## Chapter 4 · FPI Relaxations at GIFT City and 2024–2026 Updates
[843] Quick check from the IBU rules: how many specified foreign currencies may an IBU transact in since July twenty twenty-four?
[853] Fifteen, after adding the Swedish, Norwegian and Danish crowns and the New Zealand dollar.
[859] Now the FPI relaxations card. IFSC exchanges trade for most of the day and night.
[866] FPIs trade non-agri commodity derivatives, equity and currency derivatives, and Masala Bonds with zero securities or commodities transaction tax, STT and CTT, and zero capital gains tax.
[879] Onboarding is lighter, and foreign investors can trade through a nominee account structure.
[884] Ordinary FPIs must keep NRI, OCI and resident money below fifty percent of the corpus.
[890] For GIFT City FPIs regulated by IFSCA, SEBI allows up to one hundred percent NRI, OCI, and resident corpus.
[900] Now lock in three fresh RBI updates up to December twenty twenty-six.
[905] July twenty twenty-four: RBI allowed all permissible LRS remittances into IFSC foreign-currency accounts, for every permissible purpose.
[915] October twenty twenty-five: exporters with an IFSC foreign-currency account get three months to repatriate unused balances, against the end of the next month elsewhere.
[926] October twenty twenty-six: AD Category-One banks with an IBU may offer rupee non-deliverable derivatives to non-residents only for hedging.
[935] Funds and markets, tested. Question one: maximum aggregate NRI and OCI corpus in a GIFT City FPI?
[946] Up to one hundred percent, if the FPI meets SEBI's disclosure or pooling conditions; elsewhere, below fifty percent.
[954] Question two: how long may an Indian exporter keep unutilised export proceeds in an IFSC bank account?
[964] Up to three months from receipt under the October twenty twenty-five FEMA amendment. Keep this line with you: up to a hundred per cent NRI corpus in GIFT City FPIs, and three months for exporters.
## Close
[977] Deccan Bank's case is settled: IFSCA licenses its IBU with twenty million capital, and FEMA treats it as non-resident.
[986] Mixed check: can an AD Category-One bank with an IBU offer a speculative rupee non-deliverable derivative contract, NDDC, to a non-resident now?
[999] No. Since October twenty twenty-six, RBI allows rupee NDDCs to non-residents only for hedging.
[1007] Before the round, one branch file in today's style. Deccan Bank's IBU closed yesterday with eighteen million dollars of corporate term deposits, seven million of inter-bank borrowings, eight point four million of NRI individual deposits, and three point six million of resident individuals' LRS deposits.
[1025] Step one: which deposits attract the three per cent RDRR, and how much must it hold today?
[1037] Only deposits from individuals. Eight point four plus three point six is twelve million dollars; three per cent of twelve million is zero point three six million, three hundred sixty thousand dollars.
[1049] Step two: it now holds two hundred ninety-five thousand dollars in eligible foreign-currency Nostro balances and investment-grade sovereign bills. What must the treasury add before close?
[1065] Three hundred sixty thousand minus two hundred ninety-five thousand: sixty-five thousand dollars.
[1071] Step three: Deccan Bank wants to turn this IBU into an IFSC Banking Company subsidiary. If twenty-four million dollars of capital is allocated today, how much more must it bring, and what changes on reserves?
[1091] An IBC needs fifty million: fifty minus twenty-four is twenty-six million dollars more. And as a subsidiary it loses the IBU's CRR and SLR exemption: statutory reserves apply under the Banking Regulation Act and the RBI Act.
[1109] Step four: an Indian exporting company asks the IBU for a savings account. Can it have one?
[1118] No. Companies and other entities get current and term deposits only; savings accounts are for individuals.
[1125] Now the past-exam round: four questions in today's forms.
[1130] Question one, three statements. One: an IFSC is approved under section eighteen of the SEZ Act. Two: private sector Indian banks cannot open an IBU. Three: a bank may open only one IBU per IFSC. Which are correct?
[1152] Only one. Private banks are eligible, and the one-IBU limit went in July twenty twenty-three.
[1159] Question two, the negative form. Which is not allowed for an IBU: underwriting overseas rupee bonds, an individual's savings account, joining an Indian payment system such as RTGS, or one Special Non-Resident Rupee account for its expenses?
[1181] Joining RTGS. IBUs are kept out of domestic money, forex and payment systems.
[1188] Question three: an officer says that for an Indian bank's IBU, RBI grants the licence, RBI stands as lender of last resort, and DICGC insures its deposits up to five lakh rupees. How many of the three are right?
[1208] None. IFSCA grants the licence, there is no lender-of-last-resort support, and deposit cover can never be assumed: it applies only where the DICGC Act applies.
[1219] Question four, three statements. One: an IFSC unit may deduct all its eligible income for twenty consecutive years of its choice out of twenty-five. Two: an IBU keeps CRR and SLR on deposits from companies. Three: eligible foreign-currency trades on IFSC exchanges pay no Securities Transaction Tax. Which are correct?
[1247] One and three. Only individuals' deposits carry a reserve at an IBU, the three per cent RDRR.
[1254] Four topics today. Name them to yourself before I say them.
[1263] Special zone IFSC, IFSCA replacing four regulators, IBU with twenty million capital, and FPIs at GIFT City.
[1272] You can now handle every sub-topic on IFSC scope, GIFT City, IFSCA, IBUs, and FPIs as at December twenty twenty-six.
[1283] Homework: an IBU holds six point two million dollars of individual deposits. Find the RDRR.
[1292] Next class, back onshore: an airport money-changer, a bank branch, and a travel agent all sell dollars, and we see who licensed each one.
[1302] That is our tour of the special zone complete. Leave GIFT City here for today; the next OfficerOS class brings us back onshore.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
