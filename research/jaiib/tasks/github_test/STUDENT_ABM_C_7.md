# STUDENT_ABM_C_7: the whole subject as a student · C11 to C12

Save your answer as `research/jaiib/tasks/github_test/answers/STUDENT_ABM_C_7.md` on your own branch (`gemini/listen-1` or `gemini/listen-2`). First line: `Listener: Gemini <number> · Model: <model>`.
**This is part 7 of 14 of Module C. Do the parts in order.** First read your own answers to the earlier parts of this module on your branch, so that you hear what comes again.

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

### Class C11: Four Ways to Size the Limit: Turnover, MPBF, Cash Budget, and Drawing Power

**Warm-up**
N001: At Bhima Bank's Kolhapur branch, the morning bell has barely rung when Tejal from Sarang Pumps sets two folders on Omkar's desk and asks a blunt question: last time we found our operating cycle needs cash for sixty days, so how much bank limit will you actually sanction?
N002: That was our exact homework question from the previous class: once a branch knows how much working capital a business needs, how do banks work out the Maximum Permissible Bank Finance, MPBF for short, using the Turnover, Tandon, and Cash Budget methods?
N003: The short answer is that banks never fund a business's entire working capital out of depositor money. Every method splits the need between the borrower's own long-term stake and the bank's credit limit, and then checks the monthly stock statement before letting a single rupee leave the counter.
N004: Sit with Omkar for this one, and take out your basic calculator. Today we turn a borrower's sales plan, balance sheet, and monthly stock sheet into an exact rupee limit you can defend before any sanctioning committee.
N005: By the time we wrap up, you will compute working capital limits under the Nayak Turnover method, compare Tandon Method One and Method Two on the same balance sheet, calculate monthly Drawing Power without tripping over unpaid creditors, and spot the peak deficit month in a seasonal Cash Budget.
[MIND MAP ON SCREEN: "Four Tools Today: 1. Nayak Turnover (MSE) → 2. Tandon MPBF I & II → 3. Drawing Power → 4. Cash Budget"]
N006: Branch Manager Vaishali walks over with three files from the Shiroli industrial area and says that one size never fits every borrower: a small foundry, a mid-sized pump maker, and a seasonal sugar mill each need a different yardstick.

**Chapter 1 · The Turnover Method for Small Units**
N007: Vaishali hands Omkar the thinnest file first: Kolhapur Foundry Works, a small casting supplier to Sarang Pumps that wants a fresh Cash Credit limit.
N008: Omkar asks why they should not build a full balance-sheet working capital gap sheet for this tiny workshop. Vaishali explains that a small workshop rarely keeps detailed monthly stock-holding schedules, so asking for corporate-grade projections only delays credit.
N009: Under RBI's guidelines for Micro and Small Enterprises, MSE for short, banks follow the Nayak Committee Turnover Method for fund-based working capital limits up to five crore rupees from the banking system.
N010: The logic behind the Nayak Committee numbers is remarkably simple: it assumes a typical small unit turns its working capital around four times a year, which means roughly ninety days of sales sit tied up in stock and receivables at any time.
N011: One fourth of a year is twenty-five per cent. So the Nayak method sets the unit's total working capital requirement at twenty-five per cent of its projected annual turnover.
N012: Now comes the split between the borrower and the bank. The borrower must bring at least five per cent of projected annual turnover from long-term sources as Net Working Capital, NWC for short, and the bank provides a minimum of twenty per cent of projected annual turnover.
N013: Let us pause and test that split on Kolhapur Foundry Works. The proprietor submits a projected annual turnover of four hundred lakh rupees, which is four crore rupees, backed by last year's sales and confirmed pump-casting orders.
N014: First, find the total working capital need: multiply four hundred by twenty-five per cent. Four hundred times twenty-five per cent gives one hundred lakh rupees.
N015: Second, find the minimum bank finance: multiply four hundred by twenty per cent. Four hundred times twenty per cent gives eighty lakh rupees.
N016: Third, find the borrower's required margin: multiply four hundred by five per cent, which gives twenty lakh rupees. Check the sum: eighty plus twenty equals one hundred lakh rupees.
N017: Careful here. Many candidates see twenty-five per cent in the Nayak formula and accidentally sanction twenty-five per cent of turnover as the bank loan.
N018: Keep this simple rule in mind: twenty-five is the whole pot; twenty from the bank, five from the owner.
N019: What if the small unit's owner already brings more than five per cent as actual Net Working Capital, say twenty-six lakh rupees? The need is one hundred lakh, so the bank fills the gap that is left: seventy-four lakh, not eighty. And if he has less than five per cent, he must bring the rest.
N020: Now check what happens when a small borrower receives a share of its sales through digital payments like Unified Payments Interface or bank transfers instead of cash.
N021: Twenty per cent is the Nayak floor, and RBI asked every commercial bank to follow the Nayak Committee norms. The Indian Banks' Association, IBA for short, and many banks' own policies go a step further to reward digital receipts.
N022: Under that IBA and bank-policy enhancement, on the digital portion of projected annual turnover, banks may assess working capital limits up to thirty per cent instead of twenty per cent, because digital credits leave a clean, verifiable cash trail in the borrower's bank account.
N023: Let us see the difference on Kolhapur Foundry Works' same four hundred lakh rupees of projected sales. Suppose two hundred fifty lakh rupees are non-digital sales and one hundred fifty lakh rupees are digital sales.
N024: On the non-digital portion of two hundred fifty lakh rupees, take twenty per cent: two hundred fifty times twenty per cent gives fifty lakh rupees.
N025: On the digital portion of one hundred fifty lakh rupees, take thirty per cent: one hundred fifty times thirty per cent gives forty-five lakh rupees.
N026: Add the two pieces together: fifty plus forty-five gives ninety-five lakh rupees, which is fifteen lakh rupees more than the plain eighty lakh rupees limit.
N027: Notice why that distinction matters in the exam hall: know the twenty per cent and five per cent Nayak split up to five crore rupees under RBI guidelines, and also know the thirty per cent digital-portion bank-policy figure when a question specifically asks about digital mode turnover.
N028: Your turn at the calculator. A small valve maker in Kolhapur projects annual sales of three hundred lakh rupees, all non-digital, and asks for a Cash Credit limit under the Nayak method. Work out the total working capital need, the minimum bank finance, and the borrower's margin.
(pause 15 seconds)
N029: Let us check your keys: three hundred times twenty-five per cent gives seventy-five lakh rupees of total working capital need.
N029a: Three hundred times twenty per cent gives sixty lakh rupees of minimum bank finance, and three hundred times five per cent gives fifteen lakh rupees of borrower margin. Check: sixty plus fifteen equals seventy-five lakh rupees.
N030: Now a small question before we leave the turnover method. Which current ratio is hidden in it? The current assets are twenty-five parts, and the bank's loan, a current liability, is twenty. Twenty-five divided by twenty is one point two five. So for the turnover method the exam papers quote a current ratio of one point two five, compared to the standard benchmark of one point three three that we will see next.

