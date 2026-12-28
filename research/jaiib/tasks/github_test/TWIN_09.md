# TWIN_09: Bad loans: NPA, SMA, provisions, restructuring, wilful default: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_09.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

Below stand lines from the class scripts of seven courses (CAIIB: BFM, ABM, ABFM, BRBL; JAIIB: PPB, RBWM, IE & IFS, AFM). They were written by different hands in different weeks. **Rules as at 31 December 2026.**
Your work: find every place where two lines give a **different rule, number, date, limit or name for the same thing**, and every line that states an **old rule as today's rule**.

1. Read all the lines first. Then compare them fact by fact, not course by course.
2. No contradiction: a line that calls the old figure "old", "earlier", "trap" or "wrong"; an invented case with invented figures; a question; a rounded figure; two rules for two different cases (for example a normal bank and a payments bank).
3. If you can open web pages, look up which side is right on an official page (rbi.org.in, fiuindia.gov.in, indiacode.nic.in, incometax.gov.in, sebi.gov.in …) and give the address and a quote of 5 to 20 words copied exactly. If you cannot, write `not checked`. Never decide from memory.
4. Few real findings are worth more than many doubtful ones. If there is none, write `none`.

## Output
One ```csv block, first row exactly: `no,line A,says A,line B,says B,which is right,source,quote`
(`line A`, `line B`: like `ppb/A03b N037`. For an old rule stated as today's rule leave `line B` empty.) Put quotation marks round every field with a comma in it.

## The lines

### bfm/A21
N057b: Four things: net worth of at least five hundred crore rupees, the minimum prescribed capital, net NPA of three per cent or less, and a net profit in each of the last three years. Older lists say CRAR of ten per cent; today's text asks for the minimum prescribed capital, buffer included.
N104k: One and three. Net NPA must be three per cent or less.

### bfm/AR
N071r: And a small finance bank that wants a full forex licence, AD Category One? First it must work two years as Category Two. And its capital must be at least fifteen per cent, its net NPA not above six. The rest is on the card. Do not mix it with the list for joining a currency exchange. There the net NPA is three.  [SFB → AD Cat-I: 2 years as AD-II · net worth ₹500 crore · CRAR ≥ 15 % · net NPA ≤ 6 % · 2 years' profit  |  Bank joining a currency exchange: ₹500 cro]

### bfm/B02
N135c: So what does RBI look at before it steps in? Three things. The capital. The bad loans, by the net N-P-A ratio. And the leverage ratio. Profit used to be on this list too. Since January twenty twenty-two it is not.  [PCA watches: Capital (CRAR / CET1) · Net NPA · Leverage]
N135d: For each of them there are three steps on a staircase, and the third is the worst. Take the net N-P-As. From six per cent the bank stands on step one. From nine, on step two. From twelve, on step three.

### bfm/B05
N012: Watch one classic slip: a specific provision against a loan that has already turned bad, a non-performing asset or NPA, is not capital. It is already spoken for; only the general cushion counts.
N081a: Above eight per cent plus zed, banks may pay a rising share of adjusted profit after deducting half of net NPAs, capped at seventy-five per cent of profit.

### bfm/B06
N033: Next, loans that have already turned bad, non-performing assets, or NPAs. Here the risk weight depends on how much specific provision the bank has already set aside, applied to the unsecured portion net of provisions. Provisions below twenty percent of the NPA: one hundred and fifty percent weight. At least twenty percent provid
N035: Walk through an example. An unsecured NPA of ten crore with three crore provided. Three out of ten is thirty percent, which is at least twenty, so the weight is one hundred percent. The net balance is seven crore, and seven times one hundred percent gives seven crore of risk-weighted assets.
N039: Seventy-five percent, regulatory retail: small business under fifty crore turnover, ordinary product, well under seven and a half crore. Hold one line for this whole second tray: retail seventy-five, personal one hundred and twenty-five, cards one hundred and fifty, and NPAs drop as provisions rise.
N077: Two guarantee rules the exam checks often: the guarantee must be direct, explicit, irrevocable, and unconditional, and once the loan becomes an NPA, the guarantee stops counting as mitigation. Keep one plain line for this third tray: eligible collateral cuts exposure after its haircut, plus eight percent for a currency mismatch;

### bfm/B07
N012: No. Once a bond matures, there is no market price left to move, only the question of whether the issuer pays. So it carries credit-risk capital only, and after ninety days unpaid it is weighted like a non-performing asset, an NPA.

### bfm/B08
N038: Adjusted profit is profit after tax minus half of net NPA. Half of one hundred and twenty is sixty, and two hundred minus sixty gives one hundred and forty crore of adjusted profit.

### bfm/B11
N035: Waiting for the ninety-day NPA tag means acting after the damage is done; real credit control lives in active post-disbursement monitoring, including industry studies, site visits, and at least quarterly management reviews of weak accounts.
N038: Regular and ad-hoc credit limits must be reviewed within three months of their due date; if a limit stays unreviewed for one hundred and eighty days, the account turns NPA.
N045: For term loans and non-revolving facilities, SMA-zero covers one to thirty days overdue, SMA-one covers thirty-one to sixty days, and SMA-two covers sixty-one to ninety days.
N047: No. Cash credit and overdraft accounts skip SMA-zero completely and start at SMA-one after staying continuously over limit or drawing power for more than thirty days up to sixty days, followed by SMA-two from sixty-one to ninety days.
N048: For borrowers with aggregate exposure of five crore and above, banks report SMA status monthly and defaults weekly every Friday to CRILC.
N048a: Keep three rupee thresholds cleanly separated on exam day: three crore triggers seven-day CRILC reporting for Red Flagged Accounts; five crore, sometimes written as fifty million, triggers mandatory LEI and monthly or Friday CRILC SMA reporting; and ten crore triggers the ten-percent-share current-account rule.
N053: None, because cash credit has no SMA-zero bucket; SMA-one begins only after thirty days.
N054: Hold that post-sanction rhythm steady: stock statements stay within three months, EWS alerts get examined within thirty days, RFAs at three crore go to CRILC within seven days, monthly CRILC reporting starts at five crore, and revolving cash credit has no SMA-zero.
N095i: SMA-one, the thirty-one to sixty day bucket.
N095o: Statement two is false: monthly CRILC SMA reporting and mandatory LEI start at five crore, whereas three crore is the RFA reporting threshold.
N097: SMA-one, since cash credit skips SMA-zero and enters SMA-one after thirty days.
N100a: After disbursement, keep stock statements within three months, examine EWS within thirty days, report RFAs at three crore in seven days and SMA at five crore on CRILC, and remember cash credit has no SMA-zero.

### bfm/B11b
N030: A bank may also provide a short-term liquidity facility strictly for timing mismatches; if drawn for more than ninety days, it turns NPA with one hundred percent provision.
N042: It turns NPA with one hundred percent provision. Now look at the third way to pass credit risk on: credit derivatives.

### bfm/B14b
N027b: Two more surprises carry the full one hundred percent. One: restructured loans, even if the bank still calls them standard, when they need extra provision or a higher risk weight. Two: assets that are pledged for a year or longer, because the bank cannot use them.  [100 % RSF: standard restructured loans with extra provision or risk weight · assets encumbered 1 year or more]
N035n: Keep this chant for RSF: zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.
N068f: The two-year performing corporate loan, which carries an eighty-five percent RSF factor, whereas NPAs, fixed assets, and loans of one year or more to financial institutions all carry one hundred percent.
N069a: Second, RSF runs zero on cash and all CRR, five on Level one, sixty-five on low-risk mortgages, eighty-five on corporate loans and gold, one hundred on NPAs and one-year financial loans, plus five on credit lines and three on trade guarantees.

### bfm/C08
N163i: Ninety days from the due date, the same as a loan. Two months late is not enough, and that is how the option tries to catch you.  [Derivative receivable: NPA after 90 days · 2 months ✗]

### bfm/D01
N057: Schedule nine is Advances, the loans, shown after deducting provisions for NPAs, non-performing assets: loans unpaid for over ninety days.

### bfm/D02
N010: No. A term loan turns NPA only after more than ninety days overdue. At sixty it is still standard, a healthy loan, but flagged.
N018: Term loans, and bills the bank has discounted, turn NPA when principal or interest stays overdue for more than ninety days.
N018b: Watch one old-book trap: some books still say NPA if a quarter's interest stays unpaid ninety days from the quarter end. Today's rule has no quarter test; it counts overdue days from the due date.
N022c: The letter of credit shelter has a condition: payment must be assured by the bank that issued the letter of credit. If that bank does not pay and the borrower does not make good at once, the bill turns NPA too. December twenty twenty-four asked exactly when this shelter holds.
N024: A Central Government guarantee keeps a loan out of NPA until the Government refuses to pay when called. A State guarantee follows the normal ninety days.
N028: The day a loan turns NPA, interest booked earlier but never received is taken back out of the profit and loss account.
N036s: And a forward or another derivative? If the customer owes the bank money on it, and doesn't pay for ninety days after the due date, that is an NPA too. Two months is not enough. A paper asked exactly that.  [Derivative: positive mark-to-market value unpaid for 90 days from the due date → NPA · 2 months ✗]
N037: Hold the first rule in one line: repayment record decides, borrower by borrower, and an NPA's interest counts only in cash.
N040: Before ninety days comes an early flag. SMA, special mention account, means watch this one; it starts the day a payment is missed.
N041: For a term loan: SMA zero is up to thirty days; SMA one, over thirty up to sixty; SMA two, over sixty up to ninety.
N043: No. SMA one starts when the balance stays above the lower of limit and drawing power for over thirty days.
N048: April has thirty days. At day-end on thirtieth April, thirty full days of being overdue are complete: SMA one.
N049: Thirty plus thirty is sixty. May has thirty-one days, so day-end on thirtieth May makes it SMA two.
N050: Sixty plus thirty is ninety. One day left in May, plus twenty-nine in June: twenty-ninth June, NPA.
N054a: Banks report every borrower with five crore rupees or more of exposure, with its SMA status, monthly.
N057: No. It is still SMA two in the bank's own books; only the CRILC report starts at five crore.
N059: None yet. A cash credit has no SMA zero, so SMA one waits for more than thirty days.
N060: Keep the flagging rule tight: flags trigger at day-end by exact days, cash credit skips SMA zero, and five crore and up goes to CRILC.
N066: Short-duration crops, season up to one year, like paddy: NPA after two crop seasons overdue.
N066b: With the one-year season that paper set, two seasons overdue after that is first June twenty twenty-six: NPA thirty-six months after the loan was given. Count from the due date, never from the day of the loan.
N067: Long-duration crops, season over one year, like sugarcane: NPA after one crop season overdue.
N068a: Seven months before thirty-first March was thirty-first August. Count one full long-duration crop season after that due date: it turns NPA only if still unpaid eighteen months after thirty-first August.
N072: In exam words, such an account becomes NPA when it is out of order. Out of order means any one of three things has happened.
N074: Krishna Hardware sat at nineteen lakh against drawing power of eighteen, for one hundred one days. Test one fails: NPA.
N080: If drawings on such an old statement go on for ninety days in a row, the account is NPA, even if the business thrives.
N081: But a short slip alone, a brief excess, a late statement, a renewal a few days overdue, does not make it NPA.
N082a: Do it within three months of the due date. Left unreviewed for one hundred eighty days, the account is NPA.
N083: Mr. Ravi's card. His statement shows a minimum amount due, the least he must pay. Unpaid ninety days after the due date: NPA.
N085: So Prakash was right: two. Krishna Hardware and Mr. Ravi are NPAs on thirty-first March; Subba Rao's cane loan is still standard.
N091: NPA. First October to tenth April is one hundred ninety-one days, past one hundred eighty, with no review.
N098: Sub-standard means it has been an NPA for twelve months or less.
N099: After twelve months in sub-standard, it is doubtful, in three bands: D-one, up to one year as doubtful; D-two, one to three; D-three, beyond.
N099b: Nine months as an NPA, under twelve: sub-standard. It stays sub-standard up to thirty-first March twenty twenty-six, then becomes doubtful.
N099c: On thirtieth April twenty twenty-six, it is doubtful, D-one.
N101: An NPA normally walks down one step at a time. If its security collapses, it jumps steps. Only an NPA jumps.
N104: Quick sum: a sub-standard NPA of one hundred lakh. Its security was last assessed at eighty lakh; a fresh valuation says thirty-five lakh.
N105: Press thirty-five divided by eighty equals: zero point four three seven five. That is forty-three point seven five per cent, below half: straight to doubtful.
N111: ECL sorts loans into three stages: healthy; risk gone up, presumed once past thirty days overdue; and NPAs. The NPA rules stay.
N114: Doubtful, D-one: past twelve months in sub-standard, first year as doubtful.
N117: Keep the ageing rule crisp: twelve months sub-standard, then doubtful; a security collapse jumps steps; ECL waits for April twenty twenty-seven.
N118: Mixed check: a paddy loan one season overdue; a card unpaid ninety-five days; an NPA whose security is worth seven per cent of the loan. Classify all three.
N119: Paddy is standard: it needs two seasons. The card is NPA. And security under ten per cent sends that NPA straight to loss.
N119b: Account one: a four-crore term loan with an instalment due on thirtieth June twenty twenty-six, still unpaid. Remember July and August both have thirty-one days. Give the SMA one, SMA two, and NPA dates, and say whether it goes to CRILC. Your calculator, your pace; pause whenever you need to.
N119c: SMA one on thirtieth July, SMA two on twenty-ninth August, NPA on twenty-eighth September. Count thirty, sixty, and ninety days from the due date. And four crore is under the five-crore CRILC line, so it is not reported there, unless the borrower owes the bank five crore or more in all.
N119e: NPA. Ninety-six thousand minus seventy-eight thousand leaves an eighteen-thousand shortfall: the credits do not cover the interest, so the account is out of order, even though the balance stays under both ceilings.
N119i: One, fill the blank: SMA two runs from day blank to day ninety.
N124: Before next class, write those three headings from memory, and take an instalment due thirty-first May: find its SMA one, SMA two, and NPA dates.

### bfm/D03
N003: Thirtieth June, SMA one. Thirtieth July, SMA two. Twenty-ninth August, NPA. Thirty, sixty, and ninety days, counted exactly.
N028: Standard provisions sit in Schedule five, other liabilities and provisions, on the balance sheet. They never reduce the net NPA figure, the bad loans left after provisions.
N042a: A paddy loan is standard at zero point two five. Once the crop-season rule makes it NPA, it follows the same table as any loan.
N046: Sub-standard means NPA for up to twelve months. It takes fifteen per cent of the whole balance; security is ignored.
N047b: Last class's test looks at security now. If erosion leaves it below ten per cent of the loan, the NPA jumps straight to loss.
N049: Now doubtful loans. It is tempting to take forty per cent of the whole balance straight away.
N050: Never do that. Split every doubtful loan in two. The part not covered by security takes one hundred per cent at once.
N051: Doubtful means twelve months in sub-standard. On the secured part, the rate grows with time in doubtful: D-one, up to one year, twenty-five per cent.
N051b: Full portfolio cases that mix standard, sub-standard, doubtful and loss came in December twenty twenty-three, July twenty twenty-four, and June and December twenty twenty-six.
N052: Let us work one in full. Tenali Paper Mills owes eighty lakh, doubtful for two years, with security that would fetch fifty lakh.
N054: Step two: two years in doubtful is D-two. Key in fifty, times, forty, per cent: twenty lakh.
N055a: Now the age trap. An NPA spends its first twelve months as sub-standard. Only then does the doubtful clock start.
N055b: A loan turned NPA on thirty-first March twenty twenty-five. Balance one crore twenty lakh, security eighty lakh. What is the provision on thirty-first December twenty twenty-six? Press it through yourself first, and pause me if you're mid-way.
N055c: Doubtful from thirty-first March twenty twenty-six, so nine months in doubtful: D-one. One twenty minus eighty, forty, at one hundred per cent.
N055d: Eighty times twenty-five per cent, twenty. Total sixty lakh. Twenty-one months as NPA tempts you to D-two and seventy-two lakh, which is wrong.
N063a: D-one: twelve months as sub-standard, then only eight months in doubtful.
N070a: The accelerated table counts years as NPA: doubtful one is the second year as NPA. Same clock, seen from the start.
N071: Lock in the jump: on the secured part, doubtful one jumps from twenty-five to forty per cent, and from doubtful two, accelerated provisioning takes one hundred per cent on both parts.
N071z: Old questions also name non-cooperative borrowers in this table. RBI cancelled that category in July twenty twenty-four. So today think only of the repeat wilful defaulter.
N071b: Some recall notes say doubtful one is one hundred per cent on the secured part. It is forty; one hundred per cent on both parts starts in doubtful two.
N072: Your turn. Suppose Ongole slips to doubtful one, balance one hundred lakh, security sixty lakh. Work out its accelerated provision. Run the keys once on your own; I can wait if you pause.
N080: Hold the wilful-defaulter line sharp: repeat wilful defaulters cost five per cent while healthy, and one hundred per cent on both parts by doubtful two.
N083a: It is NPA provisions divided by gross NPAs, the non-performing assets, times one hundred. Gross means before deducting any provision.
N086b: Until used, they reduce net NPA or count in Tier two, within the one point two five per cent cap.
N087: Let us work out PCR. Gross NPAs four hundred crore, specific provisions two sixty crore, floating provisions not counted in Tier two, twenty crore, plus fifteen crore of standard provisions on the books.
N088a: And net NPA is gross NPAs less those provisions: four hundred, minus, two eighty, one hundred twenty crore. Standard provisions enter neither figure.
N092b: Account one: a standard Medium Enterprise term loan of fifty lakh. Account two: an unsecured loan of twenty lakh, NPA for eight months, to a company whose director appears twice on the wilful defaulters' list.
N092c: Account three: an ordinary loan of ninety lakh, NPA since thirty-first March twenty twenty-four, security that would fetch fifty lakh. Account four: a loss asset of ten lakh, with a salvage value of one lakh.
N092i: Sixty lakh. Sub-standard ended on thirty-first March twenty twenty-five; twenty-one months in doubtful makes it D-two. Unsecured forty lakh in full, plus fifty times forty per cent, twenty lakh.
N092l: Step five: take those three NPA accounts, twenty, ninety, and ten lakh, with provisions of eight, sixty, and ten lakh. Pause the video to compute all four: find gross NPA, total NPA provision, net NPA, and PCR.
N092m: Gross NPA: twenty plus ninety plus ten is one hundred twenty lakh. Provisions: eight plus sixty plus ten is seventy-eight lakh. Net NPA: forty-two lakh. PCR: seventy-eight divided by one hundred twenty, times one hundred, is sixty-five per cent. Account one's standard provision stays out of all of it.

### bfm/D04
N021: Borrower A, Aruna Textiles: balance eighty lakh, an NPA for six months, realisable security sixty lakh.
N022: Borrower B, Bala Logistics: one hundred twenty lakh, an NPA for two and a half years, realisable security fifty lakh.
N025: A is sub-standard: an NPA for twelve months or less. If a sub-standard loan is unsecured from the start, it takes twenty-five per cent; here the security is well above ten per cent, so it counts as secured.
N026: B spent its first year as sub-standard, then eighteen months in doubtful. That puts it in D-two, one to three years in doubtful.
N026a: Keep the clock straight: the doubtful age counts from the day the loan became doubtful, not from the day it became an NPA.
N031: A doubtful loan is always split in two. The part the security cannot cover is the unsecured part, and it takes one hundred per cent.
N034c: Splitting a doubtful loan into its secured and unsecured parts came up in December twenty twenty-three and again in December twenty twenty-six.
N034d: And July twenty twenty-four gave the date a loan turned NPA, not its asset class, so working out the age was part of the sum.
N038: Gross NPA means all bad loans before provisions: two hundred forty lakh here. Net NPA is what is left after provisions: ninety-eight lakh.
N038a: PCR, the provisioning coverage ratio, is provisions divided by gross NPA. One forty-two over two forty: about fifty-nine per cent.
N038b: One boundary to guard: provisions on standard loans sit in Schedule five, under other liabilities and provisions. They are never taken off gross NPA for net NPA, and never added to the top of PCR.
N038c: Gross NPA, net NPA, and PCR were asked in December twenty twenty-three, July twenty twenty-four, and December twenty twenty-six.
N041: One hundred per cent. Beyond three years in doubtful is D-three, and D-three takes everything.
N043: No. There is no minimum now; each bank decides its own coverage. Seventy per cent was a one-time target for September twenty ten; in the options, it is the trap. Hold the first rule in one line: always use realisable value, split every doubtful loan, and keep standard provisions out of PCR.
N045: No. Sub-standard takes fifteen per cent of the whole balance, with security and cover both ignored. ECGC cover counts only once the loan is doubtful.
N060a: ECGC would not help a loss asset: the rules allow its deduction only for doubtful loans. Then the whole balance is provided.
N078b: SARFAESI, the Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act of two thousand two, lets a bank recover a secured loan that is an NPA without going to court.
N093e: Now the bad loans, given by dates, not labels. Loan one: twenty crore, NPA since thirtieth September twenty twenty-five, with no security from the start. Loan two: forty crore, NPA since thirty-first March twenty twenty-three, security fifteen crore. Loan three: ten crore, NPA since thirty-first March twenty twenty-one, security
N093g: Loan one, six months: sub-standard, unsecured from the start, twenty-five per cent. Loan two: one year sub-standard to March twenty twenty-four, then two years doubtful: D-two. Loan three: four years doubtful: D-three.
N093m: Then five, all from Divya's kind of files. First, no options: an export loan of ninety lakh, interest suspense six lakh, doubtful for nine months, security thirty-four lakh, ECGC cover sixty per cent. What is the total provision? Your calculator, your pace; pause whenever you need to.
N093r: D-two. Sub-standard to December twenty twenty-three, then two years and three months in doubtful.
N095: Three classes, the doubtful split, suspense then security then cover; and three roads: restructure, tribunal, sale.

### bfm/D05
N083: Accrual means booking interest as earned before the cash arrives. It is allowed only on standard loans; on an NPA, income counts only when paid.
N087: One corporate loan turned NPA, so thirty crore of unpaid interest is reversed: seven fifty minus thirty, seven hundred twenty crore earned.
N120g: Step three: interest earned was one thousand one hundred twenty crore, but forty crore of it is unpaid interest on new NPAs. Interest paid, seven hundred eighty. Pause the video and work it through: find NII, and the step-two change in per cent.

### bfm/D07
N018: And the part of an NPA that is unsecured, after provisions, can carry a risk weight as high as one hundred fifty per cent.
N030b: Five good years as a scheduled bank. Profit in the last two years. In both of them, gross NPA not above three per cent, and net NPA not above one. Its shares are listed.  [5 years scheduled, good record · net profit 2 years · GNPA ≤ 3 % · NNPA ≤ 1 % · listed]

### bfm/DR
N015: Yes. Gold does not save it. More than ninety days, and it is an NPA. Only loans against a bank deposit, certain savings certificates and a life insurance policy are safe, if there is enough margin.
N024: The first twelve months it is sub-standard. After that it is doubtful. So today it is six months into the first year of doubtful.
N027: And if the security suddenly falls to less than half of its old value? Then the loan does not wait twelve months. It jumps straight into doubtful.

### abm/A09
N071: Now apply each channel's NPA rate. On the Branch Desk side, two per cent of six hundred loans turn NPA: press six hundred, times, zero point zero two, equals twelve NPAs.
N072: On the Direct Selling Agent side, five per cent of four hundred loans turn NPA: press four hundred, times, zero point zero five, equals twenty NPAs.
N073: Now put all the bad loans into one basket. Total NPAs across Lucknow equal twelve plus twenty, which is thirty-two bad loans.
N075: Look at what just happened, and not one Greek letter in it. You just applied Bayes' Theorem, named after Thomas Bayes. Before you saw the NPA flag, your prior probability that a random loan came from a DSA was forty per cent. After seeing the new evidence — that the loan turned NPA — Bayes' Theorem updated your estimate to a pos  [Bayes' Theorem: Prior P(DSA) = 40% + Evidence (NPA) → Posterior P(DSA | NPA) = 62.5%]
N076: In our Lucknow numbers, that formula is the same arithmetic in decimals. On top goes zero point four zero times zero point zero five. On the bottom, add zero point six zero times zero point zero two, plus zero point four zero times zero point zero five. Both routes give zero point six two five.  [Bayes Formula: P(D|NPA) = [P(D)·P(NPA|D)] ÷ [P(B)·P(NPA|B) + P(D)·P(NPA|D)]]
N079: Walk the tree. Branch Desk has five hundred loans; four per cent of five hundred is twenty NPAs. Direct Selling Agents have five hundred loans; six per cent of five hundred is thirty NPAs. Total NPAs equal twenty plus thirty, which is fifty. Now press thirty, divided by, fifty, equals zero point six zero — sixty per cent.
N093: Listen to the three sets of figures for Gwalior. First, out of one thousand retail loans at Gwalior, the Branch Counter originated seven hundred loans, of which fourteen turned NPA, a two per cent rate. The Digital App originated three hundred loans, of which twenty-one turned NPA, a seven per cent rate.  [Gwalior 1,000 Loans: Branch Counter 700 (14 NPA, 2%) · Digital App 300 (21 NPA, 7%) · Total NPA = 35]
N100: Total NPAs equal fourteen plus twenty-one, which is thirty-five. Press twenty-one divided by thirty-five to get zero point six zero or sixty per cent. Many pick zero point zero seven, which is the forward rate of NPA given the App, or zero point three zero for the App's prior share of all loans.
N120: Here is one small habit to try at your desk this week: the next time a monthly NPA report splits bad loans across two channels, sketch a quick thousand-account tree on scrap paper before assuming the biggest volume channel is the real culprit.

### abm/A10
N002: Remember how cleanly that tree worked: sixty per cent Branch Desk at two per cent Non-Performing Assets, or NPAs, gave twelve bad loans, and forty per cent Direct Selling Agents, or DSAs, at five per cent gave twenty bad loans — so twenty divided by thirty-two showed that sixty-two point five per cent of bad loans came from exte

### abm/B03
N078: So far we asked how adults learn. The older question is how anybody learns, and there are three classic answers. Watch three trainers teach how to spot a doubtful document. The first makes the class repeat the steps, praises right answers and marks wrong ones. That is the Behaviouristic or Mechanistic theory: something goes in f

### abm/B10
N073: Under that twenty twenty-four update, each bank picks any five of eight business parameters with its unions every year — including CASA, non-interest income, profitability, and NPA reduction. Know both: the twenty twenty slabs for numerical sums, and the twenty twenty-four update for theory questions.

### abm/B10b
N039: Watch one sharp regulatory trigger here. Suppose the Reserve Bank's inspection finds much higher bad loans or provisioning than the bank reported. When that gap — called NPA or asset-classification divergence — crosses the public disclosure threshold, the bank must invoke Malus and bar unvested variable pay for that assessment y

### abm/B11
N040: Nirmala has four Key Result Areas, each scored out of a hundred, with weights adding up to one hundred per cent. Current and Savings Account growth — CASA growth — carries thirty per cent weight, and she scored eighty. Advances carry forty per cent weight, and she scored seventy-five. Non-Performing Asset recovery — NPA recovery
N041: Compute Nirmala's weighted score out of a hundred on your basic calculator. Multiply each score by its percentage weight and add the four pieces together. Here are the four pairs once more. Eighty at thirty per cent. Seventy-five at forty. Ninety at twenty. And seventy at ten. Pause the video if you need more time.  [CASA 30 % × 80 · Advances 40 % × 75 · NPA recovery 20 % × 90 · Audit 10 % × 70 · write each answer, then add]
N066: Tuesday morning: Nirmala's file comes up. Her credit appraisal quality, documentation, and NPA recovery were solid all year. Yet back in November she had one sharp, public disagreement with an unreasonable borrower. That single negative memory clouds Suhas's mind, and he marks her down on credit quality, teamwork, and reliabilit

### abm/C03c
N050: Fixed loans for more than three years are free too. And restructured loans given to repair a weak account, along with Government schemes that carry their own rate.  [Also outside: fixed rate above 3 years · restructuring loans (WCTL, FITL) · Government schemes with their own rate]

### abm/C17
N040: They get thirty days to review the account and choose a resolution plan. Then they have one hundred eighty days to put the plan in place. If they miss that, the loan becomes a Non-Performing Asset, NPA for short.  [B: 'Miss 180-day implementation window -> Immediate NPA downgrade']
N050: No. A mall is commercial real estate, so it gets only two years, twenty-four months. With thirty months, the loan must become an NPA.  [G: 'Answer: NPA — 30 months exceeds the 2-year (24-month) Non-Infra / CRE ceiling']

### abm/C19
N047: Now Vaishali closes this healthy file and opens a red one. Shirala Cold Storage has stopped paying. Its loan of one crore twenty lakh rupees is a Non-Performing Asset, NPA for short.  [S: Red NPA folder opened — 'Shirala Cold Storage · ₹1.20 crore · CERSAI-registered Equitable Mortgage']
N073: Now let us test these recovery rules on a case at Udgir Commercial Bank in Udgir, where Branch Manager Suryakant sits with Recovery Officer Sulabha and Credit Officer Pandurang. One borrower, Marathwada Dal Mills, has three bad loans.  [S: Udgir Commercial Bank, Udgir · Suryakant, Sulabha, and Pandurang reviewing NPA files]

### abm/C21
N039: Every borrower with five crore rupees or more from a bank is reported to it, every month. The report also says if the account is a Special Mention Account, one that has begun to run late.  [CRILC Monthly Reporting (RBI Stressed Assets Directions, 2025): Aggregate fund-based + non-fund-based exposure ≥ ₹5 crore · includes SMA status · crop]

### abm/C25
N018: Late up to thirty days, it is SMA zero. More than thirty and up to sixty, SMA one. More than sixty and up to ninety, SMA two.  [SMA-0: up to 30 days · SMA-1: over 30, up to 60 · SMA-2: over 60, up to 90]
N010: Now count with Faizan. The thirty-first of March is day one. So the thirtieth of April is day thirty-one. That night the loan becomes SMA one.  [31 March + 30 days = 30 April → SMA-1]
N011: Thirty more days, and it is thirtieth May. SMA two.  [+ 30 days = 30 May → SMA-2]
N012: Thirty more, and it is twenty-ninth June. That night, it becomes a Non-Performing Asset, an NPA. We also call it a bad loan.  [+ 30 days = 29 June → NPA (more than 90 days)]
N016: Thirtieth January. Then one day of January, twenty-eight of February and one of March: first March. And thirty days more is thirty-first March.  [30 January · 1 + 28 + 1 = 1 March · 31 March → NPA]
N022: So we begin only when the balance has stayed above the limit without a break for more than thirty days. Then it is SMA one. After sixty days, SMA two.  [Continuously above limit or drawing power: over 30, up to 60 days → SMA-1 · over 60, up to 90 → SMA-2]
N025: A cash credit becomes an NPA in three ways. It stays above the limit for ninety days. Or no money comes in for ninety days. Or some money comes in, but it is less than the interest of those ninety days. We say that the account is out of order.  [Out of order for 90 days: 1. continuously above limit / drawing power · 2. no credits · 3. credits less than the interest debited]
N026a: Two more go into this list: a bill purchased or discounted by the bank that stays unpaid for more than ninety days, and a limit that nobody has renewed for one hundred eighty days after its due date.  [Bill overdue over 90 days → NPA · limit not renewed within 180 days of the due date → NPA]
N030: Is the cash credit still a good loan? No. We classify the borrower, not the loan. If one is bad, all his loans in our bank are bad.  [Classification is BORROWER-wise: one NPA → all NPA]
N033: There is also the interest. On a good loan, the bank counts it as income even before it comes. On a bad loan, it counts only the cash that it really receives. And the interest it had already counted, but never got, must be taken back out of the profit.  [NPA: income on cash basis only · unrealised interest reversed]
N038: In the first twelve months, the loan is called sub-standard.  [Sub-standard: up to 12 months as NPA]
N041: After twelve months, it becomes doubtful. Now we cut the loan into two parts, the part that the security covers, and the part that it does not.  [Doubtful: after 12 months · split into secured and unsecured parts]
N043: For the covered part it depends on how long the loan has been doubtful. In the first year, twenty-five per cent. In the second and third years, forty. After that, one hundred.  [Secured part: Doubtful-1 (up to 1 year) 25 % · Doubtful-2 (1–3 years) 40 % · Doubtful-3 (over 3 years) 100 %]
N046: Sometimes the security itself disappears. If a bad loan's security is now worth less than half of what we had last valued, do not wait for twelve months. It is doubtful at once.  [Security below 50 % of the last assessed value → Doubtful at once]
N047b: There is a faster table too, accelerated provisioning. It is for companies with a director whose name stands more than once in the list of wilful defaulters. For the first six months nothing changes. After six months, fifteen becomes twenty-five, and for a loan without security, twenty-five becomes forty.  [Accelerated, 6 months to 1 year as NPA: secured 15 → 25 % · unsecured 25 → 40 % (infrastructure 20 %)]
N052: The third has been doubtful for two years. The loan is one hundred lakh, and the security is worth sixty. Forty per cent of sixty is twenty-four lakh. The other forty lakh has no cover, so all of it. Together, sixty-four lakh.  [File 3 (Doubtful-2): 60 × 40 % = 24 · 40 × 100 % = 40 · ₹64 lakh]
N058: Omkar has a doubtful loan with fifty per cent ECGC cover. He takes fifty per cent of the whole loan. That is the wrong start.  [Trap: cover on the whole loan ✗]
N060: See it with numbers. The loan is one hundred lakh rupees, in its first doubtful year. The security is worth forty lakh, and the cover is fifty per cent.  [Doubtful-1 · ₹100 lakh · security ₹40 lakh · cover 50 %]
N070: The seventy was asked only once, on the figures of September twenty ten.  [70 %: one-time, on gross NPA of 30 September 2010]
N072: Gajanan Spinning Mills has two loans. The term loan is eighty lakh rupees, and it became an NPA eighteen months ago. Its security is worth fifty lakh, and it has fifty per cent ECGC cover. The cash credit of twenty lakh is regular.  [Gajanan Spinning Mills · term loan ₹80 lakh, NPA for 18 months, security ₹50 lakh, ECGC 50 % · cash credit ₹20 lakh, regular]
N073: There is also another bad loan of fifty lakh rupees. Its security is now worth only four lakh. Five questions.  [Another NPA: ₹50 lakh · security now ₹4 lakh]
N075: Both are doubtful, in the first year. Twelve months were sub-standard, and six months are over since then. And the cash credit goes with it, because it is the same borrower.  [18 − 12 = 6 months → Doubtful-1 · both, same borrower]
N086a: SMA zero. All the arrears, in all his loans. And forty per cent on the covered part, one hundred on the rest.  [SMA-0 · all arrears, all facilities · 40 % and 100 %]

### abm/C26
N001: Two shops, one bank, one amount. Both owe Bhima Bank one crore forty lakh rupees, and both have stopped paying. The law will treat them very differently.  [Title card: C26 · Wilful Defaulters, Large Defaulters & Non-Cooperative Borrowers · Subtitle: RBI Commercial Banks Directions, 2025 (id=13144, updated]
N006: Sadanand. He did nothing wrong. A flood is not a wilful default, however big the loan is. And there is one more mistake, the word I. No branch officer can declare anybody a wilful defaulter, not even Tukaram. Two committees do that, and only after they hear him.  [1. A flood is not wilful · 2. The branch cannot declare: two committees do, after hearing him]
N016: There is also a minimum amount. A person is called a wilful defaulter only when the outstanding is twenty-five lakh rupees or more.  [Wilful defaulter: ₹25 lakh and above]
N017: There is one more name, and exams like to mix the two: a large defaulter. Here the amount is one crore rupees or more. And either the bank has filed a suit, or the account is already doubtful or loss.  [Large defaulter: ₹1 crore and above + suit filed, or doubtful / loss]
N020: Now, who decides on Tukaram? To be called a wilful defaulter closes every bank's door. So RBI does not leave it to one person. It wants two committees.  [Two committees: Identification → Review]
N023: Now let us look at the time limits. The bank must look at every Non-Performing Asset of twenty-five lakh rupees or more. If it finds signs of wilful default, it must finish the whole process within six months from the day the account became an NPA.  [NPA of ₹25 lakh and above: examine · signs found → finish within 6 months of NPA]
N029: Let us count these days for Tukaram. His account became an NPA on tenth April.  [Tukaram: NPA on 10 April]
N051: Now to Sangli, to Panchaganga Bank. Yashoda is the branch manager and Shreyas is the credit officer. The borrower is Dattaram Cold Storage. It owes sixty-eight lakh rupees and became an NPA on tenth March.  [Panchaganga Bank, Sangli · Dattaram Cold Storage · ₹68 lakh · NPA on 10 March]
N053: On twentieth October, Yashoda writes to a credit information company herself. Please mark this promoter as a wilful defaulter. Five questions.  [20 October: Yashoda herself writes to a credit information company]

### abm/C27
N021f: Now back to Sadanand's restructured loan: when does a restructured account become standard again? For a small firm like his, with loans below twenty-five crore rupees, after one year of clean payment counted from the first instalment — and he must never be late by more than thirty days.  [MSME below ₹25 crore: 1 year of satisfactory performance from the first payment due · never more than 30 days late]

### abm/C30
N072: Section twenty-nine A stops this. A wilful defaulter cannot give a plan. And a person cannot, if his company's loan has been an NPA for one year or more, unless he first pays all the overdue money.  [Section 29A bars: wilful defaulters · undischarged insolvents · disqualified directors · owner of an account that is NPA for 1 year or more, unless ov]
N073: For small companies, MSMEs, this rule is softer. If the owner is not a wilful defaulter, he may bid.  [MSME: relaxed for owners who are not wilful defaulters (Section 240A)]

### abm/D04
N050: Next, interest. On a bad loan the bank does not book interest until it comes. Will the auditor write a bad remark for that? No. Accounting Standard nine is about revenue, and it says the same: no income that you may never see.  [AS 9: interest not booked on NPA → no qualification by the auditor]

### abm/D11
N058c: One more number before the second rule. When does a loan become bad on the ground floor? For years it could be late for one hundred and eighty days. Since the end of March twenty twenty-six it is ninety days on every floor, the same as in a bank.  [NPA in the Base Layer: 180 → 150 (Mar 2024) → 120 (Mar 2025) → more than 90 days (31 March 2026)]

### abfm/A04
N034: Now let us look at our own trade through this window, says Ketan. Three clouds have hung over every bank for years. One, the economy slows down or the rates go up. Then good borrowers stop paying, everywhere at once, and the bad loans grow.  [Banking macro link 1: Economic downturns → higher systemic credit risk & NPAs]

### abfm/B08
N072: Take your own electricity bill of three months, and guess the next one twice. Once simply, and once with weights.  [Your task: SMA and WMA of your last 3 bills]

### brbl/A05
N040: It must also be on the stock exchange, and a scheduled bank for five years. And its loans must be clean. Not more than three per cent bad before provisions, and not more than one per cent after them.  [Also: listed · scheduled bank ≥ 5 years · gross NPA ≤ 3% · net NPA ≤ 1%]

### brbl/A06
N063: How much of the rest you may then pay out has its own table, and that comes in a later class, with the safety nets. The old papers ask there about a capital ratio of nine per cent, and a net NPA of five or seven. That rule is gone since twenty twenty-six.  [How much dividend? → later class · old test (CRAR 9%, net NPA 5% / 7%) repealed in 2026]

### brbl/A11
N038: And now he stops paying. Some people really cannot. And some could, and don't want to. The second kind has a name, wilful defaulter. From twenty-five lakh on, the bank must look into it.  [WILFUL DEFAULTER: can pay but does not, or misuses the money · outstanding ₹25 LAKH and above]
N040: A bank can't simply put somebody on such a list overnight. He gets a letter, and he has twenty-one days to answer. One committee looks at it. If it says yes, he can write to a second committee, within fifteen days. And this entire process must be completed within six months of the loan becoming an NPA.  [Show cause: 21 DAYS → IDENTIFICATION committee → representation 15 DAYS → REVIEW committee · within 6 MONTHS of becoming NPA]

### brbl/A12
N026: In old papers, the bank also had to have a capital ratio of ten per cent, and bad loans under seven per cent. This was the old list. If a question still has only the old figures, you know them.  [Older list: CRAR ≥ 10% · net worth ₹50 crore · gross NPA < 7%, net NPA ≤ 3% · profit last year and in 3 of the last 4]

### brbl/A13
N060: First, the bank must have its capital in order, before the payment and after it. And then you do not take the whole profit. You take away half of the net bad loans. This is the adjusted profit.  [1. Capital requirement met before AND after · 2. ADJUSTED PAT = PAT − 50% of net NPA, must be positive]
N066: In many old papers you see something different. Nine per cent capital in the last two years and in this year too, and net bad loans under seven per cent. Or nine only this year, if the net bad loans are under five. And at most forty per cent of the profit. This was the rule from two thousand and five. It ended in March twenty tw  [OLD (2005, ended 10 March 2026): CRAR ≥ 9% for 2 preceding years + this year · net NPA < 7% (< 5% if 9% only this year) · payout ≤ 40%]

### brbl/A23
N033: And if it grows up, can it become a bank like ours? Yes, it can apply. Then it must have been a good bank for five years, with a profit in the last two. Gross bad loans at most three per cent, and net at most one.  [SFB → UNIVERSAL BANK: 5 YEARS' good record, scheduled, listed · PROFIT in last 2 years · gross NPA ≤ 3%, net NPA ≤ 1%]

### brbl/A25
N027: Now, bad loans. At our bank, a loan is bad if nothing has been paid for more than ninety days. The finance companies had more time, one hundred and eighty. It was unfair, and it is over.  [NPA: overdue MORE THAN 90 DAYS: all NBFCs]

### brbl/A25b
N030: And fifth, if the farmer stops paying, the loan is bad in both books. Not good here and bad there. The one who sees it first tells the other by the end of the next working day.  [5. SAME CLASSIFICATION (SMA / NPA) at both, borrower by borrower · shared by end of NEXT WORKING DAY]

### brbl/A26
N017: And a loan is bad after ninety days, not after a hundred and eighty. That held from March two thousand and four.  [NPA: 180 → 90 DAYS (31 March 2004)]

### brbl/C05b
N002: Before the bank may use its special law, three words have to fit. A debt with a security behind it. A loan that the rules call bad. And a default. Today we'll test all three on this one page.  [SECURED DEBT · N-P-A · DEFAULT]
N014: No. Only after ninety days. The special mention accounts are the coughing, not yet the illness.  [✗ SMA is not N-P-A · N-P-A: overdue > 90 DAYS]
N029: An N-P-A. Only then is it a default by this law. Not on the first day after the instalment.  [N-P-A]
N031: Ninety. And here nobody needs an N-P-A.  [90 DAYS · no N-P-A needed]
N035: A secured loan isn't paid, and is an N-P-A. Or listed bonds aren't paid ninety days after a notice.  [1 secured debt unpaid + N-P-A · 2 listed debt securities unpaid after 90 days' notice]
N037: Five marks from Hunasagi. Siddamma has a dairy with cooling tanks. Hunasagi Canal Bank gave her a loan of one crore. The security's worth sixty lakh. On the first of June the account became an N-P-A. Jaffer has to work it out. Two years ago, the bank also gave a guarantee for her.  [Case · Hunasagi Canal Bank · loan ₹1 crore, security ₹60 lakh · N-P-A 1 June · also a bank guarantee · Siddamma, Jaffer]
N062: Secured debt, N-P-A, default. Fifteen, twenty-five, twenty. A secured loan that's an N-P-A, or listed bonds, ninety days after a notice.

### brbl/C06
N042: Five marks from Lingasugur. Mallamma prints cloth. Her loan is an N-P-A. On the fifth of July, Lingasugur Hill Bank sends her a notice. In it there's the amount, and then the words, all your assets. Her neighbour Murthy, who guaranteed the loan, gets nothing. On the twentieth of July the bank receives her objection. It answers o  [Case · Lingasugur Hill Bank · notice 5 July: amount + 'all your assets' · guarantor Murthy not notified · objection received 20 July · bank's reply 8 ]

### brbl/C21
N042: Now let's test five marks with a case study from Savanur. Savanur Cold Store Private Limited is a small firm in insolvency. Neelima runs the process. On day a hundred seventy, the committee wants ninety days more. The first call for offers has gone out, and then the owner makes peace with ninety-two per cent of the lenders. Ther  [Case · Savanur Cold Store Private Limited, MSME · Neelima · day 170 · peace with 92% after the invitation · Yusuf: WILFUL DEFAULTER · supplier 40 / 55]

### ppb/B02
N034: And what if nobody pays anything into a cash credit or an overdraft for ninety days? Then it is out of order, and the loan turns bad.  [No proper credits for 90 DAYS → OUT OF ORDER → NPA]

### ppb/B07
N043: Now one difference that many people miss. A loan on a deposit does not become an N-P-A while the deposit covers it. A gold loan can, although the gold is in our safe.  [Gold loan: becomes an NPA like any other loan, even with enough gold]

### ppb/B08b
N015: And it must be exact. Each due date. How much of every payment is interest, and how much is the loan itself. And with an example, on which day he would become overdue, and on which day a bad loan.  [Exact DUE DATES · principal / interest split · examples of SMA and NPA dates]

### ppb/B10
N003: Not on the first day. Anybody can forget. RBI gives a term loan ninety days. If it is overdue for more than that, it is an N-P-A.  [TERM LOAN: interest or instalment overdue for MORE THAN 90 DAYS → NPA]
N009: On the way there are warning steps, and we meet them properly in another class. After thirty days, and after sixty days, we get worried.  [Early warning: after 30 days · after 60 days (Special Mention Account, SMA)]
N010: Counting forward to the ninety-first day brings us to the twenty-ninth of June. If nothing has come by the evening of that day, the loan is an N-P-A.  [Due 31 March → NPA on 29 JUNE]
N019: He is inside his limit, yet the account is still out of order because six thousand is less than ten thousand.  [Test 3 → out of order → NPA]
N020: There is also a renewal rule for overdraft and cash credit accounts. Such a limit is given for one year, then we review and renew it. Suppose nobody renews it. After one hundred and eighty days from the due date, it becomes an N-P-A, even if he pays every rupee on time.  [Limit not REVIEWED / RENEWED within 180 DAYS from the due date → NPA]
N031: No. All of them turn bad together. We do not judge the loan, we judge the borrower. The books say, borrower-wise, not facility-wise.  [BORROWER-WISE, not facility-wise: all facilities become NPA]
N035: Not yet. We must first ask the Government to pay. Only if it says no, the loan becomes bad.  [NPA only when the Government REPUDIATES its guarantee]
N044: Out of order for more than ninety days, so it is an N-P-A.  [NPA]

### ppb/B10b
N003: No. The older a bad loan is, the less will come back. So there are three boxes, three kinds of bad assets: substandard, doubtful, and loss.  [SUBSTANDARD · DOUBTFUL · LOSS]
N005: Channappa's loan became bad on the twenty-ninth of June twenty twenty-six. For the first twelve months it lies in the first box.  [SUBSTANDARD: NPA for up to 12 MONTHS]
N007: Once it has stayed there for twelve months, it moves on to the second box. Now it is doubtful.  [DOUBTFUL: after 12 months in substandard]
N008: Inside this box there are three shelves. The first year is D one. The second and the third year are D two. And everything older is D three.  [D1: up to 1 year doubtful · D2: 1 to 3 years · D3: more than 3 years]
N014: Does it still wait twelve months in the first box? No. If less than half of the security is left, it goes straight into the doubtful box.  [Security below 50 % of its last assessed value → straight to DOUBTFUL]
N017: Doubtful. Thirty per cent is below fifty, but above ten.  [30 % → doubtful]
N029: At four o'clock the inspector wants a calculator. How much of the whole bank's lending is bad? For that there are two numbers, and both are in the newspaper every three months.  [GROSS NPA RATIO · NET NPA RATIO]
N035: But the bank has already put money aside for these bad loans, thirty-five crore. Such money is called a provision. So what still hurts is only the rest. That is the net N-P-A.  [NET NPA = gross NPA − PROVISIONS held for NPAs]
N039: Twenty-five divided by nine hundred and sixty-five, times one hundred. That is two point five nine per cent.  [Net NPA ratio = 25 ÷ 965 × 100 = 2.59 %]
N049: And the whole bank: advances five hundred crore, bad loans twenty, put aside for them ten. Give me the gross ratio, and the net N-P-A in crore.  [Q4. 500 · 20 · provisions 10 → gross ratio? net NPA?]

### ppb/B11
N023: After twelve months it moves into the doubtful box. And here one new idea is important. We cut the loan into two pieces. The piece that the security covers, the secured part. And the piece that hangs in the air, the unsecured part.  [DOUBTFUL: split into SECURED part and UNSECURED part]
N025: For the secured piece it depends on the doubtful shelf: first year, D-one, twenty-five per cent; second and third year, D-two, forty per cent; after three years, D-three, one hundred per cent.  [SECURED part: D1 (up to 1 year) 25 % · D2 (1–3 years) 40 % · D3 (over 3 years) 100 %]
N063: Basamma sells one umbrella to our clerk Thimmaiah, just when the sun comes out. For next year, she says.  [Next: guaranteed loans, wilful defaulters, write-off]

### ppb/B11b
N002: He sells such mats to Europe. A buyer did not pay, and so he could not pay us. His loan of eight lakh is doubtful, on the first shelf. The security is worth three. And E-C-G-C, the export insurer, covers seventy-five per cent of the rest. That was your sum for the way home.  [Homework: loan 8 lakh · security 3 lakh · ECGC 75 % of the rest · D1]
N008: What E-C-G-C will pay, we need not put aside. But only when the loan is doubtful. In the first box, substandard, we may not take it off.  [ECGC cover deducted only in the DOUBTFUL stage, NOT in substandard]
N010: He owes four lakh. The security is worth one and a half. The fund covers half of what is left. And he is on the second doubtful shelf, where security needs forty per cent. How much do we put aside? Take your time.  [Loan 4 lakh · security 1.5 lakh · CGTMSE 50 % · D2 → provision?]
N021: There is one more extra, and it is a kinder one. After a flood we may restructure a loan, that is, give the borrower new dates. For such a loan we put aside another five per cent.  [Restructured after a NATURAL CALAMITY: additional 5 % · returns when 20 % is repaid]
N028: And it speaks only about bad loans. Not about the interest margin, not about the borrower's own money, not about old machines.  [PCR relates only to NPAs · NOT: NIM, margin money, depreciation]
N029: At some point Gowri looks at a loan that is ten years old. The tin is full for it, one hundred per cent. Every year it stands in our books and looks ugly.  [Old NPA, fully provided]

### ppb/B12
N003: Nobody should wait until a loan is dead. So RBI has put three steps before it.  [Before NPA: SPECIAL MENTION ACCOUNT (SMA), 3 steps]
N004: On the first step a term loan is late by up to thirty days. That is a Special Mention Account, S-M-A zero.  [SMA-0: overdue up to 30 DAYS]
N005: On the second it is more than thirty, up to sixty. S-M-A one.  [SMA-1: more than 30, up to 60 DAYS]
N006: And on the third, more than sixty, up to ninety. S-M-A two. After that comes the N-P-A.  [SMA-2: more than 60, up to 90 DAYS → then NPA]
N007: A cash credit or an overdraft has only two of these steps. There is no S-M-A zero for it.  [CASH CREDIT / OVERDRAFT: only SMA-1 and SMA-2, NO SMA-0]
N010: One.  [SMA-1]
N012: Two.  [SMA-2]
N014: S-M-A two. And five days later, on the thirtieth of June in the evening, he is an N-P-A, if you count as RBI does.  [SMA-2 · NPA at day-end of 30 June (RBI's count: due 31 March → NPA 29 June)]
N021: Each bank writes the steps of S-M-A into it. The big report goes out once a month, within fifteen days after the month is over.  [CRILC-MAIN: MONTHLY, within 15 days of month-end]
N029: And how long may a bank think about it? Six months, after the loan has become an N-P-A.  [Identify within 6 MONTHS of the account becoming NPA]
N030: Now there is a second list, and the two are mixed up on purpose in the paper. The large defaulter. There it begins at one crore. And we have sued him, or his loan is already doubtful or lost.  [LARGE DEFAULTER: Rs 1 CRORE and above + suit filed, or doubtful / loss]
N036: RBI looks at three things there. Is there enough capital? How many bad loans are left after the provisions, the net N-P-A? And how much has the bank lent and invested compared with its own capital? That is the leverage.  [3 parameters: CAPITAL · ASSET QUALITY (net NPA) · LEVERAGE]
N044: S-M-A two.  [SMA-2]

### ppb/B12b
N029: Can another bank buy Siddappa's loan too? It can. And here an old rule sits in many heads. The loan had to be bad for two years first, twenty-four months.  [Old rule, sale to another bank: NPA for at least 24 MONTHS]

### ppb/B21
N038: And if nothing grows? You know from the class with the red circle that we do not count ninety days for him. Short crops have two seasons, long crops one.  [NPA: short-duration crop 2 crop seasons · long-duration crop 1 season]

### ppb/B22c
N031: If she pays late, both of us must classify her loan in the same way. One cannot call it good, and the other one bad.  [Same classification (SMA / NPA) in both books, borrower by borrower]

### ppb/B24
N053: And one last thought, for our own books. You know that for a bad loan we must put money aside. If it has been doubtful for more than a year, it is forty per cent of the secured part, and all of the unsecured part.  [DOUBTFUL, 1 to 3 years: 40 % of the secured part · 100 % of the unsecured part]

### ppb/BR
N051: S-M-A one. Up to thirty days it is zero, up to sixty one, up to ninety two.  [SMA-0 to 30 · SMA-1 to 60 · SMA-2 to 90]
N055: Up to twelve months. Then it is doubtful.  [SUBSTANDARD to 12 months → DOUBTFUL → LOSS]
N059: Forty. In the first year twenty-five, after the third one hundred.  [DOUBTFUL: 25 · 40 · 100 % · unsecured part always 100 %]

### ppb/D04
N009: Not only for buying. Suppose that you have shares of a firm, and you know that tomorrow it will be called an N-P-A. You sell them today, quickly.  [Selling before bad news (NPA) = also insider trading]

### rbwm/A02b
N056: Three steps, thirty days each. From day one to day thirty, it is S-M-A zero.  [SMA-0: 1 to 30 days overdue]
N057: From thirty-one to sixty, S-M-A one. From sixty-one to ninety, S-M-A two.  [SMA-1: 31 to 60 · SMA-2: 61 to 90]
N058: And after that? When a term loan is overdue for more than ninety days, it is a non-performing asset, an N-P-A. A term loan is a loan paid back in instalments over a fixed time.  [TERM LOAN overdue MORE THAN 90 days → NPA (rule since 31 March 2004)]
N059: Mind the edge. On the ninetieth day it is still S-M-A two.  [Day 90: still SMA-2 · day 91: NPA]
N061: S-M-A zero, S-M-A one, and N-P-A.  [SMA-0 · SMA-1 · NPA]
N063: There, a few days over the limit are normal. So for cash credit and overdraft there is no S-M-A zero. It starts with S-M-A one, when the account has been over the limit for more than thirty days.  [CASH CREDIT / OVERDRAFT: no SMA-0, only SMA-1 and SMA-2]
N074: No. It is S-M-A two. It becomes an N-P-A after more than ninety days.  [SMA-2]

### rbwm/A05b
N041: Third, stop the leak before the roof falls in. Look carefully before you lend. And when an instalment is even one day late, call the borrower immediately.  [Good appraisal BEFORE · follow-up from day 1 (SMA) · quick recovery]

### rbwm/B18
N027: Up to thirty days. S-M-A zero.  [SMA-0: up to 30 days]
N028: More than thirty, up to sixty. S-M-A one.  [SMA-1: more than 30, up to 60 days (asked 15 times)]
N029: More than sixty, up to ninety. S-M-A two.  [SMA-2: more than 60, up to 90 days]
N030: And beyond ninety days the loan is a non-performing asset, N-P-A. We shall go there in the next class.  [More than 90 days → NPA]
N033: S-M-A one.  [SMA-1]
N034: Overdraft and cash credit accounts have no S-M-A zero. Their balance goes up and down anyway, so the count begins with S-M-A one.  [Cash credit, overdraft: only SMA-1 and SMA-2]
N038: It is S-M-A two. The size does not matter.  [SMA-2, any size]
N057: S-M-A one.  [SMA-1]

### rbwm/B18b
N006: More than. On day ninety it is still a warning. On day ninety-one it is N-P-A.  [Day 90: SMA-2 · day 91: NPA]
N011: And out of order for ninety days means N-P-A.  [Out of order 90 days → NPA]
N023: One type of loan is spared. If someone borrows against his own fixed deposit or life insurance policy, and enough value is left to cover the loan, it does not become N-P-A.  [Exception: loans against own TERM DEPOSIT, NSC, KVP, LIFE POLICY with enough margin]
N024: Now the bad loan goes through three rooms, three classes of N-P-A. The longer it stays unpaid, the further back it goes.  [Three classes]
N025: The first is called substandard. There it stays for up to twelve months.  [1. SUBSTANDARD: NPA for up to 12 MONTHS]
N026: Then it goes on. A loan that has been substandard for twelve months becomes doubtful.  [2. DOUBTFUL: after 12 months as substandard]
N031: Doubtful, in the first year. Until the end of June it was substandard.  [12 months substandard (to June 2025), then DOUBTFUL, D1]
N033: Still doubtful, but now in D-two.  [D2 (doubtful for more than 1 year)]

### rbwm/B18c
N024: Fifty thousand. N-P-A, substandard, without security.  [25 % = Rs 50,000]
N035: Now all together. The bus loan has become doubtful, in the first year. Six lakh are owed, and the bus now brings only four.  [Owed Rs 6 lakh · bus Rs 4 lakh · D1]

### rbwm/B19
N041: This is a wilful defaulter. From twenty-five lakh upwards.  [WILFUL DEFAULTER: dues of Rs 25 LAKH and above]
N043: And the bank must have decided within six months after the loan has become N-P-A.  [Decide within 6 MONTHS of NPA]
N066: Siphoning. And yes, as it is above twenty-five lakh.  [Siphoning · wilful defaulter]

### rbwm/D09
N037: Its net bad loans may be at most three per cent, and it must have made a profit for three years.  [Net NPA at most 3 % · profit in 3 years]

### rbwm/D10
N056: The third is a pension fund, and this is not the pension the bank pays out for the Government. A bank may run one, but only through a subsidiary, a company of its own. And the bank must pass three tests. The first is its own money, the net worth. It must be at least five hundred crore. For insurance it was a thousand. The second  [PENSION FUND through a subsidiary: net worth Rs 500 CRORE · net NPA at most 3 %]

### ieifs/A16
N052: And third, bad loans must become fewer. After provisions, below five per cent by the year two thousand, and three per cent by two thousand and two.  [3. NET NPA: below 5% by 2000 · 3% by 2002]

### ieifs/D06
N015: A bank wanting to run a primary dealer department needs stricter numbers: a thousand crore in net owned fund and at least a nine per cent capital ratio, plus net bad loans under three per cent and three years of profit.  [BANK: net owned fund Rs 1,000 CRORE · CRAR 9% · net NPA under 3% · profit for 3 YEARS]

### ieifs/D20
N055: What if the customer is late? Ninety days after the due date the bank must count it as a bad asset, an N-P-A.  [Not paid 90 DAYS after the due date: NPA]

### ieifs/D37
N038: For the bigger steps the bank must be healthy. Profit in the last three years, and net non-performing assets, that is, net bad loans, of not more than three per cent.  [HEALTHY: PROFIT in 3 years · NET NPA at most 3%]

### afm/A11
N030: The exam gives you cases of this again and again. Stock at the lower of cost and market. Money set aside for customers who may not pay. A reserve for bad days.  [STOCK at the lower of cost and NRV · PROVISION for doubtful debts · CONTINGENCY reserve]
N058: Now something for us bankers. On a good loan we count the interest day by day. On a bad loan, an N-P-A, we count it only when the money is really there.  [BANK: good loan = ACCRUAL · NPA = only when RECEIVED]

### afm/A18b
N040: Two more entries of this kind you know already. The depreciation of the year, and a provision for debts that may never be paid.  [also ADJUSTING entries: DEPRECIATION · PROVISION for DOUBTFUL DEBTS]

### afm/B02
N050: Two lakh is left. From experience, five per cent of this amount will not be recovered. She sets that aside.  [PROVISION for DOUBTFUL DEBTS 5%]

### afm/B16
N044: From then on only what really comes in counts, cash. And any interest we already booked, but never received, we reverse. Even if the government has guaranteed the loan.  [NPA: only on CASH basis · unpaid interest already booked: REVERSED · also with a GOVERNMENT guarantee]
N047: The bad loan now goes down a staircase. For the first twelve months it is substandard.  [SUBSTANDARD: NPA up to 12 MONTHS]
N053: For a substandard asset, the provision is fifteen per cent of the whole loan. And if there was no security from the beginning, it is twenty-five per cent.  [SUBSTANDARD: 15% of the total · UNSECURED: 25% (infrastructure with escrow: 20%)]
N058: And on the secured part, the provision rises with how long it stays doubtful: twenty-five per cent in the first year as doubtful, forty per cent from one to three years, and one hundred per cent after three years.  [SECURED part: up to 1 year 25% · 1 to 3 years 40% · more than 3 years 100%]
N076: Another one, ten lakh, has been doubtful for two years, security six lakh.  [DOUBTFUL 2 years · 10 lakh · security 6 lakh]
