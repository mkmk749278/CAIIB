# CAIIB Paper IV (BRBL) — Web Recall Extraction (Round 2)

Extracted from all 3 new files in `CAIIB/BRBL/_downloads/web_recalls_2/` and mapped to the official 443-item BRBL syllabus (`BRBL_RESEARCH/syllabus_official.md`).

- **Total new input files processed:** 3
- **Total new recalled rows extracted:** 119 (one row for every recalled line in all 3 files, including short topic stubs and repeated mentions)
- **Rules applied:** Exam date and cycle taken directly from each page title; `shift` left blank because none of the 3 pages label shifts; `claimed_answer` set to `not given` whenever the source line does not state an answer (zero invented answers).

## Audit Table (3 New Input Files)

| # | Input File | Source Type | Exam Date (from Page Title) | Cycle | Rows Extracted | Notes |
| :---- | :---- | :---- | :---- | :---- | ----: | :---- |
| 1 | `caiib-brbl-memory-based-paper-28-june-2025.txt` | blog | 2025-06-28 | 2025-06 | 31 | Ambitious Baba (`Paper level-Moderate to Easy`); 31 recalled lines (lines 18–48), incl. 2 separate mentions of Section 49B Income Tax kept as 2 rows. |
| 2 | `caiib-brbl-memory-based-questions-14-june-2026.txt` | blog | 2026-06-14 | 2026-06 | 43 | Ambitious Baba (`Paper level-Moderate (8 Case Study, 4 to 5 Numerical)`); 43 recalled lines (lines 14–56), incl. short stubs and full case scenarios. |
| 3 | `caiib-brbl-memory-based-questions-20-december-2026.txt` | blog | 2026-12-20 | 2026-12 | 45 | Ambitious Baba (`Paper Level-Tough Lenghty (8-9 Case Study)`); 45 recalled lines (lines 17–61), incl. 3 separate mentions of conditional sale mortgage section kept as 3 rows. |
|  | **Total** |  |  |  | **119** |  |

## Extracted Recalls CSV (Round 2)

