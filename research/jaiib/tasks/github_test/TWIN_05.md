# TWIN_05: Payments: UPI, RTGS, NEFT, cards, prepaid: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_05.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/A02
N005: It stays with a bank in New York, and the father's dollars never fly anywhere either. Only the record moves. Hold that picture, because questions on these accounts, on SWIFT and on RTGS came up in three of the seven recent exams we checked.
N040: In Britain, CHAPS, the Clearing House Automated Payment System, run by the Bank of England, sterling and gross. In Europe, T two, the euro payment system, run by the Eurosystem, which is the European Central Bank with the euro countries' central banks. It replaced the older TARGET two in March twenty twenty-three. Euro and gross
N040c: One older name still turns up from legacy textbooks: RTGS plus, Germany's former hybrid euro real-time gross settlement system run by the Deutsche Bundesbank before Europe moved to TARGET two and then to today's live platform, T two, in March twenty twenty-three.
N041: First, RTGS, Real Time Gross Settlement, run by RBI. Each payment settles on its own, at once. Open twenty-four by seven since December twenty twenty. Minimum two lakh rupees, no maximum.
N043a: Now a detail people often mix up. Who built RTGS? IDRBT, the Institute for Development and Research in Banking Technology, set up by RBI in Hyderabad. It also built SFMS and the banks' private network, called INFINET, the Indian Financial Network. RTGS went live in March twenty-oh-four. Yet RBI owns and runs it.
N040d: Payment-system traps are usually one-word swaps inside a statement, calling CHAPS a net system, tying CHIPS to the Federal Reserve, or slipping day-end net settlement into an RTGS statement.
N044: One RTGS rule to keep clear. The receiving bank must credit the customer within thirty minutes. If it can't, it returns the money within one hour.
N048: No. RTGS starts at two lakh, so he uses NEFT.
N059f: Step three, connect the RTGS rule on the board. Your branch sends those thirty-three lakh sixty-four thousand six hundred thirty-two rupees to Mr. Rao's account at another bank via RTGS, eligible because it's well above the two lakh rupee minimum. Suppose the receiving bank fails to credit him within thirty minutes or return the
N062e: Alongside SRVA for rupee trade, there is a regional clearing mechanism to know: the Asian Clearing Union, or ACU, set up in nineteen seventy-four and headquartered in Tehran to settle regional trade payments among member central banks.

### bfm/A19
N044: Capped at one hundred percent of A, rounded up to the nearest hundred, paid via NEFT or RTGS within thirty days. Let's calculate one.

### bfm/A21
N057a: The AD categories came up in July twenty twenty-four, and December twenty twenty-four asked what an AD Category-One bank needs to become a trading and clearing member on an exchange's currency segment.

### bfm/A22
N016: India's Next Generation RTGS adopted ISO two-zero-zero-two-two in December twenty thirteen, the first large-value system worldwide to do so.
N045: For small customers, RBI's FX-Retail platform, run by CCIL, the Clearing Corporation of India Limited, since August twenty nineteen, lets them buy or sell dollars at live market rates, free of platform charges up to fifty thousand dollars a day.
N053: Abroad, NPCI International linked UPI with Singapore's PayNow in February twenty twenty-three, and UPI now works in more than ten countries.
N054: Multilaterally, RBI joined BIS Project Nexus in June twenty twenty-four to interlink UPI with four ASEAN fast payment systems.

### bfm/AR
N071p: In FETERS every transaction carries a purpose code: why did this money move? The bank uploads it on RBI's portal, bop dot rbi dot org dot in. Payments abroad by card and UPI go in a separate one, FETERS Cards, every month, within seven working days.  [FETERS: fortnightly, purpose codes, bop.rbi.org.in · FETERS-Cards: monthly, within 7 working days]

### bfm/B06
N027: Personal loans are kept out of regulatory retail. Since November twenty twenty-three, consumer credit including personal loans carries one hundred and twenty-five percent, and credit card dues carry one hundred and fifty percent. Housing, education, and vehicle loans sit outside that consumer-credit hike. A personal loan against
N053: One update from July twenty twenty-six. When a bank issues an irrevocable payment commitment, which is a binding promise to a stock exchange's clearing house that the bank will pay for a client's share trades come what may, that counts as a financial guarantee with a hundred percent factor, and capital is held only on the capita
N080: Two recent updates from twenty twenty-five and twenty twenty-six to keep on one mental card. Under the Emergency Credit Line Guarantee Scheme, ECLGS, version five, from June twenty twenty-six, the risk weight is zero percent on seventy-five percent of the guaranteed portion. And a clearing-member bank's trade exposure to a quali

### bfm/B14
N001: Picture a Friday night when funding markets freeze overnight and depositors start pulling money out through UPI and mobile banking apps for thirty straight days.
N038: Retail and Small Business Customer deposits enabled with Internet and Mobile Banking, or IMB, including UPI, now carry an extra two point five percent run-off buffer. Remember a Small Business Customer, or SBC, is a non-financial small business with aggregate funding up to seven point five crore rupees.
N047p: And money that a company must keep with the bank for its clearing, custody or cash management does not run so easily. These operational deposits take twenty-five percent, or only five percent if they are insured.  [Operational deposits: 25 % · insured 5 %]

### bfm/B14b
N015: Next is the fifty percent ASF slab: unsecured non-financial corporate funding under one year, operational deposits kept for clearing, custody, or cash management, sovereign or public-sector funding under one year, and other wholesale funds maturing between six months and one year.
N026: Performing loans of one year or more with risk weight above thirty-five percent, gold, non-HQLA securities of one year or more, and upfront cash security, called initial margin, posted to a central counterparty clearing house, or CCP, take eighty-five percent. At the top, non-performing assets, fixed assets, and assets encumbere
N058: BLR six captures daily intraday peak usage, start-of-day available intraday liquidity, time-specific obligations, and total payment throughput settled through RBI's Real Time Gross Settlement system, RTGS, and the Clearing Corporation of India, CCIL.
N060: Both ratios apply equally to foreign banks operating through branches in India, and genuine operational deposits for clearing, custody, and cash management earn fifty percent ASF rather than zero.

### bfm/C03
N054: Primary auctions settle T plus one directly in RBI books; CCIL, the Clearing Corporation of India, clears secondary trades on Delivery versus Payment Three, DvP-three, where both bonds and cash net out simultaneously.

