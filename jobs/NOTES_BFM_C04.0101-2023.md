# Write the notes of one class: CAIIB Bank Financial Management · class C04: CRR, SLR and NDTL, Penal Interest and Monetary Policy · 2027-01-01 20:23 IST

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
"id": "C04", "video" and "rule" exactly as: {"video": "njkmbEsdgZ0", "rule": "Rules as at 31 December 2026"}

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
[0] Thirtieth of November twenty twenty-six at Deccan Commercial Bank, in our sample ledger. The liability whiteboard lists public deposits, paid-up capital, NABARD refinance, and seven-year infrastructure bonds.
[14] Before the bank sets aside its statutory reserves, half the team includes everything on that board and the other half crosses out half of it. Which items stay out?
[28] Hold your cuts. First, last class's practice sum: a one-hundred-forty-six-day Certificate of Deposit of ten lakh rupees at seven point five percent. What were its price per hundred and proceeds?
[46] Seven point five times one hundred forty-six, divided by thirty-six thousand five hundred, gives zero point zero three. Add one to get one point zero three.
[56] One hundred divided by one point zero three is ninety-seven point zero eight seven four. Scale to ten lakh, and the proceeds are nine lakh seventy thousand eight hundred seventy-four rupees.
[68] One quick reach back two classes: which overnight facility forms RBI's policy corridor floor today?
[78] The Standing Deposit Facility, or SDF, twenty-five basis points below repo.
[84] CRR and SLR come in most exam cycles, often as linked multi-part cases.
[90] By the end you'll be able to strip NDTL down, work out CRR and SLR and what a shortfall costs, and answer the monetary policy questions.
[99] Think of the bank's deposits as one pool. RBI takes out two parts before the bank lends.
## Chapter 1 · NDTL: what is in, and what is out
[105] First, let us get the base right: Net Demand and Time Liabilities, or NDTL.
[110] Under Section forty-two of the RBI Act, NDTL adds liabilities to others plus net inter-bank liabilities.
[118] Demand liabilities are payable on demand: current deposits, overdue fixed deposits, unpaid drafts, unclaimed deposits, and credit balances in Cash Credit accounts.
[129] Time liabilities are payable later: fixed deposits, recurring deposits, cash certificates, staff security deposits, and bullion deposits.
[137] Savings bank deposits split into demand and time liabilities twice a year. Which two dates govern that split?
[148] Thirty-first of March and thirtieth of September: the average of monthly minimum balances is the time portion, and the balance above it is demand.
[157] We also include Other Demand and Time Liabilities, or ODTL: accrued deposit interest, bills payable, unpaid dividends, Tier Two borrowings, and cash collateral held on derivative contracts.
[168] Foreign borrowings count as liabilities to others, and lending to banks abroad cannot be netted against them.
[175] Watch one common trap: excess inter-bank assets never reduce public deposits. Net inter-bank liability stops at zero.
[185] Scheduled banks are also exempt from CRR, the Cash Reserve Ratio, on net domestic inter-bank liabilities.
[192] That exemption is for CRR only. For SLR, the Statutory Liquidity Ratio, a positive net inter-bank liability still sits inside NDTL.
[204] December twenty twenty-six papers gave raw liability lists rather than a ready NDTL, so you strip every exclusion yourself before any reserve calculation.
[214] Back to our whiteboard: under RBI's CRR and SLR Directions, thirteen items are excluded from both.
[222] Group one is own funds and refinance: paid-up capital, reserves, Tier One borrowings, profit balance, and refinance from RBI and Development Finance Institutions, or DFIs, such as NABARD, SIDBI, NHB, EXIM, and NaBFID.
[240] On the balance sheet, refinance from RBI, SIDBI, or NABARD sits under Borrowings, and it stays completely out of NDTL.
[249] Exclusion lists like this came up in February twenty twenty-two, July twenty twenty-four, June twenty twenty-six, and December twenty twenty-six.
[258] Group two is third-party claims and tax: net income-tax provision, pending DICGC, ECGC, and National Credit Guarantee Trustee Company, NCGTC, claim receipts, Court Receiver funds, and ad-hoc insurance receipts.
[274] Group three is special items. From the Government and NABARD: the rural godown subsidy, and zero-percent government subsidy deposits. From bills: Bankers Acceptance Facility liabilities, short-term trade bills accepted by banks, and rediscounted bills. And two more: advance fees, and paper mark-to-market gains on trading derivatives.
[298] Some liabilities are exempt as well. Asian Clearing Union, ACU, regional trade dollar balances and Offshore Banking Unit, OBU, liabilities are exempt from CRR. GIFT City International Financial Services Centre, IFSC, Banking Unit, IBU, liabilities and G-sec repo are exempt from both CRR and SLR.
[321] Watch one sharp trap: corporate-bond repo is not exempt; only government-security repo is exempt.
[329] Are seven-year Long-Term Bonds for infrastructure and affordable housing still exempt in December twenty twenty-six?
[339] Yes, confirmed in RBI's November twenty twenty-five Directions: deduct the lower of Eligible Credit or Long-Term Bonds.
[348] Also note that the temporary twenty twenty-six reserve exemption for fresh Non-Resident External, NRE, and FCNR B deposits closed on thirty-first August twenty twenty-six.
[361] Quick check on NDTL. First: is NABARD refinance included in NDTL?
[371] No, RBI and Development Finance Institution, DFI, refinance is excluded from both CRR and SLR.
[380] Second: if inter-bank assets exceed inter-bank liabilities by seven hundred crore rupees, do you subtract that seven hundred crore from public deposits?
[393] No. Net inter-bank liability stops at zero and never reduces public deposits.
[399] Third: a bank has two thousand five hundred crore rupees of infrastructure bonds against two thousand crore rupees of eligible loans. How much do you deduct?
[417] Two thousand crore rupees, always the lower of Eligible Credit and Long-Term Bonds.
[423] So to reach NDTL: strip own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds, and never let net inter-bank go below zero.
## Chapter 2 · CRR, SLR, the new fortnight, and the 90% daily floor
[436] Now let us calculate both statutory reserves. Quick check first: is corporate-bond repo exempt from CRR and SLR?
[448] No, corporate-bond repo counts inside NDTL. Only government-security repo is exempt.
[455] Legal basis: CRR sits in Section forty-two sub-section one of the RBI Act, while SLR sits in Section twenty-four of the Banking Regulation Act.
[465] In June twenty oh six, Parliament removed CRR's three to twenty percent band, leaving no statutory floor and no ceiling, and RBI stopped paying interest on CRR.
[477] In January twenty oh seven, Parliament removed SLR's twenty-five percent floor while keeping the forty percent statutory ceiling.
[485] Today CRR stands at three percent of NDTL, reduced in four twenty-five-basis-point steps completed by twenty-ninth November twenty twenty-five.
[494] Older classes still teach four percent CRR and alternate-Friday fortnights. Both rules changed in late twenty twenty-five.
[503] From the fifteenth of December twenty twenty-five, under the Banking Laws Amendment Act, every fortnight runs from the first to the fifteenth, or from the sixteenth to month-end.
[514] Reserves for sixteen to thirty-first December rest on NDTL of the thirtieth of November, the last day of the second preceding fortnight.
[522] In a multi-fortnight table, trace each fortnight back one step: first to fifteenth March rests on fifteenth February, and the second half of March rests on the last day of February.
[535] One wording point: older questions still say the second preceding Friday. That was the calendar before fifteenth December twenty twenty-five, with the same one-fortnight lag. If it is the only matching option, pick it; today's wording is the last day of the second preceding fortnight.
[553] Now a dated trap. From sixteenth October twenty twenty-six, the daily minimum CRR rose to ninety-nine percent. From first December twenty twenty-six, it returned to ninety percent.
[566] So every day you hold at least ninety percent, while the fortnight's average must still reach a full hundred percent.
[574] In the exam, answer by today's ninety percent rule. If the options show ninety-nine and no ninety, the question was set during that brief window, so choose ninety-nine.
[586] Let us work a shortfall sum on forty thousand crore rupees of NDTL. Key forty thousand times zero point zero three.
[595] Required CRR is one thousand two hundred crore rupees. Key one thousand two hundred times zero point nine zero for the daily floor: one thousand eighty crore rupees.
[605] On Day one, the bank's RBI balance slips to one thousand forty crore rupees, a forty crore rupee shortfall below the one thousand eighty crore floor.
[616] Watch two traps: papers print the repo rate beside CRR to bait the wrong rate, and daily shortfall is measured below the ninety percent floor while the fortnight average is measured against the full hundred percent.
[630] Always read the stem first: if the question prints its own CRR or Bank Rate, use the printed figure; if it gives none, use today's three percent and six point two five percent.
[642] Day one penal interest is Bank Rate plus three percent. With Bank Rate at six point two five percent, that is nine point two five percent per annum.
[652] Key forty crore as four zero followed by seven zeros, times zero point zero nine two five, divided by three hundred sixty-five: Day one penal interest is one lakh one thousand three hundred sixty-nine rupees eighty-six paise.
[667] Your turn. That forty crore shortfall continues on Day two. Compute Day two's penal interest.
[689] On Day two, penal interest jumps to Bank Rate plus five percent, eleven point two five percent. Key forty crore times zero point one one two five, divided by three hundred sixty-five: one lakh twenty-three thousand two hundred eighty-seven rupees sixty-seven paise.
[706] The daily floor and the Day one to Day two penalty jump came up in June twenty twenty-three, June twenty twenty-six, and December twenty twenty-six.
[716] Common mistakes: using October's old five point seven five percent Bank Rate, or forgetting the jump to plus five percent.
[724] If default continues into the next fortnight, Section forty-two sub-section three-A imposes fines on officers and lets RBI prohibit fresh deposits.
[734] Second scoop: Statutory Liquidity Ratio, or SLR, is eighteen percent of NDTL daily.
[742] SLR sits in three asset classes: cash and deemed cash, gold valued at or below market price, and unencumbered SLR securities.
[752] Watch two traps: branch cash and SDF count for SLR, never for CRR; mandatory CRR never counts for SLR, only excess CRR above the requirement does.
[764] Keep their jobs separate: CRR is a cash reserve for monetary control, while SLR is a liquidity buffer for safety, even though both share the same NDTL.
[775] Eligible SLR securities are Government of India dated securities, Treasury Bills including Cash Management Bills, and State Government Securities. Development-bank bonds do not automatically qualify.
[788] Securities pledged for market borrowing are encumbered and excluded, but securities carved out under the Marginal Standing Facility, MSF, up to two percent of NDTL still count.
[799] From fifteenth December twenty twenty-five, banks file one single electronic Form A on CIMS, RBI's Centralised Information Management System, within five days, with no provisional or final split.
[813] Monthly Form Eight for SLR goes on CIMS before the twentieth of the next month. SLR default carries the exact same penal rates plus licence risk.
[823] Quick check on reserves. First: does branch vault cash count toward CRR for a scheduled commercial bank?
[834] No. Scheduled commercial banks hold CRR solely as balances with RBI; branch cash counts toward SLR.
[841] Second: when is the single electronic Form A due after a fortnight ends?
[851] Within five days after the last day of the fortnight, filed on CIMS.
[856] Third: does five hundred crore rupees parked in SDF help CRR or SLR?
[865] SLR only. SDF balances are eligible for SLR in Form Eight, never for CRR in Form A.
[874] CRR is three percent with a ninety percent daily floor. SLR is eighteen percent. Shortfalls cost nine point two five percent, then eleven point two five percent.
## Chapter 3 · Monetary policy, MPC, M3, and the money multiplier
[885] Now let us see who sets policy rates. Quick bridge: what statutory ceiling applies to SLR under Section twenty-four?
[897] Forty percent of NDTL, while the twenty-five percent floor was removed in twenty oh seven.
[909] Under Section forty-five ZA of the RBI Act, India follows flexible inflation targeting: four percent Consumer Price Index, or CPI, inflation with a plus-or-minus two percent tolerance band.
[916] On twenty-fifth March twenty twenty-six, the Government retained that four percent target through thirty-first March twenty thirty-one.
[924] If average CPI stays above six percent or below two percent for three consecutive quarters, RBI must report the reasons and remedies to the Government.
[934] Under Section forty-five ZB, the six-member Monetary Policy Committee, three from RBI and three external, meets at least four times a year with a quorum of four. If the votes are equal, the Governor has a second, casting vote.
[950] Minutes are published on the fourteenth day under Section forty-five ZL.
[954] On fourth December twenty twenty-six, the MPC raised the repo rate by fifty basis points to six percent. Five members voted for fifty basis points and one voted for twenty-five.
[966] That moved SDF to five point seven five percent, MSF and Bank Rate to six point two five percent, and the stance stayed calibrated tightening.
[975] Reserve Money, M-zero, is the central bank's base; Broad Money, M-three, is currency with the public plus demand, time, and other RBI deposits.
[986] Between the two sit the smaller measures. M-one is currency with the public plus demand deposits: money you can use at once, so it is called narrow money. Add post office savings, and you have M-two. Which is the least liquid, M-one or M-three?
[1007] M-three, because a time deposit cannot be spent today.
[1011] The money multiplier equals M-three divided by M-zero, like a waterwheel turning reserves into deposits, though public cash hoarding slows its spin.
[1020] Cutting CRR by one hundred basis points on two hundred lakh crore rupees of NDTL injects two lakh crore rupees of primary liquidity and lifts the multiplier.
[1031] The other way round: raising CRR cuts both a bank's liquidity and its profit, because CRR balances earn zero interest and cannot be lent.
[1041] Cutting SLR works on the credit side: funds come out of Government securities and are free for loans, so credit supply and interest income can rise.
[1051] Quick check on money supply. First: if M-zero is fifty lakh crore rupees and M-three is two hundred seventy-five lakh crore rupees, what is the money multiplier?
[1067] Five point five zero, found by dividing two hundred seventy-five by fifty. Second: who breaks a three-three tie inside the Monetary Policy Committee?
[1081] The RBI Governor holds a second or casting vote. And remember: a CRR cut injects liquidity and expands M-three through the multiplier.
## Chapter 4 · Five-part case: Deccan Commercial Bank
[1091] Before our linked cases, one quick check: what are today's Bank Rate and Day one penal rate?
[1100] Bank Rate is six point two five percent, so Day one penal interest is nine point two five percent. Now let us run our five-part exam case.
[1110] Part one: Deccan Commercial Bank holds twelve thousand crore demand deposits, twenty-eight thousand crore time liabilities, and two thousand crore ODTL, totalling forty-two thousand crore rupees.
[1122] Its whiteboard also lists capital, NABARD refinance, tax provision, and DICGC claims, all excluded, plus excess inter-bank assets, so net inter-bank is zero.
[1134] Inside time liabilities sit two thousand five hundred crore rupees of seven-year infrastructure bonds against two thousand crore rupees of eligible loans. Deduct the lower figure, and adjusted NDTL is forty thousand crore rupees.
[1148] Part two: at three percent, required CRR is one thousand two hundred crore rupees, and the ninety percent daily floor is one thousand eighty crore rupees, branch cash excluded.
[1159] Part three: SLR at eighteen percent is seven thousand two hundred crore rupees. The bank's asset list reads: branch cash one hundred fifty crore, excess CRR thirty, SDF balances one hundred twenty, gold two hundred, unencumbered G-secs six thousand nine hundred, encumbered securities four hundred, and development-bank bonds three hundred. Which items do you drop, and what is eligible SLR?
[1191] Drop the four hundred crore rupees of encumbered securities and three hundred crore rupees of development-bank bonds. Eligible SLR totals seven thousand four hundred crore rupees, a two hundred crore surplus.
[1204] Part four, an exam favourite: cost of SLR non-deployment. That two hundred crore surplus earns six point eight zero percent instead of nine point eight zero percent in loans.
[1221] Key nine point eight minus six point eight, giving three percent, times two hundred crore: six crore rupees of annual opportunity cost.
[1230] Part five: Day five is the first short day this fortnight. The RBI balance slips to one thousand fifty crore rupees, thirty crore below one thousand eighty.
[1246] Key thirty crore times zero point zero nine two five, divided by three hundred sixty-five: seventy-six thousand twenty-seven rupees forty paise in penal interest for that day.
[1258] Now a second case like December twenty twenty-six. Deccan Commercial Bank is planning reserves for the fortnight from first to fifteenth January twenty twenty-seven. Three fortnight-end ledgers sit on the desk: thirtieth November, fifteenth December, and thirty-first December.
[1275] Step one: which ledger supplies the NDTL for that January fortnight?
[1284] Fifteenth December twenty twenty-six, the last day of the second preceding fortnight.
[1290] Step two: on that date, liabilities to others total sixty-three thousand crore rupees. Inside them sit three thousand five hundred crore of capital and reserves, one thousand five hundred crore of SIDBI refinance, and four thousand crore of seven-year infrastructure bonds against three thousand crore of eligible loans. Inter-bank assets exceed inter-bank liabilities by five hundred crore. Pause and write them down: what is adjusted NDTL?
[1328] Key sixty-three thousand minus three thousand five hundred minus one thousand five hundred minus three thousand: fifty-five thousand crore rupees. Capital and refinance come out, excess inter-bank stops at zero, and only the lower three thousand crore comes off for infrastructure bonds.
[1346] Step three: CRR is three percent, SLR eighteen percent, repo six percent, and Bank Rate six point two five percent. Find required CRR, the daily floor, and required SLR. Stop the video here if you'd like to press the keys yourself.
[1375] Ignore the repo rate. Fifty-five thousand times zero point zero three is one thousand six hundred fifty crore; times zero point nine zero gives the floor, one thousand four hundred eighty-five crore; fifty-five thousand times zero point one eight gives nine thousand nine hundred crore rupees of SLR.
[1395] Step four, hit pause if you like. Against the one thousand four hundred eighty-five crore floor, Day one is one thousand seven hundred, Day two one thousand six hundred eighty, Day three one thousand four hundred sixty, Day four one thousand four hundred thirty-five, and Day five one thousand seven hundred twenty crore. Which two days break the floor, and by how much?
[1430] Days three and four. Day three is short by twenty-five crore rupees, and Day four by fifty crore rupees. Days one, two, and five sit above one thousand four hundred eighty-five crore.
[1444] Step five, no options here. Pause the video to key it in: what is the penal interest for Day three, the first short day?
[1464] Key twenty-five crore times zero point zero nine two five, divided by three hundred sixty-five: sixty-three thousand three hundred fifty-six rupees sixteen paise.
[1474] Step six: Day four is the second short day in a row. Pause the video to work both: what is Day four's penal interest, and the total for both days?
[1496] Now Bank Rate plus five percent, eleven point two five percent. Key fifty crore times zero point one one two five, divided by three hundred sixty-five: one lakh fifty-four thousand one hundred nine rupees fifty-nine paise. Add sixty-three thousand three hundred fifty-six rupees sixteen paise: two lakh seventeen thousand four hundred sixty-five rupees seventy-five paise in total.
[1522] Now a short exam-style round with fresh numbers.
[1525] Question one, three statements. One: SIDBI refinance sits under Borrowings and stays out of NDTL. Two: net inter-bank liabilities are exempt from CRR, but a positive balance still counts for SLR. Three: IFSC Banking Unit liabilities are exempt from CRR only. Which statements are correct?
[1554] One and two. IBU liabilities are exempt from both CRR and SLR.
[1560] Question two, pick the false statement today: A, CRR has had no statutory floor or ceiling since June twenty oh six; B, SLR has a forty percent ceiling and no floor; C, the mandatory CRR balance counts toward SLR; D, CRR and SLR are separate tools sharing one NDTL. Which option is false?
[1590] Option C. Only CRR held above the requirement counts toward SLR.
[1595] Question three, no options: adjusted NDTL is eighty thousand crore rupees, CRR three percent, repo six percent, and today's RBI balance two thousand one hundred crore rupees. What is the shortfall below the daily floor, in crore rupees?
[1625] Sixty crore rupees. Required CRR is two thousand four hundred crore, the ninety percent floor is two thousand one hundred sixty crore, and two thousand one hundred sixty minus two thousand one hundred is sixty. Repo plays no part.
[1641] Question four, no options: a question gives Bank Rate as six point seven five percent. What penal rates apply on the first and second short days?
[1657] Nine point seven five percent on the first day and eleven point seven five percent on the second: plus three percent, then plus five percent.
[1665] Question five: which date's NDTL governs the fortnight from sixteenth to thirty-first January twenty twenty-seven?
[1678] Thirty-first December twenty twenty-six, the last day of the second preceding fortnight.
[1683] Question six: if RBI raises CRR by fifty basis points, what happens to a bank's liquidity and profit?
[1695] Both fall, because more cash sits idle with RBI earning zero interest.
## Close
[1700] Back to Deccan Commercial Bank's liability whiteboard. Four things came out of it today. What must be stripped before you reach NDTL, and what are the two reserves?
[1715] Out go own funds, DFI refinance, pending claims, and the lower of eligible credit or long-term bonds. Then CRR at three percent with a ninety percent daily floor, and SLR at eighteen percent across cash, gold, and unencumbered sovereign securities. And above them the six-member MPC, steering four percent CPI inflation, with M-three beside it.
[1740] Liquidity Adjustment Facility auctions were covered earlier; payment and settlement plumbing comes next.
[1746] One practice sum before next time: on fifty thousand crore rupees of NDTL, compute required CRR, the ninety percent daily floor, and required SLR.
[1756] Carry one teaser into next class: at four fifty-five in the afternoon, your treasury pays three hundred crore rupees for a bond, and we will trace which payment pipe settles it and when.
[1767] That wraps up CRR, SLR, and monetary policy. Keep that three-hundred-crore bond question in mind, we'll start with it next class.

## Where the answer goes
Only the file named on `JOBS.md`, by one commit on this branch. Nothing in Drive, no working note, no e-mail, no question to the owner.
One file, complete: a long answer is not cut into parts. A page named above as "in this request's folder in Drive" stands in this repo too.
