from q1 import q,Q
from src import *
P=2
# ---- A-FXNUM (8) ----
q(["A1.7"],"calculate","A customer wants to know how many rupees one Swiss franc costs. The bank's dealer has only USD/INR 88.20 and USD/CHF 0.8000. Using the chain rule, CHF/INR is:",
 ["70.56","88.20","110.25","111.00","0.0091"],
 "C","Chain rule: ? INR = 1 CHF; 0.80 CHF = 1 USD; 1 USD = 88.20 INR, so 1 CHF = 88.20/0.80.","Cross-rate (chain rule) arithmetic; "+FEDAI+" Rule 5.7",
 work="1 CHF = (1/0.80) USD = 1.25 USD = 1.25 x 88.20 = 110.25. Keys: 88.2 / 0.8 =. Check: 110.25 x 0.80 = 88.20.",num=True,cluster="A-FXNUM",part=P)
q(["A1.7","A5.3"],"calculate","An exporter presents a USD sight bill (not under LC) for purchase. Inter-bank spot USD/INR bid is 88.4200; the forward premium to be added for the transit period is 0.1200; the bank's margin is 0.125%; rates are rounded to the nearest 0.0025. The bill buying rate is:",
 ["88.3100","88.4275","88.4300","88.5400","88.6505"],
 "C","Bill buying = (inter-bank bid + transit-period premium) less margin: (88.42 + 0.12) x (1 - 0.00125) = 88.429325 -> 88.4300.",FEDAI+" Rules 2.1(a), 2.3(b), 5.8",
 work="88.42 + 0.12 = 88.54; 88.54 x 0.125% = 0.110675; 88.54 - 0.110675 = 88.429325; nearest 0.0025 = 88.4300. Keys: 88.54 x 0.125 % = 0.110675; 88.54 - 0.110675 =. Check: 88.54 x 0.99875 = 88.429325.",num=True,cluster="A-FXNUM",part=P)
q(["A1.7","A4.6"],"calculate","The USD 40,000 sight export bill purchased at Rs 88.30 (rupee advance Rs 35,32,000) is not paid. On the crystallisation date fixed by the bank's policy, its TT buying rate is Rs 88.70 and TT selling rate is Rs 88.90. The crystallised rupee liability (before interest and charges) and the exchange loss borne by the exporter are:",
 ["Rs 35,48,000 and Rs 16,000","Rs 35,56,000 and Rs 24,000","Rs 35,32,000 and nil","Rs 35,56,000 and Rs 8,000","Rs 35,40,000 and Rs 8,000"],
 "B","Rule 2.1(b)(iii): crystallise at TT selling rate; liability = 40,000 x 88.90; loss vs original advance = 3,556,000 - 3,532,000.",FEDAI+" Rule 2.1(b)",
 work="40,000 x 88.90 = 35,56,000; 35,56,000 - 35,32,000 = 24,000. Keys: 40000 x 88.9 =; - 3532000 =.",num=True,cluster="A-FXNUM",part=P,trap="Option A uses the TT buying rate.")
q(["A1.7","A1.6"],"calculate","An exporter had booked a forward sale (bank's purchase contract) of USD 100,000 at Rs 88.75. On the maturity date he asks the bank to cancel it as the order fell through. The bank's TT buying rate is Rs 88.80 and TT selling rate Rs 89.10. The amount payable by / to the exporter is:",
 ["Exporter pays Rs 5,000","Exporter receives Rs 5,000","Exporter pays Rs 35,000","Exporter receives Rs 35,000","Exporter pays Rs 30,000"],
 "C","Purchase contract cancelled at TT selling (Rule 6.4(ii)(a)): bank sells back at 89.10 against contract 88.75; customer pays the difference.",FEDAI+" Rule 6.4",
 work="(89.10 - 88.75) x 100,000 = 0.35 x 100,000 = Rs 35,000 payable by exporter. Keys: 89.1 - 88.75 = 0.35; x 100000 =.",num=True,cluster="A-FXNUM",part=P,trap="Option A wrongly uses the TT buying rate.")
