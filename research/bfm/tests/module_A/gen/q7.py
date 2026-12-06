from q1 import q,Q
from src import *
# ---------------- A7 ----------------
q(["A7.1"],"compare","Which of the following is a COMMERCIAL (buyer) risk, as distinct from a political risk, in an export transaction?",
 ["War in the buyer's country","New import restrictions imposed by the buyer's government","Delay in transfer of payment imposed by the buyer's country","Protracted default or insolvency of the buyer","Cancellation of the import licence by the buyer's government"],
 "D","ECGC classifies insolvency/protracted default/non-acceptance by the buyer as commercial risks; war, import restrictions, transfer delays as political risks.",ECGC_SCR)
q(["A7.2"],"calculate","A bank's total assets are Rs 50,000 crore. Its net funded exposure to Country X, classified B2 (moderate risk) by ECGC, is Rs 800 crore, of which Rs 300 crore has contractual maturity of less than 180 days. Using the lower provisioning permitted for short-term exposures (25% of the requirement), the country risk provision is:",
 ["Rs 40 crore","Rs 100 crore","Rs 115 crore","Rs 160 crore","Nil, as exposure is below 2% of assets"],
 "C","Para 113: B2 = 20%; provision needed where net funded exposure is 1% or more of total assets (here 1.6%); short-term exposures may be provided at 25% of the requirement.",IRACP+" para 113(1), (2), (8)",
 work="Exposure = 800/50,000 = 1.6% (>= 1%). Long part 500 x 20% = 100; short part 300 x 20% x 25% = 15; total Rs 115 crore. Keys: 500 x 20 % = 100; 300 x 5 % = 15; 100 + 15 =. Check: 800 x 20% = 160 less 300 x 20% x 75% (45) = 115.",num=True)
q(["A7.3"],"purpose","The main purpose of export credit insurance offered by ECGC to exporters is to:",
 ["guarantee the quality of exported goods","protect the exporter against loss from non-payment due to commercial and political risks, so that exports on credit terms and bank finance are easier","provide working capital loans to exporters","insure goods against marine perils","fix exchange rates for exporters"],
 "B","ECGC's policies cover payment risks (commercial and political); marine perils are for general insurers.",ECGC_SCR)
q(["A7.4"],"how much","Under ECGC's Shipments (Comprehensive Risks) Policy, the normal percentage of cover for losses due to commercial and political risks is:",
 ["60%","75%","90%","95%","100%"],
 "C","ECGC's SCR page states cover of 90% for buyer (commercial), political and LC opening bank risks.",ECGC_SCR)
q(["A7.5"],"exception","Which of the following risks is NOT covered by ECGC's export credit insurance policies for exporters?",
 ["Insolvency of the buyer","Buyer's failure to pay within the specified period (protracted default)","War or civil war in the buyer's country","Loss due to the exporter's own failure to comply with the sale contract, or fluctuation in exchange rates","Transfer delay by the buyer's government"],
 "D","Commercial and political risks are covered; losses from the exporter's own breach, and exchange fluctuation, are excluded (normally insurable or exporter's own risk).",ECGC_SCR)
q(["A7.6"],"how much","Under ECGC's ECIB Whole Turnover Packing Credit cover, the percentage of cover for advances to small scale exporters / small scale industrial units is:",
 ["50%","65%","75%","90%","100%"],
 "D","ECGC WT-PC page: 90% for SSE/SSI; for banks taking cover for the first time 75% up to a limit and 65% beyond; others 55-75% depending on claim-premium ratio.",ECGC_WTPC)
q(["A7.7"],"who/when","Under ECGC's whole turnover covers for banks (ECIB WT-PC/WT-PS), premium is payable:",
 ["once a year on the sanctioned limit","per Rs 100 per month, on the average daily product of the advances for the month","on each shipment value at the time of export","only when a claim is paid","as a fixed fee per exporter"],
 "B","ECGC: premium is charged per Rs 100 per month on the average daily product for the month.",ECGC_WTPC)
q(["A7.8"],"who/when","Under ECIB WT-PC, if an advance is not recovered, the bank must report the default to ECGC within ___ from the due date (or extended due date) and file the claim within ___ of the report of default.",
 ["30 days; 3 months","4 months; 6 months","6 months; 12 months","90 days; 180 days","1 month; 4 months"],
 "B","ECGC WT-PC and WT-PS: report default within 4 months from due date or extended due date; claim within 6 months of the Report of Default.",ECGC_WTPC+" ; "+ECGC_WTPS)
q(["A7.9"],"calculate","A bank holds ECIB WT-PC cover at 75%. A packing credit of Rs 40 lakh to an exporter becomes a loss; the bank recovers Rs 4 lakh before filing the claim. Assuming ECGC pays the cover percentage on the net loss, the claim payable is:",
 ["Rs 27.00 lakh","Rs 30.00 lakh","Rs 32.40 lakh","Rs 36.00 lakh","Rs 3.00 lakh"],
 "A","Claim = cover % x (loss - recoveries before claim). Recoveries after payment are shared in the same ratio.",ECGC_WTPC+" (cover percentage; recoveries shared)",
 work="Net loss = 40 - 4 = 36 lakh; 75% x 36 = 27 lakh. Keys: 40 - 4 = 36; x 75 % =. Check: 0.75 x 40 = 30 less 0.75 x 4 = 3 -> 27.",num=True)
