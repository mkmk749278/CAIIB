# STUDENT_ABM_C_8: the whole subject as a student · C13 to C14

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_C_8.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 8 of 14 of Module C. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

## Who you are
You are a bank officer in a town branch, a science graduate, 29, first attempt at **CAIIB Advanced Bank Management (ABM)** in May 2027. You listen on your phone after work, one class after the other, tired, with earphones. You have failed one exam before because a paid course was boring. You owe the teacher nothing.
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
Repair faults first: a question without its answer, a broken promise between classes, a word used before it is explained, a rule that contradicts another class, a sentence nobody would say. NEW is the whole line, as a warm teacher says it: full sentences, no lists of bare figures, no slashes or symbols, no instruction to us. Leave a line alone if it is only a matter of taste. The pictures' maps are not to be repaired here.

## The classes

### Class C13: Seventy-Three Days to Wait, Cash Needed on Monday: Bills, Discounting Rules, and TReDS

**Warm-up**
N001: At Bhima Bank's Kolhapur branch, Tejal slides a fresh ten-lakh-rupee invoice across Omkar's desk: Western Agro Tractors will pay in seventy-three days, yet her copper supplier wants cash on Monday morning.
N002: Read that invoice with them, and keep your basic calculator open for two bill sums.
N003: Last time we asked how banks finance trade through Bills and RBI's TReDS platform instead of lending against open book debts in a Cash Credit account.
N004: Today we follow Tejal's ten-lakh-rupee invoice from a traditional bank bill counter all the way onto TReDS, so you can separate bill purchase from bill discounting, spot a fake friendly bill, and know who bears the loss on TReDS.
N005: Vaishali steps over from her cabin and reminds Omkar that a bank never hands out cash on a plain verbal promise; it needs a binding trade instrument backed by real goods.

**Chapter 1 — Bills of Exchange: Purchase vs. Discounting, DP vs. DA**
N006: Before we run Tejal's numbers, let us put plain English on what a Bill of Exchange actually is under the Negotiable Instruments Act, eighteen eighty-one.
N007: It is an unconditional written order signed by the seller — called the drawer — directing the buyer — called the drawee — to pay a certain sum of money to a named person, called the payee.
N008: Here, Sarang Pumps is the drawer, Western Agro Tractors is the drawee, and Bhima Bank becomes the payee once Tejal hands the bill over for finance.
N009: Many officers mix up two words here, so let us draw the line between purchasing a bill and discounting a bill.
N010: If a bill is payable immediately on presentation — called a demand bill or sight bill — the bank buys it outright and calls the facility Bill Purchase.
N011: If a bill gives the buyer a fixed credit period — say sixty, seventy-three, or ninety days — it is called a usance bill or time bill, and the bank deducts interest upfront and calls it Bill Discounting.
N012: Because Western Agro Tractors pays after seventy-three days, Tejal's bill is a usance bill, so Bhima Bank handles it under Bill Discounting, never Bill Purchase.
N013: Next, Omkar checks what papers sit clipped to the bill: a bill with no transport receipts attached is a Clean Bill, whereas a bill accompanied by a lorry receipt, railway receipt, or bill of lading and invoice is a Documentary Bill.
N014: Documentary bills split into two delivery instructions for the buyer's bank: Documents against Payment, or DP, and Documents against Acceptance, or DA.
N015: Under DP, the collecting bank hands over the lorry receipt so the buyer can collect the pumps only after the buyer pays cash in full — standard for demand or sight bills.
N016: Under DA, the collecting bank hands over the lorry receipt once the buyer writes Accepted and signs across the usance bill, binding the buyer to pay on maturity seventy-three days later.
N017: Quick check before our first sum: if a seller hands Bhima Bank a demand bill payable at sight, does the bank classify it as Bill Purchase or Bill Discounting?
(pause 5 seconds)
N018: Bill Purchase — a demand or sight bill is always purchased, whereas a usance or time bill is always discounted.
N018a: One more thing about usance bills: papers often give you a date and ask you to count the maturity day, leaving out the first day. A bill of one hundred and twenty days, from the tenth of January twenty twenty-seven. Which day?
(pause 26 seconds)
N018b: The first day does not count, so January has twenty-one days left. Add twenty-eight days of February to reach forty-nine, thirty-one days of March to reach eighty, and thirty days of April to reach one hundred and ten. Ten more days take us to the tenth of May.

**Chapter 2 — Calculating Bill Discounting Proceeds on the Basic Calculator**
N019: Tejal now asks Omkar the practical question every borrower asks: if Bhima Bank discounts her ten-lakh-rupee, seventy-three-day bill at twelve per cent per annum, she wants to know how much cash lands in her account on Monday.
N020: On a three-hundred-sixty-five-day year, the formula is simple: Discount equals Face Value times Rate times Usance Days divided by three hundred sixty-five.
N021: Let us work it step by step on your calculator: twelve per cent of ten lakh rupees gives one lakh twenty thousand rupees for a full year.
N022: Multiply that by seventy-three and divide by three hundred sixty-five, and you get twenty-four thousand rupees as the upfront discount.
N023: Subtract twenty-four thousand rupees from ten lakh rupees, and Bhima Bank credits nine lakh seventy-six thousand rupees to Sarang Pumps on Monday morning.
N024: Let us check that a second way: seventy-three divided by three hundred sixty-five is one-fifth of a year, and one-fifth of twelve per cent is two point four per cent; two point four per cent of ten lakh rupees is twenty-four thousand rupees again.

**Learner Sum — Usance Bill Discounting Proceeds**
N025: Your turn on the basic calculator, using a three-hundred-sixty-five-day year.
N026: A supplier brings a fifteen-lakh-rupee usance bill payable in one hundred forty-six days, and the bank's discount rate is ten per cent per annum.
N027: Calculate the discount amount and the net proceeds credited to the supplier.
(pause 20 seconds)
N028: First, fifteen lakh times ten per cent gives one lakh fifty thousand rupees for a full year; multiply by one hundred forty-six and divide by three hundred sixty-five to get sixty thousand rupees of discount.
N029: Subtract sixty thousand rupees from fifteen lakh rupees, and the net proceeds are fourteen lakh forty thousand rupees.
N030: Checking a second way: one hundred forty-six divided by three hundred sixty-five is zero point four, times ten per cent is four per cent, and four per cent of fifteen lakh rupees is sixty thousand rupees again.