q(["A1.7","A1.6"],"calculate","An exporter with a forward purchase contract for USD 50,000 at Rs 88.60 maturing on 30 September delivers the bill on 31 August. To match, the bank does a swap: sells USD for August value at the inter-bank bid of Rs 88.40 and buys USD for September value at the inter-bank offer of Rs 88.67. The swap cost to be recovered from the exporter (ignoring interest on outlay) is:",
 ["Rs 3,500","Rs 10,000","Rs 13,500","Rs 3,500 payable to the exporter","Rs 23,500"],
 "C","Rule 6.2/6.5: on early delivery the bank recovers the swap difference = (88.67 - 88.40) x 50,000. Interest on outlay (88.60 - 88.40 = 0.20 x 50,000 = Rs 10,000) is recovered separately under Rule 6.6.",FEDAI+" Rules 6.2, 6.5, 6.6",
 work="Swap difference = 0.27 x 50,000 = Rs 13,500. Keys: 88.67 - 88.4 = 0.27; x 50000 =.",num=True,cluster="A-FXNUM",part=P,trap="Option B is the funds outlay on which interest is charged, not the swap cost.")
q(["A1.6"],"apply","A forward sale contract (importer buys USD) matures and the importer gives no instructions. The bank cancels it two working days after maturity, and the cancellation produces an exchange gain in the customer's favour. Under FEDAI Rules:",
 ["the gain must be paid to the customer","the customer is not entitled to the gain since cancellation was due to his default, but he must pay any loss (the bank may pass the gain only if the delay was beyond his control, recorded with justification)","the gain is shared 50:50","the gain goes to FEDAI","the contract is automatically extended"],
 "B","Rule 6.4(iv): matured contracts not taken up are cancelled within three working days; customer not entitled to gain, liable for loss, with the stated exception.",FEDAI+" Rule 6.4(iv)",cluster="A-FXNUM",part=P)
q(["A5.11","A1.6"],"purpose","What is the main purpose of crystallising an unpaid export bill into a rupee liability?",
 ["To pass the exchange risk on the unpaid foreign currency bill back to the exporter and stop the bank carrying an open foreign currency position","To claim from ECGC automatically","To convert the bill into a collection bill","To reduce the exporter's interest cost","To close the EDPMS entry"],
 "A","Crystallisation converts the FCY liability into a rupee liability at TT selling rate (Rule 2.1(b)), fixing the exporter's rupee debt; realisation later is converted at TT buying.",FEDAI+" Rule 2.1(b)-(c)",cluster="A-FXNUM",part=P)
q(["A1.2"],"compare","In which case will the forward premium/discount be closest to the interest-rate differential between two currencies?",
 ["When both currencies are freely convertible with no capital controls, so arbitrage is free","When one currency is non-convertible","When the central bank fixes the forward rate","When forward contracts are allowed only against proven underlying","When interest rates are administered"],
 "A","Covered interest parity holds when capital moves freely and arbitrage is possible; restrictions on convertibility allow deviations.","Covered interest parity: BIS Quarterly Review Sep 2016: https://www.bis.org/publ/qtrpdf/r_qt1609e.htm",cluster="A-FXNUM",part=P)
# ---- A-LC (5) ----
q(["A4.4"],"calculate","Documents under an LC are presented to the nominated bank on Monday, 8 February 2027. Saturdays and Sundays are non-banking days and there are no holidays. Under UCP 600 Art. 14(b), the last day by which the bank must determine compliance is:",
 ["Friday, 12 February 2027","Saturday, 13 February 2027","Monday, 15 February 2027","Tuesday, 16 February 2027","Monday, 8 March 2027"],
 "C","Art. 14(b): a maximum of five banking days following the day of presentation.",UCP+" Art. 14(b)",
 work="Banking days after Mon 8 Feb: Tue 9 (1), Wed 10 (2), Thu 11 (3), Fri 12 (4), Mon 15 (5). Last day Mon 15 Feb 2027.",num=True,cluster="A-LC",part=P)
q(["A4.2"],"define","An LC is silent on whether it is revocable or irrevocable and is subject to UCP 600. It is:",
 ["revocable","irrevocable","revocable until advised","irrevocable only if confirmed","void for uncertainty"],
 "B","Art. 3: a credit is irrevocable even if there is no indication to that effect.",UCP+" Art. 3",cluster="A-LC",part=P,trap="Under UCP 500 a credit had to state revocable/irrevocable; UCP 600 dropped revocable credits.")
