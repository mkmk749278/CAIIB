# EXAM_BFM_B_6: past questions from the classes alone

Save your answer as `research/jaiib/tasks/github_test/answers/EXAM_BFM_B_6.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### Class B06

**Warm-up**
N001: A corporate customer sits across your credit desk with three facilities in one file: a term loan, a letter of credit, and a bank guarantee. By the end of this class, you will be able to look at that file and tell your branch head how much of the bank's capital that customer uses.
N002: First, let us close last class's homework. A loan of one hundred crore, with the bank holding eleven and a half percent capital against its risk-weighted amount. At a hundred percent risk weight, how much capital is needed, and how much at fifty percent?
(pause 10 seconds)
N003: At a hundred percent, the risk-weighted amount is the full one hundred crore, so capital is eleven and a half crore. At fifty percent, the risk-weighted amount drops to fifty crore, and capital is five point seven five crore. Same loan, half the capital.
N004: So the risk weight decides how much capital a loan eats. Today we trace where those weights come from using one customer file, Godavari Steels: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. Note those three figures; we'll work out their capital together at the end.

**Chapter 1 · Who is the borrower?**
N005: The starting rule is simple. Risk-weighted assets, RWA, equal the exposure times its risk weight. And that weight depends first on who the borrower is.
N005a: That works straight away for a loan. A guarantee is not a loan yet, so first we turn it into a loan-like amount. That is chapter three.
N006: India uses the standardised approach for credit risk. That means RBI prescribes the risk weights, mostly from the borrower's external credit rating given by an approved agency.
N007: Start with the safest borrower on the books, the Government of India. Loans to the Centre, its bonds, and anything it guarantees carry zero percent. The same zero percent applies to RBI.
N008: Now State Governments. Loans to a State Government and State Government securities carry zero percent. A loan that a State Government only guarantees carries twenty percent. Take a second: why is the State guarantee weighted higher than the State's own debt?
(pause 4 seconds)
N009: Because a guarantee has to be invoked and honoured, and that takes time and brings legal and settlement risk. So RBI puts a State guarantee one notch above the State's own borrowing.
N010: Two more from the guarantee family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, CGTMSE, which backs small business loans, carries zero percent on the portion it guarantees. The Export Credit Guarantee Corporation, ECGC, the export credit insurer, carries twenty percent.
N010a: And foreign governments? Here the rating counts. Triple A down to double A is zero percent. Single A is twenty, triple B is fifty, double B and single B are one hundred, and anything below single B is one hundred and fifty. Unrated is one hundred. So India's own Government bonds need no rating, but a foreign government's bonds do.
N010b: One surprise in this family. The World Bank, the Asian Development Bank and the IMF look as safe as anything, so many officers write zero. RBI's text says twenty percent.
N011: Now loans to other banks, and here is a quiet surprise. A loan to another Indian bank is not weighted by its credit rating. It is weighted by that bank's own capital position. A scheduled Indian bank meeting its minimum common equity and its full conservation buffer gets twenty percent; weaker capital means a higher weight. A foreign bank goes by its rating, and an unrated foreign bank takes fifty percent.
N012: Now companies, the biggest slice of most loan books. Hear the long-term rating ladder in two clean halves. The safer half: triple A is twenty percent, double A is thirty, single A is fifty. The heavier half: triple B is one hundred, double B and below is one hundred and fifty, and unrated is one hundred.
N013: Look closely at that last pair. A company rated double B gets one hundred and fifty percent, worse than an unrated company at one hundred. At first glance that looks as if staying unrated pays off, so RBI closes that door for big borrowers. An unrated company borrowing more than two hundred crore from the banking system gets one hundred and fifty percent. And a company that was rated earlier and dropped its rating, if its exposure is above one hundred crore, also gets one hundred and fifty percent.
N014: Two quick tie-break rules on ratings. A plus or a minus does not change the long-term grade: A plus and A minus are both single A, fifty percent. If two agencies give different ratings, take the higher risk weight; if three or more, take the second lowest risk weight.
N014a: For short-term facilities of one year or less, you do not have to learn new numbers: the short-term ladder uses the exact same five weights, twenty, thirty, fifty, one hundred, and one hundred and fifty, mapped to A one plus, A one, A two, A three, and below A three. One exam favourite: cash credit always uses the long-term rating, even though it is renewed every year.
N015: Try one on your calculator, and run the keys once on your own; I can wait if you pause. A loan of two hundred crore to a company rated double A. Work out its risk-weighted assets, and the capital needed at the nine percent minimum. This kind of sum, turning a top-rated corporate loan into capital, appeared in June twenty twenty-six.
(pause 12 seconds)
N016: Check your figure. Double A carries thirty percent, so two hundred times zero point three gives sixty crore of risk-weighted assets. Then sixty times nine percent, zero point zero nine, gives five point four crore of capital.
N016a: One more use of the same calculator. Papers like to say that risk-weighted assets grow by a fixed percentage every year, and ask for the figure after three years. Let's take sixty thousand crore today, growing twenty percent a year. What will it be after three years?
(pause 10 seconds)
N016b: Multiply by one point two, three times. Seventy-two thousand, then eighty-six thousand four hundred, then one lakh three thousand six hundred and eighty crore.
N016c: The quick wrong answer is twenty times three, sixty percent, which gives ninety-six thousand. It forgets that the second year grows on the first year's growth.
N017: Non-banking financial companies, NBFCs, follow the same corporate rating table today. In November twenty twenty-three RBI had added twenty-five percentage points to their weights, and from April twenty twenty-five that add-on was rolled back. So any exam option still using the old extra twenty-five points is out of date.
N018: Now look at which rating agencies count. RBI accredits seven Indian agencies: Acuité, Brickwork, CARE, CRISIL, ICRA, India Ratings, and INFOMERICS. And four international agencies: CareEdge Global, Fitch, Moody's, and Standard and Poor's.
N019: Notice what they are accredited for: capital adequacy, meaning their ratings determine the bank's risk weights.
N020: In July twenty twenty-four, the paper asked which agency was not an Indian one, hiding Standard and Poor's among CRISIL, CARE, and ICRA.
N020b: And one older paper asked which Indian agency RBI does not accept. The answer then was Brickwork. That was only for a time. Today it is back on the list.
N021: Quick check before we move on. An unrated company owes the banking system two hundred and fifty crore. What is its risk weight?
(pause 4 seconds)
N022: One hundred and fifty percent, because its banking-system exposure crosses two hundred crore. If you said one hundred, remember that two-hundred-crore cap for unrated borrowers. Next, a loan to a scheduled Indian bank holding its full conservation buffer: what weight?
(pause 4 seconds)
N023: Twenty percent, set by that bank's own capital rather than a rating. So far: Centre zero, State guarantee twenty, Indian banks by capital, big unrated firms one hundred and fifty.
[MIND MAP ON SCREEN: lesson-map node 1 "by borrower: Govt 0 · State-guaranteed 20 · banks by capital · companies by rating · unrated big 150"]
(pause 1 seconds)

**Chapter 2 · What kind of loan is it?**
N024: Now we move from big institutions to individuals and small firms, where the type of loan matters more than an external rating.
(pause 3 seconds)
N026: Start with regulatory retail, which carries seventy-five percent. A loan qualifies only if it passes four tests. First, the borrower is an individual or a small business with average turnover below fifty crore. Second, it is an ordinary product like a term loan, overdraft, or lease. Third, no single borrower exceeds zero point two percent of the bank's retail book. Fourth, no borrower owes more than seven and a half crore.
N027: Personal loans are kept out of regulatory retail. Since November twenty twenty-three, consumer credit including personal loans carries one hundred and twenty-five percent, and credit card dues carry one hundred and fifty percent. Housing, education, and vehicle loans sit outside that consumer-credit hike. A personal loan against gold is included, though only on the portion the gold does not cover after its haircut, meaning its safety markdown.
N028: Next, housing loans to individuals. Two things decide the weight: the size of the loan, and the loan-to-value ratio, LTV, which is simply the share of the house's value that the loan funds.
N029: Take the housing loans by size. Up to thirty lakh: LTV up to eighty gets thirty-five percent, and above eighty up to ninety gets fifty. Above thirty and up to seventy-five lakh: LTV can never go above eighty, and the weight is thirty-five percent. Above seventy-five lakh: LTV can go only up to seventy-five, and the weight is fifty percent.
N029a: One date rule to keep clear. Housing loans sanctioned between October twenty twenty and March twenty twenty-three took thirty-five or fifty percent by LTV alone, regardless of loan size, and they keep that weight. A fresh loan sanctioned today follows the size table we just walked through.
N030: Try one number. A housing loan of sixty lakh with an LTV of seventy-eight percent. What is its risk weight, and what is its risk-weighted amount?
(pause 10 seconds)
N031: Sixty lakh falls in the thirty-to-seventy-five lakh band, and seventy-eight percent is within eighty, so the weight is thirty-five percent. Sixty times zero point three five gives twenty-one lakh of risk-weighted assets.
N032: Now two property cousins. Commercial real estate, CRE, meaning property built or held for rent or resale profit, carries one hundred percent. Commercial real estate for residential housing projects carries seventy-five percent. A person's third house onward is also treated as commercial real estate. And since October twenty twenty-six, loans to real estate investment trusts, REITs, pooled trusts that own income-earning property, count as CRE at one hundred percent.
N033: Next, loans that have already turned bad, non-performing assets, or NPAs. Here the risk weight depends on how much specific provision the bank has already set aside, applied to the unsecured portion net of provisions. Provisions below twenty percent of the NPA: one hundred and fifty percent weight. At least twenty percent provided: one hundred percent. At least fifty percent provided: fifty percent.
N034: It can feel backwards that a bad loan needs less capital once it is provided for. The reason is simple: the expected loss is already absorbed inside the provision, so what remains on the net balance is a smaller, better-covered risk.
N035: Walk through an example. An unsecured NPA of ten crore with three crore provided. Three out of ten is thirty percent, which is at least twenty, so the weight is one hundred percent. The net balance is seven crore, and seven times one hundred percent gives seven crore of risk-weighted assets.
N035a: Home loans that turn bad are treated more gently, because the house still stands behind them. One hundred percent at first, seventy-five once provisions reach twenty percent, and fifty once they reach half.
N036: Four smaller lines you will meet on the sheet. Alternative investment funds, privately pooled funds, carry one hundred and fifty percent. Capital market exposure, such as loans against shares or equity investments, carries one hundred and twenty-five percent, or the rating's weight if higher. Staff loans backed by retirement benefits or a house mortgage carry twenty percent, while other staff loans carry seventy-five. Anything else on the books takes one hundred percent.
N037: Two from this part. First, an unsecured NPA with fifty-five percent already provided: what risk weight?
(pause 4 seconds)
N038: Fifty percent, because provisions have crossed fifty percent. Second, a working-capital loan of two crore to a small shop with twelve crore turnover, inside a well-spread retail book: what weight?
(pause 5 seconds)
N039: Seventy-five percent, regulatory retail: small business under fifty crore turnover, ordinary product, well under seven and a half crore. Notice how the weights climb: retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty. And an NPA's weight drops as provisions rise.
[MIND MAP ON SCREEN: lesson-map node 2 "by loan type: retail 75 · personal 125 · cards 150 · housing by size and L-T-V · C-R-E 100 · N-P-A by provision"]
(pause 1 seconds)

**Chapter 3 · Items that never touch the balance sheet**
N040: Now step off the balance sheet, back to Godavari Steels' other two papers: a letter of credit and a bank guarantee.
(pause 3 seconds)
N041: No money has left the bank yet on either paper. Does that mean there is no risk to the bank's capital?
(pause 4 seconds)
N042: There is real risk, because if the customer defaults, the bank has to pay. Yet not every promise is equally likely to turn into a funded loan. So RBI uses a two-step funnel: first multiply the promise by a credit conversion factor, CCF, to turn it into a loan-like amount, and then apply the borrower's risk weight.
N043: Write the formula cleanly: RWA equals amount, times CCF, times risk weight. Two multipliers. The most common slip in the exam is skipping the conversion factor and weighting the full face amount.
N044: Walk down the three conversion factors. First, one hundred percent for anything that acts like a loan in disguise: a financial guarantee backing someone's borrowing, an acceptance where the bank signs to pay a bill on its due date, a deferred payment guarantee covering instalments for equipment bought on credit, or a guarantee for tax or customs dues.
N045: Second, fifty percent for guarantees tied to completing a job: performance guarantees, bid bonds, earnest money for a tender, retention money held back until a contract finishes, and warranties.
N046: Third, twenty percent for a short-term self-liquidating trade letter of credit backed by goods being shipped.
N047: The trade letter of credit sits that low because the shipped goods themselves stand behind it, and it normally settles within weeks once the trade documents arrive.
N048: Now look at the unused part of a sanctioned limit. Suppose a customer has a cash credit limit of fifty crore and has drawn thirty-five crore. The thirty-five is a funded loan already, and now we have to weigh the fifteen crore not yet drawn.
(pause 3 seconds)
N049: Because the borrower can draw that unused limit any day, it carries a conversion factor. Commitments up to one year take twenty percent; over one year take fifty percent. A limit the bank can cancel unconditionally at any time without notice takes zero percent. One sharp exception: for a large borrower with working-capital limits of one hundred and fifty crore or more from the banking system, the undrawn cash credit carries twenty percent anyway, cancellable or not.
N050: Apply that to our fifty-crore cash credit. Cash credit is reviewed every year, so the undrawn fifteen crore takes twenty percent, zero point two, giving three crore of credit equivalent. If the borrower is rated single A at fifty percent, three times zero point five gives one and a half crore of risk-weighted assets.
N051: Your turn on the calculator. A performance guarantee of forty crore for an unrated company. Work out its risk-weighted assets.
(pause 10 seconds)
N052: Performance guarantee means a fifty percent conversion factor, so forty times zero point five is twenty crore. An unrated company takes one hundred percent weight, so twenty times one gives twenty crore of risk-weighted assets. If you got forty crore, check that you did not skip the conversion step.
N053: One update from July twenty twenty-six. When a bank issues an irrevocable payment commitment, which is a binding promise to a stock exchange's clearing house that the bank will pay for a client's share trades come what may, that counts as a financial guarantee with a hundred percent factor, and capital is held only on the capital-market portion at one hundred and twenty-five percent.
N054: And over-the-counter derivatives, such as forward contracts, use the current exposure method: today's positive market value plus an add-on for how much the value could move. The exam rarely goes past that name and those two parts.
N055: Quick check on the funnel. What is the conversion factor for a short-term trade letter of credit?
(pause 4 seconds)
N056: Twenty percent. And for an undrawn limit the bank can cancel any time, for a small borrower?
(pause 4 seconds)
N057: Zero percent. Anything off the books is multiplied twice, first by its conversion factor and then by the borrower's weight. Financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty.
[MIND MAP ON SCREEN: lesson-map node 3 "off-balance: amount × C-C-F × RW · 100 financial · 50 performance, bid · 20 trade L-C · undrawn 20 / 50 / 0"]
(pause 1 seconds)

**Chapter 4 · Collateral and guarantees that cut the weight**
N058: Notice one pair the exam keeps testing: financial guarantee at one hundred percent, versus performance guarantee and bid bond at fifty percent.
(pause 3 seconds)
N060: A bid bond's conversion factor was asked in December twenty twenty-five and again in June twenty twenty-six. A guarantee for money is one hundred; a guarantee for a job is fifty.
N061: Now the fourth piece: security. Banks hold collateral on many loans, and under RBI rules only certain approved collateral cuts capital, and only after a haircut, which is a safety markdown in case the security's price falls before the bank can sell it.
N062: RBI calls this credit risk mitigation, and Indian banks must use the comprehensive approach. It always works account by account, never across a whole portfolio at once.
N063: Start with what counts as eligible financial collateral. Cash and the bank's own fixed deposits. Gold. Central and State Government securities. Kisan Vikas Patra and National Savings Certificates, once any lock-in period is over. The surrender value of a life insurance policy. Rated bonds of at least triple B minus. And mutual fund units with a daily net asset value, NAV, that invest only in these eligible assets.
N064: Now note what does not count for capital relief: land, buildings, machinery, and inventory stock. They still protect recovery in the branch, of course, yet they do not reduce credit risk capital. Equity shares are not on RBI's eligible list either.
N065: One more test on eligibility. A company pledges its own bonds as security for its own loan. Does that collateral count?
(pause 4 seconds)
N066: No. If the company defaults, its own bonds lose value at the exact same moment. Any collateral whose value moves with the borrower's own credit health is ineligible.
N067: Now the full formula, in plain words. What we want is the loan amount left open after the security, and Basel calls it E star. Start with the loan. If the loan itself has a haircut, add it. Then take the security, and cut it down: first by its own haircut, then by the currency haircut, if there is one. Loan, minus the cut-down security. If the answer is below zero, take zero.
N068: Unpack the three haircuts simply. On an ordinary loan, the exposure haircut is zero, because a loan is not re-priced in the market every day like a traded bond. The collateral haircut cushions a drop in the security's price. And the currency haircut is eight percent whenever the loan and the collateral are in different currencies.
N069: How big is each haircut? Watch the table fill, one row at a time. Two flat ones first. Cash and the bank's own deposits lose nothing. Gold loses fifteen percent. Bonds are different, because a longer bond can fall more. So they get three maturity bands: up to one year, one to five years, and above five years. Now the Government securities row. Half a percent, then two percent, then four percent.
N069a: Corporate bonds use the same three bands, and you can build their rows from the Government one. For triple A and double A, just double it: one, four, and eight percent. For single A down to triple B, it is two, six, and twelve percent.
N069b: National Savings Certificates, Kisan Vikas Patras and the surrender value of a life policy lose nothing either, just like cash and the bank's own deposits.
N070: Put this on your calculator. A loan of one hundred crore to a triple B company, secured by Government securities worth sixty crore with three years left. Find the exposure after mitigation and the risk-weighted assets. Stop the video here if you'd like to press the keys yourself.
(pause 12 seconds)
N071: Three years sits in the one-to-five year band, so the Government security haircut is two percent. Sixty times zero point zero two is one point two crore, leaving fifty-eight point eight crore of usable collateral. One hundred minus fifty-eight point eight leaves forty-one point two crore. Triple B carries one hundred percent weight, so risk-weighted assets drop from one hundred crore down to forty-one point two crore.
N072: Now change just one detail: the sixty-crore collateral is a top-rated US dollar bond with three years left. Its own haircut is four percent, and because the loan is in rupees and the bond is in dollars, add the eight percent currency haircut for twelve percent in all. Sixty times zero point one two is seven point two, leaving fifty-two point eight crore. One hundred minus fifty-two point eight gives forty-seven point two crore of risk-weighted assets, six crore higher than with the rupee Government security. That eight percent currency haircut was tested in December twenty twenty-three and July twenty twenty-four.
N073: When a single loan has two kinds of collateral, trim each one by its own haircut and add them together. Say a fifty-crore loan to a single A company is backed by our own fixed deposit of ten crore and gold of twenty crore. The deposit has zero haircut, keeping the full ten crore. Twenty crore of gold loses fifteen percent, which is three crore, leaving seventeen crore. Ten plus seventeen is twenty-seven crore of cover, leaving twenty-three crore uncovered. At single A's fifty percent weight, half of twenty-three is eleven and a half crore of risk-weighted assets.
N074: Now guarantees as mitigation. A guarantee works by substitution: you swap the borrower's weight for the guarantor's weight on the guaranteed slice, while the uncovered slice keeps the borrower's weight. Naturally, that helps only when the guarantor carries a lower weight than the borrower.
N075: Try a substitution sum. A fifty-crore loan to a double B company, which carries one hundred and fifty percent weight, with thirty crore guaranteed by a State Government. What are the risk-weighted assets?
(pause 12 seconds)
N076: Split the loan into two slices. The guaranteed thirty crore takes the State Government guarantee weight of twenty percent: thirty times zero point two is six crore. The uncovered twenty crore keeps double B's one hundred and fifty percent: twenty times one point five is thirty crore. Six plus thirty equals thirty-six crore, down from seventy-five crore without the guarantee.
N077: Two guarantee rules the exam checks often: the guarantee must be direct, explicit, irrevocable, and unconditional, and once the loan becomes an NPA, the guarantee stops counting as mitigation. Remember what each one does: collateral cuts the exposure after its haircut, with eight percent more off for a currency mismatch; a guarantee swaps the borrower's weight for the guarantor's.
N078: One last thing. What if the protection, a guarantee or a bond, ends before the loan does? This is called a maturity mismatch. First, two cases where the protection does not count at all: its original maturity was under one year, or it has three months or less left today.
N078a: In every other case, it counts in part. If it is a bond, take its haircut first. Then three steps. Step one, take the years left on the protection, and take away zero point two five, which is three months. Step two, do the same with the years left on the loan, but never count the loan as more than five years. Step three, divide the first by the second, and multiply by the amount of the protection. That is what you may use.
N079: Run one quick number on your calculator: a forty-crore guarantee with two years left, covering a loan with four years left. Shave zero point two five off both: two becomes one point seven five, and four becomes three point seven five. Multiply forty by one point seven five to get seventy, then divide seventy by three point seven five: about eighteen point six seven crore of protection counts.
N080: Two recent changes from RBI. Under the Emergency Credit Line Guarantee Scheme, ECLGS, version five, from June twenty twenty-six, the risk weight is zero percent on seventy-five percent of the guaranteed portion. And a clearing-member bank's trade exposure to a qualifying central counterparty, a regulated clearing house that stands in the middle of market trades so neither party faces the other directly, carries two percent.
N081: And one quick future footnote to park in the margin and keep strictly separate from today's exam numbers. RBI has issued a revised standardised approach taking effect from April twenty twenty-seven: double A moves to twenty percent, triple B to seventy-five, and housing moves to LTV bands from twenty to forty percent.
N081a: Under that same April twenty twenty-seven framework, most undrawn commitments move to forty percent, starting at thirty for one-year limits in the first three years, and the gold haircut rises to twenty percent. So which table do you use in the May or June twenty twenty-seven exam? That exam goes by the rules as they stood on the thirty-first of December twenty twenty-six. Do your sums with today's table, and know the new one as a change that begins in April.
N082: Quick eligibility check before our full branch case. Can equity shares reduce a loan's capital charge under RBI's rules?
(pause 4 seconds)
N083: No, equity shares are not on RBI's eligible collateral list. Borrower, off-balance-sheet item, security: we have everything we need, so let us bring back Godavari Steels.
(pause 3 seconds)

**A branch case**
N085: Here is the full Godavari Steels file from the start of class. The company is rated single A, fifty percent weight. It has a term loan of one hundred crore backed by our own fixed deposit of thirty crore under lien, a short-term trade letter of credit of fifty crore, and a financial guarantee of twenty crore. Let us work it in three steps.
(pause 1 seconds)
N086: Step one: work out the term loan's risk-weighted assets after the thirty-crore fixed deposit.
(pause 10 seconds)
N087: Our own rupee fixed deposit has zero haircut and zero currency mismatch. So one hundred minus thirty leaves seventy crore of net exposure. Multiply seventy by single A's fifty percent, zero point five, and you get thirty-five crore.
N088: Step two: calculate the risk-weighted assets for the fifty-crore trade letter of credit and the twenty-crore financial guarantee.
(pause 12 seconds)
N089: For the trade letter of credit, fifty times a twenty percent factor, zero point two, gives ten crore, and ten times fifty percent gives five crore. For the financial guarantee, twenty times a hundred percent factor gives twenty crore, and twenty times fifty percent gives ten crore.
N090: Step three: add all three to get Godavari Steels' total risk-weighted assets, then calculate the capital needed at nine percent and at eleven and a half percent with the buffer. Give the keys a go yourself before I go on.
(pause 12 seconds)
N091: Thirty-five plus five plus ten equals fifty crore of total risk-weighted assets. At nine percent, fifty times zero point zero nine is four and a half crore. At eleven and a half percent, fifty times zero point one one five is five point seven five crore. That is the exact capital Godavari Steels uses.
N092: There were two traps in that one: giving the trade letter of credit a hundred percent factor as if it were a financial guarantee, and deducting a haircut on the bank's own rupee deposit.

**Past-exam round**
N093: Now for a ten-question exam round built in the style of recent papers. Keep a rough tally as we go. Question one: a company has three external ratings, double A, single A, and triple B. What is its risk weight?
(pause 8 seconds)
N094: Fifty percent. The three weights are thirty, fifty, and one hundred, and with three ratings you take the second lowest. Next, question two: for what purpose has RBI accredited external credit rating agencies?
(pause 6 seconds)
N095: For capital adequacy, so their ratings determine risk weights. Next, question three: what is the credit conversion factor for a deferred payment guarantee?
(pause 6 seconds)
N096: One hundred percent, because it acts as a financial guarantee. Next, question four: a housing loan of twenty-five lakh with an LTV of eighty-five percent. What is its risk weight?
(pause 8 seconds)
N097: Fifty percent, because for loans up to thirty lakh, LTV above eighty up to ninety takes fifty percent. Next, question five: a borrower has working-capital limits of two hundred crore from the banking system. What is the conversion factor on the undrawn part of its cash credit, even if the bank can cancel it any time?
(pause 7 seconds)
N098: Twenty percent. Once working-capital limits reach one hundred and fifty crore, undrawn cash credit takes twenty percent whether cancellable or not. Next, question six: a retail loan of eighty lakh that meets all four regulatory retail tests. What are its risk-weighted assets?
(pause 10 seconds)
N099: Sixty lakh, from eighty times zero point seven five. Next, question seven: what is the risk weight on a clearing-member bank's trade exposure to a qualifying central counterparty?
(pause 6 seconds)
N100: Two percent. Question eight: a bank holds corporate loans of one hundred and twenty lakh at one hundred percent, housing loans of eighty lakh at fifty percent, and Government securities of fifty lakh at zero percent. What are the total risk-weighted assets?
(pause 12 seconds)
N101: One hundred and twenty, plus forty, plus zero: one hundred and sixty lakh. Question nine, with three statements. One: on a plain loan, the haircut on the exposure is zero. Two: a currency mismatch between loan and security adds eight percent. Three: a guarantee that was only ever nine months long still counts, scaled down. Which are correct?
(pause 8 seconds)
N101a: One and two only; protection that was under a year from the start does not count. Last, question ten, a sum to type. An unrated company, whose bank loans together are eighty crore, has a term loan of fifty crore with four years left. Its security is thirty crore of Government bonds with two years left. What are the risk-weighted assets of that loan?
(pause 30 seconds)
N101b: Thirty-six point two eight crore. Two years falls in the middle band, so two percent comes off the thirty: twenty-nine point four. Then the time: multiply by one point seven five, divide by three point seven five, and thirteen point seven two is left. Fifty minus that is thirty-six point two eight, at one hundred percent. If one of these went wrong, see which kind it was: borrower weights, conversion factors, or haircuts, and replay only that part.

**Putting it on the scale**
N102: Four pieces, four empty boxes. You fill each one before I do. First, the borrower weights?
[MIND MAP ON SCREEN: the lesson-map skeleton, four empty nodes]
(pause 4 seconds)
N103: Centre zero, State guarantee twenty, Indian banks by their capital, companies by rating, big unrated firms one hundred and fifty. Second, the loan types?
[MIND MAP ON SCREEN: node 1 fills]
(pause 4 seconds)
N104: Retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, housing by size and LTV, and NPAs drop as provisions rise. Third, promises off the books?
[MIND MAP ON SCREEN: node 2 fills]
(pause 4 seconds)
N105: Multiply twice: financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty. And fourth, security?
[MIND MAP ON SCREEN: node 3 fills]
(pause 4 seconds)
N106: Eligible collateral cuts exposure after its haircut, plus eight percent for a currency mismatch; a guarantee simply swaps the weight.
[MIND MAP ON SCREEN: node 4 fills; the map glows once; the Module B map's branch 4 adds "credit RWA"]

**Close**
N107: With those four lines, you can weigh any corporate file like Godavari Steels from top to bottom and compute its capital charge cleanly.
N108: One thought to carry into next class. Suppose your bank's trading desk holds one hundred crore of Government of India bonds held for trading. Their credit risk weight is zero. Think about whether that means they need no capital at all, and what happens to their market value if interest rates rise.
N109: Next class we move into market risk: bonds and currency positions whose price can move against the bank in a single day, and how RBI turns that movement into a capital charge.
N110: That is one full customer file weighed, from the loan to its security. Put the calculator down for tonight; next class, we open the bank's trading book.

## The questions
3. (B06) Case study on Risk Weighted Assets (RWA) calculation for fund-based and off-balance-sheet items using CCF
27. (B06) Case study on Credit Conversion Factor (CCF) with data for three companies (A, B, C) [figures: 3 companies]
44. (B06) Case study on Risk Weighted Assets (RWA)
50. (B06) 4-5 mark case study on RWA and Basel III capital requirement [figures: 4-5 marks]
51. (B06) Case study on haircut calculation on collateral
78. (B06) Bank holds Rs 150 cr exposure to AAA-rated securities (20% RW); calculate minimum capital required at 9% CRAR [figures: Exposure 150 cr; RW 20%; CRAR 9%]
90. (B06) What is the risk weight on AAA-rated securities?
224. (B06) Supervisory haircut percentage when exposure and collateral are in different currencies
248. (B06) Credit rating agencies accredited by RBI
270. (B06) NOOPL market risk weight and exposure
274. (B06) Haircut-based case study
285. (B06) Credit Conversion Factor (CCF) case study
297. (B06) Balance sheet RWA case study
348. (B06) Credit Conversion Factor (CCF) rate for bid bonds
360. (B06) RWA case study and various types of risk
437. (B06) Haircut percentage when currencies differ (currency mismatch) (Shift 2 & 3)
486. (B06) Currency mismatch haircut percentage (Shift 2 & 3)
529. (B06) Case study on Risk-Weighted Assets (RWA) and required capital under Basel III. [figures: 4-5 marks]
530. (B06) Case study numerical on haircut calculation.
533. (B06) Case study on Credit Conversion Factor (CCF) using data for three companies. [figures: 3 companies]
549. (B06) Multi-step numerical requiring calculation of Risk-Weighted Assets (RWA) first to find Capital Adequacy Ratio (CRAR).
554. (B06) Case study on haircuts.
565. (B06) Case study linking capital charges under the Standardised Approach for retail banking.
569. (B06) Question on DD exposure.
580. (B06) Question on Standardised Approach for retail banking.
598. (B06) Case study requiring calculation of Risk-Weighted Assets (RWA).
602. (B06) Case study / numerical on Risk-Weighted Assets (RWA).
631. (B06) Multiple case studies on Risk-Weighted Assets (RWA).
649. (B06) Case study on haircut applied to exposure (when collateral haircut is separate).
672. (B06) Numerical calculations on CRAR based on Risk-Weighted Assets (RWA).
687. (B06) Case study on Risk-Weighted Assets (RWA) calculation for fund-based and non-fund-based exposures. [figures: 0% cash/G-Sec; 35% housing loan <=30L & LTV<=80%; 50% LTV 80-90%]
737. (B06) Question on Credit Conversion Factor (CCF).
742. (B06) Questions on Risk-Weighted Assets (RWA).
770. (B06) Five to six question case study on haircut calculation involving maturity mismatch (2 years). [figures: 5-6 questions; 2 years]
778. (B06) Question on Risk-Weighted Assets (RWA).
791. (B06) Case study on Risk-Weighted Assets (RWA) including risk weight for AAA-rated exposure.
792. (B06) Case study on haircut.
856. (B06) Calculation of Risk-Weighted Assets (RWA)
878. (B06) Question on Risk-Weighted Asset (RWA) percentages
929. (B06) Applicable RBI risk weight for personal loans
940. (B06) RBI risk weight slabs for housing loans linked to LTV ratio
963. (B06) Credit Conversion Factor (CCF) for Deferred Payment Guarantee
1011. (B06) Calculate capital required for an exposure to AAA-rated securities [figures: Exposure Rs 150 crore; RW 20%; Capital requirement 9%]
1017. (B06) Applicable RBI risk weight for an individual housing loan of Rs 25 lakh with 85% LTV ratio [figures: Loan Rs 25 lakh; LTV 85%]
1033. (B06) Questions on risk weight percentages including AAA-rated securities
1045. (B06) Without-option question on Credit Conversion Factor (CCF) for guarantees / bid bonds
1050. (B06) Case study on Risk-Weighted Assets (RWA) including 25% RWA growth [figures: 25% RWA growth]
1053. (B06) Risk weight percentage for Qualifying Central Counterparty (QCCP) exposures
1115. (B06) Given RWA on 31 March 2022 and annual growth rate of 25%, calculate the bank's RWA on 31 March 2025. [figures: Initial RWA Rs 1,25,000 crore; annual growth 25%; 3 years (2022 to 2025)]
1125. (B06) What Credit Conversion Factor (CCF) applies to bid bonds under Basel III norms?
1200. (B06) Calculate RWA for a retail loan exposure of Rs 80 lakh carrying a 75% risk weight. [figures: Exposure Rs 80 lakh; risk weight 75%]
1201. (B06) Calculate total RWA for a portfolio of corporate loans, housing loans, and government securities. [figures: Corporate loan Rs 120L (100% RW); housing loan Rs 80L (50% RW); G-Secs Rs 50L (0% RW)]
1203. (B06) Calculate CRAR for a bank with Rs 90 crore eligible capital and Rs 1,000 crore RWA. [figures: Eligible capital Rs 90 crore; RWA Rs 1,000 crore]
1299. (B06) By what factor is the capital charge for market risk multiplied to obtain equivalent risk-weighted assets (when 11.11 is not in options)?
1331. (B06) Calculate total risk-weighted assets across corporate loans, G-Secs, performance guarantees (with CCF), and retail loans. [figures: Corporate loan 400 cr (100% RW); G-Sec 300 cr (0% RW); Performance guarantee 200 cr (50% CCF, 100% RW); Retail loans 120 cr (75% RW)]
1389. (B06) Given a bank's capital charges for credit, market, and operational risk at 9% CRAR, how are total risk-weighted assets computed? [figures: CRAR = 9%]
1431. (B06) What is the formula for Capital to Risk-Weighted Assets Ratio (CRAR)?
1441. (B06) By what multiplication factor is the capital charge for market risk multiplied to derive RWA for CRAR calculation under Basel?
1442. (B06) Which of the following is NOT a domestic credit rating agency (CRISIL, CARE, ICRA, Standard & Poor's)?
1519. (B06) Under Pillar 1 of Basel III in India, what is the minimum total regulatory capital ratio (CRAR)?
1523. (B06) By what factor is the capital charge for market/operational risk multiplied to convert it into equivalent RWA under Basel (8% CRAR)?
1560. (B06) Question on haircuts.
1563. (B06) For what purpose has RBI appointed credit rating agencies?
1648. (B06) Question on Capital Adequacy Ratio and RBI-appointed credit rating agencies.
1701. (B06) Question on Haircut for currency mismatch.
1740. (B06) Which credit rating agencies are appointed by RBI / for what purpose?
1794. (B06) Haircut adjustment under credit risk mitigation
1877. (B06) Role/questions on Asset Liability Committee (ALCO) and Risk Weighted Assets (RWA)
1937. (B06) Theory question on Value at Risk (VaR) and case study on Risk Weighted Assets (RWA)
1946. (B06) Haircut percentages on government securities and private bonds
1982. (B06) Name of the capital-to-RWA ratio introduced under Basel I (Cooke Ratio / CRAR)
1984. (B06) Minimum Total Capital (CRAR) requirement as % of RWA under Basel III Pillar 1 in India [figures: 9% (India); 8% (BCBS global)]
1991. (B06) Identify which agency is NOT a domestic Indian credit rating agency (CARE, CRISIL, ICRA, Standard & Poor's)
2135. (B06) Identify which credit rating agency is/is not a domestic approved credit rating agency
2137. (B06) Calculation of RWA / capital charge using the 12.5 multiplier [figures: 12.5]
2160. (B06) Collateral haircut calculation question
2200. (B06) Multiplier applied to market risk capital charge to compute Risk-Weighted Assets (RWA)
2261. (B06) What is the supervisory haircut percentage when credit exposure and collateral are in different currencies?
2371. (B06) Which capital ratio incorporates both on-balance-sheet and off-balance-sheet items (via Credit Conversion Factors)?