**Chapter 3 — RBI's Rules on Bill Discounting: Genuine Trade vs. Friendly Bills**
N031: Before Omkar books the bill, Vaishali asks Faizan a pointed question: he must check whether those submersible pumps actually left the Shiroli factory on a lorry, or whether this is just paper between friends.
N032: That draws the sharpest red line in bill finance: a Trade Bill arises from a genuine sale and movement of goods or actual services, backed by an invoice and transport proof.
N033: An Accommodation Bill — bankers also call it a friendly bill or a kite bill — is drawn between two friendly firms or sister concerns with zero goods behind it, purely to raise quick bank cash.
N034: RBI's bill-discounting guidelines lay down a flat ban: accommodation bills must never be purchased, discounted, or negotiated by any bank, and branches must verify the genuineness of the underlying trade documents.
N035: Now a second RBI rule, on ordinary bills. Outside TReDS, and leaving aside bills drawn under a letter of credit, a bank must not purchase or discount a bill on a without-recourse basis.
N036: Why? Because a without-recourse stamp strips the bank of its legal right under the Negotiable Instruments Act to recover from its own borrower — the drawer — if the buyer defaults.
N037: Three more RBI rules on bill rediscounting come up often in banking exams, so pack them cleanly together.
N038: First, a bank can rediscount only usance bills held by other banks; it must not rediscount bills earlier discounted by NBFCs, except bills arising from the sale of commercial vehicles, light ones included, and two or three wheelers.
N039: Second, while banks may use commercial judgment to discount genuine services-sector bills, services-sector bills are never eligible for rediscounting.
N040: Third, banks must never use discounted or rediscounted bills as collateral in a Repo transaction.
N041: Quick check: if a bank discounts an ordinary domestic trade bill at its branch counter, should the bill carry a with-recourse obligation or a without-recourse stamp?
(pause 5 seconds)
N042: With recourse — RBI directs banks not to purchase or discount an ordinary bill without recourse, because the bank must keep its right to recover from the drawer.

**Chapter 4 — TReDS: Upload to Cash, Step by Step, Under the 2026 RBI Directions**
N043: Now Tejal raises a smart objection: if Bhima Bank discounts her bill with recourse, a late payment from Western Agro Tractors still hits Sarang Pumps' credit limit, and she wants competing banks to bid for a lower rate.
N044: Vaishali smiles and opens the Reserve Bank of India's Trade Receivables Discounting System — TReDS — governed by the RBI Trade Receivables Discounting System Directions, two thousand twenty-six, issued on twenty-third June, two thousand twenty-six under the Payment and Settlement Systems Act, two thousand seven.
N045: In plain words, TReDS is an RBI-authorised electronic auction platform where small MSME sellers convert unpaid invoices from big buyers into immediate cash by letting multiple banks and NBFC-Factors bid against each other.
N046: First, let us check who is allowed to sell and which big buyers are required by law to join.
N047: Only Micro, Small, and Medium Enterprises — MSMEs defined under the MSMED Act, two thousand six — can participate as Sellers on TReDS; a large non-MSME company can only be a Buyer, never a Seller.
N048: And by Ministry of MSME Notification dated seventh November, two thousand twenty-four, the mandatory onboarding threshold for corporate buyers was cut from five hundred crore rupees down to turnover above two hundred fifty crore rupees, alongside all Central Public Sector Enterprises.
N049: Because Western Agro Tractors has a turnover of four hundred twenty crore rupees — well above two hundred fifty crore rupees — it must be registered on TReDS.
N050: Second, who are the permitted participants on TReDS? Past papers asked for the fourth participant; the Directions of twenty twenty-six list five.
N051: The original three participants are MSME Sellers, Buyers, and Financiers — meaning banks and NBFC-Factors permitted under the Factoring Regulation Act, two thousand eleven.
N052: Insurance Companies were added as the fourth participant in two thousand twenty-three to offer credit insurance, and the twenty-twenty-six Directions also list a fifth participant: any Credit Guarantee Fund Trust notified by the Government of India.
N053: Now let us walk through TReDS from Tejal's upload on Monday morning to cash in her bank account, step by step.
N054: Step one: Tejal uploads her ten-lakh-rupee invoice onto the TReDS platform, which turns the invoice into a digital instrument called a Factoring Unit, or FU.
N055: Note the twin term: when the MSME seller uploads the invoice, that is normal factoring; when the big buyer initiates and uploads the Factoring Unit itself, the RBI Directions call it Reverse Factoring.
N056: Step two: Western Agro Tractors logs in and accepts the Factoring Unit online; once accepted, it carries the same legal enforceability as a physical bill under the Negotiable Instruments Act and Factoring Regulation Act.
N057: Crucially, under the twenty-twenty-six Directions, acceptance creates an unconditional obligation for the buyer to pay on the due date, with zero right for the buyer to claim set-offs for quality disputes or anything else.
N058: At the same time, Tejal gives a declaration that those pumps are not already financed or charged to another bank, and the platform records the assignment with CERSAI, the central registry of securities, and notifies both working-capital banks so nobody double-finances the same invoice.
N059: Step three: multiple registered Financiers view the accepted Factoring Unit and place competitive discount-rate bids transparently; Tejal picks the lowest rate, say nine per cent instead of twelve per cent.
N060: Step four: the winning financier sends the discounted cash directly into Tejal's own bank account — the Directions require funds due to the seller to be credited in the seller's bank account only.
N061: Step five: seventy-three days later, on the due date, Western Agro Tractors pays the full ten lakh rupees directly to the winning financier through the authorised payment system.
N062: Now the question this whole platform turns on: if Western Agro Tractors defaults on day seventy-three, who bears the loss?
(pause 5 seconds)
N063: Under RBI's TReDS Directions of two thousand twenty-six, every Factoring Unit discounted on TReDS is strictly without recourse to the seller — nobody can come back to Sarang Pumps for a single rupee.
N064: The financier bears the buyer's credit risk, and default by the buyer is not the responsibility of the TReDS platform either.
N065: Notice how cleanly that contrasts with ordinary branch discounting: at a branch counter, bill discounting is with recourse to the seller, whereas on TReDS, discounting is strictly without recourse to the MSME seller.
N065a: What Tejal did here has an old name, factoring. A factor buys her unpaid bills. For a bill of fifty thousand rupees he usually gives about eighty per cent at once, forty thousand. When the buyer has paid, she gets the rest, minus his fee.
N065b: He also keeps the list of her customers and collects from them. With recourse, she must pay back if the buyer fails. Without recourse, the factor loses. Can a bank do this work itself, or only through a subsidiary?
(pause 4 seconds)
N065c: Both. In its own department, or through a subsidiary. One past paper claimed banks may do factoring only departmentally, and that statement was the wrong one.
N065d: And forfaiting? Its cousin for exports. The bills are for a longer time, often for machines. The forfaiter pays the exporter and never comes back to him. So forfaiting is always without recourse.
N066: Before we leave TReDS for our practice case, note three quick two thousand twenty-six rules: first, every TReDS operator must maintain a minimum net worth of twenty-five crore rupees on an ongoing basis, with existing operators given until thirty-first March, two thousand twenty-eight to comply.
N067: Second, financiers may trade discounted Factoring Units in a secondary market by further discounting or rediscounting them to other financiers.
N068: Third, if a financier buys credit insurance on TReDS, the insurance premium can never be charged to the MSME seller, and credit insurance does not count as a Credit Risk Mitigant. In plain words, the financier must still keep the same capital for this loan.
N069: And to put Factoring and Forfaiting side by side from past papers so you never mix them up: Factoring finances short-term domestic or export trade receivables, on TReDS always without recourse, whereas Forfaiting finances medium-to-long-term export receivables for capital goods, always without recourse to the exporter.

