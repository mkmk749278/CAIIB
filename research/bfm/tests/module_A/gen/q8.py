from q1 import q,Q
from src import *
# ---------------- A9 ----------------
q(["A9.1"],"who/when","An International Financial Services Centre (IFSC) such as GIFT IFSC is set up under which law?",
 ["Banking Regulation Act, 1949, s. 22","Section 18 of the Special Economic Zones Act, 2005, with IFSCA regulating financial services under the IFSCA Act, 2019","Companies Act, 2013","FEMA, 1999, s. 10","RBI Act, 1934, s. 45"],
 "B","SEZ Act 2005 s. 18 provides for setting up an IFSC in an SEZ; the IFSCA Act 2019 created the unified regulator for financial products, services and institutions in IFSCs.",IFSCAACT)
q(["A9.2"],"apply","Which of the following business lines is an opportunity specifically offered in GIFT IFSC?",
 ["Retail rupee savings accounts for residents","Aircraft and ship leasing, fund management and trading on the international bullion exchange","Agricultural credit to farmers in Gujarat","Issue of rupee demand drafts","Collection of Indian income tax"],
 "B","IFSCA frameworks cover aircraft/ship leasing, fund management, bullion exchange (IFSCA (Bullion Exchange) Regulations 2020), capital markets and banking in specified foreign currencies.",IFSCBR+" ; IFSCA (Bullion Exchange) Regulations, 2020: https://ifsca.gov.in")
q(["A9.3"],"how much","An Indian bank wishes to set up an IFSC Banking Unit (IBU) as a branch in GIFT IFSC. The minimum regulatory capital the parent bank must maintain for the IBU's operations is:",
 ["USD 5 million","USD 10 million","USD 20 million","USD 50 million","USD 100 million"],
 "C","IFSCA (Banking) Regulations: parent bank maintains regulatory capital for the IBU subject to a minimum of USD 20 million; an IFSC Banking Company (subsidiary) needs at least USD 50 million.",IFSCBR,trap="USD 50 million is the minimum for an IFSC Banking Company (IBC), not an IBU branch.")
q(["A9.4"],"who/when","Which statement about IFSCA is correct?",
 ["It is a department of RBI set up in 2015","It is a unified regulator for banking, capital markets, insurance and other financial services in IFSCs, established under the IFSCA Act, 2019 (functional from April 2020) and headquartered at GIFT City, Gandhinagar","It regulates only stock exchanges","It is a self-regulatory body of banks like FEDAI","It is under the Ministry of Commerce"],
 "B","IFSCA was established on 27 April 2020 under the IFSCA Act, 2019, as the unified regulator for IFSCs, with powers earlier exercised by RBI, SEBI, IRDAI and PFRDA in IFSCs.",IFSCAACT)
q(["A9.5"],"calculate","An IBU has deposits of USD 40 million from individuals classified as retail or professional clients and USD 300 million from banks and corporates. Its Retail Deposit Reserve Ratio (RDRR) requirement is:",
 ["Nil, because IBUs are exempt from CRR","USD 1.2 million","USD 10.2 million","USD 12 million","USD 1.6 million"],
 "B","IBUs are exempt from CRR/SLR, but deposits from individuals attract RDRR of 3% (IFSCA (Banking) Regulations reg 8; Banking Handbook).",IFSCBR+" (reg 8; RDRR 3%)",
 work="3% x USD 40 million = USD 1.2 million; non-individual deposits attract nothing. Keys: 40 x 3 % =.",num=True,trap="Option A ignores RDRR (CRR exemption is not RDRR exemption); option C applies 3% to all deposits.")
q(["A9.6"],"exception","Which of the following is NOT a permissible activity of an IBU under IFSCA's framework?",
 ["Trade finance and acceptances","Post-shipment export credit, factoring and forfaiting of export receivables","Operating as a foreign portfolio investor","Accepting rupee current account deposits from resident individuals and settling domestic payments between residents","Equipment and aircraft leasing"],
 "D","IBUs transact in specified foreign currencies; INR business is permitted only where specified with settlement in foreign currency; residents may hold FCY accounts only for LRS-permitted purposes and may not settle domestic transactions through them.",IFSCBR+" regs 10, 11, 12 ; "+LRSMD+" para 11")
