# Write the notes of one class: CAIIB Bank Financial Management · class A19c: Foreign Investment Paperwork: Pledges, FIRMS Forms, Late Fee, Refunds · 2027-01-01 20:23 IST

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
"id": "A19c", "video" and "rule" exactly as: {"video": "ygUYlfR3Qg4", "rule": "Rules as at 31 December 2026"}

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
## Warm-up & Opening
[0] Foreign investment funds for shares and convertible notes have just landed at your Pune AD bank desk, and the investor now wants to pledge those shares to an Indian bank. Today we clear the paperwork at the bank desk.
[14] Homework first: fifty lakh shares plus ten lakh convertible debentures, FPI holds five point five lakh. FDI or FPI?
[29] Diluted total is sixty lakh. Five point five over sixty is nine point one seven per cent: below ten, so FPI.
[38] And from two classes back: under the twenty twenty-six rules, which return reports ECB drawdowns and repayments, and by when?
[51] Form ECB Two, event-based, within seven calendar days of month-end. Now back to our Pune AD bank desk.
[58] Meridian's five crore for shares and thirty lakh for notes have landed. No shares allotted yet.
[65] Meridian also wants to pledge its shares to an Indian bank for Sahyadri's working capital loan.
[71] Some officers say every non-resident share pledge needs RBI approval. Others say the AD bank clears it. Your view?
[83] Keep that answer handy. Today, three trays: pledges, reporting with late fees, and documents for inflows and refunds.
## Chapter 1 · Pledge of shares: who, to whom, why, and invocation
[91] First tray: pledge of shares. The common belief: every such pledge needs RBI's prior approval.
[98] Wrong. Under Rule nine, sub-rule eight of the NDI Rules, four pledge routes run without RBI approval, verified by the AD bank.
[108] Route one: a promoter of an Indian ECB borrower may pledge shares of the borrower or associate resident companies.
[115] Three rules: co-terminus with ECB maturity, Statutory Auditor end-use certificate, and prior AD bank NOC.
[123] Now three routes for a non-resident holding Indian equity instruments or investment-vehicle units.
[129] Route two: pledge to an Indian bank for bona-fide credit facilities to that Indian investee company.
[137] It needs a Statutory Auditor utilisation certificate, SEBI disclosures, and Banking Regulation Act section nineteen compliance.
[145] Section nineteen-two caps a bank's holding, even as pledgee, at thirty per cent of the company's paid-up capital,
[152] or thirty per cent of the bank's own paid-up capital and reserves, whichever is less.
[157] So our opening question: Meridian's pledge to an Indian bank is route two. The AD bank clears it.
[165] Route three: pledge to an overseas bank for credit to the investor, its non-resident promoter, or an overseas group company.
[173] Strict fence: the loan is for genuine business abroad only, never for investment in India, with a yearly CA certificate.
[181] Route four: pledge to an RBI-registered NBFC for bona-fide credit to the Indian investee company.
[189] Three checks for NBFCs: a Board resolution before the loan, an auditor's certificate after use, and SEBI disclosures.
[196] If invocation makes an NBFC breach credit concentration norms, how many days does it get to sell and cure the breach?
[208] Thirty days from invocation. Across all four routes, shares must be unencumbered, with existing lenders' NOC and AD verification.
[217] Big invocation trap. If a pledge is invoked two years later, which date's sectoral cap and pricing apply?
[228] The rules in force at creation of the pledge, not the invocation date. Entry routes, caps, and pricing lock at creation.
[235] Any other pledge needs RBI's prior approval.
[239] The pledge tray, tested. First: can a non-resident pledge Indian shares to an overseas bank to fund an Indian subsidiary?
[250] No: overseas-bank pledge loans cannot fund any Indian investment. Second: days for an NBFC to cure a concentration breach?
[262] Thirty days from invocation. Third: on invocation, do sectoral caps apply as at creation or invocation?
[273] As at creation of the pledge. Keep this one-liner in mind: four pledge routes clear at the AD desk, invocation follows creation-date rules.
## Chapter 2 · Reporting on FIRMS and FLAIR
[282] Second tray: reporting and late fees. From the first tray: what is a bank's section nineteen-two share-pledge cap?
[293] The lower of thirty per cent of the company's paid-up capital, and thirty per cent of the bank's own capital and reserves.
[300] Examiners test pledges with statements or an except question. Three favourite flips: an overseas-bank pledge said to fund an Indian subsidiary, whichever is less in section nineteen-two turned into whichever is higher, and invocation-date rules put in place of creation-date rules.
[318] Transactional foreign investment returns sit inside the Single Master Form, SMF, on RBI's FIRMS portal, the Foreign Investment Reporting and Management System, covering nine forms.
[330] First, the company registers its Entity Master, with one Entity User per entity.
[336] Next, a Business User registers; the AD bank verifies the Business User's eKYC within three working days.
[343] Since four January twenty twenty-three, SMF forms are auto-acknowledged on submission, and the AD bank verifies within five working days.
[352] Now split the reporting table into two buckets: thirty-day forms and sixty-day forms.
[357] Start with the company thirty-day forms: Form FC-GPR, Foreign Currency Gross Provisional Return, by the Indian company from issue of FDI equity instruments, merging the old Advance Reporting Form.
[372] Still in the company thirty-day tray: Form ESOP on grant, and Form DRR by the domestic custodian from close of a DR issue.
[381] Then the LLP and fund thirty-day pair: Form LLP One from receipt of consideration, and Form InVI by an investment vehicle from unit issue.
[392] Also thirty days: Form CN by a startup on issue, and by the resident party on a convertible-note transfer.
[400] And Form DI for downstream investment: notify DPIIT in thirty days of investment, and file Form DI in thirty days of allotment.
[410] Sixty days: Form FC-TRS, Foreign Currency Transfer of Shares, for transfers between a repatriable non-resident and a resident, or a non-repatriable non-resident.
[422] File FC-TRS within sixty days of transfer or payment, whichever is earlier; onus sits on the resident party.
[430] Two FC-TRS traps: a sale between a non-repatriable non-resident and a resident is exempt; deferred deals file on every tranche.
[439] Second sixty-day form: Form LLP Two, filed by the resident transferor or transferee within sixty days of receiving funds.
[451] On stock exchanges, AD banks file Form LEC FII, the foreign institutional investment return, for FPIs, and, since June twenty twenty-six, Form LEC IFI for individual foreign investors.
[465] Annually, companies, LLPs, and Alternative Investment Funds, AIFs, with FDI or ODI file the Foreign Liabilities and Assets Return on RBI's FLAIR, Foreign Liabilities and Assets Information Reporting, portal by fifteen July.
[482] Unaudited accounts? File provisional figures by fifteen July and revise after audit with RBI approval. No balance sheet is attached.
[491] Entities holding only share application money or only non-repatriable shares skip FLA; IFSC entities file with IFSCA, the International Financial Services Centres Authority.
[504] In reporting statements, watch three flips: the FC-TRS duty put on the non-resident instead of the resident party, a non-repatriable seller's sale to a resident called reportable, and an entity with only share application money dragged into the FLA Return.
[521] Forms and windows, tested. Window for FC-GPR versus FC-TRS? And who files Form DRR?
[534] Thirty days and sixty days. The domestic custodian files DRR. Put one crisp line on the board: thirty days to issue, sixty days to transfer.
## Chapter 3 · The late fee
[544] Now the late fee itself. By what date is the FLA Return due?
[552] Fifteenth July. Now, what happens when a form is late?
[559] The Late Submission Fee, LSF. Many recall an old slab where the percentage doubled every year of delay.
[568] Gone. Since thirty September twenty twenty-two, RBI applies one uniform LSF matrix. Write this down once.
[576] Non-flow returns like FLA pay a flat seven thousand five hundred rupees per return.
[583] Flow returns use the ECB Two formula: seven thousand five hundred plus zero point zero two five per cent times A times n.
[592] A is the rupee amount; n is years of delay rounded upwards to the nearest month, to two decimals.
[599] LSF caps at one hundred per cent of A, rounds upwards to the nearest hundred, and must be paid within thirty days.
[607] LSF works up to three years from the due date. Beyond three years, delays go to FEMA compounding.
[614] Late-fee sums now often come with no options, so you cannot work back from the choices. The marks go on three slips: not rounding the months up, not rounding the fee up to the next hundred, and a zero lost between crore and lakh.
[630] Worked sum: suppose a company files FC-GPR for five crore rupees six months late, so n is zero point five zero.
[638] Remember the mental anchor: zero point zero two five per cent is two thousand five hundred rupees per crore a year, or times zero point zero zero zero two five on your calculator. Press five crore times zero point zero zero zero two five: twelve thousand five hundred. Times zero point five zero: six thousand two hundred fifty.
[660] Add seven thousand five hundred: thirteen thousand seven hundred fifty. Don't stop there. Round up to the hundred: thirteen thousand eight hundred rupees.
[673] Try another: an LLP files LLP One for two crore rupees three months and ten days late. What is n?
[684] Round up to four months: four over twelve is zero point three three. Now two crore times zero point zero zero zero two five: what do you get?
[699] Five thousand. Times zero point three three gives sixteen fifty; add seven thousand five hundred for nine thousand one fifty, rounded up to nine thousand two hundred.
[710] Your turn. A startup files Form CN for forty lakh rupees one year and six months late. Pause the video and compute LSF.
[730] Forty lakh at zero point zero two five per cent, times zero point zero zero zero two five on your calculator, is one thousand; times one point five zero is one thousand five hundred.
[742] Add seven thousand five hundred: nine thousand rupees exact. A five-thousand-rupee filing caps at five thousand.
[749] Work out the late fee's n. A form is seven months and three days late. What is n?
[759] Eight months: eight over twelve, zero point six seven. Second: flat LSF for a delayed FLA Return?
[771] Seven thousand five hundred rupees. Third: what happens if a form is filed four years late?
[780] Compounding: LSF stops at three years. Hold one simple rule here: seven thousand five hundred, plus the formula for flow returns; round the months up and the fee up to the next hundred; past three years, compounding.
## Chapter 4 · Documents for receiving investment and for refunds
[795] Third tray: documents. How many working days does the AD bank get to verify an SMF form?
[805] Five working days. First, check RBI's January twenty twenty-five update on how investment money may arrive.
[813] Now any repatriable foreign currency or rupee account works, plus Special Rupee Vostro Accounts.
[819] Now open the document checklist for obtaining foreign investment and filing FC-GPR.
[825] One, portal onboarding: an Authority Letter on company letterhead, plus the user's own PAN.
[832] Two, payment proof: FIRC, Foreign Inward Remittance Certificate, and investor KYC from the overseas remitting bank, or a debit statement for repatriable accounts.
[843] At the counter, the bank usually also takes the company's declaration that shares will be issued within sixty days, and a copy of its Memorandum of Association, MOA.
[854] Three, Valuation Certificate from a CA, SEBI Merchant Banker, or practicing Cost Accountant, at most ninety days old on the investment date.
[864] Four, signed Declaration and Company Secretary certificate confirming Companies Act and FEMA compliance, plus Government approval where required.
[872] Special case: a wholly owned subsidiary's shares for pre-incorporation expenses, up to five per cent of authorised capital or five lakh dollars, whichever is less.
[883] It needs a Statutory Auditor certificate, and reporting within thirty days, no later than one year from incorporation.
[890] FC-TRS adds transfer-agreement extracts and buyer-seller consent letters; excess inflow needs a note stating prior use, future use, or refund.
[904] Now refunds. Shares must be allotted within sixty days of receiving the money.
[909] For partly paid shares, sixty days runs from each call payment. If not allotted in sixty days, refund within fifteen days after, by Day seventy-five.
[919] Before a refund, the AD bank checks three things: the applicant's bonafides, a permitted mode of receipt, and Companies Act interest.
[928] So for a refund the bank usually asks for the company's letter giving the reason, a Board resolution, the original FIRC, and an interest note.
[938] Final trap. Many think paying delayed-refund interest under the Companies Act cures a late refund under FEMA.
[946] False. Missing sixty-day allotment or fifteen-day refund remains a FEMA contravention even if Companies Act interest is paid.
[954] On exit later, the AD bank remits sale proceeds net of taxes if held repatriably and sold within pricing rules.
[963] Documents, tested. First: days to allot equity and days to refund?
[971] Sixty days to allot, fifteen days after to refund. Second: is a Special Rupee Vostro Account an allowed payment channel?
[982] Yes, since January twenty twenty-five. Third: if Sahyadri refunds on Day ninety with Companies Act interest, is FEMA compliance clean?
[994] No: still a FEMA contravention. Keep one short line on the board: FIRC, KYC, ninety-day valuation, sixty to allot plus fifteen to refund.
## Close
[1006] Let's close Sahyadri and Meridian's file at our Pune desk.
[1009] Sahyadri allots the five crore shares within sixty days, or refunds in fifteen, then files FC-GPR and Form CN within thirty days each.
[1019] Meridian's pledge to an Indian bank clears with an auditor's certificate, SEBI norms, and the thirty per cent cap.
[1025] Mixed check. A company refunds on Day eighty with interest, and files FC-TRS four years late. Name both consequences.
[1039] Day eighty is a FEMA contravention despite interest, and a four-year reporting delay exceeds three years, so it needs compounding.
[1048] Before the round, one branch file in today's style. Nilgiri Precision Limited, an unlisted company, banks with South Bank in Bengaluru. It receives three crore rupees of FDI equity money from Kestrel Holdings of Singapore.
[1062] Step one: Nilgiri allots the shares on day forty-nine. In time?
[1069] Yes. Allotment is due within sixty days of receiving the money, so day forty-nine is inside.
[1076] Step two: Nilgiri files Form FC-GPR four months and five days after its due date. Pause the video and find the Late Submission Fee, no options given.
[1099] Four months and five days rounds up to five months: five divided by twelve is zero point four two, to two decimals. Three crore at zero point zero two five per cent is seven thousand five hundred; times zero point four two is three thousand one hundred fifty; plus seven thousand five hundred is ten thousand six hundred fifty. Rounded up to the next hundred: ten thousand seven hundred rupees.
[1124] Step three: two years later Kestrel sells some shares to a resident buyer in India. Which form, who files, and within how many days?
[1138] Form FC-TRS, filed by the resident party, within sixty days of the transfer or the payment, whichever is earlier.
[1146] Step four: must Nilgiri file the FLA Return by fifteen July?
[1154] Yes. It holds repatriable FDI shares. Only entities with just share application money, or just non-repatriable shares, skip it.
[1163] Now the past-exam round: four questions in today's forms.
[1167] Question one, three statements. One: a promoter may pledge shares of the borrowing company to secure its ECB. Two: that pledge may run beyond the ECB's maturity. Three: under section nineteen-two of the Banking Regulation Act, a bank's holding, even as pledgee, is capped at thirty per cent of the company's paid-up capital or thirty per cent of its own paid-up capital and reserves, whichever is less. Which are correct?
[1199] One and three. A promoter's ECB pledge must be co-terminus with the ECB's maturity.
[1205] Question two, the except form. All of these are thirty-day forms except one: Form FC-GPR, Form LLP One, Form CN on a convertible-note transfer, Form LLP Two. Which one?
[1224] Form LLP Two. Like FC-TRS, it is a sixty-day transfer form.
[1229] Question three: a non-resident who holds Indian shares on a non-repatriable basis sells them to a resident. Who files Form FC-TRS?
[1241] Nobody. That sale is exempt from FC-TRS.
[1244] Question four, three statements. One: the AD bank verifies an SMF form within five working days. Two: a Valuation Certificate may be up to one hundred eighty days old on the investment date. Three: a company with unaudited accounts on fifteen July files provisional FLA figures and revises them after audit with RBI approval. Which are correct?
[1272] One and three. The Valuation Certificate can be at most ninety days old.
[1277] Now pause. From memory, name the three trays we filled today, and one rule from each.
[1289] Here is the full recap: pledge routes; thirty- and sixty-day forms, fifteen July FLA, uniform LSF; and receipt and refund documents.
[1300] Homework: a company allots eight crore rupees of equity shares and files FC-GPR nine months late. Calculate the LSF.
[1311] Next class, we visit a special zone on Indian soil, GIFT City, where banks deal in foreign currency under their own regulator.
[1319] That's the paper trail cleared, form by form. Stretch your legs, sleep well, and OfficerOS takes you to GIFT City next.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