**Case Study — Pennaiyar Commercial Bank, Hosur**
N072: Now we leave Kolhapur for Pennaiyar Commercial Bank in Hosur, where Chief Manager Gajendran and Credit Officer Kalaivani are reviewing the trade-receivables desk of Sivakumar, proprietor of Hosur Precision Gears, an MSME unit.
N073: Sivakumar supplies twenty lakh rupees of precision gearboxes on seventy-three days' credit to Coromandel Heavy Earthmovers Limited, a company with an annual turnover of three hundred forty crore rupees.
N074: Five questions follow — listen to each situation, pause, and give the banker's answer.
N075: First, Coromandel's accounts head tells Sivakumar that his company does not have to register on TReDS because its three-hundred-forty-crore-rupee turnover is below five hundred crore rupees.
N076: Question one: is Coromandel's accounts head right about the mandatory TReDS onboarding threshold?
(pause 7 seconds)
N077: No — the Ministry of MSME lowered the mandatory TReDS onboarding threshold from five hundred crore rupees to turnover above two hundred fifty crore rupees in November two thousand twenty-four, so Coromandel must onboard.
N078: Many exam candidates still carry the old five-hundred-crore-rupee threshold in their head and miss the updated two-hundred-fifty-crore-rupee cut-off.
N079: Second, once Coromandel accepts the twenty-lakh-rupee, seventy-three-day Factoring Unit on TReDS, Sivakumar accepts a financier's bid at nine per cent per annum on a three-hundred-sixty-five-day year.
N080: Question two: calculate the discount deducted and the net amount credited to Sivakumar's bank account.
(pause 20 seconds)
N081: Press twenty lakh times nine per cent equals one lakh eighty thousand rupees; multiply by seventy-three and divide by three hundred sixty-five to get thirty-six thousand rupees of discount, leaving nineteen lakh sixty-four thousand rupees net.
N082: Checking quickly: seventy-three over three hundred sixty-five is one-fifth, one-fifth of nine per cent is one point eight per cent, and one point eight per cent of twenty lakh is thirty-six thousand rupees again.
N083: Third, on day seventy-three, Coromandel delays payment and tells the financier it wants to withhold five lakh rupees over a claimed gearbox surface defect.
N084: Question three: can the financier debit Sivakumar's account, and can Coromandel set off a quality dispute against an accepted Factoring Unit on TReDS?
(pause 8 seconds)
N085: No to both: TReDS financing is strictly without recourse to the MSME seller, and once a buyer accepts a Factoring Unit online, its obligation to pay on the due date is unconditional with no set-offs for quality disputes.
N086: Treating an accepted Factoring Unit like an informal invoice where buyers can deduct dispute claims breaks the core legal promise of TReDS.
N087: Fourth, the winning financier wants to buy credit insurance on the TReDS platform for Coromandel's exposure and deduct the insurance premium from Sivakumar's payout.
N088: Question four: does RBI's twenty-twenty-six TReDS Direction permit charging that insurance premium to Sivakumar, and can the financier treat the insurance as a Credit Risk Mitigant?
(pause 7 seconds)
N089: No to both. The premium can never be charged to the seller, and the insurance does not reduce the capital that the financier must keep.
N090: Confusing credit insurance with a sovereign credit guarantee fund trust leads officers to wrongly expect capital-relief benefits.
N091: Fifth, outside TReDS, Sivakumar's brother-in-law offers to draw a ten-lakh-rupee friendly bill between their two firms with no goods shipped, asking Kalaivani to discount it at Pennaiyar Bank for quick festival cash.
N092: Question five: what type of bill is this, and what must Kalaivani do under RBI guidelines?
(pause 7 seconds)
N093: It is an accommodation bill — or kite bill — with no genuine underlying trade transaction, so Kalaivani must refuse it outright; RBI strictly prohibits banks from purchasing, discounting, or negotiating accommodation bills.
N094: Discounting a bill just because the drawer is a known customer without verifying movement of goods turns the branch into a funding line for fictitious paper.