**Chapter 2 · Tandon Committee MPBF Methods One, Two, and Three**
N031: Vaishali now pushes Sarang Pumps' thick balance-sheet file across the desk. Its sales are two thousand lakh rupees, so twenty per cent would be four hundred lakh. But the turnover method assumes money stays away for ninety days, and Sarang Pumps gets it back in sixty. So Vaishali wants to see the real need in the balance sheet.
N032: Why did the Tandon Committee design a balance-sheet method in the first place? Because back in the nineteen seventies, large companies used to borrow short-term bank money to fund almost all their current assets, leaving banks exposed whenever sales slowed down.
N033: Every Tandon calculation starts with one single subtraction: Total Current Assets, TCA for short, minus Other Current Liabilities, OCL for short.
N034: Be careful what goes into Other Current Liabilities. It includes trade creditors, unpaid wages, tax provisions, loan instalments due within the year, and other short-term liabilities other than bank working capital borrowing. Never subtract the bank's own Cash Credit limit inside OCL, because bank finance is the very number we are trying to find.
N035: The result of TCA minus OCL is called the Working Capital Gap, WCG for short. It is the exact pile of current assets left unfunded after suppliers and other non-bank short-term creditors have played their part.
N036: Now watch how Tandon Method One and Tandon Method Two divide that single Working Capital Gap differently. We will run both methods on Sarang Pumps' identical projected numbers so you can see every rupee move.
N037: From Sarang Pumps' verified balance-sheet figures, projected Total Current Assets stand at four hundred lakh rupees, and Other Current Liabilities excluding bank borrowing stand at one hundred twenty lakh rupees.
N038: Step one is identical for both methods: subtract one hundred twenty from four hundred. Four hundred minus one hundred twenty gives a Working Capital Gap of two hundred eighty lakh rupees.
N039: Let us work through Tandon Method One first. Under Method One, the borrower must bring at least twenty-five per cent of the Working Capital Gap from long-term funds as Net Working Capital, and the bank funds the remaining seventy-five per cent of the gap.
N040: Press the keys for Sarang Pumps under Method One: two hundred eighty times twenty-five per cent gives seventy lakh rupees of minimum Net Working Capital.
N041: Subtract seventy from two hundred eighty: two hundred eighty minus seventy gives a Maximum Permissible Bank Finance of two hundred ten lakh rupees. Quick double-check: two hundred eighty times seventy-five per cent also gives two hundred ten lakh rupees.
N042: Check the resulting Current Ratio under Method One: Total Current Assets are four hundred lakh rupees, and total current liabilities are OCL of one hundred twenty plus bank finance of two hundred ten, which equals three hundred thirty lakh rupees. Four hundred divided by three hundred thirty gives one point two one, safely above Method One's floor of one point one seven.
N043: Now let us apply Tandon Method Two to the very same four hundred lakh rupees of Total Current Assets and one hundred twenty lakh rupees of OCL.
N044: Under Tandon Method Two, the Chore Committee's standard rule for larger corporate borrowers, the borrower must bring at least twenty-five per cent of Total Current Assets from long-term funds, not twenty-five per cent of the gap.
N045: Press the keys for Sarang Pumps under Method Two: take twenty-five per cent of four hundred lakh rupees. Four hundred times twenty-five per cent gives one hundred lakh rupees of minimum Net Working Capital.
N046: Now subtract that one hundred lakh rupees from the Working Capital Gap of two hundred eighty lakh rupees: two hundred eighty minus one hundred gives a Maximum Permissible Bank Finance of one hundred eighty lakh rupees. Shortcut check: seventy-five per cent of four hundred is three hundred, minus one hundred twenty OCL also gives one hundred eighty lakh rupees.
N047: Compare the two answers side by side: Method One gave two hundred ten lakh rupees, while Method Two gave one hundred eighty lakh rupees — thirty lakh rupees less. In short: Method One takes the owner's twenty-five per cent on the gap. Method Two takes it on all the current assets.
N048: And check the Current Ratio under Method Two: Total Current Assets are four hundred lakh rupees, divided by OCL of one hundred twenty plus MPBF of one hundred eighty, which is three hundred lakh rupees. Four hundred divided by three hundred equals one point three three — the one point three three every banker quotes.
N049: One quick reality check before we leave Sarang Pumps' balance sheet: suppose Tejal's actual Net Working Capital is only eighty lakh rupees, while Method Two asks for one hundred lakh rupees. Then Sarang Pumps has a Net Working Capital shortfall of twenty lakh rupees that the promoters must bring in from long-term funds.
N050: And what if the borrower is cash-rich and already holds actual Net Working Capital of one hundred ten lakh rupees, which is higher than the required one hundred lakh rupees? Then you always deduct the higher of required NWC or actual NWC from the Working Capital Gap: two hundred eighty minus one hundred ten leaves one hundred seventy lakh rupees of MPBF.
N051: One last conceptual line on Tandon Method Three, which shows up in multiple-choice questions: under Method Three, the borrower had to fund one hundred per cent of Core Current Assets — the permanent minimum stock a factory can never drop below — plus twenty-five per cent of the remaining current assets. RBI never implemented Method Three because it was too harsh on Indian industry.
N052: Let us check your calculator speed on Tandon Method One and Method Two side by side. A Kolhapur casting unit projects Total Current Assets of two hundred lakh rupees and Other Current Liabilities of sixty lakh rupees. Find the Working Capital Gap, MPBF under Method One, and MPBF under Method Two.
(pause 25 seconds)
N053: Walk through the keys step by step. First, two hundred minus sixty gives a Working Capital Gap of one hundred forty lakh rupees.
N054: Under Method One, twenty-five per cent of one hundred forty is thirty-five lakh rupees, so one hundred forty minus thirty-five gives an MPBF of one hundred five lakh rupees.
N055: Under Method Two, twenty-five per cent of Total Current Assets of two hundred is fifty lakh rupees, so one hundred forty minus fifty gives an MPBF of ninety lakh rupees.
N056: Check the resulting Current Ratio under Method Two: two hundred divided by sixty plus ninety, which is one hundred fifty, gives one point three three.