q(["A4.4","A4.11"],"calculate","An LC for CIF value of USD 80,000 calls for an insurance policy but does not state the amount of cover. The minimum insurance cover acceptable under UCP 600 is:",
 ["USD 80,000","USD 84,000","USD 88,000","USD 96,000","USD 100,000"],
 "C","Art. 28(f)(ii): if the credit is silent, cover must be at least 110% of the CIF or CIP value.",UCP+" Art. 28(f)(ii)",
 work="80,000 x 110% = 88,000. Keys: 80000 x 1.1 =.",num=True,cluster="A-LC",part=P)
q(["A4.9"],"define","Bank-to-bank reimbursements under documentary credits are governed by which ICC rules, if incorporated in the reimbursement authorisation?",
 ["URC 522","URDG 758","URR 725","ISP98","eUCP 2.1"],
 "C","URR 725 governs bank-to-bank reimbursements; URC 522 governs collections; URDG 758 demand guarantees; ISP98 standbys.",URR,cluster="A-LC",part=P)
q(["A4.11"],"apply","An Indian exporter sells to a buyer in Kenya on terms where the exporter must deliver the goods unloaded at the buyer's warehouse in Nairobi, with the buyer clearing import formalities and paying duties. The correct Incoterms 2020 rule is:",
 ["DAP","DPU","DDP","CIP","DAT"],
 "B","DPU: seller delivers when goods are unloaded at the named place of destination; buyer clears for import. DDP would make the seller pay import duty; DAP delivers ready for unloading.",INCO,cluster="A-LC",part=P,trap="DAT no longer exists in Incoterms 2020.")
# ---- A-EXIMP (5) ----
q(["A5.3","A5.11"],"calculate","An exporter holds a confirmed export order of FOB USD 60,000. The bank's sanction allows packing credit at 90% of FOB value converted at Rs 88.00. The packing credit that can be released is:",
 ["Rs 52,80,000","Rs 47,52,000","Rs 42,24,000","Rs 48,40,000","Rs 5,28,000"],
 "B","Packing credit = FOB value in rupees less the stipulated margin (10%); period up to 360 days (para 235).",CF25+" paras 234-240 (margin is the bank's sanction term)",
 work="60,000 x 88 = 52,80,000; 90% = 47,52,000. Keys: 60000 x 88 = 5280000; x 90 % =.",num=True,cluster="A-EXIMP",part=P)
q(["A5.2"],"who/when","Which statement about a Diamond Dollar Account (DDA) is correct?",
 ["It is an interest-bearing term deposit in rupees","It is a non-interest-bearing USD current account for eligible diamond firms; accruals of a calendar month, after permitted uses, are converted into rupees by the last day of the succeeding month","Any jeweller can open it without FTP eligibility","Balances can be kept indefinitely in USD","It can be used for LRS remittances"],
 "B","DDA: eligible firms under FTP; credits of export proceeds/local USD sales/USD finance; payments for diamond purchases; non-interest-bearing current account; monthly accruals converted by end of next month.",DEPMD+" (para 3.4, DDA)",cluster="A-EXIMP",part=P)
q(["A5.10"],"compare","An Indian importer obtains 180 days' credit for its imports directly from the overseas seller of the goods. This is:",
 ["Buyer's credit","Supplier's credit","ECB","Packing credit","Forfaiting"],
 "B","Trade credit para 14: suppliers' credit is extended by the overseas supplier; buyers' credit by banks/FIs/foreign equity holders (including IFSC FIs).",TCMD+" para 14",cluster="A-EXIMP",part=P)
q(["A5.1"],"how much","Under the 2026 export-import regulations, in a merchanting trade transaction, the gap between the outward remittance to the overseas seller and the inward remittance from the overseas buyer must not exceed:",
 ["3 months","6 months","9 months","12 months","No limit"],
 "B","Reg 16(1)(a): the time between outward and inward remittances does not exceed six months; outward remittances go only to the overseas seller (16(1)(b)).",EXIM26+" Reg 16(1)",cluster="A-EXIMP",part=P,trap="Old rule trap: the 2015-era MTT rules had a nine-month completion limit.")
