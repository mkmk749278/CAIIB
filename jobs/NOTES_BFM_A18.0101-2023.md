# Write the notes of one class: CAIIB Bank Financial Management · class A18: Resident or NRI? FEMA vs Income-tax Act 2025, NRI Loans and Property · 2027-01-01 20:23 IST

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
"id": "A18", "video" and "rule" exactly as: {"video": "bMtpzm9maJI", "rule": "Rules as at 31 December 2026"}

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
[0] Vikram, an Indian engineer in London for six years, resigns and returns permanently to Pune on one November twenty twenty-six, asking whether his NRE deposit can wait until March. Today we open two doors, FEMA and Income-tax, and settle NRI loans.
[19] Homework first: twenty-five thousand dollars in FCNR B for three-sixty-five days at four percent. Total interest?
[33] One thousand twenty-four dollars and forty-five cents, maturity twenty-six thousand twenty-four point four five. And from two classes back: the LRS limit for a year?
[47] Two hundred fifty thousand dollars per financial year. Today matters: papers from twenty twenty-three to twenty twenty-six asked these loans, and several NRI cases.
[58] By the end, you will classify any returning NRI under both laws and answer every deposit-loan and housing-loan trap.
## Opening
[67] Put Vikram's file on the board: Indian engineer in London for six years, returning permanently to Pune on one November twenty twenty-six.
[75] He walks into your branch with an NRE deposit and asks whether he is resident today, and whether he can keep his NRE account till March.
[86] Do FEMA and Income-tax give the same verdict? Keep your answer; let's open Door one and Door two to see why they don't.
## Chapter 1 · Door one: FEMA residency
[97] Door one, FEMA section two-v. The base rule looks backwards: more than one-eighty-two days in India during the preceding financial year.
[107] Many think "one-eighty-two days" settles FEMA residency. Wrong. Two intention limbs override the day count immediately, going out and coming in.
[117] Going abroad under section two, clause v, sub-clause one-A: leave for employment, business, or an uncertain period, and you become non-resident on Day one.
[128] That uncertain-period limb also covers Indian students going abroad to study: under FEMA, they are non-resident from the day they leave.
[137] December twenty twenty-six set a case on exactly this: a son working in the US and a daughter going there to study.
[145] Returning to India under section two, clause v, sub-clause one-B: come back for employment, business, or an uncertain period, and you become resident on Day one.
[156] Quick check: Vikram returns permanently on one November. Is he a FEMA resident on one November?
[165] Yes, immediately. So his NRE account cannot wait till March; it must convert to resident rupee or RFC right away.
[173] Now the tourist trap. A non-resident visits India for two hundred days on a family holiday or tourist visa. FEMA resident or non-resident?
[186] Still non-resident. Without intention to stay for an uncertain period, even two hundred days keeps you non-resident under FEMA. The onus of proof is yours.
[197] Door one, tested. One: which year does FEMA's base one-eighty-two-day count examine, current or preceding?
[208] Preceding financial year. Two: does a foreign national staying two hundred days on a tourist visa become a FEMA resident?
[219] No, no uncertain-period intention. Three, the return date: Vikram returns permanently on one November. When must his NRO redesignate?
[233] Immediately on return. Hold this one line: FEMA looks back and reads intention, permanent leave or return flips day one.
## Chapter 2 · Door two: Income-tax Act, 2025 residency
[242] Door two, the Income-tax Act, twenty twenty-five. A FEMA warm-up first: who carries the onus of proving residential status?
[255] The individual. From one April twenty twenty-six, the Income-tax Act, twenty twenty-five replaced "previous year" with one clean term: "tax year", section three, sub-section one.
[267] Unlike FEMA, Income-tax ignores intention and counts current tax-year physical days. Under section six, sub-section two, you are resident if you meet either basic test.
[279] Test A: one-eighty-two days in that tax year. Test B: sixty days plus three-sixty-five days in four preceding tax years.
[288] Watch how newer papers frame it: not a straight definition, but "Test A or Test B" against "both A and B". Meeting either one makes you resident.
[299] And don't mix the two doors. FEMA counts more than one-eighty-two days in the preceding financial year. Income-tax counts one-eighty-two days or more in the current tax year.
[309] Two exceptions drop the sixty-day test, leaving only one-eighty-two days: an Indian citizen leaving for employment or Indian ship crew, section six, sub-section three.
[320] And an Indian citizen or PIO visiting India, section six, sub-section four. Wait, there is a high-income twist under section six, sub-section five.
[331] If that visitor has non-foreign income above fifteen lakh, one-twenty days replaces sixty, plus three-sixty-five in four prior years.
[340] Meet Deemed Resident, section six, sub-section seven, formerly six-one-A: Indian citizen, Indian income above fifteen lakh, not liable to tax elsewhere.
[351] One carve-out, section six, sub-section eight: a person already resident under the normal tests is not called deemed resident.
[360] Deemed Resident came up again and again in June twenty twenty-five.
[364] The examiner now splits the income: Indian rent, profit from a business controlled in India, and a foreign salary. You add only the Indian streams yourself, and compare with fifteen lakh.
[376] Zero days in India required. And remember the trap: never cite the repealed nineteen-sixty-one section numbers; cite six-two, six-five, six-seven, and six-thirteen.
[391] Next: RNOR, section six, sub-section thirteen. Four ways in: non-resident nine of ten prior years, or up to seven-twenty-nine days in seven.
[403] Ways three and four: a high-income visitor staying one-twenty to one-eighty-one days under six-five, or a Deemed Resident under six-seven. Both are automatically RNOR.
[415] RNOR conditions came up in December twenty twenty-four and June twenty twenty-five.
[420] Two favourite traps in not or except questions. Stayed outside India more than one-eighty-two days is not an RNOR condition at all. Read each condition word by word.
[433] Why does RNOR matter? Under section five, an ROR pays tax on global income; an NR pays only on Indian income.
[442] An RNOR pays on Indian income, plus foreign income only if from a business controlled in or profession set up in India.
[451] Count Vikram's days from one November to thirty-one March: thirty plus thirty-one plus thirty-one plus twenty-eight plus thirty-one equals one-fifty-one days.
[461] One-fifty-one is below one-eighty-two, and Vikram stayed only one-twenty days in four prior years. Under Income-tax he is Non-Resident, while FEMA resident.
[473] Door two, tested. One: new section number for Deemed Resident under the Income-tax Act, twenty twenty-five?
[483] Section six, sub-section seven. Two: what Indian-source income threshold triggers Deemed Resident?
[493] Exceeding fifteen lakh rupees. Three, the one that fools most: is a Deemed Resident taxed on all global income as an ROR?
[505] No, automatically RNOR under section six, sub-section thirteen, clause c. Write one clean rule beside it: Income-tax counts this year's days; Deemed Resident and high-income one-twenty are RNOR.
## Chapter 3 · Loans to NRIs: against deposits and for housing
[520] Now loans to NRIs. But first: how many days in seven preceding years keeps a returning NRI in RNOR?
[531] Seven-twenty-nine days or less. Loans against NRE and FCNR B in India carry no regulatory ceiling, covering fund and non-fund facilities with usual margin.
[543] Loans against FCNR B deposits, overdrafts included, were asked in December twenty twenty-three.
[549] Two deposit-lien bars: never mark a lien on NRE savings deposits, and never lend against term deposits held at another bank.
[558] Write this down, five hard rules on deposit loans. One: domestic loan proceeds can never be repatriated outside India.
[567] Two: barred end-uses, including relending, real estate business, most farming and plantations. Since February twenty twenty-six, Regulation three-A adds TDR trading, Transferable Development Rights, chit funds, Nidhis, and farmhouses.
[583] Three: on third-party loans in India, there must be no direct or indirect foreign exchange consideration to the non-resident depositor.
[592] Four: repay by adjusting the deposit, inward remittance, or NRO. Five: premature withdrawal of the pledged deposit is barred while the loan runs.
[602] What about loans outside India? Overseas branches may lend abroad against NRE or FCNR B deposits in India, never against NRO deposits.
[612] Pricing: own-deposit loans are exempt from MCLR and EBLR, Marginal Cost of Funds-based Lending Rate and External Benchmark Lending Rate; third-party rupee loans against FCNR B must follow MCLR or EBLR.
[627] Resident borrower becomes NRI? The bank may continue the loan till maturity, repaid via inward remittance or NRE, FCNR B, or NRO.
[641] Housing loans to NRIs and OCIs. Many think NRIs can't borrow. Wrong: same quantum, margin, and tenor as residents.
[651] Resident-parity Loan-to-Value, LTV, slabs: up to thirty lakh, ninety per cent; thirty to seventy-five, eighty percent; above seventy-five, seventy-five percent. Stamp duty excluded above ten lakh.
[663] Worked sum: eighty-lakh Pune flat, plus five point six lakh stamp duty. Above seventy-five lakh, LTV is seventy-five percent. Press eighty lakh times zero point seven five.
[675] Sixty lakh max loan, twenty lakh margin. Adding stamp duty gives sixty-four point two lakh, which is barred. Your turn: sixty-lakh flat, eighty percent LTV?
[694] Forty-eight lakh loan, twelve lakh margin. Disbursal rule: never credit the housing loan to an NRE or FCNR B account, and disburse linked to construction stages.
[704] Security is equitable mortgage of the property. Four repayment sources: inward remittance, NRE, FCNR B or NRO, rent from that acquired flat, or a close relative's Indian bank account.
[718] Employer staff housing loans to NRI staff credit to NRO and allow repayment only via inward remittance or NRE, NRO, or FCNR B.
[728] Loans, tested. One: can a pledged FCNR B deposit be broken early while the loan is active?
[738] No, premature withdrawal is barred. Two: can an NRI pay housing loan EMIs from rent earned on that flat?
[748] Yes, expressly permitted. Three, across borders: can a bank's London branch lend pounds against an NRO deposit in Mumbai?
[760] Never against NRO. Say it in one short line: deposit loans stay in India with no early break, overseas never on NRO, housing matches resident LTV.
## Chapter 4 · Property and other N-R-I doors
[773] Property next. Can an NRI buy a farm house?
[780] No. He may buy any property except agricultural land, plantations and farm houses, from a resident or another NRI or OCI. Paid by inward remittance or a non-resident account; never traveller's cheques or currency notes.
[798] By gift, the same list, but only from a relative. By inheritance, anything, even farmland.
[806] Now the sale. Vikram bought his Pune flat with NRE money. Can the sale proceeds go abroad?
[816] Yes, because he paid in foreign exchange: inward remittance, NRE or FCNR B. Loan EMIs paid from these count too. For homes, two at most. Banks, and the exam, allow back the amount so paid.
[832] Bought from NRO money, or inherited? Then the NRO route: up to one million dollars a financial year. Some notes add a ten-year lock-in. There's none.
[843] Citizens of eleven listed countries, like Pakistan, Bangladesh and China, need RBI's approval to buy or sell, except on a lease up to five years. OCIs are exempt.
[856] Beyond property and shares: government securities, treasury bills, debt mutual funds and listed debentures. All allowed, even on repatriation basis.
[866] Capital in a firm or proprietorship? Non-repatriation only, and never in farming, plantations, print media or real estate business.
[876] And three don'ts: no new PPF account, no buying farmland, no trading in TDRs.
[884] Property, tested. One: can an OCI inherit a coffee plantation?
[892] Yes; inheritance has no list. Two, counting flats: Vikram sells three flats, all bought with NRE money. Proceeds of how many can go abroad this way?
[907] Two. The third goes through NRO, within one million dollars. Keep this line with you: buy anything but farmland, inherit anything, repatriate two forex-funded homes with no lock-in.
## Chapter 5 · Case study: Vikram returns from London (5 questions)
[921] Now a five-question exam case on Vikram. Warm-up: can housing loan proceeds be credited into an NRE account?
[932] Never. Vikram's profile: Indian citizen, abroad six years, returns one November twenty twenty-six, one-fifty-one days in India this tax year, one-twenty days in the four preceding years, and twenty lakh Indian consulting income.
[948] Question one: what is Vikram's FEMA status on one November twenty twenty-six, and what happens to his NRE account?
[961] FEMA resident on day one under section two, clause v, sub-clause one-B; his NRE must immediately become resident rupee or move to RFC.
[971] Question two: Vikram pays UK tax for twenty twenty-six to twenty-seven. What is his Income-tax status for Tax Year twenty twenty-six to twenty-seven?
[987] Non-Resident. One-fifty-one days is under one-eighty-two, and one-twenty prior days is under three-sixty-five. Since he is liable to UK tax, Deemed Resident does not trigger.
[999] Question three changes his story: suppose he moved from tax-free Dubai with twenty lakh Indian income and zero days in India. Status now?
[1013] Deemed Resident under section six, sub-section seven, and therefore automatically RNOR under section six, sub-section thirteen, clause c. His Dubai salary stays untaxed in India.
[1026] Question four: before returning, Vikram pledged his FCNR B for a rupee loan to his brother's Pune factory. What rules must the branch enforce?
[1041] No direct or indirect foreign exchange benefit to Vikram, no repatriation, no early withdrawal of the deposit, and MCLR or EBLR pricing.
[1051] Question five: Vikram takes an eighty-lakh-flat housing loan while NRI, then rents the flat out. Can that rent pay his EMIs?
[1065] Yes. Rent from the acquired property is an expressly permitted repayment source, up to his sixty-lakh maximum loan at seventy-five percent LTV.
[1074] Now a second branch case, in today's style, where you work out every figure yourself.
[1080] Meet Mrs Farida, an Indian citizen living in Dubai, with no days in India this tax year and no tax to pay anywhere else. She earns nine point five lakh rent from a Bengaluru house, eleven point five lakh profit from a consulting firm controlled from India, and forty-five lakh salary in Dubai.
[1098] Step one. What is her Indian-source income, her Income-tax status, and the income India taxes?
[1115] Nine point five plus eleven point five: twenty-one lakh. Above fifteen lakh, and she isn't resident under the normal tests, so she is a Deemed Resident under section six, sub-section seven, and so RNOR. India taxes the twenty-one lakh; the Dubai salary stays outside.
[1133] Step two. Her brother Rahul, an Indian citizen working in Singapore, visits India for forty-five days, then fifty, then forty, all in this tax year. In the four years before, he spent ninety-five, one hundred and ten, eighty-five and one hundred and five days here. His Indian income is seventeen point five lakh. Pause the video to total his days: what is his status?
[1167] This year: forty-five plus fifty plus forty, one hundred and thirty-five days. Four years before: ninety-five plus one-ten plus eighty-five plus one-oh-five, three hundred and ninety-five, which clears three hundred and sixty-five. His Indian income is above fifteen lakh, so the one-twenty-day test applies, and he meets it: resident. And with under one-eighty-two days, he is RNOR.
[1194] Step three. Mrs Farida buys a Bengaluru flat for sixty-eight lakh, plus four point seven six lakh stamp duty and registration. At South Bank's lending desk, work out all three: the largest housing loan, the margin, and her total cash outlay.
[1220] Stamp duty stays out. Sixty-eight lakh is in the eighty per cent slab: eighty per cent of sixty-eight lakh is fifty-four point four lakh. Margin: sixty-eight minus fifty-four point four, thirteen point six lakh. Add the stamp duty she pays herself: eighteen point three six lakh in cash.
[1238] Step four. She pays her share and the EMIs from her NRE account, and later sells this, her first flat. Can the sale money go abroad, and is there a ten-year lock-in?
[1254] Yes, up to the foreign exchange she paid, EMIs from NRE included, for up to two homes. And no lock-in.
## Close
[1262] Back to our opening question: Vikram is resident under FEMA on one November, not automatically under Income-tax, so his NRE converts immediately.
[1272] Before we recall the whole class, a past-exam round of four.
[1276] One, a mini-case. Priya, an Indian citizen, leaves for Toronto on a one-year diploma course. Her status under FEMA the day she leaves?
[1288] Non-resident. A student going abroad to study is non-resident from the day of departure.
[1294] Two. An Indian working in Dubai comes back for good to take up a job in Chennai. Under FEMA, from when is he resident?
[1304] From the day he arrives. Coming back for a job makes him resident on day one, whatever his days last year.
[1311] Three, a mini-case. Rohan, an Indian citizen, stays one hundred and ninety-five days in India this tax year. He was non-resident in nine of the last ten years, but spent seven hundred and eighty days here in the last seven. ROR, RNOR, or non-resident?
[1333] RNOR. The ways in are joined by or: nine of ten years non-resident is enough, even though seven-eighty is above seven-twenty-nine.
[1342] Four, a statement check. One: there is no regulatory ceiling on loans in India against FCNR B deposits. Two: a bank's branch abroad may lend there against an NRO deposit in Mumbai. Three: an NRI housing loan may be credited to the borrower's NRE account. Which hold true?
[1366] Only one. Loans abroad are allowed against NRE and FCNR B deposits, never against NRO; and a loan to an NRI is never credited to NRE or FCNR B.
[1378] Now recall today's three topics from memory. First: Residency?
[1387] FEMA: prior-year one-eighty-two days plus intention; Income-tax twenty twenty-five: current tax-year days, Deemed Resident six-seven, RNOR six-thirteen. Second: NRI loans?
[1405] Deposit loans: no cap, barred end-uses, no repatriation, no early break, no overseas NRO loan. Housing: resident LTV, no NRE credit, rent repays. Third: property?
[1424] Buy anything but farmland; repatriate forex-funded sales, two homes at most.
[1430] Homework: calculate the max housing loan and margin on a twenty-eight-lakh flat in the ninety-percent LTV slab.
[1437] Next class: how Indian companies raise money abroad, through External Commercial Borrowings, depository receipts, and Masala Bonds.
[1445] That wraps up residency and NRI loans. Close the notebook and take a breather; two doors, one person, you've got it. OfficerOS picks up overseas borrowing next.
## Facts needed

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
