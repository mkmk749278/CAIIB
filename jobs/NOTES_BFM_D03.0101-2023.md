# Write the notes of one class: CAIIB Bank Financial Management · class D03: Provisioning · 2027-01-01 20:23 IST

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
"id": "D03", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Guntur, first of April. Prakash opens Krishna Hardware's file: nineteen lakh rupees, newly marked an NPA, a non-performing asset, with stock as security. How much must South Bank set aside on day one?
[19] Hold your figure; today every healthy and bad loan in Prakash's files gets an exact rupee provision.
[26] First, last class's date check: an instalment due thirty-first May stays unpaid. When does it become SMA one, a special mention account, then SMA two, then NPA?
[48] Thirtieth June, SMA one. Thirtieth July, SMA two. Twenty-ninth August, NPA. Thirty, sixty, and ninety days, counted exactly.
[59] A provision is money set aside from profit for a loss the bank expects. It is charged to profit and loss, so profit falls.
[67] A reserve is different: profit kept back after profit is worked out. Provisions cover expected losses; reserves add strength.
[77] Today every loan gets its price, healthy or bad, and at the end we read a bank's coverage ratio.
## Opening · Prakash's next file
[84] Divya and Sahana stay at Guntur a second day. Prakash's next file: Ongole Granites, an illustrative company account.
[92] The term loan is one hundred twenty lakh, backed by factory land worth one eighty lakh. Every instalment came on time: fully standard.
[101] Then Sahana runs a routine check: one director's name appears twice on the List of Wilful Defaulters.
[108] Prakash says standard and fully secured, so zero point four zero per cent. Sahana suspects five. Write yours down; we settle it later.
## Chapter 1 · Standard asset provisions and UFCE
[120] Nothing is overdue, yet the rule still demands money set aside.
[125] Even a healthy loan needs a small cushion, called a general provision, because some good loans will go bad.
[131] It is worked out on the money actually lent, every standard loan the bank has, in India and abroad.
[138] Farm credit to agriculture, individual housing loans, and loans to Small and Micro Enterprises: zero point two five per cent.
[145] Watch the trap: what rate for a Medium Enterprise, zero point two five, or zero point four zero?
[154] Zero point four zero per cent. Only Small and Micro get zero point two five; Medium sits with all others.
[162] Personal loans, car loans and credit card dues have no special rate: zero point four zero while standard.
[168] These are minimums; a bank may keep more for a stressed sector.
[173] Commercial real estate, CRE, means loans for offices, shops, or malls built to rent out or sell. Rate: one per cent.
[181] A loan to a builder for flats to be sold is CRE residential housing. Rate: zero point seven five per cent.
[189] A teaser-rate home loan starts at a low rate for a few years, then resets higher. It carries two per cent.
[196] One year after the rate resets, if the loan is still standard, it drops to zero point four zero.
[202] Project loans whose funding was not yet fully tied up by first October twenty twenty-five follow a two-phase table.
[209] While the project is being built: one point two five per cent for CRE, one per cent for the rest.
[215] Once interest and principal repayments begin, the operational phase: one per cent for CRE, zero point seven five for CRE residential housing, and zero point four zero for non-CRE.
[228] And when RBI's calamity rules let a bank restructure a loan after a flood or drought, that loan carries five per cent extra, from July twenty twenty-six.
[238] Standard provisions sit in Schedule five, other liabilities and provisions, on the balance sheet. They never reduce the net NPA figure, the bad loans left after provisions.
[249] They also count as Tier two capital, the bank's second layer of strength, up to one point two five per cent of credit risk-weighted assets.
[258] Next, a second layer on some healthy loans. Some companies borrow in dollars but earn in rupees.
[264] If the rupee falls, the dollar loan costs more rupees to repay. The part not protected, UFCE, is unhedged foreign currency exposure.
[274] Protected means covered by a forward contract or other hedge, or by dollar income arriving in the same year, a natural hedge.
[282] The bank takes the worst one-year dollar-rupee swing of the last ten years, published by FEDAI, the Foreign Exchange Dealers' Association of India.
[291] That swing times UFCE is the possible loss. Compare it with EBID, earnings before interest and depreciation, every quarter.
[300] EBID itself is profit after tax, plus depreciation, plus interest on debt, plus lease rentals, if any.
[308] A basis point is one-hundredth of one per cent, so eighty basis points is zero point eight zero per cent.
[315] Four EBID bands, and each step adds twenty basis points. Up to fifteen per cent adds nothing. Above fifteen up to thirty per cent adds twenty basis points. Above thirty up to fifty adds forty. And above fifty up to seventy-five adds sixty basis points.
[332] Above seventy-five per cent, add eighty basis points and raise the borrower's risk weight by twenty-five percentage points.
[339] Risk weight is how heavily a loan counts when the bank works out its capital. Fifty becomes seventy-five.
[346] This EBID table has come more than once as a five-mark case.
[351] Two slips to avoid. Twenty basis points is zero point two zero per cent, not twenty per cent. And the add-on is charged on the borrower's whole loan with the bank, never on the possible loss.
[364] Smaller entities, owing banks up to fifty crore in all, that cannot give currency data may take a flat ten basis points.
[372] This charge is for healthy loans only; loans to Government, banks, individuals, and NPA accounts may be left out.
[380] Let us work one through. Bapatla Forgings has a standard general term loan of forty crore, with ten crore of unhedged foreign currency exposure, and the worst yearly swing of the last ten years is twelve per cent.
[393] Now just four numbers for EBID: profit after tax zero point eight zero crore, depreciation zero point five zero, interest on debt zero point four zero, and lease rentals zero point three zero. Pause if you want to add them: what is EBID?
[421] Two crore. Key in zero point eight zero, plus, zero point five zero, plus, zero point four zero, plus, zero point three zero, equals: two.
[432] Next: work out the possible loss, and what share of EBID is it?
[445] Ten, times, twelve, per cent: one point two zero crore. One point two zero, divide, two, times, one hundred: sixty per cent of EBID.
[455] Sixty per cent sits above fifty and up to seventy-five, so add sixty basis points. What is the total provision on the forty crore loan?
[472] Forty lakh. The normal rate, forty times zero point four zero per cent, is sixteen lakh. The add-on, forty times zero point six zero per cent, is twenty-four lakh. Sixteen plus twenty-four.
[485] Before Prakash closes the healthy files, three for you. First: a Medium Enterprise term loan, what rate?
[495] Second: a builder's flats loan, CRE residential housing?
[502] Third: a company whose possible currency loss is eighty per cent of EBID, which two charges apply?
[514] Medium, zero point four zero. Builder's flats, zero point seven five. Above seventy-five per cent, eighty basis points plus twenty-five points of risk weight.
[524] So every healthy loan takes its sector rate, plus an EBID currency add-on on the whole loan whenever the borrower has unhedged foreign exposure.
## Chapter 2 · Sub-standard, doubtful and loss
[533] Sahana tests herself on the way to the bad files. A family's plain home loan, standard: what rate?
[543] Zero point two five, unless it is a teaser loan at two per cent.
[547] A paddy loan is standard at zero point two five. Once the crop-season rule makes it NPA, it follows the same table as any loan.
[555] Once a loan turns NPA, two definitions decide the rate: security, and unsecured exposure.
[562] Security means something real the bank can sell, properly charged to it: land, building, stock. A guarantee, even a State Government's, is not security.
[573] Realisable value means what the security would actually fetch if sold today, not its book value.
[581] An unsecured exposure is one where realisable value at the start, ab initio, is not more than ten per cent of the loan.
[588] Sub-standard means NPA for up to twelve months. It takes fifteen per cent of the whole balance; security is ignored.
[597] ECGC cover is ignored too: export-credit insurance from the Export Credit Guarantee Corporation of India.
[604] So at this stage, security doesn't lower the provision. From doubtful onwards, it does.
[609] Back to Krishna Hardware. Nineteen lakh, sub-standard, stock as security. Key in nineteen, times, fifteen, per cent: two point eight five lakh.
[620] If the loan was unsecured from the start, add ten per cent more: twenty-five per cent in all.
[626] Credit card dues usually have no security at all, so a sub-standard card account takes twenty-five per cent.
[632] Careful: two ten per cent tests look alike. This one checks security at the start: ten per cent or less means unsecured.
[641] Last class's test looks at security now. If erosion leaves it below ten per cent of the loan, the NPA jumps straight to loss.
[649] Fifty lakh loan, four lakh security from day one: unsecured, so twelve point five lakh. Forty lakh security that fell to four: loss, fifty lakh.
[660] Infrastructure loans, like roads or power plants, get a lighter twenty per cent instead of twenty-five.
[666] Condition: their cash flows run through an escrow account, a locked account from which the bank, by law, is paid first.
[673] Now doubtful loans. It is tempting to take forty per cent of the whole balance straight away.
[679] Never do that. Split every doubtful loan in two. The part not covered by security takes one hundred per cent at once.
[688] Doubtful means twelve months in sub-standard. On the secured part, the rate grows with time in doubtful: D-one, up to one year, twenty-five per cent.
[699] D-two, one to three years, forty per cent. D-three, beyond three years, one hundred per cent even on the secured part.
[706] Full portfolio cases that mix standard, sub-standard, doubtful and loss come in paper after paper, so we do one today.
[714] Let us work one in full. Tenali Paper Mills owes eighty lakh, doubtful for two years, with security that would fetch fifty lakh.
[723] Step one, the unsecured part. Key in eighty, minus, fifty, equals: thirty lakh, provided in full.
[731] Step two: two years in doubtful is D-two. Key in fifty, times, forty, per cent: twenty lakh.
[739] Add them: thirty plus twenty is fifty lakh. The usual wrong answer is thirty-two lakh, forty per cent of eighty.
[746] Now the age trap. An NPA spends its first twelve months as sub-standard. Only then does the doubtful clock start.
[755] A loan turned NPA on thirty-first March twenty twenty-five. Balance one crore twenty lakh, security eighty lakh. What is the provision on thirty-first December twenty twenty-six?
[781] Doubtful from thirty-first March twenty twenty-six, so nine months in doubtful: D-one. One twenty minus eighty, forty, at one hundred per cent.
[790] Eighty times twenty-five per cent, twenty. Total sixty lakh. Twenty-one months as NPA tempts you to D-two and seventy-two lakh, which is wrong.
[800] Some recent provisioning questions come with no options at all, so type the exact figure, and check whether the question wants lakh or crore.
[809] Next, loss assets: loans where recovery is practically gone. Write them off, or if kept on the books, provide one hundred per cent.
[817] Mangalagiri Tools is a loss asset of twenty-four lakh, with two lakh salvage value. What is the provision?
[831] Twenty-four lakh. Salvage is ignored.
[834] One more step: interest suspense, interest charged but never received, is first removed from the balance. It is not a provision.
[842] Three before the wilful defaulters. First: an unsecured road loan with an escrow in place, sub-standard, what rate?
[853] Second: a D-one loan of sixty lakh with forty lakh security, how much provision?
[867] Third: a loan that turned NPA twenty months ago, which doubtful band?
[874] Twenty per cent. Thirty lakh: twenty unsecured plus ten secured.
[880] D-one: twelve months as sub-standard, then only eight months in doubtful.
[884] So sub-standard ignores security, doubtful splits secured from unsecured, and loss takes every rupee.
## Chapter 3 · Fraud, wilful defaulters and accelerated provisioning
[892] Prakash's last red file is a fraud. First, from the ladder: what makes a loan unsecured from the start?
[903] Security that would fetch ten per cent of the loan or less, at the start.
[907] When a fraud is found, the bank normally provides one hundred per cent at once. Only financial collateral, like pledged deposits, may be set off.
[916] Or the bank may spread it over up to four quarters. If that crosses thirty-first March, the unprovided part is debited to other reserves.
[924] Never the statutory reserve under section seventeen two of the Banking Regulation Act. Next year it is reversed and charged to profit.
[933] Back to Ongole Granites. A wilful defaulter is a borrower who defaults although it can pay.
[939] Or who diverts the loan money, sells the assets charged to the bank without its consent, or breaks a promise to bring in equity.
[946] A plain business loss is not wilful. The label applies from twenty-five lakh outstanding, and banks send the list to credit bureaus every month.
[955] The rule: a company whose director appears more than once on that list keeps five per cent on its standard loan. On Ongole's one hundred twenty lakh loan, that is six lakh.
[965] One exception: a director placed by the Government or a financial institution to rescue a company does not count.
[972] If such a company's loan turns NPA, the higher rates come sooner. That is accelerated provisioning.
[978] The accelerated table counts years as NPA: doubtful one is the second year as NPA. Same clock, seen from the start.
[986] The sub-standard years change too. A secured sub-standard loan stays at fifteen per cent for the first six months, then jumps to twenty-five per cent until the year ends.
[996] A loan unsecured from the start takes twenty-five per cent for the first six months, then forty per cent. Even an unsecured infrastructure loan with an escrow loses its twenty per cent and pays twenty-five.
[1007] Lock in the jump: on the secured part, doubtful one jumps from twenty-five to forty per cent, and from doubtful two, accelerated provisioning takes one hundred per cent on both parts.
[1019] Old questions also name non-cooperative borrowers in this table. RBI cancelled that category in July twenty twenty-four. So today think only of the repeat wilful defaulter.
[1029] This repeat-wilful-defaulter table has come up in four recent exams.
[1033] Some recall notes say doubtful one is one hundred per cent on the secured part. It is forty; one hundred per cent on both parts starts in doubtful two.
[1045] Older books tie this table to hiding SMA status from CRILC, the Central Repository of Information on Large Credits. Today, repeat wilful defaulters trigger it.
[1057] Hiding stress now draws whatever higher provision and penalty RBI decides. Answer by today's rule; if only the old trigger is offered, pick it.
[1067] Your turn. Suppose Ongole slips to doubtful one, balance one hundred lakh, security sixty lakh. Work out its accelerated provision.
[1091] Unsecured, forty lakh in full. Secured: sixty, times, forty, per cent, twenty-four lakh.
[1099] Total, sixty-four lakh: nine lakh more than a normal D-one loan.
[1104] One more add-on, only for borrowers owing fifteen hundred crore or more across lenders. After a default, lenders get thirty days to review the account.
[1114] Their rescue plan is a resolution plan. If it is not in place within one hundred eighty days after those thirty days, each bank adds twenty per cent.
[1123] If it is still not done a year after the review began, add fifteen per cent more: thirty-five per cent extra over the normal provision, never above one hundred.
[1134] RBI's new Expected Credit Loss rules, ECL, start on first April twenty twenty-seven. Your May or June paper follows the rules as they stood on thirty-first December twenty twenty-six, so you answer with today's percentages.
[1149] One change worth knowing: under ECL a fraud is provided in full at once; the four-quarter spread ends.
[1157] Two for you. First: Ongole's standard loan, director listed twice, what rate?
[1166] Second: when do the expected credit loss rules begin?
[1173] Five per cent on the standard loan, and first April twenty twenty-seven.
[1177] With repeat wilful defaulters, remember two jumps: five per cent while standard, and one hundred per cent on both parts by doubtful two.
## Chapter 4 · PCR, floating provisions and a mixed check
[1187] Divya steps back to the whole bank. First: which reserve may never absorb a fraud's unprovided part?
[1197] The statutory reserve under section seventeen two. Only other reserves may.
[1202] PCR, the provisioning coverage ratio, shows how much of its bad loans a bank has already covered.
[1208] It is NPA provisions divided by gross NPAs, the non-performing assets, times one hundred. Gross means before deducting any provision.
[1217] Some exam options still print seventy per cent as RBI's floor.
[1222] RBI sets no minimum today. Seventy per cent was a one-time target, for thirtieth September twenty ten.
[1229] PCR, and above all its denominator, is an old favourite of the paper setter.
[1235] The surplus above normal provisions, at that one-time target, became the countercyclical provisioning buffer: a cushion built in good years.
[1246] It may be used for specific NPA provisions only in a system-wide downturn, with RBI's prior approval. Floating provisions, which are extra cushions set aside voluntarily by the bank, also need the Board.
[1258] Floating provisions are tied to no single loan and used only in extraordinary events like a pandemic or a market crash.
[1265] That needs the Board's approval and RBI's prior permission; they are never written back to profit.
[1271] Until used, they reduce net NPA or count in Tier two, within the one point two five per cent cap.
[1278] Let us work out PCR. Gross NPAs four hundred crore, specific provisions two sixty crore, floating provisions not counted in Tier two, twenty crore, plus fifteen crore of standard provisions on the books.
[1293] Key in two sixty, plus, twenty, equals two eighty. Divide by four hundred, times one hundred: seventy per cent.
[1301] And net NPA is gross NPAs less those provisions: four hundred, minus, two eighty, one hundred twenty crore. Standard provisions enter neither figure.
[1312] The fifteen crore of standard provisions stays out; adding it is the commonest slip.
[1317] Mixed check from across the class. First: a CRE loan, standard, what rate?
[1326] Second: a sub-standard secured loan, what rate?
[1333] Third: may floating provisions be written back to profit and loss?
[1341] One per cent. Fifteen per cent. And no, never written back.
[1346] For PCR, keep it simple: NPA provisions divided by gross NPAs, standard provisions stay out, and RBI sets no minimum floor.
[1355] Now one full case, the kind the recent papers set. South Bank's Guntur branch, thirty-first December twenty twenty-six, figures in lakh.
[1365] Account one: a standard Medium Enterprise term loan of fifty lakh. Account two: an unsecured loan of twenty lakh, NPA for eight months, to a company whose director appears twice on the wilful defaulters' list.
[1379] Account three: an ordinary loan of ninety lakh, NPA since thirty-first March twenty twenty-four, security that would fetch fifty lakh. Account four: a loss asset of ten lakh, with a salvage value of one lakh.
[1394] Step one: what is the provision on account one?
[1402] Zero point two zero lakh. Medium Enterprise takes zero point four zero per cent: fifty, times, zero point four zero, per cent.
[1411] Step two: what is the provision on account two?
[1420] Eight lakh. Unsecured, sub-standard, past six months, under the accelerated table: forty per cent of twenty.
[1428] Step three: what is account three's asset class and provision? Stop the video here if you'd like to press the keys yourself.
[1450] Sixty lakh. Sub-standard ended on thirty-first March twenty twenty-five; twenty-one months in doubtful makes it D-two. Unsecured forty lakh in full, plus fifty times forty per cent, twenty lakh.
[1462] Step four: what is the provision on account four?
[1470] Ten lakh, in full. A loss asset ignores salvage value.
[1475] Step five: take those three NPA accounts, twenty, ninety, and ten lakh, with provisions of eight, sixty, and ten lakh. Pause the video to compute all four: find gross NPA, total NPA provision, net NPA, and PCR.
[1505] Gross NPA: twenty plus ninety plus ten is one hundred twenty lakh. Provisions: eight plus sixty plus ten is seventy-eight lakh. Net NPA: forty-two lakh. PCR: seventy-eight divided by one hundred twenty, times one hundred, is sixty-five per cent. Account one's standard provision stays out of all of it.
[1528] Five more now, shaped the way the exam shapes them. First, three statements. Statement one: an individual housing loan carries zero point two five per cent. Statement two: a teaser-rate home loan carries two per cent at the start. Statement three: a CRE residential housing loan carries one per cent. Which are correct?
[1557] One and two. CRE residential housing carries zero point seven five per cent; one per cent is ordinary CRE.
[1565] Two, the odd one out: among specific NPA provisions, floating provisions not counted in Tier two, and provisions on standard loans, which does not go into the top line of PCR?
[1582] Provisions on standard loans. They never enter PCR.
[1586] Third, no options: a standard Medium Enterprise loan of thirty crore, possible currency loss twenty-five per cent of EBID. Pause if you want to key it in: what is the total provision?
[1611] Eighteen lakh. Zero point four zero plus twenty basis points is zero point six zero per cent of thirty crore.
[1619] Four: an unsecured infrastructure loan with an escrow, to a company with a repeat-wilful-defaulter director, NPA for four months. What rate?
[1634] Twenty-five per cent. The escrow's twenty per cent is lost under the accelerated table.
[1639] Fifth, no options: South Bank has five hundred crore lent to a borrower who owes eighteen hundred crore across lenders. No plan is in place three hundred sixty-five days after the review period began. What is the extra provision?
[1669] One hundred seventy-five crore. Twenty per cent after the first hundred and eighty days, plus fifteen more: thirty-five per cent of five hundred.
## Close
[1677] The asset-quality branch has four new boxes. Name them for Sahana.
[1686] Provisions, UFCE, wilful defaulters, and PCR, all under asset quality.
[1693] One practice sum before next class: a fifty crore standard CRE loan, borrower's possible currency loss forty per cent of EBID. Work out the total provision and bring that figure next time.
[1705] Next class works a full NPA case with guarantee cover from ECGC or CGTMSE, the Credit Guarantee Fund Trust for Micro and Small Enterprises.
[1715] Hold one question until then: when a bad loan has both security and a guarantee, which comes off first?
[1722] Every loan carries its price tag, from a healthy home loan to a fraud. Next class, Divya opens a full case file, with guarantees in it.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