q(["A5.1","A5.5"],"apply","A resident individual freelancer exports software services and receives USD 18,000 (about Rs 15.9 lakh). Under the 2026 regulations as amended on 2 November 2026, his export declaration is:",
 ["required separately in SOFTEX form within 30 days","deemed submitted when he gives the AD the payment-receipt information, because he is a resident individual (no amount limit)","deemed submitted only if the remittance is up to Rs 10 lakh","not required because services are not exports","required only after 9 months"],
 "B","Reg 3(2)(a): for a resident individual exporter of services the EDF is deemed submitted on furnishing receipt information; for others only where the inward remittance is not more than Rs 10 lakh (3(2)(b)).",EXIM26+" Reg 3(2)",cluster="A-EXIMP",part=P,trap="Option C is the limit for non-individual service exporters.")
# ---- A-NRI (4) ----
q(["A3.5"],"compare","Which statement correctly contrasts NRE and NRO accounts?",
 ["Both are fully repatriable","NRE balances are freely repatriable; NRO is for bona fide rupee transactions in India, repatriable only for current income and up to USD 1 million per financial year","NRO can be opened only by NRIs; NRE by any non-resident","NRE accounts can hold foreign currency","Local rupee income such as rent can be credited to an NRE account"],
 "B","NRE: inward remittances, repatriable; NRO: any person resident outside India, bona fide rupee transactions, repatriation of current income and USD 1 million per FY.",DEPMD+" (paras 4, 6)",cluster="A-NRI",part=P)
q(["A3.5"],"apply","An NRI wants to open an NRE savings account jointly with his resident mother. Under FEMA this is:",
 ["not allowed","allowed on 'former or survivor' basis; during the NRI's lifetime the mother can operate it only as a power of attorney holder","allowed on 'either or survivor' basis with full operation by the mother","allowed only for FCNR(B)","allowed only if the mother becomes NRI"],
 "B","NRE para 4.3: joint with resident relative on 'former or survivor' basis; resident relative operates only as PoA holder during NRI's lifetime.",DEPMD+" para 4.3",cluster="A-NRI",part=P)
q(["A3.5","A3.6"],"define","A Special Non-Resident Rupee (SNRR) account may be opened by:",
 ["only NRIs, for 3 years","any person resident outside India, with an AD in India or its branch abroad (including in an IFSC), for permissible current and capital account transactions with residents and bona fide transactions in rupees","resident exporters only","only foreign central banks","only OCIs for property purchase"],
 "B","Deposit Regulations reg 5(4) (as amended 18 Jun 2026) and MD para 7.1: any person resident outside India may open an SNRR account; the 7-year limit was removed in January 2025.",DEPMD+" (reg 5(4); para 7.1)",cluster="A-NRI",part=P,trap="Old rule traps: 'business interest in India' requirement and the 7-year tenure limit.")
q(["A3.7"],"apply","An NRI's resident brother needs a business loan from a bank in India. The NRI offers his FCNR(B) deposit as security. Which statement is correct?",
 ["Not allowed; only the depositor can borrow","Allowed to the third party in India, subject to usual margin, provided there is no direct or indirect foreign exchange consideration for the NRI pledging his deposit","Allowed, and the loan can be remitted abroad","Allowed only up to Rs 1 crore","Allowed only for agricultural purposes"],
 "B","FCNR(B) follows NRE loan rules (para 5.3): loans to the depositor or a third party in India without limit, usual margin, no foreign exchange consideration to depositor; barred purposes apply.",DEPMD+" paras 4.8.1, 5.3",cluster="A-NRI",part=P,trap="Old figure trap: Rs 1 crore ceiling on loans against NRE/FCNR deposits no longer exists.")