```
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What is the limitation period for filing a suit for sale of mortgaged property?,12 yrs,12 yrs,C20.5,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What is the minimum paid-up capital for a Small Finance Bank?,200 cr,200 cr,A2.1,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What is the statutory reserve fund transfer percentage for banking companies?,25%,25%,A2.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,"When a loan is raised against work-in-progress, what is the only way of creating a charge?",,Hypothecation,B6.4,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What should be the minimum number of directors in a public limited company?,,not given,D22.1,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What is the minimum number of persons (members) required to form a public company?,,not given,D17.3,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Which of the following persons or entities cannot become a member of a company?,,not given,D20.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Which word best describes a bank's role of accepting deposits from the public and lending it to borrowers?,,not given,A1.1,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,"Which one of the following is not authorized to organize a Lok Adalat under the Legal Services Authorities Act, 1987?",1987,not given,C18.1,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Can an aggrieved party in a Lok Adalat settlement prefer an appeal?,,not given,C18.5,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,"To which cases/entities is the Recovery of Debts and Bankruptcy Act, 1993 not applicable?",1993,not given,C11.4,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What percentage of issued capital of a Regional Rural Bank (RRB) is required to be held by the sponsor bank?,,not given,A5.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,The DRT Act is applicable only if the debt recoverable is above what amount?,Rs. 20 lacs,20 lacs,C11.4,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on Section 49B of the Income Tax Act (first recalled mention),Section 49B,not given,C21.1,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on bailor and bailee mixing of goods,,not given,D4.5,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on sponsor bank,,not given,A5.2,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on the meaning of conversion in the Negotiable Instruments Act,,not given,B2.7,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question asking about Section 17(2) (likely Reserve Fund under BR Act or SARFAESI DRT appeal),Section 17(2),not given,A2.2,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on capital requirement for an Asset Reconstruction Company (ARC),,not given,C5.1,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on Section 49B of the Income Tax Act (second recalled mention),Section 49B,not given,C21.1,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,What percentage pre-deposit is required for filing an appeal before DRAT?,50%,50%,C14.3,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on minor admitted to partnership under Section 30 of the Indian Partnership Act,Section 30,not given,D13.1,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on Local Area Banks (recalled with figure 3),3,3,A5.9,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on penalty under the SARFAESI Act,,not given,C8.1,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on 6-month public notice period for a minor attaining majority in a partnership,6 months,not given,D13.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on minimum and maximum penalty and imprisonment under FEMA and Prevention of Corruption Act (PCA),,not given,B3.5,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,An auditor can be removed by RBI for a maximum of how many years at a time?,3 years,Max three years at a time,A4.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question on power to remove an auditor and for how many years,,not given,A4.2,medium
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Case study on RTI and Mortgage,,not given,D24.2,low
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Question asking which legal principle/act the Mohori Bibee case belongs to,,not given,D1.2,high
2025-06,2025-06-28,,https://ambitiousbaba.com/caiib-brbl-memory-based-paper-28-june-2025/,blog,,Case study on SARFAESI Act,,not given,C6.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Recalled topic note: many questions asked from SARFAESI Act (more than 10 questions),>10 questions,not given,C6.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Bill of Lading,,not given,D7.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on hypothecation,,not given,B6.4,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Insolvency and Bankruptcy Code (IBC),,not given,C16.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Lok Adalat,,not given,C18.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Numerical question on authorized capital,,not given,A2.2,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Doctrine of Caveat Emptor,,not given,D8.2,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,How many women directors are required in a listed company?,,not given,D22.1,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on time period for filing a cheque dishonour case,,not given,B2.4,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Balance sheet and profit & loss account must be signed by how many directors?,,not given,A4.1,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Calculation on the maximum loan amount an NBFC can provide to a single borrower,,not given,A6.7,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,"Numerical: Loan A Rs. 20,000 (time-barred), demand loan Rs. 30,000 (time-barred), loan Rs. 20,000 (demand loan); what is the amount of demand loan?","20,000; 30,000; 20,000",not given,B6.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on percentage of preference share holding,,not given,A2.3,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case study on Corporate Insolvency Resolution Process (CIRP),,not given,C16.5,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case study on SARFAESI Act,,not given,C6.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case study on Debt Recovery Tribunal (DRT),,not given,C13.1,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case study on Mortgage,,not given,D24.2,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on NBFC Base Layer (definition) and Upper Layer,,not given,A6.4,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on time-barred debt under the Limitation Act,,not given,C20.2,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Banker's Lien,,not given,B6.5,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,"In a pledge, who holds possession of the goods?",,The creditor,B6.3,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Numerical on income tax calculation under the old tax regime for a senior citizen,,not given,C21.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on types of mortgages,,not given,D24.3,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on basis of NBFC classification,,not given,A6.4,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on jurisdiction change for DRAT,,not given,C13.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Section 36 of the Banking Regulation Act / RBI powers (recalled as RBI Sec 36),Section 36,not given,A2.9,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Section 124 of the Indian Contract Act (Contract of Indemnity),Section 124,not given,D2.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Section 131 of the Negotiable Instruments Act (protection to collecting banker),Section 131,not given,B2.7,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on ITR exemption/limit for a pensioner aged 63 years,age 63,not given,C21.1,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question about who can transfer a case from one DRT to another DRT,,not given,C15.7,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,"Question on a minor in partnership: if he elects to become a partner after attaining majority, from when does his liability commence?",,not given,D13.2,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on NCLAT appeal time limit,,not given,C16.9,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Numerical question to calculate paid-up capital,,not given,A2.2,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on type of mortgage in which an individual is also a guarantor,,not given,D24.3,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on Leverage Ratio formula,,not given,A3.10,medium
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on pecuniary jurisdiction limit (in rupees) for District Consumer Commission and State Consumer Commission,,not given,C19.6,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Question on number of persons involved in a contract of guarantee,,not given,D3.1,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Who is the authority to change/remove the DRT Presiding Officer?,,not given,C12.3,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Recalled topic note: 2-3 questions related to dishonour of cheques,2-3 questions,not given,B2.4,low
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case scenario: A customer with many accounts and transactions comes to deposit a cheque that seems suspicious when asked about source of funds; what action should the Branch Manager take?,,not given,B1.3,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,"Case scenario: Mr P deposits Rs. 25,000 without mentioning an account number and has an overdue loan of Rs. 10,000; where should the bank credit/appropriate the deposit amount?","Rs. 25,000; Rs. 10,000",not given,B6.1,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,"Numerical on appropriation: Loan A Rs. 20,000 (time-barred), Loan B Rs. 30,000, Loan C Rs. 10,000 (time-barred), Loan D Rs. 50,000 (due date present), Loan E Rs. 20,000 (due date present); what amount is to be appropriated for Loan D?","20,000; 30,000; 10,000; 50,000; 20,000",not given,B6.1,high
2026-06,2026-06-14,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-14-june-2026/,blog,,Case scenario: A customer comes to the bank with a cheque of Rs. 5 crore without providing the source of funds; what action should be taken by the bank?,Rs. 5 crore,not given,B1.3,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on Universal Bank,,not given,A2.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on Collecting Bank,,not given,B2.7,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study related to FEMA,,not given,B3.2,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on promoters' shareholding percentage,,not given,A2.3,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on Partnership,,not given,D10.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on Udyam Registration,,not given,C2.5,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on Cheque Collection and Paying Banker,,not given,B2.4,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Case study on MSME classification,,not given,C2.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,How many nominees can be appointed in a savings account?,,not given,A3.3,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,"Question on Payment and Settlement Systems (PSS) Act fine amount, term of imprisonment, and enforcing agency",,not given,B4.3,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Are individual transactions settled under net settlement or gross settlement?,,not given,B4.4,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,"Question on penalty under the Information Technology (IT) Act, 2000",,not given,D27.5,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on PM Task Force on Micro and Small Enterprises year-on-year target,,not given,C2.2,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on the section governing Mortgage by Conditional Sale,,not given,D24.3,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on standard distribution order (priority of appropriation/waterfall) under SARFAESI Act,,not given,C6.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Co-lending Arrangement between banks and NBFCs,,not given,A6.11,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,"Numerical on FEMA/forex penalty: amount remitted Rs. 7,00,000, value of goods Rs. 75,000; how much will be the penalty?","7,00,000; 75,000",not given,B3.5,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on mortgage by conditional sale / simple mortgage with Section 58(b) (recalled as 'Unconditional sale of mortgage with sction 58b'),Section 58(b),not given,D24.3,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Corporate Insolvency Resolution Process (CIRP),,not given,C16.5,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on power to order winding up of a banking company,,not given,A4.10,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Mortgage by way of Conditional Sale,,not given,D24.3,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question from Income Tax Act,,not given,C21.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Sale of Goods Act,,not given,D7.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on fine under Payment and Settlement Systems (PSS) Act,,not given,B4.3,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on demand notice time period under SARFAESI Act,,not given,C6.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on transfer as per FEMA guidelines and transfer of unclaimed deposits to DEAF (RBI),,not given,A3.2,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Capital Account and Current Account transactions under FEMA,,not given,B3.2,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on the section for Mortgage by Conditional Sale (second recalled mention),,not given,D24.3,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on cheque clearing,,not given,B2.4,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,What are the investment and annual turnover limits for classifying an enterprise as an MSME?,,not given,C2.1,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Recalled topic note: 2-3 questions from Banking Ombudsman,2-3 questions,not given,C1.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on classification as Non-Resident Indian (NRI),,not given,B3.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on FEMA,,not given,B3.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Numerical on MSME delayed payment penalty interest rate calculation,,not given,C2.7,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on MSME stages / classification tiers,,not given,C2.1,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on minimum number of partners in a Limited Liability Partnership (LLP),,not given,D23.3,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on MSME plant and machinery investment criterion,,not given,C2.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on Clayton's Rule (appropriation of payments),,not given,B6.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on SARFAESI 60-day demand notice period,60 days,not given,C6.1,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Under which Act is a co-operative bank operating in more than one state registered?,>1 state,not given,A5.6,high
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on authority for winding up of a bank,,not given,A4.10,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on charges required to be registered under CERSAI,,not given,C7.5,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question asking the section for Mortgage by Conditional Sale (third recalled mention),,not given,D24.3,low
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question asking which types of charges are required to be registered under CERSAI (not days),,not given,C7.5,medium
2026-12,2026-12-20,,https://ambitiousbaba.com/caiib-brbl-memory-based-questions-20-december-2026/,blog,,Question on SARFAESI waterfall / priority of distribution of sale proceeds,,not given,C6.1,medium
```