**Quick-Fire Past-Exam Round**
N095: The Hosur file is closed. Five short ones to finish, and all of them have come up in past exams.
N096: One: can a large corporate company with five hundred crore rupees of turnover participate as a Seller on TReDS?
(pause 5 seconds)
N097: No — only MSMEs under the MSMED Act, two thousand six are eligible to participate as Sellers on TReDS.
N098: Two: when the corporate buyer — instead of the MSME seller — initiates and uploads the Factoring Unit on TReDS, what is that transaction called?
(pause 5 seconds)
N099: Reverse factoring.
N100: Three: once a Factoring Unit is financed on TReDS, which central registry must the TReDS platform file the assignment of receivables with?
(pause 5 seconds)
N101: CERSAI — the Central Registry of Securitisation Asset Reconstruction and Security Interest of India.
N102: Four: under RBI's bill-discounting guidelines, are genuine bills drawn for the services sector eligible for rediscounting by banks?
(pause 5 seconds)
N103: No — banks may discount genuine services-sector bills using commercial judgment, but services-sector bills are not eligible for rediscounting.
N104: Five: can a bank pledge its portfolio of discounted or rediscounted trade bills as collateral in a Repo transaction?
(pause 5 seconds)
N105: No — RBI guidelines explicitly bar banks from entering into Repo transactions using discounted or rediscounted bills as collateral.

**Closing Recall and Next Step**
N106: Four things from memory. Which bill is purchased, and which is discounted? Which bill does RBI ban outright? From what turnover must a buyer join TReDS? And who bears the loss if the buyer does not pay?
(pause 15 seconds)
N107: Check yourself: demand bills are purchased and usance bills are discounted; accommodation bills with no goods are strictly banned; corporates above two hundred fifty crore rupees turnover and all CPSEs must join TReDS; and TReDS is strictly without recourse to the MSME seller.
[MIND MAP ON SCREEN: centre "Bills Finance and TReDS" · "Bill Types and Discount: NI Act 1881: drawer, drawee, payee; Demand bill purchased, usance bill discounted; Clean vs Documentary, DP vs DA; Discount = FV x Rate x Days/365" · "RBI Bill Prohibitions: Accommodation/kite bills strictly banned (trap); Branch bills stay with recourse; Rediscounting = bank usance only, no services; No Repo using discounted bills" · "TReDS 2026 Directions: PSS Act 2007, MSME sellers only; Buyers > ₹250 crore plus CPSEs (trap); 5 participants including insurers, guarantee trust; Operator net worth ₹25cr by Mar 2028" · "TReDS Mechanics: Buyer-uploaded Factoring Unit = Reverse Factoring; Strictly without recourse to MSME seller; Register receivable assignment with CERSAI; Insurance = no seller charge, no CRM" · "Factoring vs Forfaiting: Factoring covers short-term domestic/export receivables; Forfaiting covers medium-term exports without recourse"]
N108: Next time an MSME customer walks up to your desk holding a long-dated invoice on a large corporate buyer, check whether that buyer is already on TReDS before locking up the borrower's Cash Credit limit.
N109: And here is your question before we meet again: what if a buyer does not want cash today, only the bank's written promise to pay if the buyer defaults — how do Bank Guarantees and Letters of Credit work?
(pause 2 seconds)
N110: Pack away Tejal's seventy-three-day tractor invoice, keep that three-hundred-sixty-five-day calculator chain handy, and next time we step onto the non-fund side of the credit counter.

### Class C14: A Written Promise Instead of Cash: Bank Guarantees and Letters of Credit

**Warm-up**
N001: A sealed government envelope lands on Omkar's desk at Bhima Bank in Kolhapur, fifteen minutes before closing on the final day of a fifty-lakh-rupee bank guarantee.
N002: Leave your bag on the chair and come and see it. That envelope brings us straight to last time's question — how Bank Guarantees and Letters of Credit work when a customer wants the bank's written promise instead of cash today.
N003: Both are non-fund-based credit facilities. The bank does not hand out cash on day one; it lends its name and written promise to pay if the customer fails to honour a deal or a bill.
N004: By the end of this class, you will be able to handle an invoked guarantee at the counter, trace a Letter of Credit step by step, calculate an LC limit on your basic calculator, and spot when a promise turns into a live loan.