# ---- A-LRS (4) ----
q(["A2.6"],"calculate","In FY 2026-27, Mr. Ravi has already remitted Rs 8 lakh as a gift to his son abroad. He now remits Rs 6 lakh for buying foreign shares. Both are from his own funds. TCS on the second remittance is:",
 ["Nil","Rs 12,000","Rs 30,000","Rs 80,000","Rs 1,20,000"],
 "D","TCS at 20% on LRS (other than education/medical) on the aggregate amount exceeding Rs 10 lakh in the year: cumulative 14 lakh, excess 4 lakh.",TCS26,
 work="Cumulative = 8 + 6 = 14 lakh; above threshold = 4 lakh; 20% x 4,00,000 = 80,000. Keys: 1400000 - 1000000 = 400000; x 20 % =.",num=True,cluster="A-LRS",part=P,trap="Option E taxes the whole Rs 6 lakh at 20%; old Rs 7 lakh threshold would also mislead.")
q(["A2.9"],"how much","A resident going on a business visit to Iraq may take foreign currency notes up to:",
 ["USD 3,000","USD 5,000","USD 10,000","USD 25,000","the entire entitlement"],
 "B","Iraq and Libya: up to USD 5,000 per visit in notes; Iran, Russia and other CIS: full entitlement; others USD 3,000.",ORF,cluster="A-LRS",part=P)
q(["A2.5"],"apply","A resident wants to send USD 300,000 for his father's surgery in the US in FY 2026-27. He has a hospital estimate for USD 300,000. The AD may:",
 ["release only USD 250,000","release the full amount on the basis of the estimate from the doctor/hospital, without RBI approval","release only after RBI approval","refuse, since medical remittances are capital account","release only USD 3,000 in notes"],
 "B","LRS MD: ADs may release up to USD 250,000 without estimate, and beyond that on the estimate from the doctor/hospital abroad under general permission.",LRSMD,cluster="A-LRS",part=P)
q(["A2.4","A2.7"],"apply","A husband, wife and their adult son jointly buy a flat in London; all three are co-owners. Each has unused LRS entitlement of USD 250,000 for the year. The maximum they may together remit under LRS for this purchase is:",
 ["USD 250,000","USD 500,000","USD 750,000","USD 1,000,000","Nothing; property purchase abroad is prohibited"],
 "C","Remittances can be clubbed for family members; for capital account items clubbing is allowed only where the members are co-owners.",LRSMD+" Part A para 4",
 work="3 co-owners x USD 250,000 = USD 750,000.",num=True,cluster="A-LRS",part=P)
# ---- A-IFSC (3) ----
q(["A9.4","A9.5"],"who/when","Who licenses and regulates an IFSC Banking Unit (IBU) of an Indian bank in GIFT City?",
 ["RBI","SEBI","IFSCA","Government of Gujarat","FEDAI"],
 "C","Since 2020 IFSCA licenses and regulates banking units in IFSCs under the IFSCA (Banking) Regulations, 2020.",IFSCBR,cluster="A-IFSC",part=P,trap="Before IFSCA (2015-2020) RBI regulated IBUs.")
q(["A9.5","A9.6"],"exception","Which of the following is NOT true about IBUs?",
 ["Their liabilities other than deposits of individuals are exempt from CRR","They transact in specified foreign currencies (15 currencies listed by IFSCA)","Resident individuals may open foreign currency accounts with them for LRS-permitted purposes","They must keep SLR in Indian government securities like domestic branches","Deposits from individuals attract a Retail Deposit Reserve Ratio"],
 "D","IBUs are not required to maintain CRR or SLR; RDRR applies to individual deposits.",IFSCBR,cluster="A-IFSC",part=P)
q(["A9.3"],"compare","A foreign bank wants a subsidiary form of banking presence in GIFT IFSC rather than a branch. The subsidiary form and its minimum capital are:",
 ["IBU; USD 20 million","IFSC Banking Company (IBC); USD 50 million","Representative Office; USD 5 million","Global Administrative Office; USD 20 million","IBU; USD 50 million"],
 "B","IFSCA (Banking) Regulations: IBU = branch (minimum USD 20 million); IBC = subsidiary (minimum USD 50 million).",IFSCBR,cluster="A-IFSC",part=P)
