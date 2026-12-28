# TWIN_04: Cheques and the Negotiable Instruments Act: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_04.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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

### bfm/A00
N104: Its capital account holds investment and loans, in and out. And no, this current account is not the one at your branch. No cheque book comes with it.

### bfm/A04
N030c: Two classic traps sit right here: dividing bid by bid instead of crossing sides, and forgetting to multiply by a hundred for yen, which leaves you with a per-one-yen figure a hundred times too small.

### bfm/A08
N041: Negotiation: a bank buys the documents and pays early. Restricted, if only one named bank may do it. Freely negotiable, if any bank may.

### bfm/A14
N028: An MSME. Now Coimbatore. Two million dollars in ten promissory notes, the buyer's written promises to pay: two hundred thousand each, every six months.

### bfm/A16
N028a: Now the reverse: a rupee gift from a resident to an NRI or Person of Indian Origin, PIO, relative. That's allowed inside the donor's two lakh fifty thousand dollars, by crossed cheque or electronic transfer, and it goes to the relative's NRO account, never NRE.

### bfm/A16b
N061: Up to three thousand dollars in notes per trip. The rest on a forex card, traveller's cheques or a remittance.
N064: How can he pay? Cash only below fifty thousand rupees for the whole trip. Fifty thousand or more: cheque, transfer, draft or card.
N071: He may keep up to two thousand dollars in notes and traveller's cheques, for his next trip. Coins, any amount.
N073a: June twenty twenty-six asked this one hundred and eighty days again. Watch two things: add the notes and traveller's cheques together before you take off the two thousand, and ignore the old ninety days among the options.
N078h: Iraq allows five thousand in notes, so one thousand five hundred goes on a forex card or traveller's cheques. The whole trip's forex is six thousand five hundred times eighty-five, five lakh fifty-two thousand five hundred rupees: fifty thousand or more for one journey, so no cash at all, not even for a part. A cheque, transfer,
N078j: Notes plus cheques: three thousand three hundred and fifty. He keeps two thousand and all the coins, and surrenders one thousand three hundred and fifty within one hundred and eighty days.
N078k: And when a resident sells forex back, rupee cash is allowed only up to one thousand dollars a transaction. One thousand three hundred and fifty is more, so pay by account-payee cheque, draft or transfer.

### bfm/AR
N039d: She lands with twenty thousand dollars in her bag. When does she need the Currency Declaration Form? Above five thousand dollars in notes, or above ten thousand in all, with traveller's cheques. So here, yes. With that form, the dollars can go into her NRE account.  [CDF: notes > USD 5,000, or notes + cheques > USD 10,000]
N071q: I-F-S-C has two meanings. One is the International Financial Services Centre, our ten o'clock. The other is on every cheque book: the Indian Financial System Code. Eleven characters. Four letters for the bank, then a zero, then six for the branch.  [IFSC = Indian Financial System Code: 11 characters = 4 bank + 0 + 6 branch · not GIFT City's IFSC]

### bfm/B12
N005: Picture Monday morning at head office: one branch reports a forged cheque, another reports a six-hour ATM network outage, and a regional data centre floods.

### bfm/C02
N065: Under RBI's twenty twenty-four Directions, a Commercial Paper is an unsecured dematerialised promissory note issued at a discount to face value.

### bfm/C04b
N086: Section twenty-five makes dishonour of an electronic fund transfer for insufficient funds a criminal offence, just like a bounced cheque.

### bfm/C09
N004: The buyer pays the seller, because rates fell below the FRA rate, and the discounted cheque comes to ninety-nine thousand three hundred sixty-nine rupees twenty-two paise.

### abm/A01
N029: Now split that numerical variate into two kinds. A discrete variable takes countable whole-number jumps with gaps between values, like the number of customers entering Gomti Bank today, cheques bounced this month, or — as a past exam put it — how many students in a group of one hundred become doctors. You cannot have three point

### abm/A02
N087: Now picture what happens when Dheeraj draws both ogives on the same graph. They cross at one single point, right at half the total observations. Drop a vertical line straight down from that crossing point to the horizontal axis: the value you read is the median — never the arithmetic mean.
N100: Five to ten lakh, and it gives the median. Half of eighty is forty; the less-than cumulative count is twenty-seven at five lakh and crosses forty inside five to ten lakh, where it reaches fifty-two. Picking ten to twenty lakh just because it looks near the middle ignores the actual counts, and calling the crossing the arithmetic

### abm/A05
N050: The first cumulative frequency crossing sixty is sixty-five, which puts us in the thirty to forty bracket: lower boundary thirty, preceding cumulative frequency forty-five, frequency twenty, width ten.

### abm/A06
N053: Now your turn with four numbers: daily cheque-clearing counts at Lucknow's counter over four days are twelve, sixteen, twenty, and thirty-two. Find the mean deviation from the mean and its coefficient.

### abm/A07
N026: Your turn at the basic calculator. Five days of cheque-clearing delays at a rural counter are six, eight, ten, twelve, and fourteen minutes. Compute the arithmetic mean, the population standard deviation, and the sample standard deviation. Stop the video and take the time you need.

### abm/A10
N014: Bounced cheques per day is discrete because you count whole cheques — zero, one, two, and so on. Exact minutes to clear a loan is continuous because time is measured along a smooth range and can take any decimal value.

### abm/A11
N081: Suppose Lucknow's clearing cell processes two hundred cheques with a one per cent—zero point zero one—bounce probability, and we are given e to the minus two equal to zero point one three five three.

### abm/A12
N036: For a branch head, a z-score lets Alka compare apples with oranges: a loan at z plus two point five is far more overdue relative to its desk than a cheque-clearing batch at z plus one, even though one is measured in days and the other in hours.
N079: Alka now has both numbers for Kalpana: six point six eight per cent of loans pass the twenty-four-day promise, and twenty-four point five eight days is the exact line where the slowest five per cent begin — so any file crossing day twenty-five gets automatic regional escalation.

### abm/A19
N057: That always holds, which means whenever a past exam gives you two regression equations without any data table and asks for the two means, you simply solve the two equations together and their crossing point gives you mean X and mean Y.  [Both lines ALWAYS intersect at (x̄, ȳ)]
N058: The angle between those two crossing lines also speaks for itself: when correlation is zero, the two lines stand perpendicular at ninety degrees, and as correlation grows stronger toward plus one or minus one, the scissors close until both lines merge into one single line.
N131: Keep Lucknow's two crossing lines in your notebook. Next time we follow one branch ledger through the calendar.  [Next up: Time Series Analysis]

### abm/A22b
N021: Why do we pick the smaller ratio, fifty? Because credit hours run out at fifty housing loans, long before audit hours run out at one hundred ten. So S one leaves the basis, and the number two sitting at the crossing of column X and row S one is our pivot element.

### abm/B01
N049: Their third stop is the cheque clearing bay, and something looks odd. Four veteran clerks who used to clear batches faster than anyone in the zone were split across two separate floors last week. Even with the same machines and pay, their speed has dropped by a third.

### abm/B02
N097: Remember the old nineteen fifty-nine Employment Exchanges Act we pinned earlier? Under Chapter thirteen, Section one hundred and thirty-nine of the Code on Social Security, that system evolves into reporting vacancies to Career Centres.

### abm/B05
N107: Changing is the crossing itself. The two ladders start, the mentoring starts, and people learn the new way while the old one is still fresh in their minds. Expect confusion here, and stay with them.

### abm/B09
N007: Start with the smallest building block: a task. Checking a single loan sanction letter, verifying one vault key, or signing one cheque is a task — one identifiable piece of work.

### abm/C03
N068b: Third, a farmer who does not want to sell his turmeric today. He can store it in a warehouse and borrow against the receipt for up to twelve months. If it is an electronic negotiable receipt, the limit is ninety lakh. If it is an ordinary receipt, sixty lakh.  [Farmer against warehouse receipt, ≤ 12 months: NWR / e-NWR ₹90 lakh · other receipts ₹60 lakh · old ₹75 lakh ✗]

### abm/C04
N027: Notice the word "and". Both limits must be satisfied together. Crossing either one takes the company out of the Small Company bracket.  [RULE: Crossing EITHER ₹10 cr capital OR ₹100 cr turnover removes Small Company status.]

### abm/C04b
N059: Tejal mentions a twenty-five lakh rupee pump shipment sent to a dealer whose last two cheques bounced and who is now asking for an indefinite delay.

### abm/C06
N002: It was the instalment for its term loan. And this is a company that made a net profit of one crore fifty lakh rupees last year.  [SCENE: Sarang Pumps Pvt Ltd — Net Profit ₹150 lakh, yet EMI cheque bounced]
N018: One hundred sixty is still good money. So something else took it.  [SCENE: Operating cash is +₹160 L — why did the EMI cheque still bounce?]
N025: The company had one hundred thirty lakh on the first day of the year. Take away one hundred ten, and only twenty was left on thirty-first March. In April the wages and the suppliers took that.  [MYSTERY SOLVED: Opening Cash ₹130 L − ₹110 L = Closing Cash ₹20 L → April wages and suppliers → EMI cheque bounced]

### abm/C09
N087: Ten per cent of four thousand lakh rupees is four hundred lakh rupees, and four hundred eighty lakh rupees is twelve per cent of turnover, crossing the ten per cent limit for services; so prior shareholders' approval by an ordinary resolution is required, and any related-party shareholder is barred from voting.

### abm/C13
N006: Before we run Tejal's numbers, let us put plain English on what a Bill of Exchange actually is under the Negotiable Instruments Act, eighteen eighty-one.  [N: 'Bill of Exchange (NI Act, 1881): unconditional written order to pay']
N056: Step two: Western Agro Tractors logs in and accepts the Factoring Unit online; once accepted, it carries the same legal enforceability as a physical bill under the Negotiable Instruments Act and Factoring Regulation Act.  [N: 'Step 2: Buyer accepts FU online → Legally binding instrument (NI Act & FRA)']