**The Guarantee Called on Its Last Day**
N005: Let us stay at Omkar's desk. The envelope is from the Maharashtra Irrigation Department, invoking a fifty-lakh-rupee guarantee issued for Milind Kulkarni of Kulkarni Earthmovers, a local civil contractor.
N006: Invoking simply means the beneficiary is formally demanding payment under the guarantee. Milind rushes into Vaishali's cabin, sweating, and begs the bank to hold payment for a week because the department's claim is unfair.
N007: Omkar reaches for the phone to tell the department to wait, because he spent years at the counter and hates seeing a regular customer hurt. Vaishali gently puts her hand on the receiver and asks one question: who is our contract with?
(pause 5 seconds)
N008: With the beneficiary, the Irrigation Department. Under the Indian Contract Act, a guarantee is a contract to perform the promise or discharge the liability of a third person if that person defaults.
N009: Before Vaishali answers Milind, notice the two main kinds of guarantees every bank issues, because past exams test this split often.
N010: A Financial Guarantee promises payment of money if the customer fails to pay, such as a loan from another lender, a tax bill he is fighting in court, or an advance he has already received.
N011: A Performance Guarantee promises that the customer will carry out a physical contract properly and on time, such as building a canal or supplying machinery. That is what Milind gave the Irrigation Department.
N012: There is also a third type called a Deferred Payment Guarantee, or DPG, where a bank backs multi-year instalments for buying capital machinery. Because it runs for years, banks appraise a DPG just like a term loan, which we take up in our next class.
N012a: One contractor often needs three guarantees from the same tender, so follow Milind for a minute. First he only wants to take part. He gives a bid bond, in place of earnest money, so that he does not run away after winning.
N012b: Then he wins. The bid bond comes back, and he gives a performance guarantee for the work. And if the department pays him some money before he starts, it wants an advance payment guarantee for that money.
N012c: Which of these three do you think is a financial guarantee?
(pause 6 seconds)
N012d: Only the third, because there real money has been received and must go back. A bid bond sounds like money, but RBI puts it with the performance guarantees.
N012e: Why does the exam care? Because of capital. A guarantee is only a promise, so to work out how much capital the bank must set aside, it first turns that promise into a loan amount using the Credit Conversion Factor: one hundred per cent for a financial guarantee, fifty per cent for a performance guarantee or bid bond, and twenty per cent for a short-term trade Letter of Credit, which we will cover shortly.
N012f: Now a sum. Milind's guarantee limit is one hundred lakh. Forty lakh is already in use. He has won a tender of five hundred lakh, and his bid bond is back. He must give five per cent as performance guarantee and ten per cent as advance payment guarantee. Is his limit enough?
(pause 20 seconds)
N012g: Five per cent of five hundred lakh is twenty-five lakh, and ten per cent is fifty lakh, making seventy-five lakh of new guarantees. Add the forty lakh already in use and you reach one hundred and fifteen lakh, so he is fifteen lakh short. The bid bond is back, so it is not counted any more.
N012h: And the capital side? The performance guarantee counts for half, twelve and a half lakh. The advance payment guarantee counts in full, fifty lakh. Together, sixty-two and a half lakh of credit exposure.
N013: Now return to Milind's plea. Under the Reserve Bank of India's Non-Fund Based Credit Facilities Directions, two thousand twenty-five, effective from April one, two thousand twenty-six, a bank guarantee is irrevocable, unconditional, and incontrovertible.
N014: In plain words, irrevocable means the bank cannot cancel it on its own, unconditional means it must pay without arguing once a valid claim arrives within the guarantee terms, and incontrovertible means the bank cannot dispute or question that valid claim.
N015: Why does the Reserve Bank enforce this so strictly? Because if banks start arguing over road quality or cement bills, no government department or supplier will ever trust an Indian bank guarantee again.
N016: Keep this line steady at your desk: a bank guarantee is a promise to the beneficiary, not a referee for the quarrel.
N017: Omkar looks up from the deed and asks Vaishali whether there is any way at all to stop payment when a customer shouts foul.
N018: Vaishali answers cleanly: only a restraining order from a court can stop payment. And as the Supreme Court of India has settled, courts interfere only in two rare situations.
N019: The first exception is clear, established fraud — egregious fraud that poisons the very root of the guarantee.
N020: The second exception is irretrievable harm, or irretrievable injustice, where allowing encashment would cause irreversible damage that the party could never recover later.
N021: An ordinary billing quarrel with a government engineer is neither fraud nor irretrievable harm. So Vaishali tells Milind gently that Bhima Bank must honour the fifty-lakh-rupee claim today, and Milind can pursue his dispute with the department separately.
N022: Try one quick check on that rule. Suppose a builder's Performance Guarantee is invoked within its validity, and the builder shows Omkar photos proving the bridge is finished. There is no court stay. Should Bhima Bank pay the beneficiary or hold payment until the engineer visits?
(pause 6 seconds)
N023: Bhima Bank must pay immediately. Without a court order grounded in fraud or irretrievable harm, the bank cannot judge the underlying bridge dispute.

**RBI Safeguards and Guarantees for Brokers**
N024: After Milind leaves, Omkar wonders aloud whether any walk-in customer can pay a small commission and ask Bhima Bank to issue a guarantee this binding.
N025: Why does the Reserve Bank restrict who can get a non-fund facility? Because if the promise is called, the bank must have already studied the borrower's cash flows and repayment strength.
N026: That is why the general rule is simple: a bank issues a non-fund facility only to a customer who already enjoys a funded credit facility with that bank.
N027: There are narrow exemptions — for instance, if the customer has no funded limit with any bank in India, or brings a No Objection Certificate from their funding bank, or gives full eligible financial collateral, or another bank gives a counter-guarantee.
N028: Also, banks must never issue a guarantee promising to redeem deposits, corporate bonds, or other debt raised by a company, unless specifically permitted by regulation.
N028a: Then how can a bank help a company that wants to sell bonds? There is one permitted way, Partial Credit Enhancement, or PCE. Here the bank backs a company's bonds with a line of credit, not with a guarantee, and never for more than half of the bond issue. You will meet it again in the credit risk class.
N028b: Now, how long can a bank guarantee run? Old papers say at most ten years, but today each commercial bank writes this into its own policy, along with the claim period — the extra time in which the department may still ask for the money. Under the Contract Act, if a bank wants its liability to end after that claim period, the claim period must be at least one year.
N028c: One practical point on guarantee limits is inflation: if steel and labour cost more, Milind's next contract is bigger, so five per cent of that bigger contract means a bigger guarantee, and the limit must grow even though he does no more work than before.
N029: Now look at one special rule that past exams ask about: bank guarantees issued on behalf of stockbrokers or commodity brokers to stock exchanges or clearing houses.
N030: Why are broker guarantees held to strict collateral floors? Because stock and commodity markets swing sharply in a single afternoon, and a broker's shortfall can hit the bank overnight.
N031: So when a commercial bank issues a guarantee to an exchange for a broker's client margin or security deposit, the Reserve Bank requires at least fifty per cent collateral, and at least twenty-five per cent must be in cash.
N032: And if the guarantee backs the broker's own proprietary trading — meaning trading on the broker's own book — it must be fully secured, one hundred per cent, by cash, cash equivalents, or Government Securities, with at least half held as cash or fixed deposits with the lending bank.
N033: Let us check that rule cleanly. A stockbroker asks Bhima Bank for a twenty-lakh-rupee guarantee to cover his own proprietary trading margin at the exchange. How much minimum collateral must he give, and how much of that must be cash or fixed deposits with the bank?
(pause 8 seconds)
N034: Because this is for proprietary trading, he must pledge full one hundred per cent collateral — twenty lakh rupees — with at least half, ten lakh rupees, in cash or fixed deposits with Bhima Bank.
N035: Do not mix that up with regular exchange client margin guarantees, where the minimum collateral is fifty per cent with twenty-five per cent in cash.