# ---- A-ECB (2) ----
q(["A6.2","A8.5"],"exception","Under the 2026 ECB regulations, in which currency/currencies may an ECB be denominated?",
 ["Only US dollars","Only freely convertible foreign currencies","Foreign currency or Indian rupee","Only in currencies of FATF member countries","Only in INR"],
 "C","Sch. I para 3(1): ECB may be denominated in foreign currency or INR; conversion between them is allowed at the agreement-date rate or a rate not increasing the liability.",ECBREG+" Sch. I para 3",cluster="A-ECB",part=P)
q(["A8.5"],"compare","Which statement about depository receipts is correct?",
 ["ADRs are listed in India","GDRs are issued only in the US","ADRs are issued in the US market and GDRs in markets other than the US (e.g., Luxembourg/London), both against underlying shares of the issuer, under the Depository Receipts Scheme, 2014","IDRs are issued abroad by Indian companies","DRs are debt instruments"],
 "C","DR Scheme 2014 (MoF): DRs are foreign-currency instruments issued abroad by a foreign depository against underlying Indian securities; ADR (US), GDR (other markets).","Depository Receipts Scheme, 2014 (Ministry of Finance, 21 Oct 2014): https://dea.gov.in ; "+FIMD,cluster="A-ECB",part=P)
# ---- A-CORR (1) ----
q(["A3.2","A3.1"],"define","From the point of view of an Indian bank, a 'Loro' account is:",
 ["its own account with a foreign bank","a foreign bank's account with it","an account of a third bank with another bank, referred to by the Indian bank (\"their account with you\")","an account of an NRI","an RBI account"],
 "C","Nostro = ours with you; Vostro = yours with us; Loro = theirs (a third bank's account) with you/another bank.","Correspondent banking terminology; "+FEDAI+" Rule 4.6 (Vostro transfers)",cluster="A-CORR",part=P,unver=True)
# ---- A-EXIM (1) ----
q(["A8.1"],"apply","An Indian company is executing a project in an African country financed by an Indian Government-supported line of credit extended to that country's government. Which institution typically extends such lines of credit?",
 ["ECGC","EXIM Bank of India","NABARD","SIDBI","FEDAI"],
 "B","EXIM Bank extends Government of India-supported lines of credit to overseas governments/institutions (business under s. 10 of the EXIM Bank Act).",EXIMACT+" s. 10 ; Government of India IDEAS guidelines (MEA/DEA)",cluster="A-EXIM",part=P)
# ---- A-ECGC (1) ----
q(["A7.2"],"define","Country risk, in the sense used for bank provisioning and ECGC classification, is best described as:",
 ["the risk of the exporter's insolvency","the risk that a borrower or counterparty in a country cannot or will not pay because of economic, political or social conditions in that country, including transfer risk","the risk of exchange rate movement only","operational risk of the bank's branch abroad","market risk on foreign shares"],
 "B","RBI's country risk framework covers transfer, sovereign and other country-specific risks; ECGC grades countries A1 to D.",CRM+" Chapter VI ; "+IRACP+" para 113",cluster="A-ECGC",part=P)
# ---- A-DEALROOM (1) ----
q(["A1.4","A1.6"],"how much","Under RBI's direction of 27 March 2026, AD Category-I banks must keep their net open position involving the rupee (NOP-INR) in the onshore deliverable market at the end of each business day within:",
 ["USD 5 million","USD 25 million","USD 100 million","USD 250 million","the board-approved NOOP only, no separate cap"],
 "C","A.P. (DIR Series) Circular No. 24 of 27 Mar 2026: NOP-INR within USD 100 million at the end of each business day, compliance by 10 Apr 2026.",RMIBD,cluster="A-DEALROOM",part=P)
# ---- A-TECH (1) ----
q(["A10.6","A10.1"],"define","Which feature of a blockchain (distributed ledger) is most useful in trade finance to reduce document fraud such as double financing of the same invoice?",
 ["Centralised database controlled by one bank","An immutable, shared record that all permissioned parties can see, so the same document cannot be presented twice unnoticed","Paper-based backup","Anonymous cash payments","Higher interest rates"],
 "B","Shared, tamper-evident ledgers give one version of truth across banks, reducing duplicate financing.",FINTECHWG,cluster="A-TECH",part=P)
