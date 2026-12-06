from q1 import q,Q
from src import *
# ---------------- A4 ----------------
q(["A4.1"],"define","Under UCP 600, a 'credit' is defined as any arrangement, however named or described, that is irrevocable and constitutes a definite undertaking of the issuing bank to:",
 ["pay the applicant on receipt of goods","honour a complying presentation","finance the importer's purchase","guarantee the quality of goods","negotiate drafts drawn on the applicant"],
 "B","UCP 600 Art. 2: credit means an irrevocable arrangement that is a definite undertaking of the issuing bank to honour a complying presentation.",UCP+" Art. 2")
q(["A4.2"],"define","A letter of credit that authorises the nominated bank to make an advance to the beneficiary BEFORE shipment, to buy raw materials, is called a:",
 ["Revolving credit","Back-to-back credit","Red clause credit","Transferable credit","Standby credit"],
 "C","A red clause credit carries a clause allowing pre-shipment advances to the beneficiary (green clause adds storage/warehousing).","No ICC rule text or RBI direction defines 'red clause'; the term is market practice (UCP 600 Art. 1 lets a credit carry such special terms). "+UCP+" Art. 1",unver=True)
q(["A4.2"],"apply","A transferable credit for USD 200,000 allows partial shipments. The first beneficiary asks the transferring bank to transfer it in part to two second beneficiaries. Under UCP 600 this is:",
 ["not allowed, a credit can be transferred to only one second beneficiary","allowed, because partial drawings/shipments are permitted; but a second beneficiary cannot transfer it again to a third party","allowed, and each second beneficiary may transfer it further","allowed only with the applicant's written consent to each further transfer","allowed only if the credit is confirmed"],
 "B","Art. 38(d): a credit may be transferred in part to more than one second beneficiary if partial drawings/shipments are allowed; a transferred credit cannot be transferred at the request of a second beneficiary to a subsequent beneficiary.",UCP+" Art. 38(d)")
q(["A4.3"],"who/when","An advising bank in India receives an authenticated LC and decides to advise it without adding its confirmation. By advising, it signifies that:",
 ["it undertakes to honour or negotiate","it has satisfied itself as to the apparent authenticity of the credit and the advice accurately reflects its terms","it guarantees the applicant's creditworthiness","it has checked that the goods are as per contract","it will reimburse the negotiating bank"],
 "B","Art. 9(a)-(b): an advising bank that is not a confirming bank advises without any undertaking to honour or negotiate; by advising it signifies apparent authenticity and accurate reflection of terms.",UCP+" Art. 9")
q(["A4.4"],"calculate","An LC expires on 31 March 2027 and requires presentation within the UCP 600 default period. The bill of lading shows shipment on 3 March 2027. The latest day for presentation is:",
 ["10 March 2027","24 March 2027","31 March 2027","2 April 2027","3 April 2027"],
 "B","Art. 14(c): presentation with original transport documents not later than 21 calendar days after the date of shipment, but never later than the expiry date.",UCP+" Art. 14(c)",
 work="3 March + 21 calendar days = 24 March 2027 (earlier than expiry 31 March).",num=True)
q(["A4.4"],"calculate","An LC is issued for 'about USD 200,000' covering 'about 10,000 metric tons' of wheat. Under UCP 600 the maximum amount the beneficiary may draw is:",
 ["USD 200,000","USD 205,000","USD 210,000","USD 220,000","USD 240,000"],
 "D","Art. 30(a): 'about' or 'approximately' before the amount/quantity allows a tolerance of 10% more or less.",UCP+" Art. 30(a)",
 work="200,000 x 110% = 220,000. Keys: 200000 x 10 % + (or 200000 x 1.1 =).",num=True,trap="Option B uses the 5% quantity tolerance of Art. 30(b), which applies only when 'about' is absent and goods are not in packing units.")
q(["A4.5"],"apply","Documents presented under an LC are complying. Before payment, the applicant writes to the issuing bank that the goods have arrived damaged and asks it not to pay. The issuing bank should:",
 ["refuse payment, since the applicant is its customer","pay only after a survey report on the goods","honour the complying presentation, because banks deal with documents and not with goods, and the credit is separate from the sale contract","return the documents to the presenting bank","pay only 90% and hold 10% as retention"],
 "C","Art. 4 (credit separate from the contract) and Art. 5 (banks deal with documents, not goods); Art. 7 obliges the issuing bank to honour a complying presentation. Only a court order (e.g., for fraud) could stop it.",UCP+" Arts. 4, 5, 7")
q(["A4.6"],"who/when","An import bill drawn under an LC opened by an Indian bank remains unpaid by the importer. Under FEDAI Rules, the bank will crystallise it:",
 ["on the 30th day after the due date, at TT selling rate, as fixed by FEDAI for all banks","as per the stated policy of the bank, at the hedge contract rate if one exists, otherwise at the prevailing bills selling rate","at the RBI reference rate on the due date","at TT buying rate on the date of crystallisation","only after RBI approval"],
 "B","Rule 3.3: unpaid import bills under LC are crystallised as per the bank's stated policy; Rule 3.1(b): rate as per hedge contract, else prevailing bills selling rate.",FEDAI+" Rules 3.1, 3.3",trap="A fixed crystallisation day set by FEDAI is the old rule; the 10th edition leaves the day to each bank's policy.")