### bfm/C04b
N012: RTGS stands for Real Time Gross Settlement. It settles fund transfers continuously, one by one, without any netting.
N014: Note the limits: RTGS carries a minimum of two lakh rupees, and no upper ceiling set by RBI.
N014b: July twenty twenty-four asked this as a three-statement question, planting a false line that RTGS settles on a day-end net basis. We will test that exact trap in our closing round.
N015: RTGS began operations on twenty-sixth March two thousand four, and has run twenty-four by seven since fourteenth December two thousand twenty.
N015a: Watch one date trap: RBI's live launch date is twenty-sixth March two thousand four, with customer transfers from twenty-ninth April, while the IIBF book says fully activated in October two thousand four. So if a question asks when RTGS was fully activated, pick October; if it asks when it began, pick March.
N015b: Also separate who owns RTGS from who built its wires. RBI owns and operates RTGS. When July twenty twenty-four asked which institution developed RTGS, the exam answer is IDRBT, the bank technology institute in Hyderabad.
N017: No. NEFT uses Deferred Net Settlement, grouping transfers into forty-eight half-hourly batches every single day.
N018: Batches run from twelve-thirty at night to midnight on all days, twenty-four by seven. NEFT launched in November two thousand five.
N021: Watch one exception: a walk-in customer without a bank account may remit cash via NEFT up to fifty thousand rupees per transaction.
N023a: And when should NEFT money reach the other account? Within two hours after its batch is settled.  [NEFT: credit within 2 hours of batch settlement]
N024: RBI waived its processing fee in July two thousand nineteen, and online NEFT is free for savings bank account holders.
N025: For large transfers, any non-individual RTGS or NEFT of fifty crore rupees or more requires a twenty-character Legal Entity Identifier, or LEI.
N026: In India, LEI is issued by Legal Entity Identifier India Limited, LEIL, a subsidiary of CCIL. Also remember RTGS uses a twenty-two-character Unique Transaction Reference, or UTR, code.
N027: Under RTGS, the beneficiary bank must credit within thirty minutes, or return uncreditable funds within one hour, or before end of day, whichever is earlier.
N028: If a bank delays returning an RTGS payment, it must pay automatic compensation at the current Repo Rate plus two percent.
N029: Let us calculate one. A client sends fifty lakh rupees via RTGS; the account is closed, and return is two days late.
N032: Two thousand one hundred ninety-one rupees seventy-eight paise. Watch the trap: Bank Rate plus three percent is for CRR shortfall, never for RTGS.
N036: Yes, LEI applies to both RTGS and NEFT from fifty crore rupees upward. Hold the two pipes in one line: RTGS is gross and instant from two lakh, while NEFT is batched and net across forty-eight daily windows.
N041a: Three names, three clear jobs: IDRBT built the wires, IFTAS runs them today, and RBI owns and operates RTGS itself.
N083: Watch Section thirty-four: stock exchanges and clearing corporations set up under stock exchanges sit outside this Act.
N098h: Two and three only. Day-end net is NEFT's batching, never RTGS.
N098j: IDRBT, not IFTAS which runs the wires today, and not RBI which owns and operates RTGS.
N098n: No. Section four requires RBI authorisation for any payment system, and Section thirty-four carves out only stock exchanges and clearing corporations set up under them.
N099: All four layers of India's payment plumbing are now locked in: RTGS and NEFT on the rupee pipes, INFINET and SFMS on the wires, NDS-OM and CCIL on net DvP Three, and the PSS Act with the six-member PRB.
N101: One quick review before next time: jot down the launch years of NDS, RTGS, NDS-OM, and NEFT without peeking.

### bfm/C05
N003: Keep that guess. First, last class's homework: the launch years of NDS, RTGS, NDS-OM and NEFT. Say all four before I do.
N003a: NDS in February two thousand two, RTGS in March two thousand four, NDS-OM in August two thousand five, and NEFT in November two thousand five.

### bfm/C08b
N038a: Non-retail firms, such as companies with at least five hundred crore net worth, face no purpose limit, with one exception: Modified MIFOR is a rupee rate built from the dollar overnight rate and dollar-rupee forward premium, and swaps on it are hedging only for everyone. Standard rupee rate swaps are reported to CCIL, the Cleari

### bfm/D01
N038b: Quick assets are the ones that turn into cash soon. So take the current assets, and leave out the stock and the prepaid expenses. A trader has current assets of six hundred, with stock one hundred fifty and prepaid thirty. Current liabilities are three hundred. The current ratio is two. For the liquid ratio, six hundred minus on
N084a: And credit card dues: what a cardholder owes the bank is a loan, so it sits in Schedule nine Advances, as unsecured, never in Other Assets. Which instrument counts as a loan or advance was asked in June twenty twenty-three.
N111m: Credit card dues are advances in Schedule nine, unsecured. The guarantee sits below the total, in Schedule twelve.

### bfm/D03
N047d: Credit card dues usually have no security at all, so a sub-standard card account takes twenty-five per cent.

### bfm/D07
N032: It takes only current and savings deposits, up to two lakh per customer. It cannot lend, and it cannot issue credit cards.

### abm/A03
N014: Your turn on the basic calculator. Over four mornings, Farooq counts fifteen, twenty-one, twenty-seven, and thirty-three cash-counter tokens. Find the arithmetic mean.
N015: Press one five plus two one equals — thirty-six. Plus two seven equals — sixty-three. Plus three three equals — ninety-six. Divide four equals — twenty-four tokens. Checking a second way: the numbers rise evenly by six, so fifteen plus thirty-three is forty-eight, divided by two gives twenty-four.
N029: Dheeraj puts a five-row table of forty days of Lucknow's NEFT — National Electronic Funds Transfer — daily voucher totals in lakh rupees on the board. There are five rows, so follow along with me row by row.
N034: Finally, divide by the total count of forty days. Press divide, four zero, equals — thirty-five point five. Lucknow's average daily NEFT volume is thirty-five point five lakh rupees.
N038: Look at how it works as our second check on that same NEFT table. Pick the middle midpoint thirty-five as your assumed mean, and call it A. Since every class width is ten, call that common width i.

### abm/A06
N053: Now your turn with four numbers: daily cheque-clearing counts at Lucknow's counter over four days are twelve, sixteen, twenty, and thirty-two. Find the mean deviation from the mean and its coefficient.

### abm/A07
N026: Your turn at the basic calculator. Five days of cheque-clearing delays at a rural counter are six, eight, ten, twelve, and fourteen minutes. Compute the arithmetic mean, the population standard deviation, and the sample standard deviation. Stop the video and take the time you need.

### abm/A08
N007: Where does Farooq see a balanced curve at Lucknow? Look at routine cash-counter service times on a normal weekday: most tokens clear right around four minutes, with roughly equal small counts clearing faster at two minutes or slower at six minutes.

### abm/A11
N081: Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent—zero point zero one—bounce probability, and we are given e to the minus two equal to zero point one three five three.
N085: Try one fast Poisson approximation yourself: five hundred new debit cards are issued with a defect rate of zero point zero zero two, and e to the minus one is given as zero point three six seven nine; find the probability that zero cards are defective.

### abm/A12
N036: For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.

### abm/A17
N061: Farooq inspects four hundred debit cards and finds two hundred and fifty-six are active on digital channels; find the sample proportion, the Standard Error of the proportion, and the ninety-five per cent Confidence Interval.

### abm/A22b
N026: Now back to Alka's Lucknow table for step five: building the new pivot row and clearing the other row. Never stare at the whole table — work one row at a time.

### abm/A23
N033: Time to put all of this to work in a five-question exam-style case at a fresh branch. Srinath, Padmaja and Raghuram work at Musi Commercial Bank in Warangal. Their forex desk stocks thirty prepaid travel cards every morning; each card sold earns eighty rupees of net fee income, while each unsold card at day-end costs twenty rupe

### abm/B01
N049: Their third stop is the cheque clearing bay, and something looks odd. Four veteran clerks who used to clear batches faster than anyone in the zone were split across two separate floors last week. Even with the same machines and pay, their speed has dropped by a third.