### abm/C18
N002: Inside is a promissory note from an old customer, Kamble Hardware. It is three years and two months old, and nobody took a fresh letter from the borrower.
N035: Now the three clocks. For a promissory note payable on demand, it is three years. And the count starts from the date on the note, not from the first missed instalment.  [Limitation Clocks · Money lent / DPN → 3 years from date of loan or note (Arts. 19, 21, 35)]
N045: The second way: he pays part of the loan or the interest. But the payment must show his own handwriting or signature, such as his cheque or a slip he signed. A fresh three years starts from the date of payment. This is section nineteen.  [Before expiry · Limitation Act s. 19 · Part-payment + payer's signed writing → fresh 3 years from payment date]
N048: Your turn at the desk now, and take your time with the dates. A trader signed a demand promissory note on fifteen July two thousand twenty-three.
N089: Three years and four months ago, Sukhdev signed a demand promissory note for fifteen lakh rupees. His godown is mortgaged, and Nivrutti gave a guarantee. Since then there was no payment and no letter.  [Case Facts · ₹15 lakh DPN (3 yrs 4 mos old) + Registered Godown Mortgage + Nivrutti's Guarantee · No AOD/payment]
N114: Four things from memory. The time to sue on a promissory note. The time for a mortgage. The section that brings a dead debt back. And the days a bank has to return property papers.
N116: At your branch tomorrow, open one live loan file. Look at the date on its promissory note or its last acknowledgement, and see how much of the three years is left.

### abm/C19
N014b: Now come back to pledge for one special case, because a paper can be pledged too. A trader keeps his grain in a registered warehouse and gets a Negotiable Warehouse Receipt, NWR for short. Whoever holds it by a proper transfer has the right to the grain.  [Negotiable Warehouse Receipt (NWR / e-NWR) · Warehousing (Development and Regulation) Act, 2007 · transferred by endorsement]
N029b: But not everything in the bank can be held. A locker, a sealed box left for safe custody, a cheque given for one stated purpose: the lien does not touch these.  [No general lien on: safe custody articles, locker contents, goods or money given for a specific purpose]

### abm/C21
N019: Two, cheques are bouncing, twice a week. Three, the sales passing through the account have fallen. And four, the company has not filed its GST returns for two months.  [More EWS (on card): Devolved Letters of Credit · Invoked Bank Guarantees · Routing sales to outside banks · Auditor resignation · Diversion to sister ]
N026: And which of these is not a danger sign? Late stock statements. A customer whose orders are growing asks for more money. Cheques that bounce twice a week. Or sales that stop coming through our account.  [Check 1B: Which is NOT a danger sign? (Late stock statements / More orders, asks for a higher limit / Cheques bounce / Sales go elsewhere)]

### abm/C25
N020: Why? The balance goes up and down every day. A trader goes above his limit on Monday, and a cheque comes in on Wednesday. That is normal business, not a default.  [Balance moves daily → a short excess is normal]

### abm/C30
N053: Now Vasantrao comes with his chequebook. I will pay you, he says, only take the case back. Ninety-two per cent of the committee agrees.  [Vasantrao wants to settle · 92 % agree]

### abm/D12
N043: The chair at Mechi Finance is not empty any more, and Tenzin's month across the street is over. He takes his tea cup and goes home to Teesta Bank. There, a very bad cheque is waiting for him.  [Next: fraud and forgery]

### abm/D13
N001: The cheque lies in the middle of the table, and nobody wants to touch it. Two lakh rupees, paid out last Friday. The signature looks perfect. But the customer, old Mister Dorjee, says, I never wrote this.  [One cheque · ₹2 lakh · 'I never wrote this']
N032: But the cheque is worse. A cheque is an order to pay money, and, just like a will or a share certificate, a paper of great value. For false papers of this kind there is another section, three hundred and thirty-eight. It goes up to ten years, or even prison for life.  [Valuable security, will, authority to receive money: BNS Section 338: up to 10 years or life + fine]
N055a: Two hands for tonight. In the left hand the lie, that is fraud. In the right hand the false paper, that is forgery. Write the section and the years on each palm. Mister Dorjee's cheque needs both hands.

### abm/D15
N012: Stop one, the early warning. Cheques come back. The stock report is late. A lot of cash goes out on one day. The computer should see such signs by itself.  [1. Early Warning Signals (EWS), linked to the core banking system]

### abfm/A01
N063: So good managers matter, and good managers cost money. That brings us to a sharp shift into company law for the last topic of this unit, one the exam asks as a sum: how much may a company pay the people at the very top? Mandovi Bank's Board is fixing the Managing Director's pay for the year. Harsha grins. Nice work, he says, if   [Board reviewing MD's pay · Can a board pay whatever it wants?]

### abfm/A03
N035: We have seen the four-step loop. Now a practical question hits Harsha: should the board in Panaji also decide how many cheque books Hubballi stocks each Monday? Obviously not, says Ketan. Strategy sits on three distinct levels, from the top down.  [Who decides what? 3 Levels of Strategy: Corporate → Business → Functional]

### abfm/A03b
N075: Namrata puts two units on the screen. The old deposit branches lead a market that hardly grows, and money is left over every month. The cheque-printing company has a very small share of a market that is shrinking, and it asks for ten crore rupees for new machines.  [Old branches: slow market, big share, surplus · Cheque printing: shrinking market, tiny share, wants ₹10 cr]

### abfm/A06
N023: A new circular lies on the counter. In it are three sentences. Never tell anybody your password. To close an account, first check the form, then take back the cheque book, then pay out. Senior citizens may be served first, if the officer thinks it right. Name the three.  [1. 'Never share your password' · 2. 'First the form, then the cheque book, then pay' · 3. 'Seniors first, if the officer thinks it right' → policy, ru]

### abfm/A21
N010: Each new account brings us about five hundred rupees in a year. And it costs us two hundred, for the card, the cheque book and the checking of the papers. That is the variable cost.

### abfm/B11
N041: Ninety-nine. You go through the dollar, like crossing a bridge. This is a cross rate.

### abfm/D07
N002: Under it is a letter from her aunt, with a cheque. And a card from her old college: workshop, second floor, key returned. There Yazhini built the first dryer, for two years, without rent.
N014: Number five, Series B and Series C. The same again, only larger. New factories, other countries, perhaps you buy a competitor.  [5 SERIES B, C: large EXPANSION · the risk falls, price and cheque rise]

### abfm/D10
N014: The one with the saplings is Charulata. The firm is young. She takes a small part, ten to thirty-five percent, in twenty or thirty firms. And she pays with real money, hardly any loan.  [VENTURE CAPITAL: YOUNG, fast · MINORITY 10% to 35% · 15 to 30 firms · nearly all EQUITY · smaller cheques · CATEGORY I]
N015: The one with the mango tree is Mr. Saldanha. The firm is grown up and earns money every month. He takes more than half, often all of it, in only five to ten firms. And more than half of the price he borrows.  [PRIVATE EQUITY: MATURE, cash every month · MAJORITY 51% to 100% · 5 to 10 firms · 50% to 70% DEBT · large cheques · CATEGORY II]

### brbl/A01
N041: What about the small village credit societies? Section three keeps them outside this Act, but on two conditions. They must not use these words. And no cheque may be drawn on them, or, as the law says it, they must not act as the drawee of cheques.  [s. 3: societies outside the Act IF: no 'bank' words · not the drawee of cheques]

### brbl/A02b
N011: But my cheque also says pay to bearer, says Anasuya. Yes, and the law allows it. Section thirty-one makes an exception for a cheque or a draft drawn on a banker.  [Proviso to s. 31(1): cheques and drafts on bankers are exempt]

### brbl/A03
N010: Does anybody at all escape this book? Yes, the small village society, the Primary Agricultural Credit Society, and the co-operative societies for long loans to farmers. But there is a price. They may not call themselves a bank, and nobody may draw a cheque on them.  [BR Act s. 3: PACS & long-term agri co-ops excluded if no banking words & no cheque drawee role]
N011: Why so much noise about a cheque, asks Vikrant? Because an account with a cheque book is what the public takes for a bank. So only a few may take such deposits: a banking company, the RBI, State Bank, and whoever the Central Government names on the advice of the RBI. There is one more, and it is the Government itself, with its s  [BR Act s. 49A: Cheque deposits only by bank, RBI, SBI, or notified body (except Govt savings bank schemes)]

### brbl/A04
N039: No, you met it with the red book. The Act does not touch it, and it does not touch the societies for long farm loans either. The price was that they do not call themselves a bank, and that nobody draws a cheque on them.  [BR Act s. 3 exclusions: PACS · long-term agri finance co-op (no 'bank' word, no cheque drawee)]

### brbl/A05
N004: It takes deposits from the public, he says, to lend or to invest. It gives them back on demand or later. And people can withdraw the money by cheque or in another way. Section five, clause b.  [BR Act s. 5(b) BANKING: deposits from the public, for lending or investment, repayable on demand or otherwise, withdrawable by cheque, draft, order or]

### brbl/A06b
N014: This is about the rice mill now. The owner has a cheque in his pocket, six per cent of the bank. Vikrant says, let us write him into the register today, and we tell the RBI next week.  [6% today, tell the RBI next week?]

### brbl/A09
N007: Then there are the finance companies. Some of them, you know, may take deposits, if they have permission. But one thing they can never give you, a cheque book for it. Money that you take out by cheque, that is for banks.  [s. 49A, BR Act: deposits WITHDRAWABLE BY CHEQUE: only …]
N067: There is a fixed deposit, made in March two thousand eleven, for three years. There is a dollar account, asleep for eleven years. And there are travellers cheques from two thousand five.  [FD: March 2011, 3 years · dollar account: 11 years asleep · travellers cheques: 2005]
N072: The dollars go in rupees, at the rate of the day of transfer. The travellers cheques do not go at all.  [Rupees, rate on the transfer date · travellers cheques excluded]

### brbl/A10
N026: One paper asked for the number of nominees under section forty-five Z. That is not quite right. Forty-five Z is about giving back paid cheques. But they want to hear four.  [s. 45Z itself: return of paid instruments · nomination: s. 45ZA to 45ZF]

### brbl/A12
N018: Exactly the same. Up to two years in prison, or a fine of up to twice the amount, or both. The section is twenty-five of this Act, and it is the twin of section one hundred and thirty-eight for cheques.  [s. 25 PSS Act: DISHONOUR OF ELECTRONIC FUNDS TRANSFER: up to 2 YEARS, or fine up to TWICE the amount, or both (like s. 138 NI Act)]

### brbl/A14b
N024: And the third door is the youngest one. The National Financial Reporting Authority, NFRA. It comes from section one hundred and thirty-two of the Companies Act. It sits in New Delhi. It looks after the rules for accounts and audit, and it wants the reports of companies to be better.  [NFRA: NATIONAL FINANCIAL REPORTING AUTHORITY · s. 132, Companies Act, 2013 · New Delhi · better corporate financial reporting]
N055: The Companies Act, section one hundred and thirty-two.  [s. 132, Companies Act, 2013]

### brbl/A15
N040: And the smaller registers for five years. Who got which cheque book, who opened the strong room.  [5 YEARS: secondary registers: cheque book, vault, remittance]

### brbl/A22
N009: Only some very small ones stay outside. The village credit societies, the P-A-C-S. But only if they fulfil two things. They don't call themselves a bank, and nobody can draw cheques on them.  [Act does NOT apply to PACS and long-term farm societies, IF: 1. no 'bank', 'banker', 'banking' in use 2. no cheques drawn on them]

### brbl/A24
N004: There is one thing that you can never do at the lion. Put in money today and take it out tomorrow with a cheque. Demand deposits are only for banks.  [NBFCs CANNOT accept DEMAND DEPOSITS]

### brbl/B02
N077: Then the door opens again. A young man, very well dressed, no fish. He has only a cheque with him. Five crore, says the cheque.  [Next time: the large transaction, and the customer who won't explain]

### brbl/B02b
N001: The young man has brought sweets for the staff. He praises the new counter. And then he lays the cheque down, five crore rupees, and asks whether it might be done by noon.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]
N003: What do you do? Take it, send him away, call the police, close the account? This case came five times, always a little differently. Today you learn the answer that is right each time.  [₹5 crore cheque, source of funds not explained → what must the bank do?]

### brbl/B06
N001: Lobo mends nets. He has rolled up the harbour's torn nets for thirty years, and he hasn't missed the cheque yet. In the meantime it lies on Nikhil's desk, under a cup. Pay Lobo or bearer, nine thousand rupees.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]
N003: A paper that is worth money for whoever holds it. How does a paper manage that, and which papers can't do it? And there's one small French word that the exam has asked nine times. It will come soon.  [NEGOTIABLE INSTRUMENT: what it is · how it passes on · what is NOT one]
N004: The law is old. The Negotiable Instruments Act of eighteen eighty-one. In force since the first of March eighteen eighty-two.  [NEGOTIABLE INSTRUMENTS ACT, 1881 · in force 1 MARCH 1882]
N005: Section thirteen names three papers. The promissory note, I promise to pay. The bill of exchange, you there, pay. And the cheque, you there, bank, pay.  [s. 13: PROMISSORY NOTE · BILL OF EXCHANGE · CHEQUE]
N008: Why isn't a bill of lading one? It passes from hand to hand, and whoever has it gets the goods. That's nearly the same. So people call it quasi-negotiable. Only half a brother.  [BILL OF LADING: DOCUMENT OF TITLE TO GOODS · QUASI-NEGOTIABLE]
N018: And could the fish company simply print notes itself, pay the bearer a hundred rupees whenever he likes? That would be money. Only the RBI and the Central Government may do that. Cheques are allowed.  [RBI ACT, s. 31: promissory note or bill PAYABLE TO BEARER ON DEMAND: only the RBI or the CENTRAL GOVERNMENT (cheques on a banker exempt)]
N051: Five marks from the foot of the ghat. In Hebri, a rubber dealer has written a bill of exchange, one lakh, to the order of Vimala.  [Case · Hebri Hills Bank · bill of exchange ₹1 lakh to the order of Vimala · officer: Harish]
N080: Nine thousand rupees, with a brown ring on it. Lobo laughs. Then he takes another paper out of his shirt, quite crumpled. I promise to pay, it says, and below that, five hundred rupees and a goat.  [Next time: note, bill, cheque, and what each must have]

### brbl/B07
N004: So today it's about three papers and what each one needs. Then dates and days. And then the three kinds of holder that the exam loves most in the Negotiable Instruments Act. Holder, holder in due course, holder for value.  [3 PAPERS · DATES and GRACE · 3 HOLDERS]
N005: A promissory note says, I promise. It is in writing, without an if, and signed. Two people are enough. The maker, who promises, and the payee, who gets the money.  [PROMISSORY NOTE (s. 4): written, UNCONDITIONAL UNDERTAKING, signed by the MAKER, certain sum · MAKER + PAYEE]
N007: A bill of exchange, under section five, says, you there, pay. So it isn't a promise, but an order. And therefore three people. The drawer gives the order. The drawee has to pay. And the payee gets the money.  [BILL OF EXCHANGE (s. 5): UNCONDITIONAL ORDER · DRAWER + DRAWEE + PAYEE]
N010: And the cheque is a special bill. The drawee is always a bank, and it is always payable at once, on demand. Section six.  [CHEQUE (s. 6): a BILL OF EXCHANGE on a specified BANKER, payable only ON DEMAND]
N019: The third is four months old. A cheque lives for three months from its date. And so do drafts and pay orders.  [VALIDITY: 3 MONTHS from the date: cheque, draft, pay order]
N021: Speaking of drafts, what if somebody comes for a demand draft and puts down sixty thousand in cash? For fifty thousand and more, cash isn't allowed — it must come from the account, or against a cheque.  [DRAFT, NEFT, IMPS, travellers cheque of ₹50,000 AND ABOVE: ✗ cash · ✓ debit to account or cheque]
N040: And now the heart of it, three kinds of people who can have a cheque in the hand. Jacinta has a good cheque for forty thousand. Let's send it on three journeys.
N044: Second journey. She buys ice for it from the ice factory. The factory gave something for it, got it before it was due, and knew nothing bad about it. It is a holder in due course, under section nine.  [HOLDER IN DUE COURSE (s. 9)]
N059: Now let's test five marks with a quick case study from the town of the thousand pillars. Wilson has a bill of exchange from the tenth of May, payable four months after date. He bought it honestly in June from a trader.  [Case · Moodbidri Pillars Bank · Prema · Wilson: bill of 10 May, 4 months after date, bought in June]
N086: Write a promissory note for a hundred rupees to your best friend, and check each word of section four.  [Your task: write one valid promissory note]
N088: Nikhil is meanwhile holding one of Jacinta's cheques against the window. Forty thousand. In the light, you can see that one zero looks newer than the others.  [Next time: who is bound by a signature, and what a change does]

### brbl/B08
N001: Four thousand, or forty? Nikhil holds the cheque against the window again. The last nought is blacker than its sisters. Outside, a gull walks along the sill and looks at it as well.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]
N017: And now a question that came twice, and that is so often answered wrongly. A Mr. Mehra has thirty-five lakh in his account. He writes a cheque for two lakh for a trader. The bank sends it back by mistake.  [Balance ₹35 lakh · cheque ₹2 lakh · bank dishonours by mistake]
N019: No. The bank has a contract only with Mr. Mehra, who wrote the cheque. It must compensate him for the wrong it did. Section thirty-one.  [WRONGFUL DISHONOUR (s. 31): bank compensates the DRAWER only · ✗ payee]
N035: And if Lobo has got a cheque from Jacinta and changes it himself? Then he loses not only the cheque. He can't even ask for the money for his nets any more.  [Altered by the INDORSEE: indorser discharged, even for the original CONSIDERATION]
N043: In the clearing by image, C-T-S, it is even stricter. Nothing on the cheque may be corrected, except to renew the date. One needs a new cheque.  [CTS-2010: NO corrections, except DATE validation]
N048: And the empty, stamped paper, called an inchoate instrument? If somebody writes more into it than was agreed, only a holder in due course gets the whole amount. All others only what was meant.  [INCHOATE (s. 20): holder in due course → full, up to the stamp · others → only the INTENDED amount]
N053: Five marks from a village between areca trees. Umesh writes a cheque for six thousand to Celine. She adds a nought, and passes it on to a shop, which knows nothing.  [Case · Shirva Garden Bank · Umesh → Celine ₹6,000 → altered to ₹60,000 → a shop]
N080: Take a used cheque from your own drawer and mark on it who the three people are.  [Your task: name the 3 parties on one cheque]

### brbl/B09
N001: At ten past ten there are four people in the queue, and each has a cheque in his hand. Four names, four faces, and Nikhil knows not one of them.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]
N004: First the duty. A cheque is in order if it is properly written, signed by the customer, not too old, and the money is there. Then you must pay.  [s. 31, MUST pay if: properly DRAWN · SIGNED by the drawer · within VALIDITY · SUFFICIENT FUNDS properly applicable]
N008: And if a girl of fourteen brings a cheque in her own name? She may.  [MINOR as payee: may present and give a valid discharge (s. 26)]
N012: First umbrella, section eighty-five. An order cheque, and the signature on the back is false. You can't know how each payee in the world signs. You're protected.  [1 ORDER CHEQUE, FORGED INDORSEMENT: protected, s. 85(1)]
N015: And the fourth you know already, section eighty-nine. The change on the cheque that nobody could see.  [4 HIDDEN material alteration: s. 89]
N028: Two parallel lines. That's a general crossing. It says, not in cash, only through a bank.  [GENERAL CROSSING (s. 123): TWO PARALLEL TRANSVERSE LINES → pay only to a BANKER]
N029: If the name of a bank is written across it, it's a special crossing. Then only this bank may collect the money. And for this one doesn't even need the lines.  [SPECIAL CROSSING (s. 124): NAME OF A BANKER across the face (lines not needed) → pay only to THAT banker or its agent]
N032: And if you pay a crossed cheque in cash after all, you're liable to the true owner. Section one hundred twenty-nine.  [s. 129: crossed cheque paid wrongly → liable to the TRUE OWNER]
N033: If you pay it properly, it counts as if the true owner had got the money. Section one hundred twenty-eight.  [s. 128: crossed cheque paid in due course → as if paid to the TRUE OWNER]
N034: Sometimes two words stand between the lines, not negotiable. Many think, then nobody may pass it on. That's wrong. It can be passed on. But the next one never gets a better right than the one before him.  ['NOT NEGOTIABLE' (s. 130): still transferable, but NO BETTER TITLE than the transferor]
N047: Five marks from the green side of the hills. Yashwanti is the manager, Cyril the cashier. Five cheques in one morning, all handled in good faith.  [Case · Belthangady Valley Bank · Yashwanti, Cyril · all paid in good faith, without negligence]
N074: The queue is gone. Only the third man is still standing there. His cheque was fine, the name, the date, the signature. Only the account has eleven rupees in it.
N075: And now, he asks? He asks it quite softly. He has worked on a boat for two months for this cheque.  [Next time: when a cheque bounces]

### brbl/B09b
N001: Babanna is a deck hand. For two months he hauled in nets at night, and at the end the boat owner wrote him a cheque. Thirty thousand rupees. It is good paper, with a beautiful signature. But the account behind it is empty.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]
N003: No, says Leelavathi, the real process is only beginning now. Come, sit down. We'll write three numbers on the back of your hand. Thirty, fifteen, one. More than fifty old questions hang on them.  [s. 138, NEGOTIABLE INSTRUMENTS ACT · 30 · 15 · 1]
N004: Section one hundred thirty-eight. Whoever writes a cheque when there isn't enough money in the account, or for an amount exceeding what was arranged with the bank, commits an offence.  [s. 138: DISHONOUR for INSUFFICIENT FUNDS or EXCEEDING THE ARRANGEMENT]
N005: What does he get for it? Prison up to two years. Or a fine up to twice the cheque. Or both.  [Up to 2 YEARS · or FINE up to TWICE the cheque amount · or BOTH (✗ old: 1 year)]
N008: But this does not apply to every cheque. It must have been for a debt, something one really owes. If I give you a cheque for your birthday, and it bounces, that's embarrassing. But it's no crime.  [Only for a LEGALLY ENFORCEABLE DEBT or liability · ✗ GIFT, charity = valid DEFENCE]
N012: Now the back of the hand. First, the cheque must be brought to the bank within three months.  [0. PRESENT within 3 MONTHS of the cheque date]
N028: No. Since twenty fifteen, the case goes to the court of the place where he paid in the cheque, at his own bank's branch.  [Paid in through an ACCOUNT → court where the PAYEE'S bank branch is]
N042: The first is section one hundred forty-three A. In the first court, while the case still runs. If the drawer says, I'm not guilty, the court may already order him to pay something. At most twenty per cent of the cheque.  [s. 143A, TRIAL COURT: INTERIM COMPENSATION up to 20% of the CHEQUE AMOUNT]
N044: At most twenty, of the cheque. At least twenty, of the fine. First court, then appeal.  [143A: MAXIMUM 20% of cheque || 148: MINIMUM 20% of fine or compensation]
N052: Five marks from the edge of the forest. Dayanand owes Philomena a lakh for pepper. His cheque comes back on the first of June, funds insufficient.  [Case · Ujire Forest Bank · Dayanand → Philomena, ₹1,00,000 for pepper · returned 1 June 2027]
N079: Explain these three numbers today to somebody who gets paid by cheque.  [Your task: teach someone 30 · 15 · 1]