**Letter of Credit: Sarang Pumps Buys Steel**
N036: Now our regular customer walks in. Tejal from Sarang Pumps Private Limited sits across from Omkar with a quotation for high-grade steel sheets from a mill in Jamshedpur.
N037: The Jamshedpur mill does not know a small Kolhapur pump maker yet, so it refuses to send steel on open credit. At the same time, Sarang Pumps does not want to send full cash in advance before the steel even leaves Jharkhand.
N038: That is the problem a Letter of Credit, or LC, solves. It is a written undertaking by Bhima Bank promising to pay the Jamshedpur mill as soon as the mill submits the shipping and invoice papers stated in the letter.
N039: Both domestic and cross-border LCs follow one global rulebook published by the International Chamber of Commerce: Uniform Customs and Practice for Documentary Credits, known as UCP six hundred.
N040: Let us trace Sarang Pumps' steel LC step by step so every party name sticks naturally without cramming.
N041: Step one: Sarang Pumps, the buyer, is called the Applicant. Tejal applies to Bhima Bank to open an LC in favour of the Jamshedpur mill.
N042: Step two: Bhima Bank checks Sarang Pumps' credit limit and opens the LC. Bhima Bank is the Issuing Bank, also called the Opening Bank, and it carries the primary promise to pay.
N043: Step three: Bhima Bank sends the LC to a bank in Jamshedpur to verify that the letter is genuine and hand it to the steel mill. That local bank is the Advising Bank, and it gives no payment guarantee of its own.
N044: Step four: the steel mill is the Beneficiary. If the mill wants a second payment promise from a bank in its own city, a bank can add its guarantee — that bank is called a Confirming Bank.
N045: Step five: the mill loads the steel onto trucks, collects the lorry receipt, invoice, and insurance paper, and submits them to its local bank — the Negotiating Bank — which checks the papers and claims payment from Bhima Bank.
N046: Under UCP six hundred, every bank examining the documents gets a maximum of five banking days following the day of presentation to accept them or send a refusal notice.
N046a: And the seller has a clock too. He must bring the papers within twenty-one days after shipment, if the LC says nothing else, and always before the LC ends.
N047: Now pause for a classic mistake that trips up counter staff and exam candidates alike. Omkar asks Vaishali whether Bhima Bank can refuse to pay the Jamshedpur mill if Faizan opens the steel bundles at Shiroli and finds rust.
N048: Careful here. Under UCP six hundred, banks deal strictly in documents, never in physical goods.
N049: If the invoice, weight certificate, and transport receipt match every term of the LC on their face, Bhima Bank must pay. Sarang Pumps has to settle any quality complaint directly with the steel mill outside the LC.
N050: And notice how the main flavours of LCs work. Under UCP six hundred, an LC is automatically Irrevocable — it cannot be cancelled or amended without the consent of the issuing bank, confirming bank if any, and the beneficiary.
N051: Two flavours of payment timing matter right away for our limit sum: a Sight LC is paid as soon as complying papers arrive, while a Usance LC gives the buyer an agreed credit period — say sixty days — before payment falls due.
N052: Now one name that sounds like something it is not: the Red Clause LC.
N053: Many new officers hear the word red and guess it means a warning, a default, or a non-performing account. That is completely wrong.
N054: A Red Clause LC is an LC with a special clause — historically printed in red ink — authorising the seller's bank to grant a pre-shipment cash advance to the seller to buy raw materials or pack the goods before shipment.
N055: A Green Clause LC goes one step further: it allows that pre-shipment advance plus warehousing or storage cover at the port or godown before shipment.
N056: Tuck this line away: red means ready cash before shipment; green adds godown cover.
N057: Let us do a quick check. Tejal hears the Jamshedpur supplier ask for a Red Clause LC, and Omkar whispers to Vaishali that the supplier's account must be stressed. Is Omkar right, or what is the supplier actually asking for?
(pause 6 seconds)
N058: Omkar is wrong. Red Clause has nothing to do with stress or default; the supplier is simply asking for a pre-shipment advance to fund production before loading the steel.

