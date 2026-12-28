# TWIN_14: Foreign exchange, NRI accounts, LRS, exports and imports: do our own courses contradict each other?

Save your answer as `research/jaiib/tasks/github_test/answers/TWIN_14.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.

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
N018: Both are defined in one law, FEMA, the Foreign Exchange Management Act of nineteen ninety-nine. It came into force in June two thousand. It replaced the older law, FERA, the Foreign Exchange Regulation Act of nineteen seventy-three. Regulation became management.
N136: Step two. March nineteen ninety-two, LERMS, the Liberalised Exchange Rate Management System. It was a dual rate. Anyone earning foreign exchange, like an exporter, had to sell forty percent of it at an official rate set by RBI. The other sixty percent was converted at the market rate. That was then. Today, RBI sets no official r

### bfm/A02
N008a: Some of these need money sitting in an account, paying, receiving, investing spare balances, and reimbursing, which means paying back another bank that has paid under your letter of credit. Others need only a secure message link between the two banks, called SWIFT, which we'll open up in a minute. Advising a letter of credit, pa
N011: Nostro and Vostro sound like two different accounts. They're not. It's one account, seen from two sides.
N013: Keep one simple hook for all three: whose account, whose mouth. Ours is Nostro, yours is Vostro, theirs is Loro. Before you pick an option, ask whose account it is and whose mouth is speaking.
N018a: Questions on Nostro, Vostro, Loro and mirror accounts have come up in past exams, in July twenty twenty-four and again in June twenty twenty-six. Recent papers often tuck them into a short branch story and change who is speaking, hoping you'll swap Nostro and Vostro.
N031: Each message carries a number. Message Type, MT one-oh-three, a customer's payment. MT two-oh-two, a payment between banks. MT seven hundred, a letter of credit is issued. MT seven-oh-seven, it's amended.
N032a: So come back to our father at the counter. His bank sends one payment message through SWIFT to its correspondent bank in New York, the kind the exam still calls an MT one-oh-three, pay eighteen thousand dollars to the university at its bank. The New York bank debits your Nostro and pays the university's bank. That's all that hap
N056: Because time in the Nostro costs money, RBI pushes banks to pass inward money on quickly. Under its rules on inward payments, in force since October twenty twenty-six, a bank must inform the customer as soon as the payment message arrives. If it comes after hours, at the start of the next business day.
N057: It must reconcile the Nostro often, which means matching its mirror account, its own copy, with the foreign bank's statement: normally at least once an hour, not just at the end of the day.
N059: For export bills on collection, FEDAI, the dealers' association that frames the forex rules, has the same aim, and an outer limit: credit the exporter within two working days of the Nostro credit. If the bank is late, it pays the exporter interest at its lowest export-credit rate, and makes good any exchange loss, as its own pol
N059a: Now let's work a short branch case together, filtering out distractor figures as you would in the exam. Stop the video here if you'd like to press the keys yourself. Mr. Rao's brother sends forty thousand US dollars from abroad, and the credit has already hit your bank's New York Nostro during forex market hours. The interbank U
N059c: Let's trace it. The dollars are already sitting in our Nostro, no waiting, and the bank is buying them from Mr. Rao. So the TT buying rate applies. We start from the lower buying quote, eighty-four point two zero zero zero, and ignore both the selling quote and the bill buying margin, which are planted distractors.
N062b: Now compare the ordinary rupee Vostro. A bank opens an ordinary one for its foreign correspondent without RBI approval. There are two exceptions. Branches of Pakistani banks outside Pakistan need RBI's specific approval.

### bfm/A03
N030: Sum four, briskly. Twenty-five thousand dollars, an export bill bought at sight, meaning payable when presented, on sum one's quote: bid eighty-five point six zero, bill buying margin point one five percent. Rate first, then rupees. Try it on the calculator; stop the video if you need longer.
N052a: First, an NRI's FCNR deposit of thirty thousand dollars matures, paid in rupees. Interbank eighty-five point four zero, eighty-five point four two. TT buying margin point zero eight percent. Rupees? Stop the video if you want a few more seconds.
N052c: Second, an export bill of twenty thousand dollars, bought earlier, comes back unpaid. Sum one's quote again: eighty-five point six zero, eighty-five point six two, with sum one's four margins: TT buying point zero eight percent, bill buying point one five, TT selling point one two, and bill selling another point one five on TT s
N053d: Case question one. An exporter receives an inward remittance of fifteen thousand dollars. Find the TT buying rate and the rupees credited to the exporter's account. Pause if you want to press it first.
N053k: Returned export bill means undo and flip to TT selling, the same eighty-four point five two four four you built for the remittance. Press eight thousand, times eighty-four point five two four four, equals six lakh, seventy-six thousand, one hundred ninety-five rupees and twenty paise.
N053r: Only one and two. A returned export bill flips to TT selling, never bill buying.

### bfm/A04
N046m: Picture an afternoon at your branch. A garment exporter in Ludhiana brings in an export remittance of eighty thousand pounds. At the same desk, a machine-parts importer needs to remit fifteen lakh yen to Tokyo.
N046q: Step two. Apply the point one zero percent buying margin to get the customer TT buying rate, and find the rupee amount credited to the Ludhiana exporter for eighty thousand pounds. Pause and press.

### bfm/A05
N025b: Forward rates from spot plus or minus points, often inside a multi-tenor table, came up in December twenty twenty-three, July and December twenty twenty-four, and both June and December twenty twenty-five. Watch two traps in a table like that. First, if the table also lists a cash-to-spot line, ignore it for a forward, because f
N031e: One condition. The premium follows the interest gap fully only when both currencies are freely convertible. For the rupee, exporters' and importers' demand also moves it.
N045: Your turn on your calculator. The bank enters a purchase contract to buy dollars from an exporter, delivery in the third month. TT buying margin, point zero eight percent. Our bids: two months, eighty-five point nine six; three months, eighty-six point one four. Run the keys once on your own; I can wait if you pause.
N052: Last. Now, a usance bill: a bill with time to pay. Say an exporter brings a twenty-thousand-dollar bill, payable sixty days after sight, meaning sixty days after the buyer first sees it. The bank buys the bill today.
N053a: For a foreign currency bill not under a letter of credit, FEDAI sets it at twenty-five days. For a bill payable after sight, the bank adds it to the usance.
N053b: Keep the other FEDAI normal transit periods handy too: twenty days for rupee bills not under a letter of credit; three, seven, or twenty days for rupee bills under a letter of credit depending on where reimbursement happens; and a maximum of one hundred twenty days for exports to countries under UN guidelines.
N059d: Step two. The same firm hands you a thirty-thousand-dollar export bill, payable sixty days after sight, not under a letter of credit. First derive the total waiting period in days, and decide which month's forward bid you pick.
N059e: A foreign-currency bill not under a letter of credit carries a twenty-five-day normal transit period. Sixty plus twenty-five equals eighty-five days. The points are ascending, so the dollar is at a premium, and the bank is buying. Round down to two completed months, so pick the two-month bid.
N059f: Step three. Calculate the bill buying rate to four decimals, and the rupee payout to the exporter. Stop the video here if you'd like to press the keys yourself.
N059s: Question five, a short branch table. Spot dollar-rupee is eighty-two point five zero, eighty-two point five two, cash-to-spot is four, six, three-month forward points are forty-five, fifty, and flat TT margin is five paise. What is the three-month export forward rate? Take the time you need on the calculator, and pause me if it 
N059t: Eighty-two point nine zero. Ignore cash-to-spot for a forward; export means the bank buys, so take spot bid eighty-two point five zero, plus forty-five paise, minus five paise margin.
N067: Next class, an exporter's buyer pays two months early, and we see what happens to the bank's forward purchase contract.

### bfm/A06
N004: That brings back last class's question. Picture an exporter in Ludhiana. A month ago, she sold the bank a lakh of dollars, three months forward, at eighty-six point zero five.
N012: Press along. A different exporter: a purchase contract, a lakh of dollars at eighty-six point zero five. His buyer cancels the order. On maturity, spot is eighty-six point three eight, eighty-six point four zero.
N015: The exporter. Eighty-six point five zero three seven, minus eighty-six point zero five, times a lakh, equals.
N025: TT buying. Now back to our Ludhiana exporter. Her dollars came two months early. The bank doesn't have to accept early delivery. It's optional. But usually it does.
N058c: Picture a textile exporter in Surat whose three-month forward purchase contract with your branch is for one lakh fifty thousand dollars at eighty-six point four zero. On the maturity date, her overseas buyer delays shipment by a month, so she requests a one-month rollover on maturity. Remember, rollover on maturity is allowed, w
N058i: Step three. What is the exchange difference per dollar, and who pays, the exporter or the bank? Press eighty-six point four zero, minus eighty-six point two eight nine two, equals.
N058j: Zero point one one zero eight rupees per dollar, and the bank pays the exporter. Because the TT selling cancellation rate of eighty-six point two eight nine two is below her contract rate of eighty-six point four zero, she has a gain, and since she requested the rollover on maturity, she gets that gain.

### bfm/A08
N001: Picture our Tiruppur exporter back at your desk with a brand-new buyer in Hamburg. Sixty thousand dollars of T-shirts, and she has never met him.
N002: Last class we saw her earlier buyer open an LC, a letter of credit. Today we follow the paper, not the goods, and see what that bank promise really is. LC questions came in six of the seven exam cycles we studied.
N022a: How does that credit travel from the issuing bank to the advising bank? Over SWIFT, using message type MT seven hundred, the standard code for issuing a documentary letter of credit.
N030a: Watch the negative trap that has come up in past exams, in July twenty twenty-four and December twenty twenty-six: questions asking which party is not part of a letter of credit.
N055b: A Dubai importer opens an irrevocable, transferable letter of credit through his bank in Dubai for one hundred fifty thousand dollars, covering ten thousand cotton shirts at fifteen dollars each, with partial shipments allowed, advised by South Bank in Mumbai. The Mumbai trader asks South Bank to transfer part of the credit to t
N062c: Collecting bank; it belongs to a documentary collection under URC five twenty-two, not a letter of credit.
N062h: Question four, short case without options: a Surat textile exporter receives an irrevocable credit for ninety thousand dollars allowing a fifteen percent pre-shipment advance with no warehouse receipt required. Name the credit type, and the maximum advance in dollars. Try it on the calculator; stop the video if you need longer.
N062i: Red clause letter of credit, and thirteen thousand five hundred dollars; red is advance alone, green adds the warehouse receipt.

### bfm/A09
N001: Picture an exporter standing at your trade desk on a Tuesday morning with a full set of shipping documents, and an LC that expired two days earlier on Sunday.
N075a: Now work a branch case in today's exam style. You sit on the confirming bank's side of the counter at an Indian branch. A Coimbatore garment exporter presents documents under a confirmed two hundred thousand US dollars CIF credit from a Frankfurt issuing bank. The credit is silent on the presentation period and silent on the ins
N075b: Step one: find the exporter's last valid day to present documents. First derive the twenty-one-calendar-day limit from the sixth of October, compare it with the expiry date, and then check the holiday rule. Give it a few seconds; pause if it helps.
N075f: Step three: the exporter presents complying documents at two in the afternoon on Tuesday, the twenty-eighth of October twenty twenty-five. What is your branch's last day to examine them and send any refusal notice? Remember you are closed on Saturdays and Sundays. Stay on it a moment; stop me if you need longer.

### bfm/A1
N004: Two customers walk in. A father sending eighteen thousand dollars abroad for his daughter's college fees. And an exporter with a bill, his written demand for payment from a foreign buyer, for forty thousand dollars.
N031: Keep one short line on the board: bill means burden. Bill buying is for an exporter's bill: the bank pays him rupees today, but his dollars reach the Nostro only weeks later. Bill selling is for an importer's bill: the bank handles his shipping documents and pays his supplier abroad, and that extra work is priced in. The interes
N055: Three. An exporter brings his bill, and the bank buys it the same day. The rules also call this discounting or negotiating the bill; for our purpose, all three mean the bank pays him now.
N057: Four. An export bill is sent on collection. On collection means the bank only collects the money for the exporter: it pays him rupees after the dollars reach its Nostro.
N070: No. Put the two side by side. On the unpaid export bill, the bank had bought dollars that never came, so it undid that purchase by selling: TT selling. Here, the bank already sold dollars and paid the supplier. That sale stands; nothing is undone. The importer simply owes for it, so the rate is the one he'd have paid by retiring
N076n: One, watch the word not. Which of these is not correct? A: an export bill sent on collection is converted at TT buying, once the dollars reach the Nostro. B: an unpaid import bill under a letter of credit is crystallised without flipping sides. C: FEDAI fixes the margin banks must charge. D: a booked forward contract beats the b

### bfm/A10
N012a: One more bank role shows up often in cases: an advising bank, usually the exporter's own bank, which only passes the LC to the beneficiary and checks its apparent authenticity, with no obligation to pay.
N012b: A December twenty twenty-five case built a multi-statement question around these exact roles. The favourite traps: calling the overseas exporter the applicant, or saying the advising bank guarantees payment.
N017b: Say another exporter ships on the first of June under an LC expiring on the fifteenth of June. Twenty-one days would reach the twenty-second of June, yet presenting on the eighteenth of June is still refused: the LC died on the fifteenth of June.
N040i: Shipment two goes on board on Wednesday, the nineteenth of August, for the remaining seventy thousand dollars, insured for seventy-seven thousand, policy dated the eighteenth of August. The exporter presents directly at your Pune desk on Monday, the seventh of September.
N060c: Statements one and three. The German exporter is the beneficiary, not the applicant, and an advising bank only verifies apparent authenticity.

### bfm/A11
N012: Hold this one line: DGFT gives the code, RBI tracks the cash. Step one is DGFT's: no export or import of goods without an IEC, the Importer-Exporter Code.
N013a: Who needs an IEC, both importers and exporters, and its ten-character link to PAN came up again and again in July twenty twenty-four.
N015: Step two, declare, is RBI's. Its new rule book: the Export and Import of Goods and Services Regulations, twenty twenty-six. In force from the first of October, twenty twenty-six.
N023b: So a garment firm sending free sample shirts abroad today files the EDF like any other export; the old exempt list for samples and gifts is gone. Questions still pair the old exemptions against the twenty twenty-six rules: check which rule book the option belongs to.
N049a: Watch the overseas warehouse trap. Older questions paired nine months for normal exports with fifteen months from shipment for warehouse exports, whereas the twenty twenty-six rules run nine months from the date of sale from the warehouse, or twelve months if invoiced or settled in rupees.
N063: It's RBI's online system, running since twenty fourteen. Every export sits there as an open entry until it's realised.
N067: Small exports have a short cut. A shipping bill or invoice up to rupees ten lakh? Her bank may close the entry on her own declaration.
N069: She asks her bank, with reasons, to reduce the export value to a hundred thousand. If satisfied, it agrees, and her entry can close.
N070b: Under that table, a regular exporter could write off up to five per cent of last calendar year's realised exports, status holders ten, the AD bank ten. Today it's reduction in value, decided by her bank.
N072a: And the set-off can match goods against services. Our exporter can ask her bank to set off her shirt receivable against a design-service invoice payable to Hamburg's group company, as long as it falls inside her nine-month window.
N076: Exporters already on RBI's old caution list on the thirtieth of September twenty twenty-six stay on it until removed.
N050b: In December twenty twenty-three, a trick statement on export bill realisation slipped in surrendering a licence with DGFT as the odd one out. For example, when our Tiruppur exporter receives dollars from Hamburg, her bank checks that the deal is genuine and closes EDPMS: she never surrenders any licence to DGFT to realise the bi
N079a: Now a branch case in today's style. You sit at the forex desk of South Bank, an AD bank, in April twenty twenty-seven. A garment exporter brings three export files in one morning, and you check each one under the twenty twenty-six regulations.
N079b: File one: she shipped four thousand shirts to Milan in March at two dollars fifty a shirt, and the shipping bill used eighty-five rupees a dollar. The buyer paid only nine thousand five hundred dollars, and she asks you to reduce the export value and close EDPMS on her own declaration.
N079i: No. Unpaid beyond one year from the due date, the self-acting rule applies on its own: no open-account shipment. She may export only against full advance payment or an irrevocable LC.
N083c: Both importers and exporters. The ten-character code matches the PAN, and it must be updated online every year, April to June.
N083e: Statements one and two only. Under the twenty twenty-six regulations, the old sample and gift exempt list is gone; only a traveller's personal effects stay outside the exporter definition.
N083h: Four, another not-correct check. Under the twenty twenty-six regulations, which statement about set-off of export receivables against import payables is not correct? A: set-off with overseas group or associate companies is permitted. B: set-off must happen within the realisation or extended period. C: export of goods cannot be s
N091: That's the whole export trail under the twenty twenty-six rules. Keep those four hooks close; here on OfficerOS, export finance comes next.

### bfm/A11b
N001: Our Tiruppur exporter walks into your branch with a Hamburg order for forty thousand shirts. She needs fabric today, and Hamburg pays months later.
N005: Put her Hamburg order on the board: forty thousand shirts, cash needed upfront, export dollars months away.
N010: RBI started this export finance scheme in nineteen sixty-seven, to give exporters working capital at rates like the world's.
N021: A hundred and twenty thousand dollars. It's tempting to take the CIF value. Don't: freight and insurance aren't her export.
N032: If no export bill closes it within three hundred and sixty days from the loan, it stops being export credit from the start. Exam word: ab initio.
N039: Yes, for a good-record exporter, if truly unavoidable. It's called substitution of contract. But not with sister or group concerns. Hold one simple rule here: export bill liquidates, never a sister concern.
N039d: Two traps to watch: substitution is never allowed with sister, associate or group concerns, and repaying from EEFC or rupees is allowed only to the extent exports have actually taken place.
N045: One, the bank purchases, discounts or negotiates her export bill. Two, an advance against a bill sent for collection. Three, an advance against her duty drawback.
N058a: Now a full branch case, pre-shipment to post-shipment, the way today's paper sets a five-mark block. A Coimbatore engineering exporter holds a confirmed irrevocable order for machine parts worth CIF one lakh sixty thousand dollars. Ocean freight is six thousand five hundred dollars, and marine insurance is three thousand five hu
N058i: It ceases to be export credit ab initio, from day one. And because no export took place, the branch charges its domestic lending rate plus penal charges under its Board-approved policy.
N062: It covers domestic and imported inputs, for cash exports only. Same three sixty days. Keep one short line on the board: no export on PCFC means TT selling.
N063a: That second discount is a rediscount. The scheme is EBR, Export Bills Rediscounting, mainly for usance bills up to a hundred and eighty days.
N063b: That one-eighty-day cap for EBR runs from the date of shipment, including normal transit period and grace period, and is usually with recourse, so the exporter's limit is restored only when the bill is actually realised.
N071d: Question two, spot the false one. Which of the following is not true about a running account for packing credit? A, credit can be released before a firm export order arrives. B, export bills mark off drawals on a first-in, first-out basis. C, it can be granted to sub-suppliers of an export house. D, each drawal is limited to the
N071f: Question three, no options. A Moradabad brassware exporter holds a CIF order of eighty thousand dollars, including five thousand dollars of freight and insurance. The notional rate is eighty-two rupees per dollar, domestic cost is sixty-four lakh rupees, and margin is twenty per cent. Pause here if you'd like a little longer.
N071m: TT selling rate of eighty-four point three five, giving forty-two lakh seventeen thousand five hundred rupees; because no export dollars arrived, she must buy dollars from the bank to repay the dollar loan.
N076: Dollars, cash exports, no export on PCFC means TT selling; EBR after, up to one-eighty days. That's the whole board.

### bfm/A12
N009b: Both give the exporter money now, before the overseas buyer pays. Cases on export bill rates and discounting came up in June twenty twenty-three, December twenty twenty-three, July twenty twenty-four, as five marks, and June twenty twenty-five.
N052c: One more branch situation from December twenty twenty-five: export proceeds arrive after the same customer has defaulted on a performance guarantee the bank issued.
N053d: A Pune engineering exporter hands South Bank's Pune branch a sixty-day after-sight bill for two hundred thousand US dollars on the first of April, not under an LC and with no forward cover.
N064b: Question one, no options: a demand export bill for fifty thousand US dollars arrives when interbank spot is eighty-three point four zero, eighty-three point five zero and bank buying margin is zero point one zero per cent. Find the buying rate rounded to the nearest zero point zero zero two five.
N064d: Question two, no options: a negotiated export bill for eighty thousand US dollars remains unpaid and is crystallised when spot is eighty-four point nine zero, eighty-five point zero zero and selling margin is zero point two five per cent. Stop the video if you want a few more seconds.
N064g: Only statement one. Fixed-date bills need no transit period, and extinguishing a rupee advance from rupee resources still leaves EDPMS open until export proceeds are realised.
N064j: Question five, rate sum: a ninety-day export bill is presented when spot is eighty-two point six zero, eighty-two point seven zero, three-month forward premium is forty paise, and exchange margin is zero point one five per cent. Find the buying rate rounded to the nearest zero point zero zero two five. Stop the video here if you

### bfm/A13
N009: From the first of October twenty twenty-six, imports follow the same new regulations you met for exports.
N070e: One and two. Three mixes up the names: EXIM Bank's buyer's credit lends to a foreign buyer of Indian exports.

### bfm/A14
N004: Put both exporters on the board. First, our Tiruppur exporter sells shirts every month to about twenty buyers in Europe, on ninety days.
N018: No. Domestic factoring is common: one Indian firm selling to another. Export factoring is one kind.
N019a: The invoice tells the buyer: pay the import factor. Under the twenty twenty-six rules, each bank's own policy covers export and import factoring.
N050: Two are kept out. First, exporters on ECGC's Specific Approval List. ECGC insures export credit; this list holds exporters it covers only case by case.
N052: Not less than twenty per cent of the assessed limit, for sudden orders. Say it in one short line: Gold Card means three years, twenty per cent standby, and a clean record with ECGC and on overdues.
N056: Five ranks, in million dollars: three, fifteen, fifty, two hundred, eight hundred. One Star Export House to Five Star.
N057b: And they may export goods free, to promote sales: up to one crore rupees or two per cent of average exports, whichever is lower.
N058: Micro and small firms' exports count double, but only towards the One Star rank.
N060a: And where the shipping bill is up to ten lakh rupees, the exporter's own declaration is enough, even if nothing came.
N072a: Now a branch case in today's style. You are at South Bank's Surat forex desk. Surat Star Gems, a four-year-old diamond exporter, wants to open two new Diamond Dollar Accounts with your bank, one of them as an interest-bearing dollar deposit, and also wants to park a four hundred thousand dollar export receipt in an EEFC account.
N072b: They already hold four Diamond Dollar Accounts with another bank. Their export turnover for the last three licensing years was two point four crore, three point one crore, and three point eight crore rupees.

### bfm/A15
N001: Our Tiruppur exporter ships eighty thousand dollars of shirts abroad, the buyer accepts the bill, and then the buyer's government freezes every dollar leaving the country. Today we find out who pays.
N004: Put our Tiruppur exporter's shipment on the board: eighty thousand dollars of shirts to a buyer in Country Z, documents against acceptance, or DA, ninety days.
N008: Country risk and ECGC came up in four of the last seven exams: country grades, the standard policy, even shipping risk.
N014b: Exams often call transport risk shipping risk or shipment risk: loss, damage, or delay to goods in transit, covered by marine or cargo insurance, never by ECGC. Keep this one-liner in mind: marine insures the cargo, ECGC insures the payment.
N037: Second, the bank rates countries itself, at least yearly, never better than an international rating agency. Until then, it may use ECGC's seven grades.
N041a: C-two was restricted, D off-credit. The letters and percentages never moved. Put one crisp line on the board: grades by ECGC, provisions by RBI, go by the letter.
N051: One hundred per cent. Now, who protects our exporter? Export credit insurance.
N054: ECGC is the Export Credit Guarantee Corporation of India. It began in nineteen fifty-seven as ERIC, the Export Risks Insurance Corporation.
N056c: A trap from all three shifts of July twenty twenty-four: ECGC protects Indian exporters and Indian banks against foreign buyers. It never insures a foreign exporter or seller.
N059: Now the standard policy: the Shipments Comprehensive Risks Policy, SCR. For exports above five crore rupees a year, on short credit.
N059b: Short means a credit period up to a hundred eighty days. Longer credit is for ECGC's medium-term policies.
N063: Seventy-two thousand from ECGC. Eight thousand she bears.
N063b: A few more Standard Policy rules that get asked: it runs for twelve months, shipments under an LC may be excluded, claims must be filed within three hundred sixty days of the due date or five hundred forty days of policy expiry, whichever is earlier, and claim-free exporters earn a five per cent annual no-claim bonus up to fifty
N065: The rest of the shelf, one line each. Exports up to five crore: the Small Exporters Policy, SEP, with a shorter wait.
N066: Very small exporters, up to one crore: MEP, the micro exporters' policy. Large ones, twenty lakh premium or more: the Export Turnover Policy.
N067: Just one shipment? The Specific Shipment Policy, SSP. Just chosen buyers? The Export Specific Buyers Policy, BWP, buyer-wise. Both pay eighty per cent. Keep one short line on the board: whole turnover pays ninety, pick-and-choose pays eighty, small reaches up to a hundred.
N068: Many shipments to one buyer: the Buyer Exposure Policy. Many buyers: the Multi-Buyer Exposure Policy. Premium on the most ECGC will pay, not per shipment.
N071: No. SCR is whole turnover. One shipment: SSP. And ECGC insures payment, usually not all of it.
N073: With the standard policy: ECGC, ninety per cent. Our exporter, ten. That's the third name.
N082: Homework. A loss of fifty thousand dollars under the Specific Shipment Policy: work out what ECGC pays.

### bfm/A15b
N001: Your branch just sanctioned fifty lakh rupees of packing credit to our Tiruppur exporter, and today we sit on the bank's side of the desk to ask who protects the lender.
N006: Our Tiruppur exporter again. Her bank gave her a packing credit of fifty lakh rupees to make the shirts.
N009: ECGC came up in four of the last seven exams. EXIM Bank drew four to five questions in one June twenty twenty-six shift, and came back in December twenty twenty-six.
N016: Then a choice. The bank covers all its export accounts in one go: whole turnover. Or it picks accounts one by one: individual.
N021: And for eligible small exporters' accounts, whole turnover now offers ninety per cent, so banks can lend to them cheaper.
N022a: Watch how the exam frames this. It mixes sixty-six and two-thirds, seventy-five and ninety per cent across covers, or slips in an old name like export performance guarantee where today's name is surety cover.
N022b: So check two things first: whether the advance is before or after shipment, and whether the cover is for one exporter or the bank's whole turnover.
N027: Export finance cover: advances against export incentives, like duty drawback. These two pay up to seventy-five per cent.
N039: Before some steps, the bank needs ECGC's approval: packing credit beyond three hundred sixty days, a compromise, restructuring, or a sale to an ARC, an Asset Reconstruction Company.
N045: The exporter's claim has its own clock. When the buyer simply doesn't pay, ECGC waits four months after the due date.
N046b: A trap swaps these two four-month clocks. Another forgets that recovery expenses come off first, before any recovery is shared with ECGC.
N047: Now, money after a claim. On her eighty thousand dollar loss, ECGC paid seventy-two thousand.
N048: Shared, in the same ratio as the loss: ninety-ten. ECGC gets eighteen thousand. She keeps two thousand. Say it in one short line: expenses come off first, net recovery splits in the loss ratio.
N053: Yes, but only with ECGC's prior written approval. That's assignment. It's still her policy on her buyer, not the bank's own cover.
N058: The Export-Import Bank of India. Set up by its own Act of nineteen eighty-one, in force from January nineteen eighty-two, with operations starting that March, head office Mumbai.
N059c: July twenty twenty-four asked exactly this: which authority governs ECGC.
N059d: And the founding-year trap. ECGC began in nineteen fifty-seven, to insure export credit. EXIM Bank came from the nineteen eighty-one Act and started work in nineteen eighty-two, to lend.
N059e: So nineteen fifty-seven with export credit insurance points to ECGC, never EXIM Bank.
N068c: Recalls from July twenty twenty-four name one more scheme: rupee loans to exporters for building up their vendors, called the Export Vendor Development Lending Programme. If that name comes up, the answer is EXIM Bank.
N072a: Now a case in today's style. A Pune engineering exporter, banking with South Bank, wins a forty crore rupee machinery contract from a foreign government utility, on deferred payment.
N072c: Eighty-five per cent of forty crore: forty, times eighty-five, divided by a hundred, thirty-four crore rupees. The foreign government utility is the borrower, and our Pune exporter is paid in cash, without recourse.
N072k: Expenses come off first: three minus zero point three, two point seven crore. Two-thirds of that, one point eight crore, goes to ECGC, and zero point nine crore stays with South Bank.
N074: ECGC, under the bank's own ECIB cover, not her policy. Two-thirds, with the individual packing credit cover.
N077c: EXIM Bank: June twenty twenty-six asked exactly this. And it is not the same as the Export Development Fund in EXIM Bank's Act.
N077e: One and two only. Export credit insurance belongs to ECGC.
N077f: Three, a not-true question. Which is not true? A: ECGC is under the Ministry of Commerce and registered with IRDAI. B: EXIM Bank came from a nineteen eighty-one Act and is regulated by RBI. C: EXIM Bank takes savings accounts and six-month deposits from exporters. D: ECGC began in nineteen fifty-seven, before EXIM Bank.
N077j: Five, no options. South Bank holds an Individual Post-shipment cover on an exporter who has her own whole-turnover ECGC policy, and the buyer is not an associate. After the claim, eight lakh rupees is recovered, with no expenses. Work out ECGC's share, in lakh.
N082: ECGC insures under Commerce, EXIM lends under Finance; Act of nineteen eighty-one, RBI-regulated; lines of credit, buyer's credit, Ubharte Sitaare. That's the whole board.
N083: Homework. The standard policy paid ninety per cent of a forty thousand dollar loss, and later ten thousand is recovered: work out how much goes to ECGC.

### bfm/A16
N005: One hundred per cent. Good. Today, no exporters. A family.
N009: LRS came up in every one of the last seven exams. The limit, the gift, the TCS chart. Worth every minute today.
N019b: In statement questions the examiner swaps the schedules. Schedule one bans; Schedule three is the list LRS works under.
N023b: And it is per financial year, not per trip or per course. The jar fills again each April. Investment abroad under LRS sits in this same jar too.
N025a: Medical travel includes an attendant who goes with the patient, up to two lakh fifty thousand dollars a financial year. December twenty twenty-three asked exactly this, against a distractor about a company's expenses for a branch abroad, which is a company's business, never LRS.
N028a: Now the reverse: a rupee gift from a resident to an NRI or Person of Indian Origin, PIO, relative. That's allowed inside the donor's two lakh fifty thousand dollars, by crossed cheque or electronic transfer, and it goes to the relative's NRO account, never NRE.
N040: She uses one designated branch for her LRS remittances. For capital ones, like shares, the bank wants a year's relationship.
N049: The meter starts only after ten lakh rupees in the year. That's the tax law's line, not FEMA's dollar limit.
N051a: And this TCS is only on LRS, so only on individuals. A company paying for imports? Not this TCS.
N052a: No PAN? The rate becomes twice the normal rate or five per cent, whichever is higher, capped at twenty per cent. So two per cent becomes five, and twenty stays twenty. In practice, an LRS remittance can't go without PAN anyway.
N063: No. Ten lakh is the tax line; the dollar limit is FEMA's. And TCS is tax credit, not a loss.
N065f: Three, which is correct? One: buying a flat in London is a current account deal. Two: travel to Bhutan is allowed within the LRS limit. Three: lottery tickets and call-back phone services are on Schedule one.

### bfm/A16b
N026a: Why are all four capital account? Because each one creates or changes something she owns, or is owed, outside India. That is FEMA's test.
N039: Yes, under LRS. Interest-free, for at least one year, paid into his NRO account: his rupee account in India as a non-resident.
N047: Daily reporting. Every bank uploads each LRS remittance to RBI by close of the next working day. Nothing that day? A nil report.
N047b: Old answers to know. The monthly LRS return ended in September twenty twenty-four. July twenty twenty-four recalls answer XBRL, an older reporting format, for the platform. Today it is the daily return on CIMS.
N052: Companies, firms and trusts have no LRS of their own. For LRS-type purposes, they get the same two lakh fifty thousand cap.
N082c: None: it must be interest-free, for at least one year, paid into her NRO account.

### bfm/A17
N001: Meera, a nurse in Dubai, sends her salary to Kochi and collects rent from her Kochi flat, and she wants to put both into one NRE account. Today money comes home from abroad, sorted into four neat drawers.
N009: Who can open these drawers? Under FEMA section two-v, a resident stayed over one-eighty-two days last financial year.
N025: Two thousand three. Meet the cabinet: NRE, Non-Resident External; NRO, Non-Resident Ordinary; FCNR B, Foreign Currency Non-Resident Bank; and SNRR.
N029: NRE and NRO are rupees: savings, current, recurring, or fixed deposits. Minimum fixed deposit: one year NRE, seven days NRO.
N030: Many think FCNR B can be a dollar savings account. Wrong. FCNR B is freely convertible currency, fixed deposit only, one to five years.
N033: From June twenty twenty-six, RBI dropped the business-interest and tenure rules, and allowed NRO to SNRR transfers within one million dollars.
N035a: Sale money from an inherited flat in India also goes into NRO, never straight into NRE. From there it goes out within the yearly one-million-dollar cap.
N035b: This NRE versus NRO split has come up again and again: June twenty twenty-three, December twenty twenty-three, June twenty twenty-six and December twenty twenty-six.
N036a: One small NRE rule that got asked in June twenty twenty-six: a bank may let an NRE savings account run short by up to fifty thousand rupees, for at most two weeks, cleared by money from abroad or another NRE or FCNR B account.
N037: What leaves NRO abroad? Current income is freely repatriable after tax. Balances and asset sales cap at one million dollars per financial year.
N040: Watch the tax-form trap on NRO repatriation. Under Income-tax Rules twenty twenty-six, Rule two-twenty replaced Rule thirty-seven BB.
N043: Can he gift five lakh or remit to a friend? Never. POA holders cannot gift, pay third parties abroad, or transfer between NRE accounts.
N048: Yes, within one million. Put one crisp line on the board: FCNR B is term-only one to five, NRO caps at one million with Forms one-forty-five and one-forty-six, and POA never gifts.
N054: FCNR B ceilings: Overnight Alternative Reference Rate, ARR, or Swap plus two-fifty basis points for one to under three years, plus three-fifty for three to five.
N055: Watch the date trap. In June twenty twenty-six, RBI briefly lifted three-year NRE and FCNR B ceilings with CRR, SLR, and swap relief.
N057: Tax under the Income-tax Act, twenty twenty-five: NRE interest is exempt, as long as you are a FEMA non-resident.
N059: NRO interest suffers TDS: thirty percent, plus surcharge, plus four percent cess, unless a tax treaty gives a lower rate.
N062: Now FCNR B interest rules: three-sixty days a year, compounded every one-eighty days plus remaining actual days, and six-month floating reset.
N063: Breaking FCNR B before one year pays zero interest. Overdue deposits renewed within fourteen days earn the lower rate. Interest rounds to two decimals.
N064: Worked sum. Meera deposits twenty thousand dollars in FCNR B for one year, three-sixty-five days, at five percent.
N075: Plus three-fifty. Hold one simple rule here: NRE risk stays with the depositor, FCNR B risk sits with the bank, compounded every one-eighty days on a three-sixty-day year.
N077: Thirty percent. When Meera returns permanently, her NRO becomes a normal resident rupee account.
N084: While RNOR, FCNR B and RFC interest stay tax-free. NRE exemption stops on day one. Once ROR, Resident and Ordinarily Resident, RFC is taxable.
N093c: First, his NRO fixed deposit matures today with two lakh fifty thousand rupees of interest. No surcharge, no treaty certificate. Total TDS, and the net interest credited? Stop the video here if you'd like to press the keys yourself.
N093q: NRO. From there it can go abroad within one million dollars a financial year.
N103: Homework: draw the five drawers from memory, and solve twenty-five thousand dollars FCNR B for three-sixty-five days at four percent.

### bfm/A18
N001: Vikram, an Indian engineer in London for six years, resigns and returns permanently to Pune on one November twenty twenty-six, asking whether his NRE deposit can wait until March. Today we open two doors, FEMA and Income-tax, and settle NRI loans.
N008: Do FEMA and Income-tax give the same verdict? Keep your answer; let's open Door one and Door two to see why they don't.
N009: Door one, FEMA section two-v. The base rule looks backwards: more than one-eighty-two days in India during the preceding financial year.
N010: Many think "one-eighty-two days" settles FEMA residency. Wrong. Two intention limbs override the day count immediately, going out and coming in.
N016: Still non-resident. Without intention to stay for an uncertain period, even two hundred days keeps you non-resident under FEMA. The onus of proof is yours.
N020: Immediately on return. Hold this one line: FEMA looks back and reads intention, permanent leave or return flips day one.
N023: Unlike FEMA, Income-tax ignores intention and counts current tax-year physical days. Under section six, sub-section two, you are resident if you meet either basic test.
N024b: And don't mix the two doors. FEMA counts more than one-eighty-two days in the preceding financial year. Income-tax counts one-eighty-two days or more in the current tax year.
N035: One-fifty-one is below one-eighty-two, and Vikram stayed only one-twenty days in four prior years. Under Income-tax he is Non-Resident, while FEMA resident.
N041: Seven-twenty-nine days or less. Loans against NRE and FCNR B in India carry no regulatory ceiling, covering fund and non-fund facilities with usual margin.
N041a: Loans against FCNR B deposits, overdrafts included, were asked in December twenty twenty-three.
N042: Two deposit-lien bars: never mark a lien on NRE savings deposits, and never lend against term deposits held at another bank.
N046: Four: repay by adjusting the deposit, inward remittance, or NRO. Five: premature withdrawal of the pledged deposit is barred while the loan runs.
N054: Forty-eight lakh loan, twelve lakh margin. Disbursal rule: never credit the housing loan to an NRE or FCNR B account, and disburse linked to construction stages.
N060: Never against NRO. Say it in one short line: deposit loans stay in India with no early break, overseas never on NRO, housing matches resident LTV.
N060f: Bought from NRO money, or inherited? Then the NRO route: up to one million dollars a financial year. Some notes add a ten-year lock-in. There's none.
N060m: Two. The third goes through NRO, within one million dollars. Keep this line with you: buy anything but farmland, inherit anything, repatriate two forex-funded homes with no lock-in.
N064: FEMA resident on day one under section two, clause v, sub-clause one-B; his NRE must immediately become resident rupee or move to RFC.
N073: Back to our opening question: Vikram is resident under FEMA on one November, not automatically under Income-tax, so his NRE converts immediately.
N073i: Only one. Loans abroad are allowed against NRE and FCNR B deposits, never against NRO; and a loan to an NRI is never credited to NRE or FCNR B.

### bfm/A19
N009: External Commercial Borrowings after sixteen February twenty twenty-six. RBI consolidated ECB into Schedule One of the Borrowing and Lending Regulations.
N012: Firms under insolvency or restructuring may borrow if their plan permits. Pending FEMA investigations do not bar borrowing once disclosed in Form ECB One.
N034a: When a question mixes ECB with a Letter of Credit, as one did in December twenty twenty-five, ask what the LC does. A standby LC that backs the foreign loan is a guarantee, so an Indian bank cannot issue it.

### bfm/A19b
N104: From September twenty twenty-six, inventory e-commerce, though barred domestically, is allowed exclusively for exporting India-made goods.

### bfm/A19c
N058: LSF works up to three years from the due date. Beyond three years, delays go to FEMA compounding.
N086: False. Missing sixty-day allotment or fifteen-day refund remains a FEMA contravention even if Companies Act interest is paid.
N091: No: still a FEMA contravention. Keep one short line on the board: FIRC, KYC, ninety-day valuation, sixty to allot plus fifteen to refund.
N096: Day eighty is a FEMA contravention despite interest, and a four-year reporting delay exceeds three years, so it needs compounding.

### bfm/A20
N019: Twenty fifteen. FEMA's IFSC rules came in March twenty fifteen, and RBI's IBU, IFSC Banking Unit, rules in April.
N032: Hold this one line: one IFSC per SEZ, non-resident only for FEMA, twenty of twenty-five tax-free.
N090: July twenty twenty-four: RBI allowed all permissible LRS remittances into IFSC foreign-currency accounts, for every permissible purpose.
N091: October twenty twenty-five: exporters with an IFSC foreign-currency account get three months to repatriate unused balances, against the end of the next month elsewhere.
N096: Up to three months from receipt under the October twenty twenty-five FEMA amendment. Keep this line with you: up to a hundred per cent NRI corpus in GIFT City FPIs, and three months for exporters.
N099a: Before the round, one branch file in today's style. Deccan Bank's IBU closed yesterday with eighteen million dollars of corporate term deposits, seven million of inter-bank borrowings, eight point four million of NRI individual deposits, and three point six million of resident individuals' LRS deposits.

### bfm/A21
N012: First referee: the Reserve Bank of India and Parliament's law, FEMA, nineteen ninety-nine.
N018: Then came FEMA nineteen ninety-nine, enacted twenty-nine December nineteen ninety-nine and effective from one June two thousand.
N023: Notice residency too: FEMA checks over one hundred eighty-two days in the preceding year plus intention.
N026: Sections three to eight cover dealing, holding, current and capital accounts, and exports.
N028a: Two duties sit on every Authorised Person. Section ten, sub-section four: follow RBI's directions and never step outside its authorisation. Section ten, sub-section five: before a customer's deal, take a declaration that it will not break FEMA. If the customer won't give it, the bank refuses in writing and, if it suspects a brea
N029a: The same fine applies if it fails to file a return, such as the daily LRS return or the ECB Two form.
N068: Let us run three quick sums on our basic calculator. Worked example: a firm contravenes FEMA by forty lakh rupees.
N088f: Rule four point six: when funds move between Vostro accounts at two banks in India, the remitting bank sends Form A-three separately.
N101: His neighbourhood travel agent can sell dollars only if appointed as a Forex Correspondent; otherwise it breaches FEMA section three-a.

### bfm/A22
N008: Put Meena on the board again, our Tiruppur garment exporter. Last year, her export documents went by courier and took days to check.
N035d: Watch the old-book trap: older books say services sit outside these portals. Today EDPMS covers exports of goods and services, and IDPMS takes in service imports by non-individuals above ten lakh rupees from October twenty twenty-six.
N100b: Job one: she wants to sell export dollars on FX-Retail, thirty-eight thousand in the morning and twenty-six thousand in the afternoon. FX-Retail charges no fee up to fifty thousand dollars a day. Pause if you like, and find how much is above that.

### bfm/A9_incoterms
N00c: Think back to your branch desk: whether you handle export and import files every day or have never touched one, you're in the right place.
N01: So, picture this. A knitwear exporter from Tiruppur. She has a buyer in Rotterdam, in the Netherlands. The deal is for forty-eight thousand US dollars, and it's backed by a letter of credit opened by the buyer's bank.
N12: And those three letters answer three questions for the buyer and seller: where the seller delivers and risk passes, who pays which costs, and who handles export and import customs.
N42: Now let's run the numbers on your calculator. Our exporter's price: her goods on board at Chennai cost forty-five thousand dollars, her FOB value. Sea freight to Rotterdam, two thousand four hundred. Insurance premium, six hundred.
N59: Step two: put the rule on the road. E at the seller's door, F at the carrier or the ship, D at the buyer's end. Four touch the ship, seven travel any way; and EXW leaves export to the buyer, DDP leaves import to the seller.

### bfm/AR
N002: First, the homework from the last class. You had to put Meena's six blockchain steps beside a paper letter of credit, and pick three rule changes that surprised you.
N005: When everything matches, it sends the payment instruction. And the last step surprises many: the ledger does not move the money. The banks still settle through Nostro accounts, as always.  [Steps 5–6: Payment instruction triggered → Traditional banking rails settle the cash]
N010: Two words get mixed up here. In TT buying, the dollars are already in the bank's Nostro account. In bill buying, the bank pays rupees today and waits for the dollars.  [Pair 1 · TT Buying (funds already in Nostro) vs Bill Buying (pays first, collects later)]
N024: Two lakh fifty thousand dollars in a financial year, for everything together. And no. Money that comes back does not refill the limit.  [LRS · USD 2,50,000 / FY · One shared jar · Refills never count]
N026: Back to Mrs. Lakshmi's counter in Coimbatore. Old books say no PAN is needed up to twenty-five thousand dollars. Today PAN is needed every time.  [Old vs New (2) · PAN mandatory for EVERY LRS remittance · Form A2 · No bank loan for capital LRS]
N031a: Not every bill abroad is LRS. A company pays a foreign consultant. Without asking RBI, it can pay up to ten million dollars for an infrastructure project, and one million for any other. LRS is only for persons.  [Company, consultancy from abroad: USD 10 million per infrastructure project · USD 1 million others]
N031d: And if a man invests abroad under LRS, and the income lies there unused? He can invest it again. If he does not, he must bring it back within one hundred eighty days.  [LRS income not reinvested: bring it back in 180 days]
N034: On NRO, the interest is taxed. Balances and sale money can go abroad up to one million dollars a year. Current income such as rent, after tax, goes outside that limit.  [Pair 2 · NRO: Indian income, taxable, USD 1M cap on sales/balances (current income outside cap)]
N035: Two more accounts. FCNR B is a fixed deposit in foreign currency, for one to five years, and never a savings account. The Special Non-Resident Rupee account, SNRR, is for any non-resident with business in India, and it pays no interest.  [FCNR(B): foreign-currency FD only (1–5 yrs) · SNRR: rupees, freely repatriable, zero interest]
N036: SNRR once had a limit of seven years. That is gone. And since June twenty twenty-six, money can move from NRO to SNRR, inside the one million dollars.  [Old vs New (4) · SNRR 7-yr cap ended Jan 2025 · NRO-to-SNRR allowed within USD 1M]
N038: Vikram comes home from London to Pune for good. Two laws ask whether he is a resident. FEMA looks at last year's stay, more than one hundred eighty-two days, but it looks at his purpose too. He came back to stay, so he is a resident from the first day.  [FEMA residency: > 182 days preceding FY · Permanent departure/return flips Day 1]
N039d: She lands with twenty thousand dollars in her bag. When does she need the Currency Declaration Form? Above five thousand dollars in notes, or above ten thousand in all, with traveller's cheques. So here, yes. With that form, the dollars can go into her NRE account.  [CDF: notes > USD 5,000, or notes + cheques > USD 10,000]
N039g: And two old report names. STAT five was the return for FCNR B deposits. STAT eight was for NRE and NRO. Today one monthly return, NRD-CSR, covers non-resident deposits.  [Old: STAT 5 = FCNR(B) · STAT 8 = NRE / NRO · now: NRD-CSR, monthly]
N039h: A paper gave the pairs and asked which one is wrong. It had STAT six for FCNR B. Wrong, that is STAT five. And BAL was the statement of balances in the bank's nostro and vostro accounts.  [STAT 5 = FCNR(B) · STAT 8 = NRE / NRO · BAL = nostro and vostro balances · ✗ STAT 6 for FCNR(B)]
N043: UCP six hundred has thirty-nine articles. The old one, UCP five hundred, had forty-nine. And today every letter of credit is irrevocable, unlike the old days.  [Old vs New (8) · UCP 600: 39 articles, all irrevocable (old UCP 500: 49 articles, revocable allowed)]
N046: Nine months from shipment. With a rupee invoice, twelve. The bank follows her bill in EDPMS. For an importer's payment it is IDPMS. E for export, I for import.  [Pair 3 · EDPMS (exports) vs IDPMS (imports) · Realisation: 9 months normal, 12 months in INR]
N047: October twenty twenty-six changed this branch the most. The old twenty-one days to give the export documents to the bank? Now each bank decides, in its own policy.  [Old vs New (9) · Export doc submission = bank policy (old: 21 days from shipment)]
N048: Goods sold from a warehouse abroad once had fifteen months from shipment. Now it is nine months from the sale.  [Old vs New (10) · Warehouse export realisation = 9m from sale (old: 15m from shipment)]
N049: An exporter once wrote off five per cent by himself, and a status holder ten. That table is gone. Now his own declaration is enough for a shipping bill up to ten lakh rupees.  [Old vs New (11) · Self write-off = Rs 10 lakh/shipping bill (old: 5% / 10% prior realisations)]
N061t: Very large exporters have their own policy, the Export Turnover Policy. Who can take it? One who pays a premium of twenty lakh rupees or more in a year. An older paper had ten lakh. Today it is twenty.  [Export Turnover Policy: premium ≥ ₹20 lakh a year · old answer ₹10 lakh ✗]
N061a: ECGC also covers exporters who sell IT services, not goods. There are two policies. One for a specific customer, one for many customers. The papers call them SITES and MITES. S for single, M for multi.  [IT-enabled services: Specific Customer (SITES) · Multi Customer (MITES)]
N061p: And three letters: SAL. Specific Approval List. These are exporters with whom ECGC has had trouble. If a bank wants cover on a loan to one of them, it must first ask ECGC.  [SAL = Specific Approval List (ECGC): bank needs ECGC's prior approval for these exporters]
N070: Two strict rules. No bank may keep an account relation with a shell bank, even if the Board agrees. And a Special Rupee Vostro Account is always opened new. An old Vostro cannot be turned into one.

### bfm/B06
N001: A corporate customer sits across your credit desk with three facilities in one file: a term loan, a letter of credit, and a bank guarantee. By the end of this class, you will be able to look at that file and tell your branch head how much of the bank's capital that customer uses.
N004: So the risk weight decides how much capital a loan eats. Today we trace where those weights come from using one customer file, Godavari Steels: a term loan of one hundred crore, a letter of credit limit of fifty crore, and a guarantee of twenty crore. Keep those three figures on the corner of the board; we will work out their ca
N010: Two more from the guarantee family. The Credit Guarantee Fund Trust for Micro and Small Enterprises, CGTMSE, which backs small business loans, carries zero percent on the portion it guarantees. The Export Credit Guarantee Corporation, ECGC, the export credit insurer, carries twenty percent.
N046: Third, twenty percent for a short-term self-liquidating trade letter of credit backed by goods being shipped.
N057: Zero percent. Keep one clean line for off-balance-sheet items: off the books, multiply twice; financial guarantee one hundred, performance and bid bond fifty, trade letter of credit twenty.
N085: Here is the full Godavari Steels file from the start of class. The company is rated single A, fifty percent weight. It has a term loan of one hundred crore backed by our own fixed deposit of thirty crore under lien, a short-term trade letter of credit of fifty crore, and a financial guarantee of twenty crore. Let us work it in t
N088: Step two: calculate the risk-weighted assets for the fifty-crore trade letter of credit and the twenty-crore financial guarantee. Work it on your own first; the pause button is yours.
N089: For the trade letter of credit, fifty times a twenty percent factor, zero point two, gives ten crore, and ten times fifty percent gives five crore. For the financial guarantee, twenty times a hundred percent factor gives twenty crore, and twenty times fifty percent gives ten crore.
N092: Notice the two classic traps you just avoided: giving the trade letter of credit a hundred percent factor as if it were a financial guarantee, and deducting a haircut on the bank's own rupee deposit.

### bfm/C01
N081: Above fifty percent of Tier one capital, a bank needs a Board-approved policy, a twelve percent Capital to Risk-weighted Assets Ratio or CRAR, and a minimum three-year maturity; export-credit borrowings stay outside this cap.
N101: Picture the forex desk in one line: virtual, round-the-clock, and liquid, where an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.
N101g: One and two only. India still has partial capital-account convertibility under active RBI and FEMA rules.
N105d: And an idle Nostro earns almost nothing until swept into overnight placements or sub-one-year paper rated double A minus or double A three.

### bfm/C01b
N052: Four deals hit the desk: buy three point two million from an exporter, sell five point eight million to an importer, buy two point six million spot, and sell one point five million forward.
N064b: Tie those two ideas together: Funds position tracks Nostro cash, currency position tracks exchange-rate exposure, shorthand never nets longs against shorts, and daylight limits always sit above overnight.
N065a: And since June twenty twenty-six, swaps struck with RBI under its special swap windows for FCNR B deposits, External Commercial Borrowings, and overseas borrowings stay outside that cap.
N073: And on real-time Nostro reconciliation, remember two strict timelines: unreconciled debits over two years need full provision, while unreconciled credits over three years move to a Blocked Account.
N077: Over two years, while credits over three years move to Blocked Account. Keep that cluster together: Board sets N O O P L within twenty-five percent and AGL within six times capital, onshore rupee open position caps at one hundred million dollars, and unreconciled Nostro debits over two years take full provision while credits ove
N077a: Now let us work a full dealing-room case in recent exam style. Kaveri Commercial Bank has total capital of one thousand six hundred crore rupees and a specialised treasury branch in Mumbai. Chief dealer Mohan heads its Front Office; Mid Office reports to the Chief Risk Officer; Back Office handles confirmations and Nostro reconc  [Case · Kaveri Commercial Bank · capital ₹1,600 cr · Front: chief dealer Mohan · Mid → CRO · Back: confirmations]
N077b: The desk opens overbought six million dollars, buys fourteen million from exporters, sells eleven million to importers, and sells five million two months forward, with the closing dollar rate at eighty-five rupees.  [Open +6 m USD · buy 14 · sell 11 · fwd sell 5 · ₹85 · EUR −3 m @ 90 · GBP −2 m @ 110]
N100c: Remember the Board fixes the net overnight open position limit up to twenty-five percent and AGL up to six times capital, the onshore rupee open position stops at one hundred million dollars, and old Nostro debits over two years take full provision.

### bfm/C02b
N073: Borrowing above fifty percent of Tier One requires a Board policy, twelve percent Capital to Risk-weighted Assets Ratio, CRAR, and at least three-year maturity. Export-credit borrowings sit outside this cap.

### bfm/C04
N030: Also note that the temporary twenty twenty-six reserve exemption for fresh Non-Resident External, NRE, and FCNR B deposits closed on thirty-first August twenty twenty-six.

### bfm/C08
N001: Three desks, three headaches at South Bank, Chennai. Textile exporter Kaveri Cottons expects fifty thousand dollars in sixty days and fears the dollar will fall. Importer Deccan Tools must pay dollars and fears the dollar will rise. Down the hall, Meera holds ten crore rupees of ten-year G-secs and fears interest rates will jump
N074: The hedge did not fail. Look at the export bill: the dollar is now fifteen paise above the eighty-four point five zero rate Kaveri locked.
N075: Fifteen paise times fifty thousand dollars: the export dollars are now worth seven thousand five hundred rupees more.
N076: The futures loss and the export gain cancel. Kaveri Cottons is still locked at eighty-four point five zero. That is what a hedge does.
N163a: Before Farhan's evening audit, one case where you build each figure yourself. Coromandel Pharma, an exporter, expects seventy-five thousand dollars at month end. Today's spot rate is eighty-five forty. It sells month-end dollar-rupee futures at eighty-six ten.
N163c: Seventy-five lots, at a thousand dollars each. An exporter fears a weaker dollar, so it sells, locking the rate it will sell at.

### bfm/C09
N109b: Client B, an exporter, buys dollar-rupee puts on fifteen thousand dollars, strike eighty-six forty, paying twelve thousand rupees in total as premium. At expiry, FBIL fixes the pound at one hundred ten sixty and the dollar at eighty-five twenty.
N113: Next class opens RBI's derivative rulebook to test whether a bank may rebook an exporter's cancelled forward in November twenty twenty-six.

### bfm/C09b
N093c: Deal C: a software exporter sells three point five million against its receipts. Deal D: South Bank itself buys one point two million to hedge its own foreign-currency borrowing.

### bfm/D02
N022c: The letter of credit shelter has a condition: payment must be assured by the bank that issued the letter of credit. If that bank does not pay and the borrower does not make good at once, the bill turns NPA too. December twenty twenty-four asked exactly when this shelter holds.

### bfm/D04
N045: No. Sub-standard takes fifteen per cent of the whole balance, with security and cover both ignored. ECGC cover counts only once the loan is doubtful.
N060a: ECGC would not help a loss asset: the rules allow its deduction only for doubtful loans. Then the whole balance is provided.
N063: Your turn. Eastern Spices: fifty lakh, two lakh in interest suspense, D-one, realisable security eighteen lakh, fifty per cent ECGC cover. Work out the provision. Work it on your own first; the pause button is yours.
N093m: Then five, all from Divya's kind of files. First, no options: an export loan of ninety lakh, interest suspense six lakh, doubtful for nine months, security thirty-four lakh, ECGC cover sixty per cent. What is the total provision? Your calculator, your pace; pause whenever you need to.

### abm/B12
N064: Day One, three in the afternoon. Madhuri walks into a room where a trained assessor plays the part of a furious textile exporter whose working-capital account was frozen by mistake. The assessor raises his voice and threatens to move his business to a rival bank.

### abm/C02
N071: In a fund-based facility, actual cash leaves the bank on day one — whether through Cash Credit or Overdraft for daily expenses, a Term Loan for machinery, or Bill Discounting where the bank pays the seller up front.  [C: Fund-Based: Cash Credit · Overdraft · Demand Loan · Term Loan · Bill Purchase/Discounting · Export Packing Credit]
N072: In a non-fund-based facility, zero cash leaves on day one. The bank lends its name by promising to pay a third party only if the borrower fails to perform or pay.  [C: Non-Fund-Based (Contingent): Bank Guarantee (BG) · Letter of Credit (LC) · Co-acceptance of Bills]
N090: Alongside the term loan, the company asks for a fifty-lakh-rupee performance bank guarantee and a forty-lakh-rupee letter of credit, and total proposed exposure exceeds Branch Manager Anant's five-crore-rupee sanction limit.  [C: Also requested: ₹50 L BG + ₹40 L LC · Total exposure > BM's ₹5 cr limit]

### abm/C03
N009: So RBI directs every commercial bank to channel a fixed share of its credit book into eight broad priority categories, spanning farms and micro businesses through to education, modest housing, social infrastructure, and renewable energy.  [8 Priority Sector Categories (Para 5): Agriculture · MSME · Export Credit · Education · Housing · Social Infrastructure · Renewable Energy · Others]
N014: In plain words, what is ANBC? Start with the bank's total loans in India, and subtract the bills rediscounted with RBI and approved institutions. That gives Net Bank Credit. Then make six adjustments: three things are added, and three are taken away. In an exam sum, ANBC is usually given to you.  [ANBC Formula (Para 6.1): Bank Credit in India (I) − Bills rediscounted with RBI/approved FIs (II) = Net Bank Credit (III) + Outstanding RIDF/eligible ]
N014b: And three things are taken away, to give the bank some relief. One, loans made out of the bank's own long-term bonds for infrastructure and affordable housing. Two, loans made out of fresh NRI deposits that are free from CRR. And three, only in public sector banks, the special recapitalisation bonds issued by the Government to s  [SUBTRACT: exempt long-term infra / affordable housing bonds · advances from eligible FCNR(B) / NRE deposits · recapitalisation bonds (PSBs)]
N073: Instead, up to thirty-two per cent of their target can come from Export Credit, and at least eight per cent must go to any other priority sector.

### abm/C03d
N014: Two things are left out when you measure. Land and building are not machines. And what you sell to other countries is not counted in the sales. The Government does not want to punish you for exporting.  [Not counted: land and building · export turnover]
N016: One hundred thirty minus forty is ninety. Below one hundred, so it is small. If you forgot the exports, you said medium.

### abm/C12
N001: At ten in the morning inside Bhima Bank's Kolhapur branch, field officer Faizan drops a blank stock inspection sheet onto Omkar's desk. He has just come back from visiting a software exporter called Panchganga SoftTech Private Limited, and he found no raw material, no warehouse, and no finished goods — only thirty engineers, row
N026: You must exclude export credit limits, both pre-shipment and post-shipment, and you must exclude bills limits for inland sales. Only the balance working capital limit left after those two exclusions is split into at least sixty per cent loan component and at most forty per cent Cash Credit.  [Carve out FIRST: (1) Export credit (pre & post-shipment) · (2) Inland sales bills limit]
N027: One short line holds this whole chapter: exclude export and inland bills first, then sixty loan, forty cash credit.
N032: Now let us work Warna Heavy Engineering's exact sum together at Vaishali's desk. Warna's total fund-based working capital limit is two hundred fifty crore rupees, which includes thirty crore rupees of export credit and twenty crore rupees of inland bills limit.
N036: Now it is your turn at the desk. Suppose another corporate borrower has two hundred crore rupees of aggregate fund-based working capital limits, including twenty crore rupees of inland bills limit and no export credit. Using your basic calculator, find the minimum Working Capital Loan required.
N038b: How long can it run? The bank decides, by the time he needs to make the goods and ship them. But if no export papers come within three hundred sixty days, it was never export credit, and he loses the cheaper rate from the first day.  [Packing credit: bank fixes the period · no export documents in 360 days → not export credit from day one]
N038e: First take out the freight and the insurance, because they are not needed to make the goods. Ninety is left. Minus ten per cent of ninety, it is eighty-one lakh. And when the goods have gone, the export bill pays this loan back.
N056: Their borrower, Vidyut Cables Limited, enjoys aggregate fund-based working capital limits of three hundred crore rupees across a consortium of three banks. Indrayani Commercial Bank's own share is one hundred crore rupees, which includes ten crore rupees of export credit and ten crore rupees of inland bills limit.
N057: Out of the remaining eighty crore rupees with Indrayani Commercial Bank, Vidyut Cables wants to keep fifty crore rupees in Cash Credit and thirty crore rupees in Working Capital Loan. Keep those key figures in mind — three hundred crore total, one hundred crore with Indrayani, and ten crore each for export credit and inland bill
N063: Check it the second way: forty per cent of eighty crore rupees is thirty-two crore rupees for Cash Credit, and forty-eight plus thirty-two equals eighty. Do not mix it up with sixty crore rupees, which is the wrong answer you get if you forget to remove export credit and inland bills before taking sixty per cent.
N082: Check your three answers: above two crore rupees, software firms use the monthly cash budget; at or above one hundred fifty crore rupees, at least sixty per cent goes to the loan component after removing export credit and inland bills; and Commercial Paper runs seven days to one year with an A three floor.

### abm/C14
N012e: Why does the exam care? Because of capital. A guarantee is only a promise, so to work out how much capital the bank must set aside, it first turns that promise into a loan amount using the Credit Conversion Factor: one hundred per cent for a financial guarantee, fifty per cent for a performance guarantee or bid bond, and twenty   [CCF: financial guarantee 100 % · performance, bid bond 50 % · short-term trade LC 20 %]
N086a: All this time the steel came from Jamshedpur. Now suppose Tejal finds a cheaper mill in Korea. Then it is a foreign LC. The rules are the same UCP six hundred. The LC goes to the bank there as a SWIFT message, MT seven hundred. And who pays the ship, and who carries the risk at sea? For this there are the Incoterms, eleven short  [Foreign LC: UCP 600 · SWIFT MT 700 · FEMA rules · 11 Incoterms 2020 (EXW FCA CPT CIP DAP DPU DDP | FAS FOB CFR CIF)]

### abm/C22
N061b: Less risk. If the buyer abroad does not pay, the loss is covered. Two quick exam details on export guarantees. Before the bank claims, it sits down with the exporter, and together they first talk to the buyer. And sometimes the agency itself puts more money into its reserves. That is simply to be ready in case many buyers fail.  [Purpose: reduce export risk · buyer delays: bank and exporter negotiate first, then claim · stricter provisions = ready for defaults]

### abm/C25
N040b: No. It is a secured loan, so fifteen per cent on all of it. In the sub-standard year there is no splitting, and no guarantee is subtracted either.  [Sub-standard: no split · no deduction for ECGC or CGTMSE]
N058: Omkar has a doubtful loan with fifty per cent ECGC cover. He takes fifty per cent of the whole loan. That is the wrong start.  [Trap: cover on the whole loan ✗]
N061: One hundred minus forty is sixty. ECGC takes half of that, thirty. So thirty is left without any cover, and we provide it in full. On the security, twenty-five per cent of forty is ten. Total, forty lakh rupees.  [100 − 40 = 60 · cover 30 · left 30 × 100 % = 30 · 40 × 25 % = 10 · ₹40 lakh]
N066: Sixty minus twenty is forty. ECGC takes twenty, and twenty is left. Then forty per cent of the security, eight. Twenty and eight, twenty-eight lakh rupees.  [60 − 20 = 40 · cover 20 · left 20 · 20 × 40 % = 8 · ₹28 lakh]
N066d: Now step away from loans for one special provision that still shows up in this chapter. A bank keeps its own account abroad, called a Nostro. Sometimes a debit there does not match our books, and nobody can explain it. After two years, the bank must provide for it in full.  [Nostro: unmatched debit, more than 2 years → 100 % provision]
N066e: And an unmatched credit? After three years, it goes into a Blocked Account as a bank liability, so it counts for the cash reserve ratio, CRR, and the statutory liquidity ratio, SLR.  [Nostro: unmatched credit, more than 3 years → Blocked Account, counted for CRR and SLR]
N072: Gajanan Spinning Mills has two loans. The term loan is eighty lakh rupees, and it became an NPA eighteen months ago. Its security is worth fifty lakh, and it has fifty per cent ECGC cover. The cash credit of twenty lakh is regular.  [Gajanan Spinning Mills · term loan ₹80 lakh, NPA for 18 months, security ₹50 lakh, ECGC 50 % · cash credit ₹20 lakh, regular]

### abm/D04
N033: Only one question remains: how old is old? For Nostro, a debit is old after two years, and a credit after three.  [Nostro: debit > 2 years → 100 % · credit > 3 years → Blocked Account]

### abfm/A08
N030: Give me the cut for each. A bank opens a desk only for exporters. Another has a head for Kerala and a head for Tamil Nadu. A third puts everybody who checks loan papers into one hall.  [Desk for exporters · head for Kerala, head for Tamil Nadu · all loan checkers together → which basis?]

### abfm/B03
N017: Tejas's cousin works in a bank in London, and money is cheap there. Could Varada borrow abroad? Yes. External commercial borrowing, E-C-B. The rules were rewritten in February twenty twenty-six.  [EXTERNAL COMMERCIAL BORROWING (ECB) · FEMA rules, amended 16 February 2026]

### abfm/B10
N033: What one could import is valued with the price including freight, at our port. What one could export, with the price at which it leaves the port.  [Imports: CIF price · exports: FOB price]

### abfm/B11
N017: Which two Indian Acts must lie on the table for that? This was asked. The foreign exchange Act, and the income tax Act.  [FEMA, 1999 · INCOME-TAX ACT, 2025 (✗ Factories Act, ✗ SEBI Act)]

### abfm/B12
N007: And now something that nobody in Nairobi sees. Until now Shailaja sold pumps to a dealer there, from Haveri. He won't buy those any more. On them she earned ten lakh. The books call this cannibalisation, the new child eats what the mother earned.  [CANNIBALISATION: lost EXPORTS of the parent, contribution ₹10 lakh]
N018: Third stage, one looks from high above, at the whole family. Lost exports, or more sales of spare parts.  [STAGE 3: the WHOLE GROUP, worldwide · with the project minus without it]

### abfm/B13
N041: The third is slow and deep. If the yuan gets cheap for years, a firm in Rajkot loses its customers, even if it has never exported anything. Economic exposure.  [ECONOMIC (operating) exposure: long-term COMPETITIVE position, future cash flows · even a purely DOMESTIC firm]

### abfm/C19
N088: First silence, then the intent. Then one looks closely, and only then comes the big contract. One pays in cash, in shares or in both. And the offices are the tribunal and the stock exchange. Then the competition office and FEMA. And for banks, the RBI.

### abfm/D04b
N041: A foreign loan. So the rules for external commercial borrowing count, and they're new since February twenty twenty-six. A company's total foreign borrowing can go up to a billion dollars, or up to three times its net worth including all its debts, whichever is higher.  [ECB rules, FEBRUARY 2026: up to USD 1 BILLION or total borrowing 300% of NET WORTH, whichever is HIGHER ( old: USD 750 million )]

### abfm/D17
N058: A case, five marks. Alleppey Coir Mats sends mats to forty countries. Dinesh looks after the data, Annamma from the bank after the loan. They take old export bills, on each one it says, paid on time or late. A model sorts the new ones.  [ALLEPPEY COIR MATS: old bills marked ]

### abfm/D22
N054: A case, five marks. Kochi Spice Exports is on the stock exchange, rank eight hundred seventy on the thirty-first of March. Annie writes the report, Sreejith wants to sell a green bond for sixty crore.  [KOCHI SPICE EXPORTS: listed, rank 870 on 31 March · green bond ₹60 crore]

### brbl/A04
N067: This week her bank wants to buy a payments firm for two thousand four hundred crore. And the same evening, the news says that the Government may give the RBI an order about loans to exporters.  [Gosthani buys a payments firm: ₹2,400 cr · news: Government may direct the RBI]

### brbl/A25b
N036: Eight fields count. Farms, small firms, and exports. Education, and housing. Then social infrastructure, renewable energy. And the eighth is simply called Others.  [PRIORITY SECTOR, 8 categories: agriculture · MSME · export credit · education · housing · social infrastructure · renewable energy · others]
N040: Small finance banks and urban cooperative banks must reach sixty per cent. And a foreign bank with fewer than twenty branches has forty per cent too, like us, but it may fill most of it with loans for exports.  [SFB: 60% (before 75%) · UCB: 60% · foreign bank below 20 branches: 40% (up to 32% export credit)]

### brbl/A26
N058: And the fourth step was the new law, FEMA. Now with the word management in it, not regulation. Made in nineteen ninety-nine, in force since the first of June two thousand. It doesn't want to guard dollars, but to make trade easier.  [FEMA, 1999: in force 1 JUNE 2000 · to FACILITATE trade and payments]
N059: And jail? A mistake with dollars is now a civil matter. You pay. At most three times the sum. If you can't say the sum, two lakh. And for each day that it goes on, five thousand.  [FEMA s. 13: CIVIL penalty: up to 3 × the sum · if not quantifiable ₹2 lakh · + ₹5,000 per day]
N090: Two reports of Narasimham. Ninety days. Six people instead of one. No more printing for the Government. And FEMA in the place of FERA.

### brbl/B05
N036: In another Act, FEMA, about foreign money, it's only about the law. The exam likes to set the two side by side.  [PMLA s. 42: LAW OR FACT · FEMA s. 35: LAW only]

### brbl/B11
N005: Then came the Foreign Exchange Management Act. FEMA. Listen to the middle word. Not regulation any more, but management. Whoever breaks it usually pays, he isn't locked up.  [FEMA, 1999: Foreign Exchange MANAGEMENT Act · CIVIL law]
N031: FEMA the year before, and the intention. Tax looks at the current year, only days.  [FEMA: PRECEDING year + INTENTION || TAX: CURRENT year, days]

### brbl/B12
N003: Thirty old questions. And three of them ask only for one number, which section lets the RBI look into our books. Keep your ears open for that.  [FEMA: what is FREE · what needs LEAVE · the AUTHORISED PERSON]
N007: Section four. Whoever lives here may not simply hold dollars, foreign shares or a house abroad. Only in the way that the Act allows.  [s. 4: a RESIDENT may not acquire, hold, own or transfer foreign exchange, foreign security, or property abroad, except as FEMA allows]
N010: And there's one place in Gujarat where the RBI's word under this Act doesn't count. In GIFT City, another authority has its powers.  [IFSC (GIFT City): powers of RBI under FEMA → IFSCA (since 1 October 2020)]
N015: And the third says, up to a limit you're free. For a private person, two hundred fifty thousand dollars in a financial year. The Liberalised Remittance Scheme, L-R-S.  [SCHEDULE III / LRS: up to USD 2,50,000 per FINANCIAL YEAR, resident INDIVIDUAL, no prior RBI approval]
N034: Yes, inside his two hundred fifty thousand dollars. And relatives may put theirs together.  [✗ within LRS · RELATIVES may club their limits · also from an RFC account, gift, inheritance]
N039: Now suppose Jacinta sells fish abroad. That's section seven. Whoever exports must declare it, with the full value. For goods, and for services just the same.  [s. 7, EXPORT: true DECLARATION of the FULL export value · goods AND services]

### brbl/B13
N048: One comparison that is asked. In the law against money laundering, the High Court may look at the facts as well. Here only at the law.  [PMLA appeal to High Court: LAW or FACT · FEMA: only LAW]
N049: Five marks from the temple town. Ronaldo sells cashew nuts. He has kept ten lakh rupees of his export money abroad, against the rules.  [Case · Koteshwar Temple Bank · Ronaldo, cashew exporter · ₹10 lakh kept abroad (s. 8)]

### brbl/B13b
N003: And at the end of it stands something that we said didn't exist under FEMA. Real prison. For exactly one thing.  [ENFORCEMENT DIRECTORATE · s. 37A · the one CRIME in FEMA]

### brbl/C03
N054: Five marks from Devadurga. Gangamma and a friend make pots, in a partnership, in two workshops with the same PAN. Machines, two point nine crore, of which half a crore is a filter for the smoke. Sales, thirteen crore, of which four go abroad. Khaja is in charge of the loan at Devadurga Hill Bank. She plans sales of twelve crore   [Case · Devadurga Hill Bank · 2 workshops, one PAN · machines ₹2.9 crore ( filter 0.5 ) · sales ₹13 crore ( exports 4 ) · planned sales ₹12 crore · Gan]
N079: Two and a half, and ten. Twenty-five, and a hundred. A hundred twenty-five, and five hundred. Exports don't count, nor do land and building, clean water, safety and research.

### brbl/C17
N058: Shivappa signs. One crore eight lakh, he says, my brother's giving me that, and my wife's bangles. And for the rest, there's somebody who owes me a lot more. The man's already got a sheet in the typewriter. Golden Grain Exports, says Shivappa. In Bengaluru. For eleven months.

### brbl/C17b
N001: The answer from Golden Grain Exports takes nine days. In the meantime, the man with the sleeve protectors has attached the mill's old lorry, just to be on the safe side. Number two-eight-four, a green one. But that isn't mine, says Shivappa. It belongs to my cousin. And beside him, his cousin's standing, and he's cross.  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]
N060: Golden Grain Exports, he reads. He reads it twice. They write that they can't pay. Not me, not you, not anybody. Shivappa sits down on the scale.  [Next time: a company that can't pay anybody]

### brbl/C19
N042: Five marks from Byadgi. Byadgi Chilli Exports Limited is in insolvency. Kasturi would like to run the process. She's a member of an agency, but she isn't registered with the Board yet. Moinuddin, who's run it so far, has caused a loss of twelve lakh, and gained fifteen lakh himself. The owner appeals against an order of the comp  [Case · Byadgi Chilli Exports Limited · Kasturi: member of an agency, not registered with the IBBI · Moinuddin: loss ₹12 lakh, gain ₹15 lakh · appeal o]

### brbl/C20
N001: Shivappa writes it by hand. He's got beautiful writing, with long tails. To Golden Grain Exports. You owe me two crore ten lakh for rice, bill by bill, please pay. He sticks a stamp on it, collects the postal receipt at the post office, and keeps it behind the clock at home. Ten days, he says to his wife.  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]

### brbl/C21
N001: The clock really does hang there, above the door of the office where Golden Grain Exports is being run now. Somebody's cut it out of cardboard. In the middle there's a number, and every morning somebody sticks a smaller one over it. When Shivappa comes in, it says a hundred sixty-two. It's like sowing, he says. If you miss the d  [CAIIB BRBL · Banking Regulations and Business Laws · Module C · May / June 2027 · rules up to 31 December 2026]

### brbl/D26
N040: No, provided hundred per cent foreign investment is permitted in that sector without extra conditions, though he must bring in his contribution under FEMA.  [✗ if 100 % foreign investment is allowed without conditions · ✓ must follow FEMA]

### ppb/A03
N030: Keerthana points at the money changer across the road. Is he covered too? Yes, says Gowri. PMLA calls him an authorised person, somebody whom RBI has allowed to deal in foreign money. And it takes that meaning from another law, from Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [Authorised person: PMLA s. 2(1)(da) adopts FEMA 1999 s. 2(c) (AD, money changer, OBU, RBI-authorised)]
N082: From Section two c of the Foreign Exchange Management Act of nineteen ninety-nine.  [FEMA, 1999 s. 2(c) (adopted by PMLA s. 2(1)(da))]

### ppb/A03b
N002: Beside those cash slips sits a foreign wire form from Nandini, a local granite exporter sending six and a half lakh rupees abroad. And in Keerthana's teller tray lies one suspected fake five-hundred-rupee note.  [Desk today: ₹11L trust cash · ₹6.5L foreign wire · 1 fake ₹500 note]
N058: Now step into another branch. At Deccan Heritage Bank in Belagavi, a local charity trust deposits six lakh rupees in cash on the fifth of June and five lakh rupees in cash on the twenty-eighth of June. The same day, teller Shilpa catches one fake two-hundred-rupee note, and a garment exporter receives an inward wire of eight lak  [Case: Deccan Heritage Bank, Belagavi · NGO ₹6L+₹5L cash · 1 fake ₹200 note · ₹8L inward wire]

### ppb/A05
N030: The last one in this row is Daniel. He comes from Kenya, he will study engineering here, and he does not yet have an address in Hosapete. Must he wait? No. We open an account for him now, of the kind that people from abroad get. It is called N-R-O, Non-Resident Ordinary.  [Foreign student, no address yet → NRO account now]

### ppb/A10b
N015: There is one deposit that RBI itself protects, the N-R-E, the Non-Resident External account, of somebody who lives abroad. No bank may mark any lien on it, not even in a roundabout way.  [NRE savings deposit: no lien, direct or indirect]

### ppb/A11
N007: Then trade grew, and the lock was in the way of honest people. So Parliament made a new law, the Foreign Exchange Management Act, FEMA. Listen to the one word that changed. Regulation became management.  [FEMA 1999: Regulation → Management]
N008: FEMA is a civil law. Anyone who breaks it pays, but is not a criminal. And its aim is a friendly one: to make foreign trade and payments easier, and to let the market for foreign money grow in good order.  [FEMA: civil law · facilitate external trade and payments · orderly development of the forex market]
N010: It pushed out the FERA of nineteen seventy-three. There was an older one of nineteen forty-seven too, and the paper sometimes puts that one in its place.  [FEMA s. 49 repealed FERA 1973 (NOT 1947)]
N035: Why do we divide them? The daily life may flow almost freely. For owning things across the border there are stricter rules. And for a few current payments, too, you must first take the permission of the government. They are listed in Schedule Two of the FEMA current account rules.  [Current: free unless restricted · Schedule II: Central Government approval needed]
N068: Five short ones, as the paper asks them. One. Which ministry looks after FEMA? A: Home. B: Finance. C: Commerce.  [1. FEMA: which ministry?]
N083: You can tell it as one journey. Anyone who goes abroad for a job is a non-resident under FEMA from that day, whatever his passport says. A trip is current, a flat is capital. Anyone who comes home must tell the customs what is over ten thousand, or over five thousand in notes. And who goes out takes three thousand in his pocket,

### ppb/A11b
N005: Iqbal, who exports stone lamps, nods. A buyer in Sweden wants to pay him before he has packed one lamp. He offered a cheque, says Iqbal. Never take the cheque if you need the money for your work now. It goes back to Sweden, and that takes weeks. The wire is the quick one, and it shows clearly that this is an advance for an expor  [Exporter's advance from Sweden: best = bank wire transfer (fast, clear trail)]
N015: Now the other direction, and here India looks more closely. Philomina may send money to her son. But how much in one year? The scheme for it is the Liberalised Remittance Scheme, L-R-S.  [Liberalised Remittance Scheme (LRS)]
N016: Two hundred and fifty thousand US dollars for each person, in one financial year, from April to March. This number has come up again and again.  [LRS: USD 2,50,000 per person per FINANCIAL year (April–March)]
N020: The pot is large, but the lid has three locks. The first is the PAN. Without it not one dollar goes out. An old book lets small sums pass.  [PAN: mandatory for EVERY LRS remittance (old: not up to USD 25,000)]
N034: And Schedule Three is the everyday list, the one for people like you and me. Study, treatment, travel, gifts, up to the two hundred and fifty thousand dollars. Above that you ask RBI.  [SCHEDULE III = free for individuals up to USD 2,50,000 a year (LRS) · above: RBI approval]
N054: Five short ones, as the paper asks them. One. How much may a resident send abroad in one financial year? A: fifty thousand dollars. B: two lakh fifty thousand. C: ten lakh.  [1. LRS yearly limit?]
N062: Five. Which statement is wrong about L-R-S? A: a child may use it. B: gifts are allowed. C: RBI must approve every payment.  [5. LRS: which is wrong?]

### ppb/A12
N003: The first answer is no, not as it is. That account was made for a person who lives here, and he does not live here any more. So we change its name on the very same account. It becomes an N-R-O account.  [Resident account → becomes NRO when the holder goes abroad to live]
N004: N-R-O, that is Non-Resident Ordinary. And there is a second one, N-R-E, Non-Resident External. The letters look like twins. So forget the letters for a minute, and think of two purses.  [NRO = Non-Resident Ordinary · NRE = Non-Resident External]
N009: What was born here may also go, but with a ceiling: one million US dollars in a financial year, and the tax must be paid first. For more he asks RBI.  [NRO: up to USD 1 MILLION per financial year, after tax · above: RBI approval]
N011: May he pour money from one purse into the other? From the N-R-O into the N-R-E, yes, but it counts towards the same one million.  [NRO → NRE allowed, within the USD 1 million a year, tax paid]
N013: How long must a fixed deposit stay? In the N-R-O seven days, as for everybody. In the N-R-E at least one year.  [FD minimum: NRO 7 days · NRE 1 YEAR]
N014: If he breaks it after ten months, he gets no interest at all for the N-R-E deposit.  [NRE FD closed before 1 year: no interest]
N019: Yes, because she is a close relative. But in the N-R-E only in one way, and you know it already from the four survivor clauses: Former or Survivor. He signs, and she comes in only after him.  [Joint NRE with a resident CLOSE RELATIVE: 'Former or Survivor' only]
N022: He needs a loan one day, says his mother, always thinking. Can he borrow on his N-R-E fixed deposit? He can. Now comes a line that has come up nine times in past exams.  [Rupee loan against an NRE FD: credited WHERE?]
N031: But it has only one pocket. A fixed deposit, nothing else. No savings, no current, no recurring. This is the most asked point about it.  [FCNR(B): FIXED DEPOSIT ONLY]
N035: If he wants rupees one day, may he move it to his N-R-E? Of course. It is converted at that day's exchange rate.  [FCNR(B) → NRE: allowed, converted at the day's rate]
N038: And what about me, asks Philomina? All these years I had an N-R-E account with you. She has come home to stay. So that account must become an ordinary one, and at once.  [NRI returns for good: NRE → resident rupee account IMMEDIATELY]
N040: Her dollar deposit, the F-C-N-R, has fourteen months to go. That one may stay. It runs till its last day, at the rate that we promised.  [FCNR(B): may continue till maturity at the contracted rate]
N049: The N-R-O. He fills it with yen from home, and uses it while he travels. Not an N-R-E, and not an F-C-N-R.  [Visiting foreign national: NRO only (savings / current), funded from abroad]
N051: You met Daniel, the student from Kenya. That was the same account. Until his address was proved, one thousand dollars in, and fifty thousand rupees out, for the first thirty days.  [Foreign student: NRO, 30 days for address proof · in USD 1,000 · out Rs 50,000 a month]
N075: B is false. There it is seven days.  [NRO: 7 days]

### ppb/A12b
N005: How does he pay for the flat? By wire from Germany, or from one of his three purses. Not with a bundle of euros in his mother's handbag, and not with travellers' cheques.  [Pay: inward remittance, NRE / FCNR(B) / NRO · NOT foreign notes or travellers' cheques]
N017: The rest, and everything that was born in India, goes through the narrow gate that you know from the N-R-O: one million US dollars in a financial year.  [Other assets / NRO balances: up to USD 1 MILLION per FINANCIAL year]
N018: One million, that is a number without a face. We give it one. Somebody has ten crore fifty lakh rupees in his N-R-O account and wants to send everything home. The dollar stands at ninety-three rupees. How much can go this year, without asking RBI? Think of one million times ninety-three.  [NRO balance Rs 10.5 crore · 1 USD = Rs 93 → maximum this year?]
N024: So put the four ways in a row. From the N-R-E and from the F-C-N-R, everything, without a limit. From the N-R-O, one million. And Philomina, who lives here, has the two hundred and fifty thousand US dollars under the Liberalised Remittance Scheme, L-R-S.  [NRE, FCNR(B): no limit · NRO: USD 1 million a year · resident (LRS): USD 2,50,000 a year]

### ppb/A13
N005: Not only for merchants. The professor who gave a lecture in Singapore may have one. The consultant, the company director who gets a fee from abroad.  [Exporters · professionals: lecture, consultancy, director's fees]
N009: And there is one trap. A buyer did not pay, and the export insurance, E-C-G-C, paid him instead. But it paid in rupees. Can rupees go into a dollar account? No.  [ECGC claim settled in rupees → NOT into EEFC]
N031: There is one, the Diamond Dollar Account. Diamonds are bought in dollars and sold in dollars, sometimes three times in a week. So the trade got a purse of its own.  [Diamond Dollar Account (DDA): for diamond exporters]
N045: An exporter may also let his buyers pay into a bank account abroad. That money must come home by the end of the next month. If the account is in GIFT City, he has three months.  [Exporter's account abroad: bring back by end of NEXT month · in IFSC: within 3 months]
N047: Bhaskar exports shrimps. On the fifth of June he received twenty thousand dollars. He writes a list of wishes.  [Bhaskar, exporter · 5 June: USD 20,000 into EEFC]
N056: Five short ones, as the paper asks them. One. How much of his export earnings may a man put into an E-E-F-C account? A: fifty per cent. B: seventy per cent. C: one hundred per cent.  [1. EEFC: 50 / 70 / 100 %?]

### ppb/A13b
N005: You know the largest one already. Out of his yearly limit, the two hundred and fifty thousand dollars of the Liberalised Remittance Scheme, L-R-S, he may buy a flat. So may Philomina, with what she brought home in her Resident Foreign Currency account, R-F-C.  [Allowed: out of LRS money · out of an RFC account · by inheritance]
N006: Devaraj asks how many years he must save up this limit for his island. Forty, says Thimmaiah after some counting.  [LRS: USD 2,50,000 a year]
N012: The brother. Two million is eight times his yearly limit.  [Brother: far above the LRS limit]

### ppb/AR
N090: F-C-N-R. Only fixed deposits, from one to five years.  [FCNR(B): term deposit, 1 to 5 YEARS]
N098: FEMA of nineteen ninety-nine. It is a civil law. The old FERA was a criminal one.  [FEMA 1999 (in force 1 June 2000)]
N125: One, notes and lien. Two, cheques. Three, those from abroad. Four, sending. And before five, complaints.  [1 cash, lien · 2 cheques · 3 NRI, FEMA · 4 payments, locker · 5 Ombudsman, consumer, RTI]

### ppb/B01c
N003: He sells them. There are people who buy bills, and it is a trade of its own. So today we look at four ways to raise money that are not a normal bank loan. He sells bills. An exporter gets help before and after the ship leaves. A big company borrows from the market. And at the end come two loans that are quite new, one very large  [Sell the receivables]
N022: It is only for exports of big machines and other capital goods, and for a long time, from six months to five years or more.  [Export of capital goods · medium / long term: 180 days to 5 years +]
N070: Rudresh sums it up for his wife on the phone. I sold the bills, eighty now and the rest later. If the hotel fails to pay, it is not my loss. For big export machines there is the brother with the French name, forfaiting, and he pays the whole amount, less the interest. The lady with the tables gets money for the stone before she 

### ppb/B11b
N002: He sells such mats to Europe. A buyer did not pay, and so he could not pay us. His loan of eight lakh is doubtful, on the first shelf. The security is worth three. And E-C-G-C, the export insurer, covers seventy-five per cent of the rest. That was your sum for the way home.  [Homework: loan 8 lakh · security 3 lakh · ECGC 75 % of the rest · D1]
N008: What E-C-G-C will pay, we need not put aside. But only when the loan is doubtful. In the first box, substandard, we may not take it off.  [ECGC cover deducted only in the DOUBTFUL stage, NOT in substandard]
N022: And a country can fall ill too. If a bank has lent much abroad, it also puts money aside for the country itself. That is the country risk. Countries have grades. For the safest ones, A one and A two, it is a quarter per cent.  [COUNTRY RISK (exposure 1 % of total assets or more): ECGC grades A1, A2 → 0.25 %]

### ppb/B15b
N048: And for the letter of credit the whole world has one rule book, the U-C-P six hundred. For our guarantee it is the Contract Act and RBI.  [LC: UCP 600 · BG: Contract Act 1872 + RBI Directions]

### ppb/B16b
N013: With another kind the papers are right too, but the money comes only after sixty days. That is a usance letter of credit.  [USANCE LC: payment after an agreed time, e.g. 30, 60, 90 days]
N027: There are two ways to help her. In the first the letter itself allows that she passes it on. Then a part of it goes to the quarry. That is a transferable letter of credit.  [TRANSFERABLE LC (Article 38): can be passed to a second beneficiary, in whole or in part]

### ppb/B16c
N039: One small rule of our own branch, before we leave the desk. Our blank letter of credit forms lie in the safe, like blank cheques. They are counted every day, and two of us sign.  [Blank LC forms: SAFE CUSTODY, balanced DAILY, JOINT signatures]

### ppb/B17b
N015: So we have two words, discount and purchase. There is a third one. You remember the letter of credit, where a bank has promised to pay. If a bill is written under such a letter, and we give money for it, we say that we negotiate it.  [Under an LC: NEGOTIATION]

### ppb/B19
N008: There are eight groups. Farmers. Micro, small and medium enterprises. Exporters. Students. Small houses.  [8 CATEGORIES: 1. AGRICULTURE · 2. MSME · 3. EXPORT CREDIT · 4. EDUCATION · 5. HOUSING]
N018: And a foreign bank with less than twenty branches? Forty too. But it may do most of it with export credit, up to thirty-two. The other eight must be something else.  [FOREIGN BANK, fewer than 20 branches: 40 % = EXPORT CREDIT up to 32 % + at least 8 % other]

### ppb/B19b
N018: And take off forty for the long bonds, and twenty for the deposits from abroad.  [− 40 (infrastructure / housing bonds) − 20 (exempt FCNR(B) / NRE)]

### ppb/B20
N001: Eight sheets of paper hang on a string across the hall of Kadamba Bank in Hosapete, like clothes on a line. Duck your head. They are the eight groups of the priority sector. Two of them, export and others, we leave alone today. Under each of the other six we put its number.  [JAIIB Principles & Practices of Banking · Module B · May / June 2027]

### ppb/B23
N036: Let us do it once. A unit has machines for two crore. It sells for fourteen crore, and two crore of that go abroad.  [Investment 2 crore · turnover 14 crore · of this exports 2 crore]
N039: One hundred and forty minus fifty is ninety. That is below one hundred, so it is small. If the exports had been counted, it would have been medium.  [140 − 50 = 90 crore → SMALL]

### ppb/BR
N074: The letter of credit. The bank deals with papers, not with goods.  [LC: documents, not goods · UCP 600]

### ppb/C03b
N032: SWIFT says to that bank, take four thousand from our account and give it to the university. So the money was there all the time.  [Settlement: through NOSTRO / VOSTRO accounts]

### rbwm/A02b
N050: And two that Mr Patil uses. In a bank guarantee we promise, if he does not pay, we will. In a letter of credit we promise his supplier abroad, bring the right papers, and you get your money.  [BANK GUARANTEE · LETTER OF CREDIT: the bank gives a promise]

### rbwm/B03
N055: And then there are our people abroad. A deposit of a non-resident in an N-R-E, or Non-Resident External account, with money from abroad, must stay one year at least. In an N-R-O, or Non-Resident Ordinary account, for income from India, seven days are enough.  [NRE term deposit: minimum 1 YEAR · NRO: 7 days]

### rbwm/B03b
N026: With a guarantee, or a letter of credit, no money goes out, that is a non-fund-based facility. We only promise that if he does not pay, we will, and perhaps we shall never pay a rupee.  [NON-FUND-BASED: only a PROMISE: BANK GUARANTEE · LETTER OF CREDIT]

### rbwm/B07
N016: Now suppose a cousin of Siddappa, who works in Muscat, wants to join in. With foreign earnings from there, in an N-R-E, Non-Resident External, deposit, he must keep the money for at least one year.  [NRE term deposit: at least 1 YEAR · free of Indian income tax · may go back abroad]
N017: For his Indian income, like rent from Davanagere, he can use an N-R-O, Non-Resident Ordinary, deposit, where seven days is enough.  [NRO: 7 DAYS · Indian income · interest is taxed]
N018: And if he wants to keep it in dollars, there is the Foreign Currency Non-Resident deposit, F-C-N-R. At least one year, and at most five.  [FCNR(B): deposit kept in FOREIGN CURRENCY · 1 to 5 YEARS]

### ieifs/A02
N044: It has made the country fast. Our software, our call centres and our hospitals sell to the whole world. In exports of services India is now number seven.  [India: 7th largest exporter of services]

### ieifs/A03
N041: India also exports services worth more than four hundred billion dollars in one year. Almost half of that is computers and telecommunication.  [Services exports 2025-26: 421.3 billion dollars · telecom, computer and information services 49%]

### ieifs/A07
N019: The seventh is export credit. A loan for someone who makes things for abroad, before he ships them or after. But only real money. A guarantee that the bank has only signed does not count.  [7. EXPORT CREDIT: before and after shipment · no off-balance-sheet items]
N036: But a clever bank could give all forty to exporters, and Ratan would stand outside again. So there are smaller targets inside. Eighteen of the hundred for agriculture.  [AGRICULTURE: 18%]
N053: So up to thirty-two may be export credit, and at least eight must be something else. It has no target for farmers at all.  [up to 32% export credit · at least 8% other priority sectors · no sub-targets]

### ieifs/A09
N022: One help the law gives. Whatever a firm sells abroad is not counted in its turnover. The country does not want to punish anyone for exporting.  [EXPORTS are left out of turnover]
N047: They also earn dollars for the country. Almost half of what India exports comes from them, carpets, leather, medicines, parts.  [EXPORTS: 48.58% from MSMEs (Economic Survey 2025-26)]
N079: Micro. Without the exports he has eight crore, and that is below ten.  [12 − 4 = 8 ≤ 10 → MICRO]

### ieifs/A15
N060: The new one is called FEMA, from nineteen ninety-nine. One letter has changed, and the whole spirit with it. The R stood for regulation, and the M stands for management.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999 (R = regulation, M = management)]

### ieifs/A17
N002: Zubeda has an order from Hamburg, four hundred kilos. It is her first one from abroad. She has an old leaflet from a fair in her hand, and in bold letters it says, MEIS, reward for exporters.  [Zubeda's first export order · an old leaflet: MEIS]
N015: As early as nineteen eighty-four a committee said it would be better to earn through exports. Its head was Abid Hussain. But it took seven more years, and a crisis.  [ABID HUSSAIN COMMITTEE, 1984: trade policy, growth led by exports]
N023: Before that there were many small rewards for exporters, and nobody understood them any more. They were put together into two. One for goods, and one for services.  [Many small schemes → TWO]
N025: How did it work? If Zubeda had sold turmeric for one lakh rupees at that time, she would have got a paper worth perhaps three thousand. No cash. A paper called a duty credit scrip, with which you can pay customs duty.  [MEIS: a DUTY CREDIT SCRIP, usually 2% to 5% of the export value (FOB)]
N026: As a rule it was two to five per cent of the value of the goods, and only for money that had really come in.  [MEIS: 2 to 5% of the REALISED export value (FOB)]
N029: To cut down paperwork during those same years, the rules reduced the required documents to just three for an exporter and three for an importer.  [Compulsory documents: 3 for EXPORT and 3 for IMPORT]
N042: And it has a goal. By the year twenty thirty, India wants to reach two trillion dollars in exports.  [Goal: USD 2 TRILLION of exports by 2030]
N057: Beyond mentoring, the government also approved a new Export Promotion Mission in November twenty twenty-five, with twenty-five thousand crore rupees spread over six years.  [EXPORT PROMOTION MISSION: approved 12 November 2025 · Rs 25,060 crore · 2025-26 to 2030-31]

### ieifs/A23
N069: A chilli exporter made two, four and six crore. He writes, two per cent of six crore, so twelve lakh.  [Profits 2 · 4 · 6 crore: ]

### ieifs/B17
N024: Four hundred. Exports and imports cancel each other.  [400 cr]
N025: If imports are larger than exports, that part becomes negative, so you subtract it from the total. Try it. C twelve thousand, I five thousand, G four thousand five hundred. Exports two thousand, imports two thousand three hundred.  [C 12,000 · I 5,000 · G 4,500 · X 2,000 · M 2,300]

### ieifs/C13
N031: And there is an old limit. When an Indian firm built a dam abroad, EXIM Bank could agree only up to a hundred million dollars. This limit is gone.  [PROJECT EXPORTS: old limit USD 100 million → today NO LIMIT]
N077: The Export-Import Bank of India Act, nineteen eighty-one.  [EXPORT-IMPORT BANK OF INDIA ACT, 1981]

### ieifs/C19
N042: Alongside the reinsurers, those that sell directly to the public include twenty-six life insurers, twenty-six general insurers, and seven standalone health insurers. Two have a special task, ECGC for exporters and AIC for crops.  [26 LIFE · 26 GENERAL · 7 HEALTH only · 2 SPECIAL: ECGC (exports), AIC (agriculture)]

### ieifs/D06
N030: Two exam comparisons on dates: FIMMDA is older than FEMA, the foreign exchange act, by one year.  [FIMMDA 1998 → FEMA 1999]

### ieifs/D10
N023: An exporter had to give forty per cent of his dollars at the low official rate. For the other sixty he got the market price.  [40% at the OFFICIAL rate · 60% at the MARKET rate]
N031: And the law changed too. FERA from seventy-three treated you like a thief. FEMA, since June two thousand, wants to make trade easy, and asks for a fine and not for prison.  [FERA 1973 (criminal) → FEMA 1999, in force 1 JUNE 2000 (civil penalties)]
N044: So Halke, who brings dollars, gets the first one. The lower one.  [Exporter gets the BID]

### ieifs/D12
N007: Then the country opened up. The new law is the Foreign Exchange Management Act of nineteen ninety-nine, FEMA. It has been in force since the first of June, two thousand.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999 · in force 1 JUNE 2000]
N044: What if somebody does not follow FEMA? He pays money, a penalty. It is a civil law, not a criminal one.  [CIVIL penalty]
N078: Yes, it is under two lakh fifty thousand.  [YES: LRS]

### ieifs/D20
N064: So there are often two factors. One in Asif's country, the export factor. He pays Asif.  [EXPORT FACTOR: in the SELLER's country, pays the seller]
N069: There are simpler ways. In the single-factor system, one factor, the export factor, handles almost everything day to day, and an import factor steps in only if the customer defaults.  [SINGLE-FACTOR SYSTEM: import factor only if the buyer DEFAULTS]
N072: Four.  [4: SELLER · BUYER · EXPORT FACTOR · IMPORT FACTOR]

### ieifs/D21
N002: Asif brought us here. She builds railway signals, and he makes parts for them. Together they can win the order from Kenya, fifteen crore.  [Export order: Rs 15 CRORE]
N009: It is only for exports. You do not use it for domestic trade inside the country.  [Only for EXPORTS]
N028: So who is part of it? The exporter and her bank that handles the export papers, the buyer and his bank, and the forfaiter, five in all.  [5 PARTIES: EXPORTER · her BANK · IMPORTER · his BANK · FORFAITER]

### afm/A08
N048: Now let us test the two coats on a real one. In Tiruppur, a T-shirt exporter has a subsidiary in America, and at Panimuthar Commercial Bank Imran and Kavitha read both reports.  [Panimuthar Commercial Bank, Tiruppur · exporter with a US company]

### afm/A25
N029: Three things are written like this. A letter of credit, a bank guarantee, and a bill that we only collect.  [LETTER OF CREDIT · BANK GUARANTEE · BILLS FOR COLLECTION]

### afm/A25b
N054: For Nostro accounts, the time limits are different, listen carefully to this pair. Any debit open for more than two years needs a hundred per cent provision.  [NOSTRO DEBIT > 2 YEARS → 100% PROVISION]
N055: A credit that is open for more than three years goes to the blocked account.  [NOSTRO CREDIT > 3 YEARS → BLOCKED ACCOUNT, counts for CRR and SLR]
N056: Now lay both accounts side by side. At home, six months and five years. Abroad, two years and three years.  [BRANCHES: debit 6 months · credit 5 years | NOSTRO: debit 2 years · credit 3 years]
N083: Between branches, six months for an open debit and five years for an open credit. With the Nostro account, two years for an open debit and three years for an open credit.  [BRANCHES 6 months · 5 years | NOSTRO 2 · 3 years]

### afm/C17
N008: This system has a long name, LERMS. The Liberalised Exchange Rate Management System. One year later, in March nineteen ninety-three, there was only one rate, that of the market.  [LERMS = LIBERALISED EXCHANGE RATE MANAGEMENT SYSTEM · March 1993: ONE market rate]
N029: Whoever deals with foreign money in India meets one law. The Foreign Exchange Management Act of nineteen ninety-nine, FEMA.  [FEMA = FOREIGN EXCHANGE MANAGEMENT ACT, 1999]

### afm/C26
N019: Now let us look at the special institutions of the country, such as SIDBI for the small firms and EXIM Bank for exports. They do not only give long loans.  [SIDBI, EXIM BANK, NABARD and NBFCs: also SHORT-TERM loans]
N065: If an overseas export buyer, like Herr Vogel in Germany, wanted two years to pay for an order, something else would be needed. A bank buys his promise with all its risk, and Sankari gets her money today. That is forfaiting.  [FORFAITING: EXPORT receivables, medium and long term]
N066: It is only for exports, it is always without recourse, and it runs from about half a year to five years or more.  [only EXPORTS · always WITHOUT RECOURSE · 180 DAYS to 5 YEARS and more]

### afm/D05
N059: And for money sent abroad under the Liberalised Remittance Scheme above ten lakh in a year, TCS is two per cent for studies and medical treatment, and twenty per cent for everything else.  [MONEY SENT ABROAD, above Rs 10 LAKH: 2% studies, medical · 20% other]