**Chapter 3 · Drawing Power and the Operative Limit**
N057: Fast forward two weeks at Bhima Bank Kolhapur. The sanctioning committee approves a Cash Credit limit of one hundred fifty lakh rupees for Sarang Pumps. Omkar asks Vaishali if Tejal can immediately withdraw the full one hundred fifty lakh rupees tomorrow morning.
N058: Vaishali shakes her head and calls in Field Officer Faizan, who has just returned from the Shiroli factory godown with Sarang Pumps' monthly stock and book-debt statement.
N059: Why can a borrower not draw the full sanctioned limit blindly every month? Because a Cash Credit limit is a revolving ceiling set once a year, whereas the actual security sitting in the godown — stock and receivables — rises and falls every single month.
N060: So every month, the credit officer calculates Drawing Power, DP for short, from two pools: paid stock and eligible debtors.
N061: Why do we say paid stock and not total stock? Imagine Sarang Pumps has one hundred forty lakh rupees of raw materials and finished pumps in its godown, but still owes suppliers forty lakh rupees for part of that very stock.
N062: If the bank lent against that unpaid forty lakh rupees of stock, the bank would be lending against goods already financed by trade creditors — double financing on the same iron and copper.
N063: The same caution applies to debtors. Suppose Sarang Pumps reports total book debts of one hundred ten lakh rupees, but Faizan's ageing sheet shows thirty lakh rupees of bills that are older than ninety days — past the allowed cover period in the sanction letter.
N064: Bills sitting unpaid past ninety days may be disputed or turning bad, so the bank strips them out before applying the debtor margin.
N065: Keep this simple rule for every Drawing Power table: unpaid stock belongs to the supplier, and overdue bills cannot be counted as safe security.
N066: Let us calculate Sarang Pumps' exact Drawing Power on your calculator. Total stock is one hundred forty lakh rupees, sundry creditors are forty lakh rupees, and the stock margin is twenty-five per cent.
N067: Step one: subtract creditors from stock. One hundred forty minus forty gives paid stock of one hundred lakh rupees.
N068: Step two: deduct the twenty-five per cent stock margin, which leaves seventy-five per cent as the advance value. One hundred times zero point seven five gives seventy-five lakh rupees.
N069: Step three: turn to debtors. Total debtors are one hundred ten lakh rupees, overdue bills beyond ninety days are thirty lakh rupees, and the debtor margin is forty per cent. Subtract thirty from one hundred ten to get eligible debtors of eighty lakh rupees.
N070: Step four: deduct the forty per cent debtor margin, leaving sixty per cent as the advance value. Eighty times zero point six zero gives forty-eight lakh rupees.
N071: Step five: add the two advance values together. Seventy-five plus forty-eight gives a total Drawing Power of one hundred twenty-three lakh rupees.
N072: Now comes the final gate that trips up rushed candidates. Sarang Pumps has a sanctioned Cash Credit limit of one hundred fifty lakh rupees, and this month's Drawing Power is one hundred twenty-three lakh rupees. How much can Tejal actually draw?
(pause 5 seconds)
N073: One hundred twenty-three lakh rupees — the lower of the two. And what if next month business booms, stock rises, and Drawing Power climbs to one hundred sixty-five lakh rupees? Still the lower of the two: Tejal stops at the sanctioned limit of one hundred fifty lakh rupees.
N074: One line for the counter: the limit is fixed once a year, the drawing power every month, and the account stops at the lower one.
N075: Your turn on Drawing Power, with a twist at the end. A Kolhapur fastener maker has a sanctioned limit of ninety lakh rupees. Its monthly statement shows stock of one hundred lakh rupees, sundry creditors of twenty lakh rupees with a twenty-five per cent stock margin, and total debtors of seventy lakh rupees of which ten lakh rupees are older than ninety days, with a forty per cent debtor margin. Find the Drawing Power and the operative limit.
(pause 40 seconds)
N076: Let us check each step. First, paid stock is one hundred minus twenty, which is eighty lakh rupees.
N077: Second, eighty times zero point seven five gives sixty lakh rupees of advance value on stock.
N078: Third, eligible debtors are seventy minus ten, which is sixty lakh rupees. Multiply sixty by zero point six zero to get thirty-six lakh rupees of advance value on debtors.
N079: Fourth, add sixty plus thirty-six to get a Drawing Power of ninety-six lakh rupees.
N080: Finally, compare Drawing Power of ninety-six lakh rupees with the sanctioned limit of ninety lakh rupees. Because the operative limit is always the lower of the two, the borrower can draw only ninety lakh rupees, not ninety-six lakh rupees.