q(["A9.7"],"apply","Under SEBI's 2024 framework for FPIs based in GIFT IFSC, the aggregate contribution of NRIs, OCIs and resident Indian individuals in the corpus of such an IFSC-based FPI may be up to:",
 ["below 25%","below 50%","up to 74%","up to 100%, subject to conditions (e.g., PAN/identity documents of constituents)","nil; they cannot be constituents"],
 "D","SEBI (27 Jun 2024) allowed up to 100% aggregate NRI/OCI/RI contribution in IFSC-based FPIs subject to conditions, against the general rule of single <25% and aggregate <50%.",SEBIFPI,trap="Option B is the general (non-IFSC) aggregate limit.")
# ---------------- A10 ----------------
q(["A10.1"],"define","Which of the following best marks the shift from paper-based to digital international trade documentation?",
 ["Use of telex for LC advising","Legal recognition of electronic transferable records (e.g., electronic bills of lading) on the lines of UNCITRAL's Model Law (MLETR), so that a digital record can perform the function of a paper document","Use of fax for sending documents","Physical courier of documents through DHL","Use of carbon copies of invoices"],
 "B","MLETR (2017) gives legal equivalence to electronic transferable records, the core step for fully digital trade documents such as e-B/Ls.",MLETR)
q(["A10.2"],"compare","Which is a LIMITATION, rather than a benefit, of technology in international banking?",
 ["Faster processing of LCs and remittances","Lower cost per transaction","Better audit trail and transparency","Exposure to cyber-attacks, and lack of interoperability between platforms and legal systems","24x7 availability"],
 "D","The RBI Working Group on FinTech (2017) lists cyber risk, data protection and interoperability/legal uncertainty as key concerns alongside efficiency benefits.",FINTECHWG)
q(["A10.3"],"apply","Which platform lets an exporter sell trade receivables from a buyer (corporate/PSU) to financiers on a regulated electronic platform in India?",
 ["SWIFT gpi","Trade Receivables Discounting System (TReDS)","NEFT","FX-Retail","EDPMS"],
 "B","TReDS (RBI guidelines 2014; Payment and Settlement Systems Act authorisation) is the platform for discounting MSME receivables; FX-Retail is CCIL's forex dealing platform for retail customers; EDPMS is a monitoring system.","RBI Guidelines for setting up and operating the Trade Receivables Discounting System (TReDS), 3 Dec 2014, and the current RBI TReDS directions (RBI Master Direction index: https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx)")
q(["A10.4"],"define","In the context of international banking, 'fintech' is best described as:",
 ["only cryptocurrency trading","technologically enabled financial innovation that could result in new business models, applications, processes or products with an associated material effect on financial markets, institutions and the provision of financial services","the use of ATMs abroad","any software bought by a bank","an RBI subsidiary for payments"],
 "B","Definition adopted by the FSB and quoted by RBI's Working Group on FinTech and Digital Banking (2017).",FINTECHWG+" ; FSB definition: https://www.fsb.org/work-of-the-fsb/financial-innovation-and-structural-change/fintech/")
q(["A10.5"],"compare","Which of the following is a delivery channel under fintech for cross-border services, as opposed to a back-end technology?",
 ["Distributed ledger","Machine learning model for fraud scoring","Mobile banking app / API-based banking used by a customer to initiate an outward remittance","Robotic process automation of reconciliation","Cloud data centre"],
 "C","Channels deliver services to customers (internet, mobile, APIs, kiosks); DLT, AI/ML, RPA and cloud are enabling technologies behind them.",FINTECHWG)
q(["A10.6"],"apply","In a blockchain-based trade transaction on a shared platform, which step typically replaces the courier of paper documents and the manual trigger of payment?",
 ["The importer's bank posts the LC on the ledger; the exporter uploads digital documents (e.g., e-B/L) visible to all permissioned parties; a smart contract releases payment when the agreed conditions are met","The carrier faxes the bill of lading to the issuing bank","The exporter hand-delivers documents to the negotiating bank","The importer pays cash on arrival of goods","RBI approves each shipment"],
 "A","Shared ledger + digital documents + smart contracts give near-real-time sharing and automatic execution; the WTO study describes this sample flow.",FINTECHWG)
q(["A10.7"],"exception","Which of the following is NOT a commonly recognised challenge in adopting fintech in international banking?",
 ["Cyber security and data privacy","Regulatory uncertainty across jurisdictions","Lack of interoperability between platforms","Legal recognition of electronic documents in some countries","Reduction in transaction processing time"],
 "E","Faster processing is a benefit; the others are challenges noted by RBI's FinTech Working Group and in the WTO blockchain study.",FINTECHWG)