# ---------------- A8 ----------------
q(["A8.1"],"who/when","The Export-Import Bank of India was set up under the EXIM Bank Act, 1981 and began functioning from:",
 ["1 January 1982","1 April 1969","1 June 2000","26 March 2004","15 January 1957"],
 "A","EXIM Bank was established under the Act of 1981 and commenced operations on 1 January 1982.",EXIMACT+" s. 3 ; EXIM Bank: https://www.eximbankindia.in")
q(["A8.1"],"exception","Which of the following is NOT a facility provided by EXIM Bank of India?",
 ["Lines of credit to overseas governments/banks to finance Indian exports","Buyer's credit to overseas buyers for import of Indian goods and services","Finance for overseas investment by Indian companies","Savings bank and current accounts for retail customers","Term loans to export-oriented units"],
 "D","s. 10 of the EXIM Bank Act lists financing, facilitating and promoting foreign trade (lines of credit, buyer's credit, overseas investment finance, export-oriented term loans); it is not a retail deposit bank.",EXIMACT+" ss. 10, 12")
q(["A8.2"],"who/when","Under FEMA 1999, the authority to authorise a person to deal in foreign exchange as an 'authorised person' (AD, money changer, etc.) rests with:",
 ["the Central Government","the Reserve Bank of India","FEDAI","the Directorate of Enforcement","SEBI"],
 "B","s. 10(1): the Reserve Bank may, on application, authorise any person to be known as authorised person to deal in foreign exchange; s. 11 lets RBI give directions to authorised persons.",FEMA_ACT+" ss. 10, 11 ; FEM (Authorised Persons) Regulations, 2026 (FEMA 401/2026-RB)")
q(["A8.3"],"define","Under FEMA 1999, a person is a 'person resident in India' if, among other things, he resided in India for:",
 ["more than 182 days during the course of the preceding financial year (subject to the stated exceptions)","182 days or more in the current calendar year","120 days in the current financial year","365 days in the preceding four years","60 days in the current year and 365 days in the four preceding years"],
 "A","s. 2(v)(i): more than 182 days during the course of the preceding financial year, excluding a person who has gone out/stays outside for employment, business or other purpose indicating an uncertain stay.",FEMA_ACT+" s. 2(v)",trap="Option E is the Income-tax test, not the FEMA test.")
q(["A8.3"],"who/when","FEMA 1999 came into force, replacing FERA 1973, on:",
 ["1 April 1999","1 June 2000","1 January 2000","1 July 2007","29 December 1999"],
 "B","FEMA received assent on 29 December 1999 and came into force on 1 June 2000.",FEMA_ACT+" (commencement notification 1 June 2000)")
q(["A8.4"],"calculate","Bank P makes an inter-bank Vostro transfer to Bank Q by RTGS, with the remark that Form A3 will follow. Form A3 reaches Bank Q 12 days after the transfer. Bank Q lodged its claim within 15 days of the transfer. Under FEDAI Rules, the penalty payable by Bank P is:",
 ["Nil","Rs 5,000","Rs 7,000","Rs 10,000","Rs 12,000"],
 "C","Rule 4.6: Form A3 within 5 working days; beyond that the remitting bank pays Rs 1,000 per day for the period in excess of 5 days until A3 reaches; cap of Rs 10,000 only if claim lodged after 15 days.",FEDAI+" Rule 4.6",
 work="Days in excess of 5 = 12 - 5 = 7; 7 x Rs 1,000 = Rs 7,000 (claim lodged within 15 days, so no cap issue). Keys: 12 - 5 = 7; x 1000 =.",num=True)
q(["A8.4"],"who/when","Since 5 October 2018, which intermediaries in the forex market does FEDAI continue to accredit?",
 ["Multi-bank portals","Electronic order matching systems","Exchange brokers (voice) only","Money changers","Overseas correspondent banks"],
 "C","Rule 7.1: FEDAI accredits only exchange brokers (voice); electronic trading platforms (MBPs, EOMS) need RBI authorisation.",FEDAI+" Rule 7.1")
q(["A8.5"],"define","Indian Depository Receipts (IDRs) issued in India by a foreign company are denominated in:",
 ["US dollars","the currency of the issuer's home country","Indian rupees","SDR","euro"],
 "C","IDRs are rupee-denominated depository receipts issued in India against underlying equity of a foreign company (Companies (Registration of Foreign Companies) Rules, 2014; SEBI ICDR Regulations, Chapter on IDRs).","SEBI (Issue of Capital and Disclosure Requirements) Regulations, 2018, Chapter VIII (IDRs): https://www.sebi.gov.in ; Companies (Registration of Foreign Companies) Rules, 2014 rule 13")
q(["A8.5"],"compare","Which statement about FCCBs is correct?",
 ["FCCBs are rupee bonds sold to domestic investors","FCCBs are bonds issued in foreign currency by an Indian company, convertible into equity shares or depository receipts; until conversion they are debt and are governed by the ECB framework","FCCBs are equity and fall wholly under the NDI Rules from issue","FCCBs need no reporting to RBI","FCCBs can be issued only by banks"],
 "B","FCCB: foreign-currency bond convertible into shares/DRs; the 2026 ECB regulations state that ECB includes borrowing by issue of FCCBs (and FCEBs).",ECBREG+" Sch. I para 4 (explanation) ; Issue of Foreign Currency Convertible Bonds and Ordinary Shares (Through Depository Receipt Mechanism) Scheme, 1993 (MoF): https://dea.gov.in")
