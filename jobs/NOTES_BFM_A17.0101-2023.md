# Write the notes of one class: CAIIB Bank Financial Management · class A17: NRE, NRO, FCNR(B), SNRR and RFC Accounts with TDS and Interest Sums · 2027-01-01 20:23 IST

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
"id": "A17", "video" and "rule" exactly as: {"video": "k9VpPnJZyho", "rule": "Rules as at 31 December 2026"}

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
[0] Meera, a nurse in Dubai, sends her salary to Kochi and collects rent from her Kochi flat, and she wants to put both into one NRE account. Today money comes home from abroad, sorted into four neat drawers.
[15] Last class's homework first: sixty thousand fees, forty thousand ODI, fifty thousand loan. What's left in her jar?
[28] One hundred thousand dollars. One more from last class: maximum cash allowed when buying travel forex?
[38] Below fifty thousand rupees per journey. Today matters: NRI accounts have come up in almost every recent paper, December twenty twenty-six most of all.
[48] By the end, you'll fill the whole four-account table from memory. No heavy jargon, just one cabinet.
## Opening
[55] Back to Meera at your Kochi branch. She sends salary from Dubai and collects rent from her Kochi flat.
[61] She asks your counter whether she can put both her salary and her flat rent into one NRE account.
[71] Rent into NRE, yes or no? Or does rent belong in NRO? Keep your answer; you'll have the exact rule shortly.
## Chapter 1 · Who the accounts are for: NRI, PIO, OCI, and OCBs
[82] Who can open these drawers? Under FEMA section two-v, a resident stayed over one-eighty-two days last financial year.
[90] Many think you stay resident until a hundred and eighty-two days pass. Wrong. Leave for a job, business, or an uncertain stay: non-resident at once.
[100] What about Indian students going abroad to study? RBI treats them as NRIs under FEMA on stay and uncertain-period grounds.
[109] Anyone not resident is a person resident outside India under section two-w. Quick check: is Meera an NRI on day one?
[120] Yes. Under the Deposit Regulations, an NRI is a non-resident Indian citizen. Non-resident plus Indian passport equals NRI.
[131] Next: PIO, Person of Indian Origin. A non-resident foreign citizen, excluding Pakistan and Bangladesh, with Indian lineage or an Indian spouse.
[141] OCI, Overseas Citizen of India, under Citizenship Act section seven-A sits inside PIO. A foreign spouse needs two years' registered marriage.
[152] Remember nine January twenty-fifteen: the old PIO card scheme ended, and all PIO cardholders were deemed OCI cardholders.
[161] Careful: an OCI is a foreign national, not an Indian citizen. One last acronym: OCB, Overseas Corporate Body.
[170] OCBs were overseas firms owned sixty percent plus by NRIs. On sixteen September two thousand three, RBI derecognised them.
[179] No OCB can open fresh accounts today. Incorporated erstwhile OCBs invest fresh funds only via FDI with RBI clearance.
[189] Who counts as an NRI? One: Meera leaves for a Dubai job today. When does she become non-resident under FEMA?
[200] Immediately, on departure. Two: is an OCI cardholder an Indian citizen?
[208] No, a foreign national. Three, a relic from the past: can a newly formed OCB open an NRO account today?
[220] No, derecognised in two thousand three. Hold this short rule: NRI holds an Indian passport, OCI is a foreign national, OCB closed in two thousand three.
## Chapter 2 · The four drawers: money in, money out, and the POA limit
[232] Now open the four drawers. A date to start: which year did RBI derecognise OCBs?
[242] Two thousand three. Meet the cabinet: NRE, Non-Resident External; NRO, Non-Resident Ordinary; FCNR B, Foreign Currency Non-Resident Bank; and SNRR.
[256] NRE and FCNR B are only for NRIs and PIOs or OCIs. NRO and SNRR accept any non-resident.
[265] Joint holding: NRE and FCNR B may be joint with other NRIs. A resident joins only if a relative, on former-or-survivor basis.
[276] Watch the exact words. With a resident joint holder, it is former-or-survivor, the NRI as the former. Never either-or-survivor. If the resident later moves abroad and becomes an NRI too, the two can hold it jointly as NRIs.
[292] That relative operates only via Power of Attorney during the holder's life. NRO allows any resident on former-or-survivor basis.
[301] Nomination is allowed too. If the nominee lives abroad, the bank may send the balance of a deceased holder's NRE account to that non-resident nominee.
[310] NRE and NRO are rupees: savings, current, recurring, or fixed deposits. Minimum fixed deposit: one year NRE, seven days NRO.
[320] Many think FCNR B can be a dollar savings account. Wrong. FCNR B is freely convertible currency, fixed deposit only, one to five years.
[331] Drawer four: SNRR, Special Non-Resident Rupee account. Rupees only, freely repatriable, and strictly non-interest-bearing.
[341] Write this down: older books are outdated on SNRR. The old seven-year cap ended in January twenty twenty-five.
[348] From June twenty twenty-six, RBI dropped the business-interest and tenure rules, and allowed NRO to SNRR transfers within one million dollars.
[357] Back to Meera's salary and rent. Foreign salary goes straight into NRE, fully repatriable. What about her Kochi flat rent?
[369] Her Kochi flat rent goes into NRO, because it is Indian income. And what about dollar notes she brings in person on a visit? Those can go into NRE, with a Currency Declaration Form where customs needs one.
[381] Any Indian income, such as rent, pension, or LRS rupee gifts, enters NRO. And on moving abroad, your existing resident account becomes NRO.
[393] Sale money from an inherited flat in India also goes into NRO, never straight into NRE. From there it goes out within the yearly one-million-dollar cap.
[404] This NRE versus NRO split has come up again and again: June twenty twenty-three, December twenty twenty-three, June twenty twenty-six and December twenty twenty-six.
[415] The exception: local current income, such as rent, dividend, or pension, may enter NRE if verified and tax is paid.
[424] One small NRE rule that got asked in June twenty twenty-six: a bank may let an NRE savings account run short by up to fifty thousand rupees, for at most two weeks, cleared by money from abroad or another NRE or FCNR B account.
[440] What leaves NRO abroad? Current income is freely repatriable after tax. Balances and asset sales cap at one million dollars per financial year.
[450] Quick check. Meera remits six hundred thousand dollars from an inherited flat sale, plus two hundred thousand dollars rent. What cap remains?
[463] Four hundred thousand dollars. Rent is current income, outside the cap. Only the six hundred thousand sale uses the one-million limit.
[473] Watch the tax-form trap on NRO repatriation. Under Income-tax Rules twenty twenty-six, Rule two-twenty replaced Rule thirty-seven BB.
[483] Form one-forty-five replaces fifteen CA; Form one-forty-six replaces fifteen CB, the CA certificate needed above five lakh rupees.
[496] One more trap: Power of Attorney holders. Meera's brother holds her NRE POA. He can pay local bills and remit to Meera herself.
[505] Can he gift five lakh or remit to a friend? Never. POA holders cannot gift, pay third parties abroad, or transfer between NRE accounts.
[515] Notice how the asking has changed. Earlier papers asked a one-line definition. Now joint holding and Power of Attorney sit inside a branch story or a three-statement check.
[526] Note one loan line: rupee loans against NRE deposits cannot be repatriated abroad. All NRI loans come next class.
[536] Drawer by drawer. One: tenure band of an FCNR B deposit?
[544] One to five years, fixed deposit only. Two: can an NRE POA holder gift rupees to a resident?
[554] No, gifting is barred. Three, a new door since June twenty twenty-six: can an NRI transfer NRO funds to SNRR?
[566] Yes, within one million. Put one crisp line on the board: FCNR B is term-only one to five, NRO caps at one million with Forms one-forty-five and one-forty-six, and POA never gifts.
## Chapter 3 · Tax, exchange risk, and FCNR(B) interest sums
[581] Tax, exchange risk, and FCNR B math next. Warm-up: which account lets a non-relative resident join on former-or-survivor basis?
[595] NRO. Now, who carries exchange risk? Look at the currency on the deposit receipt.
[602] NRE is in rupees. If the rupee weakens before Meera converts back, she loses. So in NRE, the depositor bears exchange risk.
[611] FCNR B is in dollars. The bank must return exact dollars whatever the rupee does. So in FCNR B, the bank bears exchange risk.
[622] A classic trap: dollars sent abroad from a dollar FCNR B deposit involve no conversion at all, so ignore any rupee rates planted in the question.
[633] Rate ceilings today: NRE and NRO rates cannot be higher than the bank's comparable domestic rupee term deposits.
[641] FCNR B ceilings: Overnight Alternative Reference Rate, ARR, or Swap plus two-fifty basis points for one to under three years, plus three-fifty for three to five.
[654] Older books quote LIBOR-based ceilings here. LIBOR has ended; today it is the overnight ARR or swap rate, plus two-fifty or three-fifty basis points.
[664] Watch the date trap. In June twenty twenty-six, RBI briefly lifted three-year NRE and FCNR B ceilings with CRR, SLR, and swap relief.
[675] That window ended thirty-one August twenty twenty-six; December twenty twenty-four's hike ended March twenty twenty-five. Normal ceilings apply today.
[685] Tax under the Income-tax Act, twenty twenty-five: NRE interest is exempt, as long as you are a FEMA non-resident.
[693] FCNR B interest is exempt for non-residents, and for RNORs, people who are Resident but Not Ordinarily Resident; we meet them later in this class. Many think NRO interest is tax-free too. Wrong.
[707] NRO interest suffers TDS: thirty percent, plus surcharge, plus four percent cess, unless a tax treaty gives a lower rate.
[716] Quick sum: one lakh interest, no surcharge. Thirty percent is thirty thousand; four percent cess is twelve hundred. Total TDS?
[730] Thirty-one thousand two hundred rupees; net sixty-eight thousand eight hundred. Common mistake: stopping at thirty thousand and forgetting the four percent cess.
[740] Now FCNR B interest rules: three-sixty days a year, compounded every one-eighty days plus remaining actual days, and six-month floating reset.
[751] Breaking FCNR B before one year pays zero interest. Overdue deposits renewed within fourteen days earn the lower rate. Interest rounds to two decimals.
[764] The one-to-five-year band, and no interest below one year, came up in December twenty twenty-four, December twenty twenty-five, June twenty twenty-six and December twenty twenty-six.
[775] Worked sum. Meera deposits twenty thousand dollars in FCNR B for one year, three-sixty-five days, at five percent.
[782] First one-eighty days. On the calculator: twenty thousand, times zero point zero five, times one-eighty, divided by three-sixty: five hundred. New principal: twenty thousand five hundred.
[795] Next one-eighty days at five percent: twenty thousand five hundred times zero point zero five times one-eighty divided by three-sixty equals five hundred twelve point five zero.
[806] Principal is twenty-one thousand twelve point five zero. Five extra days at five percent: times zero point zero five times five divided by three-sixty equals fourteen point five nine.
[818] Add fourteen point five nine: maturity is twenty-one thousand twenty-seven point zero nine. Total interest: one thousand twenty-seven dollars and nine cents.
[827] Simple five percent gives one thousand flat, twenty-seven dollars short. Your turn: ten thousand dollars, three-sixty-five days, at four percent. Pause and work it out.
[849] First one-eighty days: two hundred. Next one-eighty: two hundred four. Last five days on ten thousand four hundred four: five point seven eight.
[858] Total interest: four hundred nine point seven eight; maturity: ten thousand four hundred nine point seven eight. Not four hundred flat.
[867] Who carries what. One: who bears exchange risk in an NRE account?
[875] The depositor. Two: an FCNR B deposit breaks after nine months. How much interest is paid?
[885] Zero. Three: on thirty-one December twenty twenty-six, is the three-to-five-year FCNR B ceiling plus five hundred or plus three-fifty?
[897] Plus three-fifty. Hold one simple rule here: NRE risk stays with the depositor, FCNR B risk sits with the bank, compounded every one-eighty days on a three-sixty-day year.
## Chapter 4 · Coming home: RFC, RFC(D), and NRI facilities
[911] Meera comes home for good. Before she does: what is the base TDS rate on NRO interest before cess?
[921] Thirty percent. When Meera returns permanently, her NRO becomes a normal resident rupee account.
[928] Her NRE immediately becomes resident rupee, or moves into a fifth drawer, Resident Foreign Currency, RFC, with zero penalty.
[937] Her FCNR B fixed deposit may run to maturity at the contracted rate, then convert to resident rupee or RFC.
[946] RFC is for returning NRIs, in foreign currency, as savings, current, or fixed deposit. Freely repatriable, and banks set their own rates.
[956] Do not confuse RFC with RFC D, Resident Foreign Currency Domestic. Any resident individual opens RFC D for unspent travel notes or foreign gifts.
[968] RFC D is strictly a non-interest-bearing current account. Monthly inflows must convert to rupees by the last day of the next calendar month.
[977] Tax shield: under section six, sub-section thirteen, you are RNOR if non-resident nine of ten years, or in India up to seven-twenty-nine days in seven.
[989] While RNOR, FCNR B and RFC interest stay tax-free. NRE exemption stops on day one. Once ROR, Resident and Ordinarily Resident, RFC is taxable.
[1002] Facility headlines. Shares on repatriation basis: since June twenty twenty-six, each NRI holds under ten percent; all together, at most twenty-four.
[1014] Old books say five and ten percent. Non-repatriation investment counts as domestic, but not in Nidhi companies, the mutual-benefit kind, nor in agriculture, real estate business, or farm houses.
[1027] Property: NRIs and OCIs may buy residential or commercial property via banking channels or NRI accounts, never traveller's cheques or notes.
[1037] They cannot buy or receive by gift agricultural land, farm houses, or plantations; they can only inherit them. Repatriation caps at two forex-funded residential properties.
[1049] Coming home, tested. One: can a returning NRI let FCNR B run to maturity at the contracted rate?
[1060] Yes. Two: does an RFC D account earn interest?
[1067] No, non-interest-bearing current account only. Three, land with a catch: can an OCI buy a coffee plantation in Coorg using NRE funds?
[1080] No, plantations can only be inherited. Keep one short line on the board: RFC earns and stays tax-free while RNOR, RFC D pays nothing and clears next month.
## Close
[1093] Back to Meera: salary enters NRE; rent enters NRO, and enters NRE only when verified and tax-paid.
[1104] Now a branch case in today's style, where you work out each figure yourself.
[1109] Mr Suresh, an Indian citizen, has worked in London for eight years. Next month he returns home for good. He walks into South Bank's Pune branch.
[1118] First, his NRO fixed deposit matures today with two lakh fifty thousand rupees of interest. No surcharge, no treaty certificate. Total TDS, and the net interest credited? Stop the video here if you'd like to press the keys yourself.
[1144] Thirty per cent: seventy-five thousand. Four per cent cess on that: three thousand. Total TDS seventy-eight thousand rupees, thirty-one point two per cent. Net credited: one lakh seventy-two thousand.
[1157] Second, he holds a one-year FCNR B deposit of forty thousand dollars at four point five per cent, three hundred and sixty-five days, maturing in three months. Pause the video to work it out: must he break it on return, and what will it pay at maturity?
[1185] No need to break it. An FCNR B deposit may run to maturity at the contracted rate, even after he returns.
[1192] The sum. First one hundred and eighty days: forty thousand at four point five per cent times one-eighty divided by three-sixty, nine hundred. Principal forty thousand nine hundred. Next one-eighty days: nine hundred and twenty point two five. Principal forty-one thousand eight hundred and twenty point two five.
[1211] Last five days: forty-one thousand eight hundred and twenty point two five, at four point five per cent, times five divided by three-sixty: twenty-six point one four. Maturity: forty-one thousand eight hundred and forty-six dollars and thirty-nine cents.
[1227] Before the mixed check, a past-exam round of four.
[1230] One, a three-statement check. One: an NRI can add his resident father to an NRE account on either-or-survivor basis. Two: a resident Power of Attorney holder on an NRE account can pay the holder's local bills. Three: that holder can remit money abroad to the account holder himself. Which hold true?
[1257] Two and three. With a resident, it is former-or-survivor only.
[1261] Two, a mini-case. Kavita leaves Bengaluru for a two-year master's in Munich. Her elder brother, who works in Muscat, visits Bengaluru for two months. What happens to Kavita's savings account, and to her brother's NRE account?
[1280] Kavita's becomes NRO: a student going abroad is a non-resident under FEMA. Her brother's NRE carries on: a short visit changes nothing; only a permanent return does.
[1293] Three. How much may a bank let an NRE savings account run short, and for how long?
[1302] Up to fifty thousand rupees, for at most two weeks.
[1306] Four. An NRI sells a flat he inherited in Chennai. Which account takes the sale money: NRE or NRO?
[1318] NRO. From there it can go abroad within one million dollars a financial year.
[1324] Mixed check. One: which account pays zero interest and allows NRO transfers within one million dollars since June twenty twenty-six?
[1336] SNRR. Two: which account allows any resident as a joint holder on former-or-survivor basis?
[1346] NRO. Three: which accounts stay tax-free while RNOR after permanent return?
[1356] FCNR B and RFC. Now recall the five drawers from memory. First: NRE?
[1366] Rupees, all forms, repatriable, tax-free for FEMA non-resident, depositor bears FX risk. Second: NRO?
[1379] Rupees, Indian income, thirty-one point two percent TDS, one-million cap with Forms one-forty-five and one-forty-six. Third: FCNR B?
[1393] Foreign currency, fixed deposit only, one to five years, bank bears FX risk, three-sixty-day year, one-eighty-day compounding. Fourth: SNRR?
[1408] Rupees, non-interest-bearing, repatriable, no seven-year cap, NRO transfers allowed within one million. Fifth: RFC?
[1421] Returning NRI's foreign currency drawer, freely repatriable, tax-free while RNOR. That's the full five-drawer picture; loans come next class.
[1431] Homework: draw the five drawers from memory, and solve twenty-five thousand dollars FCNR B for three-sixty-five days at four percent.
[1439] Next class: what happens when an NRI pledges these deposits for a loan, or takes a housing loan in India.
[1446] That's the four drawers and the homecoming drawer sorted. Put your notes away, rest up, and I'll meet you in the next class here on OfficerOS.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
