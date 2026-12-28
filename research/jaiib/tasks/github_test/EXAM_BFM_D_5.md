# EXAM_BFM_D_5: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_D_5.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

You are a student of **CAIIB Bank Financial Management (BFM)**, paper in May 2027 (rules as at 31 December 2026). You know **only** what the classes below say. You have never read anything else on these topics.
Below are first the spoken words of some classes, then questions that students remember from real papers. Some are only a topic ("case on RWA with CCF"): then ask yourself whether you could solve such a question with what the class taught.

**Answer every question from the classes alone.** Do not use what you know yourself, do not search. If the classes do not give it, that is the most useful answer you can write.

One ```csv block, a row for every question in order, first row exactly: `no,answer,class and line,how sure,what was missing`
- `answer`: short, with the figure. For a sum with figures: the result. For a topic: the rule or method in one line.
- `class and line`: such as `B05 N060`. Look it up; the words must really be there.
- `how sure`: `SURE` (the class says it), `HALF` (I had to put pieces together, or only part is taught), `NOT TAUGHT` (no line gives it), `UNREADABLE` (the question itself makes no sense).
- `what was missing`: only for HALF and NOT TAUGHT: what the class should have said, in one line.
Quotation marks round every field with a comma in it.

After the block: the five questions where the class **could mislead** me (its words point to a wrong option, or two classes say different things), with line numbers; and the three topics where I would lose most marks.

## The classes

### Class D06b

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

### Class D07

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

### Class D07b

**Warm-up**
N001: Bengaluru, South Bank's credit desk. Sahana has two fifty-crore loan files open, both promising the exact same ten per cent interest rate, and she wants to know if they are equally good for the bank.
N002: First, a quick warm-up from last class's practice sum: desk capitals of thirty and forty crore, with correlation, rho, of zero point five. Pause if you want to key in the square root: what is total capital?
(pause 8 seconds)
N003: Thirty squared is nine hundred, forty squared is sixteen hundred, and two times zero point five times thirty times forty is twelve hundred. They add to three thousand seven hundred, and its square root is sixty point eight three crore.
N004: And one distinction from last class: RAROC or RORAC, in which is the return adjusted for risk?
(pause 3 seconds)
N005: RAROC, risk-adjusted return on capital: expected loss comes off the return, then it is divided by economic capital. RORAC divides an ordinary return by risk-adjusted capital.

**Opening · Two loans, one rate**
N006: Now back to Sahana's two fifty-crore files: both earn ten per cent, and both carry the same funding and running cost of seven per cent.
N007: Loan A goes to a strong double-A borrower. Loan B goes to a weaker double-B borrower.
N008: Both seem to earn three per cent over cost. Are they equally good for the bank?
(pause 4 seconds)
N009: Keep your answer; chapter two settles it with numbers.

**Chapter 1 · RAROC in three steps**
N010: Every RAROC follows three steps. One, measure the risk, from the spread of possible losses.
N011: Two, allocate economic capital for that risk, at a confidence level and a horizon, say ninety-nine per cent over one year.
N012: Three, measure performance: the risk-adjusted return divided by that capital.
N013: The formula: revenue, minus costs, minus expected loss, all divided by economic capital.
N014: Some books write it shorter: expected profit over risk-adjusted capital. Three crore of expected profit on twenty crore of capital is fifteen per cent.
N015: Both the meaning and the formula of RAROC have been asked.
N016: The hurdle rate is the least return the bank accepts on capital, tied to its cost of equity. Above the hurdle, value is created; below it, value is destroyed.
N017: Sum one. A hundred-crore loan earns eleven point five crore, and costs eight point two crore.
N018: PD, probability of default, is one per cent; LGD, loss given default, is fifty per cent. Economic capital is ten crore, and the hurdle rate is fifteen per cent.
N019: Expected loss first. One hundred times one per cent, times fifty per cent, gives zero point five crore.
N020: Eleven point five minus eight point two minus zero point five: two point eight crore.
N021: Divide by ten, times one hundred: twenty-eight per cent. Above the fifteen per cent hurdle, so the loan is accepted.
N022: Two slips. Leave out expected loss and you get thirty-three per cent. Divide by the loan, not the capital, and you get two point eight.
N023: Two more traps to watch. Check crore against lakh before dividing. And ignore planted figures like the bank's CRAR, its capital to risk-weighted assets ratio, or its total assets: RAROC uses only the capital allocated to this risk.
N024: Quick check. A bank lifts its ROE, return on equity, by cutting equity and borrowing more. Is its risk-adjusted performance better?
(pause 3 seconds)
N025: No. Leverage lifts ROE without charging for the extra risk. RAROC charges for it through capital.
[MIND MAP ON SCREEN: node "RAROC → 3 steps, hurdle"]

**Chapter 2 · Same rate, different return, and the right price**
N026: Back to Sahana's loans. Revenue, five crore each; cost, three and a half crore each. The hurdle is sixteen per cent.
N027: Loan A: expected loss zero point one crore, economic capital four crore. Loan B: expected loss zero point four, capital eight.
N028: Loan A. Five minus three point five minus zero point one: one point four. Over four: thirty-five per cent.
N029: Your turn: Loan B has revenue five crore, cost three and a half, expected loss zero point four, and capital eight crore. What is Loan B's RAROC?
(pause 15 seconds)
N030: Five minus three point five minus zero point four: one point one. Over eight: thirteen point seven five per cent. Below the sixteen per cent hurdle.
N031: So the same ten per cent hides thirty-five against thirteen point seven five. The riskier loan has more expected loss on top and needs more capital below.
N032: To set the right rate for Loan B, add four parts: funding cost, running cost, expected loss, and a charge for the capital it ties up.
N033: Loan B's capital is eight crore on fifty: sixteen per cent of the loan. Times the sixteen per cent hurdle: two point five six per cent.
N034: Expected loss is zero point four on fifty, which is zero point eight per cent. Add the seven per cent funding and running cost we started with, plus zero point eight, plus two point five six: ten point three six per cent.
N035: At ten per cent, Loan B is underpriced by thirty-six basis points.
N036: RBI's lending-rate rules say the same in their own words: the credit risk premium must reflect the borrower's rating and expected loss.
[MIND MAP ON SCREEN: node "Risk-based price"]

**Chapter 3 · Two desks, equal profit**
N037: Mr. Venkat has two treasury desks. Each made six crore this year. Did they perform equally?
(pause 3 seconds)
N038: Not until we see the risk. Risk-adjusted performance measurement, RAPM, divides profit by the risk capital each desk needs.
N039: On a trading desk, risk capital equals the position, times the volatility of its returns, which measures how widely returns swing, times zed, the confidence multiplier from the normal curve.
N040: zed is one point six four five at ninety-five per cent, and two point three three at ninety-nine. Keep both in memory in case a question gives only the confidence level.
N041: The foreign exchange desk: a two-hundred-crore book, six per cent volatility, ninety-nine per cent confidence.
N042: Two hundred times six per cent is twelve crore. Multiply by two point three three to get twenty-seven point nine six crore of risk capital.
N043: Six divided by twenty-seven point nine six, times one hundred, gives twenty-one point four six per cent.
N044: Your turn: the bond desk has a one-hundred-fifty-crore position, twelve per cent volatility, the same six crore profit, and ninety-nine per cent confidence. Pause if you want to key it in: what is its RAPM?
(pause 15 seconds)
N045: One hundred fifty times twelve per cent: eighteen. Times two point three three: forty-one point nine four. Six over that: fourteen point three one per cent.
N046: Skip zed and the bond desk shows thirty-three point three three per cent, two point three three times too high.
N047: Same rupee profit, but the foreign exchange desk earned more per rupee of risk capital.
N048: Quick check. A desk's volatility doubles while profit and position stay the same. What happens to its RAPM?
(pause 3 seconds)
N049: Halves. Risk capital doubles below the line.
[MIND MAP ON SCREEN: node "RAPM → z × σ × exposure"]

**Chapter 4 · EVA: value after every cost**
N050: RAROC is a per cent. Economic value added, EVA, is a rupee figure: profit after tax, minus capital times the cost of capital.
N051: The cost of capital multiplies the capital, never the profit. Profit sixty crore, capital twenty, cost ten per cent: EVA is sixty minus two, fifty-eight crore.
N052: Short EVA numericals like this one keep coming.
N053: To see where the cost of capital comes from, here are two quick refreshers. First, the cost of equity by CAPM, the capital asset pricing model.
N054: Cost of equity equals the risk-free rate, plus beta, which measures how sharply the stock moves with the market, times the market return minus the risk-free rate.
N055: RBI's lending-rate directions themselves name CAPM as a way for a bank to set its cost of equity.
N056: Second, the weighted average cost of capital, WACC, blends equity and debt, with debt taken after tax because debt interest saves tax while equity returns do not.
N057: A bank with one thousand crore of capital. Risk-free seven per cent, market thirteen, beta one point two five.
N058: Thirteen minus seven: six. Times one point two five: seven point five. Plus seven: cost of equity fourteen point five per cent.
N059: Equity forty per cent, debt sixty, debt cost eight per cent before tax, tax twenty-five per cent. Eight times zero point seven five: six per cent after tax.
N060: Zero point four times fourteen point five is five point eight. Zero point six times six is three point six. Add them for WACC: nine point four per cent.
N061: Your turn. Operating profit after tax, before interest, is eighty-five crore on that thousand crore at nine point four per cent WACC. What is EVA?
(pause 15 seconds)
N062: One thousand times nine point four per cent: ninety-four crore charge. Eighty-five minus ninety-four: minus nine crore.
N063: Eighty-five crore of profit, yet nine crore of value destroyed. Accounting profit charges only for debt; EVA charges for equity too.
N064: Match the pieces so you never double-count the cost of debt. With the weighted cost of all capital, use profit before interest. If the profit given is already after interest, charge only the equity, at its cost.
N065: Before our case study, one quick contrast exams like: earnings at risk is this year's possible rupee loss in NII, net interest income, from rate moves, whereas RAROC is return on economic capital, in per cent.
N066: Quick check. A loan's RAROC exactly equals its hurdle. What is its EVA?
(pause 3 seconds)
N067: Zero, when EVA is charged on that loan's capital at the hurdle rate: the return just covers the capital charge.
[MIND MAP ON SCREEN: node "EVA → profit − capital × cost"]

**Close**
N068: Now everything in one case: CAPM, WACC, EVA and RAROC, for South Bank's corporate desk.
N068a: Capital eight hundred crore, half equity, half debt. The bank's CRAR is twelve per cent. The desk's operating profit after tax, before interest, is eighty-six crore.
N068b: Risk-free six per cent, market twelve, beta one point two. Debt costs ten per cent before tax; tax is thirty per cent.
N068c: Step one: find the cost of equity.
(pause 6 seconds)
N068d: Twelve minus six is six. Times one point two is seven point two. Plus six gives thirteen point two per cent. The twelve per cent CRAR plays no part.
N068e: Step two: find debt cost after tax, and the WACC.
(pause 8 seconds)
N068f: Ten times zero point seven is seven per cent. Half of thirteen point two is six point six; half of seven is three point five. WACC is ten point one per cent.
N068g: Step three: find the desk's EVA.
(pause 6 seconds)
N068h: Eight hundred times ten point one per cent: eighty point eight crore. Eighty-six minus eighty point eight: plus five point two crore. Value created.
N068i: Step four: a new loan of one hundred twenty crore earns thirteen point two crore and costs nine point six. PD is one and a half per cent, LGD forty per cent, capital fifteen crore, and the hurdle is the thirteen point two per cent cost of equity. Pause if you want to key it in: should South Bank accept?
(pause 12 seconds)
N068j: Expected loss: one hundred twenty times one and a half per cent, times forty per cent, is zero point seven two crore. Thirteen point two minus nine point six minus zero point seven two is two point eight eight crore.
N068k: Over fifteen: nineteen point two per cent, six points above the hurdle. Accept.
N069: Seven to close: sums with no options, a which-is-not, and statements to judge.
(pause 3 seconds)
N070: First, no options. Profit after tax one hundred forty crore, capital two hundred fifty, cost of capital twelve per cent. What is EVA?
(pause 6 seconds)
N071: One hundred ten crore. The charge is two hundred fifty times twelve per cent, thirty.
N072: Second, no options. An eighty-crore loan earns nine point two crore, costs six point four. PD two per cent, LGD fifty, capital eight crore. What is RAROC?
(pause 8 seconds)
N073: Twenty-five per cent. Expected loss is zero point eight crore, leaving a net return of two crore, and two divided by eight is twenty-five per cent.
N074: Third, four statements. One: RAROC takes off expected loss. Two: RAROC divides by allocated capital. Three: more leverage improves RAROC just as it improves ROE. Four: RAROC below the hurdle destroys value. Which one is not true?
(pause 6 seconds)
N075: The third. Leverage flatters ROE; RAROC charges for the risk.
N076: Fourth, three statements about EVA. One: it is a rupee figure. Two: positive profit means positive EVA. Three: it charges for both debt and equity. Which are correct?
(pause 6 seconds)
N077: One and three. Accounting profit can be positive while EVA is negative.
N078: Fifth, no options. Funding cost six point five per cent, running cost one point one, expected loss zero point six, capital twelve per cent of the loan, hurdle fifteen. What is the minimum loan rate?
(pause 8 seconds)
N079: Ten per cent. The capital charge is twelve times fifteen over one hundred, one point eight.
N080: Sixth. An equity desk has a one-hundred-crore position, eight per cent volatility, profit of four point nine five crore, and zed of one point six five. Pause if you want to key it in: what is RAPM?
(pause 8 seconds)
N081: Thirty-seven and a half per cent. Risk capital, thirteen point two crore; four point nine five over that.
N082: Seventh. Risk-free six and a half per cent, market eleven and a half, beta one point four. Equity thirty per cent, debt seventy at nine per cent, tax thirty. Pause if you want to work through both steps: what is WACC?
(pause 10 seconds)
N083: Eight point four six per cent. Cost of equity comes to thirteen point five per cent, debt after tax is six point three per cent, and weighting thirty-seventy gives four point zero five plus four point four one.
N084: Three tools came out of today's class. Name each one, and what it measures, before I do.
[MIND MAP ON SCREEN: branch with 3 empty boxes]
(pause 5 seconds)
N085: RAROC: three steps, expected loss off the top, capital below, judged against the hurdle, plus the minimum rate a risky loan needs. RAPM: profit over zed-scaled risk capital. And EVA: profit minus capital times its cost.
[MIND MAP ON SCREEN: fill "RAROC · RAPM · EVA"]
N086: Return against risk, a fair price, and value after every cost: that completes Module D. The revision class puts the whole map in one place.

## The questions
2275. (D06b) Which balance-sheet tactic is inappropriate for lowering a bank's liability sensitivity?
177. (D07) Full form / distinction between RORAC and RAROC
368. (D07) NIM, Classification of Assets, RAROC/ROE/ROA, Escrow A/C agency services
768. (D07) Theory question on Risk-Adjusted Return on Capital (RAROC).
1273. (D07) Which is the best method to assess business investment profitability while accounting for risk?
1367. (D07) Which performance metric is superior for evaluating profitability across bank business lines because it accounts for allocated risk capital?
1460. (D07) Which statements regarding Risk-Adjusted Return on Capital (RAROC) are correct (evaluates all business streams on equal footing; matches revenues, costs, and risk over a defined period)?
1502. (D07) Which method is best for assessing profitability of an investment/business while accounting for risk?
1578. (D07) What is the full form of RORAC / RAROC?
2008. (D07) Multi-statement question on RAROC (evaluates all business streams on equal footing; matches revenue, cost, and risk over a defined period)
2014. (D07) Which performance ratio is superior to Return on Capital (ROC)?
2129. (D07) Question on RAROC
2179. (D07) Why is RAROC considered a better performance metric than ROE or ROA?
2215. (D07) Which metric is best for making risk-adjusted investment decisions?
166. (D07b) Meaning and formula of RAROC
275. (D07b) Economic Value Added (EVA)
526. (D07b) Short one-liner numericals on Economic Value Added (EVA).
568. (D07b) Question on Economic Value Added (EVA).
1458. (D07b) Calculate Economic Value Added (EVA) if a company's profit is Rs 100 crore, capital is Rs 10 crore, and cost of capital is 10%. [figures: Profit = Rs 100 cr; Capital = Rs 10 cr; Cost of capital = 10%]
1533. (D07b) Calculate Economic Value Added (EVA) given company profit of Rs 100 crore, capital of Rs 10 crore, and cost of capital of 10%. [figures: Profit = Rs 100 cr; Capital = Rs 10 cr; Cost of capital = 10%]