### abm/B03
N127: Back at Narmada Bank's Chennai learning centre, three months later, Lakshmi pins a fresh branch report next to those green feedback sheets. Imran is back at his counter, guided by a mentor, clearing Know Your Customer checks calmly, and his branch's audit exceptions have finally dropped — all four rungs of Kirkpatrick's ladder c

### abm/B12
N096: Item Two — staying calm when staff panic — sits below the waterline as a Trait, and it is a competency. The trap is Item One, clearing reconciliation, which is a task-focused Skill above the waterline — that is competence, not a hidden behavioural trait.

### abm/C12
N031: Four special exposures stay outside this minimum loan component rule altogether: intra-day credit facilities, the Food Credit Consortium, Central Counterparties — the clearing houses that settle market trades — and credit facilities given by overseas branches of the bank.  [Exempt from 60% WCL rule: Intra-day credit · Food Credit Consortium · Central Counterparties · Overseas branches]

### abm/C14
N029: Now look at one special rule that past exams ask about: bank guarantees issued on behalf of stockbrokers or commodity brokers to stock exchanges or clearing houses.  [C: Broker BG Collateral Card (RBI Credit Facilities Directions 2025, updated Oct 2026) — Client margin / deposit BG: ≥50% collateral (≥25% cash) · Pro]

### abm/C24
N039a: And every such deal between two parties must be reported to the Clearing Corporation, CCIL, within thirty minutes.  [Report to CCIL trade repository within 30 minutes]

### abfm/A01
N039: Step four: once the teams start work, Ranjani holds daily huddles, clears doubts, motivates tired staff, and praises the first branches that settle in smoothly. Leading, guiding, and motivating people day to day is Directing.  [4. Directing: daily huddles, clearing doubts, motivating, leading]