**Chapter 4 · The Cash Budget Method for Seasonal Businesses**
N081: Vaishali now opens the third and final file on Omkar's desk: Panchganga Sugar Mills, right outside Kolhapur.
N082: Omkar looks puzzled and asks why they cannot just use Tandon Method Two on the mill's March balance sheet. Vaishali smiles and asks what a sugar mill's godown looks like in December versus August.
N083: A sugar mill crushes cane for four or five peak months, pays farmers upfront, piles up sugar bags, and then sells that sugar slowly over the rest of the year. A single March balance sheet snapshot either hides the December peak or overstates the August trough.
N084: That is why banks use the Cash Budget Method for seasonal industries like sugar and tea, as well as construction, contracting, and project-driven software firms. Instead of a static balance sheet, the borrower submits a month-by-month statement of projected cash receipts and cash payments.
N085: When payments are more than receipts, the month ends in a deficit and the borrower draws on the bank. If the next month is short too, the second drawing comes on top of the first. A month with a surplus pays the account back down.
N086: So we carry the balance from month to month. The highest point it reaches is the peak deficit, and from that peak the bank fixes the limit, after the margin its own policy asks for.
N087: Let us read Panchganga Sugar Mills' three-month crushing-season cash budget on the board. In November, receipts are forty lakh rupees and payments are ninety lakh rupees, leaving a deficit of fifty lakh rupees.
N088: In December, cane arrivals peak: receipts are fifty-five lakh rupees and payments jump to one hundred thirty-five lakh rupees. That month alone is short by eighty lakh rupees. Add the fifty still owed from November: one hundred thirty lakh rupees.
N089: In January, sugar dispatches pick up: receipts are one hundred ten lakh rupees and payments are ninety-five lakh rupees, a surplus of fifteen lakh rupees. It goes to the bank, and one hundred fifteen is still owed.
N090: So the peak is one hundred thirty lakh rupees, in December. Whoever looks at the worst single month says eighty, and the mill runs out of cash in the middle of the crushing season.
N091: Try one quick Cash Budget check yourself. A tea-processing unit submits its spring cash budget: in April, receipts are thirty lakh rupees and payments are seventy-five lakh rupees; in May, receipts are forty-five lakh rupees and payments are one hundred ten lakh rupees; in June, receipts are ninety lakh rupees and payments are eighty lakh rupees. The unit starts with no cash. Which month sets the peak need, and how much is it?
(pause 30 seconds)
N092: April is short by seventy-five minus thirty: forty-five lakh rupees.
N093: May alone is short by one hundred ten minus forty-five: sixty-five. On top of April's forty-five, that makes one hundred ten lakh rupees. June gives back ten, and one hundred is left.
N094: So the peak is in May: one hundred ten lakh rupees. If you said sixty-five, you forgot that April's forty-five is still not repaid.

**Chapter 5 · Fresh Five-Question Case Study**
N095: Now step away from Kolhapur and walk into a completely fresh branch for a five-question exam-style case study: Purna Bank's Akola branch.
N096: Branch Manager Archana hands Credit Officer Girish the renewal file of Vidarbha Agro Tools Private Limited, run by Mr. Kadu. Five questions wait on it.
N097: Here are Mr. Kadu's projected balance-sheet figures: Total Current Assets are three hundred lakh rupees, Other Current Liabilities excluding bank borrowing are eighty lakh rupees, and Existing Net Working Capital is sixty lakh rupees.
N098: Question one: what is the Working Capital Gap for Vidarbha Agro Tools?
(pause 7 seconds)
N099: Subtract eighty from three hundred: three hundred minus eighty equals two hundred twenty lakh rupees.
N100: Question two: compute the Maximum Permissible Bank Finance under Tandon Method One.
(pause 10 seconds)
N101: Twenty-five per cent of two hundred twenty is fifty-five lakh rupees. Subtract fifty-five from two hundred twenty, or multiply two hundred twenty by zero point seven five: you get one hundred sixty-five lakh rupees.
N102: Question three: compute the Maximum Permissible Bank Finance under Tandon Method Two, and check whether Mr. Kadu has a Net Working Capital shortfall.
(pause 20 seconds)
N103: Under Method Two, minimum Net Working Capital is twenty-five per cent of Total Current Assets: three hundred times twenty-five per cent equals seventy-five lakh rupees.
N104: Subtract seventy-five from the Working Capital Gap of two hundred twenty: two hundred twenty minus seventy-five gives an MPBF of one hundred forty-five lakh rupees. And because existing NWC is only sixty lakh rupees against the required seventy-five lakh rupees, Mr. Kadu must bring in fifteen lakh rupees of additional long-term funds.
N105: Now Girish opens Mr. Kadu's latest monthly stock statement against a sanctioned Cash Credit limit of one hundred forty lakh rupees. Total stock is one hundred sixty lakh rupees with sundry creditors of forty lakh rupees and a twenty-five per cent stock margin. Total debtors are ninety-five lakh rupees, of which fifteen lakh rupees are older than ninety days, with a forty per cent debtor margin.
N106: Question four: calculate the monthly Drawing Power for Vidarbha Agro Tools.
(pause 35 seconds)
N107: Paid stock is one hundred sixty minus forty, which is one hundred twenty lakh rupees. Multiply one hundred twenty by zero point seven five to get ninety lakh rupees.
N108: Eligible debtors are ninety-five minus fifteen, which is eighty lakh rupees. Multiply eighty by zero point six zero to get forty-eight lakh rupees. Add ninety plus forty-eight: Drawing Power is one hundred thirty-eight lakh rupees.
N109: Question five: what is the operative drawing limit in Vidarbha Agro Tools' Cash Credit account this month?
(pause 5 seconds)
N110: Always pick the lower of the two: between one hundred forty lakh rupees and one hundred thirty-eight lakh rupees, the operative limit is one hundred thirty-eight lakh rupees.