**How Much LC Limit Does Sarang Pumps Need?**
N059: Past exams have asked this sum many times. Take out your calculator, and let us do two of them step by step.
N060: Why do we need a formula for an LC limit? Because while one steel shipment is still on the road or waiting out its credit period, Sarang Pumps will already need to open the next LC so the factory never runs out of steel.
N061: That means the required LC limit depends on two things: how much raw material is bought on LC each month, and how long each LC stays alive on the bank's books.
N062: Two words define how long an LC stays alive. Lead time is the time from opening the LC until the goods are delivered and complying documents reach the bank. Usance period is the extra credit time the seller gives after that before the bill falls due.
N063: Let us work Sarang Pumps' own steel requirement together first. Sarang Pumps plans to buy two hundred forty lakh rupees of steel in a year under LC.
N064: The Jamshedpur mill takes one month of lead time from LC opening to delivery, and gives two months of usance credit.
N065: Step one on your calculator: divide annual LC purchases of two hundred forty lakh rupees by twelve months.
N066: That gives twenty lakh rupees of steel bought on LC every month.
N067: Step two: add lead time of one month and usance period of two months to get a total cycle of three months.
N068: Step three: multiply twenty lakh rupees per month by three months.
N069: Sarang Pumps needs an LC limit of sixty lakh rupees.
N070: Let us check that a second way on your calculator: three months is one-quarter of a year, and two hundred forty divided by four gives the same sixty lakh rupees.
N071: Now it is your turn on the calculator, with a slight twist that past exams love to put in the first line. If you need extra time, pause the video and work it cleanly.
N072: A manufacturing unit buys four hundred eighty lakh rupees of raw material in a year, of which seventy-five per cent is purchased on inland LC.
N073: Lead time for delivery is fifteen days, and the supplier grants a usance period of seventy-five days. Using a three-hundred-sixty-day year, what LC limit in lakh rupees does this unit need?
(pause 20 seconds)
N074: Let us check step by step. First, find the annual purchases actually made on LC: press four hundred eighty times seventy-five per cent, which gives three hundred sixty lakh rupees a year.
N075: Second, divide three hundred sixty lakh rupees by twelve months, giving thirty lakh rupees of LC purchases per month.
N076: Third, add lead time of fifteen days and usance of seventy-five days to get ninety days, which is three months.
N077: Multiply thirty lakh rupees by three months, and you get an LC limit of ninety lakh rupees.
N078: Check it a second way: three hundred sixty times ninety divided by three hundred sixty lands on the same ninety lakh rupees.
N079: Notice why that seventy-five per cent step mattered: if you forgot to strip out the cash purchases and used all four hundred eighty lakh rupees, you would have over-sanctioned the limit at one hundred twenty lakh rupees.
N079a: One small step can come after this. The customer puts his own money with the bank against the LC, the margin. For a sixty lakh LC with a margin of twenty per cent, he puts in twelve lakh. The bank's own risk is then forty-eight lakh.
N079b: What about margin on an ordinary guarantee — does RBI fix a minimum? No, the bank's own policy decides; if you see one hundred ten per cent in an old paper, that was just one bank's practice, not an RBI rule.
N079c: One more sum goes with that LC limit. How big should each order of steel be, and so each LC? Order often, and every order costs money. Order a lot, and storing it costs money. The best size in between is the Economic Order Quantity. The formula is two, times the yearly demand, times the cost of one order, divided by the cost of keeping one unit for a year. Then take the square root.
N079d: Say a shop sells twelve hundred bags a year. One order costs three hundred rupees. Keeping one bag for a year costs twenty rupees. How many bags should it order each time? Pause the video if you need the calculator.
(pause 25 seconds)
N079e: Two times twelve hundred times three hundred is seven lakh twenty thousand. Divide by twenty, thirty-six thousand. The square root is about one hundred and ninety bags.
N079f: Sometimes the cost of keeping is given in per cent. Then take it from the price. A bag costs four hundred rupees, and keeping costs five per cent. So one bag costs twenty rupees a year, and the sum goes on as before.

**When the Bank Must Pay: Devolvement and Co-Acceptance**
N080: Now look at the sobering question Vaishali always weighs before signing any non-fund sanction — what happens on the sixtieth day if Sarang Pumps has no cash in its account when the Jamshedpur LC falls due.
N081: Bhima Bank cannot tell the Jamshedpur mill to wait, because the bank's own name is on the LC. Bhima Bank must pay the bill on the due date by debiting the borrower's account or creating a devolved bill advance.
N082: When a bank is forced to pay out of its own pocket on an invoked guarantee or a matured LC because the borrower could not fund it, we call that devolvement.
N083: Under the Reserve Bank's Non-Fund Based Credit Facilities Directions, the moment a non-fund facility devolves and converts into a fund-based facility, all fund-based prudential norms apply immediately — including interest, margin adjustment, and asset classification.
N084: Keep this third memory line with you: the day a promise devolves, off-balance-sheet turns into a live loan.
N085: Right beside the LC sits one close cousin called co acceptance of bills, where a buyer's bank puts its own signature on a trade bill promising to pay the seller if the buyer defaults on the due date.
N086: Under the Reserve Bank's rules, a bank may co-accept only genuine trade bills where the goods actually enter the borrower's stock accounts. It must never co-accept accommodation bills, which have no real sale of goods behind them. The same ban covers bills drawn by another regulated lender, like a bank or a finance company, and bills that another bank has already funded.

**The Same Steel, From Korea**
N086a: All this time the steel came from Jamshedpur. Now suppose Tejal finds a cheaper mill in Korea. Then it is a foreign LC. The rules are the same UCP six hundred. The LC goes to the bank there as a SWIFT message, MT seven hundred. And who pays the ship, and who carries the risk at sea? For this there are the Incoterms, eleven short codes like FOB and CIF. In BFM they have a whole class.
N086b: The eleven codes fall into four families, and the first letter tells you which one. With E, the buyer collects the goods at the factory. With F, the seller hands them to the carrier and the buyer pays the freight. With C, the seller pays the freight, but the risk is already the buyer's. With D, the seller carries everything until the goods arrive.
N086c: Suppose a pump is sold on CIF — a C-family term — and it falls into the sea on the way. Whose loss is it?
(pause 8 seconds)
N086d: The buyer's. The risk passed when the pump was on board. But the seller had to buy the insurance, so the buyer claims there.
N086e: There are eleven terms in all. Four are only for ships: FAS, FOB, CFR and CIF. The other seven go with any transport, a truck, a train or a plane. The seller does the least under EXW, and the most under DDP, where he pays even the customs duty in the buyer's country.
N086f: In between come five that people mix up. Take them as a ladder. On each step the seller does a little more. FCA: he gives the goods to the buyer's carrier, and his work is over. Next step, CPT. He also pays the freight. Next, CIP. He pays the freight and the insurance. Now the D steps. DAP: he brings the goods all the way, and the buyer unloads them. And DPU: he unloads them too. It is the only term where the seller must unload.
N086g: A machine goes by truck and train. The seller pays the freight and the insurance. Which code is it?
(pause 8 seconds)
N086h: CIP. CIF would be the same idea, but only for a ship.
N086i: On that same foreign LC, check one common phrase you will see in exams, with or without recourse. The seller's bank buys his papers without recourse, and then the issuing bank fails and does not pay. Can the seller's bank take the money back from the seller?
(pause 8 seconds)
N086j: No. Without recourse means nobody comes back to him. The loss stays with the bank that bought the papers. With recourse, he would have to return the money.
N086k: One other way to pay for that Korean steel instead of an LC is buyer's credit. A bank abroad lends to Sarang Pumps, and the mill in Korea gets its money at once. For steel and other raw material, up to one year or the operating cycle, whichever is shorter. For a machine, up to three years.
N086l: The limit is fifty million dollars for one import, and one hundred and fifty million dollars for oil, airlines and shipping. And since the big fraud of twenty eighteen, an Indian bank may not give a letter of undertaking or a letter of comfort for it.