### brbl/B10
N014: That would be the end of all banks. Every day you fetch hundreds of cheques. So the Act opens an umbrella.  [→ protection: s. 131]
N042: Five marks from the river crossing. Gopal works at the Bantwal Ferry Bank. A teacher whom he has known for years, with all her papers in order, pays in a crossed cheque of ninety thousand.  [Case · Bantwal Ferry Bank · Gopal · a teacher, KYC complete · crossed cheque ₹90,000]
N043: A month later it turns out that the cheque had been stolen from a firm, and the teacher had bought it in good faith from a colleague. The firm demands the money from the bank.  [The cheque had been STOLEN · the true owner claims ₹90,000 from the bank]

### brbl/B11
N001: Jacinta doesn't put the cheque down. She holds it up like a fish of forty kilos. Twelve thousand dollars, she says. My first. Nikhil has to laugh, and then he's afraid. He has never touched a dollar.  [CAIIB BRBL · Banking Regulations and Business Laws · Module B · May / June 2027 · rules up to 31 December 2026]

### brbl/B14
N015: The second one collects. For half an hour, all payments lie in one pot. And at the end, one only works out who still owes what to whom. That is netting.  [NETTING: set off or adjust obligations among participants → pay only the DIFFERENCE · NEFT, UPI, cheque clearing]