**Chapter 6 · Quick Exam Checks and Wrap-Up**
N111: Mr. Kadu's file is done. Three quick checks before we stop. First: which committee recommended making Tandon Method Two the standard lending method for larger working capital borrowers, with a minimum Current Ratio of one point three three?
(pause 5 seconds)
N112: The Chore Committee — remember Tandon designed the three methods, and Chore pushed Method Two into regular banking practice.
N113: Second rapid check: a sugar mill and a tea garden both approach your branch for working capital limits. Which assessment method fits them best?
(pause 5 seconds)
N114: The Cash Budget Method, because their cash inflows and outflows swing sharply across seasons.
N115: Third rapid check: under the Nayak Committee Turnover Method for Micro and Small Enterprises up to five crore rupees, what are the three percentages of projected annual turnover for total working capital, bank finance, and borrower margin?
(pause 7 seconds)
N116: Twenty-five per cent total working capital, twenty per cent minimum bank finance, and five per cent borrower margin.
[MIND MAP ON SCREEN: centre "Working Capital Assessment" · "Nayak Turnover Method: MSE limits up to Rs 5 crore; 25% need: 20% bank, 5% owner (trap); Digital turnover: up to 30% IBA policy; Turnover current ratio 1.25, ideal 1.33" · "Tandon Method One: Working Capital Gap = TCA minus OCL; Never put Cash Credit inside OCL; Owner brings 25% of Working Capital Gap; Bank funds 75% gap, ratio floor 1.17" · "Tandon Two and Three: Chore Committee standard: 25% of TCA; Deduct higher of required or actual NWC; Method Two minimum Current Ratio 1.33; Method Three: 100% core assets, never used" · "Drawing Power Monthly: Paid stock = total stock minus creditors; Strip out debtors overdue beyond 90 days; Apply stock and debtor margins to net; Draw lower of DP or limit (trap)" · "Cash Budget Method: For seasonal sugar, tea, construction, software; Monthly projected cash receipts minus payments; Limit set from cumulative peak deficit; Surplus months pay the bank account down"]
N117: Here is your homework puzzle before we meet again: what if the borrower is an information technology or software firm with zero raw material and zero factory stock? Which figures does the bank then look at? We will answer that right at the start of our next class.
(pause 2 seconds)
N118: Think about that software firm, and I will meet you back at Bhima Bank Kolhapur when a software founder walks in with laptops instead of a godown.

### Class C12: Software Firms, the Loan System, and Other Working Capital Questions

**Warm-up**
N001: At ten in the morning inside Bhima Bank's Kolhapur branch, field officer Faizan drops a blank stock inspection sheet onto Omkar's desk. He has just come back from visiting a software exporter called Panchganga SoftTech Private Limited, and he found no raw material, no warehouse, and no finished goods — only thirty engineers, rows of laptops, and unpaid overseas invoices.
N002: Omkar looks at the empty sheet and asks Branch Manager Vaishali how a bank can possibly give working capital when there is nothing to count in a godown. Step right into Kolhapur beside them, and welcome to our class on software finance, the Reserve Bank of India's Loan System, and other working capital rules.
N003: That blank sheet answers last time's question on how banks finance a software company with zero factory stock. Even without stock, a firm pays monthly salaries while clients pay invoices later, so banks assess it through the monthly cash budget or projected turnover.
N004: By the end of this class, you will be able to appraise an asset-light software firm, compute the mandatory loan share for a large corporate borrower, and check the core rules on undrawn cash credit and Commercial Paper.

**Financing a Software Firm**
N005: Stay at Omkar's desk with Panchganga SoftTech. Why did the usual stock-based working capital sheet come back blank? Because in a software business, the main input is not steel or cotton sitting in a shed — it is skilled engineers whose salaries leave the bank account on the first of every month.
N006: Prasad, the founder of Panchganga SoftTech, explains to Vaishali that his clients in Europe pay sixty to ninety days after each software milestone is delivered. Even without a single box of inventory, his company faces a real cash gap between paying salaries today and collecting foreign invoices two months later.
N007: Omkar asks Vaishali how the bank should fix the working capital limit when there are no stock norms to plug into a formula. Vaishali tells him that the Reserve Bank gave banks a special yardstick for software firms years ago. Today each bank fixes the method in its own Board policy, and most still work with that yardstick. So does the exam.
N008: A small software unit cannot easily prepare month-by-month forecasts, so for smaller limits the yardstick is simply a share of turnover. For software borrowers with working capital limits up to two crore rupees, the bank may assess the limit at twenty per cent of projected annual turnover.
N009: Let us try that on Panchganga SoftTech first. Suppose Prasad projects annual turnover of eight crore rupees and asks for a working capital limit under two crore rupees. On a basic calculator, press eight, multiply by twenty, then press the per cent key, and you get one point six zero crore rupees, or one hundred sixty lakh rupees.
N010: Check it a second way in lakhs: twenty per cent is one-fifth, so divide eight hundred lakh by five, and you again land on one hundred sixty lakh rupees. The promoter still brings a reasonable margin, and the bank may take a charge on receivables and any available collateral.
N011: Now what if the software company grows bigger and asks for a working capital limit above two crore rupees? A flat twenty per cent of sales can hide sharp month-by-month swings when big project payments arrive late. So above two crore rupees, banks assess working capital through the monthly cash budget method.
N012: Under the monthly cash budget method, the borrower maps expected monthly inflows from client milestones against monthly outflows like salaries, cloud servers, and rent. The bank funds the peak monthly cash deficit and monitors the account through quarterly cash-flow statements.
N013: Faizan raises a practical field concern before they close Prasad's file: if there is no factory stock to inspect, what risks can hurt a software borrower? Vaishali points to three everyday risks in software lending: high staff attrition when key engineers leave mid-project, client concentration on one or two foreign buyers, and milestone or intellectual property disputes that delay invoices.
N014: For export receivables from overseas clients, Vaishali adds that the bank can also protect itself with cover from the Export Credit Guarantee Corporation, ECGC for short, and offer concessional export credit rates where eligible.
N015: This topic has come up in past exams, so let us pause for a quick check at Omkar's desk. A software exporter with zero physical inventory needs a working capital limit of three crore rupees. Omkar suggests assessing it by taking twenty per cent of projected turnover. Which assessment method fits better above two crore rupees?
(pause 5 seconds)
N016: The monthly cash budget method. Up to two crore rupees, banks may use twenty per cent of projected turnover, but above two crore rupees, the monthly cash budget tracks the actual gap between monthly salaries and project collections.