**Case Study: Bhavani Commercial Bank, Salem**
N087: Now let us take everything you have learned to a fresh branch: Bhavani Commercial Bank in Salem.
N088: Branch Manager Natarajan and Credit Officer Thenmozhi are reviewing an inland LC proposal from Karthikeyan, who runs Shevaroy Yarn Mills Private Limited.
N089: Keep three simple figures in mind. The mill buys three hundred sixty lakh rupees of cotton yarn on LC every year, and its Economic Order Quantity — the fixed size of each individual order and LC — is thirty lakh rupees.
N090: Each LC has a combined lead time, transit time, and usance period of ninety days, which is three months. Let us walk through five exam-style questions for Thenmozhi and Natarajan.
N091: Question one: with annual LC yarn purchases of three hundred sixty lakh rupees and an Economic Order Quantity of thirty lakh rupees per order, how many LCs will the mill open in a year?
(pause 10 seconds)
N092: Twelve LCs a year — three hundred sixty divided by thirty equals twelve, meaning one LC opened every month. If you divided by three months, you used how long each LC lives. Here we want how many orders there are.
N093: Question two: since one thirty-lakh-rupee LC is opened every month and each LC stays alive for three months, what total LC limit in lakh rupees should Thenmozhi assess?
(pause 10 seconds)
N094: Ninety lakh rupees. Three LCs stay open at the same time, and three times thirty lakh rupees gives ninety lakh rupees.
N095: Many candidates pick thirty lakh rupees thinking only one order matters, forgetting that two earlier orders are still running before the first one matures.
N096: Question three: the supplier ships yarn and submits matching papers under UCP six hundred, but Karthikeyan calls Thenmozhi saying the yarn arrived damp. Within how many banking days must Bhavani Bank decide on the documents, and can it refuse payment for damp yarn?
(pause 8 seconds)
N097: Bhavani Bank has a maximum of five banking days after presentation to examine the documents, and no, it cannot refuse payment for damp yarn. Do not mix up physical quality with documentary compliance: under UCP six hundred, banks deal only in papers, not goods.
N098: Question four: on the maturity date of one thirty-lakh-rupee LC, Karthikeyan has no balance in his account, so Bhavani Bank pays the supplier's bank. Does that thirty lakh rupees stay off-balance-sheet as a non-fund limit, or what does it become?
(pause 6 seconds)
N099: It devolves and immediately becomes a fund-based advance, governed by all fund-based prudential and asset classification norms. Some assume it stays non-fund until the quarterly review, which is wrong — conversion is instant upon payment.
N100: Question five: Karthikeyan's cousin runs a separate firm that has a Cash Credit account with another bank and no funded limit at Bhavani Bank. He asks Thenmozhi for a ten-lakh-rupee Bank Guarantee without a No Objection Certificate and without full financial collateral. May Thenmozhi issue it?
(pause 8 seconds)
N101: No. Under the Reserve Bank's Non-Fund Based Directions, a bank normally issues non-fund limits only to its own funded borrowers, and this cousin meets none of the exemptions such as an NOC from his funding bank or full eligible financial collateral. Saying yes simply because his relative is a good customer would breach the rule.

**Closing Recall & Homework**
N102: Before we close, try naming four things from memory: the two narrow court exceptions that can stop an invoked bank guarantee, what a Red Clause LC actually means, the maximum banking days to examine LC documents under UCP six hundred, and what happens to a non-fund limit on devolvement.
(pause 22 seconds)
N103: Let us check them together: fraud and irretrievable harm are the two court exceptions; a Red Clause LC means a pre-shipment cash advance; UCP six hundred gives a maximum of five banking days; and devolvement converts a non-fund facility immediately into a fund-based advance.
[MIND MAP ON SCREEN: centre "Bank Guarantees and LCs" · "Bank Guarantee Types: Financial: 100% CCF, advance payment included; Performance and bid bond: 50% CCF (trap); Deferred Payment Guarantee appraised like term loan; Irrevocable, unconditional, stop only for fraud, harm" · "RBI Guarantee Safeguards: Issue only to funded borrowers unless exempt; No bond guarantees, Partial Credit Enhancement 50%; Claim period minimum 1 year under Contract; Broker client 50%/25%, proprietary 100%/50% cash" · "Letter of Credit Parties: UCP 600: deal only in documents (trap); Applicant, Issuing, Advising, Beneficiary, Confirming, Negotiating; Examine documents within 5 banking days maximum; Present within 21 days, SWIFT MT 700" · "LC Types and Trade: Red = pre-shipment cash, Green adds godown; Incoterms: E, F, C, D, 4 sea; Without recourse: buyer bank bears issuing default; Buyer credit: 1 year raw, 3 capital" · "LC Limit and EOQ: Monthly LC purchases times lead plus usance; Use only LC share, exclude cash purchases; EOQ: root of 2x demand x order/cost; Short trade LC carries 20% CCF" · "Devolvement and Co-Acceptance: Devolvement instantly becomes a fund-based loan; Co-accept only genuine trade bills with stock; Never co-accept accommodation or other-bank bills; No LOU or LOC for buyer credit"]
N104: Next time you see a Bank Guarantee or Letter of Credit register at your branch, glance at the expiry date and the margin held — you will spot the real risk at a glance.
N105: Carry one question with you to our next class: working capital finances day-to-day inventory and receivables, so think about what changes when a borrower asks for a term loan for a machine.
N106: Fold that non-fund-to-fund boundary into your credit notebook, and we will look at Sarang Pumps' new winding machine together in the next class.
