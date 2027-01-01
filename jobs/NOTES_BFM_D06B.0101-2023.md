# Write the notes of one class: CAIIB Bank Financial Management · class D06b: Managing interest rate risk · 2027-01-01 20:23 IST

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
"id": "D06b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Bengaluru, South Bank's treasury floor. Mr. Venkat is printing last class's duration gap number for tomorrow's meeting of ALCO, the Asset Liability Management Committee, where the Board has one blunt question: whether to reshape the balance sheet, or hedge it.
[18] First, a quick warm-up from last class's practice sum, remembering asset duration minus weighted liability duration: rate-sensitive assets, RSA, five thousand crore, asset duration MDA three years; rate-sensitive liabilities, RSL, four thousand crore, liability duration MDL one year. Pause if you want to key it in: what is the duration gap?
[50] Two point two years. Four thousand over five thousand is zero point eight; times one year, zero point eight; three minus that.
[59] And the change in equity at plus one per cent: two point two, times five thousand, times one per cent, a hundred ten crore. With the minus sign, a fall.
[69] Now look at South Bank's own figure: a duration gap of one point eight five, where the standard two-hundred-basis-point shock took thirty-seven per cent off net worth.
[80] So the Board asks ALCO whether to reshape the balance sheet or hedge it with derivatives.
[85] Sahana adds a sharp question of her own: why not just bring the gap to zero and stop worrying?
## Chapter 1 · Two levers: reshape and hedge
[94] Because no bank can remove both kinds of rate risk at once. Lock everything in long fixed bonds, and earnings stay steady, but value swings.
[103] Keep everything overnight, and value stays steady, but earnings jump with every rate move. So a bank chooses its risk, inside Board limits.
[112] Lever one: reshape the balance sheet. ALCO changes the periods and the mix of the new loans, deposits and investments it takes on.
[121] It can shorten or lengthen investments, change deposit periods, fixed or floating, and change how often loan rates reset.
[129] South Bank's problem is long assets sitting against short liabilities. Which way should each side move?
[140] Shorten the assets, or make them floating, and lengthen the liabilities. The two sides come closer, and the gap narrows.
[147] The same logic for a liability-sensitive bank, one whose deposits reprice faster than its loans. Rates are expected to rise.
[155] Its deposit costs would climb faster than its loan income. To cut that sensitivity, it moves the two sides the same way South Bank did.
[164] Loans turn floating, so income resets sooner. Fixed deposits get longer, so costs stay locked.
[170] One paper asked the reverse: which tactic is not appropriate for lowering liability sensitivity? Always read the word not twice.
[179] The wrong ones go the other way: lengthening fixed-rate loans, buying long fixed bonds, or moving long deposits into short money. Each widens the gap.
[190] Lengthening fixed-rate assets helps the opposite bank: an asset-sensitive one, when rates are expected to fall.
[198] Can treasury simply sell its long held-to-maturity bonds to shorten the book?
[206] Only a little. From the investment class: sales out of HTM, held to maturity, are capped at five per cent of the opening carrying value a year, unless RBI approves.
[217] Bonds a bank expects to sell for rate management belong in AFS, available for sale, from the start. Moving between categories needs the Board and RBI.
[228] Reshaping is slow, so there is lever two: hedging off the balance sheet with rupee rate derivatives.
[235] RBI's derivatives directions, in force from March twenty twenty-six, allow a hedge for the whole balance sheet, a portfolio, or a single item.
[244] The tools you met in the treasury classes include interest rate swaps, forward rate agreements, and interest rate futures. They also include caps and floors, which set rate ceilings and floors, collars, which combine both into a band, and swaptions, which are options to enter a swap.
[263] And a swap that hedges an HTM bond does not spoil its HTM label. The swap is a separate deal.
[270] To pick the right swap when rates are expected up and the bank is liability-sensitive, the bank wants to pay a fixed rate and receive a floating one.
[279] If rates rise, the floating it receives climbs with its deposit costs, while what it pays stays fixed.
[286] Now flip it: a positive gap, and rates expected to fall. Which swap fits?
[296] Receive fixed, pay floating. The fixed receipts hold up while floating income falls.
[301] Two styles of using these levers. A defensive bank keeps its gap near zero, so net interest income, NII, stays steady whichever way rates go.
[312] An aggressive bank takes a view. Expecting a rise, it widens a positive gap; expecting a fall, it widens a negative one.
[320] Four combinations, then. A positive gap gains when rates rise and needs protection when they fall. A negative gap gains when rates fall and must defend when they rise.
[332] One old limit has gone. Older books cap the PV zero one of rupee derivatives at zero point two five per cent of net worth, where PV zero one is the rupee change in value for a one-basis-point rate move.
[346] RBI deleted that cap on the nineteenth of October twenty twenty-six. The five per cent HTM sale rule stays.
[353] Examiners plant the deleted cap as if it still stood.
## Chapter 2 · Who decides, and who checks
[358] Tomorrow's ALCO meeting has a place in a ladder of four steps.
[362] At the top, the Board: it owns the strategy, the policies, the risk appetite and the limits.
[369] Next, the executive Risk Management Committee, which reports to the Board. It looks at each risk and how risks feed each other.
[377] Then ALCO, headed by the chief executive or an executive director. It carries out the strategy and keeps the bank within the limits.
[386] At the bottom sits the ALM Support Group, ALM meaning asset liability management: the staff who analyse, simulate, and report to ALCO.
[397] Limits on earnings at risk, and on swings in the market value of equity, are set with the Board or its Risk Management Committee.
[404] ALCO gives prior approval to the yields, assumptions, buckets and behaviour studies used in the duration gap.
[412] Should the dealers who take rate positions also measure and report their own risk?
[420] No, the same desk cannot take the risk and measure its own performance. The risk-control unit stays independent and reports straight to senior management and the Board.
[430] A new product gets a careful review and a test phase before it goes out. A major hedge is approved in advance, with its own limits.
[439] Any position over a Board limit, or about to cross one, goes up the ladder at once, with a set rule for what happens next.
[447] Reports to the Board carry the summary and the detail behind it: exposures, limits, key assumptions, stress tests and audit findings.
[456] Policies and key assumptions are reviewed at least once a year. Models are checked independently, and the Audit Committee of the Board vets the auditor.
[464] In the exam, governance comes as three statements to judge, or a which-is-not that swaps the roles. Keep the ladder in order.
[473] Quick check. Who gives prior approval to the buckets and behaviour studies in the duration gap?
[482] ALCO.
## Chapter 3 · R-B-I's rules: in force today, and coming
[484] Interest rate risk in the banking book, IRRBB, is the risk to a bank's capital and earnings from rate moves hitting everything outside the trading book.
[493] Its three main kinds you already know: gap risk, basis risk and option risk.
[499] Sahana has read two different rulebooks on this. Which one is actually in force today?
[509] In force today is chapter seven of the ALM Directions, twenty twenty-five: both the repricing gap and the duration gap, on the whole balance sheet.
[519] Eleven time buckets. For deposits with no fixed maturity, like savings, banks study at least three years of behaviour, revised once a year in the first quarter.
[529] The shock is two hundred basis points, and the outlier line is a fall of more than twenty per cent of the market value of equity.
[538] Issued and coming next are the Basel-style IRRBB rules, issued in February twenty twenty-three and now in the Forthcoming Instructions Directions. The start date is not yet notified.
[551] Only after it starts will the old gap and duration methods be phased out. Meanwhile, banks already send RBI quarterly figures on the change in economic value and in NII.
[564] When it starts, there are nineteen time buckets. For economic value, banks run six shock tests: parallel up and down, steeper, flatter, short rates up, and short rates down. For NII, they run two parallel shocks.
[579] For rupees, RBI sets three shock sizes: two hundred fifty basis points parallel, three hundred for short rates, and two hundred for long rates.
[590] The change in economic value assumes a run-off balance sheet: today's positions simply mature, nothing is replaced, and the bank's own equity is left out.
[600] The change in NII assumes a constant balance sheet: whatever matures is replaced like for like, over a rolling twelve months.
[607] Deposits with no fixed maturity are split into core and non-core using ten years of data. Non-core goes overnight.
[617] Core deposits are capped in three tiers: retail transactional accounts, like active salary accounts, at ninety per cent and five years; retail non-transactional, like idle savings, at seventy per cent and four and a half years; and wholesale at fifty per cent and four years.
[634] The outlier line tightens: a fall in economic value of more than fifteen per cent of Tier one capital, under any of the six shocks.
[644] It sits in Pillar two, the supervisor's review. An outlier may be told to raise capital, cut the exposure, tighten its assumptions or improve its controls. Pillar three adds yearly disclosures.
[656] Examiners swap the two columns: eleven buckets with nineteen, two hundred basis points with two hundred fifty, twenty per cent of equity value with fifteen per cent of Tier one.
[668] Under the coming rules, which balance sheet does the change in economic value assume?
[676] Run-off, without the bank's own equity. The constant balance sheet is for NII.
## Close
[682] Let's test the outlier line on Godavari Bank's figures, with no options to lean on.
[688] RSA eight thousand crore, duration three point two zero years; RSL six thousand crore, duration two point zero zero; equity twelve hundred crore; and a shock of plus two hundred basis points.
[702] Step one: pause if you want to jot those figures down, then find the duration gap.
[715] Six thousand over eight thousand: zero point seven five. Times two: one point five. Three point two zero minus one point five: one point seven zero years.
[726] Step two: find the change in equity, and say whether Godavari Bank is an outlier today.
[742] One point seven times eight thousand, times two per cent, is two hundred seventy-two crore down. Divided by twelve hundred, that is twenty-two point six seven per cent. Past twenty, so it is an outlier.
[754] Step three: a pay-fixed swap brings the gap down to one point two zero. What is the new percentage fall?
[771] One point two times eight thousand, times two per cent, is one hundred ninety-two crore. Divided by twelve hundred, that is sixteen per cent, safely inside the line.
[781] Two slips cost marks: dividing by assets instead of equity, and keying two hundred basis points as twenty per cent instead of two.
[789] Six questions to finish, and one is a sum with no options.
[796] First. A bank wants to lower its liability sensitivity before rates rise. Which is not appropriate: floating-rate loans, five-year fixed deposits, replacing two-year fixed loans with seven-year fixed loans, or shorter AFS bonds?
[817] The seven-year fixed loans. Longer fixed assets widen the negative gap.
[822] Second, three statements. One: ALCO approves the bank's risk appetite and earnings limits. Two: dealers must not measure their own risk. Three: the Audit Committee of the Board vets the model auditor. Which are correct?
[844] Two and three. The Board, or its Risk Management Committee, sets appetite and limits; ALCO carries them out.
[851] Third, no options. An HTM book opened the year at eighteen thousand crore and closed at twenty thousand. What is the most it may sell without RBI's approval?
[870] Nine hundred crore: five per cent of the opening eighteen thousand. The closing figure is the distractor.
[876] Fourth, three statements. One: a swap on an HTM bond keeps it HTM. Two: rupee derivatives are capped at a PV zero one of zero point two five per cent of net worth. Three: hedges can cover a portfolio. Which one is not correct today?
[898] The PV zero one cap. It was deleted in October twenty twenty-six.
[903] Fifth. How many time buckets in today's gap statement, and how many under the coming IRRBB rules?
[914] Eleven today; nineteen when the new rules start.
[918] Sixth, three statements on the coming framework. One: economic value uses a run-off balance sheet. Two: the rupee parallel shock is two hundred basis points. Three: the outlier line is fifteen per cent of Tier one. Which are correct?
[941] One and three. The coming rupee parallel shock is two hundred fifty; two hundred is today's.
[947] Today's class stands on three pillars. Say them in order, with one line each.
[958] Strategies: reshape or hedge, the four-box table, and no PV zero one cap. Controls: the four-step ladder and an independent check. IRRBB: today's eleven-bucket rules against the coming nineteen-bucket ones.
[973] Before next class, try this practice sum: a duration gap of one point five, RSA six thousand crore, equity six hundred crore. At plus two hundred basis points, find the per cent fall and whether it is an outlier.
[988] And for next class: two branches report the same profit, but one made it on treasury gains in a year of falling rates. Which profit would you plan on?
[1001] That is how a bank reshapes, hedges, and controls its rate risk. Next class, we ask whether the profit it earned was actually worth the risk.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