**The Loan System for Delivery of Bank Credit**
N017: Just as Omkar closes Prasad's file, a much thicker folder lands on Vaishali's desk from the corporate banking team. It belongs to Warna Heavy Engineering Limited, a large industrial group with aggregate fund-based working capital limits of two hundred fifty crore rupees across the banking system.
N018: Warna's finance director has written a polite email asking to keep the entire limit in a flexible Cash Credit account, CC for short, so he can draw and repay any amount on any morning. Omkar thinks that sounds convenient for a good corporate client, and asks why the bank cannot simply say yes.
N019: Vaishali explains the reason before she quotes a single number. When a very large borrower keeps its entire limit in Cash Credit, it can pull out fifty or one hundred crore rupees in a single afternoon without warning. That sudden, unpredictable drawal hurts the bank's liquidity planning and weakens credit discipline at the borrower's end.
N020: To fix that problem, the Reserve Bank of India enforces the Loan System for Delivery of Bank Credit in its Credit Risk Management Directions for commercial banks. They came in two thousand twenty-five and were updated in October two thousand twenty-six. Let us call these the Credit Risk Directions for short.
N021: Here is the threshold rule. Past papers have asked it many times. The Loan System applies to borrowers having an aggregate fund-based working capital limit of one hundred fifty crore rupees and above from the banking system, excluding intra-day credit facilities.
N022: Careful here. This rule is not for every borrower in the branch. A small company like Sarang Pumps with twenty crore rupees in sales is completely outside it, and the old textbook threshold of ten crore rupees with an eighty per cent loan share is outdated.
N023: Now here is the split required for borrowers at or above one hundred fifty crore rupees. At least sixty per cent of the sanctioned fund-based working capital limit, including ad-hoc limits and temporary overdrafts, must be drawn as a loan component called Working Capital Loan, WCL for short, also commonly known as a Working Capital Demand Loan, WCDL for short.
N024: Only the remaining portion, at most forty per cent, may be used as a Cash Credit or Overdraft facility. Drawings up to that sixty per cent floor must come only from the loan component, never from Cash Credit.
N025: Omkar starts multiplying Warna's two hundred fifty crore rupees straight by sixty per cent, and Vaishali gently stops his hand. Why? Because before you split the limit into sixty and forty, the Credit Risk Directions require you to carve out two specific trade limits first.
N026: You must exclude export credit limits, both pre-shipment and post-shipment, and you must exclude bills limits for inland sales. Only the balance working capital limit left after those two exclusions is split into at least sixty per cent loan component and at most forty per cent Cash Credit.
N027: One short line holds this whole chapter: exclude export and inland bills first, then sixty loan, forty cash credit.
N028: Before we touch the calculator, let us check two quick rules from the Credit Risk Directions. First, the tenor of the loan component cannot be less than seven days.
N029: Banks may still split that loan component into tranches of different maturities, and allow repayment in instalments, bullet repayment, or rollover under standard asset-classification norms.
N030: Second, what if a large borrower banks with a consortium of four or five banks? Under the current Credit Risk Directions, the sixty-forty bifurcation must be maintained at the individual bank level in all cases, including consortium lending.
N031: Four special exposures stay outside this minimum loan component rule altogether: intra-day credit facilities, the Food Credit Consortium, Central Counterparties — the clearing houses that settle market trades — and credit facilities given by overseas branches of the bank.
N032: Now let us work Warna Heavy Engineering's exact sum together at Vaishali's desk. Warna's total fund-based working capital limit is two hundred fifty crore rupees, which includes thirty crore rupees of export credit and twenty crore rupees of inland bills limit.
N033: Step one: subtract the two excluded limits first. On a basic calculator, press two hundred fifty, minus thirty, minus twenty, equals, and you get two hundred crore rupees as the eligible working capital limit.
N034: Step two: find the sixty per cent minimum loan component. Press two hundred, multiply by sixty, then press the per cent key, and you get one hundred twenty crore rupees.
N035: Step three: find the maximum Cash Credit allowed by subtracting one hundred twenty from two hundred, which gives eighty crore rupees. Let us verify that a second way: press two hundred, multiply by forty, then press the per cent key, which also gives eighty crore rupees, and one hundred twenty plus eighty equals two hundred.
N036: Now it is your turn at the desk. Suppose another corporate borrower has two hundred crore rupees of aggregate fund-based working capital limits, including twenty crore rupees of inland bills limit and no export credit. Using your basic calculator, find the minimum Working Capital Loan required.
(pause 10 seconds)
N037: Let us check your answer. First subtract twenty crore rupees of inland bills from two hundred crore rupees, leaving one hundred eighty crore rupees. Multiply one hundred eighty by sixty and press the per cent key, and you get one hundred eight crore rupees as the minimum Working Capital Loan.
N038: Verify it the second way: forty per cent of one hundred eighty crore rupees is seventy-two crore rupees for Cash Credit, and one hundred eighty minus seventy-two brings you right back to one hundred eight crore rupees.

**Packing Credit**
N038a: Our split is done. But we took export credit out first, and we never said what it is. Before the ship leaves, banks call it packing credit. The exporter has an order or a letter of credit from abroad, and he needs money now to make the goods. When the buyer's money comes in, it closes this loan first.
N038b: How long can it run? The bank decides, by the time he needs to make the goods and ship them. But if no export papers come within three hundred sixty days, it was never export credit, and he loses the cheaper rate from the first day.
N038c: An established exporter with a good track record gets it even before the order has come. This is a running account, and the oldest loan is closed first. And he can take it in foreign currency such as dollars too, which is called PCFC, or Packing Credit in Foreign Currency.
N038d: How big can the loan be? Only the goods count. Sea freight and insurance come off first, and then the bank keeps its margin. Try it. An exporter has an order for one hundred lakh, and that price includes ten lakh of sea freight and insurance. The bank keeps a margin of ten per cent. What is the packing credit?
(pause 15 seconds)
N038e: First take out the freight and the insurance, because they are not needed to make the goods. Ninety is left. Minus ten per cent of ninety, it is eighty-one lakh. And when the goods have gone, the export bill pays this loan back.