## Corrections to r1

Checked all **61 rows** in `from_gemini_BRBL_RECALLS_r1.md` that have a blank `cycle` (out of 1,061 total r1 rows) against their source files in `CAIIB/BRBL/_downloads/web_recalls/`:

| # | r1 Source File | Source URL | Blank-Cycle Rows in r1 | Page Publish Date | Cycle Determinable? | Evidence from Source Page |
| :---- | :---- | :---- | ----: | :---- | :---- | :---- |
| 1 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-memory-based-questions.txt` | `https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions` | 21 | 10 Jan 2025 | **No** | Describes itself as an evergreen "practice kit" (`CAIIB BRBL Memory Based Questions`) with no exam date or cycle named in the title or body; its embedded YouTube video (`https://www.youtube.com/watch?v=cuPvgVTimCY`) is *"CAIIB July 2024 | CAIIB BRBL Previous Year Paper Discussion"* streamed 15 Jul 2024, confirming the page is an undated/mixed-cycle compilation rather than a single exam recall. |
| 2 | `www-oliveboard-in-blog-caiib-brbl-previous-year-paper.txt` | `https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/` | 30 | 21 Sep 2026 | **No** | Explicitly states *"most frequently asked questions collected from previous year papers"* (`CAIIB BRBL PYP Practice Quiz`); Q12 cites multi-year financials (`FY 2022-23` through `FY 2024-25`). No single exam cycle is stated. |
| 3 | `www-oliveboard-in-blog-caiib-pyps.txt` | `https://www.oliveboard.in/blog/caiib-pyps/` | 10 | 27 Oct 2026 | **No** | Multi-cycle hub linking PDFs for June 2026, December 2025, and June 2025, followed by an undated 10-question `CAIIB BRBL Memory Based Quiz` (Unit A1 basics) with no exam date or cycle specified. |

**Result:** **0 of the 61 blank-cycle rows in r1** can be assigned to a single verified exam cycle from their source pages or publish dates. All 61 rows should remain without a single-cycle tag in r1 rather than guessing a cycle.
