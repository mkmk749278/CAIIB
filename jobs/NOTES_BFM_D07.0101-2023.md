# Write the notes of one class: CAIIB Bank Financial Management · class D07: Economic capital and risk aggregation · 2027-01-01 20:23 IST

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
"id": "D07", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] Bengaluru, South Bank's planning room. The year's results are on the table, two regional heads are waiting their turn, and both regions report the exact same profit: forty crore each.
[13] Before we open those two folders, one quick warm-up from last class: a duration gap of one point five, rate-sensitive assets, RSA, six thousand crore, equity six hundred crore, and the standard two-hundred-basis-point shock. What is the per cent fall in equity?
[39] One point five times six thousand, times two per cent, is one hundred eighty crore. Divided by six hundred, that is thirty per cent. Past twenty, so an outlier.
[50] Now look at those two forty-crore regions. Guntur earned its forty crore on steady interest and fees. Vizag made half of its profit selling bonds when yields fell.
[61] Which forty crore would you put in next year's plan?
[68] Keep that thought. The profit and loss account shows what a bank actually plans.
## Chapter 1 · The six levers of profit
[73] Under section twenty-nine of the Banking Regulation Act, every bank prepares its profit and loss account in Form B, which you built in the first class of this module.
[83] Six levers sit on it. Three to grow: interest earned, schedule thirteen; fees and commission; and treasury gains. Both of the last two sit in schedule fourteen, other income.
[94] Three to control: interest paid, schedule fifteen; staff costs; and other operating expenses, both in schedule sixteen.
[103] Is profit planning just pushing income up and cutting every cost?
[110] No. The levers pull against each other, and chasing yield blindly adds risk. Profit planning means profit that lasts, at a level of risk the Board accepts.
[121] So, Vizag. Treasury gains move with interest rates. When yields rise, the same line turns into a loss on sale, shown as a deduction in schedule fourteen.
[131] That is why Guntur's steady interest and fees go in the core plan, and Vizag's bond gain does not.
[138] A bank could play safe: lend little and hold extra Government securities beyond its SLR, the statutory liquidity ratio. What happens to profit?
[150] Government securities carry zero credit risk weight, so they are safe and easy to sell. But they yield less than loans, so profit stays thin.
[159] Now the opposite: lend recklessly, and the bad loans hit twice.
[163] First, interest on an NPA, a non-performing asset, stops being booked. Second, provisions are charged before net profit, cutting profit and Tier one capital.
[174] And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
[181] One rule builds capital from profit. The Banking Regulation Act asks for twenty per cent of net profit to the reserve fund; RBI asks commercial banks for at least twenty-five per cent to the statutory reserve.
[195] Examiners offer twenty as the RBI figure. Twenty is the Act's minimum; twenty-five is what RBI asks of commercial banks.
[204] Quick check. A net loss on selling investments: where does it show in Form B?
[213] As a deduction in schedule fourteen, other income. And provisions sit above the line, before net profit.
## Chapter 2 · Who competes for that profit
[220] To see how Indian banks got here, look back to the Narasimham Committee reforms, the first in nineteen ninety-one and the second in nineteen ninety-eight.
[229] They cut the money locked away: SLR came down from thirty-eight and a half per cent, and CRR, the cash reserve ratio, from fifteen. Interest rates were freed, and prudential norms came in.
[243] Today, universal banks share the field with differentiated banks: small finance banks and payments banks.
[249] A small finance bank, an SFB, serves small businesses, small and marginal farmers, and micro units. It must keep a capital ratio of at least fifteen per cent.
[260] Its minimum paid-up equity is now three hundred crore, up from two hundred. An urban co-operative bank converting starts at one hundred fifty and reaches three hundred within five years.
[271] From twenty twenty-five twenty-six, its priority sector target fell from seventy-five per cent to sixty per cent of ANBC, adjusted net bank credit, or the off-balance-sheet equivalent, whichever is higher.
[285] Old and new figures sit side by side in the options. Seventy-five is the old one; sixty is today's.
[292] One minute for the priority sector itself, because papers like its amounts, and they were raised. A school building, up to eight crore; it was five. A hospital in a smaller town, twelve crore. An education loan, twenty-five lakh; it was twenty.
[308] Solar power: ten lakh for one household, thirty-five crore for a company that makes it.
[314] And a bank that misses its target puts the missing money into a fund with NABARD, the RIDF. Is the D for Development, or for Deployment?
[328] Development. Rural Infrastructure Development Fund. Deployment is the wrong option they plant.
[333] And at least half its loan book must be loans of up to twenty-five lakh per borrower.
[339] Can a small finance bank become a universal bank? Yes, if it applies. RBI wrote the conditions again on the third of December, twenty twenty-six.
[349] Five good years as a scheduled bank. Profit in the last two years. In both of them, gross NPA not above three per cent, and net NPA not above one. Its shares are listed.
[362] And size: a net worth of one thousand crore, and average total assets of fifty thousand crore over the last four quarters.
[370] A payments bank needs one hundred crore of equity, a fifteen per cent capital ratio, and a leverage ratio of at least three per cent. For this bank, that means net worth divided by what it owes to outsiders.
[384] It takes only current and savings deposits, up to two lakh per customer. It cannot lend, and it cannot issue credit cards.
[392] After CRR, at least seventy-five per cent of its deposits go into Government securities of up to one year.
[399] Which of these may a payments bank do: give a gold loan, issue a credit card, or open a savings account?
[410] Only the savings account. The other two are lending.
[414] That covers small finance and payments banks. Next, for long-term infrastructure, Parliament set up Nab-fid, the National Bank for Financing Infrastructure and Development, under a twenty twenty-one Act.
[427] It is one of five all-India financial institutions regulated by RBI, alongside EXIM Bank, NABARD, the National Housing Bank, and SIDBI, the Small Industries Development Bank of India. Its authorised capital is one lakh crore.
[442] Does Nab-fid take fixed deposits from the public, like a commercial bank?
[449] No. It raises money through bonds and loans from Government, banks and institutions, never deposits from the public.
[457] And for scale, on the first of April twenty twenty, ten public sector banks merged into four, leaving twelve.
## Chapter 3 · Expected loss, unexpected loss, and capital
[465] Now step back to South Bank's loan book and its risk. Every loan book loses something on average each year, and that average is the expected loss, EL.
[475] Expected loss equals PD, the probability of default, times EAD, the exposure at default, times LGD, the loss given default.
[485] Take a book of two hundred crore, a one per cent chance of default, and forty per cent lost if it defaults.
[492] Two hundred times one per cent is two. Times forty per cent gives zero point eight crore, which is eighty lakh.
[499] Is bank capital kept to absorb expected loss?
[506] No. Expected loss is a cost of doing business. Loan pricing and provisions cover it, never capital.
[513] In a bad year, losses spike far above the average. That tail is the unexpected loss, UL, and capital exists to absorb it, up to a chosen confidence level.
[524] Examiners swap the two in statement questions, or say capital covers expected loss. Remember: pricing and provisions cover EL; capital covers UL.
[536] Risk is the spread of losses around EL. Two books with the same EL can need very different capital.
[543] Large corporate loans tied to one business cycle fall together; many small retail loans do not. The corporate book has the wider tail.
[552] Two capital numbers are easy to mix up. Regulatory capital is RBI's floor: nine per cent CRAR, the capital to risk-weighted assets ratio, plus the two and a half per cent capital conservation buffer, eleven and a half in all.
[567] Economic capital is the bank's own estimate of what it needs to absorb unexpected losses across all its material risks. The two are not the same number.
[577] Return on assets, ROA, and return on equity, ROE, ignore this link between risk and capital.
[584] Both are quick sums. Net profit fifteen crore, total assets fifteen hundred, equity one hundred fifty. What are ROA and ROE?
[602] Fifteen by fifteen hundred is one per cent. Fifteen by one hundred fifty is ten per cent.
[608] Assets are ten times equity here, so ROE is ten times ROA. That is leverage at work.
[615] That is why banks use RAROC, risk-adjusted return on capital: a return measured against the capital that the risk needs.
[623] Do not mix it with RORAC, return on risk-adjusted capital. RAROC takes expected loss off the return, then divides by economic capital. RORAC divides an ordinary return by risk-adjusted capital. The family name for such measures is RAPM, risk-adjusted performance measurement.
[644] Papers ask the full forms and that difference.
[646] Two statements about RAROC came in several shifts of one exam. It puts every business line on an equal footing, and it matches revenue, cost and risk over one period.
[657] And more than once they asked why RAROC beats ROA, ROE, or return on capital: because it accounts for the risk taken to earn the return.
[667] A quick picture. Corporate earns twelve crore on one hundred crore of capital; retail earns nine crore on fifty. Profit favours corporate; per rupee of capital, retail earns eighteen paise to corporate's twelve.
[681] The full RAROC sums come next class.
## Chapter 4 · Capital that adds up by its square root
[683] South Bank measures economic capital separately for corporate lending and retail lending. Can it just add the two?
[694] Only if both always hit their worst losses together: a correlation, rho, of plus one. Otherwise the total is smaller.
[703] To combine them properly, the bank first uses the same horizon and confidence level for both, then allows for the correlation between them.
[711] Think of it like a right-angled triangle when risks are unrelated: square each capital, add them, add two times rho times the first times the second for the overlap, and take the square root.
[723] Corporate needs sixty crore, retail eighty. With rho plus one, sixty plus eighty: one hundred forty crore.
[731] Now rho zero; the last term drops out. Sixty times sixty, three thousand six hundred. Eighty times eighty, six thousand four hundred.
[741] Add them to get ten thousand. Take the square root: one hundred crore.
[745] One hundred forty minus one hundred: forty crore saved. That is the diversification benefit.
[753] Two slips: forgetting the square root key, and averaging sixty and eighty to get seventy.
[759] Now the two books overlap in the same sectors, and rho rises to zero point five. Profit stays the same.
[765] Two times zero point five times sixty times eighty is four thousand eight hundred. Add that to ten thousand for fourteen thousand eight hundred. Take the square root: one hundred twenty-one point six six crore.
[778] Same profit, yet concentration pushed capital from one hundred to one hundred twenty-one point six six.
[785] And in a stress test, banks often drop the benefit altogether and simply add, because in a crisis correlations jump.
[793] Your turn. Agriculture needs thirty crore, MSME lending, to micro, small and medium enterprises, needs forty crore, with rho zero. What is total capital?
[820] Fifty crore. Nine hundred plus sixteen hundred is two thousand five hundred, and its square root is fifty. Twenty crore saved.
[828] In the rules, this sits in Pillar two, the supervisory review: every bank keeps a Board-approved eye-cap, its internal capital adequacy assessment process, reviewed at least once a year. It covers risks beyond Pillar one's minimum capital and allocates capital by each line's risk, not its size.
[848] Quick check. As rho moves towards plus one, does the diversification benefit grow or shrink?
[857] It shrinks to nothing, because the losses arrive together.
## Close
[861] Now a zonal office with two lending desks, and one figure that has no business being there. Find it.
[867] Desk A, corporate: exposure five hundred crore, PD two per cent, LGD fifty per cent, economic capital forty-five crore. Desk B, retail: four hundred crore, PD one and a half per cent, LGD forty per cent, capital sixty crore. Plus one hundred crore in Government securities.
[888] Step one: find total expected loss.
[903] Leave the Government securities out, as their default risk is zero. Desk A: five hundred times two per cent times fifty per cent is five crore. Desk B: four hundred times one and a half per cent times forty per cent is two point four. Total: seven point four crore.
[920] Step two: pause the video to key in the square root: find total capital at rho zero, and the diversification benefit.
[940] Forty-five squared is two thousand twenty-five; sixty squared is three thousand six hundred. Sum: five thousand six hundred twenty-five; square root: seventy-five crore. One hundred five minus seventy-five gives thirty crore saved.
[954] Step three: a slowdown lifts rho to zero point five. Pause if you want to key in the square root: how much more capital does the zonal office need?
[978] Two times zero point five times forty-five times sixty is two thousand seven hundred. Add to five thousand six hundred twenty-five for eight thousand three hundred twenty-five; square root: ninety-one point two four crore. That is sixteen point two four crore more.
[995] Step four: to compare the two desks fairly once capital is allocated, should you use ROA, ROE, or RAROC?
[1007] RAROC: each desk's return against the capital its risk needs.
[1011] Seven questions before the map. Have the calculator ready for the sums.
[1018] First, a full-form check. Which full form is wrong: RAROC as risk-adjusted return on capital, RORAC as return on risk-adjusted capital, or RAPM as risk-adjusted pricing model?
[1037] RAPM. It stands for risk-adjusted performance measurement, and you will work it with numbers next class.
[1043] Second, three statements about RAROC. One: it treats all business lines on an equal footing. Two: it matches revenue, cost, and risk over a period. Three: a desk with higher RAROC but lower rupee profit can still be the better desk. Which are correct?
[1065] All three. Return is judged against the capital its risk needs, not by rupee size.
[1071] Third. Which is not permitted for a payments bank: demand deposits up to two lakh, seventy-five per cent in short Government securities, or credit cards for salaried customers?
[1086] The credit cards. A payments bank cannot lend.
[1089] Fourth, no options. Exposure fifty crore, PD two per cent, LGD sixty per cent. What is the expected loss, in lakh?
[1110] Sixty lakh. Fifty times two per cent is one crore; times sixty per cent is zero point six crore, which is sixty lakh.
[1119] Fifth, no options. Desk X needs fifty crore of capital, desk Y one hundred twenty, rho zero. What is total capital?
[1143] One hundred thirty crore. Two thousand five hundred plus fourteen thousand four hundred is sixteen thousand nine hundred; its square root, one hundred thirty. Forty saved.
[1152] Sixth. What is a small finance bank's priority sector target today?
[1161] Sixty per cent of ANBC or the off-balance-sheet equivalent, whichever is higher. Seventy-five was the old figure.
[1169] Seventh. A borrower turns NPA mid-year. Does interest keep being booked, and where does a net loss on bond sales go?
[1184] Booking stops on the NPA. The bond loss is a deduction in schedule fourteen, other income.
[1190] Four ideas went up on today's board. Say all four out loud before they light up.
[1201] Six levers and sustainable profit; the bank models and their limits; expected loss against unexpected loss; and capital that adds up by its square root.
[1211] Before next class, try this practice sum: desk capitals of thirty and forty crore, with rho zero point five. Find total capital.
[1220] And for next class: once capital is allocated to a business line, how do we test whether its profit beats the hurdle?
[1232] Profit you can repeat, a loss curve with two halves, and capital that adds up by its square root. Next class, every rupee of that capital has to earn a return.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
