# Write the notes of one class: CAIIB Bank Financial Management · class D01: The bank’s balance sheet · 2027-01-01 20:23 IST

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
"id": "D01", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] After closing at her South Bank branch in Bengaluru, Divya opens the bank's annual report with her new officer Sahana, who has never worked in a bank before. Sahana just celebrated a big fixed deposit at the counter, so Divya asks her two plain questions: where does the bank's money come from, and where does it go?
[25] First, a warm-up from last class on the foreign exchange risk reserve, FERR: a large importer, not a micro or small firm, buys one and a half million dollars at eighty-seven in late December. Pause if you want to key it in: what is the reserve?
[50] Two crore sixty-one lakh rupees, twenty per cent of the rupee value. After third December twenty twenty-six, size no longer matters; only micro and small firms escape.
[62] And one check from the treasury module: what is the Statutory Liquidity Ratio, SLR, today?
[73] Eighteen per cent of NDTL, net demand and time liabilities, mainly the deposits a bank owes the public.
[81] It is kept in cash, gold, or Government Securities not pledged anywhere. Hold that; it explains Schedule eight later.
[89] Today every balance-sheet item gets its schedule, and you will know why it sits there.
## Opening Branch Moment
[93] Plenty of officers call deposits assets. The branch celebrates every new fixed deposit, so it feels like something we own.
[102] Others agree deposits are liabilities, yet stumble on refinance: a bigger lender, like NABARD or EXIM Bank, lending the bank money against its loans.
[113] NABARD is the National Bank for Agriculture and Rural Development; EXIM Bank is the Export-Import Bank of India.
[120] Hold that thought; first the legal frame.
## Chapter 1 · The Law and the Forms (Third Schedule Map)
[123] Under Section twenty-nine of the Banking Regulation Act, nineteen forty-nine, every banking company prepares a balance sheet and a profit and loss account.
[132] Indian banks cover all their business, while foreign banks cover all business transacted through their Indian branches.
[139] Both are drawn up for the year ending thirty-first March, as on its last working day, in the Third Schedule forms.
[145] Quick JAIIB refresher: Form A is the Balance Sheet, and Form B is the Profit and Loss Account.
[153] Unlike a company's balance sheet, Form A has no split between current and non-current assets or liabilities.
[160] Who holds the statutory power to amend the Third Schedule forms?
[168] Only the Central Government, by a formal notice in its official journal, the Gazette, after at least three months' warning.
[176] Who must sign Form A and Form B before audit and publication?
[184] For an Indian bank, the chief executive, called the principal officer, and at least three directors, or all directors if three or fewer.
[193] For a foreign bank, the manager or agent of its principal office in India signs them.
[198] Under Section thirty, a qualified auditor audits them, and appointing or removing that auditor needs prior RBI approval.
[206] Under Section thirty-one, three copies go to RBI within three months of year-end, extendable up to three more months.
[215] Banks still follow the older Accounting Standards; Indian Accounting Standards, India's version of the global rules, stay deferred for banks till further notice.
[224] Let us walk through the whole schedule map in order, so you can picture every shelf in your head.
[230] Form A has twelve schedules: Schedules one to five are Sources of Funds, and Schedules six to eleven are Uses, also called Application of Funds.
[240] Earlier exams asked one schedule item at a time; recent papers give you match-the-following tables and full balance-sheet cases, so know every schedule cold.
[250] Below the total sits Schedule twelve, Contingent Liabilities, then Bills for Collection, with no schedule number.
[257] A contingent liability is a promise that becomes a debt only if something happens, like a guarantee the customer fails to honour.
[266] Bills for Collection are cheques and bills the bank collects for customers. The money is not the bank's, so it stays outside.
[273] Form B uses Schedules thirteen to sixteen: Interest Earned, Other Income, Interest Expended, and Operating Expenses.
[281] Then banks attach two more schedules: significant accounting policies, and notes to accounts. Most annual reports number them seventeen and eighteen.
[291] Before Divya moves on, two for you. Which schedule holds Contingent Liabilities, and what number does Bills for Collection carry?
[303] Contingent Liabilities is Schedule twelve, while Bills for Collection sits in summary below it with no schedule number.
[309] Second: within how many months must three copies of audited accounts reach RBI, and what is the maximum extension?
[321] Within three months from year-end, extendable by RBI by up to three further months under Section thirty-one.
[328] Before we open the schedules, keep the layout simple: Form A has twelve schedules, Form B has four, and Bills for Collection sits unnumbered below the total.
## Chapter 2 · Each Item and Why It Behaves So
[338] Sahana's first doubt, and yours: does Form A split current and non-current assets?
[349] No, the Third Schedule Form A has no current versus non-current split.
[354] Because Form A has no current versus non-current split, a company's current ratio, current assets over current liabilities, and liquid ratio, quick assets over current liabilities, are mainly for appraising a borrower. If an exam case still asks for them, just plug in the figures it gives. For a bank's own liquidity, the real norms are CRR, the Cash Reserve Ratio, SLR, and the liquidity coverage ratio, holding enough easy-to-sell assets for thirty days of stress.
[386] Quick assets are the ones that turn into cash soon. So take the current assets, and leave out the stock and the prepaid expenses. A trader has current assets of six hundred, with stock one hundred fifty and prepaid thirty. Current liabilities are three hundred. The current ratio is two. For the liquid ratio, six hundred minus one hundred eighty is four hundred twenty, divided by three hundred: one point four.
[413] Now we answer Divya's question with two shelves, Sources left, Uses right. They always balance: every rupee raised sits in some asset.
[422] On the left shelf, Schedule one is Capital: the owners' paid-up money, plus some special preference shares that never mature.
[431] Capital is permanent, absorbs losses first, and stands last in line for repayment if a bank is closed down.
[438] Schedule two is Reserves and Surplus: profits kept back over the years. Statutory Reserve is the share the law makes banks keep.
[448] Capital Reserve holds gains like a property revaluation, never paid out as dividend; Share Premium is what investors paid above a share's face value.
[457] Watch two Reserve rules. Section seventeen sets a twenty per cent floor, but RBI mandates twenty-five per cent for commercial banks.
[465] Also, RBI scrapped the Investment Fluctuation Reserve, a cushion against falling bond prices, on eighteen May twenty twenty-six.
[474] Put capital and the free reserves together and you get the bank's net worth, also called owned funds: paid-up capital, free reserves, share premium and any profit balance, minus accumulated losses and intangible assets.
[488] A revaluation reserve stays out. So does anything in Schedules four and five, and anything below the total. This net worth sum is a regular in recent papers, once as a five-mark case.
[501] Schedule three is Deposits: Demand, Savings Bank, and Term Deposits, split by India and outside India.
[508] Your fixed deposit is your asset, because the bank owes you. For the bank, the same money is a liability: it must pay it back.
[516] Demand deposits can be withdrawn any day, so they carry the most withdrawal risk.
[522] Schedule four is Borrowings: from RBI, other banks, NABARD and EXIM Bank, from abroad, and long-term bonds that count as second-layer capital.
[532] Schedule five is Other Liabilities and Provisions. Bills payable are drafts and pay orders issued but not yet cashed.
[542] Inter-office adjustments are money in transit between the bank's own branches. Accrued interest is interest earned by depositors and lenders, not yet due.
[552] Standard asset provisions are a small cushion kept even on good loans. And provision for tax also sits here.
[561] Now the right shelf, Uses of Funds. Schedule six is cash in hand and balances with RBI.
[569] That includes CRR, the Cash Reserve Ratio, currently three per cent of NDTL kept with RBI, earning nothing, and any balance above it is a ready buffer.
[579] Schedule seven is Balances with Banks, our accounts with other banks, plus Money at Call and Short Notice: lending for up to fourteen days.
[588] Past fourteen days, such lending leaves the call money line. A reverse repo, a short loan against bonds, with a bank for over fourteen days,
[597] is shown under Advances, in Schedule nine.
[600] From our money market class: Call Money is overnight, Notice Money is two to fourteen days, Term Money is fifteen days to one year.
[609] Schedule eight is Investments: Government Securities, other approved securities, shares, debentures and bonds, subsidiaries, and others.
[619] Government Securities dominate Schedule eight because of the eighteen per cent SLR, and because they can be pledged in a repo, meaning short-term cash borrowing against bonds, for quick cash.
[631] Schedule nine is Advances, the loans, shown after deducting provisions for NPAs, non-performing assets: loans unpaid for over ninety days.
[640] Schedule ten is Fixed Assets. Schedule eleven is Other Assets, like advance tax, and non-banking assets: property taken over from a defaulting borrower.
[652] Fixed assets earn nothing, and non-banking assets must be sold within seven years under Section nine.
[658] Below sits the dotted shelf, Schedule twelve: guarantees, letters of credit, forward contracts, and deposits handed to the DEA Fund.
[668] That is the Depositor Education and Awareness Fund. Deposits unclaimed for ten years go there, and the bank still owes the customer if they return.
[677] They sit off the balance sheet pending a future event, yet as we saw in credit risk, they still require capital.
[685] Sahana tries two on her own. Which asset earns nothing on the money RBI requires, and which earns the most?
[696] Schedule six, cash and CRR balances, earns nothing, while Schedule nine, Advances, earns the most and carries the most credit risk.
[706] Second: what separates Call Money, Notice Money, and Term Money?
[715] The period: Call is overnight, Notice is two to fourteen days, and Term is over fourteen days up to one year.
[723] That is both sides of Form A: Sources on the left, Uses on the right, and Schedule twelve sitting outside the total.
[731] And one line on growth: regulators limit how fast a balance sheet can grow through three norms, capital, liquidity and leverage. You already met each of them properly in Module B.
[743] Sahana adds up South Bank's left shelf, in crore rupees: capital five hundred, reserves fifteen hundred, deposits forty thousand.
[752] Borrowings three thousand, other liabilities one thousand. Guarantees outstanding: nine thousand. What is the balance-sheet total? Stop the video here if you'd like to press the keys yourself.
[775] Forty-six thousand crore. The guarantees sit on the dotted shelf, below the total, so they are never added.
[781] Check the right shelf: cash and RBI two thousand, banks fifteen hundred, investments twelve thousand, advances twenty-eight thousand, fixed eight hundred, other seventeen hundred.
[802] Add those six and you get the exact same forty-six thousand crore: both shelves balance.
## Chapter 3 · Placement Traps
[808] Before the traps, one number from the reserves shelf: what share of net profit must go to Statutory Reserve?
[819] At least twenty-five per cent under RBI directions, above the twenty per cent floor in Section seventeen.
[825] Now let us test six classic placement traps. First: a customer's fixed deposit matured last month and remains unpaid.
[837] The tempting answer is Schedule five, Other Liabilities. It is wrong.
[842] Matured or overdue term deposits stay in Schedule three Deposits, reclassified under Demand Deposits because they are payable on demand.
[851] Second trap: interest accrued on term deposits that is not yet due. Does it sit in Schedule three?
[861] No. Accrued interest not yet due sits under Schedule five Other Liabilities, excluded from Deposits.
[870] Now the mirror image. Interest the bank has earned on loans or bonds but not yet received is an asset, in Schedule eleven.
[879] Third trap: refinance from NABARD or EXIM Bank, or RBI repo borrowing. Where does it go?
[889] Always under Schedule four Borrowings, never Deposits, while the loans it refinanced stay at their full amount in Schedule nine, never reduced.
[898] Fourth trap: bills payable like demand drafts, net credit inter-office adjustments, and Standard Asset provisions.
[909] All three sit in Schedule five Other Liabilities; Standard Asset provisions are never netted from Schedule nine Advances.
[917] Inter-office entries are netted: after all branches' entries cancel out, one balance is left.
[922] If the books owe money, that net credit is a liability here. If money is due, that net debit is an asset in Schedule eleven.
[931] Now a change that is issued but not in force on your cut-off date. From first April twenty twenty-seven, the new Expected Credit Loss rules rename that line as provisions for loans in Stages one and two.
[945] Stage one is a healthy loan; stage two shows early stress. A May or June twenty twenty-seven paper goes by the rules of thirty-first December twenty twenty-six, so answer with today's name.
[958] Fifth trap: the bank buys corporate debentures. Many officers put them in Advances because they fund a company.
[968] Wrong. Corporate debentures and bonds always sit in Schedule eight Investments, never Schedule nine Advances.
[975] Sixth trap: Schedule nine splits advances by security: tangible assets you can touch, a bank or government guarantee, or unsecured.
[985] If an infrastructure borrower pledges project rights or licences, is that loan secured or unsecured?
[995] Unsecured. Rights, licences, and authorisations are not tangible security, so they sit under Unsecured in Schedule nine.
[1004] Also watch staff loans: interest-bearing staff loans sit in Schedule nine, while non-interest-bearing staff loans sit in Schedule eleven.
[1012] And credit card dues: what a cardholder owes the bank is a loan, so it sits in Schedule nine Advances, as unsecured, never in Other Assets. Which instrument counts as a loan or advance was asked in June twenty twenty-three.
[1027] Your turn before we open the profit account. Where do an overdue fixed deposit and NABARD refinance go?
[1039] Overdue fixed deposit goes to Schedule three Demand Deposits, and NABARD refinance goes to Schedule four Borrowings.
[1046] Second: where do corporate debentures and a net debit inter-office balance go?
[1057] Corporate debentures go to Schedule eight Investments, and net debit inter-office adjustments go to Schedule eleven Other Assets.
[1065] Don't go by branch shorthand, always ask what the item legally is.
## Chapter 4 · The P&L Heads Drill (Form B)
[1070] Divya turns to the profit account. First: where did standard asset provisions sit on Form A?
[1080] Under Schedule five Other Liabilities and Provisions, never netted against Schedule nine Advances.
[1086] Provisions confuse everyone, so slowly. A provision is money set aside today for a loss that may come.
[1094] Bad-loan provisions are subtracted inside Schedule nine. Standard asset provisions sit as a liability in Schedule five.
[1102] And every year's charge for both goes in the profit account's own line, Provisions and Contingencies.
[1109] Open Form B, the Profit and Loss Account: two income schedules, two expense schedules, and one separate provisions line.
[1117] Schedule thirteen is Interest Earned: interest and discount on advances, investment income, and interest on RBI or interbank funds.
[1126] Schedule fourteen is Other Income: commission and brokerage, net profit on investment sale or revaluation, forex profit, and miscellaneous income.
[1135] Careful: interest earned on bonds is Schedule thirteen. Profit from selling or revaluing those bonds is Schedule fourteen.
[1143] And a fee you may not expect: escrow. Two people make a deal, the bank holds the money in between, and it pays only when the agreed condition is met. For that work the bank earns a fee, without giving any loan.
[1157] Schedule fifteen is Interest Expended: on deposits, borrowings and refinance. Even interest paid to a bond's seller for days since its last coupon goes here.
[1168] Schedule sixteen is Operating Expenses: staff costs, rent and municipal taxes, printing, advertisement, depreciation, audit fees, and insurance.
[1179] Here is the biggest profit-account trap: putting Provisions and Contingencies inside Schedule sixteen, Operating Expenses.
[1187] No. Provisions and Contingencies, for NPAs, NPIs, meaning non-performing investments or bonds that stopped paying, and income tax, is its own line, outside Schedule sixteen.
[1200] It is still an expense, deducted before we reach net profit. Transfers to reserves come only after net profit.
[1207] Now five quick ones; say the schedule aloud. One: the premium paid to DICGC, the Deposit Insurance and Credit Guarantee Corporation.
[1221] Schedule sixteen, under Insurance. From April twenty twenty-six, the annual report must also say whether the premium was paid on time.
[1230] Item two: depreciation on bank buildings, including leasehold properties and non-banking assets.
[1241] Schedule sixteen Operating Expenses under Depreciation on bank's property.
[1246] Item three: net profit on sale of investments and net profit on revaluation of investments.
[1257] Schedule fourteen Other Income, whereas provision for non-performing investments goes to Provisions and Contingencies.
[1264] Item four: printing publicity brochures, versus printing regular branch forms.
[1274] Both sit in Schedule sixteen, but publicity printing goes under Advertisement, while regular forms go under Printing and Stationery.
[1282] Item five: provision for income tax, versus municipal property tax on a branch building.
[1293] Municipal tax goes under Schedule sixteen Rent, Taxes and Lighting, while income tax goes to Provisions and Contingencies.
[1301] Never forget this on Form B: Provisions and Contingencies sit outside Schedule sixteen and are deducted separately before net profit.
[1310] One ratio joins the two forms: return on assets, net profit divided by total assets, or the year's average if the question gives it, times one hundred. It sets the year's profit against the book value of the assets that earned it.
[1325] Take only the balance-sheet total; guarantees in Schedule twelve sit below it and never go into the sum. July twenty twenty-four asked this twice, as the ratio that adjusts profit for the book value of assets.
[1338] A bank reads its borrowers' accounts too, so take three words from that side. Interest coverage: how many times can the profit pay the interest? It is profit before interest and tax, divided by the interest. A company earns sixty crore and pays thirty in interest. How many times?
[1361] Two times. Below one and a half, bankers start to worry. Below one, the profit does not even pay the interest.
[1369] Going concern: we write the accounts as if the company will go on working for years, and not close down. And one word that turns up beside company accounts: ERP, enterprise resource planning, one software for the whole company, its money, its people and its stock.
## Close
[1386] Mixed check across the lesson: name the exact schedule for an overdue fixed deposit, a corporate debenture, and the DICGC premium.
[1402] Overdue fixed deposit is Schedule three, Demand Deposits; corporate debenture is Schedule eight, Investments; and the DICGC premium is Schedule sixteen.
[1413] Now a full case, the kind the December papers set. Coastal Bank, all figures in crore rupees. Paid-up capital eight hundred, share premium and free reserves eighteen hundred, revaluation reserve four hundred.
[1428] Deposits forty-two thousand, borrowings four thousand, other liabilities and provisions one thousand, and that thousand already includes a hundred and fifty of standard asset provisions. Guarantees outstanding: sixty-five hundred. Intangible assets inside Other Assets: one hundred.
[1446] Step one: what is Coastal Bank's balance-sheet total?
[1464] Fifty thousand crore. Eight hundred, plus eighteen hundred, plus four hundred, plus forty-two thousand, plus four thousand, plus one thousand. The guarantees stay below the total, and the standard asset provision is already inside the one thousand, so it is not added again.
[1480] Step two: what is Coastal Bank's net worth?
[1491] Twenty-five hundred crore. Eight hundred plus eighteen hundred, minus the hundred of intangibles. The revaluation reserve stays out.
[1499] Step three: on the right shelf, cash and RBI twenty-five hundred, banks fifteen hundred, investments thirteen thousand, fixed assets one thousand, other assets two thousand. Add those five up and subtract from the fifty-thousand-crore total: what are the advances?
[1531] Thirty thousand crore. The five known shelves add to twenty thousand; fifty thousand minus twenty thousand leaves thirty thousand in Schedule nine.
[1539] Before the map, five quick questions in the forms the recent papers use.
[1544] First: which ratio sets profit against the book value of a bank's assets, and which three norms limit balance-sheet growth?
[1557] Return on assets; and capital, liquidity and leverage.
[1562] Second, match two items to their place: credit card dues a customer has run up, and a guarantee the bank has given for a customer.
[1575] Credit card dues are advances in Schedule nine, unsecured. The guarantee sits below the total, in Schedule twelve.
[1583] Third, spot the false statement among these three. Form A has no current versus non-current split. Schedule twelve sits below the total. Schedule twelve items are added to the balance-sheet total. Which one is false?
[1602] The third. Schedule twelve sits below the total and is never added.
[1607] Fourth, no options: net profit four hundred and fifty crore, balance-sheet total thirty-six thousand crore, guarantees four thousand crore. What is the return on assets?
[1631] One point two five per cent. Four fifty, divide, thirty-six thousand, multiply, one hundred. The guarantees play no part.
[1640] Fifth: Godavari Bank has paid-up capital six hundred, free reserves fourteen hundred, revaluation reserve three hundred, and accumulated losses two hundred, in crore. What is its net worth?
[1661] Eighteen hundred crore. Six hundred plus fourteen hundred, minus the two hundred of losses; the revaluation reserve stays out.
[1670] Three big things today. Can you name them before I do?
[1678] First, Form A and Form B under Section twenty-nine; second, the twelve balance-sheet schedules; third, the profit-account heads.
[1688] Before next time, sketch both shelves and the profit account with every schedule number, then mark NABARD refinance, standard asset provisions, and the income tax provision.
[1699] And one question to carry into next class: when deposits are short-term and loans are long-term, how does a bank manage that mismatch?
[1708] That is a bank's balance sheet and profit account, shelf by shelf. Keep your sketch handy: next class, Divya asks how a bank lives with short deposits and long loans.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
