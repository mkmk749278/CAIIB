# Write the notes of one class: CAIIB Bank Financial Management · class D04: NPA and provisioning case study · 2027-01-01 20:23 IST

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
"id": "D04", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[1] Thirty-first March at Prakash's desk in Guntur. Divya opens Bala Logistics: one hundred twenty lakh overdue for two and a half years, with security worth ninety lakh on paper but only fifty lakh in a sale today. Do we simply take forty per cent of one hundred twenty lakh, or split the balance into secured and unsecured first?
[27] Keep your pick ready; we prove it in chapter one. First, last class's provision sum: a fifty crore standard CRE loan, commercial real estate, with a possible currency loss of forty per cent of EBID.
[40] EBID means earnings before interest and depreciation. What is the total provision?
[55] Commercial real estate takes one per cent while standard: fifty lakh. And on unhedged foreign currency exposure, forty per cent of EBID falls in the forty-basis-point band.
[65] A basis point is one hundredth of one per cent, so forty basis points on fifty crore adds twenty lakh.
[73] Key in fifty, times, one point four, per cent: zero point seven. Seventy lakh, on a loan that is still healthy.
[82] And last class's closing question: a bad loan has both security and a guarantee. Which comes off first?
[92] The security. The guarantee covers only the part the security cannot. In chapter three we prove it with real figures.
[99] We work a full three-loan case today, then a guarantee with interest suspense, and then we follow a bad loan down the roads out of the bank.
## Chapter 1 · Read the branch case
[108] Notice the two security numbers in Bala Logistics: book value is what the security was worth on paper when the loan was given, while realisable value is what a sale would actually fetch now.
[120] Before you pick up the calculator, check three details in the file: how long it's been NPA, what the security would actually fetch, and any deductions.
[130] Which rules do we use today? The ones in force on thirty-first December, twenty twenty-six, because that is the cut-off for a May or June paper: RBI's provisioning directions of twenty twenty-five.
[142] A new system, ECL, expected credit loss, is already issued, but it starts only on first April twenty twenty-seven.
[150] So every sum today uses the present rules: a fixed percentage for each class of bad loan.
[156] Sahana reads Bala's file aloud: ninety lakh book value, fifty lakh realisable. Which figure goes into the sum?
[167] Fifty lakh, the realisable value, estimated realistically. Book value shows what the bank hoped for; realisable value shows what it can actually recover.
## Chapter 2 · Three borrowers, one total
[177] Now line up all three borrowers on Divya's list.
[180] Borrower A, Aruna Textiles: balance eighty lakh, an NPA for six months, realisable security sixty lakh.
[188] Borrower B, Bala Logistics: one hundred twenty lakh, an NPA for two and a half years, realisable security fifty lakh.
[197] Borrower C, Chitra Agro Traders: forty lakh. The stock is missing, and the auditor has marked the loan as not recoverable.
[206] It is still sitting in the books.
[208] First question: classify all three. Name A, B, and C before I do.
[218] A is sub-standard: an NPA for twelve months or less. If a sub-standard loan is unsecured from the start, it takes twenty-five per cent; here the security is well above ten per cent, so it counts as secured.
[232] B spent its first year as sub-standard, then eighteen months in doubtful. That puts it in D-two, one to three years in doubtful.
[241] Keep the clock straight: the doubtful age counts from the day the loan became doubtful, not from the day it became an NPA.
[249] C is a loss asset: the auditor has found the loss, but the bank has not yet written it off.
[255] Second question: Aruna's provision. Sub-standard takes fifteen per cent of the whole balance; the security does not lower it.
[263] Key in eighty, times, fifteen, per cent: twelve lakh.
[268] Third question: Bala. Our opening guess was forty per cent of one hundred twenty, forty-eight lakh. That is the classic wrong answer.
[277] A doubtful loan is always split in two. The part the security cannot cover is the unsecured part, and it takes one hundred per cent.
[286] One hundred twenty minus fifty is seventy lakh unsecured. At one hundred per cent, that is seventy lakh.
[293] The fifty lakh secured part takes the D-two rate, forty per cent. Key in fifty, times, forty, per cent: twenty lakh.
[301] Seventy plus twenty: Bala needs ninety lakh. That is almost double the forty-eight lakh trap.
[308] A quick second one: a D-one loan of ninety lakh with fifty lakh security, what is the provision?
[322] Forty lakh unsecured in full, plus fifty times twenty-five per cent, twelve point five. Fifty-two point five lakh, not twenty-two point five.
[331] This split into secured and unsecured parts is asked again and again.
[337] One paper gave the date a loan turned NPA, not its asset class, so working out the age was part of the sum.
[344] Fourth question: Chitra, the forty lakh loss asset still in the books. What rate?
[352] One hundred per cent. A loss asset should be written off; if it stays in the books, the whole forty lakh is provided.
[360] Fifth question: the total. Twelve, plus ninety, plus forty: one hundred forty-two lakh.
[366] Gross NPA means all bad loans before provisions: two hundred forty lakh here. Net NPA is what is left after provisions: ninety-eight lakh.
[377] PCR, the provisioning coverage ratio, is provisions divided by gross NPA. One forty-two over two forty: about fifty-nine per cent.
[387] One boundary to guard: provisions on standard loans sit in Schedule five, under other liabilities and provisions. They are never taken off gross NPA for net NPA, and never added to the top of PCR.
[400] Gross NPA, net NPA and PCR usually come together, as three questions on one table.
[408] Papers also want net NPA as a percentage. Take care with the lower number. It is net advances: all the loans, minus the provisions held for bad loans.
[419] Say all the loans of this branch are eighty crore rupees, which is eight thousand lakh. The provisions are one hundred forty-two lakh. What is its net NPA ratio?
[441] Net advances are seven thousand eight hundred fifty-eight. Ninety-eight divided by that is one point two five percent.
[448] Two for you now, answers aloud.
[450] If Bala had been doubtful for four years, what rate would its fifty lakh secured part take?
[460] One hundred per cent. Beyond three years in doubtful is D-three, and D-three takes everything.
[467] And does RBI demand a minimum PCR of seventy per cent today?
[475] No. There is no minimum now; each bank decides its own coverage. Seventy per cent was a one-time target for September twenty ten, so in the options it is a trap. Now the guarantees, and three habits go with us: realisable value, a split for every doubtful loan, and no standard provisions in PCR.
## Chapter 3 · Suspense, security, then cover
[496] Divya pulls out an export loan, now sub-standard. It carries cover from ECGC, the Export Credit Guarantee Corporation of India.
[504] ECGC insures banks' export loans: if the exporter fails, it pays part of the loss. Does that cover cut the provision now?
[516] No. Sub-standard takes fifteen per cent of the whole balance, with security and cover both ignored. ECGC cover counts only once the loan is doubtful.
[527] CGTMSE cover works differently. That is the Credit Guarantee Fund Trust for Micro and Small Enterprises, a guarantee for small firms' loans.
[536] Once such a loan is an NPA, at any stage, the guaranteed part needs no provision. Only the rest is provided.
[543] So a forty lakh sub-standard loan with twenty-four lakh guaranteed: sixteen lakh, times fifteen per cent, two point four lakh.
[552] Mix them up and you lose the mark: ECGC counts in doubtful only, while CGTMSE counts at any NPA stage.
[560] Now a harder file: Chilakaluripet Castings, an MSME, a micro, small and medium enterprise.
[568] It is in D-two, with seventy-five per cent CGTMSE cover.
[572] The balance is sixty lakh, and four lakh of it sits in interest suspense.
[577] Sahana asks what interest suspense is. It is interest charged on paper but never received, so the bank keeps it out of income.
[586] The security's book value is twenty lakh. The valuer cuts a quarter for a quick sale, and legal and selling costs take one lakh.
[595] Sahana's instinct: the four lakh in suspense is already set aside, so count it as provision. That is the trap.
[603] Interest suspense is never a provision. Take it off the balance first. Sixty minus four: fifty-six lakh.
[610] Next, the realisable value. Twenty lakh less a quarter is fifteen; less one lakh of costs, fourteen lakh.
[617] That quarter cut, the haircut, is this valuer's estimate for this case. RBI sets no haircut rate; it asks only for a realistic value.
[627] Now the order. Security comes off before the cover. Fifty-six minus fourteen leaves forty-two lakh unsecured.
[635] Never put the cover on the full sixty lakh. Cover works only on the part the security cannot reach.
[642] Seventy-five per cent of forty-two is thirty-one point five lakh. The guaranteed part needs no provision.
[648] Forty-two minus thirty-one point five leaves ten point five lakh, unsecured and uncovered. That takes one hundred per cent.
[656] The fourteen lakh secured part takes the D-two rate. Fourteen, times forty, per cent: five point six lakh.
[663] Ten point five plus five point six: sixteen point one lakh in all.
[668] Now change one fact. Suppose the security, after the cut and costs, would fetch only four lakh.
[674] The rule compares that with the amount outstanding in the account, sixty lakh. Ten per cent of sixty is six lakh, and four is below it; even on the net fifty-six, the line is five point six, so the answer is the same.
[690] So the rules ignore the security completely, and the account goes straight to loss.
[695] With security ignored, all fifty-six lakh is unsecured. Seventy-five per cent cover takes forty-two lakh; the other fourteen lakh is provided in full.
[706] ECGC would not help a loss asset: the rules allow its deduction only for doubtful loans. Then the whole balance is provided.
[715] One more warning. LGD, loss given default, never enters today's provisioning sums.
[721] LGD belongs to the ECL system that starts in April twenty twenty-seven. Under the rules your paper follows, a provisioning sum never uses it.
[731] Your turn. Eastern Spices: fifty lakh, two lakh in interest suspense, D-one, realisable security eighteen lakh, fifty per cent ECGC cover. Work out the provision.
[759] Fifty minus two, forty-eight. Minus eighteen, thirty lakh unsecured. Cover takes half, so fifteen lakh is uncovered, at one hundred per cent.
[769] Eighteen lakh secured at the D-one rate, twenty-five per cent: four point five. Total, nineteen point five lakh.
[777] If you got twenty point five lakh, you left the interest suspense in. Always follow the same order: deduct suspense first, then realisable security, then apply guarantee cover.
## Chapter 4 · Fix the loan: restructuring
[789] Krishna Hardware pays half its overdue interest. Can Prakash call it standard again?
[797] No. A plain NPA goes back to standard only when every rupee overdue, on every facility of that borrower, is paid.
[806] Now suppose a borrower cannot pay everything. The bank restructures: it changes the loan's terms, a longer period or smaller instalments.
[815] A standard loan that is restructured drops to sub-standard at once. An NPA that is restructured keeps its class and keeps ageing.
[824] It cannot climb back on the first payment; it must get through a watch with no default.
[829] That watch, the monitoring period, lasts until at least ten per cent is repaid, counting interest added to the loan, and at least one year.
[838] For loans of one hundred crore or more, a credit rating agency must also grade it triple B minus or better.
[845] That is the lowest investment grade, meaning reasonably safe. From five hundred crore, two agencies must give that grade.
[853] Small firms, MSME loans below twenty-five crore, follow a simpler test: one year of clean payment from the first instalment.
[861] And what is clean for a cash credit or an overdraft? It has no instalments. There, the balance must not stay above the limit, or the drawing power if that is lower, for more than thirty days in a row.
[874] The watch does not stop at the upgrade. It runs on as the specified period, until twenty per cent is repaid.
[881] A default during either watch means a fresh plan. Fifteen per cent extra provision follows when the review period ends, thirty days after the default. This is not the twenty per cent for a late plan on very large borrowers from last class; that one is about time lost, this one about a new default.
[901] Two numbers to watch, and they do different jobs: ten per cent repaid plus one clean year lifts the loan, while twenty per cent repaid ends the watch.
[910] Quick check. A restructured loan has repaid twelve per cent in its first eight months. Can it be upgraded?
[921] Not yet. Ten per cent is done, but one year from the first payment is not. Four more clean months first.
## Chapter 5 · Court or sale: the code and NARCL
[928] When restructuring fails, road two is the Insolvency and Bankruptcy Code, twenty sixteen, the law for companies that cannot pay their debts.
[937] Three can start CIRP, the corporate insolvency resolution process, at the NCLT, the National Company Law Tribunal.
[946] A financial creditor, a lender like a bank, section seven; a supplier owed money, section nine; or the company itself, section ten.
[955] Under the Code, that supplier is an operational creditor, and the company that owes is the corporate debtor.
[962] The tribunal should decide within fourteen days. Once it admits the case, section fourteen declares a moratorium: a freeze on recovery.
[970] No new suits, no sale of the company's assets, and no recovery action under SARFAESI either.
[976] SARFAESI, the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act of two thousand two, lets a bank recover a secured loan that is an NPA without going to court.
[989] First a sixty-day notice to pay. If the borrower does not, the bank takes the security and sells it.
[996] An insolvency professional takes over running the company. The committee of creditors, the lenders of money, decides its future. Promoters, the owners, lose control.
[1006] Section twelve gives one hundred eighty days for a plan, and three hundred thirty days at most, court time included.
[1013] With no plan approved, the company is liquidated: its assets are sold and the money shared among creditors.
[1020] Old notes say one hundred eighty plus ninety, two hundred seventy days. Since twenty nineteen, the outer limit is three hundred thirty.
[1028] The code was amended again in twenty twenty-six, and most of that has been in force since the twenty-sixth of May. The basics you just heard stay the same.
[1040] Road three: sell the bad loan. An ARC, an asset reconstruction company, buys bad loans from banks and works to recover them.
[1049] NARCL, the National Asset Reconstruction Company Limited, is one such ARC, set up for very large old loans, above five hundred crore each.
[1061] Public sector banks own fifty-one per cent of it. A partner, IDRCL, the India Debt Resolution Company Limited, does the recovery work.
[1070] In IDRCL, public sector banks and institutions hold forty-nine per cent at most; private lenders hold the rest.
[1077] NARCL pays a bank fifteen per cent in cash and eighty-five per cent in security receipts.
[1084] A security receipt is a paper that pays the bank later, only as and when the loan is actually recovered.
[1091] Those receipts carry a Government of India guarantee, up to thirty thousand six hundred crore, valid for five years.
[1097] If recovery falls short of a receipt's face value, the guarantee pays the gap, once the loan is resolved or liquidated.
[1105] Every ARC, NARCL included, is registered with RBI, needs three hundred crore of its own funds, and must recover within five years, eight at most.
[1116] The difference is the guarantee. Only NARCL's receipts carry the government's promise; an ordinary ARC's receipts carry none.
[1124] Two quick ones on the roads after an NPA.
[1127] Under which section does a bank file for insolvency, and what is the outer time limit?
[1137] Section seven, as a financial creditor. And three hundred thirty days, court time included.
[1142] Is NARCL outside the ARC rules because the government backs it?
[1151] No. It is an ARC like any other, registered with RBI; only the government guarantee on its receipts sets it apart. Those are the three roads after an NPA: restructure with a watch, file under section seven with a three-hundred-thirty-day cap, or sell to an ARC.
## Close
[1168] One mixed question. A D-two loan has interest suspense, security, and ECGC cover. What comes off first, and can one instalment upgrade it?
[1182] Suspense first, then security, then cover. And no: a plain NPA needs every overdue rupee paid; a restructured one needs its watch.
[1193] Now Divya's last file, the kind the papers love most: standard and bad loans in one table. South Bank's Guntur branch, thirty-first March twenty twenty-six, in crore.
[1205] Standard loans: farm credit and individual housing, two hundred; small and micro enterprises, one hundred; medium enterprises, fifty; CRE residential housing, forty; ordinary CRE, sixty.
[1219] Step one: pause if you want to jot those five standard-loan amounts down and multiply by each category's rate, minding the medium enterprises. What is the total standard provision?
[1246] One point eight five crore. Farm and housing, two hundred times zero point two five per cent, zero point five zero. Small and micro, one hundred times zero point two five, zero point two five. Medium, fifty times zero point four zero, zero point two zero. CRE residential, forty times zero point seven five, zero point three zero. CRE, sixty times one per cent, zero point six zero.
[1273] Now the bad loans, given by dates, not labels. Loan one: twenty crore, NPA since thirtieth September twenty twenty-five, with no security from the start. Loan two: forty crore, NPA since thirty-first March twenty twenty-three, security fifteen crore. Loan three: ten crore, NPA since thirty-first March twenty twenty-one, security six crore.
[1298] Step two: place each loan in its asset class before calculating any rupee.
[1312] Loan one, six months: sub-standard, unsecured from the start, twenty-five per cent. Loan two: one year sub-standard to March twenty twenty-four, then two years doubtful: D-two. Loan three: four years doubtful: D-three.
[1328] Step three: work out the provision on each, and the total. Give the keys a go yourself before I go on.
[1349] Forty-six crore. Loan one: twenty times twenty-five per cent, five. Loan two: twenty-five unsecured in full, plus fifteen times forty per cent, six; thirty-one. Loan three: D-three takes all of it, ten.
[1364] Step four: find gross NPA, net NPA, and PCR. Try it on the calculator; stop the video if you need longer.
[1385] Gross seventy crore. Net, seventy minus forty-six, twenty-four crore; the one point eight five of standard provision stays out. PCR: forty-six, divide, seventy, times one hundred, sixty-five point seven one per cent.
[1401] Then five, all from Divya's kind of files. First, no options: an export loan of ninety lakh, interest suspense six lakh, doubtful for nine months, security thirty-four lakh, ECGC cover sixty per cent. What is the total provision?
[1432] Twenty-eight and a half lakh. Suspense off: eighty-four. Security off: fifty unsecured. Cover takes sixty per cent, thirty, leaving twenty at one hundred per cent. Plus thirty-four times twenty-five per cent, eight and a half.
[1446] Two, no options: an MSME loan of forty lakh, interest suspense four lakh, CGTMSE cover seventy-five per cent, security now worth three lakh. What is the provision?
[1474] Nine lakh. Three lakh is under ten per cent of the loan, so it is a loss asset and the security is ignored. Thirty-six after suspense; the cover takes twenty-seven; nine is provided in full.
[1487] Third: a loan turned NPA on thirty-first December twenty twenty-two. On thirty-first March twenty twenty-six, which asset class is it in?
[1501] D-two. Sub-standard to December twenty twenty-three, then two years and three months in doubtful.
[1507] Four, no options: gross NPAs two hundred fifty crore, specific provisions one hundred fifty, standard provisions twenty. What is PCR?
[1524] Sixty per cent. One fifty over two fifty; the twenty of standard provisions stays out.
[1529] Five: a one-hundred-fifty-crore loan was restructured. Fourteen months after the first repayment began, twelve per cent of it is repaid, no default, and one agency rates it double B plus. Can it be upgraded?
[1548] No. From one hundred crore, the rating must be investment grade, triple B minus or better. Double B plus is below that.
[1556] Tell Sahana what she missed today, aloud: the case steps, then the three roads.
[1566] Three classes, the doubtful split, suspense then security then cover; and three roads: restructure, tribunal, sale.
[1575] One practice sum before next class: NARCL buys a pool of bad loans for six hundred crore. Work out how much comes as cash, and how much as security receipts.
[1586] And one puzzle to bring with you: when interest rates rise one per cent, why does one bank's profit climb while another bank of the exact same size loses?
[1596] Three files, two guarantees and three roads out. That finishes the bad loans. Next class, Mr. Venkat from treasury picks up the interest-rate question.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
