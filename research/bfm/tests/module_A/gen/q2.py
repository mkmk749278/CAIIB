from q1 import q,Q
from src import *
# ---------------- A2 ----------------
q(["A2.1"],"define","Under FEMA 1999, a 'current account transaction' is best described as a transaction other than a capital account transaction, and it includes:",
 ["acquisition of immovable property outside India by a resident","payments due in connection with foreign trade, short-term banking and credit facilities in the ordinary course of business","issue of a guarantee by a resident in favour of a non-resident","investment by a resident in a foreign security","loans by a resident to a non-resident"],
 "B","s. 2(j) lists trade payments, short-term banking/credit facilities, interest on loans, net income from investments, family maintenance remittances and travel/education/medical expenses as current account transactions.",FEMA_ACT+" s. 2(j) (current account) and s. 2(e) (capital account)")
q(["A2.2"],"apply","Mr. Raman, now resident in India, holds shares of a US company that he bought while he was working in the US as a non-resident. Under which provision may he continue to hold them without RBI approval?",
 ["Section 3 of FEMA","Section 5 of FEMA","Section 6(4) of FEMA","Section 10 of FEMA","Section 13 of FEMA"],
 "C","s. 6(4): a resident may hold, own, transfer or invest in foreign currency, foreign security or immovable property abroad if acquired when he was resident outside India or inherited from such a person.",FEMA_ACT+" s. 6(4)")
q(["A2.2"],"calculate","A resident contravenes FEMA in a transaction where the sum involved is Rs 40 lakh (quantifiable). The maximum penalty under section 13(1) is:",
 ["Rs 2 lakh","Rs 40 lakh","Rs 80 lakh","Rs 1.20 crore","Rs 2 crore"],
 "D","s. 13(1): up to thrice the sum involved where quantifiable, or up to Rs 2 lakh where not quantifiable; plus up to Rs 5,000 per day for continuing contravention.",FEMA_ACT+" s. 13(1)",
 work="3 x 40 lakh = Rs 120 lakh = Rs 1.20 crore. Keys: 40 x 3 =.",num=True)
q(["A2.3"],"exception","Which of the following remittances is NOT permitted under LRS?",
 ["Purchase of a residential flat in Dubai","Opening a foreign currency account with a bank abroad","Remittance to an overseas exchange towards margin or margin calls for trading","Gift to a relative studying abroad","Overseas portfolio investment in listed foreign shares"],
 "C","The LRS MD excludes remittances for margins or margin calls to overseas exchanges/counterparties; the other items are permitted current/capital uses.",LRSMD+" (Part A, para on prohibited items)")
q(["A2.4"],"who/when","Which of the following is TRUE of operating an LRS remittance?",
 ["PAN is required only if the remittance exceeds USD 25,000","The scheme is available to resident individuals including minors; for a minor, Form A2 is countersigned by the natural guardian","Banks may sanction a personal loan to fund the purchase of foreign shares under LRS","Partnership firms may use LRS up to USD 250,000","HUFs may use LRS for capital account transactions"],
 "B","LRS is open to all resident individuals including minors (guardian countersigns Form A2); PAN is mandatory for every remittance; no credit for capital account remittances; not available to firms, HUFs, trusts, corporates.",LRSMD+" Part A paras 3, 12, 15-16")
q(["A2.5"],"exception","Under the current account limits for individuals, which of the following purposes may get foreign exchange beyond USD 250,000 on the basis of an estimate, WITHOUT prior RBI approval?",
 ["Gift to a non-resident friend","Private visit abroad","Studies abroad, on the estimate from the foreign institution","Maintenance of close relatives abroad","Donation to a foreign charity"],
 "C","Medical treatment (doctor/hospital estimate) and studies abroad (institution's estimate) may exceed the LRS limit; other current items are within USD 250,000.",LRSMD+" ; "+CAT+" Schedule III")
