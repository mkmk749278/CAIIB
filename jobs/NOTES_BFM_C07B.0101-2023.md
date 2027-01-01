# Write the notes of one class: CAIIB Bank Financial Management · class C07b: HTM, AFS, HFT: the investment buckets · 2027-01-01 20:23 IST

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
"id": "C07b", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[0] April first, a new financial year. A bank's bond prices have fallen sharply, and a manager asks: can we shift those falling bonds into our Held-to-Maturity book every April so the loss disappears from this year's profit?
[19] Hold on to your answer. First, last class's broker-cap sum: the bank's brokered deals totalled four thousand crore rupees in a year. What is the most one ordinary broker may get?
[36] Two hundred crore rupees, five percent of four thousand.
[39] Brokers bring the bonds in. Now we follow every investment after it arrives: which bucket it goes into, how losses hit profit, and why the trading book needs capital behind it.
[52] By investments, today, we mean everything the bank buys with its spare money, apart from its loans.
[58] That is mostly government and company bonds, but also shares and mutual fund units. So the investment portfolio includes more than just bonds.
[67] Where an investment sits decides two things: how often its price is checked, and whether a fall in that price cuts this year's profit.
## Chapter 1 · Three buckets, chosen by what the bank plans to do
[76] These bucket rules began in April twenty twenty-four. RBI now keeps them in one rulebook, the Investment Portfolio Directions of twenty twenty-five.
[85] The bank always holds its securities electronically, in demat form or in RBI's SGL account, never as paper certificates.
[95] And on the day it buys one, it decides and records which bucket it goes into.
[100] The choice depends on what it plans to do with it.
[103] Bucket one is Held to Maturity, or HTM. The plan is to keep the bond till it matures and simply collect its interest.
[112] Think of a fixed deposit you never break. You don't care what it would fetch today, because you are not selling it.
[118] Bucket two is Available for Sale, or AFS. The plan is to collect interest, while staying ready to sell if a good price comes along.
[127] Bucket three is Fair Value Through Profit and Loss, or FVTPL.
[132] Fair value simply means today's market price, and through profit and loss means every change in it goes straight into profit.
[140] This bucket takes everything that does not fit the first two, such as most shares and mutual fund units.
[147] And inside bucket three sits a small drawer called Held for Trading, or HFT. Meera, our bond dealer from South Bank's treasury, keeps her bonds here because she buys them to sell quickly.
[160] The plan alone is not enough for the first two buckets. A bond must also pass a cash-flow test called SPPI.
[168] SPPI stands for Solely Payments of Principal and Interest. The bank checks this by reading what the security promises to pay.
[176] The test asks one plain question: does it pay only interest and return the principal lent?
[186] An ordinary bond passes. A share fails, because its dividend can change and it never promises your money back.
[194] So a share never sits in Held to Maturity. Most shares go straight into FVTPL.
[202] Your turn. A convertible bond can be turned into shares later. Can it go into Held to Maturity?
[212] No. Because it can turn into shares, it fails SPPI and goes into FVTPL.
[219] One boundary to note: a bank's own subsidiaries, joint ventures, and associates do not sit in any of these three buckets.
## Chapter 2 · How often each bucket is checked, and where the change goes
[228] Now, how each bucket is valued, and where a rise or fall goes.
[233] Held to Maturity is the slowest. Its bonds stay at cost, which is the price paid.
[240] Market price changes are not booked at all, because the bank is not planning to sell.
[245] Even a bank that plans to keep a bond may need to sell some of it. So RBI limits how much.
[252] In a year, the bank may sell at most five percent without RBI's approval.
[258] That five percent is measured on the opening carrying value, meaning what the HTM bonds stood at in the books on day one of the year.
[267] Since they are kept at cost, that is close to what the bank paid for them.
[271] Put a number on it: opening HTM carrying value is twelve thousand crore rupees. How much can the bank sell this year without asking RBI?
[285] Six hundred crore rupees: twelve thousand times five percent.
[289] Notice the limit is on selling, not on holding. Today there is no cap on how much a bank may keep in HTM.
[296] Older books say HTM can be at most twenty-five percent of investments. That cap ended in April twenty twenty-four.
[304] A few sales do not count inside that five percent.
[308] They are sales that answer RBI, the government or the bond's issuer, or that follow real trouble with a company bond.
[316] For example, selling to RBI when it buys in the market, into a government buyback, or after a company bond's rating is cut.
[324] But a sale because the bank needs cash still counts.
[327] Seven sales are excluded, in two groups. Four are official: RBI's market purchases, Central Government buybacks or switches, State Government buybacks or switches, and any sale RBI specifically permits. Three come from the issuer or from stress: an issuer calling or buying back a corporate bond, selling a corporate bond after a downgrade or default, and a sale under a stressed-loan resolution plan.
[354] And a repo using HTM bonds is not a sale at all, because the bonds come right back.
[360] Even if the bank sells an HTM bond at a profit, it cannot spend that gain freely.
[366] Say the bank sells HTM bonds at a ten-crore gain. First, the gain enters Profit and Loss, and tax is paid on it.
[374] Next, the law makes every bank set aside a share of its profit each year, in what is called the Statutory Reserve.
[381] So part of the ten crore goes there.
[383] What remains moves to the Capital Reserve. HTM bonds were meant to be kept, so their gain is locked away too.
[391] Think of it as a locked box, kept apart from the profit the bank can pay out as dividend.
[396] Next, Available for Sale. It is checked at market price at least every quarter, but the rise or fall does not touch profit.
[405] It is written in a separate account called the AFS Reserve.
[409] So if AFS bonds fall in a quarter, profit is untouched; only the AFS Reserve shrinks.
[415] When an AFS bond is finally sold, its gain or loss leaves that reserve and moves into Profit and Loss.
[422] One exception to the SPPI rule here. A share fails SPPI, so it normally goes into FVTPL.
[429] But if the bank does not plan to trade a share, RBI lets it choose AFS on the day it buys.
[435] That choice can never be undone.
[437] When such a share is sold, its gain or loss leaves the AFS Reserve for the Capital Reserve, the same locked box, never profit.
[446] So inside AFS, a bond's realised gain ends in profit, while a long-term share's gain ends in the Capital Reserve.
[453] One more line: the AFS Reserve counts in the bank's core capital, Common Equity Tier One, but its unrealised gains can never be paid out as dividend.
[464] Then FVTPL. It too is checked at least every quarter, and every rise or fall goes straight into Profit and Loss.
[472] Last, the HFT drawer inside FVTPL.
[475] Because HFT is traded every day, it is valued every single day, and every change hits Profit and Loss immediately.
[483] That is why Meera's loss showed up in the bank's books by noon.
[487] Quick check: an AFS bond and an HFT bond each fall one crore rupees this quarter. Where does each fall go?
[499] The AFS fall goes to the AFS Reserve, leaving profit untouched. The HFT fall hits profit straight away.
[507] Now you can settle our opening April question yourself.
[510] The same fall hits profit in FVTPL or HFT, waits in a reserve in AFS, and is not booked at all in HTM.
[519] If banks could shift bonds freely every April, they would hide falling bonds inside HTM so profit looked higher.
[526] That is why the answer is no.
[529] Reclassification needs both Board approval and RBI's prior approval, allowed only rarely when the bank's business model truly changes.
[539] And any move applies prospectively from the first day of the next reporting period, never backwards. Board approval alone is never enough.
## Chapter 3 · The trading drawer, and the capital behind it
[549] Now look back at HFT, the only drawer where every fall hits profit every single day.
[556] If a trading fall is bigger than profit, what absorbs the hit?
[564] The bank's own capital, the owners' money that stands behind every loss.
[569] So RBI makes the bank keep capital ready for that drawer, and the drawer has a name.
[575] It is called the trading book. Since April twenty twenty-four, the trading book is the HFT drawer alone.
[583] If an option says the trading book is HFT plus AFS, that is the old rule.
[589] The capital kept for the bonds and shares in that drawer is called the capital charge for market risk.
[596] So HTM stays at cost, AFS holds price changes in the AFS Reserve, and FVTPL, including daily-valued HFT, goes straight to profit.
## Exam cards
[608] Before we close, a few exam rules around these buckets that questions like to test. Let's take them one by one.
[615] All of today's rules are as on thirty-one December twenty twenty-six, the date your exam follows.
[621] Card one: InvITs and REITs, infrastructure and real estate investment trusts owning assets like toll roads or office parks. Their units sit in FVTPL.
[634] Since twenty-second September twenty twenty-six, quoted units take the exchange price, and unquoted units take the Net Asset Value, or NAV, the trust declares.
[646] If a trust declares no value, or its units barely trade, each unit is carried at just one rupee so it cannot be overstated.
[655] Card two: forex and gold. A dollar held in the dealing room and a dollar held in a branch fall together when the rupee moves.
[664] So for forex and gold, RBI asks for capital on the open positions of the whole bank, not just the trading drawer.
[672] Card three: how capital for the drawer's bonds is worked out.
[676] It has two parts: one for specific risk, one issuer's own trouble, and one for general market risk, a move in the whole market.
[685] For the general part, India uses the Standardised Duration Method. You may see a Maturity Method in an option; India does not use it.
[694] Its details, fifteen maturity time bands in three zones, sit in the Basel capital lessons of Module B and your notes.
[703] One key idea from those bands: when a bond you own, a long position, offsets a bond you sold short inside the same maturity band, they do not cancel risk completely, so a little capital is still kept.
[717] It is five percent inside one time band, called vertical disallowance, and more across bands the further apart they sit.
[725] RBI has also issued new Market Risk Directions starting first April twenty twenty-seven.
[732] They start after your exam's cut-off, and they keep this same method anyway.
[737] Card four: the Investment Fluctuation Reserve, or IFR, which you will still see in older books.
[743] Banks used to build IFR out of profits as a cushion for falls in AFS and FVTPL investments.
[750] From eighteenth May twenty twenty-six, commercial banks stopped keeping IFR, and so did Local Area Banks, small private banks serving a few districts.
[760] The money already in that reserve was not lost. It moved to the bank's other reserves directly, without passing through that year's profit.
[768] Smaller kinds of bank still keep it: Small Finance Banks, Payments Banks, co-operative banks and Regional Rural Banks.
[776] So an option saying a commercial bank must build IFR today is an outdated trap.
[782] Quick check: today, must a Regional Rural Bank keep IFR, and must a large private bank keep it?
[795] The Regional Rural Bank, yes. The private bank, a commercial bank, no.
[800] One last card, because bonds can go bad too, just like loans. If the interest or the repayment on a bond stays unpaid for more than ninety days, that bond is a Non-Performing Investment.
[814] South Bank has given a company a loan, and it also holds that company's bonds. The loan becomes a bad loan. The bonds are still paying. How are the bonds treated?
[830] As non-performing too. And it works the other way round as well: a bad bond makes the loan bad. One exception. If only the company's preference shares have gone bad, the rest may stay good.
[843] And a bad bond stands apart. The bank cannot set its fall against another bond's gain.
[849] One more limit people forget. A bond that is not listed on an exchange is hard to price and hard to sell. So such bonds may be at most ten percent of the bank's non-SLR investments, counted on last thirty-first March.
[864] Now put the buckets to work on one case, with a distractor number you must ignore. South Bank opens the year with HTM bonds of fifteen thousand crore rupees, inside a total investment book of fifty thousand crore.
[878] During the year it sells four hundred fifty crore to RBI in market purchases, three hundred crore of a corporate bond after a downgrade, and five hundred twenty crore of G-secs to raise cash. It also gives four hundred crore of HTM bonds in a repo.
[893] Step one, pause if you need a pen: how much more HTM can South Bank sell this year without RBI's approval?
[916] Two hundred thirty crore rupees. Five percent of the opening fifteen thousand crore is seven hundred fifty crore; the fifty thousand crore total book is a distractor. The RBI sale and downgrade sale are excluded, the repo is not a sale, so only five hundred twenty crore counts: seven fifty minus five twenty leaves two thirty.
[937] Step two: at quarter end, prices fall twenty-five crore in HTM, eighteen in AFS, seven in mutual fund units in FVTPL, and twelve in the HFT drawer. How much hits this quarter's profit?
[963] Nineteen crore rupees. HTM is not booked, AFS waits in its reserve, and seven plus twelve hits profit.
[971] Step three: the bank holds net long dollar positions, meaning it owns more dollars than it owes, of one hundred twenty crore in the dealing room and eighty crore in the branches. What is the capital charge at nine percent?
[993] Eighteen crore rupees. Forex capital covers the whole bank, so two hundred crore times nine percent.
[1000] Four exam-style questions before we close. Question one, three statements. One: a bank's investment in its own subsidiary sits in HTM. Two: investments are held only in electronic form, never on paper. Three: a move from AFS to HTM needs the Board and RBI, and applies only from the next reporting period. Which are correct?
[1034] Two and three. Subsidiaries sit outside the three buckets.
[1038] Question two: which of these counts in the five percent HTM limit: a sale into a State government switch, a corporate bond sold after a downgrade, a repo of HTM bonds, or a sale for quarter-end cash?
[1058] The sale for cash. The switch and the downgrade sale are excluded, and a repo is not a sale.
[1064] Question three, two statements. One: unrealised gains in the AFS Reserve can fund dividends. Two: when a long-term share chosen into AFS is sold, its gain goes to the Capital Reserve. Which is correct?
[1085] Only two. Unrealised gains in that reserve never fund dividends.
[1089] Question four, no options: a bank holds fifty thousand units of an unlisted REIT, bought at one hundred rupees each. The trust has not declared its value. At what total does the bank carry them?
[1108] Fifty thousand rupees, one rupee a unit.
## Close
[1112] Without your notes: the three buckets, where a fall in each one goes, and what the trading book is.
[1123] Here is the crisp map. Keep is HTM, at cost.
[1127] Keep or sell is AFS, into its reserve. Everything else is FVTPL, into profit.
[1134] A fall in HTM is not booked, a fall in AFS waits in its reserve, and a fall in FVTPL or HFT hits profit.
[1143] And the trading book is the HFT drawer alone, with market-risk capital behind it.
[1148] One practice sum before next time: South Bank's opening HTM carrying value is eight thousand crore rupees.
[1155] This year it has already sold three hundred crore rupees of HTM bonds, none of them excluded sales.
[1162] Bring next time the exact rupee amount it can still sell this year without RBI's approval.
[1168] The manager's April question has its answer: no, he can't hide the loss. Next class, the bank starts using derivatives.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
