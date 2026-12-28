# STUDENT2_BFM_D_4: the whole subject as a student · D06 to D07

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT2_BFM_D_4.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 4 of 5 of Module D. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Bank Financial Management (BFM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
These are the spoken words of the classes, in course order. `(pause)` is time for you to think. `[MIND MAP ON SCREEN]` is all you know of the pictures.
Read every class from the first to the last word, in order. Write from memory first, then look up the exact lines.

## Be strict
9 or 10: I would tell my colleagues tonight. 8: good, I go on without thinking. 7: fine, but my hand goes to another app. 6 or less: I would stop. Do not be kind and do not invent: praise without a quoted line counts for nothing, and so does blame.
If a class is really good, say so in one line and go on.

## Write
### 1. My diary
For each class 3 to 5 lines: what I still know an hour later (no looking up), where my mind went away (line number), what I had to hear twice, and how I felt at the end.

### 2. Scores
One ```csv block, first row exactly: `class,easy to learn,live lecture feel,interest,trust,ready for exam questions,mind map helps`
Scores 1 to 10. **Live lecture feel**: does somebody stand in front of me and think with me (10), or is a text being read to me (1)? **Mind map helps**: could I revise the class tomorrow from the map and its words alone? No map: write 0.

### 3. The AI and script test
A colleague hears ten minutes and says: "This is a script, read by a machine." Which lines would they quote? Give up to 15 of the worst in this part: line number, the exact words, what gives it away (a phrase that comes in every class, a too tidy list of three, a slogan, stiff English, a false joke, a question nobody would ask), and how a good Indian teacher would say it, with the same facts.
One ```csv block, first row exactly: `class,line,words,what gives it away,better`

### 4. The same again
What did I hear again and again **across the classes**: openings, goodbyes, ways to ask, ways to praise, ways to announce a trap or a pause, the same story shape? Quote it with the classes. This is the most important part: only you hear the classes one after the other.

### 5. Trust
Where did I doubt the teacher? A figure that differs from an earlier class, a rule without a reason, a promise not kept ("we will see later" and it never came), a topic used before it was taught. Quote both places.

### 6. From class to class
Does each class lead into the next? Where does the order feel wrong, and which class could I skip without loss?

### 7. Fixes
At most 15 for this part, the ones that matter most, as
```
class · line
OLD: exact words
NEW: words to speak (no fact, number or date changed; never give away an answer before its pause)
```

## The classes

### Class D06: Interest rate risk 2: duration gap, MCLR and EBLR

**Warm-up**
N001: Bengaluru, South Bank's treasury floor, first week of December twenty twenty-six. RBI's Monetary Policy Committee has just raised the repo rate by half a per cent, to six per cent, and Mr. Venkat has two urgent questions on his screen.
N002: First, a quick warm-up from last class: rate-sensitive assets, RSA, three thousand two hundred crore; rate-sensitive liabilities, RSL, four thousand crore; rates fall one per cent. Pause if you want to work it out: what is the repricing gap?
(pause 8 seconds)
N003: Minus eight hundred crore: three thousand two hundred minus four thousand. More liabilities reprice than assets.
N004: And the change in net interest income, NII: minus eight hundred times minus one per cent gives plus eight crore. A negative gap gains when rates fall.
N005: One more from the bond classes. Market yields rise. What happens to a bond's price, and which bond falls more?
(pause 4 seconds)
N006: The price falls, and the bond with the longer duration falls more. Keep that see-saw in mind; today a whole bank sits on it.

**Opening · One rate rise, two questions**
N007: Now look at Mr. Venkat's first question after that half-per-cent repo hike: what this rate rise does to the economic value of South Bank itself, its net worth.
N008: His second question comes from Sahana at Bengaluru branch, where two borrowers have already called to ask when their loan rates go up.
N010: Mrs. Lakshmi's home loan follows the repo rate. Nellore Rice Mills has a term loan on South Bank's own one-year marginal cost of funds based lending rate, MCLR. Whose rate moves first?
(pause 4 seconds)
N011: Keep your guess. We solve the net worth question first, and the two borrowers get their answer in chapter four.

**Chapter 1 · From profit to net worth: the duration gap**
N012: Last class measured this year's profit, with the repricing gap. That is the earnings view.
[MIND MAP ON SCREEN: Module D map, branch "Interest rate risk" with "Earnings view: gap, NII" filled [F1]]
N013: Today we take the economic value view: what the bank is worth at today's rates. Its tool is duration gap analysis, DGA.
[MIND MAP ON SCREEN: add node "Economic value view: DGA → MVE" [F1]]
N014: RBI asks every commercial bank to run both the repricing gap and the duration gap on its whole balance sheet, branches abroad included.
N014a: And any currency that is five per cent or more of the bank's assets or liabilities gets its own separate analysis.
N015: One paper asked which method RBI uses for the sensitivity of the market value of equity. Duration gap analysis.
N016: In statement questions the examiner swaps the two. Earnings and NII belong to the repricing gap. Net worth and market value of equity, MVE, belong to the duration gap.
N017: The measuring stick is modified duration: roughly how many per cent a value changes when rates move one per cent, a hundred basis points.
N018: A bond with a modified duration of four loses about four per cent of its value if rates rise one per cent.
N019: From the bond class: modified duration is Macaulay duration, the cash-flow-weighted average time to get your money back, divided by one plus the yield.
N020: Now put the bank on the see-saw. On the left sit its assets, with their average modified duration: MDA, the modified duration of assets.
N021: On the right sit its liabilities, with MDL, the modified duration of liabilities. Rate-sensitive items off the balance sheet, like interest rate swaps that trade fixed interest for floating, join the side they belong to.
N022: So is the duration gap simply MDA minus MDL?
(pause 3 seconds)
N023: Not quite. Liabilities are smaller than assets, because net worth fills the rest. So liability duration is first weighted by RSL divided by RSA.
N024: Duration gap equals MDA minus RSL over RSA times MDL. RBI calls it the modified duration gap, MDG.
N025: South Bank's figures: RSA ten thousand crore, MDA three point two zero years; RSL nine thousand crore, MDL one point five zero years.
N026: Key in nine thousand, divide, ten thousand: zero point nine. Times one point five zero: one point three five.
N027: Three point two zero minus one point three five: one point eight five years. That is South Bank's duration gap.
N028: Skip that weight and you get one point seven zero. That wrong answer is always waiting among the options.
N029: Some exam cases print total assets and total liabilities instead. Then the weight is total liabilities over total assets; the method is the same.
N030: Total assets fifteen hundred crore, liabilities thirteen hundred fifty, asset duration two years, liability duration one and a half.
N031: Thirteen fifty over fifteen hundred: zero point nine. Times one and a half: one point three five. Two minus one point three five: zero point six five years.
N032: The duration gap formula, with its weight, came more than once in the June twenty twenty-six papers. When a case printed both, with total assets and liabilities next to the durations, the recalled key used total liabilities over total assets.
N033: Your turn. RSA eight thousand crore, MDA two point eight zero; RSL seven thousand two hundred, MDL one point two zero. What is the duration gap?
(pause 15 seconds)
N034: One point seven two years. Seven thousand two hundred over eight thousand is zero point nine; times one point two zero, one point zero eight; two point eight zero minus that.

**Chapter 2 · What the gap does to net worth**
N035: South Bank's gap is plus one point eight five: its assets last longer than its liabilities. When rates rise, does net worth rise or fall?
(pause 3 seconds)
N036: It falls. Long assets lose more value than short liabilities, so the cushion between them, the equity, shrinks.
N037: RBI's formula: the change in equity equals minus the duration gap, times RSA, times the change in rate.
N038: Equity here means net worth. The rate change goes in as a per cent: two hundred basis points is two per cent.
N039: Try the standard shock, two hundred basis points up. One point eight five times ten thousand, times two per cent, gives three hundred seventy.
N040: With the minus sign, South Bank's net worth loses three hundred seventy crore of value. Out of one thousand crore, that is thirty-seven per cent.
N041: A second route gives the same answer. Modified duration of equity, MDOE, is the duration gap times leverage, where leverage is RSA divided by equity.
N042: Ten thousand divided by one thousand gives leverage of ten. One point eight five times ten is eighteen point five, and times two per cent gives thirty-seven per cent again.
N043: So for a per cent answer, take minus MDOE times the rate change. For rupees, take that per cent of net worth.
N044: Exams often shorten it to MDE, modified duration of equity. If the case gives total assets, leverage is total assets over equity, and the steps do not change.
N045: Say MDE is nine point four five and rates rise one hundred fifty basis points. Nine point four five times one point five gives fourteen point one seven five, rounded to fourteen point one eight per cent down.
N046: Watch two slips. One hundred fifty basis points is one point five per cent, never fifteen. And check the direction: a rate fall with a positive gap lifts net worth.
N047: This whole chain, gap, leverage, MDE and the rupee hit to equity, has come as a five-mark case.
N048: Does that three-hundred-seventy-crore fall hit South Bank's profit and loss account this year?
(pause 3 seconds)
N049: No. The banking book is held at cost, not marked to market, meaning not revalued daily to market prices. This is a fall in economic value, not an accounting loss.
N050: You met the outlier line last class: a two-hundred-basis-point shock that cuts the banking book's value by more than twenty per cent of net worth.
N051: RBI allows book values for a simple version, though market values are better. Where an item's duration is not worked out, the middle of its time bucket stands in.
N052: One limit to remember. Modified duration is a straight-line estimate, good for small, parallel rate moves. Big shocks, yield-curve twists, and early loan repayments slip past it.
N053: Quick check. A positive duration gap, and rates fall. What happens to net worth?
(pause 3 seconds)
N054: It rises. Asset values climb more than liability values.

**Chapter 3 · How a repo move reaches a borrower**
N055: Now Sahana's borrowers. How fast a rate move reaches a loan depends on its benchmark: the reference rate the loan is priced over.
N056: A floating rate is the benchmark plus a spread. And no loan linked to a benchmark may be priced below it.
N057: Four benchmarks, in order. BPLR, the benchmark prime lending rate, ran for loans up to June twenty ten. Only old loans still sit on it.
N058: Base Rate, from July twenty ten to March twenty sixteen. One base rate per bank, reviewed at least every quarter.
N059: MCLR, the marginal cost of funds based lending rate, came for floating rupee loans from April twenty sixteen.
N060: And EBLR, the external benchmark based lending rate, started from October twenty nineteen for retail and small business loans.
N061: A floating loan sanctioned in May twenty fifteen. Which benchmark priced it?
(pause 4 seconds)
N061a: The Base Rate. It ran from July twenty ten until MCLR took over in April twenty sixteen.
N062: MCLR has four parts: marginal cost of funds; negative carry on CRR, the cash reserve ratio; operating costs; and a tenor premium.
[MIND MAP ON SCREEN: node "MCLR: four parts" [F16]]
N063: Marginal cost of funds weights the cost of borrowings at ninety-two per cent and the return on net worth at eight.
N064: That eight per cent matches the common equity a bank holds with its conservation buffer: five and a half plus two and a half per cent.
N065: Cash kept with RBI as CRR earns nothing, and only the remaining ninety-seven rupees out of every hundred can be lent out, so the bank adds a negative carry: required CRR times the marginal cost of funds, divided by one minus CRR.
N066: Operating costs leave out services charged separately. The tenor premium pays for a longer commitment, and it is the same for every kind of loan.
N067: Banks publish MCLR every month for five periods: overnight, one month, three months, six months, and one year.
N068: On top sits a spread: business strategy plus a credit risk premium, neither below zero.
N069: For an existing borrower, the spread can rise only if the borrower's credit profile worsens, after a full review. Market moves are no reason.
N070: The reset period is one year or less, matching the MCLR period. The rate on the first disbursement date holds until the next reset.
N071: That wraps up MCLR. Because MCLR follows each bank's own funding costs, RBI's moves reached borrowers slowly, and that is why EBLR came.
N072: All floating personal and retail loans, and floating loans to micro and small enterprises, from October twenty nineteen; medium enterprises from April twenty twenty.
N073: Four external benchmarks are allowed: the repo rate, the three-month or six-month Treasury Bill yield, or another market rate published by FBIL, Financial Benchmarks India.
N074: One benchmark for one loan category in a bank, and a reset at least once in three months. Not daily, not yearly.
N075: The credit risk premium changes only on a big change in the borrower's credit assessment. Other parts of the spread change once in three years.
N076: Since October twenty twenty-five, a bank may cut those other parts earlier, to keep a customer.
N077: Some loans need no benchmark at all: loans against the customer's own deposits, loans to the bank's own staff, and fixed-rate loans above three years, among others.
N078: At a reset on a personal loan paid by EMI, equated monthly instalments, the borrower chooses a higher EMI, a longer tenor, both, or prepaying, so unpaid interest never keeps piling onto principal.
N078a: Offering a switch to a fixed rate at reset became optional from October twenty twenty-five.
N079: Old MCLR or base rate borrowers may move to EBLR, paying only reasonable costs, at the rate a new loan of that kind would get.
N079a: In August twenty twenty-six, RBI proposed simpler rules for loan rates. That is a draft only; today's rules stand.

**Chapter 4 · The two borrowers, and one full case**
N080: Back to the opening question. Mrs. Lakshmi's home loan is the repo rate plus a spread of two point six five per cent, reset every quarter.
N081: Repo was five point five zero, so she paid eight point one five. Now repo is six: eight point six five per cent from her next reset, within three months.
N082: Nellore Rice Mills is on South Bank's one-year MCLR. Borrowings cost South Bank six point two zero per cent; return on net worth, twelve.
N083: Follow the keys: six point two, times, ninety-two, per cent: five point seven zero four. Twelve, times, eight, per cent: zero point nine six. Add them for a marginal cost of funds of six point six six four.
N084: With CRR at three per cent, negative carry is three times six point six six four, divided by ninety-seven, which rounds to zero point two one.
N085: Add operating costs, zero point five five, and the tenor premium, zero point three zero. One-year MCLR is seven point seven two per cent.
N086: The loan was first disbursed on the first of April at seven point seven two plus a spread of one point two eight: nine per cent.
N087: Even if South Bank raises its MCLR this month, Nellore Rice Mills stays at nine per cent until its reset next April.
N088: So repo-linked loans feel RBI's move within three months, while MCLR loans wait for their reset date.
[MIND MAP ON SCREEN: node "EBLR: reset ≤ 3 months · MCLR: reset ≤ 1 year" [F22, F25]]
N089: Now a full case at Coastal Bank. No figure in the middle is given; you find each one.
N089a: Coastal Bank: total assets two thousand five hundred crore, total liabilities two thousand two hundred fifty. Asset duration three point four zero years, liability duration one point six zero. Rates rise one hundred fifty basis points.
N089b: Step one: find equity and the liability weight.
(pause 5 seconds)
N089c: Two thousand five hundred minus two thousand two hundred fifty: equity two hundred fifty crore. Two thousand two hundred fifty over two thousand five hundred: zero point nine.
N089d: Step two: find the duration gap. Give the keys a go yourself before I go on.
(pause 6 seconds)
N089e: Zero point nine times one point six zero: one point four four. Three point four zero minus one point four four: one point nine six years. One point eight zero means the weight was skipped.
N089f: Step three: find leverage and MDE.
(pause 5 seconds)
N089g: Two thousand five hundred over two hundred fifty gives leverage ten. One point nine six times ten gives MDE nineteen point six.
N089h: Step four: find the per cent change in equity value.
(pause 5 seconds)
N089i: Nineteen point six times one point five: twenty-nine point four. A positive gap and a rise: equity value falls twenty-nine point four per cent.
N089j: Step five: find the fall in rupees, and check it a second way. Try it on the calculator; stop the video if you need longer.
(pause 6 seconds)
N089k: Two hundred fifty times twenty-nine point four per cent is seventy-three point five crore down. Check: one point nine six times two thousand five hundred, times one point five per cent, gives the same seventy-three point five.
N089l: If this were its banking book, at the two-hundred-basis-point shock, nineteen point six times two is thirty-nine point two per cent, past the twenty per cent outlier line. Still a fall in value, not a booked loss.

**Close**
N090: Now seven questions the way past papers put them: a which-is-not, numericals with no options, a short case, and statements to judge.
(pause 3 seconds)
N091: First, four statements on duration gap analysis. One: it measures economic value. Two: it weights liability duration. Three: it captures big shocks and early repayments well. Four: a positive gap means net worth falls when rates rise. Which one is not true?
(pause 6 seconds)
N092: The third. Modified duration holds for small, parallel moves; it misses big shocks and early repayments.
N093: Second, no options. Total assets four thousand crore, total liabilities three thousand six hundred, asset duration two point five zero, liability duration one point two zero. Pause if you want to key it in: what is the duration gap?
(pause 10 seconds)
N094: One point four two years. Three thousand six hundred over four thousand, zero point nine; times one point two zero, one point zero eight; two point five zero minus that.
N095: Third, no options. MDE is eight point four zero, and rates jump one hundred twenty-five basis points. Pause if you want to key it in: what is the per cent fall in equity value?
(pause 8 seconds)
N096: Ten point five per cent. One hundred twenty-five basis points is one point two five per cent, and eight point four times one point two five is ten point five.
N097: Fourth, a short case. Total assets sixteen hundred crore, liabilities fourteen hundred, duration gap one point five zero. Rates fall one hundred basis points. Pause if you want to work it out: what is the rupee change in equity?
(pause 10 seconds)
N098: Plus twenty-four crore. Equity is two hundred, leverage eight, MDE twelve, so a one per cent fall lifts equity twelve per cent, or twenty-four crore.
N099: Fifth, three statements. One: MCLR has four parts, negative carry on CRR among them. Two: EBLR loans reset at least once in three months. Three: a bank may never cut other EBLR spread parts before three years. Which are correct?
(pause 6 seconds)
N100: The first two. Since October twenty twenty-five, other spread parts may be cut early to keep a customer.
N101: Sixth. Which of these must be priced over an external benchmark? A fixed-rate loan for five years, a loan against the customer's own deposit, a floating-rate loan to a medium enterprise, or a loan to a staff member?
(pause 5 seconds)
N102: The floating loan to the medium enterprise, on an external benchmark since April twenty twenty. The other three are exempt.
N103: Seventh. Which is not a period for which MCLR must be published: overnight, three months, one year, or three years?
(pause 5 seconds)
N104: Three years. The five required are overnight, one month, three months, six months and one year; longer ones are optional.
N105: Four things went up on the board today. Say each one aloud before I point to it.
[MIND MAP ON SCREEN: rate-risk branch with 4 empty boxes]
(pause 5 seconds)
N106: Duration gap with its liability weight; the change in equity in per cent and rupees; MCLR's four parts and yearly reset; and EBLR's external benchmark with its three-month reset.
[MIND MAP ON SCREEN: fill "DGAP · ΔE / MDE · MCLR · EBLR"]
N107: Before next class, try this practice sum: RSA five thousand crore, MDA three years; RSL four thousand crore, MDL one year. Find the duration gap, and the change in equity if rates rise one per cent.
N108: And for next class: South Bank's gap is too wide. Should it reshape its balance sheet, or hedge with derivatives?
(pause 4 seconds)
N109: A rate move now carries two price tags: one on net worth, and one on every floating loan. Next class, Mr. Venkat decides what to do about them.

### Class D06b: Interest rate risk 3: strategies, controls and IRRBB

**Warm-up**
N001: Bengaluru, South Bank's treasury floor. Mr. Venkat is printing last class's duration gap number for tomorrow's meeting of ALCO, the Asset Liability Management Committee, where the Board has one blunt question: whether to reshape the balance sheet, or hedge it.
N002: First, a quick warm-up from last class's practice sum, remembering asset duration minus weighted liability duration: rate-sensitive assets, RSA, five thousand crore, asset duration MDA three years; rate-sensitive liabilities, RSL, four thousand crore, liability duration MDL one year. Pause if you want to key it in: what is the duration gap?
(pause 8 seconds)
N003: Two point two years. Four thousand over five thousand is zero point eight; times one year, zero point eight; three minus that.
N004: And the change in equity at plus one per cent: two point two, times five thousand, times one per cent, a hundred ten crore. With the minus sign, a fall.
N005: Now look at South Bank's own figure: a duration gap of one point eight five, where the standard two-hundred-basis-point shock took thirty-seven per cent off net worth.
N006: So the Board asks ALCO whether to reshape the balance sheet or hedge it with derivatives.
N007: Sahana adds a sharp question of her own: why not just bring the gap to zero and stop worrying?
(pause 3 seconds)

**Chapter 1 · Two levers: reshape and hedge**
N008: Because no bank can remove both kinds of rate risk at once. Lock everything in long fixed bonds, and earnings stay steady, but value swings.
N009: Keep everything overnight, and value stays steady, but earnings jump with every rate move. So a bank chooses its risk, inside Board limits.
N010: Lever one: reshape the balance sheet. ALCO changes the periods and the mix of the new loans, deposits and investments it takes on.
[MIND MAP ON SCREEN: node "Strategies → on the balance sheet" [F2]]
N011: It can shorten or lengthen investments, change deposit periods, fixed or floating, and change how often loan rates reset.
N012: South Bank's problem is long assets sitting against short liabilities. Which way should each side move?
(pause 4 seconds)
N013: Shorten the assets, or make them floating, and lengthen the liabilities. The two sides come closer, and the gap narrows.
N014: The same logic for a liability-sensitive bank, one whose deposits reprice faster than its loans. Rates are expected to rise.
N015: Its deposit costs would climb faster than its loan income. To cut that sensitivity, it moves the two sides the same way South Bank did.
N016: Loans turn floating, so income resets sooner. Fixed deposits get longer, so costs stay locked.
N017: One paper asked the reverse: which tactic is not appropriate for lowering liability sensitivity? Always read the word not twice.
N018: The wrong ones go the other way: lengthening fixed-rate loans, buying long fixed bonds, or moving long deposits into short money. Each widens the gap.
N019: Lengthening fixed-rate assets helps the opposite bank: an asset-sensitive one, when rates are expected to fall.
N020: Can treasury simply sell its long held-to-maturity bonds to shorten the book?
(pause 3 seconds)
N021: Only a little. From the investment class: sales out of HTM, held to maturity, are capped at five per cent of the opening carrying value a year, unless RBI approves.
N022: Bonds a bank expects to sell for rate management belong in AFS, available for sale, from the start. Moving between categories needs the Board and RBI.
N023: Reshaping is slow, so there is lever two: hedging off the balance sheet with rupee rate derivatives.
[MIND MAP ON SCREEN: node "Strategies → off the balance sheet" [F7]]
N024: RBI's derivatives directions, in force from March twenty twenty-six, allow a hedge for the whole balance sheet, a portfolio, or a single item.
N025: The tools you met in the treasury classes include interest rate swaps, forward rate agreements, and interest rate futures. They also include caps and floors, which set rate ceilings and floors, collars, which combine both into a band, and swaptions, which are options to enter a swap.
N026: And a swap that hedges an HTM bond does not spoil its HTM label. The swap is a separate deal.
N027: To pick the right swap when rates are expected up and the bank is liability-sensitive, the bank wants to pay a fixed rate and receive a floating one.
N028: If rates rise, the floating it receives climbs with its deposit costs, while what it pays stays fixed.
N029: Now flip it: a positive gap, and rates expected to fall. Which swap fits?
(pause 4 seconds)
N030: Receive fixed, pay floating. The fixed receipts hold up while floating income falls.
N031: Two styles of using these levers. A defensive bank keeps its gap near zero, so net interest income, NII, stays steady whichever way rates go.
N032: An aggressive bank takes a view. Expecting a rise, it widens a positive gap; expecting a fall, it widens a negative one.
N033: Put together, that gives four clear combinations of the gap's sign against the expected rate move. Positive gap with rising rates gains automatically, while positive gap with falling rates needs protection; negative gap with falling rates gains automatically, while negative gap with rising rates must defend.
N034: One old limit has gone. Older books cap the PV zero one of rupee derivatives at zero point two five per cent of net worth, where PV zero one is the rupee change in value for a one-basis-point rate move.
N035: RBI deleted that cap on the nineteenth of October twenty twenty-six. The five per cent HTM sale rule stays.
N036: Examiners plant the deleted cap as if it still stood.

**Chapter 2 · Who decides, and who checks**
N037: Tomorrow's ALCO meeting has a place in a ladder of four steps.
N038: At the top, the Board: it owns the strategy, the policies, the risk appetite and the limits.
N039: Next, the Risk Management Committee, which reports to the Board. It looks at each risk and how risks feed each other.
N040: Then ALCO, headed by the chief executive or an executive director. It carries out the strategy and keeps the bank within the limits.
N041: At the bottom sits the ALM Support Group, ALM meaning asset liability management: the staff who analyse, simulate, and report to ALCO.
N042: Limits on earnings at risk, and on swings in the market value of equity, are set with the Board or its Risk Management Committee.
N043: ALCO gives prior approval to the yields, assumptions, buckets and behaviour studies used in the duration gap.
N044: Should the dealers who take rate positions also measure and report their own risk?
(pause 3 seconds)
N045: No. That is marking your own exam paper. The unit that measures and controls rate risk stays independent and reports straight to senior management and the Board.
N046: A new product gets a careful review and a test phase before it goes out. A major hedge is approved in advance, with its own limits.
N047: Any position over a Board limit, or about to cross one, goes up the ladder at once, with a set rule for what happens next.
N048: Reports to the Board carry the summary and the detail behind it: exposures, limits, key assumptions, stress tests and audit findings.
N049: Policies and key assumptions are reviewed at least once a year. Models are checked independently, and the Audit Committee of the Board vets the auditor.
N050: In the exam, governance comes as three statements to judge, or a which-is-not that swaps the roles. Keep the ladder in order.
N051: Quick check. Who gives prior approval to the buckets and behaviour studies in the duration gap?
(pause 3 seconds)
N052: ALCO.
[MIND MAP ON SCREEN: node "Controls → 4 steps, one independent check"]

**Chapter 3 · R-B-I's rules: in force today, and coming**
N053: Interest rate risk in the banking book, IRRBB, is the risk to a bank's capital and earnings from rate moves hitting everything outside the trading book.
N054: Its three main kinds you already know: gap risk, basis risk and option risk.
N055: Sahana has read two different rulebooks on this. Which one is actually in force today?
(pause 5 seconds)
N056: In force today is chapter seven of the ALM Directions, twenty twenty-five: both the repricing gap and the duration gap, on the whole balance sheet.
N057: Eleven time buckets. For deposits with no fixed maturity, like savings, banks study at least three years of behaviour, revised once a year in the first quarter.
N058: The shock is two hundred basis points, and the outlier line is a fall of more than twenty per cent of the market value of equity.
N059: Issued and coming next are the Basel-style IRRBB rules, issued in February twenty twenty-three and now in the Forthcoming Instructions Directions. The start date is not yet notified.
N060: Only after it starts will the old gap and duration methods be phased out. Meanwhile, banks already send RBI quarterly figures on the change in economic value and in NII.
N061: When it starts, there are nineteen time buckets. For economic value, banks run six shock tests: parallel up and down, steeper, flatter, short rates up, and short rates down. For NII, they run two parallel shocks.
N062: For rupees, RBI sets three shock sizes: two hundred fifty basis points parallel, three hundred for short rates, and two hundred for long rates.
N063: The change in economic value assumes a run-off balance sheet: today's positions simply mature, nothing is replaced, and the bank's own equity is left out.
N064: The change in NII assumes a constant balance sheet: whatever matures is replaced like for like, over a rolling twelve months.
N065: Deposits with no fixed maturity are split into core and non-core using ten years of data. Non-core goes overnight.
N066: Core deposits are capped in three tiers: retail transactional accounts, like active salary accounts, at ninety per cent and five years; retail non-transactional, like idle savings, at seventy per cent and four and a half years; and wholesale at fifty per cent and four years.
N067: The outlier line tightens: a fall in economic value of more than fifteen per cent of Tier one capital, under any of the six shocks.
N068: It sits in Pillar two, the supervisor's review. An outlier may be told to raise capital, cut the exposure, tighten its assumptions or improve its controls. Pillar three adds yearly disclosures.
N069: Examiners swap the two columns: eleven buckets with nineteen, two hundred basis points with two hundred fifty, twenty per cent of equity value with fifteen per cent of Tier one.
N070: Under the coming rules, which balance sheet does the change in economic value assume?
(pause 3 seconds)
N071: Run-off, without the bank's own equity. The constant balance sheet is for NII.
[MIND MAP ON SCREEN: node "IRRBB → today 11 buckets · coming 19"]

**Close**
N072: Let's test the outlier line on Godavari Bank's figures, with no options to lean on.
N072a: RSA eight thousand crore, duration three point two zero years; RSL six thousand crore, duration two point zero zero; equity twelve hundred crore; and a shock of plus two hundred basis points.
N072b: Step one: pause if you want to jot those figures down, then find the duration gap.
(pause 8 seconds)
N072c: Six thousand over eight thousand: zero point seven five. Times two: one point five. Three point two zero minus one point five: one point seven zero years.
N072d: Step two: find the change in equity, and say whether Godavari Bank is an outlier today.
(pause 10 seconds)
N072e: One point seven times eight thousand, times two per cent, is two hundred seventy-two crore down. Divided by twelve hundred, that is twenty-two point six seven per cent. Past twenty, so it is an outlier.
N072f: Step three: a pay-fixed swap brings the gap down to one point two zero. What is the new percentage fall?
(pause 10 seconds)
N072g: One point two times eight thousand, times two per cent, is one hundred ninety-two crore. Divided by twelve hundred, that is sixteen per cent, safely inside the line.
N072h: Two slips cost marks: dividing by assets instead of equity, and keying two hundred basis points as twenty per cent instead of two.
N073: Now six questions to finish: a which-is-not, statements to judge, and a sum with no options.
(pause 3 seconds)
N074: First. A bank wants to lower its liability sensitivity before rates rise. Which is not appropriate: floating-rate loans, five-year fixed deposits, replacing two-year fixed loans with seven-year fixed loans, or shorter AFS bonds?
(pause 6 seconds)
N075: The seven-year fixed loans. Longer fixed assets widen the negative gap.
N076: Second, three statements. One: ALCO approves the bank's risk appetite and earnings limits. Two: dealers must not measure their own risk. Three: the Audit Committee of the Board vets the model auditor. Which are correct?
(pause 7 seconds)
N077: Two and three. The Board, or its Risk Management Committee, sets appetite and limits; ALCO carries them out.
N078: Third, no options. An HTM book opened the year at eighteen thousand crore and closed at twenty thousand. What is the most it may sell without RBI's approval?
(pause 8 seconds)
N079: Nine hundred crore: five per cent of the opening eighteen thousand. The closing figure is the distractor.
N080: Fourth, three statements. One: a swap on an HTM bond keeps it HTM. Two: rupee derivatives are capped at a PV zero one of zero point two five per cent of net worth. Three: hedges can cover a portfolio. Which one is not correct today?
(pause 6 seconds)
N081: The PV zero one cap. It was deleted in October twenty twenty-six.
N082: Fifth. How many time buckets in today's gap statement, and how many under the coming IRRBB rules?
(pause 4 seconds)
N083: Eleven today; nineteen when the new rules start.
N084: Sixth, three statements on the coming framework. One: economic value uses a run-off balance sheet. Two: the rupee parallel shock is two hundred basis points. Three: the outlier line is fifteen per cent of Tier one. Which are correct?
(pause 7 seconds)
N085: One and three. The coming rupee parallel shock is two hundred fifty; two hundred is today's.
N086: Three pillars hold up today's class. Say them in order, with one line each, before the board does.
[MIND MAP ON SCREEN: branch "Strategies · Controls · IRRBB" with 3 empty boxes]
(pause 5 seconds)
N087: Strategies: reshape or hedge, the four-box table, and no PV zero one cap. Controls: the four-step ladder and an independent check. IRRBB: today's eleven-bucket rules against the coming nineteen-bucket ones.
[MIND MAP ON SCREEN: fill the three boxes]
N088: Before next class, try this practice sum: a duration gap of one point five, RSA six thousand crore, equity six hundred crore. At plus two hundred basis points, find the per cent fall and whether it is an outlier.
N089: And for next class: two branches report the same profit, but one made it on treasury gains in a year of falling rates. Which profit would you plan on?
(pause 4 seconds)
N090: Reshape, hedge, control, report: that is how a bank tames its rate risk. But was the profit it earned worth the risk? That is next class.

### Class D07: Profit planning, the banking landscape and economic capital

**Warm-up**
N001: Bengaluru, South Bank's planning room. The year's results are on the table, two regional heads are waiting their turn, and both regions report the exact same profit: forty crore each.
N002: Before we open those two folders, one quick warm-up from last class: a duration gap of one point five, rate-sensitive assets, RSA, six thousand crore, equity six hundred crore, and the standard two-hundred-basis-point shock. What is the per cent fall in equity?
(pause 8 seconds)
N003: One point five times six thousand, times two per cent, is one hundred eighty crore. Divided by six hundred, that is thirty per cent. Past twenty, so an outlier.
N004: Now look at those two forty-crore regions. Guntur earned its forty crore on steady interest and fees. Vizag made half of its profit selling bonds when yields fell.
N005: Which forty crore would you put in next year's plan?
(pause 4 seconds)
N006: Keep that thought. The profit and loss account shows what a bank actually plans.

**Chapter 1 · The six levers of profit**
N007: Under section twenty-nine of the Banking Regulation Act, every bank prepares its profit and loss account in Form B, which you built in the first class of this module.
N008: Six levers sit on it. Three to grow: interest earned, schedule thirteen; fees and commission; and treasury gains. Both of the last two sit in schedule fourteen, other income.
N009: Three to control: interest paid, schedule fifteen; staff costs; and other operating expenses, both in schedule sixteen.
N010: Is profit planning just pushing income up and cutting every cost?
(pause 3 seconds)
N011: No. The levers pull against each other, and chasing yield blindly adds risk. Profit planning means profit that lasts, at a level of risk the Board accepts.
N012: So, Vizag. Treasury gains move with interest rates. When yields rise, the same line turns into a loss on sale, shown as a deduction in schedule fourteen.
N013: That is why Guntur's steady interest and fees go in the core plan, and Vizag's bond gain does not.
N014: A bank could play safe: lend little and hold extra Government securities beyond its SLR, the statutory liquidity ratio. What happens to profit?
(pause 3 seconds)
N015: Government securities carry zero credit risk weight, so they are safe and easy to sell. But they yield less than loans, so profit stays thin.
N016: Now the opposite: lend recklessly, and the bad loans hit twice.
N017: First, interest on an NPA, a non-performing asset, stops being booked. Second, provisions are charged before net profit, cutting profit and Tier one capital.
N018: And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
N019: One rule builds capital from profit. The Banking Regulation Act asks for twenty per cent of net profit to the reserve fund; RBI asks commercial banks for at least twenty-five per cent to the statutory reserve.
N020: Examiners offer twenty as the RBI figure. Twenty is the Act's minimum; twenty-five is what RBI asks of commercial banks.
N021: Quick check. A net loss on selling investments: where does it show in Form B?
(pause 3 seconds)
N022: As a deduction in schedule fourteen, other income. And provisions sit above the line, before net profit.
[MIND MAP ON SCREEN: node "Six levers of profit"]

**Chapter 2 · Who competes for that profit**
N023: To see how Indian banks got here, look back to the Narasimham Committee reforms, the first in nineteen ninety-one and the second in nineteen ninety-eight.
N024: They cut the money locked away: SLR came down from thirty-eight and a half per cent, and CRR, the cash reserve ratio, from fifteen. Interest rates were freed, and prudential norms came in.
N025: Today, universal banks share the field with differentiated banks: small finance banks and payments banks.
N026: A small finance bank, an SFB, serves small businesses, small and marginal farmers, and micro units. It must keep a capital ratio of at least fifteen per cent.
N027: Its minimum paid-up equity is now three hundred crore, up from two hundred. An urban co-operative bank converting starts at one hundred fifty and reaches three hundred within five years.
N028: From twenty twenty-five twenty-six, its priority sector target fell from seventy-five per cent to sixty per cent of ANBC, adjusted net bank credit, or the off-balance-sheet equivalent, whichever is higher.
N029: Old and new figures sit side by side in the options. Seventy-five is the old one; sixty is today's.
N029a: Since we are on priority sector: the loan sizes that count were raised, and papers like the amounts. A school building, up to eight crore; it was five. A hospital in a smaller town, twelve crore. An education loan, twenty-five lakh; it was twenty.
N029b: Solar power: ten lakh for one household, thirty-five crore for a company that makes it.
N029c: And a bank that misses its target puts the missing money into a fund with NABARD, the RIDF. Is the D for Development, or for Deployment?
(pause 5 seconds)
N029d: Development. Rural Infrastructure Development Fund. Deployment is the wrong option they plant.
N030: And at least half its loan book must be loans of up to twenty-five lakh per borrower.
N030a: Can a small finance bank become a universal bank? Yes, if it applies. RBI wrote the conditions again on the third of December, twenty twenty-six.
N030b: Five good years as a scheduled bank. Profit in the last two years. In both of them, gross NPA not above three per cent, and net NPA not above one. Its shares are listed.
N030c: And size: a net worth of one thousand crore, and average total assets of fifty thousand crore over the last four quarters.
N031: A payments bank needs one hundred crore of equity, a fifteen per cent capital ratio, and a leverage ratio of at least three per cent. For this bank, that means net worth divided by what it owes to outsiders.
N032: It takes only current and savings deposits, up to two lakh per customer. It cannot lend, and it cannot issue credit cards.
N033: After CRR, at least seventy-five per cent of its deposits go into Government securities of up to one year.
N034: Which of these may a payments bank do: give a gold loan, issue a credit card, or open a savings account?
(pause 4 seconds)
N035: Only the savings account. The other two are lending.
N036: That covers small finance and payments banks. Next, for long-term infrastructure, Parliament set up Nab-fid, the National Bank for Financing Infrastructure and Development, under a twenty twenty-one Act.
N037: It is one of five all-India financial institutions regulated by RBI, alongside EXIM Bank, NABARD, the National Housing Bank, and SIDBI, the Small Industries Development Bank of India. Its authorised capital is one lakh crore.
N038: Does Nab-fid take fixed deposits from the public, like a commercial bank?
(pause 3 seconds)
N039: No. It raises money through bonds and loans from Government, banks and institutions, never deposits from the public.
N040: And for scale, on the first of April twenty twenty, ten public sector banks merged into four, leaving twelve.
[MIND MAP ON SCREEN: node "Bank models → SFB · payments bank · NaBFID"]

**Chapter 3 · Expected loss, unexpected loss, and capital**
N041: Now step back to South Bank's loan book and its risk. Every loan book loses something on average each year, and that average is the expected loss, EL.
N042: Expected loss equals PD, the probability of default, times EAD, the exposure at default, times LGD, the loss given default.
N043: Take a book of two hundred crore, a one per cent chance of default, and forty per cent lost if it defaults.
N044: Two hundred times one per cent is two. Times forty per cent gives zero point eight crore, which is eighty lakh.
N045: Is bank capital kept to absorb expected loss?
(pause 3 seconds)
N046: No. Expected loss is a cost of doing business. Loan pricing and provisions cover it, never capital.
N047: In a bad year, losses spike far above the average. That tail is the unexpected loss, UL, and capital exists to absorb it, up to a chosen confidence level.
N048: Examiners swap the two in statement questions, or say capital covers expected loss. Remember: pricing and provisions cover EL; capital covers UL.
N049: Risk is the spread of losses around EL. Two books with the same EL can need very different capital.
N050: Large corporate loans tied to one business cycle fall together; many small retail loans do not. The corporate book has the wider tail.
N051: Two capital numbers are easy to mix up. Regulatory capital is RBI's floor: nine per cent CRAR, the capital to risk-weighted assets ratio, plus the two and a half per cent capital conservation buffer, eleven and a half in all.
N052: Economic capital is the bank's own estimate of what it needs to absorb unexpected losses across all its material risks. The two are not the same number.
N053: Return on assets, ROA, and return on equity, ROE, ignore this link between risk and capital.
N053a: Both are quick sums. Net profit fifteen crore, total assets fifteen hundred, equity one hundred fifty. What are ROA and ROE?
(pause 8 seconds)
N053b: Fifteen by fifteen hundred is one per cent. Fifteen by one hundred fifty is ten per cent.
N053c: Assets are ten times equity here, so ROE is ten times ROA. That is leverage at work.
N054: That is why banks use RAROC, risk-adjusted return on capital: a return measured against the capital that the risk needs.
N055: Do not mix it with RORAC, return on risk-adjusted capital. RAROC takes expected loss off the return, then divides by economic capital. RORAC divides an ordinary return by risk-adjusted capital. The family name for such measures is RAPM, risk-adjusted performance measurement.
N056: Papers ask the full forms and that difference.
N057: Two statements about RAROC came in several shifts of one exam. It puts every business line on an equal footing, and it matches revenue, cost and risk over one period.
N058: And more than once they asked why RAROC beats ROA, ROE, or return on capital: because it accounts for the risk taken to earn the return.
N059: A quick picture. Corporate earns twelve crore on one hundred crore of capital; retail earns nine crore on fifty. Profit favours corporate; per rupee of capital, retail earns eighteen paise to corporate's twelve.
N060: The full RAROC sums come next class.
[MIND MAP ON SCREEN: node "RAROC → next class"]

**Chapter 4 · Capital that adds up by its square root**
N061: South Bank measures economic capital separately for corporate lending and retail lending. Can it just add the two?
(pause 3 seconds)
N062: Only if both always hit their worst losses together: a correlation, rho, of plus one. Otherwise the total is smaller.
N063: To combine them properly, the bank first uses the same horizon and confidence level for both, then allows for the correlation between them.
N064: Think of it like a right-angled triangle when risks are unrelated: square each capital, add them, add two times rho times the first times the second for the overlap, and take the square root.
N065: Corporate needs sixty crore, retail eighty. With rho plus one, sixty plus eighty: one hundred forty crore.
N066: Now rho zero; the last term drops out. Sixty times sixty, three thousand six hundred. Eighty times eighty, six thousand four hundred.
N067: Add them to get ten thousand. Take the square root: one hundred crore.
N068: One hundred forty minus one hundred: forty crore saved. That is the diversification benefit.
N069: Two slips: forgetting the square root key, and averaging sixty and eighty to get seventy.
N070: Now the two books overlap in the same sectors, and rho rises to zero point five. Profit stays the same.
N071: Two times zero point five times sixty times eighty is four thousand eight hundred. Add that to ten thousand for fourteen thousand eight hundred. Take the square root: one hundred twenty-one point six six crore.
N072: Same profit, yet concentration pushed capital from one hundred to one hundred twenty-one point six six.
N073: And in a stress test, banks often drop the benefit altogether and simply add, because in a crisis correlations jump.
N074: Your turn. Agriculture needs thirty crore, MSME lending, to micro, small and medium enterprises, needs forty crore, with rho zero. What is total capital?
(pause 15 seconds)
N075: Fifty crore. Nine hundred plus sixteen hundred is two thousand five hundred, and its square root is fifty. Twenty crore saved.
N076: In the rules, this sits in Pillar two, the supervisory review: every bank keeps a Board-approved eye-cap, its internal capital adequacy assessment process, reviewed at least once a year. It covers risks beyond Pillar one's minimum capital and allocates capital by each line's risk, not its size.
N077: Quick check. As rho moves towards plus one, does the diversification benefit grow or shrink?
(pause 3 seconds)
N078: It shrinks to nothing, because the losses arrive together.
[MIND MAP ON SCREEN: node "Aggregation → square root"]

**Close**
N079: Now a zonal office with two lending desks, and one figure that has no business being there. Find it.
N079a: Desk A, corporate: exposure five hundred crore, PD two per cent, LGD fifty per cent, economic capital forty-five crore. Desk B, retail: four hundred crore, PD one and a half per cent, LGD forty per cent, capital sixty crore. Plus one hundred crore in Government securities.
N079b: Step one: find total expected loss.
(pause 12 seconds)
N079c: Leave the Government securities out, as their default risk is zero. Desk A: five hundred times two per cent times fifty per cent is five crore. Desk B: four hundred times one and a half per cent times forty per cent is two point four. Total: seven point four crore.
N079d: Step two: pause the video to key in the square root: find total capital at rho zero, and the diversification benefit.
(pause 12 seconds)
N079e: Forty-five squared is two thousand twenty-five; sixty squared is three thousand six hundred. Sum: five thousand six hundred twenty-five; square root: seventy-five crore. One hundred five minus seventy-five gives thirty crore saved.
N079f: Step three: a slowdown lifts rho to zero point five. Pause if you want to key in the square root: how much more capital does the zonal office need?
(pause 15 seconds)
N079g: Two times zero point five times forty-five times sixty is two thousand seven hundred. Add to five thousand six hundred twenty-five for eight thousand three hundred twenty-five; square root: ninety-one point two four crore. That is sixteen point two four crore more.
N079h: Step four: to compare the two desks fairly once capital is allocated, should you use ROA, ROE, or RAROC?
(pause 4 seconds)
N079i: RAROC: each desk's return against the capital its risk needs.
N080: Seven questions before the map: full forms, statements, a which-is-not, and sums with no options.
(pause 3 seconds)
N081: First, a full-form check. Which full form is wrong: RAROC as risk-adjusted return on capital, RORAC as return on risk-adjusted capital, or RAPM as risk-adjusted pricing model?
(pause 5 seconds)
N082: RAPM. It stands for risk-adjusted performance measurement, and you will work it with numbers next class.
N083: Second, three statements about RAROC. One: it treats all business lines on an equal footing. Two: it matches revenue, cost, and risk over a period. Three: a desk with higher RAROC but lower rupee profit can still be the better desk. Which are correct?
(pause 6 seconds)
N084: All three. Return is judged against the capital its risk needs, not by rupee size.
N085: Third. Which is not permitted for a payments bank: demand deposits up to two lakh, seventy-five per cent in short Government securities, or credit cards for salaried customers?
(pause 5 seconds)
N086: The credit cards. A payments bank cannot lend.
N087: Fourth, no options. Exposure fifty crore, PD two per cent, LGD sixty per cent. What is the expected loss, in lakh?
(pause 10 seconds)
N088: Sixty lakh. Fifty times two per cent is one crore; times sixty per cent is zero point six crore, which is sixty lakh.
N089: Fifth, no options. Desk X needs fifty crore of capital, desk Y one hundred twenty, rho zero. What is total capital?
(pause 12 seconds)
N090: One hundred thirty crore. Two thousand five hundred plus fourteen thousand four hundred is sixteen thousand nine hundred; its square root, one hundred thirty. Forty saved.
N091: Sixth. What is a small finance bank's priority sector target today?
(pause 4 seconds)
N092: Sixty per cent of ANBC or the off-balance-sheet equivalent, whichever is higher. Seventy-five was the old figure.
N093: Seventh. A borrower turns NPA mid-year. Does interest keep being booked, and where does a net loss on bond sales go?
(pause 6 seconds)
N094: Booking stops on the NPA. The bond loss is a deduction in schedule fourteen, other income.
N095: Four ideas went up on today's board. Say all four out loud before they light up.
[MIND MAP ON SCREEN: branch with 4 empty boxes]
(pause 5 seconds)
N096: Six levers and sustainable profit; the bank models and their limits; expected loss against unexpected loss; and capital that adds up by its square root.
[MIND MAP ON SCREEN: fill "Six levers · Bank models · EL vs UL · Aggregation"]
N097: Before next class, try this practice sum: desk capitals of thirty and forty crore, with rho zero point five. Find total capital.
N098: And for next class: once capital is allocated to a business line, how do we test whether its profit beats the hurdle?
(pause 4 seconds)
N099: Profit you can repeat, a loss curve with two halves, and capital that adds up by its square root. Next class, every rupee of that capital has to earn a return.