q(["A4.7"],"apply","An Indian bank adds its confirmation to an LC issued by a bank in a country that later imposes a moratorium on external payments. The main risk the confirming bank has run is:",
 ["exchange risk of the exporter","the issuing bank's credit risk and the country (transfer) risk of the issuing bank's country","the applicant's documentary risk","the risk of the carrier's insolvency","the risk that the beneficiary ships short"],
 "B","By confirming, the bank takes an independent undertaking (Art. 8) and must pay even if the issuing bank cannot reimburse; its exposure is to the issuing bank and to its country.",UCP+" Art. 8 ; "+CRM+" (country exposure includes non-funded exposures such as confirmed LCs)")
q(["A4.8"],"who/when","Under ISP98, notice of dishonour of a presentation under a standby credit given within how many business days after presentation is deemed not unreasonable, and beyond how many is deemed unreasonable?",
 ["3 and 7","5 and 7","5 and 10","7 and 14","3 and 5"],
 "A","ISP98 Rule 5.01(a)(i): notice within three business days is deemed not unreasonable; beyond seven business days is deemed unreasonable.",ISP+" Rule 5.01")
q(["A4.9"],"who/when","Under URR 725, unless otherwise agreed, a reimbursing bank has how long to process a reimbursement claim?",
 ["One banking day","A maximum of three banking days following the day of receipt of the claim","Five banking days following the day of receipt of the claim","Seven calendar days","Until the issuing bank confirms the documents are complying"],
 "B","URR 725 Art. 11(a)(i): maximum of three banking days following the day of receipt of the reimbursement claim.",URR+" Art. 11")
q(["A4.9"],"exception","Under UCP 600 Art. 13 read with URR 725, which statement is correct?",
 ["The claiming bank must send the reimbursing bank a certificate of compliance with the credit","The reimbursing bank must examine the documents before paying","A claiming bank shall not be required to supply a certificate of compliance, and the issuing bank is not relieved of its obligation if the reimbursing bank does not pay on first demand","The reimbursing bank's charges are always for the beneficiary's account","The reimbursing bank undertakes to pay even without a reimbursement authorisation"],
 "C","Art. 13(b)(i) (no certificate of compliance) and 13(c) (issuing bank not relieved). Reimbursing bank's charges are for the issuing bank unless the credit says otherwise (13(b)(iii)).",UCP+" Art. 13 ; "+URR)
q(["A4.10"],"define","Which statement about ISBP is correct as at 31 December 2026?",
 ["ISBP 745 is the current edition and has never been revised","ISBP is a set of rules that overrides UCP 600 wherever they conflict","ISBP 821 (2023) is the current edition; it explains how UCP 600 practices are applied in examining documents and does not amend UCP 600","ISBP applies only to standby credits","ISBP applies only if the credit expressly incorporates it, otherwise UCP 600 Art. 14 has no meaning"],
 "C","ICC published ISBP 821 in 2023, replacing ISBP 745 (2013). ISBP records international standard banking practice under UCP 600; it does not change UCP 600.",ISBP,trap="Old figure trap: the IIBF syllabus still names ISBP 745.")
q(["A4.11"],"compare","Under Incoterms 2020, which rule requires the seller to obtain insurance cover complying with Institute Cargo Clauses (A) or similar, unless agreed otherwise?",
 ["CIF","CFR","CIP","DAP","FCA"],
 "C","Incoterms 2020: CIP seller must obtain cover per ICC (A); CIF keeps the minimum cover of ICC (C).",INCO+" (CIP A5/B5, CIF A5/B5)")
q(["A4.11"],"define","How many rules are there in Incoterms 2020, and which rule replaced DAT?",
 ["13 rules; DDU replaced DAT","11 rules; DPU replaced DAT","11 rules; DAP replaced DAT","12 rules; DPU replaced DAT","11 rules; DAT continues unchanged"],
 "B","Incoterms 2020 has 11 rules (7 any mode, 4 sea/inland waterway); DAT was renamed DPU (Delivered at Place Unloaded).",INCO,trap="Old figure trap: DAT belonged to Incoterms 2010; DDU to Incoterms 2000.")
q(["A4.12"],"apply","An LC expires on Sunday, 31 January 2027. Monday, 1 February 2027 was notified in advance as a bank holiday. The beneficiary presents complying documents to the nominated bank on Tuesday, 2 February 2027. Under UCP 600:",
 ["the credit had expired on 31 January, so the presentation is late","the expiry extends to the first following banking day, Tuesday 2 February 2027, so the presentation is in time","the expiry extends by 21 days","the presentation is valid only if the applicant waives the delay","the presentation is valid only if the bank was closed due to a flood"],
 "B","Art. 29(a): if the expiry date falls on a day the bank is closed for reasons other than those in Art. 36, the expiry is extended to the first following banking day. Art. 36 (force majeure) closures do NOT extend it.",UCP+" Arts. 29(a), 36",num=True,work="Expiry Sun 31 Jan (closed) -> Mon 1 Feb holiday (closed, not force majeure) -> first following banking day Tue 2 Feb 2027.")