### abfm/A02
N020: One morning a clerk ran a paper slip up six floors for permission to fix a minor clearing date, and ran it six floors back down.  [Slip climbs 6 floors up and down]
N041: Harsha tries. By the kind of work, home loans here and crop loans there: that is purpose. By the skill or the machine, like one centre that does all the clearing: that is process. By the customer, like farmers in one and pensioners in another: that is persons. And by the district: that is place.  [Gulick's 4Ps: Purpose | Process | Persons | Place]
N048: Instead, Mrs. Kamat asked why each one disliked that desk. One had to drop a child at school. The other could not read the small print any more. So one now gives out the tokens from early morning, the other takes the counter after the school run, and both are happy.  [Creative win-win roster]

### abfm/A06
N026: If it is something big, with many tasks and many people and its own money, it is called a programme. Think of Kisan Credit Cards for the whole district. A smaller piece of it, with one clear end, is a project. The one camp in Navalgund, for example.  [PROGRAMME: big, one-time, brings goals, tasks, people and money together · PROJECT: smaller, one clear end]

### abfm/D15
N004: Follow a customer through the bank. He wants a loan, but he's never had one. No old file, no score. Earlier that meant no. Now the machine looks at other traces.  [1 CREDIT: no credit history → ALTERNATE DATA: UPI, GST, electricity bills, Account Aggregator]
N056: A case, five marks. Aravalli Small Finance Bank has two machines from a supplier. The first decides on loans, with U-P-I data and postal codes. Gender has been deleted. For eighteen months nobody has checked it, and more and more loans go bad. The second one advises savers. Devendra looks after the risk, Sunita after the custome  [ARAVALLI SMALL FINANCE BANK: loan model ( UPI, postal code, no gender ), 18 months unchecked · robo-advisor]

### brbl/A12
N006: Two kinds of people do not need it. A collection agent who is properly appointed, and companies of one group which pay each other. And the stock exchanges have their own law, so this Act does not cover them.  [Exempt: appointed collection agents, group companies among themselves · stock exchanges and their clearing corporations: outside the Act (s. 34)]
N009: One small figure for retail clearing houses. If several banks run one together as a company, at least fifty-one per cent must belong to public sector banks.  [Retail clearing house company: public sector banks hold at least 51%]

### brbl/A25
N011: And what counts as risky? A loan for a wedding or a holiday, or a credit card, is counted with one hundred and twenty-five per cent. A good road that already pays back, with only seventy-five or fifty.  [RISK WEIGHTS: consumer loans, credit cards 125% · good infrastructure loans 75% (2% repaid), 50% (5% repaid)]

### brbl/A26
N045: After that, trade itself changed. Primary dealers since nineteen ninety-five. A screen on which nobody sees who is trading, N-D-S O-M. And the clearing house that stands between all of them, C-C-I-L.  [PRIMARY DEALERS 1995 · CCIL (2001) guarantees settlement · NDS-OM: anonymous screen for Government securities]

### brbl/B07
N021: Speaking of drafts, what if somebody comes for a demand draft and puts down sixty thousand in cash? For fifty thousand and more, cash isn't allowed — it must come from the account, or against a cheque.  [DRAFT, NEFT, IMPS, travellers cheque of ₹50,000 AND ABOVE: ✗ cash · ✓ debit to account or cheque]

### brbl/B08
N043: In the clearing by image, C-T-S, it is even stricter. Nothing on the cheque may be corrected, except to renew the date. One needs a new cheque.  [CTS-2010: NO corrections, except DATE validation]

### brbl/B09
N038: Formerly it took until the next day. Since the fourth of October twenty twenty-five, it runs the whole day through. Continuous clearing.  [CONTINUOUS CLEARING since 4 OCTOBER 2025 (✗ next-day batches)]

### brbl/B14
N007: What is a payment system? Everything that brings money from one who pays to one who gets it. With clearing, payment, or settlement.  [PAYMENT SYSTEM: between PAYER and BENEFICIARY · CLEARING, PAYMENT or SETTLEMENT service]
N014: Now to Jacinta's money. There are two kinds of machines. The first one takes each order alone, and settles it at once, in full. Gross settlement.  [GROSS SETTLEMENT: each instruction SEPARATELY · example: RTGS]
N015: The second one collects. For half an hour, all payments lie in one pot. And at the end, one only works out who still owes what to whom. That is netting.  [NETTING: set off or adjust obligations among participants → pay only the DIFFERENCE · NEFT, UPI, cheque clearing]

### brbl/B15
N009: No. For RuPay debit cards, and for U-P-I up to two thousand rupees, nobody may charge anything, neither the one who pays nor the one who gets it.  [s. 10A: NO CHARGE, direct or indirect · RUPAY debit cards · UPI up to ₹2,000 (notified 14 September 2026)]

### brbl/C31
N048: Five marks from Lingadahalli. The Lingadahalli Commercial Bank has branches in two States, and in April it chose the fifty per cent way. In May it earned interest on loans, interest on credit cards, processing fees, and rent for lockers. Sumitra keeps the books.  [Case · Lingadahalli Commercial Bank · 50% option from April · May: LOAN interest · CREDIT CARD interest · FEES · LOCKER rent · Sumitra]
N074: A fee is a service, and it's taxed. Interest is free, except on the credit card. And because most of what a bank earns is free, it only gets half of its own tax back. All of it from its own offices, and nothing for the car.

### ppb/A01
N051: Rafiq has one more wish. He needs twenty thousand rupees for a new tea boiler. For that you must come to us, says Thimmaiah. A Payments Bank gives no loans. And so it gives no credit card, because a credit card is also a loan. A debit card is fine: there you spend your own money.  [NO loans · NO credit cards · ATM and debit cards ONLY]

### ppb/A04b
N043: Take the cash back, says Keerthana, and pay from your account. From fifty thousand rupees upwards, a draft may not be bought with cash. The same holds when you send money by NEFT or IMPS, and when you buy a traveller's cheque. The money must come from an account or by a cheque, so that it leaves a trail.  [DD / MT / TT / NEFT / IMPS / TC >= Rs 50,000: account debit or cheque ONLY (no cash)]
N059: What would make you look twice, asks Gowri. Four things. First, a very big payment, by RTGS for example, or one so complicated that nobody can explain it. Second, an account that crosses the limits the bank has set for it.  [Watch: 1. Large/complex transactions (incl. RTGS) · 2. Threshold breaches]

### ppb/A05
N050: When is it compulsory? There are two cases. The first is when a company pays. If the payment by RTGS or NEFT is fifty crore rupees or more, the LEI of the sender and the LEI of the receiver must both go with it. For a person like you and me, never.  [RTGS/NEFT >= ₹50 crore (non-individuals): remitter & beneficiary LEI mandatory · Individuals exempt]
N076: Those above twenty-five crore rupees, by thirtieth April twenty twenty-three. And a payment of fifty crore rupees or more.  [> ₹25 crore: 30 Apr 2023 · RTGS / NEFT ≥ ₹50 crore]

### ppb/A07
N014: Pushpa laughs. Four? I pay ten times a day with my phone. That is not counted, says Keerthana. U-P-I, NEFT, RTGS, IMPS, and your card in a shop: all digital payments stay outside the four.  [NOT counted: UPI · NEFT · RTGS · IMPS · card at a shop (PoS)]
N019: No. The machine and the counter make four, and four are free. The thirty do not count.  [3 + 1 = 4 free withdrawals · UPI not counted]

### ppb/A09b
N028: For an ordinary savings account ten thousand. The same for a credit card with a limit up to five lakh.  [Other savings, prepaid, MSME CC / OD, credit card up to Rs 5 lakh: max Rs 10,000]
N029: And for the big ones, a card above five lakh or the current account of a company, twenty-five thousand.  [Credit card above Rs 5 lakh, other CA / CC / OD: max Rs 25,000]
N041: It is a must for every new term loan to a person or a small business, since first October twenty twenty-four. Only the credit card has none.  [KFS: retail + MSME term loans from 1 Oct 2024 · credit card receivables exempt]

### ppb/A11b
N039: For him there is a special channel, the Indo-Nepal Remittance Facility, running since May two thousand and eight on NEFT rails, one way only, from India to Nepal.  [Indo-Nepal Remittance Facility: since May 2008 · through NEFT · one way, India → Nepal]
N040: Does he have a bank account? If he had one with any bank that has NEFT, he could send up to two lakh rupees each time, as often as he likes.  [With an account (any NEFT branch): up to Rs 2 lakh per transfer · no limit on number]

### ppb/A16
N049: Dolly has a small shop. She gave in a cheque for ninety thousand rupees, and it has disappeared in the clearing.  [Dolly · cheque Rs 90,000 lost in clearing]

### ppb/A16b
N012: And who may truncate a cheque, that is, stop its journey? The bank that collects it, or the clearing house. Not the one who wrote it. This has come up four times.  [Truncated by: the PRESENTING / COLLECTING bank or the CLEARING HOUSE · never the drawer]
N021: Old cheques without these marks have not been taken in the clearing since the end of twenty eighteen. They are still valid as a paper between people. Only the machine does not want them.  [Non-CTS cheques: out of clearing since 31 Dec 2018 · still valid instruments]
N024: Now the picture is on its way. Who runs the whole thing? RBI makes the rules, and the law behind it is the Payment and Settlement Systems Act of two thousand seven.  [RBI regulates clearing · Payment and Settlement Systems Act, 2007]
N025: Earlier India had three big clearing rooms for it, called grids: Delhi, Mumbai, Chennai. Since October twenty twenty-three there is one for the whole country. If an old question says three grids, you know which three.  [Old: 3 grids (Delhi, Mumbai, Chennai) · since Oct 2023: one National Grid]
N027: Now the clock, and here everything is new. Up to the third of October twenty twenty-five, the pictures were collected in a bundle, and the money came on the next working day.  [Old: batch clearing, T + 1]
N028: Since the fourth of October twenty twenty-five there are no bundles any more. Each picture flies off at once. This is called continuous clearing.  [From 4 Oct 2025: CONTINUOUS CLEARING, same day]
N033: And is it open at night, like your phone? No. NEFT, RTGS and I-M-P-S run day and night. The cheques sleep.  [24 × 7: NEFT, RTGS, IMPS · NOT CTS]
N059: Three. Which one does not run day and night? A: NEFT. B: C-T-S. C: RTGS.  [3. Not 24 × 7?]
N061: Four. Who may not truncate a cheque? A: the collecting bank. B: the clearing house. C: the drawer.  [4. Who may NOT truncate?]

### ppb/A17b
N004: First, why does she not know it? Let us follow one payment. A shop in Bidar gives a cheque to her salesman. He sends it to her by post. She takes it to the bank. The bank collects it.  [Shop → salesman → post → factory → bank → clearing]
N015: And from shops that pay the same sum every month, the machine draws it by itself. For that there is one rail for all banks, NACH. The National Automated Clearing House.  [NACH: National Automated Clearing House (NPCI) · bulk, repeated payments]
N017: That is the second thing, going out. She gives us one list. We pay five hundred suppliers, all the wages, and her taxes.  [PAYMENT: bulk NEFT / RTGS / IMPS · salaries, dividends · taxes, customs]

### ppb/A18
N004: The first road is called NEFT, National Electronic Funds Transfer. Think of a bus. It does not leave for one person. It waits, and every thirty minutes it drives off with all who are inside.  [NEFT = National Electronic Funds Transfer · settles in BATCHES]
N016: But two people who are standing at a car do not want to wait for a bus. For them there is the taxi. It takes one passenger, and it drives at once.  [RTGS]
N021: It drives day and night as well, since the fourteenth of December twenty twenty. So the bus was first with that, by one year.  [24 × 7 × 365 since 14 Dec 2020 (NEFT: 16 Dec 2019)]
N032: In NEFT, sixteen characters. In R-T-G-S, twenty-two characters. The bigger one has the longer number.  [UTR: NEFT 16 characters · RTGS 22 characters]
N033: Behind it the machines speak a language to each other. The one of R-T-G-S is known in the whole world, and its name is I-S-O two zero zero two two. Nine times somebody has asked for that.  [RTGS messages: ISO 20022]
N034: And each message has a short name. A customer's payment by NEFT travels as N-zero-six. If it came well through, the other bank sends back N-ten: done. In the taxi R-forty-one is a customer, and R-forty-two is one bank paying another.  [N06 NEFT credit · N07 return · N10 credited, confirmed · R41 customer RTGS · R42 inter-bank RTGS]
N035: Yes, banks use the taxi too, among themselves. When one of them lends a hundred crore to another for a night, it goes that way.  [Inter-bank money market: RTGS]
N037: The one with sixteen. And N-ten is good, the money is there.  [16 = NEFT · N10 = credit confirmed]
N055: Two. Which is wrong about R-T-G-S? A: no netting. B: from one lakh rupees. C: day and night.  [2. RTGS: which is wrong?]
N061: Five. In whose books is an R-T-G-S payment settled? A: of a clearing bank. B: of RBI.  [5. RTGS settled in the books of?]

### ppb/A18b
N004: For small and quick sums there was first a road called I-M-P-S, Immediate Payment Service. It took money from one bank to another at once, by day and by night.  [IMPS = Immediate Payment Service · instant, 24 × 7]
N005: You remember the bus and the taxi. This one is a motorbike. It is quick, it is cheap, and it does not carry very heavy things. Up to five lakh rupees each time.  [IMPS: up to Rs 5 LAKH per transaction · old: Rs 2 lakh]
N010: And if something goes wrong, you give us a number for that payment. For I-M-P-S and for U-P-I it has twelve digits. Put it beside the sixteen of NEFT and the twenty-two of R-T-G-S.  [Reference number: IMPS / UPI 12 digits (RRN) · NEFT 16 · RTGS 22]
N011: Bhoomika laughs. Nobody my age knows seven digits, she says, we have U-P-I. And that is right. It runs on the same rails, but instead of digits it uses a name, or a small square that you scan.  [UPI: built on IMPS · UPI ID or QR code · instant, 24 × 7]
N013: Do the banks pay each other every time Bhoomika buys a tea? That would be far too much work. They add it all up ten times a day, and then only the difference travels by the taxi that you know.  [UPI: banks settle 10 times a day, net, through RTGS]
N016: Seven is the M-M-I-D, twelve is U-P-I, sixteen is NEFT.  [MMID 7 · UPI 12 · NEFT 16]
N027: Bhoomika has something else in her phone, a small purse. She has put three hundred rupees into it, and she pays the canteen from it. She paid first, and she uses it later. So it is a prepaid instrument, a P-P-I.  [PREPAID PAYMENT INSTRUMENT (PPI): load first, spend later · wallet, card]
N031: What may she do with it? Buy things. She may not take cash out of it, and she may not send it to a friend. There are two kinds of it. One can also be filled with cash. The other one only from a bank account, a credit card, or a real, checked purse.  [Small PPI: only goods and services · NO cash withdrawal · NO fund transfer · without cash loading: only from bank account / credit card / full-KYC PPI]
N049: Not in one piece. It ends at five lakh. Or he takes the taxi, R-T-G-S.  [IMPS max Rs 5 lakh · RTGS possible]
N058: Three. Which of these is not made for paying from a phone app? A: U-P-I. B: NACH. C: I-M-P-S.  [3. NOT a mobile app service?]

### ppb/A20b
N021: Taking out is free four times in a month at least, and the A-T-M counts there. If she pays with her phone, that does not count.  [At least 4 free withdrawals a month, ATM included · UPI, NEFT, card at a shop not counted]

### ppb/AR
N104: Twenty-two. Sixteen is N-E-F-T, and twelve is I-M-P-S.  [RTGS 22 · NEFT 16 · IMPS 12]

### ppb/B18
N011: The first one has a credit card. The second one a charge card.  [Credit card · charge card]
N012: And at the A-T-M? He can take cash with a credit card, but this is the most expensive cash in town. The interest runs from the first day, and there is a fee on top.  [CASH from an ATM: interest from DAY 1, no free period + cash advance FEE]

### ppb/B20b
N070: Mister Bhandari buys three kilos of onions. For the office, he says. So that they see one.  [Next: farm loans and the Kisan Credit Card]

### ppb/B21
N030: It works only through the Kisan Credit Card, the farmer's card, and only with his Aadhaar.  [Through the KISAN CREDIT CARD · AADHAAR authentication compulsory]

### ppb/B23b
N045: And something new for the very small ones, since May twenty twenty-six: a credit card for micro enterprises.  [CREDIT CARDS FOR MICRO ENTERPRISES: launched 25 May 2026]

### ppb/C01
N012: The first was in nineteen eighty-three. It said, put machines on the counters. And let machines read the cheques in the big cities.  [FIRST RANGARAJAN COMMITTEE, 1983 (report 1984): machines at the front counters + MICR cheque clearing in metros]

### ppb/C02b
N020: Who may speak? Keerthana gives them a red ball. Only the one who has the ball may speak. Then he passes it to the right. So no two of them speak at once.  [TOKEN PASSING: only the holder of the token may send → no collisions]

### ppb/C04c
N042: For debit cards there is a ceiling, and it depends on the size of the shop. The line is a turnover of twenty lakh rupees a year.  [Debit cards: small merchant = turnover up to Rs 20 LAKH]
N080: Savitri explains it to her daughter behind the counter. The big machine at the bank eats two hundred notes. The clever one also gives. From us people may take two thousand, if they have a debit card. And when they pay with a card, the bank takes a little from us, but with U-P-I nothing. So smile when they take out the phone.

### ppb/C05
N007: The second one takes money that he does not have. The bank pays, and he pays the bank next month. A credit card.  [2. CREDIT CARD: BORROWED money, pay later]
N011: And the fourth one is filled first, like a bottle. When it is empty, it is empty. A prepaid card.  [4. PREPAID CARD: loaded before use, cannot spend more]
N013: The first one a credit card, the second one a charge card.  [Credit · charge]
N045: And an online store should not store his card number either. Instead, the store gets another number, which works only there. It is a token.  [TOKENISATION: card number replaced by a TOKEN, valid only for this card and this merchant (or device)]
N052: And if you want to close a credit card and owe nothing, it must be done within seven working days.  [CLOSE a credit card: within 7 WORKING DAYS (no dues)]
N081: He keeps one card in front, the oldest one. It is his library card of nineteen seventy-one. That one, he says, was never declined.  [Next: prepaid money, and the bank in your phone]

### ppb/C05c
N018: For an ordinary savings account it is ten thousand. The same for wallets, and for credit cards with a limit up to five lakh.  [Other SAVINGS accounts, PPIs, small current / cash credit accounts, credit cards up to Rs 5 lakh limit: max Rs 10,000]
N042: But if you send money to a person, it goes faster. T plus one.  [Person to person, IMPS, UPI transfer, card to card: T + 1]
N044: So with U-P-I look at whom he paid. A friend, one day. A shop, five days.  [UPI to a PERSON: T + 1 · UPI to a MERCHANT: T + 5]

### ppb/C06
N016: And it does not wait for the evening any more. The pictures go all day long, one after the other.  [CONTINUOUS CLEARING (since October 2025)]
N024: Each such system has two halves. One carries the message, who pays whom. The other one moves the money between the banks.  [E-PAYMENT = MESSAGING / CLEARING + SETTLEMENT]
N026: The first one is a bus. It collects all payments of half an hour, and then it drives off. N-E-F-T, National Electronic Funds Transfer.  [NEFT = NATIONAL ELECTRONIC FUNDS TRANSFER: in BATCHES]
N032: The second one is a taxi. It does not wait for anybody. Each payment drives alone, at once. R-T-G-S, Real Time Gross Settlement.  [RTGS = REAL TIME GROSS SETTLEMENT: one by one, at once]
N039: The first one by bus, N-E-F-T. The taxi would not take it. The second one by taxi, R-T-G-S.  [NEFT · RTGS]
N061: That it begins at two lakh. She takes N-E-F-T.  [RTGS minimum Rs 2 lakh]

### ppb/C06b
N031: Who made it? The N-P-C-I, in August twenty twenty-one. It runs on the rails of U-P-I.  [Launched by NPCI, AUGUST 2021, on the UPI platform]
N032: Not everybody may issue it. Only banks.  [Issued by: BANKS only (authorised for PPIs, in UPI), not other companies]
N049: So a certificate needs no paper any more, and a signature does not need it either. Even money exists without paper now, the digital rupee of the Reserve Bank. It is real money, but it does not replace the notes. It stands next to them, and it has a class of its own.  [CBDC / DIGITAL RUPEE (e₹): legal tender issued by RBI · COMPLEMENTS cash, does not replace it]

### ppb/C07
N008: Almost everything that you pay with is its child. Only two are not. The bus and the taxi, N-E-F-T and R-T-G-S. They belong to the Reserve Bank itself.  [NOT NPCI: NEFT and RTGS (run by RBI)]
N023: And she gets a twelve-digit reference number for it, in case somebody asks later.  [REFERENCE NUMBER: 12 digits (IMPS, UPI)]
N024: Compare the three reference numbers once. Twelve digits for I-M-P-S. Sixteen for N-E-F-T. Twenty-two for R-T-G-S.  [UTR: IMPS 12 · NEFT 16 · RTGS 22]
N032: And if the money does not arrive? You had that with the bus driver. On the next day it must be back, or the bank pays the customer one hundred rupees a day.  [Failed IMPS: back by T + 1, then Rs 100 a day]
N053: I-M-P-S. R-T-G-S would also do it, above two lakh. But never N-E-F-T.  [IMPS (up to 5 lakh)]

### ppb/C07b
N002: Your bank is not his bank. And still a voice from a small box says, seven rupees received. You were asked how that works.  [Homework: one QR code, all banks → how does UPI work?]
N003: Let us stay for a second glass. In past exams this has come more than seventy times.  [UPI: asked over 70 times]
N011: Only one thing must be clear, and it saves people their savings. To get money, one never types a PIN.  [UPI PIN: only for PAYING, never for receiving]
N026: And if a U-P-I payment fails after the debit? It must come back by itself. To a friend by T plus one day, to a shop by T plus five.  [Failed: person T + 1 · merchant T + 5 · Rs 100 a day]
N030: Later the N-P-C-I improved it, and called it U-P-I two point zero. Four things came with it.  [UPI 2.0: FOUR features]
N045: BHIM uses three-factor authentication: your registered phone, your app passcode, and your U-P-I PIN.  [BHIM: 3 factors = device + app passcode + UPI PIN]
N052: And since March twenty twenty-two there is something better for her, U-P-I one two three Pay. She calls, or gives a missed call, and pays. Up to ten thousand rupees.  [UPI 123PAY: feature phones, no internet · IVR, missed call, app, sound · up to Rs 10,000 · 8 March 2022]
N061: U-P-I one two three Pay, or star nine nine hash.  [123Pay · *99#]
N080: You leave ten rupees for the seven. Keep the change, you say. There is no change, says Bheemappa.  [Next: the digital rupee]

### ppb/C08
N003: It can. And its picture on the screen even shows a ten-rupee note. But first we must see why U-P-I is not that.  [Digital rupee ≠ UPI]
N009: One digital rupee is always one paper rupee. You can change it back at any time.  [Exchange 1 : 1 with cash]
N017: And there are two kinds of it. The one for you and me is the retail one. It works with tokens, like coins.  [RETAIL (e₹-R): for people and shops, TOKEN-based]

### ppb/C09b
N026: And you use it every day. Your U-P-I app is mostly not from your bank at all. It comes in through that window.  [UPI apps = example of open APIs]

### ppb/CR
N003: You paid for tea. You took money. You got a message. There were at least three. Today we walk through that day, and at each machine I ask you something.  [U-P-I, ATM, SMS … · answer ALOUD in the pause]
N042: Two thousand rupees. And not with a credit card.  [Rs 2,000 a time, 10,000 a month · NOT credit card]

### ppb/D03b
N054: Now a case that comes in many forms. The zonal manager calls. Each branch must sell two hundred second credit cards this month, and do not talk too much about the fee.

### rbwm/A01
N015: Three. They reach us in many ways. The branch, the ATM, the internet, the mobile phone. Each way to reach the bank is called a delivery channel.  [3. Many DELIVERY CHANNELS: branch · ATM · internet · mobile · UPI]
N076: The fourth. The nurse came for a car loan. She also needs car insurance, and next year perhaps a credit card. Selling more things to a customer you already have is called cross-selling.  [4. CROSS-SELLING → fee income (non-interest income)]

### rbwm/A01b
N027: A nice question, and it has two answers. Everybody thinks of a foreign bank. But the first credit card of a bank in India came from the Central Bank of India, in nineteen eighty. It was called the Central Card.  [1980: CENTRAL BANK OF INDIA, ]

### rbwm/A05
N060: One. The customer who only wants cash or a balance does not have to come to Lokesh. The ATM can do it, a cash recycler, or the phone, and it costs us a fraction.  [1. MIGRATE routine work to ATM · cash recycler · UPI · mobile and internet banking]

### rbwm/B01b
N060: For large credit cards and ordinary current accounts, twenty-five thousand.  [Credit card limit above Rs 5 lakh, other current accounts: max Rs 25,000]

### rbwm/B03b
N061: Sadiq has his loan for the wedding now, eight lakh instead of ten. Then he puts his credit card on the desk. Take this back, he says, my son-in-law is a bad example.  [Sadiq wants to close his credit card]

### rbwm/B04
N057: Still, there is a three-day grace period. A card is only reported as overdue if you are more than three days late.  [Credit card: ]

### rbwm/B05b
N070: Mobile wallets follow the same KYC logic: without full KYC, at most ten thousand rupees may be in it; with full KYC, two lakh.  [WALLET (prepaid): small, minimum details: Rs 10,000 · FULL KYC: up to Rs 2 lakh]

### rbwm/B06
N036: Payments by phone do not count among these four.  [UPI, NEFT, RTGS, card at shops: NOT counted]
N037: And she gets a debit card with no yearly fee, and at least twenty-five cheque leaves a year.  [DEBIT CARD free, no annual fee · 25 CHEQUE LEAVES a year free (since April 2026)]
N042: No, only three. The payments by phone do not count.  [UPI does not count]

### rbwm/B10b
N085: Suresh asks for the recipe. Repo plus two and a half, says Rahmath, and salt.  [Next: credit cards]

### rbwm/B11
N005: In Vasanthi's account there are nine hundred rupees, and the shoes cost two thousand four hundred. So she gives Imran the credit card.  [Rs 900 in the account · shoes Rs 2,400]
N009: So it is a means of payment with a loan behind it. It is not a cheque, and it is not a card that was filled with money before.  [NOT a cheque · NOT a prepaid card]
N085: Vasanthi goes out in her new shoes. Chethan has bought a pair as well, with his debit card. After that there are three hundred rupees in his account, and it is the twelfth of the month.

### rbwm/B11b
N058: On Vasanthi's bill there is another line. Two thousand rupees in cash, from the machine, with the credit card.  [Cash with a credit card]

### rbwm/B12
N029: First, cash withdrawal. With a bank-issued prepaid card at a shop's card machine, you can draw two thousand at a time, and ten thousand a month.  [CASH at a shop: Rs 2,000 a time · Rs 10,000 a month]
N033: And how do you fill it? By U-P-I, by card, or with cash. But cash only up to fifty thousand a month.  [Loading with CASH: up to Rs 50,000 a month, within the limit of the PPI]

### rbwm/B12b
N009: A bank needs no permission from RBI for debit cards. And it may not force anybody to take one.  [No prior RBI approval · may NOT be FORCED on a customer]
N036: And if you save your card in a shop on the internet, the shop does not get your number, but only a stand-in, a token.  [TOKENISATION: a token instead of the real card number]

### rbwm/B13
N032: People who send money by phone use a shorter code, of seven digits. It is the mobile money identifier, M-M-I-D.  [MOBILE MONEY IDENTIFIER (MMID): 7 DIGITS, with the mobile number, for IMPS]
N033: Each payment by U-P-I or IMPS also gets a twelve-digit reference number. If something goes wrong, that is the number we need to trace it.  [Each UPI / IMPS payment: 12-digit REFERENCE NUMBER (RRN)]
N035: For payments of fifty crore rupees and above, both the sender and the receiver must have it. Private individuals do not need it.  [For payments of Rs 50 CRORE and more by NEFT / RTGS, NOT for individuals]
N049: Since October twenty twenty-five, the cheque pictures no longer wait for a fixed clearing hour; they run all day, from nine to three.  [Since 4 OCTOBER 2025: CONTINUOUS clearing · cheques sent 9 AM to 3 PM]
N054: IMPS, twenty ten. U-P-I, twenty sixteen.  [IMPS: 2010 · UPI: 2016]
N056: IMPS, by six years.  [IMPS 2010, UPI 2016]

### rbwm/B13b
N018: That number has four or six digits. He made it himself, on the first day.  [UPI PIN: 4 to 6 digits]
N026: For some purposes, more. Taxes, hospital, college, insurance, shares, up to five lakh.  [Up to Rs 5 LAKH for named purposes: tax · insurance · capital market · travel · credit card bill ...]
N033: Chethan's music costs a hundred and nineteen a month. He agreed to it once, and since then it goes by itself. That is AutoPay, a standing order.  [UPI AUTOPAY = standing instruction, e-MANDATE]
N035: For the credit card bill, mutual funds and insurance it can be up to one lakh, without typing the number again.  [Without PIN each time: up to Rs 1 LAKH for card bills, mutual funds, insurance]
N037: What can it not do? It does not check for somebody whether an Aadhaar belongs to a person.  [NOT a service of UPI: AADHAAR VERIFICATION]
N055: Before U-P-I there was already IMPS, the immediate payment service. It is six years older.  [IMMEDIATE PAYMENT SERVICE (IMPS), 2010, NPCI]
N065: With IMPS and U-P-I between people, the money must come back by the next day, within T plus one day.  [Failed IMPS: back within T + 1 DAY]
N088: The coconut is empty. Before we finish, let us check three things from memory. One. Name the four who take part in a U-P-I payment.  [Memory 1: four parties?]

### rbwm/B13c
N006: This is called U-P-I one two three pay. It is made for feature phones, the simple ones without internet. It came in March twenty twenty-two, and it speaks twelve languages.  [Since MARCH 2022 · 12 languages]
N021: Those were two ways for a phone with buttons. The third one is on Chethan's smartphone. It is a small pocket in the app for small payments, called U-P-I Lite.  [UPI LITE: a small pocket in the app]
N026: So keep the two apart. In U-P-I Lite, one thousand for a payment and five thousand in the pocket. Offline, five hundred for a payment and two thousand in all.  [UPI LITE: 1,000 / 5,000 · OFFLINE: 500 / 2,000]

### rbwm/B14
N004: There are two, and both belong to RBI. One is a bus, and one is a taxi.  [Bus = NEFT · taxi = RTGS]
N005: The bus is called NEFT, National Electronic Funds Transfer. It has been asked twenty-one times just for its full form.  [NEFT = NATIONAL ELECTRONIC FUNDS TRANSFER · owned and operated by RBI (asked 21 times)]
N015: On the way, the payment has five stops. This was asked sixteen times.  [FIVE parties in the NEFT flow (asked 16 times)]
N037: Yes, this is a special line. The Indo-Nepal remittance facility. It runs on NEFT, and only in one direction.  [INDO-NEPAL REMITTANCE FACILITY: powered by NEFT, ONE WAY: India → Nepal]
N055: For the taxi, twenty-two characters. For the bus, sixteen.  [RTGS: 22 characters · NEFT: 16]
N056: In the twenty-two-character RTGS number, you can even read which bank it was and on what day.  [RTGS UTR: bank · date · serial number]
N057: And the language of the messages in RTGS is a worldwide standard, I-S-O two zero zero two two.  [RTGS messages: ISO 20022]
N062: NEFT, half-hourly, any amount. RTGS, at once, from two lakh.  [NEFT: half-hourly, any amount · RTGS: at once, ≥ Rs 2 lakh]
N063: IMPS, at once, up to five lakh. U-P-I, at once, mostly up to one lakh.  [IMPS: at once, ≤ Rs 5 lakh · UPI: at once, mostly ≤ Rs 1 lakh]
N064: What can IMPS do that the two others cannot? It is quicker than the bus, and takes less than the taxi asks for.  [IMPS: instant (NEFT waits) and no Rs 2 lakh minimum (RTGS)]

### rbwm/B14b
N005: This idea is thirty years old. It was called the electronic clearing service, E-C-S.  [ELECTRONIC CLEARING SERVICE (ECS): bulk, repeated payments]

### rbwm/B17
N003: The credit card. In the fifties, in America, and in India in nineteen eighty.  [CREDIT CARD: 1950s in the world, 1980 in India]

### rbwm/B17b
N035: A thin file, says the bank. But she has paid her electricity on time for six years, and gets UPI money each day.  [THIN FILE, but: electricity bills · UPI · GST · mobile use]

### rbwm/C02b
N038: You can also put money in that way, without a card. Less than fifty thousand.  [Cardless DEPOSIT (UPI): below Rs 50,000]

### rbwm/C03
N036: For a normal savings account, ten thousand. The same for a wallet, for a small firm, and for a credit card up to five lakh.  [Rs 10,000: other SAVINGS · wallets · MSME overdraft, cash credit · individual current / overdraft up to Rs 25 lakh · credit card up to Rs 5 LAKH]
N037: And for everything larger, twenty-five thousand.  [Rs 25,000: all other current, overdraft · credit card ABOVE Rs 5 lakh]

### rbwm/D13b
N022: And here is a surprise. A credit card charges four per cent a month. On paper that is forty-eight per cent a year. But the effective annual rate is about sixty.  [4 % a month: nominal 48 % → EAR about 60 %]

### ieifs/A21
N035: And there is a small, practical one, and it matters to a bank. Imagine nine neighbours who trade with each other. They do not send dollars back and forth each day. They write it down, and every two months they pay only the difference.  [ASIAN CLEARING UNION (ACU): central banks settle only the NET amount]
N036: This is the Asian Clearing Union. Nine central banks. India and most of our South Asian neighbours are in it, along with Iran and Myanmar.  [9 MEMBERS: India, Bangladesh, Bhutan, Nepal, Pakistan, Sri Lanka, Maldives, Myanmar, Iran]

### ieifs/C01
N051: The fourth drawer begins with the world crisis of two thousand eight, and brings two big changes. First came stricter safety, with more capital and a joint council of regulators; then came digital payments, with UPI in your hand.  [PHASE 4: after 2008, SAFETY and DIGITAL · Basel III · FSDC · UPI]

### ieifs/C03
N025: Then technology arrives: one central computer system linking all branches, called core banking, followed by RTGS in two thousand four for large instant payments, and NEFT a year later in two thousand five for smaller transfers.  [CORE BANKING · RTGS 2004 · NEFT 2005]
N081: Ninety days for bad loans, and RTGS.  [90 DAYS · RTGS]

### ieifs/C05
N010: Alongside these services are four banking terms often asked by name. First, IMPS, the immediate payment service, which works day and night up to five lakh rupees per transaction.  [IMPS = IMMEDIATE PAYMENT SERVICE: 24 × 7, up to Rs 5 LAKH, by NPCI]
N011: Then NACH, the national automated clearing house. If ten thousand instalments or salaries go out on one day, that is NACH. It replaced the old Electronic Clearing Service, or ECS.  [NACH = NATIONAL AUTOMATED CLEARING HOUSE: BULK payments (EMI, SIP, salary) · replaced ECS]

### ieifs/C13
N045: And two things that every village knows were thought of here. In ninety-two it brought women's savings groups together with banks. And it drew the plan for the Kisan Credit Card.  [SHG-BANK LINKAGE (1992) · model of the KISAN CREDIT CARD]

### ieifs/C21
N050: One such road you use every month. NACH takes instalments and pays salaries for many people at once. NPCI runs it, and the Reserve Bank watches.  [NACH = NATIONAL AUTOMATED CLEARING HOUSE: instalments, salaries · run by NPCI · overseen by RBI]

### ieifs/D01
N018: After that came the screens, the shares in electronic form, the clearing house, and a trade that is settled on the next day.  [SCREEN TRADING · DEMAT · CCIL, NDS-OM, LAF · T+1 settlement · RETAIL DIRECT]
N021: Another step came in twenty eighteen. For short loans against bonds there was a system called CBLO. In its place came TREPS, and the clearing corporation CCIL runs it.  [2018: CBLO → TREPS (TRI-PARTY REPO), run by CCIL]

### ieifs/D02
N065: A bank, a stock exchange or a clearing house can ask to become such an agent. It needs twenty-five crore of paid-up capital, always.  [To become AGENT: paid-up capital Rs 25 CRORE]

### ieifs/D08
N056: And up to five lakh rupees a person must use UPI for it. Before twenty twenty-two UPI stopped at two lakh.  [INDIVIDUALS up to Rs 5 LAKH: by UPI (old limit: Rs 2 lakh)]
N057: Do not mix this with the investor category. She is a retail investor only up to two lakh, though by UPI she may apply up to five lakh.  [RETAIL: 2 lakh · UPI: 5 lakh]

### ieifs/D10
N062: Category two covers smaller dealers, such as some co-operative banks and money changers. Category three is a limited licence held by primary dealers. And for currency futures, the exchanges and their clearing houses are allowed too.  [PRIMARY DEALERS: category III · exchanges, clearing corporations: currency derivatives]

### ieifs/D13
N022: Second, technology. The clearing house CCIL came in two thousand one, and the bond screen NDS-OM in two thousand five. Money and papers move in minutes.  [2. TECHNOLOGY: CCIL 2001 · NDS-OM 2005 · RTGS, SWIFT]

### ieifs/D14
N005: It is the Asian Clearing Union, A-C-U. It was founded in nineteen seventy-four, and its office is in Tehran.  [ACU = ASIAN CLEARING UNION, December 1974, TEHRAN]

### ieifs/D17
N047: On the exchange the clearing corporation stands between the two. If one cannot pay, it pays. Over the counter you carry this risk yourself.  [EXCHANGE: CLEARING CORPORATION guarantees · OTC: COUNTERPARTY RISK]

### ieifs/D28
N096: Nisar is through. But his brother Asif stands here with a red face. The bank refused him a credit card, and a machine gave him six hundred and ten.  [Asif: 610, refused]

### afm/A18b
N032: Nine thousand. This is a prepaid expense, also called unexpired. It is not used up yet, so it is a current asset.  [PREPAID (unexpired) Rs 9,000 → CURRENT ASSET]
N033: So debit prepaid insurance, credit insurance. The expense goes down to the three months that are really used.  [2. PREPAID: Prepaid Insurance Dr 9,000 → To Insurance 9,000]

### afm/A25b
N031: Net means, debits minus credits. But here is the trap. You must not mix everything in one pot. Drafts are one category, transfers another, clearing a third. In each one you calculate alone.  [net, but CATEGORY by CATEGORY]
N036: Clearing, debits eighteen, credits ten. That makes a net debit of eight.  [Clearing: Dr 18 · Cr 10 → net debit 8]

### afm/B01
N063: Only the mix of assets. Cash falls, and prepaid salary rises.  [cash − 500 · PREPAID SALARY + 500 · totals same]

### afm/B02
N016: Four words come again and again. We go through them with four papers from her drawer.  [OUTSTANDING · PREPAID · ACCRUED · IN ADVANCE]
N021: So only three thousand is this year's expense. Nine thousand is prepaid. Deduct it from the expense, and show it as an asset.  [PREPAID 9,000: − EXPENSE · ASSET]

### afm/B14
N053: The thin ones are the subsidiary ledgers. One for savings, one for current accounts, for deposits, for loans, for bills, for clearing. Every customer has a page.  [SUBSIDIARY LEDGERS: savings · current · term deposits · loans · bills · clearing · inter-branch]

### afm/B17
N056: Next, how does money move electronically across these channels? You need three names. First, NEFT settles in half-hourly batches, like trains running day and night, forty-eight batches a day.  [NEFT: 24 × 7, 48 half-hourly BATCHES, net settlement]
N057: RTGS settles payments at once, one by one, for large sums from two lakh upwards, and it has run day and night since December twenty twenty.  [RTGS: REAL TIME, gross, from Rs 2 LAKH, 24 × 7 since 14 Dec 2020]
N058: IMPS also settles payments at once, for amounts up to five lakh.  [IMPS: at once, up to Rs 5 LAKH]

### afm/C04
N004: What will turn into money within a year? Cash, the bank account, the debtors, and the stock. Together these are current assets, and in her case they total six lakh.  [CURRENT ASSETS: cash, bank, debtors, stock, prepaid expenses = 6,00,000]
N015: Now Zakira, the bank officer, takes the jars out. Stock is one lakh eighty thousand. She also removes prepaid expenses, like the insurance of twenty thousand that Sankari has paid ahead, because you cannot get that back by Monday either.  [− STOCK 1,80,000 − PREPAID EXPENSES 20,000]
N077: Current assets eighty thousand, stock twenty thousand, prepaid five thousand, liabilities forty thousand.  [assets 80,000 · stock 20,000 · prepaid 5,000 · liabilities 40,000]
