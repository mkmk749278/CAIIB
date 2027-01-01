# Write the notes of one class: CAIIB Bank Financial Management · class D02: When a loan becomes an NPA · 2027-01-01 20:23 IST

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
"id": "D02", "video" and "rule" exactly as: {"rule": "Rules as at 31 December 2026"}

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
[1] Thirty-first March, year-end at South Bank's Guntur branch. Officer Prakash lays three unpaid files in front of Divya and Sahana: farmer Subba Rao's sugarcane loan unpaid for seven months, Krishna Hardware's cash credit above drawing power for one hundred one days, and Mr. Ravi's credit card unpaid one hundred six days past due. Which of these three are non-performing assets?
[32] Keep your count; Sahana guessed all three and Prakash said two, and we settle it in chapter three. First, a quick warm-up from last class on transfer pricing: deposit at six per cent, loan at nine point eight, three-year transfer price seven, five-year seven point five. Pause if you want to jot it down: what are your three slices?
[62] Deposit side keeps seven minus six, one per cent. Lending side keeps nine point eight minus seven point five, two point three per cent.
[70] Treasury keeps seven point five minus seven, half a per cent. Together three point eight: exactly nine point eight minus six.
[79] But that two point three per cent comes only if the borrower pays.
[83] Today we put exact dates on when a missed instalment makes a loan an SMA, a special mention account, and then an NPA, a non-performing asset.
[94] The exact day a loan changes its shelf, and the exact day its interest stops counting: that is today's work.
[102] Easy check to warm up. A term loan's EMI, equated monthly instalment, is sixty days overdue. Is it already a non-performing asset?
[114] No. A term loan turns NPA only after more than ninety days overdue. At sixty it is still standard, a healthy loan, but flagged.
## Chapter 1 · The ninety-day idea, income recognition, and SNFA
[123] Why objective rules matter: in nineteen ninety-one, the Narasimham Committee said bad loans must be judged by repayment record, not by a manager's feeling.
[134] Before that, banks graded loans by a Health Code of eight grades, set by judgement.
[140] So in exam words: an NPA, a non-performing asset, is an asset, including a leased asset, that has stopped earning income for the bank.
[149] Sahana asks what overdue means. Divya: not paid on the due date the bank fixed. One rupee short, one day late, the clock starts.
[159] Term loans, and bills the bank has discounted, turn NPA when principal or interest stays overdue for more than ninety days.
[167] One case needs care: a project loan with a sanctioned moratorium, or gestation period, on interest. The interest falls due only when that period ends, so it cannot be overdue before then. This was asked in December twenty twenty-four.
[182] Watch one old-book trap: some books still say NPA if a quarter's interest stays unpaid ninety days from the quarter end. Today's rule has no quarter test; it counts overdue days from the due date.
[196] Your branch instinct says a rich guarantor keeps a loan safe. The rule ignores him.
[202] Only the record of recovery counts: what was actually repaid. Security and the borrower's wealth do not.
[210] And it is borrower-wise. If one loan turns NPA, every loan to that borrower, and any bonds of his the bank holds, turn NPA.
[219] A few narrow exceptions stand alone: bills discounted under a letter of credit, loans to village societies for re-lending to farmers, and Central Government-guaranteed loans.
[230] The letter of credit shelter has a condition: payment must be assured by the bank that issued the letter of credit. If that bank does not pay and the borrower does not make good at once, the bill turns NPA too. December twenty twenty-four asked exactly when this shelter holds.
[248] Also loans against term deposits, National Savings Certificates, Kisan Vikas Patras and Life Insurance Corporation policies, with enough margin.
[257] Margin means the security is worth more than the loan, so the bank simply cashes it.
[262] Two traps here. Loans against gold ornaments or Government bonds are not exempt, even with full margin.
[269] A Central Government guarantee keeps a loan out of NPA until the Government refuses to pay when called. A State guarantee follows the normal ninety days.
[279] When several banks lend together, a consortium, each goes by the money it actually received. If the lead bank collects the borrower's money but holds back another bank's share, that other bank marks the loan NPA in its own books.
[293] Now income. On a standard loan, interest is booked as it falls due, called accrual. On an NPA, only when cash actually arrives.
[303] But past ninety days overdue, even that guaranteed loan earns interest only in cash. The guarantee shelters the shelf, not the income.
[312] The day a loan turns NPA, interest booked earlier but never received is taken back out of the profit and loss account.
[320] Further interest is only noted in a side register, the Memorandum account. It never enters income or the advances total.
[328] Older books reverse only last year's interest. Today's rule: every rupee booked and never received.
[334] Uncollected fees and commission go back out the same way. One exception: interest capitalised during a sanctioned moratorium need not be reversed.
[343] And interest paid with a fresh loan from the same bank does not count. That is evergreening, keeping a dead loan looking alive.
[352] From first October twenty twenty-six, one new term: SNFA, a specified non-financial asset.
[360] It means land or a building the bank takes over to settle a borrower's dues.
[365] The bank cannot book the old unpaid interest when it takes one over. Any booked earlier is reversed by thirtieth September twenty twenty-seven.
[374] Money actually received from it goes to other income, in the year it arrives.
[381] Before Prakash opens the next file, two for you. A borrower's housing loan is standard; his car loan is NPA. What is the status of both?
[394] Both NPA. Classification goes borrower by borrower, not loan by loan.
[400] Next: a loan against gold ornaments is ninety-five days overdue, with plenty of margin. Is it safe from NPA?
[411] No. Gold is not on the list; only deposits, those certificates and insurance policies are.
[417] And a forward or another derivative? If the customer owes the bank money on it and doesn't pay for ninety days after the due date, that is an NPA too. A paper offered two months. Two months is not enough.
[431] So the repayment record decides, the borrower is classified as a whole, and an NPA's interest counts only when the cash arrives.
## Chapter 2 · SMA, the day-end rule, and CRILC
[440] Prakash's next worry is loans not yet at ninety days. First: where does an NPA's unpaid interest go?
[450] The Memorandum account, outside income and the advances total.
[454] Before ninety days comes an early flag. SMA, special mention account, means watch this one; it starts the day a payment is missed.
[463] For a term loan: SMA zero is up to thirty days; SMA one, over thirty up to sixty; SMA two, over sixty up to ninety.
[474] These buckets have been asked again and again, right up to the latest papers.
[478] Once it was a fill-in-the-blank with no options, so know the exact first day of each bucket, not just the range.
[485] Now a cash credit, or an overdraft, which lets a current account go below zero. Does it have an SMA zero?
[495] No. SMA one starts when the balance stays above the lower of limit and drawing power for over thirty days.
[502] SMA covers every loan of every size, retail too. Only crop-season farm loans stay outside.
[510] The flag is set in the bank's automatic day-end run, and dated that calendar day.
[515] Let us count RBI's own example. An EMI due thirty-first March stays unpaid at day-end.
[521] Count exact days, thirty at a time, never calendar months.
[525] April has thirty days. At day-end on thirtieth April, thirty full days of being overdue are complete: SMA one.
[534] Thirty plus thirty is sixty. May has thirty-one days, so day-end on thirtieth May makes it SMA two.
[543] Sixty plus thirty is ninety. One day left in May, plus twenty-nine in June: when the bank closes on the twenty-ninth of June, the ninety days are full, and the account is NPA. That is how RBI itself counts, day-end by day-end.
[560] Add three months and you get thirtieth June. That is ninety-one days: one day late, and the wrong option.
[568] Your turn. An EMI due thirtieth June stays unpaid, and July has thirty-one days. Which date is SMA one?
[591] Thirtieth July. Thirty exact days from thirtieth June end at day-end on thirtieth July.
[599] Large borrowers get one more watch. CRILC, the Central Repository of Information on Large Credits, is RBI's shared database of big borrowers.
[609] Banks report every borrower with five crore rupees or more of exposure, with its SMA status, monthly.
[616] And every Friday, a weekly report of defaults.
[619] Sahana tests herself. A three-crore loan is SMA two. Does it go to CRILC?
[629] No. It is still SMA two in the bank's own books; only the CRILC report starts at five crore.
[636] And a cash credit has stayed above its drawing power for twenty days. Which flag?
[644] None yet. A cash credit has no SMA zero, so SMA one waits for more than thirty days.
[651] So for SMA: flags trigger at day-end by exact days, cash credit skips SMA zero, and exposures of five crore and up go to CRILC.
## Chapter 3 · Special cases: crops, OD/CC, working capital, credit cards, and upgrades
[661] Back in Guntur. Quickly first: which weekday does the weekly CRILC default report go?
[672] Friday, or the working day before if Friday is a holiday.
[676] Prakash opens the first file. Subba Rao's sugarcane loan, unpaid seven months.
[682] Count ninety days here and you mark a healthy farmer as a defaulter.
[686] Farm loans run on the farmer's calendar. A crop season is the time up to harvest, fixed by the SLBC, the State Level Bankers' Committee.
[695] Short-duration crops, season up to one year, like paddy: NPA after two crop seasons overdue.
[702] Crop seasons keep coming up. One paper gave dates: a paddy loan given on first June twenty twenty-three, falling due at harvest on first June twenty twenty-four.
[713] With the one-year season that paper set, two seasons overdue after that is first June twenty twenty-six: NPA thirty-six months after the loan was given. Count from the due date, never from the day of the loan.
[726] Long-duration crops, season over one year, like sugarcane: NPA after one crop season overdue.
[734] Sugarcane's season here is eighteen months. Unpaid seven months, Subba Rao's loan is still standard.
[741] Seven months before thirty-first March was thirty-first August. Count one full long-duration crop season after that due date: it turns NPA only if still unpaid eighteen months after thirty-first August.
[754] This crop calendar covers individual farmers, their self-help groups and joint liability groups, plus company or producer-organisation farmers up to four crore rupees.
[765] Every other farm loan follows the normal ninety days.
[768] Next, Krishna Hardware's cash credit, a running account the shop draws and repays daily. The limit is the ceiling the bank sanctioned.
[776] Drawing power is what it may actually draw today: its stock's value minus a safety margin. The lower of the two is the real ceiling.
[785] The official word for a bad cash credit is out of order. Any one of three things is enough.
[791] Test one: the balance stays above the lower of limit and drawing power, without a break, for ninety days.
[798] Krishna Hardware sat at nineteen lakh against drawing power of eighteen, for one hundred one days. Test one fails: NPA.
[806] "Under the limit, so it's fine," says Sahana. Tests two and three say otherwise.
[812] Test two: the balance is within the ceiling, but no money at all comes in for ninety days in a row.
[818] Test three: money comes in, but over the last ninety days, counting today, it is less than the interest charged.
[825] Another old-book line: "out of order is checked on the balance-sheet date". Today it is checked at every day-end, looking back ninety days.
[834] This applies to every overdraft, even a personal one.
[838] Drawing power comes from the stock statement, the borrower's monthly list of stock. Over three months old, and drawings on it are irregular.
[846] If drawings on such an old statement go on for ninety days in a row, the account is NPA, even if the business thrives.
[854] But a short slip alone, a brief excess, a late statement, a renewal a few days overdue, does not make it NPA.
[863] Every limit is reviewed each year, and a temporary extra, called an ad hoc limit, is reviewed too.
[869] Do it within three months of the due date. Left unreviewed for one hundred eighty days, the account is NPA.
[876] Mr. Ravi's card. His statement shows a minimum amount due, the least he must pay. Unpaid ninety days after the due date: NPA.
[886] This card rule was asked in shift after shift of one exam, and has come back since.
[891] Reporting him late to the credit bureaus, or charging a late fee, must wait until he is more than three days overdue.
[898] Credit bureaus keep everyone's loan record. Still, the ninety days count from the due date itself.
[904] So Prakash was right: two. Krishna Hardware and Mr. Ravi are NPAs on thirty-first March; Subba Rao's cane loan is still standard.
[916] To climb back to standard, an NPA must clear all overdue interest and principal, on every loan the borrower has.
[924] Once every rupee of arrears is paid, the upgrade is at once; there is no waiting period. A partial or technical write-off never makes the rest standard.
[934] Restructured loans, whose repayment terms were changed, upgrade by different rules, in a later class.
[940] Three for you. A cash credit is under its limit, but ninety days of credits cover only half the interest. What is its status?
[952] NPA, by test three, even though it is under the limit.
[956] Next: an ad hoc limit sanctioned on first October is still unreviewed on tenth April. What is its status?
[966] NPA. First October to tenth April is one hundred ninety-one days, past one hundred eighty, with no review.
[974] Last one: an NPA borrower pays all overdue interest but leaves one principal instalment unpaid. Is it back to standard?
[985] No. Every overdue rupee, on every loan, must be cleared first.
[990] To sum up the special cases: farm loans count crop seasons, cash credit has three out-of-order tests, unreviewed limits turn NPA at one hundred eighty days, and only full payment of all arrears upgrades an account.
## Chapter 4 · NPA classes, security erosion, and ECL coming
[1004] Bad loans also grow older. First: how old can a stock statement be before drawing power turns irregular?
[1016] Three months.
[1017] An NPA grows older through three shelves: sub-standard, doubtful, and loss.
[1022] Sub-standard means it has been an NPA for twelve months or less.
[1027] After twelve months in sub-standard, it is doubtful, in three bands: D-one, up to one year as doubtful; D-two, one to three; D-three, beyond.
[1038] Dates, as the exam asks them. A loan turned NPA on thirty-first March twenty twenty-five. On thirty-first December that year, which shelf?
[1053] Nine months as an NPA, under twelve: sub-standard. It stays sub-standard up to thirty-first March twenty twenty-six, then becomes doubtful.
[1063] On thirtieth April twenty twenty-six, it is doubtful, D-one.
[1068] Loss means the bank, its auditors or RBI have found a loss not yet fully written off.
[1074] An NPA normally walks down one step at a time. If its security collapses, it jumps steps. Only an NPA jumps.
[1082] Realisable value is what the security would fetch if sold now. Below half its last assessed value, the NPA goes straight to doubtful.
[1092] If it is below ten per cent of the loan outstanding, the security is ignored: straight to loss.
[1098] Quick sum: a sub-standard NPA of one hundred lakh. Its security was last assessed at eighty lakh; a fresh valuation says thirty-five lakh.
[1108] Press thirty-five divided by eighty equals: zero point four three seven five. That is forty-three point seven five per cent, below half: straight to doubtful.
[1119] Against the loan, thirty-five per cent: above ten, so not loss.
[1123] The trap is the bottom number. Fifty per cent divides by the last assessed value; ten per cent divides by the loan.
[1131] Your turn: a sub-standard NPA of fifty lakh, security last assessed at forty lakh, now worth four lakh. Doubtful or loss?
[1155] Press four divided by fifty equals: zero point zero eight. Eight per cent of the loan, under ten: straight to loss.
[1163] One more rule is already issued and coming soon. RBI's Expected Credit Loss Directions, ECL, were issued on twenty-seventh April twenty twenty-six; they start on first April twenty twenty-seven.
[1176] ECL sorts loans into three stages: healthy; risk gone up, presumed once past thirty days overdue; and NPAs. The NPA rules stay.
[1187] Two to close the chapter. An NPA is fourteen months old, security intact. Which shelf?
[1196] Doubtful, D-one: past twelve months in sub-standard, first year as doubtful.
[1202] And on what date do RBI's Expected Credit Loss Directions take effect?
[1209] First April twenty twenty-seven. That is after your cut-off, thirty-first December twenty twenty-six, so a May or June paper still wants today's classification.
[1220] Keep the ageing rules straight: twelve months sub-standard before doubtful, severe security erosion skips steps, and Expected Credit Loss starts on first April twenty twenty-seven.
## Close
[1232] Mixed check: a paddy loan one season overdue; a card unpaid ninety-five days; an NPA whose security is worth seven per cent of the loan. Classify all three.
[1250] Paddy is standard: it needs two seasons. The card is NPA. And security under ten per cent sends that NPA straight to loss.
[1260] Now a full case, with no options, the way June twenty twenty-six set two of them. South Bank's Guntur branch, review date thirty-first December twenty twenty-six.
[1271] Account one: a four-crore term loan with an instalment due on thirtieth June twenty twenty-six, still unpaid. Remember July and August both have thirty-one days. Give the SMA one, SMA two, and NPA dates, and say whether it goes to CRILC.
[1304] SMA one on thirtieth July, SMA two on twenty-ninth August, NPA on twenty-eighth September. Count thirty, sixty, and ninety days from the due date. And four crore is under the five-crore CRILC line, so it is not reported there, unless the borrower owes the bank five crore or more in all.
[1325] Account two: a trader's cash credit, limit forty lakh, drawing power thirty-five lakh, balance steady at thirty-two lakh. In the ninety days to thirty-first December, interest debited is ninety-six thousand and credits total seventy-eight thousand. What is its status?
[1350] NPA. Ninety-six thousand minus seventy-eight thousand leaves an eighteen-thousand shortfall: the credits do not cover the interest, so the account is out of order, even though the balance stays under both ceilings.
[1364] Account three: the same trader also has a regular fifteen-lakh car loan and a twenty-five-lakh bill discounted under a letter of credit, payment assured by the issuing bank. Which turns NPA?
[1383] The car loan turns NPA with him, borrower-wise. The bill under the letter of credit stays standard, because its issuing bank has assured payment.
[1392] Five quick ones in exam forms before the map.
[1395] One, fill the blank: SMA two runs from day blank to day ninety.
[1405] Sixty-one.
[1406] Two, three statements. One: bills under a letter of credit stay out of NPA if any reputable bank confirms them. Two: a Central Government guarantee delays the NPA label until the guarantee is refused, but income is still booked only when received. Three: in a consortium, if the bank receiving the money holds back a member's share, that member marks the account NPA. Which are true?
[1443] Two and three. For bills, it is the issuing bank's assurance that counts, not any bank's confirmation.
[1450] Three, the odd one out: which one is judged loan by loan, not borrower-wise: a car loan, a loan to a village society for re-lending to farmers, a gold loan, or a cash credit?
[1468] The village society loan. Loans to such societies for re-lending to farmers go facility by facility.
[1475] Four: a project loan has an eighteen-month interest moratorium, with interest capitalised. When does interest first fall due, and if the loan later turns NPA, is that capitalised interest reversed?
[1493] It falls due when the moratorium ends, and the capitalised moratorium interest is not reversed.
[1499] Five, two quick checks in one: an NPA borrower owes twelve lakh principal and three lakh interest, pays ten lakh, and the bank technically writes off five. Can it be upgraded? And if the bank takes another borrower's building in settlement with two lakh of uncollected interest, can it book that two lakh as income?
[1528] No to both. The upgrade needs every rupee of arrears paid, and a write-off does not count. And from first October twenty twenty-six, old unrealised interest is never booked when a bank takes such an asset.
[1542] Sahana's year-end notes need three headings. Which three would you write?
[1551] Income recognition with SNFA; SMA with CRILC; and the NPA shelves, special cases, and the erosion jump.
[1560] You can now shelve any loan, date its flags, and say when its interest counts.
[1565] Provision rates come next class; restructured loans in the case-study class.
[1570] Before next class, write those three headings from memory, and take an instalment due thirty-first May: find its SMA one, SMA two, and NPA dates.
[1581] Next class asks what happens once Krishna Hardware turns sub-standard: how much South Bank must set aside as a provision on day one.
[1590] That is the calendar every loan lives by, from the first missed day to the loss shelf. Next class, we put rupees against every one of these loans.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
