# CAIIB Paper IV (BRBL) — Web Recall Extraction (Round 3)

Extracted from the 1 new file in `CAIIB/BRBL/_downloads/web_recalls_3/` and mapped to the official 443-item BRBL syllabus (`syllabus_official.md`).

- Total new input files processed: 1
- Total new recalled rows extracted: 47 (one row for every recalled question or topic line in the file, including repeated mentions and short stubs)
- Rules applied: Exam date (`2023-12-10`) and cycle (`2023-12`) taken from the page title; `shift` left blank (not labeled on page); `claimed_answer` set to `not given` whenever no answer is printed; printed answers that are legally inaccurate or outdated are preserved verbatim in `claimed_answer` and flagged with `answer looks wrong: ...` in `confidence` (5 rows flagged).

## Audit Table (1 New Input File)

| # | Input File | Source Type | Exam Date (from Page Title) | Cycle | Rows Extracted | Notes |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | `caiib-brbl-memory-based-paper-10-december-2023.txt` | blog | 2023-12-10 | 2023-12 | 47 | Ambitious Baba (Paper Level: Moderate); 47 recalled lines covering full page through last recalled line (`5 Question based on integrated ombudsman`), incl. 5 printed answers flagged as legally wrong/outdated in `confidence`. |
|  | **Total** |  |  |  | **47** |  |

## Extracted Recalls CSV (Round 3)

```
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Questions asked from Indian Contracts Act,,not given,D1.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Questions asked from Indian Partnership Act,,not given,D10.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Questions asked from Information Technology Act,,not given,D27.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Questions asked from Right to Information Act,,not given,D25.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Who is in charge for Resolution Professionals?,,IBBI,C16.3,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Purpose of RTI is?,,To provide access to information to public,D25.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,3-4 Questions from SARFAESI,3-4,not given,C3.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Which does not come under NBFC ML?,,not given,A6.4,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Fine of cheque bounce,2 yrs; twice,2 yrs punishment or twice this amount,B2.4,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Very less questions from RBI Act and BR Act,,not given,A1.3,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"IT Act, 2000 applicability",2000,Applies to govt agencies,D27.2,medium
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,If a person is not satisfied with decision of Banking Ombudsman he can apply with Appellate Authority within?,30 days,30 days,C1.5,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Minimum set up capital for Local Area Bank,5 Cr,5 Cr,A5.9,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,RTI — CIC & CAPIO appointment by?,,Central govt,D25.2,"medium; answer looks wrong: under RTI Act 2005, CIC is appointed by the President (s. 12(3)) and CAPIOs are designated by each public authority (s. 5(2)), not directly by Central Government"
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Max amount in Payments Bank customer account,2 Lac,2 Lac,A5.8,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Which is not a specified transaction under PMLA?,,not given,B1.5,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Payment and Settlement Act was enacted in? (Without option),2007,2007,B4.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Amount limit for State Commission,50 Lacs; 2 Cr,50 Lacs upto 2 Cr,C19.8,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Limitation period for mortgaged property (without option),12 years,12 years,C20.5,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,NBFC base layer to maintain NPA in 90 days from?,90 days; 31-03-2026,31-03-2026,A6.7,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"Who can initiate CIRP? (Financial Creditor, Operational Creditor, Borrower himself)",3,All 3 can initiate,C16.5,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,A buys insurance from a company for his shop so the company is?,,Indemnifier,D2.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,What is a valid contract?,,not given,D1.2,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,What is the max and minimum limit for CRR which is maintained under RBI Act 1934 section 42(1)?,3; 20; Section 42(1),3 and 20,A1.3,"high; answer looks wrong: RBI (Amendment) Act, 2006 removed the statutory 3% floor and 20% ceiling on CRR under RBI Act s. 42(1); there is no statutory minimum or maximum limit"
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Equation: Contract = ?,,Agreement + Enforceability,D1.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"If RBI removes MD of a bank, then he can appeal to?",,Central government,A2.9,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,RBI conducts Annual Financial Inspection (AFI) under which section of BR Act?,Section 35,Section 35,A4.6,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"In case of safe custody, what is the relationship between bank and customer?",,Bank is trustee and customer is beneficiary,D4.1,"medium; answer looks wrong: in safe custody, the primary legal relationship is bailee (bank) and bailor (customer) under the Indian Contract Act, 1872, not trustee and beneficiary"
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Which is not a current account transaction under FEMA?,,Remittance made for purchase of property abroad,B3.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"If Diksha made a contract for supply of skin of tiger at Rs 599 per piece, is it a valid contract?",Rs 599,No (Because skin of tiger is a prohibited item),D1.2,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"Definition of Borrower, Financial Debt, Asset",,not given,C16.1,medium
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Case study based on Cheque,,not given,B2.4,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"NBFC case study — Middle Layer, Upper Layer (UL)",,not given,A6.4,medium
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Question based on Contract of Guarantee,,not given,D3.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Question from Illegal Goods,,not given,D1.2,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,"2-3 Questions from PMLA, Banking Act",2-3,not given,B1.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,District Commission jurisdiction,30 days,30 days,C19.6,"low; answer looks wrong: District Commission pecuniary jurisdiction is up to Rs 50 lakh (2021 Rules), and appeal period from District to State Commission under CPA 2019 s. 41 is 45 days (30 days was under the repealed CPA 1986)"
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Maximum number of partners (100) in a partnership is defined under?,100; 2013,Companies Act 2013,D10.2,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Year for Payment & Settlement Act (second recalled mention),,not given,B4.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Who is a borrower as per SARFAESI?,,not given,C4.6,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Sale of Goods Act (warranty) year,1930,1930,D8.1,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,R.H. Patil Committee is related to?,,Corporate Governance,A2.10,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Question from Bailment and Pledge section,,not given,D4.1,low
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Question related to types of agents,,not given,D6.5,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,Section 41 of SEBI — Quarterly Reporting,Section 41,Quarterly Reporting,A1.8,"medium; answer looks wrong: quarterly financial reporting was under Clause 41 of the erstwhile Listing Agreement (now Regulation 33 of SEBI LODR Regulations, 2015), not Section 41 of the SEBI Act"
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,One question from Certificate of Deposit,,not given,A3.8,high
2023-12,2023-12-10,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-10-december-2023/,blog,,5 Questions based on Integrated Ombudsman,5,not given,C1.1,low
```