### brbl/C01
N055: Now let's test five marks with a case study from Manvi. Manvi Town Bank is an urban co-operative bank, not a scheduled one. It has sixty-two crore of deposits. Yallamma's cheque book didn't come for two months. She wrote to the bank. For thirty-five days, nobody's answered. Ambrose sits at the counter.  [Case · Manvi Town Bank: non-scheduled urban co-operative, deposits ₹62 crore · Yallamma, cheque book late, written complaint, 35 days no reply · Ambro]

### brbl/D09
N088: Everything that can be moved, even shares and grass. Not money and not a debt. The papers of ship, dock, godown and railway do. The airway bill doesn't, nor the invoice, nor the bill of exchange. The price is money.

### brbl/D18
N051: The name has to stand outside every office, and on every letter, every hundi and every promissory note. If it's missing, that costs a thousand rupees a day, at the most a lakh.  [NAME outside every office, on letters, bills, notes · default ₹1,000 a DAY, up to ₹1 LAKH]

### brbl/D35
N076: And the man himself? asks Nagaveni at breakfast. The one with the white letters. He'll only have to pay? No, says Mr. Sadashiva. For him there's the second road. And at its end there's a door with bars.  [Next time: PRISON under the IT Act, and the cheque that became a PICTURE]

### brbl/D35b
N003: How many years does he get? Today it's about penalties and prison terms under the Information Technology Act. Only a few of them are really different, and one is for life. And at the end you'll see why your cheques, Priyanka, don't travel any more, though they still arrive.  [how many YEARS? · who may INVESTIGATE? · PROTECTED systems · the CHEQUE as a picture]
N082: Mrs. Bano shuts her notebook. They got him because of a pizza, she says. He'd ordered it with a stolen password. Tell me the years, the letters, who may investigate, and what happens to a cheque.  [3 / 7 / 10 / LIFE? · 66 B, C, D, F? · INSPECTOR · CHEQUE: image, paper stays?]
N083: Three years for nearly everything. Seven for not helping, ten for a protected system, life for terror. An inspector may investigate. And the picture's a cheque, and the paper stays with the bank that collects.

### ppb/A01
N007: Gowri takes two things from the counter, a passbook and a cheque leaf. Look at these two, she says. The whole definition is hidden in them.  [Passbook + cheque leaf = the core of banking]
N008: The definition stands in the Banking Regulation Act of nineteen forty-nine. We will call it the BR Act. The RBI Act and the Negotiable Instruments Act will also appear among your options in the exam. Leave them.  [Defined in: Banking Regulation Act, 1949 (BR Act)]