**Undrawn Cash Credit and Commercial Paper**
N039: Warna's finance director accepts the one hundred twenty crore rupee loan component, then asks Vaishali two sharp follow-up questions before signing. First he asks: if Warna leaves thirty crore rupees of its Cash Credit limit undrawn for months, does that unused line cost the bank anything?
N040: Omkar guesses that unused money is sitting safely inside the bank, so it should carry zero capital charge. Vaishali corrects him with the reason first: even an undrawn Cash Credit limit is a promise that a big borrower can draw at short notice, so the Reserve Bank requires banks to hold capital against that standby risk.
N041: Under the Reserve Bank of India Prudential Norms on Capital Adequacy Directions, two thousand twenty-five, for borrowers with aggregate fund-based working capital limits of one hundred fifty crore rupees and above, the bank must count twenty per cent of the undrawn Cash Credit or Overdraft as if it were already lent, and keep capital for it. That twenty per cent is called the Credit Conversion Factor, CCF for short.
N042: Many officers miss this in the exam: the twenty per cent Credit Conversion Factor applies whether the Cash Credit limit is unconditionally cancellable or not.
N043: To manage uneven drawals beyond capital cost, banks also use peak and non-peak seasonal limits, short ad-hoc limits for sudden spikes, and commitment charges on unutilised limits under their Board policy.
N044: Now comes the finance director's second question: Warna wants to raise cheap short-term working capital from the money market by issuing Commercial Paper, CP for short, and asks if our bank's investment in Warna's Commercial Paper counts toward the sixty per cent loan component.
N045: Vaishali nods yes. Under the Credit Risk Directions, investment by the bank in Commercial Paper issued by the borrower forms part of the loan component, provided that investment is sanctioned as part of the working capital limit.
N046: Since Commercial Paper comes up often in past exams, Vaishali pulls out the Reserve Bank of India Commercial Paper and Non-Convertible Debentures Directions, two thousand twenty-four, in force from April two thousand twenty-four. Let us call these the Commercial Paper Directions for short.
N047: First, what exactly is Commercial Paper? It is an unsecured money market instrument issued in the form of a promissory note, held in dematerialised form, and issued at a discount to face value, ordinarily to finance current assets and operating expenses.
N048: Second, how much must an investor put in? Commercial Paper is issued in a minimum denomination of five lakh rupees, and in multiples of five lakh rupees thereafter.
N048a: And who may issue Commercial Paper? Companies and finance companies can issue it without the old four-crore net worth rule, which is gone; today only other eligible bodies, like a co-operative society or a Limited Liability Partnership, need a net worth of one hundred crore rupees.
N049: Third, what are the shortest and longest maturities allowed? Under the Commercial Paper Directions, the tenor of a Commercial Paper shall not be less than seven days and shall not be more than one year.
N049a: Exam questions often include two hundred and seventy days among the options, but that is not in these Directions — one year is the true limit.
N050: Fourth, because Commercial Paper is completely unsecured, how does an investor know the company can repay? The Reserve Bank sets a strict quality floor: all fund-based facilities of the issuer from banks, financial institutions, and NBFCs must be classified as Standard, and the minimum credit rating from a SEBI-registered Credit Rating Agency must be A three.
N051: Four safeguards stand beside A three. A Scheduled Commercial Bank must act as the Issuing and Paying Agent, IPA for short. No one may underwrite the paper or co-accept it. It has no call or put option, so neither side can end it early. And there is no grace period on repayment.
N051a: Keep three last limits on Commercial Paper ready for the exam. First, all individuals together may take at most twenty-five per cent of an issue. Second, the deal must be settled within four working days. Third, the company can buy its paper back only after seven days, with the same offer to all investors.
N051b: And if the company fails to repay? Then the door is shut. It cannot issue any new paper until it has paid everything back, or until six months have passed. Listen well, the rule says whichever is earlier, not whichever is later.
N052: Keep this one-line hook for Commercial Paper: seven days to one year, five lakh steps, A three floor.
N053: Let us test that right away at Omkar's desk. A large corporate borrower wants to issue Commercial Paper for five days with a credit rating of A four. Which two rules of the Commercial Paper Directions does that proposal break?
(pause 7 seconds)
N054: It breaks the minimum tenor rule and the minimum credit rating rule. Commercial Paper must run for at least seven days, not five, and the lowest permitted credit rating is A three, not A four.

**Five-Mark Practice Case**
N055: Now let us leave Bhima Bank in Kolhapur and step into a fresh branch for a five-mark exam case. You are sitting beside credit officer Aarti and branch manager Milind at Indrayani Commercial Bank's Solapur branch.
N056: Their borrower, Vidyut Cables Limited, enjoys aggregate fund-based working capital limits of three hundred crore rupees across a consortium of three banks. Indrayani Commercial Bank's own share is one hundred crore rupees, which includes ten crore rupees of export credit and ten crore rupees of inland bills limit.
N057: Out of the remaining eighty crore rupees with Indrayani Commercial Bank, Vidyut Cables wants to keep fifty crore rupees in Cash Credit and thirty crore rupees in Working Capital Loan. Keep those key figures in mind — three hundred crore total, one hundred crore with Indrayani, and ten crore each for export credit and inland bills — as we walk through five questions.
N058: Question one: Aarti wonders whether the Reserve Bank's sixty per cent Loan System rule applies to Indrayani Commercial Bank's share, since Indrayani's own limit is only one hundred crore rupees, below one hundred fifty crore rupees. Does the rule apply to Indrayani Bank's share, and why?
(pause 12 seconds)
N059: Yes, it applies. The one hundred fifty crore rupee threshold is tested on the borrower's aggregate fund-based working capital limit from the entire banking system, which is three hundred crore rupees here, and under the Credit Risk Directions the sixty-forty split must be maintained at the individual bank level even in a consortium.
N060: The common slip is to treat Indrayani Bank as exempt because its own slice is one hundred crore rupees. Always check the banking system total first, then apply the split inside each bank's share.
N061: Question two: Indrayani Bank's share is one hundred crore rupees, including ten crore rupees of export credit and ten crore rupees of inland bills limit. What is the eligible base after exclusions, and what is the minimum Working Capital Loan required from Indrayani Bank?
(pause 15 seconds)
N062: Subtract ten and ten from one hundred to get an eligible base of eighty crore rupees. Multiply eighty by sixty and press the per cent key, and you get forty-eight crore rupees as the minimum Working Capital Loan.
N063: Check it the second way: forty per cent of eighty crore rupees is thirty-two crore rupees for Cash Credit, and forty-eight plus thirty-two equals eighty. Do not mix it up with sixty crore rupees, which is the wrong answer you get if you forget to remove export credit and inland bills before taking sixty per cent.
N064: Question three: Vidyut Cables asked for fifty crore rupees in Cash Credit out of that eighty crore rupee eligible base, while the maximum Cash Credit allowed is thirty-two crore rupees. By how many crore rupees must Vidyut Cables cut its Cash Credit request at Indrayani Bank?
(pause 7 seconds)
N065: Eighteen crore rupees. Subtract thirty-two from fifty, and check from the loan side: raising the loan from thirty to forty-eight crore rupees is the same eighteen crore shift. Many officers slip and answer ten crore by taking forty per cent of the full one hundred crore.
N066: Question four: Later in the year, Vidyut Cables leaves twenty crore rupees of its sanctioned Cash Credit limit undrawn at Indrayani Bank, and the sanction letter says the line is unconditionally cancellable. Under the Reserve Bank's twenty per cent Credit Conversion Factor, what credit equivalent amount is taken for capital adequacy?
(pause 7 seconds)
N067: Four crore rupees. On a basic calculator press twenty, multiply by twenty, press the per cent key, and you get four; check by dividing twenty by five, which also gives four.
N068: A common slip is answering zero because the line is unconditionally cancellable, forgetting that for borrowers at or above one hundred fifty crore rupees, twenty per cent applies either way.
N069: Question five: Vidyut Cables also plans a Commercial Paper issue of twelve lakh rupees for ninety days with an A two rating. Why will the Issuing and Paying Agent reject this proposal?
(pause 5 seconds)
N070: Because of the denomination. Commercial Paper must be in a minimum of five lakh rupees and multiples of five lakh, so twelve lakh is rejected. Watch out for blaming ninety days or A two — both pass easily.

