# Write the notes of one class: CAIIB Bank Financial Management · class B13b: Liquidity risk: RBI’s norms and ratios · 2027-01-01 20:23 IST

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
"id": "B13b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
## Warm-up & Homework Check (0:00 – 1:15)
[0] It is month-end on the ALM desk. Your Dubai branch is sitting on extra US dollars, while a large rupee fixed deposit matures in Mumbai next week.
[10] Can the bank simply use those Dubai dollars to offset the rupee shortfall on its liquidity return to RBI?
[20] No. Each currency sits in its own water tank, because US dollars in Dubai cannot automatically plug a rupee gap when currency markets freeze under stress.
[31] First, the homework. How long must a bank-specific stress test run at least, and how long a general market or a combined one?
[45] At least five business days if only the bank is in trouble. At least one calendar month for the general market, and for both together.
## Opening & Branch Moment (1:15 – 2:30)
[54] Today RBI puts hard numbers on that framework: its seven stock ratios, the inter-bank cap, the maturity ladder, the rules for overseas branches and currencies, and the five returns a bank files.
[66] Keep one common mix-up out of your head from the start: a high illiquid-assets-to-total-assets ratio means less liquidity, not more, because loans and mandatory reserves are hard to turn into cash.
## Chapter 1 · The Seven Stock Ratios & IBL Limit (2:30 – 6:00)
[80] Start with RBI's seven stock-approach ratios. Think of them as balance-sheet snapshots at a single point in time, comparing sticky funding against hard-to-sell assets.
[90] First, two quick meanings before the formulas: volatile liabilities are funds that can leave the bank at short notice, such as short-term deposits and market borrowings, while temporary assets are liquid assets the bank can turn into cash quickly, such as cash, excess government securities, and short-term placements.
[110] Ratio one measures volatile-liability dependence: take volatile liabilities minus temporary assets on top, and divide by earning assets minus temporary assets on the bottom. Lower is safer, because it means less reliance on hot money to fund core earning assets.
[127] Ratio two divides core deposits, the stable deposits that stay with the bank even under mild stress, by total assets. Here, higher is safer because stable deposits anchor the book.
[138] RBI's twenty twelve liquidity guidelines printed banking-system averages beside each ratio, including fifty percent for core deposits to total assets. Today's Directions keep the seven ratios but drop that average column, so fifty percent is a reference benchmark, not a regulatory floor, and each bank's Board sets its own limit.
[158] Put numbers to it: a bank with six hundred crore of core deposits on one thousand crore of total assets sits at sixty percent, comfortably above the fifty percent benchmark, whereas four hundred and twenty crore gives forty-two percent and signals heavier reliance on volatile funding.
[178] That fifty percent benchmark has appeared in past exams, including the December twenty twenty-four sitting.
[184] Ratio three measures embedded illiquidity: loans plus mandatory Statutory Liquidity Ratio securities, mandatory Cash Reserve Ratio balances, and fixed assets, all divided by total assets. Lower is safer.
[199] Ratio four takes those exact same illiquid assets and divides them by core deposits. Again, lower is safer.
[209] Ratios five and six measure your liquid cushion: temporary assets divided by total assets, and temporary assets divided by volatile liabilities. For both, higher is safer.
[221] Watch ratio six closely: if temporary assets divided by volatile liabilities drops below one point zero, liquid cover is flashing red because ready cash and liquid placements cannot fully cover short-term volatile funds.
[236] Exam questions often flip the direction between higher-is-safer and lower-is-safer, or test whether you spot that a ratio below one point zero means strained cover.
[247] There is a trade-off on ratio five, though: piling up excess low-yield temporary assets boosts safety, yet sitting on too much cash drags down net interest margin.
[258] Ratio seven divides volatile liabilities by total assets. Lower is safer.
[264] Let us test two ratios on a one thousand crore bank with six hundred crore of core deposits, two hundred and fifty crore of volatile liabilities, and two hundred crore of temporary assets.
[275] Core deposits to total assets is six hundred over one thousand, or sixty percent. Temporary assets to volatile liabilities is two hundred over two hundred and fifty, or zero point eight zero, which sits below one point zero and flags tighter cover.
[292] Alongside the seven stock ratios, RBI caps a bank's domestic fund-based inter-bank liabilities at two hundred percent of its Net Worth as of the previous thirty-first of March.
[303] If a bank's Capital to Risk-weighted Assets Ratio, CRAR, is eleven point two five percent or higher, that domestic inter-bank cap rises to three hundred percent of Net Worth.
[314] Two items stay outside this ceiling: collateralised borrowings through tri-party repo, known as TREPS, which is short-term borrowing backed by government securities as collateral, and refinance from NABARD or SIDBI.
[328] Quick check: for healthier liquidity, should core deposits to total assets be higher or lower?
[339] Higher is safer. If you leaned toward lower, remember core deposits are the sticky retail base that rarely runs during mild shocks.
[348] One more before we move on: a bank's temporary assets divided by volatile liabilities is zero point seven five. Is its liquid cover strong or strained?
[362] Strained, because any reading below one point zero means liquid assets cannot fully cover volatile short-term liabilities.
[370] Core and temporary assets up, volatile and illiquid down. Cover below one flashes red. Inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR.
## Chapter 2 · Structural Liquidity Statement, Tolerance Limits & Broad Norms (6:00 – 9:15)
[384] Before we leave balance-sheet snapshots and open forward cash flows, name the two borrowings kept outside that domestic inter-bank ceiling.
[397] Collateralised TREPS borrowings and refinance from NABARD or SIDBI.
[402] Next on the board is the Structural Liquidity Statement, or SLS, which every bank prepares internally each day for its domestic rupee operations.
[411] Picture the Structural Liquidity Statement as a maturity ladder: a time-bucketed cash-flow table that lines up expected inflows against expected outflows in each window, computes the net bucket mismatch as inflows minus outflows, and adds those gaps progressively to get the cumulative mismatch.
[430] That ladder matters because it pinpoints the exact future window where cash outflows will outrun inflows, giving treasury time to arrange funding before a crunch hits.
[441] For instance, if Day one has a negative mismatch of twenty crore and Days two to seven have a negative mismatch of thirty crore, the cumulative negative mismatch by Day seven is fifty crore.
[452] Maturity ladder and cash-flow bucket problems have featured in past exams, including the June twenty twenty-six and December twenty twenty-six sittings.
[461] Two slotting rules apply on every ladder: items with no fixed maturity, like savings and current accounts, sit by behavioural studies, and liquid securities enter the buckets only after applicable RBI haircuts, meaning the safety discount deducted from a bond's value in case prices dip during a quick sale.
[480] An older RBI note gave ready figures, and one paper asked for them. Savings accounts: ten percent may leave soon, ninety percent stays. Current accounts: fifteen percent may leave soon, eighty-five percent stays. The part that may leave sat within the first fourteen days, and the part that stays, in one to three years.
[502] Today every bank must study its own customers. Use the old figures only if the question gives them, or asks for them.
[510] Across the first four short-term buckets, RBI caps the net cumulative negative mismatch as a percentage of cumulative cash outflows.
[519] The four cumulative ceilings climb in neat steps of five: five percent for next day, and ten percent for two to seven days.
[527] Then fifteen percent for eight to fourteen days, and twenty percent for fifteen to thirty days.
[533] After thirty days, the full eleven-bucket RBI ladder steps out in months first: thirty-one days to two months, over two to three months, over three to six months, and over six months to one year.
[547] Then it finishes with three year-scale windows: over one to three years, over three to five years, and over five years.
[555] The first month is sliced tightly into days because liquidity stress drains cash fast; beyond thirty days, each bank sets its own Board-approved internal mismatch limits.
[567] These cumulative negative mismatch limits across time buckets have also been tested in past papers, including July twenty twenty-four.
[576] Watch for option-less typed questions on the eight-to-fourteen-day or fifteen-to-thirty-day cap, plus numerical traps that show a standalone bucket percentage or tempt you to divide by inflows instead of cumulative outflows.
[589] Run a quick test: suppose cumulative fourteen-day outflows are two thousand crore and cumulative inflows are one thousand six hundred and sixty crore.
[599] The cumulative negative gap is three hundred and forty crore. Divide three hundred and forty by two thousand crore of outflows and you get seventeen percent, breaching the fifteen percent cap by two percentage points.
[612] For overseas operations, RBI adds three broad structural norms: no voluntary risk exposure normally beyond ten years, and long-term resources of over three years must cover at least seventy percent of long-term assets.
[628] Combine long-term and medium-term funds, meaning six months to three years plus over three years, and those resources must cover at least eighty percent of long plus medium-term assets.
[640] Check your instinct here: does the fifteen percent limit apply to the eight-to-fourteen-day bucket on its own, or cumulatively from day one?
[654] Cumulatively from day one. The tolerance limit always applies to the net cumulative negative mismatch against cumulative outflows, never a single isolated bucket.
[666] Try a quick cumulative sum, and give the keys a go yourself before I go on. Next day has outflows of three hundred crore and a gap of minus twelve crore; days two to seven have outflows of nine hundred crore and a gap of minus eighty-four crore. Is the seven-day cumulative mismatch within the ten percent cap?
[698] Yes, it sits inside the cap. Add the crore gaps first: twelve plus eighty-four gives ninety-six crore. Add the crore outflows: three hundred plus nine hundred gives one thousand two hundred crore. Ninety-six divided by one thousand two hundred is eight percent, safely under ten percent. Always add the crore gaps and crore outflows, never the two percentages.
[724] Say it with me: five, ten, fifteen, twenty, on cumulative outflows across thirty days. Overseas: caps at ten years, seventy long, eighty long plus medium.
## Chapter 3 · Currencies, Overseas Operations & Foreign Banks (9:15 – 11:45)
[737] Now let us cross borders into currency rules and overseas offices. One check from the broad norms: what minimum share of long-term assets must long-term resources cover?
[752] At least seventy percent.
[754] Across borders, currency-wise liquidity controls apply separately to every currency that forms ten percent or more of a bank's consolidated overseas balance sheet.
[764] Inter-currency netting of maturity gaps is strictly forbidden, because foreign-exchange swap markets can seize up right when a crisis hits.
[773] Banks choose centralised or decentralised currency funding depending on host-country transfer barriers and local market depth.
[781] Indian banks' overseas branches and subsidiaries follow host-country regulation or home RBI regulation, whichever is more stringent.
[789] Notice the split between the two structures: overseas branches may lean on Head Office only in extreme stress, whereas overseas subsidiaries must remain self-reliant.
[800] Foreign bank branches operating in India must likewise stay self-reliant for Indian liquidity and build parent transfer lags into their contingency funding plans.
[811] Back to our Dubai branch opener: can a bank net a US dollar maturity deficit against a rupee surplus?
[822] No. Inter-currency netting is strictly disallowed, because convertibility can vanish in stress.
[828] So a ten percent currency gets its own tank, with zero netting across currencies. The stricter of host or home applies. And subsidiaries plus foreign branches in India stay self-reliant.
## Chapter 4 · MIS, Five SLS Parts, Due Dates & Controls (11:45 – 14:15)
[842] Now let us see how all of these numbers reach RBI on time, and who audits them behind the scenes.
[848] Now, how does this ladder actually reach RBI? Through five separate parts of the Structural Liquidity Statement.
[855] Parts A one for domestic currency, A two for foreign currency in Indian operations, and A three for combined Indian operations are all filed fortnightly, as of the fifteenth and the last day of the month, within seven days.
[870] Part B for overseas branch operations is filed monthly within fifteen days, and Part C for consolidated bank operations is filed quarterly within twenty-one days.
[881] The reporting periodicity of these five Structural Liquidity Statement parts has come up in past exams, including December twenty twenty-three.
[890] Examiners like to frame this as an incorrect-statement or except-style question claiming Part B overseas operations are filed fortnightly instead of monthly.
[900] Alongside filing, an independent internal review checks the accuracy of the liquidity management information system, or MIS.
[908] Seven days, fifteen days, twenty-one days: that is the whole filing calendar.
[915] Every day's structural liquidity output feeds into timely MIS reports for the Asset-Liability Management Committee, or ALCO, and the Board, highlighting limit utilisation and funding trends.
[928] Meanwhile, that independent internal review verifies data integrity, validates behavioural studies, and escalates any policy breaches without delay.
[937] Keep in mind how quickly these limits bite: even a two percentage point breach in the fourteen-day bucket triggers immediate ALCO corrective action.
[946] Before we run a full branch calculation, line up the main exam traps side by side: high illiquid-assets-to-total-assets means lower liquidity, whereas high core-deposits-to-total-assets means higher liquidity.
[960] Second, tolerance limits always test cumulative gaps against cumulative outflows, and Part B overseas operations are filed monthly, not fortnightly.
[971] Third, overseas controls run currency-wise for every currency that makes up ten percent or more of the consolidated overseas balance sheet.
[980] Fourth, when placing liquid securities into early time buckets, you must deduct RBI haircuts first.
[987] Fifth, the stable core portion of current and savings accounts, or CASA, sits in longer buckets because customers rarely withdraw all balances at once.
[997] And sixth, centralised treasury pooling works only when cross-border currency transfers remain unrestricted under host law.
[1005] Let us test three of those rules from across today's session. First: what is the cumulative negative mismatch cap for eight to fourteen days?
[1018] Fifteen percent of cumulative cash outflows.
[1021] Second: can a foreign bank's branch in India rely solely on its overseas parent without local self-reliance?
[1032] No. Foreign bank branches in India must remain self-reliant and model parent transfer lags in their contingency funding plans.
[1040] Third: within how many days must Part A one be filed with RBI?
[1049] Within seven days from the fifteenth or the last day of the month.
[1053] Indian A one, A two, A three: fortnightly, in seven days. Overseas Part B: monthly, in fifteen. Consolidated Part C: quarterly, in twenty-one.
## Practice, Map Recap & Homework (14:15 – 15:45)
[1065] Now let us work through a full three-bucket rupee cash-flow case step by step, deriving every intermediate figure as you would in the exam.
[1073] We will take Day one, Days two to seven, and Days eight to fourteen one bucket at a time so you never have to juggle six figures at once.
[1081] Step one, Day one: inflows are four hundred and eighty crore and outflows are five hundred crore. Subtract outflows from inflows on your calculator: four hundred and eighty minus five hundred.
[1099] That gives a Day one standalone mismatch of minus twenty crore.
[1103] Step two, check Day one against its five percent cap: take twenty, divide by five hundred, and multiply by one hundred. What percentage do you get, and is it inside the five percent limit?
[1125] Four percent, which sits safely within the five percent Day one cap.
[1130] Step three, roll into Days two to seven: inflows are eight hundred and forty crore and outflows are one thousand crore, giving a standalone mismatch of minus one hundred and sixty crore. Add the two negative gaps, twenty plus one hundred and sixty, and add the two outflows, five hundred plus one thousand.
[1154] Cumulative seven-day negative mismatch is one hundred and eighty crore on cumulative outflows of one thousand five hundred crore.
[1163] Step four, test the two-to-seven-day cap: divide one hundred and eighty by one thousand five hundred, and multiply by one hundred. Does it breach the ten percent limit?
[1185] Yes: twelve percent, breaching the ten percent tolerance limit by two percentage points and requiring ALCO action.
[1193] Step five, roll forward to Days eight to fourteen: inflows are seven hundred and fifty crore and outflows are nine hundred crore, a standalone gap of minus one hundred and fifty crore. Add both to the totals you have, one hundred and eighty crore of gap and one thousand five hundred crore of outflows. What are the new totals?
[1221] The gap is three hundred and thirty crore on outflows of two thousand four hundred crore. Now test the fifteen percent cap: divide three hundred and thirty by two thousand four hundred, and multiply by one hundred. Is the fourteen-day cumulative mismatch within the limit?
[1251] Yes: thirteen point seven five percent, safely inside the fifteen percent cap. Notice the trap: the standalone eight-to-fourteen-day bucket looked high at sixteen point six seven percent, but RBI tests only the cumulative ratio.
[1267] Now a past-exam round of seven questions with fresh numbers and mixed formats. Question one: a bank has total assets of eight hundred crore and core deposits of three hundred and sixty crore. What is its core deposits to total assets ratio, and how does it sit against the fifty percent reference benchmark?
[1297] Forty-five percent, which is below the fifty percent reference benchmark, signalling a weaker stable funding base.
[1303] Question two, no options: a bank holds two hundred and seventy crore of temporary assets against three hundred crore of volatile liabilities. Compute the ratio and state whether liquidity cover is strong or strained.
[1329] Zero point nine zero, which is strained because any reading below one point zero means liquid assets cannot fully cover volatile short-term liabilities.
[1339] Question three: which part of the Structural Liquidity Statement is filed quarterly?
[1349] Part C, the consolidated bank operations.
[1352] Question four, three statements. Statement one: savings and current balances with no fixed maturity are slotted by the bank's behavioural study. Statement two: liquid securities enter the early buckets only after haircuts. Statement three: a US dollar maturity deficit may be netted against a rupee surplus. Which statements are correct?
[1387] One and two. Statement three is false, because inter-currency netting of maturity gaps is not allowed.
[1395] Question five, no options, and feel free to pause for the sum. Day one has outflows of four hundred crore and a negative mismatch of sixteen crore; Days two to seven have outflows of six hundred crore and a negative mismatch of ninety-four crore. What is the cumulative seven-day negative mismatch percentage, and does it breach RBI's limit?
[1433] Eleven percent, breaching the ten percent two-to-seven-day cap by one percentage point. Cumulative negative mismatch is sixteen plus ninety-four, or one hundred and ten crore, divided by cumulative outflows of one thousand crore, giving eleven percent.
[1449] Question six, a branch case. A bank has a Net Worth of five hundred crore and a CRAR of twelve percent. It has borrowed one thousand two hundred crore from other domestic banks, and two hundred crore more through collateralised TREPS. Is it within RBI's inter-bank liability cap?
[1482] Yes. Because CRAR is at or above eleven point two five percent, the ceiling is three hundred percent of Net Worth, or one thousand five hundred crore. Collateralised TREPS is excluded, leaving one thousand two hundred crore safely inside the cap.
[1498] Question seven: under RBI structural liquidity guidelines, what is the maximum cumulative negative mismatch allowed in the fifteen-to-thirty-day bucket, and which time bucket immediately follows fifteen to thirty days on the maturity ladder?
[1519] Twenty percent of cumulative cash outflows, and the next time bucket is thirty-one days to two months.
[1525] Now four boxes, no notes. The stock ratios: which way is good for each, and where does inter-bank borrowing stop?
[1541] Core and temporary assets up, volatile and illiquid down; cover below one flashes red; inter-bank borrowing caps at two hundred percent of Net Worth, or three hundred at eleven point two five CRAR. The ladder's four caps?
[1562] Five, ten, fifteen, twenty on cumulative outflows across thirty days; overseas caps at ten years, seventy long, eighty long plus medium. And the last two: currencies, and returns?
[1580] A ten percent currency gets its own tank with zero netting, stricter of host or home, and subsidiaries and foreign branches stay self-reliant. Returns: Indian A one, A two, A three fortnightly in seven, overseas Part B monthly in fifteen, consolidated Part C quarterly in twenty-one.
[1601] Next class, we move to Basel Three's thirty-day survival test: the Liquidity Coverage Ratio and the April twenty twenty-six run-off changes.
[1610] On a blank sheet, for next time: the four cumulative mismatch limits, and how often each of the five SLS parts is filed.
[1617] These were dry numbers, and you stayed with them. Put the ratios away for the evening. Next time we see if a bank can survive thirty bad days.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