### ppb/A01b
N003: Two customers step up together. Suresh runs a groundnut oil mill near the market, carrying deposit slips and a ten lakh rupee cheque from a good harvest.  [Suresh (oil mill): deposit slips + ₹10 lakh cheque]
N030: Now Suresh lifts his ten lakh rupee cheque. Breaking a normal fixed deposit early costs a penalty, he says. Do you have a deposit I can simply sell to another buyer if I need cash in two months.  [Suresh's ₹10 lakh cheque: wants a tradable deposit instrument]
N053: Thimmaiah gently stops her. Large cash payments for outside products are hard to trace, so RBI drew a line. When a bank sells third-party products as an agent, any transaction of fifty thousand rupees and above needs account debit or cheque, plus Permanent Account Number, or PAN, verification.  [Third-party products (RBI KYC Directions, 2025) >= ₹50,000: account debit/cheque + PAN (NO cash)]
N054: Cash is barred at fifty thousand rupees and above. So Lakshmi writes a cheque and shows her PAN card.  [₹60,000 >= ₹50,000 -> cheque/account debit + PAN required]
N071: No. The bar starts at fifty thousand rupees. For forty-five thousand, cash is allowed. Five thousand more, and she must pay by account debit or cheque and show PAN.  [₹45,000: cash allowed · ₹50,000 and above: account debit or cheque + PAN]
N087: So now you know why Suresh's daily cash earns nothing, why his green deposit needs outside verification, and why his electronic Certificate of Deposit moves by sale instead of a loan. You also know why Lakshmi gets doorstep care over seventy, pays by cheque with PAN at fifty thousand, and leaves her deeds free of general lien.

### ppb/A02
N008: And where does this relationship live? At the branch counter, from the moment an account opens or a transaction starts. A regional or zonal office supervises branches and clears big loans; it does not take daily cash or cheques from the public.  [Branch = public counter · Regional / Zonal office = supervision, NOT daily retail counter]
N076: The Indian Contract Act of eighteen seventy-two, Section one hundred and eighty-two. If the Negotiable Instruments Act appears in the options too, do not pick it.  [Indian Contract Act, 1872 · Section 182]

### ppb/A03b
N028: Suppose an educational trust receives seven lakh rupees by cheque and four lakh rupees in cash in August. Its monthly receipts reach eleven lakh rupees, above ten lakh, so the bank files an NTR by September fifteenth. Because cash is only four lakh, no CTR applies there.  [NPO ₹7L cheque + ₹4L cash = ₹11L in Aug -> NTR by 15 Sep (no CTR)]

### ppb/A04
N030: Now Revathi reaches her spice-packing firm. Because a firm or company cannot sign for itself, the bank checks three layers: the entity's formation papers and resolution, every authorised signatory who will sign cheques, and the Beneficial Owners.  [Legal entity account: KYC of 1. Entity · 2. ALL authorised signatories · 3. Beneficial Owners (BO)]
N037: Revathi mentions her salaried accountant, who signs the firm's cheques. Thimmaiah shakes his head. We run CDD on the accountant as an authorised signatory, he says, never as a Beneficial Owner. Only the controlling partners are BOs.  [Authorised employee/signatory ≠ Beneficial Owner (gets CDD as signatory only)]
N041a: Even a Basic Savings Bank Deposit Account, or BSBDA, is a full-KYC zero-balance account with no balance or credit cap. It gives at least four free withdrawals a month, twenty-five free cheque leaves a year, and allows only one BSBDA across all banks.  [BSBDA: full KYC · zero balance · no balance/credit cap · >=4 free withdrawals/mo · 25 free cheques/yr · max 1 across banks]

### ppb/A04b
N038: Second errand. Veeresh finds a cheque in his shirt pocket. It is four months old. Can I still get the money, he asks. Thimmaiah gives it back to him.  [Veeresh's 4-month-old cheque]
N039: A cheque is good for three months from the date written on it. Not a day more. And three papers that the bank itself writes have the same life: the demand draft, the pay order and the banker's cheque. An old book says six months. That was changed in April twenty twelve.  [Stale after 3 months (cheque, DD, PO, BC) · old rule: 6 months prior to Apr 2012]
N040: He tries another one. This cheque is for my brother, and it is crossed account payee. Put it into my account, we are one family. No, says Gowri. Account payee means only the person named on the cheque.  [Account payee cheque: collect ONLY for the named payee]
N041: Is there no exception at all? One, and it is small. A co-operative credit society is a savings club of its members. It is not a bank, so it keeps its own account with a bank. If a member brings his account payee cheque to the society, the society's bank may collect it, up to fifty thousand rupees.  [Sole exception: up to Rs 50,000 for co-operative credit society customers (constituents = payees)]
N043: Take the cash back, says Keerthana, and pay from your account. From fifty thousand rupees upwards, a draft may not be bought with cash. The same holds when you send money by NEFT or IMPS, and when you buy a traveller's cheque. The money must come from an account or by a cheque, so that it leaves a trail.  [DD / MT / TT / NEFT / IMPS / TC >= Rs 50,000: account debit or cheque ONLY (no cash)]
N060: Third, a balance that does not fit the traffic: four thousand rupees lie there, but forty lakh went in and out this month. And fourth, somebody deposits cheques of other people, and next morning takes out everything in cash. All four must be watched closely.  [Watch: 3. High turnover vs low balance · 4. Third-party cheques → large cash withdrawals]
N062: What are the signs? Small amounts of cash from many towns across the country. Or a bundle of cheques, all for nearly the same amount. Then we do not wait. We report at once, and to two places: to RBI, and to the Financial Intelligence Unit, FIU-IND, the government office that reads such reports from all banks.  [MLM red flags (small nationwide cash deposits / bulk similar cheques) → report immediately to RBI AND FIU-IND]
N072: Not in cash, because it is over the line of fifty thousand. He pays from his account or by cheque. And Sudhakar's own name must be on the front of the draft.  [No cash (>= Rs 50,000 = account debit or cheque) · purchaser's name on face of DD]
N084: No. Three months were over on first June. A pay order has the same three-month validity as a cheque.  [No: more than 3 months]

### ppb/A05
N011: Now Meghna puts a cheque on the glass. Her uncle has sent it for her birthday, payable to bearer. Can we pay a child? We can. Section twenty-six of the Negotiable Instruments Act lets a minor pass on a cheque. It binds everybody else, but not her. So the bank has paid the right person, and it is safe.  [NI Act s.26: Minor can negotiate cheque binding others (not self) -> valid discharge]
N026: So Bharati, the music teacher, gets everything. A cheque book, an ATM card, net banking, a locker, a current account if she needs one. She must not be treated differently from anybody else.  [Visually impaired: ALL banking facilities without discrimination]

### ppb/A05b
N008: He has seen a bad case. Two signatures were needed on the cheque. One was genuine, the other was forged. Shall we pay half, somebody asked. No. If one signature that we need is false, the whole cheque is worth nothing, and the bank may not touch the account.  [Jointly operated account: forgery of even ONE required signature = entire cheque VOID]

### ppb/A06
N026: Does Basappa need a letter for every small thing? No. If he buys sacks for the mill, or endorses a cheque in the usual course of its business, the firm is bound. Nobody has said it aloud, but everybody may expect it. That is implied authority, Section nineteen one.  [Section 19(1): Implied authority binds firm for usual business acts]
N028: And there is one mistake a banker never makes. A cheque comes in the name of Tungabhadra Dal Mill, and Basappa says, put it into my own account, I will settle it with them. Never. If you do it, the bank may have to pay it again.  [Never credit firm's cheque into a partner's personal account]
N030: Yes, and at once. Any partner can stop a cheque, also a sleeping one. And if a partner writes to us that they are fighting, then from that day all of them must sign together.  [Stop-payment by ANY single/sleeping partner = VALID · Dispute -> joint operation only]
N067: She has a cheque with her. It is crossed account payee, and it is made out to her, not to the HUF. Can it go into the HUF account? You learned that such a cheque goes only to the payee. But the Karta and her family are a special case. With the mandate of the HUF, and with due care, the bank may do it.  [A/c payee cheque in Karta's name -> HUF account ALLOWED with mandate & precaution]

### ppb/A06b
N030: My brother and I will sign every cheque together, says Srinivas. And if somebody copies my brother's signature? You know this rule from the joint account. One of the two is forged, so the whole cheque is worth nothing.  [Joint operation per Board Resolution · Forgery of even ONE joint signature = cheque VOID]
N047: The first is good, because the company lives on. The second is worth nothing, because one signature is forged.  [Death = no freeze (Monday valid) · 1 forged joint signature = Wednesday cheque VOID]

### ppb/A07
N015: Since first April twenty twenty-six she gets more, and all of it free. A passbook, internet banking, mobile banking, and a cheque book with at least twenty-five leaves a year.  [From 1 Apr 2026, free: passbook · internet + mobile banking · 25 cheque leaves a year]
N024: It is the receipt of the fixed deposit that she and her husband hold. Can somebody now go and sell it, she asks. No. On every such receipt is printed: not transferable. It is not like a cheque that you can hand on.  [FDR: 'Not Transferable' → NOT a negotiable instrument]
N036: At noon a car stops outside. Keshav looks after the money of a cotton mill, and he puts a cheque for two crore rupees on the glass. For such a sum, he says, I would like to talk about the rate.  [Keshav, cotton mill · Rs 2 crore · can he bargain?]
N071: A is wrong. The receipt is not transferable. It moves only by assignment.  [FDR = not negotiable]

### ppb/A08b
N028: The picture shows only real money. This morning Govindappa gave us a cheque, and it is still on its way to the other bank. Is that his money? Not yet. So the order does not catch it.  [Cheque sent for collection, not cleared → not attached]
N056: Now a cheque of hers for twenty thousand comes in. Can we pay it? The minimum balance did not stop the tax office. But it still counts for her own cheques. Ten thousand of her twenty-five thousand must stay. So only fifteen thousand is free, and the cheque goes back.  [25,000 − 10,000 minimum = 15,000 < 20,000 → cheque NOT paid]
N069: The twenty thousand. The cheque is not money yet.  [Rs 20,000 attached · cheque not]

### ppb/A09
N047: So if we take out one crore in the morning, nobody writes a cheque. Our balance with RBI becomes one crore smaller. If we bring money, it grows.  [Deposit / withdrawal at the chest = adjusts the bank's balance with RBI]

### ppb/A09b
N038: A customer's cheque to her comes back unpaid. When must we give it to her? Within twenty-four hours. And if both accounts are with us, at once.  [Dishonoured cheque: return within 24 hours · same-bank transfer cheque: immediately]
N046: Vasudha has waited at the door with two friends. This is Jagadish. He makes wooden toys and employs nine people, and he cannot see. He wants a cheque book.  [Jagadish, visually impaired, businessman · cheque book?]
N051: And Vasudha wants to know, must I climb your steps for my cheque book? No. Ask for it in any way you like. Twenty-five leaves a year are free, and nobody may ask you to come here for them.  [25 free cheque leaves a year on request, no physical visit]
N052: If you are over seventy, or if you are disabled or very weak, the bank must even come to your house. It brings cash, it fetches cash, it takes your cheque and your life certificate.  [Doorstep banking: above 70 years, disabled, infirm · cash, cheques, DD, KYC, Life Certificate]
N091: If you want to keep one picture of it, take the tea round. Nirmala gets her hundred rupees a day without asking. Farhana knows every fee before she signs. Jagadish gets the same cheque book as you, Saroja signs with her toe, and nobody must beg for a stamp on a slip.

### ppb/A10
N009: And what may Dinesh do? Only what the letter says. It says, sign cheques. So he may not take a loan, and he may not close the account.  [Agent: only the authority given]
N036: And Narayan and Kamala signed such a letter for their fixed deposit. A mandate is not only for cheques. It is any clear order of a customer to his bank.  [Joint depositors: survivor may break the FD early]

### ppb/A11
N002: The suitcase belongs to Philomina. She was a nurse in Muscat for eleven years, and she landed this morning. She had six thousand US dollars in notes, and travellers' cheques for three thousand more. Did she need the form at the customs? You had time to think.  [Philomina · USD 6,000 notes + USD 3,000 travellers' cheques]
N045: There are two lines, and crossing one of them is enough. The first is for everything together, notes and travellers' cheques: ten thousand US dollars.  [Line 1: total (notes + travellers' cheques) above USD 10,000 → declare]
N054: For most countries it is three thousand US dollars in notes for a journey. What you need above that, you take on a card. But in Iraq and in Libya a card is only a piece of plastic. So there you may take five thousand.  [Notes per visit: USD 3,000 · Iraq, Libya: USD 5,000 · rest by card / travellers' cheques]
N056: All of it? You may keep two thousand dollars for the next journey, for as long as you like. And the coins you may keep, however many they are. Nobody wants to count them.  [May keep: up to USD 2,000 (notes + travellers' cheques) · coins without limit]

### ppb/A11b
N005: Iqbal, who exports stone lamps, nods. A buyer in Sweden wants to pay him before he has packed one lamp. He offered a cheque, says Iqbal. Never take the cheque if you need the money for your work now. It goes back to Sweden, and that takes weeks. The wire is the quick one, and it shows clearly that this is an advance for an expor  [Exporter's advance from Sweden: best = bank wire transfer (fast, clear trail)]
N023: And of course the money must be there. We do not send a cheque that has not been cleared yet.  [Cleared funds first]

### ppb/A12b
N005: How does he pay for the flat? By wire from Germany, or from one of his three purses. Not with a bundle of euros in his mother's handbag, and not with travellers' cheques.  [Pay: inward remittance, NRE / FCNR(B) / NRO · NOT foreign notes or travellers' cheques]

### ppb/A14
N005: Papers of that sort have a law of their own, and it is older than all our banks: the Negotiable Instruments Act of eighteen eighty-one.  [Negotiable Instruments Act, 1881 (NI Act)]
N007: The Act knows exactly three of them. The promissory note, the bill of exchange, and the cheque. This is Section thirteen.  [s. 13: THREE instruments · promissory note · bill of exchange · cheque]
N008: And a fixed deposit receipt? You remember what is printed on it: not transferable. So it is none of them. A bank guarantee is not one either, and neither is a savings certificate.  [NOT negotiable: fixed deposit receipt · bank guarantee · savings certificate]
N009: Husna's paper is the first of the three, a promissory note. Whoever writes, I promise to pay, makes a note. It is Section four.  [PROMISSORY NOTE, s. 4: written, UNCONDITIONAL promise to pay a certain sum, signed by the maker]
N012: And if she had only written, I owe you ten thousand? Then she says that there is a debt, but she promises nothing. That is an I-O-U, and it is no note.  [IOU: admits a debt, no promise → not a promissory note]
N014: Which of these is a promissory note? I promise to pay Prema five thousand rupees on demand. I promise to pay Prema five thousand rupees when I marry. And, Prema, I am in your debt for five thousand.  [1. promise, on demand · 2. promise 'when I marry' · 3. 'I am in your debt' → which is a promissory note?]
N017: That is the second one, the bill of exchange, Section five. An order, without any if, to pay a certain sum.  [BILL OF EXCHANGE, s. 5: written, unconditional ORDER, signed by the maker, directing somebody to pay a certain sum]
N024: And the third one you have in your drawer. Look at a cheque. It is also an order. Pay Prema so much. So a cheque is nothing else than a bill of exchange, with two special points.  [CHEQUE, s. 6 = a bill of exchange ...]
N028: Every cheque is a bill, but not every bill is a cheque. Sections four, five, six: the note, the bill, the cheque. Let your fingers count it once.  [s. 4 note · s. 5 bill · s. 6 cheque]
N033: Does Husna also get three days, if her note says on demand? No. On demand is on demand. The same for a bill at sight, that is, one that is paid as soon as it is shown. And the same for a cheque.  [No grace: demand, at sight, cheque]
N042: And a last quick one. What did we learn with Meghna, the girl with the cheque from her uncle? A minor may write and pass on such a paper. Everybody is bound by it, only not the minor.  [s. 26: minor's signature binds all parties except the minor]
N048: The second one is a better kind of holder. The law wants to protect somebody who paid honest money for a paper, and knew nothing bad about it. He is the holder in due course. Section nine.  [HOLDER IN DUE COURSE (HDC), s. 9]
N055: A cheque with a date of next week, paid today: is that one? Never. We did not do what it says.  [Post-dated / stale cheque paid → NOT in due course]
N066: Five short ones, as the paper asks them. One. Which of these is not a negotiable instrument? A: a bill of exchange. B: a fixed deposit receipt. C: a cheque.  [1. NOT a negotiable instrument?]
N068: Two. On whom can a cheque be drawn? A: on anybody. B: on a finance company. C: only on a bank.  [2. Drawee of a cheque?]
N077: Eighteen eighty-one. Second. Give me the three marks of a holder in due course.  [1881 · Memory 2: HDC, three conditions?]
N081: If the two friends quarrel again, tell them this. A note is a promise between two people. A bill is an order, and it needs three. A cheque is an order to a bank, and it cannot wait. The words are stronger than the figures. And the honest buyer is stronger than the thief.
N083: Husna and Prema leave arm in arm. The leaf from the calendar lies in Prema's purse, between two notes of five hundred. It has the better handwriting.  [Next: endorsement and crossing]

### ppb/A14b
N023: So much for the back. But most people here do not write bills. They write cheques. And for a cheque there is a much better lock. Thimmaiah takes a pen and draws two lines across the corner.  [Crossing a cheque]
N024: Nothing else, only two lines, side by side. That is a general crossing, Section one hundred and twenty-three.  [GENERAL CROSSING, s. 123: two parallel transverse lines across the face]
N025: Many people write something between them, and company, or not negotiable. It may be written there, but it need not be. The two lines are enough.  ['& Co.' or 'not negotiable' between the lines: optional]
N026: And what do they do? They forbid the cash counter. Such a cheque is paid only to a bank, that means into some account. So a thief must first have an account, and then he has a name.  [Crossed generally: pay only to a BANKER → no cash over the counter (s. 126)]
N027: You can make the lock narrower. Write the name of a bank across it, for example, Kadamba Bank. Now it may go only through that one bank, or through another that collects for it.  [SPECIAL CROSSING, s. 124: NAME of a banker across the face → only that banker or its agent for collection]
N033: Prema has a cheque in her hand marked not negotiable. So I cannot pass it on, she says. Almost everybody believes that, and it is wrong.  ['NOT NEGOTIABLE' crossing, s. 130]
N039: So if the paper asks which crossing the Act does not know, it is this one.  [General s. 123 · special s. 124 · not negotiable s. 130 · account payee: not in the Act]
N041: Only when those words were not there. Then he can be a holder in due course. With not negotiable he gets no more than the thief had.  [a) no · b) yes, if HDC]
N043: Harish is a plumber. He got a cheque from a hotel: pay Harish or order, forty thousand rupees. He wrote on the back, pay Sudha, and signed. Sudha is his landlady.  [Cheque to Harish or order → 'Pay Sudha' + signature]
N052: Five short ones, as the paper asks them. One. Which crossing is not in the Negotiable Instruments Act? A: special. B: account payee. C: not negotiable.  [1. Not recognised by the NI Act?]
N067: How do you explain it to Prema, before she gets on a bus again? On the back, write to whom it goes, not only your name. On the front, two lines, and the words account payee. Then a thief can use your cheque for one thing only, to wrap his peanuts.

### ppb/A15
N001: You may sit on the high chair today. It is the one in the cheque corner of Kadamba Bank in Hosapete, and from there you decide over other people's money, two hundred times a day.  [JAIIB Principles & Practices of Banking · Module A · May / June 2027]
N005: The date first. A cheque is good for three months. This one is of the first of August. Until when can we pay it? Until the first of November.  [Valid 3 MONTHS from its date · 1 Aug → 1 Nov]
N006: After that it has grown stale, like bread, and goes back. An old book says six months. The same three months are for a draft and a pay order.  [Stale cheque → returned · cheque, DD, pay order: 3 months · old: 6 months (before 1 Apr 2012)]
N016: The one in Telugu is all right. So must you pay it? You must. That is the first duty of a bank, and it is in Section thirty-one of the Negotiable Instruments Act.  [NI Act s. 31: duty to HONOUR]
N027: Think what a cheque is. A customer orders: pay. If he did not sign, there was no order. The paper is nothing. So the bank paid its own money, and not his.  [No genuine mandate → bank cannot debit the customer]
N034: How should you know the signature of Rudresh? He is not even your customer. The law sees that, and here it is kind. If the endorsement looks right, and you paid properly, the bank is free. This is Section eighty-five.  [NI Act s. 85(1): paying bank discharged, if the cheque PURPORTS to be endorsed by the payee and was paid in due course]
N042: For crossed cheques it is the same. If you obeyed the two lines, you are safe. If you paid cash over them, you pay twice, this time to the true owner.  [s. 128: crossed cheque paid as told → protected · s. 129: paid against the crossing → liable to the true owner]
N045: And the changed cheque, the one with Suresh over Ramesh? If the name, the amount, the date, or the crossing is changed without consent, that is a material alteration, Section eighty-seven. The paper becomes void against all who did not agree to it.  [MATERIAL ALTERATION, s. 87: date, amount, payee, crossing → void against anyone who did not consent]
N047: Then Section eighty-nine protects the bank that paid what was written there, in due course. Only then. If a careful eye could have seen the ink, the shelter is gone.  [s. 89: bank discharged ONLY if the alteration (or erased crossing) was not apparent]
N050: Fatima has written a cheque for tobacco, sixty thousand rupees. She has eighty thousand in the account, but the tax office has put an order of fifty thousand on it this morning.  [Balance Rs 80,000 · tax order Rs 50,000 · cheque Rs 60,000]
N063: Three. What may be corrected on a cheque today? A: the amount. B: the date. C: the name.  [3. CTS: which correction?]
N074: If they ask you at home what you decided all day, say it in three lines. A good cheque with free money must be paid. A false signature on the front is our loss, always. A false signature on the back, or a trick that nobody can see, is not our loss, if we were careful.

### ppb/A15b
N002: Puttaraju sells tiles. He put a whole bathroom into the house of Ravindra, a builder, and he got a cheque for one lakh fifty thousand rupees. The cheque has come back. Not enough money, says the paper with it.  [Puttaraju · cheque Rs 1,50,000 from Ravindra · returned: insufficient funds]
N003: Everything else was right, the date, the signature, the name. You were asked, for whom does that become a crime? And how long has he before the judge? We take it day by day, because here everything hangs on the calendar.  [Cheque bounces → crime? calendar?]
N004: First our own duty. When a cheque comes back, the customer must know it at once. The bank gives it back, or sends it off, within twenty-four hours.  [Dishonoured cheque returned / dispatched within 24 HOURS]
N006: And there are customers whose cheques come back often. A bank keeps an eye on them, and its Board has written down what happens then. For cheques of one crore and more there is a special list.  [Frequent dishonour: Board-approved policy · MIS for cheques of Rs 1 CRORE and above, and all stock exchange cheques]
N008: The law is the same Negotiable Instruments Act, though this part was put in much later, Section one hundred and thirty-eight. It makes a crime out of a broken promise to pay.  [NI Act s. 138: dishonour for insufficient funds = criminal OFFENCE]
N017: What can Ravindra get? Prison up to two years. Or he pays, up to twice the amount of the cheque. Or both.  [Punishment: up to 2 YEARS · or fine up to TWICE the cheque amount · or both]
N018: For this cheque twice means three lakh rupees. Suddenly the bathroom is very dear.  [2 × 1,50,000 = Rs 3,00,000]
N019: A quiet question from Keerthana. If he simply closes his account, so that nobody can say, not enough money? That trick is old. He is treated in the same way.  [Cheque issued, account closed → s. 138 applies too]
N020: And to which court? To the one where Puttaraju's bank is, because he gave the cheque in here. In older books you will find the other city, the bank of Ravindra. That was changed in twenty fifteen.  [Court: where the PAYEE'S collecting branch is (since 2015) · before a Judicial Magistrate First Class / Metropolitan Magistrate]
N028: In the middle of this Keerthana turns pale. She has found a slip in her tray. Yesterday Ravindra had written: do not pay the cheque to the painter. And she has paid it.  [Stop-payment instruction overlooked · Rs 12,000 paid to a painter]
N037: To the hills with the vineyards. In Chikkaballapura, at Chitravathi Commercial Bank, Roshni has two bounced cheques before her, and two people who do not speak to each other.  [Case: Chitravathi Commercial Bank, Chikkaballapura · Roshni]
N038: Somanna sold grapes to Ayesha's juice shop, for fifty thousand rupees. Her cheque bounced. The memo reached him on the fifth of May. He was offended, and he did nothing until the tenth of June.  [Cheque Rs 50,000 · memo 5 May · notice 10 June]
N041: Ayesha smiles too early. Her second cheque to him, eighty thousand rupees, comes back as well. This time he writes on the third day.  [Second cheque Rs 80,000 · notice in time]

### ppb/A16
N002: Last week her husband Puttaraju brought a cheque. It was made out to her, and crossed account payee. Put it into my account, he said, we have only one kitchen.  [Cheque to Jayamma, A/c payee · husband: 'put it into mine']
N005: For every cheque there are two banks. One is the bank of the man who wrote it. It pays, and you already sat in its chair in the last class. The other is the bank of the one who brings it. It collects.  [Paying banker (drawer's bank) · COLLECTING banker (payee's bank)]
N008: Must a bank be afraid of every cheque then? No. The Negotiable Instruments Act gives it a shelter of its own. Section one hundred and thirty-one.  [NI Act s. 131: protection of the COLLECTING banker]
N009: But the shelter has four posts, and all four must hold. First, the cheque was crossed.  [1. Cheque CROSSED (generally or specially)]
N010: Why crossed? Because only a crossed cheque has to come through a bank. With an open one he could have gone to the counter himself.  [Open cheque: NO s. 131 protection]
N015: Now a fine point. Sometimes we credit the customer before the money has come from the other bank. Then somebody may say, you did not collect this cheque for him. You had already paid him, so you collected it for yourself. The Act says, that does not matter. The shelter stays.  [Credited before realisation: s. 131 still protects]
N016: And does it hold for a demand draft too? Yes, and for that there is a Section of its own, one hundred and thirty-one A. It was needed, because a draft is not a cheque.  [s. 131A: demand drafts]
N023: A clerk put a cheque into the wrong drawer. Three months later somebody opened that drawer, and by then the cheque was stale. Nobody pays it any more.  [Cheque not presented for 3 months → STALE]
N028: Yashodha likes that. And what does it cost me, she asks? For a savings account nothing, up to one lakh rupees. How a cheque travels today, you will see in the next class.  [Collection charge, savings account: NIL up to Rs 1,00,000]
N034: A cheque is not the only paper that we collect. There is also the bill. Basavaraj has sold cotton to a mill. He writes to the mill, pay me this sum in so many days, and signs it. That is a bill of exchange. He gives it to us. It travels to the mill by post, the mill sees it and pays, and the money travels back.  [Collection of BILLS: a seller's written claim on the buyer]
N041: And what if a cheque that we sent out comes back unpaid? Then Yashodha must have it within twenty-four hours, with a memo that gives the reason.  [Unpaid cheque: back to the customer within 24 hours, signed memo with the reason]
N042: A very large unpaid cheque can be a sign of fraud. So about some of them our Head Office wants to know. Those of one crore and more. And every unpaid one that was written for a stock exchange. Every three months a committee of the Board looks at that list.  [MIS: bounced cheques ≥ Rs 1 crore + all in favour of stock exchanges · quarterly to the Audit / Management Committee]
N049: Dolly has a small shop. She gave in a cheque for ninety thousand rupees, and it has disappeared in the clearing.  [Dolly · cheque Rs 90,000 lost in clearing]
N073: Puttaraju stands outside and waits, with two ice creams. One of them is for the bank, says Jayamma. The other one is mine too.  [Next: the cheque that stays at home]

### ppb/A16b
N007: What did the machine take from the cheque? Pictures, and not only one. Three. The front in shades of grey. The front in black and white. And the back in black and white.  [3 IMAGES: front grey scale · front black & white · back black & white]
N012: And who may truncate a cheque, that is, stop its journey? The bank that collects it, or the clearing house. Not the one who wrote it. This has come up four times.  [Truncated by: the PRESENTING / COLLECTING bank or the CLEARING HOUSE · never the drawer]
N016: A picture can be faked more easily than a physical cheque. So all cheques in India had to become alike. The rule for it is called C-T-S twenty ten.  [CTS-2010 standard: uniform minimum security features]
N020: One thing is not in it, although you know it from every rupee note. The silver thread. That is for money, not for cheques. The paper loves this question.  [NOT mandatory: SECURITY THREAD]
N021: Old cheques without these marks have not been taken in the clearing since the end of twenty eighteen. They are still valid as a paper between people. Only the machine does not want them.  [Non-CTS cheques: out of clearing since 31 Dec 2018 · still valid instruments]
N032: Do the two banks pay each other for every single cheque? No. They count at intervals what each owes to all the others, and only the difference moves. That is multilateral net settlement.  [Settlement: MULTILATERAL NET basis]
N033: And is it open at night, like your phone? No. NEFT, RTGS and I-M-P-S run day and night. The cheques sleep.  [24 × 7: NEFT, RTGS, IMPS · NOT CTS]
N057: Two. Which mark is not needed on a cheque? A: the watermark. B: the security thread. C: the hidden sign of the bank.  [2. NOT a CTS-2010 feature?]
N061: Four. Who may not truncate a cheque? A: the collecting bank. B: the clearing house. C: the drawer.  [4. Who may NOT truncate?]

### ppb/A17
N002: Sahil has got a place at a university. The fee is eight thousand rupees, and the letter says, no personal cheques. Why should they believe me, he says, they do not know me.  [Sahil · fee Rs 8,000 · 'no personal cheques']
N006: Is it a cheque, then? No. A cheque is written by a customer, on his own account. A draft is written by the bank itself, one branch on another. But it is a negotiable instrument all the same, and the law protects a bank that pays it, just as with a cheque. The Negotiable Instruments Act has two Sections for that, Sections eighty-  [DD: not a cheque · but a NEGOTIABLE INSTRUMENT · ss. 85A (paying), 131A (collecting)]
N013: The second is about cash. If you want a draft for sixty thousand, the cash stays in your pocket. From fifty thousand no cash is taken. The money must come from an account, or by a cheque.  [DD ≥ Rs 50,000: NO cash · only from an account or against a cheque]
N014: The exam puts the two figures into one question, so that you mix them up. Twenty is for the lines. Fifty is for the cash.  [20,000 = crossing · 50,000 = no cash]
N015: And the third one is the validity. Three months, like a cheque. After that it is stale. But the money is not lost, because it was paid. The bank that issued it revalidates it by putting a new date on it.  [Valid 3 months · stale DD: revalidated by the ISSUING bank]
N020: No to both. The first is over fifty thousand and in cash. The second is over twenty thousand, so it must be crossed.  [Refuse · A/c payee crossing needed]
N021: Three days later Channabasappa comes running. He digs wells. He bought a draft for a pump, and the pump is bad. Stop the draft, he says, as you stop a cheque.  [Channabasappa · 'stop my draft']
N034: The mail transfer. It was only a message between branches. Mr Rao never held it in his hand, so he could not sign it over to anybody.  [MT: not a negotiable instrument · only to an ACCOUNT, no cash]
N035: The second one was quicker. It went by telegraph, with a secret number in it, so that no joker could send one. The telegraphic transfer.  [TELEGRAPHIC TRANSFER (TT): by telegraph / telex / cable · test key · not negotiable]
N059: Four. What is a banker's cheque mostly used for? A: payments in the same city. B: payments abroad.  [4. Banker's cheque: use?]
N068: Sahil will explain it to his mother like this. My cheque says, I will. The bank's draft says, we will. For the college here it is a pay order, for Delhi a draft. Twenty thousand needs the lines, fifty thousand needs an account. And if I lose it in a tea shop, they have fourteen days.

### ppb/A17b
N004: First, why does she not know it? Let us follow one payment. A shop in Bidar gives a cheque to her salesman. He sends it to her by post. She takes it to the bank. The bank collects it.  [Shop → salesman → post → factory → bank → clearing]
N054: Two. Which one is not part of it? A: collection of cheques. B: underwriting of shares. C: payment of dividends.  [2. NOT a CMS service?]

### ppb/A21
N018: When a cheque comes in, we ask if the man in front of us is really its owner. The law protects us only if we work honestly and are not careless.  [COLLECTING: protected only in GOOD FAITH and WITHOUT NEGLIGENCE, for a customer]

### ppb/AR
N070: The first is the promissory note, with two people in it. The second is a bill of exchange, with three.  [PROMISSORY NOTE s. 4, 2 parties · BILL s. 5, 3 parties]
N080: One hundred and thirty-one. If the cheque was crossed, for a customer, in good faith, and without negligence.  [s. 131: crossed · customer · good faith · no negligence]
N125: One, notes and lien. Two, cheques. Three, those from abroad. Four, sending. And before five, complaints.  [1 cash, lien · 2 cheques · 3 NRI, FEMA · 4 payments, locker · 5 Ombudsman, consumer, RTI]

### ppb/B01c
N033: So Rudresh sells his bills, and Meher comes to the bank. Now the third way. Some companies are so well known that they need neither a factor nor a bank. They borrow straight from the market. They sell a commercial paper. It says, in ninety days we pay you back. No house stands behind it as security, only the name.  [COMMERCIAL PAPER (CP): short-term, UNSECURED promissory paper of a strong company]

### ppb/B06b
N026: How much can he borrow? Under special farmer lending rules, the limit is ninety lakh on negotiable warehouse receipts, and sixty lakh on other receipts.  [PRIORITY SECTOR limit per borrower: Rs 90 LAKH (NWR / e-NWR) · Rs 60 lakh (other receipts), up to 12 months]
N040: Is this a negotiable instrument like a bill of exchange that you can sell at once? No. Because the department has not signed a promise to pay on a fixed date, by law it is only an actionable claim, like a book debt.  [NOT a negotiable instrument · an actionable claim]

### ppb/B08
N035: Banks must lend a part of their money to farmers and other groups, which is called priority sector lending. A loan against such a receipt counts for that too. If the receipt is negotiable, so that it can be passed on to a buyer, it counts up to ninety lakh rupees. If it is an ordinary receipt, up to sixty lakh.  [Priority sector: up to Rs 90 lakh against NWR / e-NWR · Rs 60 lakh against others · max 12 months]

### ppb/B08b
N010: The first paper is the shortest. I promise to pay Kadamba Bank eight lakh rupees, on demand, with interest. He signs, and that is all. It is a Demand Promissory Note, a D-P-N.  [DEMAND PROMISSORY NOTE (DPN): unconditional promise to pay a certain sum ON DEMAND + interest]
N012: You know its shape from the Negotiable Instruments Act, Section four. The one who promises is the maker, that is Somappa. The bank is the payee.  [NI Act s. 4 · MAKER = borrower · PAYEE = bank]
N031: And if somebody signs in another country? Mailari's friend works in Singapore, and he signs a loan agreement there. In Singapore nobody sells him an Indian stamp. So he has three months, from the day the paper first arrives in India.  [Signed OUTSIDE India: stamp within 3 MONTHS after first receipt in India (s. 18) · not for bills and promissory notes]

### ppb/B09b
N001: You came at the right moment. At Kadamba Bank in Hosapete two men are holding the same cheque, one at each end. Neither of them pulls, because it could tear.  [JAIIB Principles & Practices of Banking · Module B · May / June 2027]
N002: One is our clerk Thimmaiah. The other is Irfan, who sells tyres. He brought us the cheque last week, to collect it. Now he wants it back. But his loan was due yesterday, and he has not paid. May we keep the cheque? That was your question.  [Homework: his cheque is in our hands, his loan is overdue → keep it?]
N027: The law for it is not the Contract Act. It is the Transfer of Property Act, Section one hundred and thirty. This has come ten times in past exam papers.  [TRANSFER OF PROPERTY ACT 1882, s. 130]

### ppb/B12c
N030: Below that we go to the ordinary civil court, or to a Lok Adalat. And one odd case from a past paper: a bank credited a cheque to the wrong customer, and he spent the money. That is not an unpaid loan, so the answer there is a civil suit.  [Below Rs 20 lakh: CIVIL COURT, Lok Adalat · money credited by mistake to a wrong customer: civil suit]

### ppb/B13b
N016: You know this clock from the loan papers. It is the limitation period, and for an ordinary loan it runs three years.  [Ordinary loan, promissory note: 3 YEARS]

### ppb/B16c
N017: Is it then a negotiable instrument, like a cheque? Not quite. The Negotiable Instruments Act lists only three such instruments. So people say it is nearly one, quasi-negotiable.  [QUASI-negotiable: not a negotiable instrument under s. 13, NI Act]
N030: It is not a document of title, and it is not negotiable. And nobody sends two thousand boxes like that. It is for small things.  [NOT a title · NOT negotiable · only SMALL consignments]
N039: One small rule of our own branch, before we leave the desk. Our blank letter of credit forms lie in the safe, like blank cheques. They are counted every day, and two of us sign.  [Blank LC forms: SAFE CUSTODY, balanced DAILY, JOINT signatures]
N056: The second one. It is not negotiable.  [Not a title, not negotiable]

### ppb/B17
N004: You met the bill with Basavaraj and his cotton. One man writes to another: pay so much, on that day. It is an unconditional order, in writing and signed, without any if.  [BILL OF EXCHANGE, Negotiable Instruments Act s. 5: written, UNCONDITIONAL ORDER to pay a certain sum]
N006: And which law stands behind such a paper? There is no special law for bill finance in our country. Four old Acts share the work. The Negotiable Instruments Act for the paper. The Sale of Goods Act for the ribs.  [Laws: 1. NEGOTIABLE INSTRUMENTS ACT 1881 · 2. SALE OF GOODS ACT 1930]

### ppb/B20
N017: If he stores his onions in a warehouse and borrows on the receipt, you know the line from the bailment class. Ninety lakh on a negotiable receipt, sixty on another one, for twelve months.  [Against warehouse receipts: Rs 90 lakh (NWR / e-NWR) · Rs 60 lakh (others) · up to 12 months]

### ppb/B21
N021: And after the harvest he need not sell on the worst day. He puts the onions into a warehouse, brings us the receipt, and waits for a better price. You know the lines for that, ninety lakh, and sixty.  [Loan against WAREHOUSE RECEIPT, up to 12 months: Rs 90 lakh (negotiable) · Rs 60 lakh (others)]
N032: And if a small farmer has harvested, and his onions are in the warehouse? Then the cheap interest can go on for six months more.  [Small and marginal farmers, produce in a warehouse (negotiable receipt): up to 6 more MONTHS]

### ppb/B22
N005: Can you give me a cheque book? No. He is not part of the great payment system. You cannot draw a cheque on a finance company.  [2. NOT part of the PAYMENT AND SETTLEMENT SYSTEM: no cheques drawn on itself]

### ppb/B23
N025: The higher one. Crossing even one of the two limits moves you up.  [Cross ONE limit → the HIGHER category]

### ppb/C01
N012: The first was in nineteen eighty-three. It said, put machines on the counters. And let machines read the cheques in the big cities.  [FIRST RANGARAJAN COMMITTEE, 1983 (report 1984): machines at the front counters + MICR cheque clearing in metros]

### ppb/C06
N002: Four hundred kilometres. Must this paper go all the way back by train, before she gets her money? That was your question.  [Homework: a cheque from another city → how does it travel today?]
N008: And a cheque has the same size everywhere, eight inches wide. Otherwise the machine could not take it.  [Standard size 8 × 3 2/3 inches]
N023: Next to Vidya stands Hansa, who trades in turmeric. I have not written a cheque for five years, she says. I send.  [ELECTRONIC FUNDS TRANSFER (EFT)]
N082: Vidya sends a message to her uncle. They have photographed your cheque, and your bank must answer today. The paper stays here for ten years, so your signature is safer with them than with you. And next time please take the bus or the taxi. For my fees the bus is enough.

### ppb/C08b
N013: It learns from examples. If you show it ten thousand false cheques, it finds the next one by itself. Machine learning.  [1. MACHINE LEARNING (deep learning): learns from data]

### rbwm/B03b
N028: And collecting a cheque for a customer is neither of the two. It is only a service.  [Collecting a cheque = a service, no credit]

### rbwm/B05
N026: Then there are services for busy businesses. We collect his cheques in other towns, and pay two hundred suppliers in one go. That is cash management.  [CASH MANAGEMENT services · bulk payments · cheques from many cities]

### rbwm/B05b
N061: And the account itself? In many banks, the branch only scans the papers. One central office checks them, opens the account, and sends out the passbook and the cheque book. If the customer agrees, it can also take her details electronically from the Aadhaar system.  [CENTRALISED account opening: up to passbook and cheque book · Aadhaar e-KYC with consent]

### rbwm/B06
N037: And she gets a debit card with no yearly fee, and at least twenty-five cheque leaves a year.  [DEBIT CARD free, no annual fee · 25 CHEQUE LEAVES a year free (since April 2026)]

### rbwm/B06c
N053: A man brings a cheque from the first of February. Today is the twentieth of May. Too old. A cheque and a demand draft stay valid for three months.  [CHEQUE, DEMAND DRAFT: valid 3 MONTHS from the date]
N054: A woman without an account wants cash for a cheque. She can get it only if the cheque is not crossed, and only at the specific branch of that bank where the account is held.  [Cash without an account: only an OPEN (uncrossed) cheque, at the DRAWEE bank]
N055: If a cheque has two lines across it, it is a crossed cheque, and the money goes only into an account.  [CROSSED cheque → only into an account]
N058: The second is twenty-five cheque leaves a year.  [25 cheque leaves a year free]

### rbwm/B07
N007: What does he get in his hand? A receipt. He may not sell it or pass it on like a cheque. It is not a negotiable instrument.  [FIXED DEPOSIT RECEIPT: not a NEGOTIABLE instrument]

### rbwm/B11
N009: So it is a means of payment with a loan behind it. It is not a cheque, and it is not a card that was filled with money before.  [NOT a cheque · NOT a prepaid card]

### rbwm/B13
N007: And one point in it surprises people. If you have agreed that an instalment is taken from your account, and there is no money, it is a crime, like a bounced cheque.  [SECTION 25: electronic debit fails for LACK OF FUNDS → punishable, like a bounced cheque]
N023: The second is at the bottom of his cheque, in magnetic ink. Nine digits. That is the M-I-C-R code, magnetic ink character recognition.  [MICR code: 9 DIGITS, in magnetic ink on the cheque]
N043: From fifty thousand onwards, the money must come through a bank account.  [Rs 50,000 and above: account or cheque]
N046: Now what about a cheque? Earlier, it travelled in a bag through half of India. Now only its picture travels, under the cheque truncation system.  [CHEQUE TRUNCATION SYSTEM (CTS): only the IMAGE travels]
N049: Since October twenty twenty-five, the cheque pictures no longer wait for a fixed clearing hour; they run all day, from nine to three.  [Since 4 OCTOBER 2025: CONTINUOUS clearing · cheques sent 9 AM to 3 PM]
N052: Since we just heard two thousand eight for cheque truncation, here are the four launch years that exam questions often ask you to match.  [Match: system and year]
N053: Cheque truncation started in two thousand eight, and mobile banking began in October of the same year.  [CTS: 2008 · MOBILE BANKING rules: October 2008]

### rbwm/B13c
N040: She may take up to fifty thousand rupees in cash. The part above that goes into an account, or she gets a cheque.  [CASH up to Rs 50,000 · above: account or cheque]
N052: In eight of them we were weak, because we still use too much cash and too many cheques.  [WEAK in 8: much CASH · many CHEQUES · few card machines per person]

### rbwm/B14b
N025: And what if there is not enough balance in the account on that day? It is an offence, just like a bounced cheque.  [No funds → PSS Act, section 25]

### rbwm/C03b
N045: One last thing, stopping a payment. With a cheque you may have a day. Here the money is gone in seconds, and the bank must tell the customer so.  [STOP PAYMENT: very little scope · bank must tell the customer]

### rbwm/D09
N013: Fifth, for fifty thousand rupees or more it takes no cash. The money must come from an account or by cheque.  [5. Rs 50,000 and above: NO CASH, only from the account or by cheque]

### rbwm/D11b
N031: The first was section eighty double E, now section one hundred and thirty. It gave an extra fifty thousand rupees of interest.  [OLD 80EE → NEW 130: extra Rs 50,000 INTEREST]

### ieifs/A19
N024: Rani's father Dinesh worked on two days last week. On the others he stood at the crossing, and nobody took him. Does he have work, or not? It depends on how you ask.  [Two days of work in one week: employed?]

### ieifs/A23
N033: Now to the sign on the wall. Under section one hundred and thirty-five of the Companies Act of twenty thirteen, a large company must do something for society. India was one of the first countries to put that into a law.  [CORPORATE SOCIAL RESPONSIBILITY (CSR): COMPANIES ACT 2013, SECTION 135]
N077: Section one hundred and thirty-five.  [SECTION 135]

### ieifs/B09
N028: Lay both over each other on Mythili's sheet. One goes down, one goes up. They cross in one place.  [IS × LM: one crossing]

### ieifs/C21
N049: It also watches how money travels, by cheque and by wire, under the Payment and Settlement Systems Act of two thousand seven. If one bank there does not pay, others could fall with it. That is systemic risk.  [PAYMENT AND SETTLEMENT SYSTEMS ACT, 2007 → against SYSTEMIC RISK]

### ieifs/D03
N035: It is a promise to pay on a fixed day, and it exists only in electronic, or demat, form.  [USANCE PROMISSORY NOTE · only in DEMAT form]
N050: The third is from the tyre factory. Commercial paper, C-P. A company says, lend me money for sixty days, here is my promise. Nothing else.  [COMMERCIAL PAPER (CP): company's PROMISSORY NOTE, UNSECURED, at a DISCOUNT]
N071: It does not send all the little bills one by one. Instead, it writes one combined paper called a derivative usance promissory note, meaning a future-dated promise backed by those bills.  [DERIVATIVE USANCE PROMISSORY NOTE: one paper for many bills]

### ieifs/D22
N036: A factoring unit can be an invoice or a bill of exchange. Not only invoices.  [FACTORING UNIT: INVOICE or BILL OF EXCHANGE]

### afm/A02
N010: The third makes it law. That is the central government, under section one hundred and thirty-three of the Companies Act.  [3. CENTRAL GOVERNMENT: NOTIFIES, section 133 of the Companies Act, 2013]

### afm/A13
N001: Sit down between the baskets, and mind the tin, please, everything is in it. Notes, coins, two cheques, and a bus ticket.  [JAIIB Accounting & Financial Management for Bankers · Module A · May / June 2027 · Rules as on 31 December 2026]
N002: It is nine in the evening. Sankari sold a lot, and she does not know any more what was cash and what was cheque. Her helper Esakkiammal has tried to sort it, and now nobody knows.  [Cash, cheques, tickets: all in one tin]
N027: The two cheques have crossed lines on them. Such a cheque can only go through a bank. So where do we write it? Into the bank column.  [CROSSED CHEQUE received → BANK column, receipts side]

### afm/A13b
N053: Now a new cupboard. It cost two lakh. She paid fifty thousand in cash, eighty thousand by cheque, and for the rest she signed a bill. The man who set it up took twenty thousand.  [Furniture 2,00,000 · cash 50,000 · cheque 80,000 · rest by bill · setting up 20,000]
N056: On the credit side stand three accounts. Cash, bank for the cheque, and bills payable for the bill that she signed.  [Cr CASH 50,000 · Cr BANK 80,000 · Cr BILLS PAYABLE 70,000 (+ 20,000 for setting up)]

### afm/A14
N016: On Monday Sankari gave a cheque for twelve thousand to a jar maker in Madurai. She wrote it in her book on Monday.  [Cheque ISSUED Rs 12,000: in her book on MONDAY]
N018: Now the other direction. On Friday she gave us a cheque from a hotel, eight thousand. She wrote it at once.  [Cheque DEPOSITED Rs 8,000: in her book on FRIDAY]
N038: Or she forgot to write a cheque, or wrote four hundred and fifty instead of five hundred and forty.  [a cheque left out · a wrong amount]
N044: Yes, a cheque of twelve thousand.  [YES: Rs 12,000]
N050: It shows the true money in the bank. It shows a cheque that has been stuck for weeks, and a cheque in India is good for only three months.  [TRUE bank balance · STUCK cheques · cheque valid 3 MONTHS]

### afm/A15
N007: The cheque to the jar maker, twelve thousand, has not been presented. The passbook is higher. Add. Sixty-two thousand.  [cheque ISSUED, not presented: + 12,000 = 62,000]
N008: The hotel's cheque, eight thousand, is not collected yet. The passbook is lower. Take away. Fifty-four thousand.  [cheque DEPOSITED, not collected: − 8,000 = 54,000]
N038: An overdraft of twelve thousand. She has already taken the cheque off.  [−10,000 − 2,000 = overdraft Rs 12,000]
N042: If a cheque appears in March's cash book and only clears in April's passbook, it was still on its way on the thirty-first of March. So in that case, the common items are the ones that go into the reconciliation statement.  [DIFFERENT months: the COMMON items go into the statement of 31 MARCH]
N061: Twenty-nine thousand five hundred. The cheques stay outside.  [30,000 − 500 = Rs 29,500]

### afm/A23
N003: There are three such papers in the law, and the exam compares them all the time. You learn who writes each one, who has to pay, and what happens when he does not.  [PROMISSORY NOTE · BILL OF EXCHANGE · CHEQUE]
N035: The Negotiable Instruments Act of eighteen eighty-one names exactly three: promissory note, bill of exchange, and cheque. Each can be payable to a named person, called order, or to whoever holds it, called bearer.  [NEGOTIABLE INSTRUMENTS ACT, 1881: NOTE · BILL · CHEQUE]
N036: Section four is the note, section five the bill, section six the cheque.  [s. 4 note · s. 5 bill · s. 6 cheque]
N041: It is not a cheque under the law, and if it is lost before the second signature, the bank replaces it.  [not a CHEQUE under the NI Act · LOST before the 2nd signature → REPLACED]
N055: Endorsement is written on the back, and there is also a marking on the face of a cheque called crossing: two parallel lines mean the money goes only through a bank, which is a general crossing.  [TWO LINES → GENERAL CROSSING → pay only through a bank]
N056: If you write the name of a specific bank across the face, it is a special crossing, and then the two parallel lines are not even needed.  [NAME of a BANK → SPECIAL CROSSING (lines not necessary)]

### afm/A23b
N001: Take the calendar down from the nail and lay it next to the bill of exchange. Marimuthu wants to collect the money three months from today, on the very day, and Zakira says that this is too early.  [JAIIB Accounting & Financial Management for Bankers · Module A · May / June 2027 · Rules as on 31 December 2026]
N063: And do not mix this up with the three days of grace. Those come from the law on bills, whatever way you count the interest.  [3 days of grace = the NEGOTIABLE INSTRUMENTS ACT, separate from the day count]

### afm/A26b
N038: Just to compare, in any other company it is again the shareholders, under section one hundred and thirty-nine of the Companies Act.  [other COMPANIES: SHAREHOLDERS at the AGM (Companies Act, section 139)]

### afm/C02b
N045: For large companies section one hundred and thirty-five of the Companies Act makes it a duty. One of three tests is enough.  [SECTION 135, COMPANIES ACT 2013: any 1 of 3]

### afm/C26
N020: They also bridge six or twelve months. But they have no account with a cheque book, as a bank has. It is a loan with a fixed time.  [6 to 12 MONTHS, a FIXED loan, no running account]

### afm/D01
N073: Whoever gives money to such a charity gets a deduction himself, section one hundred and thirty-three. In the old law it was the famous eighty G.  [DONOR: DEDUCTION, section 133 (old: 80G) · cash gift above Rs 2,000: none]

### afm/D04
N038: Next is the temple charity receipt. For donations to approved institutions, it was eighty G, and today it is section one hundred and thirty-three.  [DONATIONS: 80G → now SECTION 133]

### afm/D06
N004: The income tax return comes under section two hundred and sixty-three. In all older papers it is section one hundred and thirty-nine.  [RETURN: SECTION 263 (old: 139)]
