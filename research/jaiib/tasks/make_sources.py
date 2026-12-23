"""PPB fact-source requests: python3 -I research/jaiib/tasks/make_sources.py <out dir>"""
import sys,os
H=os.path.dirname(os.path.abspath(__file__)); T=open(H+'/SOURCES_r1_template.md',encoding='utf-8').read()
J={
'A1':('A1 to A7','''- Banker-customer relationship, lien, set-off, appropriation, secrecy: Contract Act 1872 (ss. 59-61, 148, 171), Bankers' Books Evidence Act 1891, Banking Regulation Act 1949 (s. 5 and the nomination sections as last amended), Transfer of Property Act, Banking Laws (Amendment) Act 2025.
- KYC and AML: PMLA 2002, PML (Maintenance of Records) Rules 2005, RBI's KYC Directions for commercial banks now in force, fiuindia.gov.in for the reports and their due dates.
- Types of customers: Partnership, LLP, Companies, Indian Trusts and Majority Acts, Contract Act (minor, unsound mind); deposit accounts: RBI's Directions on interest rates on deposits, customer service, inoperative accounts and unclaimed deposits (DEA Fund), small accounts and BSBD accounts.
- Clearing, collection, cash: RBI texts on CTS and continuous clearing, note refund rules, counterfeit notes, clean note policy.'''),
'A2':('A8 to A11','''- FEMA 1999, Current Account Transactions Rules 2000, RBI Master Direction on LRS, Master Direction on Deposits and Accounts, FEMA (Deposit) Regulations 2016 as amended, Foreign currency accounts by a person resident in India Regulations 2015 as amended, remittance of assets; use today's versions.
- Our checked notes on remittances and NRI accounts can point you to the right paragraph: github.com/mkmk749278/CAIIB, folder research/bfm/facts, files A2.1-A2.6_A16.md, A2.2-A2.7-A2.9_A16b.md, A3.4-A3.6_A17.md, A3.4-A3.8_A18.md. Open the primary text yourself for each quote.
- Cash management: textbook topic (kind = concept), plus RBI texts on NACH, cheque collection and settlement systems where a rule exists.'''),
'A3':('A12 to A15','''- Negotiable Instruments Act 1881, section by section: definitions, holder and holder in due course, crossing, endorsement, payment in due course, protection of the paying and the collecting banker, material alteration, presumptions, dishonour and its penalties.
- RBI Directions in force on cheque validity, positive pay, dishonour of cheques, collection of cheques, demand drafts; safe deposit lockers; remittances; Government business; para-banking and agency services; RBI text on credit, debit and prepaid cards.'''),
'A4':('A16 to A21','''- Financial inclusion: RBI's National Strategy for Financial Inclusion and its latest edition, business correspondents, Lead Bank Scheme, PMJDY (pmjdy.gov.in), financial literacy centres, FI Index.
- Customer service and rights: RBI's Charter of Customer Rights, the Responsible Business Conduct and customer service Directions in force for commercial banks, limits of customer liability in unauthorised electronic transactions, compensation for delay.
- Ombudsman: the Reserve Bank Integrated Ombudsman Scheme 2021 **and any later scheme that replaced or amended it, with its start date**; the Internal Ombudsman Directions in force.
- Consumer Protection Act 2019 with the Rules on the money limits of the District, State and National Commissions; RTI Act 2005 as amended, RTI Rules 2012 for the fees.'''),
'B1':('B1 to B10','''- Lending, appraisal, loan accounts: RBI Credit Facilities Directions (13156), credit risk management (13153), concentration risk (13152), credit information (13154), digital lending (12848), wilful defaulters (13144). Working-capital methods (Tandon, Nayak, MPBF, cash budget) as concept rows with a worked example.
- Securities and charges: Transfer of Property Act (mortgage kinds), Contract Act (pledge, hypothecation is in SARFAESI's definitions), SARFAESI Act 2002, Companies Act registration of charges, CERSAI. Documentation: Stamp Act, Registration Act, Limitation Act.
- NPA and stressed assets: 13146 (IRACP) and 13145 (stressed assets resolution). Recovery: SARFAESI, RDB Act 1993, IBC 2016 with the 2026 amendment (folder C9), Lok Adalat (Legal Services Authorities Act).
- Indemnity, guarantee: Contract Act ss. 124-147; bank guarantees: 12889 (non fund based).'''),
'B2':('B11 to B20','''- Letters of credit, deferred payment guarantee, bill finance: UCP 600 names and article numbers only from iccwbo.org or an official publication (do not copy its articles), 12889 (non fund based), NI Act on bills, TReDS and Factoring Regulation Act.
- Cards and retail loans: RBI card Directions in force, housing LTV and risk rules, pre-payment charges, key facts statement (13156 and the Responsible Business Conduct Directions).
- Priority sector: 12799 with its later amendments (targets, sub-targets, housing and MSME limits, PSLC, weights by district). Agriculture: KCC scheme in force, collateral-free limit, interest subvention, crop insurance (pmfby.gov.in). MFIs: RBI microfinance Directions in force; co-lending 12888.
- MSME: MSMED Act with the **2025 change of the investment and turnover limits**, Udyam, Samadhaan, CGTMSE (cgtmse.in). Schemes: PMEGP, PM MUDRA (loan classes as revised), Stand-Up India, PM SVANidhi (as extended), DAY-NRLM, DAY-NULM or its successor, from each scheme's own site. SHGs: NABARD and RBI SHG-bank linkage texts.'''),
}
for k,(u,l) in J.items(): open(f'{sys.argv[1]}/{k}.md','w',encoding='utf-8').write(T.replace('{K}',k).replace('{U}',u).replace('{L}',l))