q(["A2.6"],"calculate","In May 2027 (financial year 2027-28), Ms. Priya remits Rs 25 lakh from her own funds for her daughter's tuition abroad. She has made no other LRS remittance in the year and there is no education loan. The TCS collected by the bank is:",
 ["Nil","Rs 30,000","Rs 50,000","Rs 75,000","Rs 3,00,000"],
 "B","From 1 Apr 2026: LRS for education or medical treatment attracts TCS of 2% on the amount exceeding Rs 10 lakh in the year (nil if financed by an education loan from a financial institution).",TCS26,
 work="Taxable portion = 25 lakh - 10 lakh = 15 lakh; 2% of 15,00,000 = 30,000. Keys: 1500000 x 2 % =.",num=True,trap="Old figure traps: 5% (rate to 31 Mar 2026) gives Rs 75,000; the Rs 7 lakh threshold (to 31 Mar 2025) also gives wrong answers.")
q(["A2.6"],"calculate","Mr. Kumar buys an overseas tour package costing Rs 4,00,000 from a tour operator in December 2026. This is his first such purchase in the year. TCS payable is:",
 ["Nil, because it is below Rs 10 lakh","Rs 8,000","Rs 20,000","Rs 80,000","Rs 40,000"],
 "B","From 1 Apr 2026 TCS on an overseas tour programme package is a flat 2% on the whole amount, with no threshold.",TCS26,
 work="2% x 4,00,000 = 8,000. Keys: 400000 x 2 % =.",num=True,trap="Old rule trap: 5% up to Rs 10 lakh (FY 2025-26) gives Rs 20,000.")
q(["A2.7"],"apply","A resident individual wishes to lend Rs 20 lakh to his NRI brother under LRS. Which condition is correct?",
 ["The loan may carry interest at market rate","The loan must be credited to the brother's NRE account","The loan must be interest-free, have a minimum maturity of one year, be credited to the borrower's NRO account and not be remitted outside India","The loan can be used by the brother to buy agricultural land in India","The loan is outside the USD 250,000 limit"],
 "C","LRS permits rupee loans to NRI/PIO relatives: interest-free, minimum one year, by crossed cheque/electronic transfer to the NRO account, used in India, within the LRS limit.",LRSMD+" (loans to NRI/PIO close relatives)")
q(["A2.8"],"who/when","Under RBI's reporting framework for LRS, AD Category-I banks must upload the transaction-wise 'LRS daily return' on the CIMS portal:",
 ["monthly, by the 10th of the following month","on the next working day, with a 'nil' report if there are no transactions","quarterly, within 15 days of quarter end","annually, in the Annual Return on Foreign Liabilities and Assets","only when a single remittance exceeds USD 25,000"],
 "B","LRS daily return on CIMS on the next working day, including nil reports (from 26 Dec 2023); AD Cat-II and FFMCs report directly from 1 Jan 2026.",LRSREP)
q(["A2.9"],"how much","A resident traveller going to Thailand on a private visit wants foreign currency notes. The maximum he may draw in currency notes (rest by card/TC) per visit is:",
 ["USD 2,000","USD 3,000","USD 5,000","USD 10,000","The full USD 250,000"],
 "B","Travellers to countries other than Iraq, Libya, Iran, Russia and other CIS republics may take up to USD 3,000 per visit in notes/coins; Iraq/Libya USD 5,000; Iran/Russia/CIS full entitlement.",ORF)
q(["A2.9"],"apply","A customer buys foreign exchange worth Rs 62,000 for travel abroad and offers to pay in cash. The AD should:",
 ["accept cash, since the limit is Rs 1 lakh","accept cash up to Rs 50,000 and the balance by cheque","not accept cash; for sales of Rs 50,000 and above, the entire payment must be by crossed cheque/banker's cheque/DD/card or similar","accept cash if the customer gives PAN","accept cash because travel is a current account transaction"],
 "C","Cash may be accepted only for sales below Rs 50,000; at Rs 50,000 and above the whole payment must come through banking instruments or cards.",ORF)