**Past-Exam Style Quick Round**
N071: Let us finish our practice with five quick past-exam style questions on points our case and chapter checks did not touch. Question one: a small software startup projects annual turnover of five crore rupees and asks for a working capital limit under two crore rupees. Under the twenty per cent turnover yardstick, how much bank finance is assessed?
(pause 7 seconds)
N072: One crore rupees, or one hundred lakh rupees. Press five, multiply by twenty, press the per cent key, and you get one crore rupees; check by dividing five hundred lakh by five, which also gives one hundred lakh rupees.
N073: Question two: under the Reserve Bank's Loan System, what is the shortest permitted tenor for a Working Capital Loan?
(pause 6 seconds)
N074: Seven days.
N075: Question three, and this catches people who read old notes: a colleague tells you Commercial Paper can have a maximum maturity of two hundred seventy days. Is that right under the Reserve Bank's current directions, or what is the true maximum?
(pause 5 seconds)
N076: That is not right for India. Under the Reserve Bank's Commercial Paper Directions, the maximum maturity is one year — two hundred seventy days is the United States market rule, not India's.
N077: Question four: if a bank invests in Commercial Paper issued by its large working capital borrower as part of the sanctioned working capital limit, does that investment count toward the loan component or the Cash Credit component?
(pause 5 seconds)
N078: The loan component.
N079: Question five: is Commercial Paper a secured instrument, and can it carry a call or put option?
(pause 5 seconds)
N080: No to both. Commercial Paper is an unsecured promissory note, and call or put options are not permitted on it.

**Close**
N081: Pull three things up from your own memory with no sheet in front of you: how a larger software firm without stock is assessed, the threshold and loan share under the Reserve Bank's Loan System, and the maturity window and minimum rating of Commercial Paper.
[MIND MAP ON SCREEN: 3 blank memory boxes "Software > ₹2 cr" · "RBI Loan System" · "Commercial Paper"]
(pause 25 seconds)
N082: Check your three answers: above two crore rupees, software firms use the monthly cash budget; at or above one hundred fifty crore rupees, at least sixty per cent goes to the loan component after removing export credit and inland bills; and Commercial Paper runs seven days to one year with an A three floor.
[MIND MAP ON SCREEN: reveal all 3 boxes "Monthly Cash Budget" · "≥ ₹150 cr → ≥ 60% WCL (excl. export & inland bills)" · "CP: 7 days–1 yr · A3"]
[MIND MAP ON SCREEN: centre "Corporate Working Capital" · "Software Firm Finance: Up to Rs 2 crore: 20% turnover; Above Rs 2 crore: monthly cash budget; Risks: attrition, client concentration, IP disputes; ECGC cover and export credit rates" · "RBI Loan System: Banking system limit Rs 150 crore plus; Exclude export and inland bills first (trap); Minimum 60% loan, maximum 40% Cash Credit; Minimum tenor 7 days, per bank level" · "Packing Credit Basics: Pre-shipment loan closed by export bill; No papers in 360 days loses concession; Running account closes oldest loan, PCFC dollars; Deduct freight, insurance, then apply margin" · "Exemptions and Undrawn CC: Exempt: intra-day, Food Credit, CCPs, overseas branches; Undrawn CC: 20% Credit Conversion Factor (trap); Bank investment in CP counts as loan" · "Commercial Paper Rules: Unsecured promissory note, minimum Rs 5 lakh; Tenor 7 days to 1 year maximum; Standard accounts, minimum rating A3, bank IPA; No underwriting, options, grace, 25% individual cap" · "CP Issue and Default: LLP or society needs Rs 100 crore; Settle within 4 working days, buyback 7; Default bars new issue for 6 months"]
N083: Next time you review any corporate working capital sanction note at your desk, glance first at the total banking-system limit and check whether export credit and inland bills were taken out before computing the loan share.
N084: And here is one question to carry into our next class: instead of lending against open book debts inside a Cash Credit account, how do banks finance trade through bills and the Reserve Bank's Trade Receivables Discounting System, TReDS for short?
N085: We leave Kolhapur's corporate folder stamped and filed, and next time we open the trade bills register together.
