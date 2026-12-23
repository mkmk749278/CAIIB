# CAIIB Paper IV (BRBL) — Web Recall Extraction (Round 1)

Extracted from all 22 text files in `CAIIB/BRBL/_downloads/web_recalls/` and mapped to the official 443-item BRBL syllabus (`BRBL_RESEARCH/syllabus_official.md`).

- **Total input files processed:** 22
- **Total recalled exam rows extracted:** 1,061 (18 files yielded recalled rows; 4 files yielded 0 rows — link hub, non-BRBL landing page, or practice MCQ/syllabus guides)
- **Output file:** Complete dataset in this single file (`from_gemini_BRBL_RECALLS_r1.md`, no split needed).

## Audit Table (22 Input Files)

| # | Input File | Source Type | Cycle(s) Covered | Rows Extracted | Notes / Excluded Practice Topics (if 0 rows) |
| :---- | :---- | :---- | :---- | ----: | :---- |
| 1 | `bankersadda-com-caiib-brbl-exam-analysis-2024-14-december.txt` | blog | 2024-12 | 72 | 2024-12-14 Shift 1 (41) + Shift 2 & 3 (31). |
| 2 | `bankersadda-com-caiib-brbl-exam-analysis-2026-shift-wise-exam-review.txt` | blog | 2026-12 | 50 | 2026-12-20 Shift 1 (29) + Shift 2 (21). |
| 3 | `www-bankersadda-com-caiib-brbl-exam-analysis-2025-14-december.txt` | blog | 2025-12 | 69 | 2025-12-14 Shift 1 (33) + Shift 2 (31) + Shift 3 (5). |
| 4 | `www-bankersadda-com-caiib-brbl-exam-analysis-2026.txt` | blog | 2026-06 | 96 | 2026-06-14 Shift 1 (49) + Shift 2 (32) + Shift 3 (15). |
| 5 | `www-bankersadda-com-caiib-brbl-memory-based-questions.txt` | blog | — | 0 | Link hub page only (download links to Jun 2026, Dec 2025, Jul 2024, Dec 2023, Jun 2023 PDFs; no questions printed on page). |
| 6 | `www-bankersadda-com-p-493762.txt` | blog | 2025-06 | 67 | 2025-06-28 Shift 1 (30) + Shift 2 (17) + Shift 3 (20). |
| 7 | `isite-2024-12-15162740-caiib-brbl-memory-based-paper-14-december-1-pdf.txt` | pdf | 2024-12 | 69 | PDF dated 2024-12-14 (Shift 1: 33, Shift 2: 31, Shift 3: 5); mirrors File 3 content, kept as separate rows per rules. |
| 8 | `e-2026-06-14173302-caiib-brbl-memory-based-paper-2026-14-june-2026-pdf.txt` | pdf | 2026-06 | 96 | PDF dated 2026-06-14 (Shift 1: 49, Shift 2: 32, Shift 3: 15); mirrors File 4 content, kept as separate rows per rules. |
| 9 | `ww-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2024-14-december.txt` | blog | 2024-12 | 23 | 2024-12-14 Shift 1. |
| 10 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2024.txt` | blog | 2024-12 | 27 | 2024-12-14 Shift 2 & 3. |
| 11 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2025.txt` | blog | 2025-12 | 42 | 2025-12-14 Shift 1 (21) + Shift 2 (15) + FAQ recalls (6). |
| 12 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2025-shift-2.txt` | blog | 2025-06 | 24 | 2025-06-28 Shift 2. |
| 13 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2026-shift-1.txt` | blog | 2026-06 | 15 | 2026-06-14 Shift 1. |
| 14 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-exam-analysis-2026-shift-2.txt` | blog | 2026-06 | 17 | 2026-06-14 Shift 2. |
| 15 | `www-pw-live-jaiib-caiib-exams-caiib-brbl-memory-based-questions.txt` | blog | not stated | 21 | Published Jan 10, 2025; cycle/exam date not stated. |
| 16 | `www-pw-live-jaiib-caiib-exams-caiib-memory-based-questions.txt` | blog | — | 0 | General CAIIB SEO landing page covering ABM & BFM only (no BRBL questions). |
| 17 | `www-oliveboard-in-blog-50-most-repetitive-caiib-brbl-mcqs.txt` | blog | — | 0 | 20 practice MCQs & generic recurring-topic table, not cycle recalls. Topics: Partnership, LLP, Contract, RTI, Limitation, PMLA, CERSAI/SARFAESI, PSS, Bankers' Books, Lok Adalat, PCA, Company Law, MSME, DRT/DRAT/IBC, NI Act, FEMA, Balance Sheet. |
| 18 | `www-oliveboard-in-blog-caiib-brbl-previous-year-paper.txt` | blog | not stated | 30 | 30 numbered previous-year quiz MCQs (no cycle/date/shift/answers printed). |
| 19 | `www-oliveboard-in-blog-caiib-brbl-questions.txt` | blog | — | 0 | 20 syllabus practice MCQs & weightage table, not cycle recalls. Topics: FEMA, SARFAESI, Companies Act, IBC, PSS, BR Act, Pledge, RDBA, RRB, NI Act, CPA 2019, NBFC-D, RTI. |
| 20 | `www-oliveboard-in-blog-caiib-pyps.txt` | blog | not stated | 10 | BRBL-only 10-question memory-based quiz (ABM/BFM/ABFM sections excluded). |
| 21 | `www-oliveboard-in-blog-p-205428.txt` | blog | 2025-06, 2025-12, 2026-06, 2026-12 | 242 | 2026-12 (42) + 2026-06 (67) + 2025-12 (64) + 2025-06 (69). |
| 22 | `download-oliveboard-in-pdf-caiib-brbl-memory-based-paper-2025-pdf.txt` | pdf | 2025-12 | 91 | Q1–Q91 full memory-based paper with answers recorded as printed. |
| **Total** | **22 files** |  |  | **1,061** |  |

## Extracted Recall Rows (CSV)

```
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Item that does not qualify as goods under the Sale of Goods Act,,not given,D7.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Time period required for removing an auditor,,not given,A4.2,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Funding ceiling applicable to an IPO investor,,not given,A3.4,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Who serves as the appellate authority under the Lokpal/Ombudsman Scheme,,not given,C1.5,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Assets or situations where a charge cannot be created under the SARFAESI Act,,not given,C9.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Submitting an application to RBI for registration of an Asset Reconstruction Company,,not given,C5.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Concept of warranty and condition under the Sale of Goods Act,,not given,D8.1,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Time limit to appeal to the Central Government if RBI cancels an ARC registration/license,,not given,C5.2,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Section-based question from the Negotiable Instruments Act,,not given,B2.1,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Number of parties in a contract of indemnity,,not given,D2.1,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Whether bailment is an example of pledge or hypothecation,,not given,D5.1,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Punishment prescribed for the offence of money laundering under PMLA,,not given,B1.2,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Appellate authority under the Reserve Bank Integrated Ombudsman Scheme 2021,2021,not given,C1.5,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,"Provision in Section 12(1) of the Banking Regulation Act, 1949","12(1), 1949",not given,A2.2,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on leverage ratio,,not given,A3.10,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Transfer of possession in a contract of bailment,,not given,D4.2,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,"Days within which an unsatisfied customer can complain to Lok Adalat (as recalled, likely Ombudsman/Lok Adalat reference)",,not given,C18.3,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Modes or methods available to a customer for filing a complaint,,not given,C1.4,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Time limit for filing an appeal from NCLT/NCLAT to the Supreme Court,,not given,C16.5,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Turnover threshold for classifying a medium enterprise under MSME,,not given,C2.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Classification limit for a small enterprise under MSME,,not given,C2.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Which chapter of the MSMED Act deals with delayed payments,,not given,C2.7,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Resolution of payment disputes under the MSMED Act,,not given,C2.8,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Penalty or interest payable in case of delayed payment to MSEs,,not given,C2.7,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on allonge attached to a negotiable instrument,,not given,B2.2,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Identifying which option is not a recognized type of mortgage,,not given,D24.3,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Role or meaning of sponsor in the context of an ARC,,not given,C4.27,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Minimum deposit size threshold for Urban Co-operative Banks to be covered under the Integrated Ombudsman Scheme,,not given,C1.1,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,First action taken by the Ombudsman (Lokpal) upon receiving a complaint,,not given,C1.4,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Position of a minor admitted to the benefits of a partnership,,not given,D13.1,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Capital account transactions under FEMA,,not given,B3.2,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on contract of guarantee,,not given,D3.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on NCLT and NCLAT under insolvency/company law,,not given,C16.4,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Record maintenance obligations under the Prevention of Money Laundering Act,,not given,B1.7,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Licensing authority or statute through which a Regional Rural Bank obtains its license,,not given,A5.2,high
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Records of transactions to be maintained under PMLA,,not given,B1.7,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Provisions relating to a contract of bailment,,not given,D4.1,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Concept of an agent under the contract of agency,,not given,D6.1,low
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study based on Mohori Bibee v. Dharmodas Ghose (minor's contract),,not given,D1.2,medium
2024-12,2024-12-14,1,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Act under which a Small Finance Bank must be registered as a public limited company,,not given,A5.8,high
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the Sale of Goods Act,,not given,D7.2,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study based on Mohori Bibee v. Dharmodas Ghose (minor's contract),,not given,D1.2,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Corporate Insolvency Resolution Process under IBC,,not given,C16.5,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on Non-Performing Assets,,not given,C4.14,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Authority to convert or draw a bearer cheque into an order cheque,,not given,B2.2,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on partnership law,,not given,D10.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Rights or definition of an unpaid seller under the Sale of Goods Act,,not given,D9.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Liability or provisions regarding a surety in a contract of guarantee,,not given,D3.4,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on Debts Recovery Tribunal,,not given,C12.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Doctrine of holding out in partnership,,not given,D12.9,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Memorandum of Association of a company,,not given,D18.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on dividend provisions,,not given,A4.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Features of a Limited Liability Partnership,,not given,D10.4,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the Banking Ombudsman scheme,,not given,C1.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Number of parties/members required in a contract,,not given,D1.2,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Which body administers DICGC,,not given,A3.10,high
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on the Ombudsman Scheme,,not given,C1.3,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Tenure of a director,,not given,A2.5,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on Infrastructure NBFCs,,not given,A6.5,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Delayed payment provisions under the MSMED Act,,not given,C2.7,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Legislation governing Lok Adalats,,not given,C18.1,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Classification criteria for MSMEs,,not given,C2.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on sale of goods,,not given,D7.2,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Liquidation process following CIRP under IBC,,not given,C16.14,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on company law,,not given,D16.1,medium
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on contract of bailment,,not given,D4.1,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the Limitation Act,,not given,C20.2,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on FEMA,,not given,B3.2,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on NCLT and NCLAT,,not given,C16.4,low
2024-12,2024-12-14,2 & 3,https://bankersadda.com/caiib-brbl-exam-analysis-2024-14-december,blog,,Appointment/role of Chairman of NABARD,,not given,A1.8,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Questions on the RBI Integrated Ombudsman Scheme (reported as having the highest share),,not given,C1.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study question on FEMA,,not given,B3.2,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Turnover criteria for MSMEs,,not given,C2.1,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Ratio calculation question related to MSME,,not given,C2.1,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Minimum number of partners required in an LLP,,not given,D23.3,high
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Time limit applicable to DRT proceedings or disposal,,not given,C14.1,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Mandatory pre-deposit for filing an appeal before DRAT under the RDB Act or SARFAESI Act,,not given,C14.3,high
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Protection available to paying bank and collecting bank,,not given,B2.4,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Questions on the Negotiable Instruments Act (around 20 questions reported),20,not given,B2.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Cheque-related questions,,not given,B2.4,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Appropriation of payments under Clayton's Rule,,not given,B6.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Corporate Insolvency Resolution Process under IBC,,not given,C16.5,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Waterfall mechanism for priority of payment of debts under IBC,,not given,C16.15,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Conditions applicable to a mortgage,,not given,D24.2,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Registration of charges under the Companies Act,,not given,B7.5,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on prospectus under the Companies Act,,not given,D21.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study on promoter shareholding percentage in banks,,not given,A2.3,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the Income Tax Act,,not given,C21.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study question on partnership law,,not given,D10.1,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Liability of a partner by holding out,,not given,D12.9,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the Sale of Goods Act,,not given,D7.2,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the Limitation Act,,not given,C20.2,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Co-lending by banks and NBFCs,,not given,A6.11,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on universal bank licensing/norms,,not given,A2.1,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on Small Finance Banks,,not given,A5.8,low
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Capital and current account transactions under FEMA,,not given,B3.2,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Maximum number of nominations permitted for a bank account/deposit,,not given,A3.3,medium
2026-12,2026-12-20,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Depositor Education and Awareness Fund (DEAF) account provisions,,not given,A3.2,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study on NBFC scale-based regulatory layers,,not given,A6.4,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on FEMA,,not given,B3.2,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the MSMED Act,,not given,C2.1,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on the RBI Integrated Ombudsman Scheme,,not given,C1.1,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study question on LLP,,not given,D23.1,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Rules for appointment of a company director,,not given,D22.2,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Punishment/penalties under the Information Technology Act,,not given,D27.5,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Distinction between pledge and bailment,,not given,D5.2,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on hypothecation,,not given,B6.4,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on mortgage by conditional sale,,not given,D24.3,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Registration of a charge with the Registrar of Companies,,not given,B7.2,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,The four pillars of the Insolvency and Bankruptcy Code,4,not given,C16.3,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Age limit/requirement for a director,,not given,D22.2,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Waterfall mechanism under the Insolvency and Bankruptcy Code,,not given,C16.15,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Case study question on partnership,,not given,D10.1,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Limitation period applicable to a bill of exchange,,not given,C20.5,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Question on arbitration and conciliation,,not given,C2.8,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Major regulatory powers of the Reserve Bank of India,,not given,A3.1,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Ownership/shareholding structure of Regional Rural Banks,,not given,A5.2,medium
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Guidelines governing Asset Reconstruction Companies,,not given,C5.1,low
2026-12,2026-12-20,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026-shift-wise-exam-review/,blog,,Head/Chairperson of the Debts Recovery Appellate Tribunal,,not given,C12.6,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on FEMA,,not given,B3.2,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Term duration and age limit of a DRT Presiding Officer,,not given,C12.3,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on the Payment and Settlement Systems Act,,not given,B4.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Number of years of imprisonment/punishment under FEMA,,not given,B3.5,high
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study on partnership and Limited Liability Partnership,,not given,D10.4,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on commercial paper as a money market instrument,,not given,A3.8,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Eligibility/rules for a designated partner/director in an LLP having NRI status,,not given,D23.3,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Winding up of a banking company,,not given,A4.10,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Certified copy under the Bankers' Books Evidence Act,,not given,C17.3,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Tenure of a DRT Presiding Officer,,not given,C12.3,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on the Integrated Ombudsman Scheme and DRT,,not given,C1.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on contract law,,not given,D1.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Investment and turnover thresholds under MSME,,not given,C2.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on bailment,,not given,D4.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on the Banking Regulation Act,,not given,A1.4,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Waterfall mechanism under IBC,,not given,C16.15,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on Asset Reconstruction Companies,,not given,C4.3,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Role/orders of the Recovery Officer under the RDB Act,,not given,C15.6,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on mortgages,,not given,D24.2,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on Prevention of Money Laundering Act,,not given,B1.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Section dealing with contract of guarantee under the Indian Contract Act,,not given,D3.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on partnership law,,not given,D10.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on contract of indemnity,,not given,D2.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Net Owned Fund requirement for an Asset Reconstruction Company,,not given,C5.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Protection for acts done in good faith under the Partnership Act,,not given,D11.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Parties to a cheque under the Negotiable Instruments Act,,not given,B2.3,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Settlement of disputes between a bank and an ARC under SARFAESI,,not given,C5.9,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,"Case study question on the Consumer Protection Act, 2019",2019,not given,C19.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Profit and loss statement in bank annual accounts/balance sheet,,not given,A4.1,low
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on contract of guarantee,,not given,D3.1,medium
2025-12,2025-12-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Balance sheet format under the Third Schedule of the Banking Regulation Act,3rd Schedule,not given,A4.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Maximum age up to which a person can continue as MD and CEO of a bank,,not given,A2.6,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Minimum proportion of net profit that must be transferred to the reserve fund after staff bonus adjustments,,not given,A2.2,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Minimum period for preserving records under the Prevention of Money Laundering Act,,not given,B1.7,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Maximum tenure for which a bank Chairman and MD can be appointed at a time,,not given,A2.6,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Minimum and maximum imprisonment under Section 4 of the Prevention of Money Laundering Act,4,not given,B1.2,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Number of days within which a company must register a charge,,not given,B7.2,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on Lok Adalats,,not given,C18.1,low
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Voting majority required from the Committee of Creditors to extend the CIRP timeline,,not given,C16.9,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Turnover and investment criteria for MSME classification,,not given,C2.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Chapter-based question from the MSMED Act,,not given,C2.2,low
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Time limit to file a first appeal under the RTI Act to an officer senior to the CPIO,,not given,D26.4,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Attempt to commit an offence under the Prevention of Corruption Act,,not given,D28.3,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Name of the appellate authority under the Information Technology Act,,not given,D27.6,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Paid-up share capital or average annual turnover threshold over 3 preceding consecutive FYs that triggers mandatory conversion of a One Person Company into a private or public company,3,not given,D17.3,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Whether an appeal lies against an award passed by a Lok Adalat,,not given,C18.5,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Number of directors required in a public company,,not given,D22.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Definition of data under the Information Technology Act,,not given,D27.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Waterfall mechanism under IBC,,not given,C16.15,low
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Priority between a bank holding an equitable mortgage and another holding a registered mortgage,,not given,D24.3,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Interim compensation in cheque dishonour cases under the NI Act,,not given,B2.4,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on cheque bounce/dishonour,,not given,B2.4,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on the MSMED Act,,not given,C2.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Appeal process from DRT to DRAT,,not given,C14.2,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Statutory definition of banking under the Banking Regulation Act,,not given,A1.1,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Inspection of books by order of a court or judge under the Bankers' Books Evidence Act,,not given,C17.5,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Transfer of actionable claims under the Transfer of Property Act,,not given,D24.7,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Definition of borrower under the SARFAESI Act,,not given,C4.6,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Under which Act is CERSAI established,,not given,C7.1,high
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on unclaimed deposits,,not given,A3.2,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on the Prevention of Money Laundering Act,,not given,B1.3,medium
2025-12,2025-12-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Minimum number of directors required in a private company,,not given,D22.1,high
2025-12,2025-12-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,What term or definition is used to describe a director,,not given,D22.1,high
2025-12,2025-12-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on Payments Banks,,not given,A5.8,medium
2025-12,2025-12-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2025-12,2025-12-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Case study question on Non-Performing Assets,,not given,C4.14,medium
2025-12,2025-12-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2025-14-december/,blog,,Minimum pecuniary limit for filing cases in DRT,,not given,C11.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the old income tax regime,,not given,C21.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Definition of Base Layer under the NBFC scale-based framework,,not given,A6.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Upper Layer classification under the NBFC scale-based framework,,not given,A6.4,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Insolvency and Bankruptcy Code,,not given,C16.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on DRT and DRAT,,not given,C12.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Lok Adalats,,not given,C18.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Concept of banker's lien,,not given,B6.5,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Numerical calculation of paid-up capital,,not given,A2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Time-barred debts under the Limitation Act,,not given,C20.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Tenure of the Chairperson of DRAT,,not given,C12.6,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Limitation period for filing complaints before a consumer commission,,not given,C19.10,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Possession of pledged goods remaining with the creditor (pawnee),,not given,B6.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Section 138 of the Negotiable Instruments Act concerning dishonour of cheque,138,not given,B2.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Features of a usufructuary mortgage,,not given,D24.3,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Protection to collecting banker under Section 131 of the Negotiable Instruments Act,131,not given,B2.7,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Identifying a type of mortgage,,not given,D24.3,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on the SARFAESI Act (more than 10 questions reported),10,not given,C3.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Minimum number of woman directors required in a company,,not given,D22.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Handling a suspicious transaction detected in a minor's bank account,,not given,B1.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on CIRP under IBC,,not given,C16.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on mortgages,,not given,D24.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on DRT,,not given,C13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on MSME,,not given,C2.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,RBI power to supersede a bank's Board of Directors under Section 36 (36ACA),36,not given,A2.9,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Right or power to transfer a case from one DRT to another DRT,,not given,C15.7,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Action required by a bank upon identifying a suspicious transaction,,not given,B1.10,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Days of grace allowed on a bill of exchange or promissory note,,not given,B2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Validity period of a cheque (3 months),3 months,not given,B2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Income tax calculation for a 62-year-old pensioner with annual income of 12 lakhs,"age 62, income 12 lakhs",not given,C21.1,high
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Parties to a contract of guarantee,,not given,D3.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,"Section 124 of the Indian Contract Act, 1872 (contract of indemnity)","124, 1872",not given,D2.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Legal position of a minor under the Contract Act or Partnership Act,,not given,D13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Who must sign a banking company's balance sheet and profit and loss account,,not given,A4.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,"Clayton's Rule on appropriation of payments (Sections 59, 60, 61 of the Indian Contract Act)","59, 60, 61",not given,B6.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,DRT applicability for individuals and partnership firms,,not given,C13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,NCLT jurisdiction over companies and LLPs,,not given,C16.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,66% voting threshold of the Committee of Creditors under IBC,66%,not given,C16.12,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Maximum compensation an Ombudsman can award for mental harassment,,not given,C1.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Doctrine of indoor management in company law,,not given,D19.5,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Numerical question on authorised capital,,not given,A2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Doctrine of caveat emptor under the Sale of Goods Act,,not given,D8.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on bill of lading,,not given,D7.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Material alteration of a cheque under the Negotiable Instruments Act,,not given,B2.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Registration of hypothecation/pledge/mortgage charges with the Registrar of Companies,,not given,B7.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Charge/assignment over book debts,,not given,B6.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Nature of charge created when granting a loan against a fixed deposit receipt,,not given,B6.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Concept of warranty under the Sale of Goods Act,,not given,D8.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Local Area Banks,,not given,A5.9,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Payments Banks,,not given,A5.8,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Capital requirements for co-operative banks,,not given,A5.6,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Memorandum of Association of a company,,not given,D18.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Transfer of Property Act,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on DRT and DRAT,,not given,C12.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on payment of a cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Banking Ombudsman Scheme,,not given,C1.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Demand notice under Section 13(2) of the SARFAESI Act,13(2),not given,C6.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on legal provisions relating to a minor,,not given,D13.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Asset Reconstruction Companies,,not given,C5.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Minimum age requirement for the Chairperson of DRAT,,not given,C12.6,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Qualification or tenure of a DRT Presiding Officer,,not given,C12.3,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on the Right to Information Act,,not given,D26.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on payment of a cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on Payments Banks,,not given,A5.8,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions covering all types of mortgages,,not given,D24.3,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Corporate Insolvency Resolution Process under IBC,,not given,C16.5,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Transfer of Property Act,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,"Pecuniary/territorial jurisdiction under the Consumer Protection Act, 2019",2019,not given,C19.6,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Role and duties of a Public Information Officer under the RTI Act,,not given,D26.2,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Cheque Truncation System (CTS),,not given,D27.9,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Protection available to a bank paying a stolen cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Bank balance sheet under Schedule III of the Banking Regulation Act,Schedule III,not given,A4.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on One Person Company (OPC),,not given,D17.3,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Limitation period applicable to loans,,not given,C20.5,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on the Integrated Ombudsman Scheme,,not given,C1.3,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on keyman insurance,,not given,A3.4,low
2026-06,2026-06-14,2,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,"Question on the DRT/RDB Act (recalled with year 1983, likely 1993)",1983,not given,C11.3,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on Small Finance Banks (6-7 questions reported),6-7,not given,A5.8,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Features of an English mortgage,,not given,D24.3,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on the SARFAESI Act (10-15 questions reported),10-15,not given,C3.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on the Integrated Ombudsman Scheme (5-8 questions reported),5-8,not given,C1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on CERSAI/Central Registry,,not given,C7.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on FEMA (5-6 questions reported),5-6,not given,B3.2,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on Debts Recovery Tribunal,,not given,C12.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Requirement regarding woman directors on a company board,,not given,D22.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Maximum number of directors allowed in a public and private company,,not given,D22.1,high
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Banking Ombudsman,,not given,C1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on the Indian Contract Act,,not given,D1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Questions on SAR/Suspicious Activity or SARFAESI (10-15 questions reported),10-15,not given,B1.10,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Case study question on the Insolvency and Bankruptcy Code,,not given,C16.5,medium
2026-06,2026-06-14,3,https://www.bankersadda.com/caiib-brbl-exam-analysis-2026/,blog,,Registration of charges under the Companies Act,,not given,B7.2,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Case study question on mortgages,,not given,D24.2,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question referencing the Mohori Bibee minor's contract ruling,,not given,D1.2,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on legal provisions concerning minors,,not given,D13.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Committee of Creditors under the Insolvency and Bankruptcy Code,,not given,C16.12,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on the Information Technology Act,,not given,D27.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Tenure of a director of a banking company,,not given,A2.5,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Minimum number of members required in a public company,,not given,D17.3,high
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Minimum capital/NOF requirement for an Asset Reconstruction Company,,not given,C5.1,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Case law question on Mohori Bibee v. Dharmodas Ghose,,not given,D1.2,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on contract of bailment,,not given,D4.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on contract of indemnity,,not given,D2.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on equitable mortgage (deposit of title deeds),,not given,D24.3,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Appeal provisions/theory under the Right to Information Act,,not given,D26.4,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Case study question on the Right to Information Act,,not given,D26.1,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Period for which a bank auditor can be removed/debarred,,not given,A4.2,high
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Minimum and maximum penalty and imprisonment under FEMA and Prevention of Corruption Act,,not given,B3.5,high
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on Local Area Banks,,not given,A5.9,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on DRT and DRAT,,not given,C12.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Term defining the business of accepting deposits and lending money,,not given,A1.1,high
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on sponsor bank (in the context of RRBs),,not given,A5.2,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Meaning of conversion under the Negotiable Instruments Act,,not given,B2.7,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on the Negotiable Instruments Act,,not given,B2.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on Section 17(2) of the Banking Regulation Act/SARFAESI,17(2),not given,C6.5,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Minimum number of directors required in a public company,,not given,D22.1,high
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Minimum paid-up equity capital required for a Small Finance Bank,,not given,A2.1,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Fines/penalties for contravention under FEMA,,not given,B3.5,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Question on contract of pledge,,not given,D5.1,low
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Effect of unauthorized mixing of bailed goods by the bailee,,not given,D4.5,medium
2025-06,2025-06-28,1,https://www.bankersadda.com/?p=493762,blog,,Shareholding percentages of stakeholders in a Regional Rural Bank,,not given,A5.2,medium
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,"Question on the Insolvency and Bankruptcy Code, 2016",2016,not given,C16.1,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on FEMA,,not given,B3.2,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Minimum and maximum number of members in private and public companies,,not given,D17.3,high
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on Local Area Banks,,not given,A5.9,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Inspection powers under Section 35 of the Banking Regulation Act,35,not given,A4.6,medium
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on Small Finance Banks,,not given,A5.8,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on the National Company Law Tribunal (NCLT),,not given,C16.4,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Corporate Insolvency Resolution Process under IBC,,not given,C16.5,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Definition of a Government Company under the Companies Act,,not given,D17.3,medium
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on DRT and DRAT,,not given,C12.1,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on the Law of Limitation,,not given,C20.2,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Question on the Right to Information Act,,not given,D25.1,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Licensing provisions for banking business,,not given,A2.1,low
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Limitation period applicable to mortgages,,not given,C20.5,medium
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Provision relating to the establishment of the Reserve Bank of India,,not given,A1.3,medium
2025-06,2025-06-28,2,https://www.bankersadda.com/?p=493762,blog,,Meaning/issue of a Security Receipt under SARFAESI,,not given,C4.26,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on the Insolvency and Bankruptcy Code,,not given,C16.1,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on the Right to Information Act,,not given,D25.1,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on the Limitation Act,,not given,C20.2,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on the Board of Directors,,not given,A2.5,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Principle established in Salomon v. Salomon & Co. Ltd. (separate legal entity),,not given,D16.2,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Procedure/jurisdiction when a case involves more than one DRT,,not given,C14.1,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Adjournment/filling vacancy of a DRT Presiding Officer,,not given,C12.7,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Benefits or advantages of an equitable mortgage,,not given,D24.3,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Case study question on the Negotiable Instruments Act,,not given,B2.4,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Case study question on mortgages,,not given,D24.2,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,"Question on the Reserve Bank of India Act, 1934",,not given,A1.3,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on cheques under the NI Act,,not given,B2.2,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on Limited Liability Partnerships,,not given,D23.1,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Power to direct interim compensation under Section 143A of the Negotiable Instruments Act,143A,not given,B2.4,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Question on the Banking Regulation Act,,not given,A1.4,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Year of enactment of the Payment and Settlement Systems Act,,not given,B4.1,high
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Definition/criteria of a small company under the Companies Act,,not given,D17.3,low
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Minimum default amount required to initiate proceedings under IBC,,not given,C16.2,high
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Minimum number of woman directors required on a board,,not given,D22.1,medium
2025-06,2025-06-28,3,https://www.bankersadda.com/?p=493762,blog,,Maximum paid-up share capital ceiling/limit,,not given,A2.2,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on FEMA,,not given,B3.2,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Term duration and age limit of a DRT Presiding Officer,,not given,C12.3,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on the Payment and Settlement Systems Act,,not given,B4.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on the SARFAESI Act,,not given,C3.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Number of years of imprisonment/punishment under FEMA,,not given,B3.5,high
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study on partnership and Limited Liability Partnership,,not given,D10.4,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on commercial paper as a money market instrument,,not given,A3.8,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Eligibility/rules for a designated partner/director in an LLP having NRI status,,not given,D23.3,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Winding up of a banking company,,not given,A4.10,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Certified copy under the Bankers' Books Evidence Act,,not given,C17.3,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Tenure of a DRT Presiding Officer,,not given,C12.3,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on the Integrated Ombudsman Scheme and DRT,,not given,C1.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on contract law,,not given,D1.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Investment and turnover thresholds under MSME,,not given,C2.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on bailment,,not given,D4.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on the Banking Regulation Act,,not given,A1.4,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Waterfall mechanism under IBC,,not given,C16.15,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on Asset Reconstruction Companies,,not given,C4.3,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Role/orders of the Recovery Officer under the RDB Act,,not given,C15.6,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on mortgages,,not given,D24.2,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on Prevention of Money Laundering Act,,not given,B1.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Section dealing with contract of guarantee under the Indian Contract Act,,not given,D3.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on partnership law,,not given,D10.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on contract of indemnity,,not given,D2.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Net Owned Fund requirement for an Asset Reconstruction Company,,not given,C5.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Protection for acts done in good faith under the Partnership Act,,not given,D11.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Parties to a cheque under the Negotiable Instruments Act,,not given,B2.3,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Settlement of disputes between a bank and an ARC under SARFAESI,,not given,C5.9,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,"Case study question on the Consumer Protection Act, 2019",2019,not given,C19.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Profit and loss statement in bank annual accounts/balance sheet,,not given,A4.1,low
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on contract of guarantee,,not given,D3.1,medium
2024-12,2024-12-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Balance sheet format under the Third Schedule of the Banking Regulation Act,3rd Schedule,not given,A4.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Maximum age up to which a person can continue as MD and CEO of a bank,,not given,A2.6,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Minimum proportion of net profit that must be transferred to the reserve fund after staff bonus adjustments,,not given,A2.2,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Minimum period for preserving records under the Prevention of Money Laundering Act,,not given,B1.7,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Maximum tenure for which a bank Chairman and MD can be appointed at a time,,not given,A2.6,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Minimum and maximum imprisonment under Section 4 of the Prevention of Money Laundering Act,4,not given,B1.2,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Number of days within which a company must register a charge,,not given,B7.2,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on Lok Adalats,,not given,C18.1,low
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Voting majority required from the Committee of Creditors to extend the CIRP timeline,,not given,C16.9,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Turnover and investment criteria for MSME classification,,not given,C2.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Chapter-based question from the MSMED Act,,not given,C2.2,low
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Time limit to file a first appeal under the RTI Act to an officer senior to the CPIO,,not given,D26.4,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Attempt to commit an offence under the Prevention of Corruption Act,,not given,D28.3,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Name of the appellate authority under the Information Technology Act,,not given,D27.6,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Paid-up share capital or average annual turnover threshold over 3 preceding consecutive FYs that triggers mandatory conversion of a One Person Company into a private or public company,3,not given,D17.3,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Whether an appeal lies against an award passed by a Lok Adalat,,not given,C18.5,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Number of directors required in a public company,,not given,D22.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Definition of data under the Information Technology Act,,not given,D27.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Waterfall mechanism under IBC,,not given,C16.15,low
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Priority between a bank holding an equitable mortgage and another holding a registered mortgage,,not given,D24.3,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Interim compensation in cheque dishonour cases under the NI Act,,not given,B2.4,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on cheque bounce/dishonour,,not given,B2.4,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on the MSMED Act,,not given,C2.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Appeal process from DRT to DRAT,,not given,C14.2,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Statutory definition of banking under the Banking Regulation Act,,not given,A1.1,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Inspection of books by order of a court or judge under the Bankers' Books Evidence Act,,not given,C17.5,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Transfer of actionable claims under the Transfer of Property Act,,not given,D24.7,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Definition of borrower under the SARFAESI Act,,not given,C4.6,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Under which Act is CERSAI established,,not given,C7.1,high
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on unclaimed deposits,,not given,A3.2,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on the Prevention of Money Laundering Act,,not given,B1.3,medium
2024-12,2024-12-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Minimum number of directors required in a private company,,not given,D22.1,high
2024-12,2024-12-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,What term or definition is used to describe a director,,not given,D22.1,high
2024-12,2024-12-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on Payments Banks,,not given,A5.8,medium
2024-12,2024-12-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Question on the SARFAESI Act,,not given,C3.1,low
2024-12,2024-12-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Case study question on Non-Performing Assets,,not given,C4.14,medium
2024-12,2024-12-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2024/12/15162740/CAIIB-BRBL-Memory-Based-Paper-14-December-1.pdf,pdf,,Minimum pecuniary limit for filing cases in DRT,,not given,C11.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the old income tax regime,,not given,C21.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Definition of Base Layer under the NBFC scale-based framework,,not given,A6.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Upper Layer classification under the NBFC scale-based framework,,not given,A6.4,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Insolvency and Bankruptcy Code,,not given,C16.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on DRT and DRAT,,not given,C12.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Lok Adalats,,not given,C18.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Concept of banker's lien,,not given,B6.5,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Numerical calculation of paid-up capital,,not given,A2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Time-barred debts under the Limitation Act,,not given,C20.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Tenure of the Chairperson of DRAT,,not given,C12.6,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Limitation period for filing complaints before a consumer commission,,not given,C19.10,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Possession of pledged goods remaining with the creditor (pawnee),,not given,B6.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Section 138 of the Negotiable Instruments Act concerning dishonour of cheque,138,not given,B2.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Features of a usufructuary mortgage,,not given,D24.3,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Protection to collecting banker under Section 131 of the Negotiable Instruments Act,131,not given,B2.7,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Identifying a type of mortgage,,not given,D24.3,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on the SARFAESI Act (more than 10 questions reported),10,not given,C3.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Minimum number of woman directors required in a company,,not given,D22.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Handling a suspicious transaction detected in a minor's bank account,,not given,B1.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on CIRP under IBC,,not given,C16.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on mortgages,,not given,D24.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on DRT,,not given,C13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on MSME,,not given,C2.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,RBI power to supersede a bank's Board of Directors under Section 36 (36ACA),36,not given,A2.9,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Right or power to transfer a case from one DRT to another DRT,,not given,C15.7,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Action required by a bank upon identifying a suspicious transaction,,not given,B1.10,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Days of grace allowed on a bill of exchange or promissory note,,not given,B2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Validity period of a cheque (3 months),3 months,not given,B2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Income tax calculation for a 62-year-old pensioner with annual income of 12 lakhs,"age 62, income 12 lakhs",not given,C21.1,high
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Parties to a contract of guarantee,,not given,D3.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,"Section 124 of the Indian Contract Act, 1872 (contract of indemnity)","124, 1872",not given,D2.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Legal position of a minor under the Contract Act or Partnership Act,,not given,D13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Who must sign a banking company's balance sheet and profit and loss account,,not given,A4.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,"Clayton's Rule on appropriation of payments (Sections 59, 60, 61 of the Indian Contract Act)","59, 60, 61",not given,B6.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,DRT applicability for individuals and partnership firms,,not given,C13.1,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,NCLT jurisdiction over companies and LLPs,,not given,C16.4,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,66% voting threshold of the Committee of Creditors under IBC,66%,not given,C16.12,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Maximum compensation an Ombudsman can award for mental harassment,,not given,C1.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Doctrine of indoor management in company law,,not given,D19.5,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Numerical question on authorised capital,,not given,A2.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Doctrine of caveat emptor under the Sale of Goods Act,,not given,D8.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on bill of lading,,not given,D7.1,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Material alteration of a cheque under the Negotiable Instruments Act,,not given,B2.5,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Registration of hypothecation/pledge/mortgage charges with the Registrar of Companies,,not given,B7.2,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Charge/assignment over book debts,,not given,B6.2,low
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Nature of charge created when granting a loan against a fixed deposit receipt,,not given,B6.3,medium
2026-06,2026-06-14,1,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Concept of warranty under the Sale of Goods Act,,not given,D8.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Local Area Banks,,not given,A5.9,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Payments Banks,,not given,A5.8,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Capital requirements for co-operative banks,,not given,A5.6,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Memorandum of Association of a company,,not given,D18.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Transfer of Property Act,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the SARFAESI Act,,not given,C3.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on DRT and DRAT,,not given,C12.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on payment of a cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Banking Ombudsman Scheme,,not given,C1.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Demand notice under Section 13(2) of the SARFAESI Act,13(2),not given,C6.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on legal provisions relating to a minor,,not given,D13.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Asset Reconstruction Companies,,not given,C5.1,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Minimum age requirement for the Chairperson of DRAT,,not given,C12.6,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Qualification or tenure of a DRT Presiding Officer,,not given,C12.3,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on the Right to Information Act,,not given,D26.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on the SARFAESI Act,,not given,C6.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on payment of a cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on Payments Banks,,not given,A5.8,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions covering all types of mortgages,,not given,D24.3,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Corporate Insolvency Resolution Process under IBC,,not given,C16.5,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Transfer of Property Act,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,"Pecuniary/territorial jurisdiction under the Consumer Protection Act, 2019",2019,not given,C19.6,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Role and duties of a Public Information Officer under the RTI Act,,not given,D26.2,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Cheque Truncation System (CTS),,not given,D27.9,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Protection available to a bank paying a stolen cheque,,not given,B2.4,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Bank balance sheet under Schedule III of the Banking Regulation Act,Schedule III,not given,A4.1,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on One Person Company (OPC),,not given,D17.3,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Limitation period applicable to loans,,not given,C20.5,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on the Integrated Ombudsman Scheme,,not given,C1.3,medium
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on keyman insurance,,not given,A3.4,low
2026-06,2026-06-14,2,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,"Question on the DRT/RDB Act (recalled with year 1983, likely 1993)",1983,not given,C11.3,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on Small Finance Banks (6-7 questions reported),6-7,not given,A5.8,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Features of an English mortgage,,not given,D24.3,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on the SARFAESI Act (10-15 questions reported),10-15,not given,C3.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on the Integrated Ombudsman Scheme (5-8 questions reported),5-8,not given,C1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on CERSAI/Central Registry,,not given,C7.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on FEMA (5-6 questions reported),5-6,not given,B3.2,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on Debts Recovery Tribunal,,not given,C12.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Requirement regarding woman directors on a company board,,not given,D22.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Maximum number of directors allowed in a public and private company,,not given,D22.1,high
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Banking Ombudsman,,not given,C1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on the Indian Contract Act,,not given,D1.1,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Questions on SAR/Suspicious Activity or SARFAESI (10-15 questions reported),10-15,not given,B1.10,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Case study question on the Insolvency and Bankruptcy Code,,not given,C16.5,medium
2026-06,2026-06-14,3,https://www.bankersadda.com/wp-content/uploads/multisite/2026/06/14173302/CAIIB-BRBL-Memory-Based-Paper-2026-14-June-2026.pdf,pdf,,Registration of charges under the Companies Act,,not given,B7.2,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question about the Appellate Authority under the Integrated Ombudsman Scheme,,not given,C1.5,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the punishment/imprisonment term under the PMLA Act,"Min 3 years, max 7 years",Min 3 years and max 7 years,B1.2,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on NBFC regulatory layers,,not given,A6.4,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on Section 12(1) of the Banking Regulation Act 1949,Section 12(1),not given,A2.2,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question asking the meaning of an allonge in negotiable instruments,,not given,B2.2,high
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question based on NBFCs,,not given,A6.4,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the 30-day timeline for a Lok Adalat complaint,30 days,30 days,C18.3,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the appeal period from NCLAT to the Supreme Court,45 days,up to 45 days,C16.5,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on paid-up capital,,not given,A2.2,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the parties to a contract of indemnity,,not given,D2.1,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on a minor in a partnership under Section 30,Section 30,not given,D13.1,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the appeal period to the Central Government against licence cancellation by RBI,30 days,30 days,A2.1,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Case study question on negotiable instruments,,not given,B2.1,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the MSME Development Act 2006,2006,not given,C2.1,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on possession held by the bailee in a contract of bailment,,not given,D4.2,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on capital account transactions under FEMA,,not given,B3.1,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the record retention period under the PMLA Act,5 years,5 years,B1.7,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on warranty under contract/sale of goods law,,not given,D8.1,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on Small Finance Bank registration,,not given,A2.1,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on a public limited company,,not given,D17.3,low
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the turnover threshold for medium enterprises,250 crore,250 crore,C2.1,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on the authority issuing the ARC registration certificate,,RBI,C5.1,medium
2024-12,2024-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024-14-december,blog,,Question on Chapter V of the MSME Development Act,,not given,C2.7,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on conditions and warranties,,not given,D8.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the rights of an unpaid seller,,not given,D9.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on contract of agency,,not given,D6.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on features of a Limited Liability Partnership (LLP),,not given,D23.2,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the NBFC Upper Layer,,not given,A6.4,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on NBFC registration with RBI under Section (IA) as printed,Section (IA),RBI,A6.3,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the District Consumer Protection Council head,,DM,C19.4,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on surety liability under Section 128,Section 128,not given,D3.4,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,"Question on cash transaction limit (printed as ""Cast Transaction Limit"")",,not given,B1.7,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the Prevention of Money Laundering Act (PMLA),,not given,B1.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the NBFC Base Layer,,not given,A6.4,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on appeals relating to DRT,,not given,C14.2,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on Lok Adalat,,not given,C18.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on NBFC regulatory structure,,not given,A6.4,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on director tenure,,not given,D22.2,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Case study question on the Banking Ombudsman,,not given,C1.3,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Questions on the Ombudsman Scheme (noted as 5 to 6 questions),5 to 6 questions,not given,C1.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on delayed payments to MSMEs,,not given,C2.7,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on contract of guarantee,,not given,D3.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Questions on the Partnership Act (noted as 10 questions),10 questions,not given,D10.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on appeal period from NCLT to NCLAT,,not given,C16.5,medium
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on DICGC,,not given,A3.2,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on the FEMA Act,,not given,B3.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Question on bailment,,not given,D4.1,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Case study question on NPAs,,not given,C4.14,low
2024-12,2024-12-14,Shift 2 & 3,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2024,blog,,Case study question on a company,,not given,D16.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on penalties under the FEMA Act,,not given,B3.5,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on authorised dealers under the FEMA Act,,not given,B3.3,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on CERSAI under the SARFAESI Act,,not given,C7.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on ARC regulation under the SARFAESI Act,,not given,C5.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on security receipts under the SARFAESI Act,,not given,C5.5,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the Payment and Settlement Systems Act 2007,2007,not given,B4.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on contract of indemnity,,not given,D2.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on contract of guarantee,,not given,D3.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on bailment,,not given,D4.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on pledge,,not given,D5.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the waterfall mechanism under IBC 2016,2016,not given,C16.15,medium
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the Prevention of Money Laundering Act (PMLA),,not given,B1.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on partnership law,,not given,D10.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on Limited Liability Partnership (LLP),,not given,D23.1,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on parties to a cheque,,not given,B2.3,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on Cheque Truncation System (CTS) rules,,not given,D27.9,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the Banking Regulation Act 1949,1949,not given,A1.4,low
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on revised 2025 MSME classification limits,2025,not given,C2.1,medium
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on settlement of disputes between a bank and an ARC,,not given,C5.9,medium
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,"Case study question on the Consumer Protection Act 2019 (printed as ""COPA Act, 2019"")",2019,not given,C19.1,medium
2025-12,2025-12-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on balance sheet and profit/loss account,,not given,A4.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the waterfall mechanism under IBC 2016,2016,not given,C16.15,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the reserve fund under the Banking Regulation Act 1949,1949,not given,A2.2,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the PMLA Act,,not given,B1.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on charge registration under the Companies Act 2013,2013,not given,B7.5,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on Lok Adalat,,not given,C18.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on revised 2025 MSME classification limits,2025,not given,C2.1,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on consumer dispute appeals under the Consumer Protection Act,,not given,C19.7,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the RTI Act,,not given,D25.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on contract of guarantee under the Indian Contract Act 1872,1872,not given,D3.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on contract of indemnity under the Indian Contract Act 1872,1872,not given,D2.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on interim compensation under the Negotiable Instruments Act,,not given,B2.4,medium
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the Bankers' Books Evidence Act,,not given,C17.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on mortgages,,not given,D24.2,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on Debt Recovery Tribunal (DRT),,not given,C13.1,low
2025-12,2025-12-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on unclaimed deposits under the Banking Regulation Act 1949,1949,not given,A3.2,medium
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on a designated partner/director in an LLP having NRI status,,not given,D23.3,medium
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on winding up of a bank,,not given,A4.10,low
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,"Question on certified copies under the Bankers' Books Evidence Act (printed as ""Bankers Boom Act"")",,not given,C17.3,medium
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on tenure of the DRT Presiding Officer,,not given,C12.3,medium
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on the Ombudsman Scheme,,not given,C1.1,low
2025-12,2025-12-14,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025,blog,,Question on DRT,,not given,C13.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the minimum and maximum number of members in a public company,,not given,D17.3,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Questions on IBC 2016 (noted as 10 to 15 questions),10 to 15 questions,not given,C16.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Questions on FEMA (noted as 5 to 6 questions),5 to 6 questions,not given,B3.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Questions on Local Area Banks (noted as 2 questions),2 questions,not given,A5.9,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,"Question on a section of FEMA (line truncated as ""FEMA Sect"")",,not given,B3.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on right of set-off,,not given,B6.6,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on right of appropriation,,not given,B6.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on age limit of the DRAT Chairperson,,not given,C12.6,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on Section 35 of the Banking Regulation Act,Section 35,not given,A4.6,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the Corporate Insolvency Resolution Process (CIRP),,not given,C16.5,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on Small Finance Banks,,not given,A5.8,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on Payments Banks,,not given,A5.8,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on FEMA 1999,1999,not given,B3.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the SARFAESI Act 2002,2002,not given,C3.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the Law of Limitation,,not given,C20.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on security receipts,,not given,C5.5,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Questions on the RTI Act (noted as 3 to 5 questions),3 to 5 questions,not given,D25.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on new bank licensing under Section 22 of the Banking Regulation Act,Section 22,Section 22 of BR Act,A2.1,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on banker's lien,,not given,B6.5,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the public notice period for a minor attaining majority in a partnership,6 months,6 months,D13.2,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on simple mortgage under Section 58(b),Section 58(b),not given,D24.3,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on promoter contribution for a Payments Bank,,not given,A5.8,medium
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on the MSME Act 2006,2006,not given,C2.1,low
2025-06,2025-06-28,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2025-shift-2,blog,,Question on differentiated banks,,not given,A5.8,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the NBFC Base Layer,,not given,A6.4,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on banker's lien,,not given,B6.5,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on compensation limit for mental harassment under Integrated Ombudsman Scheme 2021,1 lakh,1 lakh,C1.5,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on Lok Adalat,,not given,C18.1,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the limitation period for a foreclosure suit under the Limitation Act,30 years,30 years,C20.5,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the doctrine of ultra vires under the Companies Act,,not given,D19.1,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the requirement for a woman director on a company board,1,1,D22.1,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Case study question on IBC,,not given,C16.5,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on transfer of possession in a pledge,,not given,D5.1,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the Negotiable Instruments Act,,not given,B2.1,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on Section 148 of the Negotiable Instruments Act,Section 148,not given,B2.4,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on usufructuary mortgage,,not given,D24.3,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on the SARFAESI Act,,not given,C3.1,low
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on terms and tenure of the DRAT Chairperson,,not given,C12.6,medium
2026-06,2026-06-14,Shift 1,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-1,blog,,Question on terms and tenure of the DRT Presiding Officer,,not given,C12.3,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on Asset Reconstruction Companies (ARC),,not given,C5.1,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the RTI Act 2005,2005,not given,D25.1,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the Integrated Ombudsman Scheme 2021,2021,not given,C1.1,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on mortgages,,not given,D24.2,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on RBI inspection under Section 35 of the Banking Regulation Act,Section 35,not given,A4.6,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on Articles of Association (AOA),,not given,D18.2,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the rights of an indemnity holder,,not given,D2.1,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the minimum qualifying age of the Chairperson,,not given,C12.6,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on contract of guarantee covering Sections 126 to 147,Sections 126 to 147,not given,D3.1,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on types of cheques involving Rs 15 lakh deposited into a customer account,15 lakh,not given,B2.2,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on One-Person Company,,not given,D17.3,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on paid-up capital requirement for a Small Finance Bank,,not given,A2.2,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on paid-up capital requirement for a Local Area Bank,,not given,A5.9,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the Limitation Act,,not given,C20.1,low
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on qualification of a DRT Presiding Officer,,not given,C12.3,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the minimum debt amount for approaching DRT,,not given,C13.1,medium
2026-06,2026-06-14,Shift 2,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-exam-analysis-2026-shift-2,blog,,Question on the Central Registry,,not given,C7.1,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on the definition of negotiable instrument under Section 13 of the NI Act 1881,Section 13,not given,B2.1,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question asking whether the right to appropriation is used in the banking sector,,not given,B6.1,high
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on whether the Information Technology Act 2000 applies to government agencies,2000,not given,D27.1,high
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on fine and imprisonment under Section 4 of the PMLA 2002,Section 4,not given,B1.2,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on minimum paid-up capital for a Local Area Bank (printed with typo as 95 Cr),95 Cr (as printed),95 Cr (as printed),A5.9,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on DRT under Section 3 of the RDB Act,Section 3,not given,C12.1,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on DRAT under Section 8 of the RDB Act,Section 8,not given,C12.5,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question asking who can initiate CIRP under the IBC 2016,2016,not given,C16.6,high
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on the Resolution Professional under Section 22 of the IBC,Section 22,not given,C16.13,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on limitation period for mortgages,,not given,C20.5,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on the establishment year of the Payment and Settlement Systems Act,2007,2007,B4.1,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on sections under the SARFAESI Act 2002,2002,not given,C3.1,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Questions related to cheques,,not given,B2.4,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on the definition of asset,,not given,C4.11,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on the definition of borrower,,not given,C4.6,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on contract of indemnity,,not given,D2.1,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on response period under the RTI Act 2005,2005,not given,D26.3,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on specified transactions under the PMLA Act,,not given,B1.7,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Case study question on NBFCs,,not given,A6.4,low
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Question on NBFCs in the Middle Layer,,not given,A6.4,medium
,,,https://www.pw.live/jaiib-caiib/exams/caiib-brbl-memory-based-questions,blog,,Questions on warranties under the Sale of Goods Act 1930,1930,not given,D8.1,medium
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statements accurately define banking business under Section 5(b) of the Banking Regulation Act, 1949?",Section 5(b); 1949,not given,A1.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which entities are allowed under Section 49A of the Banking Regulation Act to accept deposits withdrawable by cheque?,Section 49A,not given,A3.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which trading or dealing activities are barred for banks under Section 8 of the Banking Regulation Act?,Section 8,not given,A1.4,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,What extra paid-up capital must a bank hold if all branches are in one state outside Mumbai and Kolkata?,options: Rs 1000/1500; Rs 25000/10000; Rs 10000/25000; Rs 20000/25000; Rs 100000/125000,not given,A2.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"What ratio relationship is required between a banking company's authorised, subscribed, and paid-up capital?",options: 50%; 25%; 100%,not given,A2.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which statements correctly describe the capital and RBI deposit rules for a foreign banking company operating in India?,20% of annual profit,not given,A2.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which statement is incorrect regarding a banking company's right to acquire or deal in immovable property?,,not given,A1.4,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statement is accurate regarding RBI's inspection, information-calling, auditor, and restriction powers under the Banking Regulation Act?",,not given,A4.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Calculate the minimum capital for an Indian bank headquartered in Lucknow with two extra branches in other UP districts (neither Mumbai nor Kolkata).,"principal Rs 100000; same district Rs 10000; elsewhere in state Rs 25000; options: Rs 110000, Rs 150000, Rs 160000, Rs 135000",not given,A2.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,To which types of cooperative societies does the Banking Regulation Act not apply?,,not given,A1.7,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which members make up the Central Board of the Reserve Bank of India?,up to 4 Deputy Governors; 4 local board directors,not given,A1.3,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Case study: XYZ Bank has CRAR of 8.7% (FY22-23), 9.2% (FY23-24), 9.3% (FY24-25) and Net NPA of 4.6% (FY24-25). Can it pay a 45% dividend under RBI's payout matrix?","CRAR 8.7%, 9.2%, 9.3%; Net NPA 4.6%; proposed dividend 45%; matrix ceiling 5%",not given,A3.10,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,From which source or reserve must a bank declare and pay its dividend?,,not given,A4.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which statements correctly explain the voting-rights ceiling and prior RBI approval threshold for major shareholding in a bank?,26% voting rights; 5% major shareholding; 15% example,not given,A2.3,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which statements about transferring profits to the reserve fund and reporting appropriations to RBI are correct?,20% of annual profit; 21 days; CRAR 9%,not given,A2.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statements on voluntary bank amalgamation, government-ordered amalgamation, and maximum moratorium period are correct?",1/3rd shareholders; 12 months,not given,A4.9,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"If Mr. Mehta validly holds 24% voting equity in a bank with all approvals, what is the maximum voting right he may legally exercise?","24% holding; options: 10%, 15%, 24%, 26%, no limit",not given,A2.3,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Case study: What is the maximum permitted tenure for Mr. Rajesh Mehta as MD and CEO of Sunrise Bank under RBI norms?,"options: 10, 12, 13, 15 years, no limit",not given,A2.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Case study: After completing 15 years as MD and CEO of Sunrise Bank, when can Mr. Rajesh Mehta be reappointed?",15 years; options: 3-year or 5-year cooling period,not given,A2.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Case study: During the three-year cooling period after stepping down, may Mr. Rajesh Mehta take an advisory role in Sunrise Bank or its group?",3-year cooling period,not given,A2.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Case study: If Mr. Rajesh Mehta were also a promoter or major shareholder, how many years could he serve as MD and CEO without special RBI approval?","options: 10, 12, 15 years, unlimited",not given,A2.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statements regarding Regional Rural Banks (RRBs) establishment, shareholding, regulations, and director vacancy are true?","Section 3; 50% Central Govt, 15% State Govt, 35% Sponsor Bank; 3 board meetings",not given,A5.2,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statements regarding temporary branches under 30 days, rejected licence business, revocation appeals, and share brokerage limits are true?",30 days; 2.5% brokerage,not given,A2.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statement is false regarding NBFC registration exemptions for SEBI-regulated firms, chit companies, insurers, and HFCs?",Chit Funds Act 1982,not given,A6.3,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,"Which statements regarding permitted securities, property dealings, insurance/leasing, and excluded service firms for NBFCs are true?",,not given,A6.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,What is the minimum paid-up capital and reserves required for a co-operative bank to start or continue banking operations?,"options: Rs 50000, Rs 80000, Rs 1 lakh, Rs 5 lakh, Rs 10 lakh",not given,A5.6,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,What minimum paid-up equity capital does Munmun Financial Services need to start a payments bank in India?,"options: Rs 50 cr, Rs 100 cr, Rs 150 cr, Rs 200 cr, Rs 500 cr",not given,A5.8,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,What was the official alternative name for the first Narasimham Committee?,,not given,A7.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which channel is not listed as an permitted mode for foreign banks to operate in India?,49% foreign investment,not given,A2.1,high
,,,https://www.oliveboard.in/blog/caiib-brbl-previous-year-paper/,blog,,Which statements about the 2018 Negotiable Instruments Act amendments on interim compensation and appeal deposits are false?,2018 amendment; Section 143/148A; Section 138; Section 357 CrPC; 30 days; 45 days; 20% deposit,not given,B2.4,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which authorities exercise control over banks in India from opening through winding up?,,not given,A1.6,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Under which legal organisational categories do banks in India operate?,,not given,A1.2,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which statement does not correctly reflect the definition of banking under Section 5(b) of the Banking Regulation Act?,Section 5(b) (text mistakenly prints 1934),not given,A1.1,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which category of entity is prohibited from accepting deposits withdrawable by cheque?,,not given,A3.2,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which category of entity is barred from accepting deposits from the general public?,,not given,A3.2,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which statement is incorrect regarding licensing and the mandatory or restricted use of the word bank under the Banking Regulation Act?,,not given,A2.1,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which business activity other than banking are banks prohibited from undertaking?,,not given,A1.4,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,Which pairing of bank category with its founding legislation is incorrect?,SBI Act 1955; Nationalisation Acts 1970 & 1980; RRB Act 1976; Subsidiary Banks Act 1959,not given,A1.2,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,What type of legal organisation are co-operative banks classified as?,,not given,A5.6,high
,,,https://www.oliveboard.in/blog/caiib-pyps/,blog,,"Which statement incorrectly describes a statutory purpose for which RBI was created under the RBI Act, 1934?",RBI Act 1934,not given,A1.3,high
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Comparison between pledge and bailment,,not given,D5.1,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Hypothecation concept,,not given,B6.4,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Mortgage by conditional sale,,not given,D24.3,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,FEMA provisions (Module B),,not given,B3.2,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,MSME Act provisions (Module C),,not given,C2.1,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,RBI Integrated Ombudsman Scheme (Module C),,not given,C1.1,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on NBFC scale-based regulatory layers,,not given,A6.4,medium
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Registration of charge with the Registrar of Companies,,not given,B7.2,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Age requirement or limit for a director,,not given,D22.2,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Appointment of directors (Module D),,not given,D22.2,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Punishment or penalties under the Information Technology Act,,not given,D27.5,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Four institutional pillars of the Insolvency and Bankruptcy Code,4 pillars,not given,C16.3,medium
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Waterfall priority mechanism under IBC,,not given,C16.15,low
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on Limited Liability Partnership (LLP),,not given,D23.1,medium
2026-12,2026-12-20,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on Indian Partnership Act,,not given,D10.1,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on collecting banker and paying banker duties and protections,,not given,B2.7,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,"Micro, Small and Medium Enterprises (MSME)",,not given,C2.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Ombudsman / Integrated Ombudsman Scheme,,not given,C1.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Foreign Exchange Management Act (FEMA),,not given,B3.2,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,"Negotiable Instruments Act, 1881",1881,not given,B2.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Bank audit and publication of audit reports,,not given,A4.2,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal (DRT),,not given,C12.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Appellate Tribunal (DRAT),,not given,C12.5,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Number of partners required in an LLP,,not given,D23.3,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mortgage by conditional sale,,not given,D24.3,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Clayton's Rule on appropriation of payments,,not given,B6.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,SARFAESI Act provisions,,not given,C6.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Corporate Insolvency Resolution Process (CIRP),,not given,C16.5,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mandatory pre-deposit for filing an appeal before DRAT,,not given,C14.3,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Waterfall mechanism for debt priority,,not given,C16.15,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Income Tax Act provisions,,not given,C21.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Indian Partnership Act provisions,,not given,D10.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Interim compensation under Section 143A of the Negotiable Instruments Act,Section 143A,not given,B2.4,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Winding up of banks,,not given,A4.10,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,MSME classification based on investment and turnover thresholds,,not given,C2.1,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Udyam Registration Portal,,not given,C2.5,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Payment and Settlement Systems (PSS) Act,,not given,B4.1,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Non-Resident Indian (NRI) status and conditions,,not given,B3.1,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Number of nominees allowed under Section 45Z of the Banking Regulation Act,Section 45Z,not given,A3.3,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Net Owned Fund requirement for Universal Banks,,not given,A2.1,medium
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Co-lending arrangements between banks and NBFCs,,not given,A6.11,low
2026-12,2026-12-20,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study based on RUSH (recalled label as printed),,not given,A1.4,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mortgage,,not given,B5.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Paid-up share capital requirements,,not given,A2.2,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,NBFC upper layer under scale-based regulation,,not given,A6.4,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal (DRT),,not given,C12.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Income tax case study calculating tax for a 63-year-old pensioner with Rs 12 lakh annual income,age 63 years; annual income Rs 12 lakh,not given,C21.1,medium
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study based on a Lok Adalat award,,not given,C18.5,medium
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Definition of a small company,,not given,D17.3,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Time-barred debt,,not given,C20.2,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Bankers' Books Evidence Act,,not given,C17.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Period of limitation under the Limitation Act,,not given,C20.5,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on Asset Reconstruction Company (ARC) under SARFAESI Act,,not given,C5.1,medium
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Conditions and warranties under Sale of Goods Act,,not given,D8.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of guarantee,,not given,D3.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of bailment,,not given,D4.1,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Usufructuary mortgage,,not given,D24.3,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Ombudsman award,,not given,C1.5,low
2026-06,2026-06-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Prevention of Corruption Act,,not given,D28.3,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Types of mortgage,,not given,D24.3,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Doctrine of sufficient cause under the Limitation Act,,not given,C20.3,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Applicability of the SARFAESI Act,,not given,C9.1,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Central Registrar under SARFAESI,,not given,C7.2,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the Consumer Protection Act,,not given,C19.1,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Private and public key cryptography under the Information Technology Act,,not given,D27.4,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Case study on the Right to Information Act, 2005",2005,not given,D26.4,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on payment of a cheque,,not given,B2.4,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Case study on the Payment and Settlement Systems Act, 2007",2007,not given,B4.1,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal (DRT),,not given,C12.1,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Banking Regulation Act, 1949",1949,not given,A1.4,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Unpaid seller under the Sale of Goods Act, 1930",1930,not given,D9.1,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,NBFC capital requirements,,not given,A6.6,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Assignment as a mode of charge,,not given,B6.2,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Universal bank licensing,,not given,A2.1,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Filing a complaint before a consumer commission,,not given,C19.6,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Transfer of Property Act, 1882",1882,not given,D24.2,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Transfer of an RTI request from one public authority to another,,not given,D26.2,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Cheque and cheque clearing,,not given,B2.4,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Relationship between insurer and insured as a contract of indemnity,,not given,D2.2,medium
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Collecting banker duties and protection,,not given,B2.7,low
2026-06,2026-06-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Holder for value under the Negotiable Instruments Act,,not given,B2.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Small Finance Bank guidelines,,not given,A2.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,SARFAESI Act,,not given,C6.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,English mortgage,,not given,D24.3,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,CERSAI,,not given,C7.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,FEMA,,not given,B3.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Integrated Ombudsman Scheme (IOS),,not given,C1.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,DRT,,not given,C12.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Ombudsman,,not given,A3.9,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Woman director requirement,,not given,D22.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Maximum number of directors in a public company,,not given,D22.1,medium
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Maximum number of directors in a private company,,not given,D22.1,medium
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Indian Contract Act,,not given,D1.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Mortgage,,not given,B5.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on Insolvency and Bankruptcy Code (IBC),,not given,C16.5,medium
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Security receipts (SR),,not given,C4.26,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Asset reconstruction / SAR,,not given,C5.7,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,FEMA provisions,,not given,B3.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal (DRT),,not given,C12.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Ombudsman,,not given,A3.9,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,CERSAI registration,,not given,C7.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Types of mortgage,,not given,D24.3,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Insolvency and Bankruptcy Code (IBC),,not given,C16.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Women director requirements,,not given,D22.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Small Finance Bank guidelines,,not given,A2.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,SARFAESI enforcement,,not given,C6.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Essentials of the Contract Act,,not given,D1.2,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Integrated Ombudsman Scheme regulations,,not given,C1.1,low
2026-06,2026-06-14,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Director count limits for public and private companies,,not given,D22.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on SARFAESI Act,,not given,C6.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on FEMA,,not given,B3.2,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Age limit and tenure of DRT Presiding Officer,,not given,C12.3,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Payment and Settlement Systems,,not given,B4.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,SARFAESI Act,,not given,C6.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Punishment/penalties under FEMA,,not given,B3.5,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on Partnership Act and LLP,,not given,D10.4,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Commercial paper,,not given,A3.8,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Director/designated partner in an LLP with NRI status,,not given,D23.3,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Winding up of a bank,,not given,A4.10,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Certified copy under the Bankers' Books Evidence Act,,not given,C17.3,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Tenure of DRT Presiding Officer,,not given,C12.3,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Ombudsman Scheme and DRT,,not given,C1.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract Act,,not given,D1.2,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,MSME limits,,not given,C2.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Bailment,,not given,D4.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Regulation Act,,not given,A1.4,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Waterfall priority mechanism,,not given,C16.15,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Asset Reconstruction Company (ARC),,not given,C5.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Recovery Officer under RDBA,,not given,C15.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mortgage,,not given,B5.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Prevention of Money Laundering Act (PMLA),,not given,B1.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Statutory sections relating to guarantee,,not given,D3.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Partnership Act,,not given,D10.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of indemnity,,not given,D2.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum Net Owned Fund for an Asset Reconstruction Company,,not given,C5.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Acts done in good faith under the Partnership Act,,not given,D12.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Cheque and the parties involved,,not given,B2.3,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Dispute settlement between a bank and an ARC,,not given,C5.9,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,"Case study on the Consumer Protection Act, 2019",2019,not given,C19.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Bank balance sheet and profit and loss account,,not given,A4.1,low
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on contract of guarantee,,not given,D3.1,medium
2025-12,2025-12-14,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Third Schedule of the Banking Regulation Act,Third Schedule,not given,A4.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Maximum age to continue serving as MD and CEO of a bank,,not given,A2.6,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum transfer from net profit to the reserve fund,,not given,A2.2,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Record preservation period under PMLA,,not given,B1.7,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Tenure of bank Chairman and Managing Director,,not given,A2.6,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum and maximum imprisonment under Section 4 of PMLA,Section 4,not given,B1.2,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Time limit for a company to register a charge,,not given,B7.5,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Lok Adalat,,not given,C18.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Committee of Creditors majority required to extend the CIRP period,,not given,C16.9,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,MSME investment and turnover thresholds,,not given,C2.1,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Chapters under the MSMED Act,,not given,C2.2,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Appeal time limit under the RTI Act,,not given,D26.4,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Attempt to commit an offence under the Prevention of Corruption Act,,not given,D28.3,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Appellate authority under the Information Technology Act,,not given,D27.6,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Conversion of a One Person Company into a private or public company,,not given,D17.3,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Appeal against a Lok Adalat award,,not given,C18.5,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Number of directors in a public company,,not given,D22.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Definition of data under the IT Act,,not given,D27.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Waterfall priority mechanism,,not given,C16.15,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Priority between an equitable mortgage and a registered mortgage,,not given,C10.4,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Interim compensation under NI Act,,not given,B2.4,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on cheque bounce,,not given,B2.4,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the MSMED Act,,not given,C2.1,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Appeals from DRT to DRAT,,not given,C14.2,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Definition of banking,,not given,A1.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Meaning of judge under the Bankers' Books Evidence Act,,not given,C17.1,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Transfer of an actionable claim,,not given,D24.7,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Definition of borrower,,not given,C4.6,low
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Governing statute for CERSAI,,not given,C7.1,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on unclaimed deposits,,not given,A3.2,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on PMLA,,not given,B1.1,medium
2025-12,2025-12-14,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum number of directors in a private company,,not given,D22.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on mortgage,,not given,B5.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mohori Bibee case on minor's contract,,not given,D1.2,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Law relating to minors,,not given,D1.2,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Committee of Creditors under IBC,,not given,C16.12,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Information Technology Act,,not given,D27.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Tenure of a banking director,,not given,A2.5,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum number of members in a public company,,not given,D17.3,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Capital requirement for an Asset Reconstruction Company,,not given,C5.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mohori Bibee v. Dharmodas Ghose landmark case,,not given,D1.2,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of bailment,,not given,D4.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of indemnity,,not given,D2.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Equitable mortgage,,not given,D24.3,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,RTI appellate theory,,not given,D26.4,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the RTI Act,,not given,D26.4,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the SARFAESI Act,,not given,C6.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Period or power to remove an auditor,,not given,A4.2,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum and maximum penalties and imprisonment under FEMA and Prevention of Corruption Act,,not given,B3.5,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Local Area Banks,,not given,A5.9,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal and Appellate Tribunal,,not given,C12.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Term for an institution that accepts deposits and lends money,,not given,A1.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Sponsor bank,,not given,A5.2,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Meaning of conversion under the Negotiable Instruments Act,,not given,B2.7,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Overview of the Negotiable Instruments Act,,not given,B2.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Section 17(2) of the Negotiable Instruments Act,Section 17(2),not given,B2.2,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum number of directors in a public company,,not given,D22.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Paid-up capital requirement for a Small Finance Bank,,not given,A2.1,medium
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Fine and penalty details under FEMA,,not given,B3.5,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Contract of pledge,,not given,D5.1,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Mixing of goods by a bailee,,not given,D4.5,low
2025-06,,Shift 1,https://www.oliveboard.in/blog/?p=205428,blog,,Shareholding percentage of stakeholders in Regional Rural Banks,,not given,A5.2,medium
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,"Insolvency and Bankruptcy Code, 2016",2016,not given,C16.2,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,FEMA,,not given,B3.2,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,SARFAESI Act,,not given,C6.1,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Section 35 of the Banking Regulation Act,Section 35,not given,A4.6,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Establishment provision for RBI,,not given,A1.3,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum and maximum number of members in private and public companies,,not given,D17.3,medium
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Definition of a government company,,not given,D17.3,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Local Area Bank,,not given,A5.9,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Small Finance Bank,,not given,A2.1,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Banking business,,not given,A1.1,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Security receipt,,not given,C4.26,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,National Company Law Tribunal (NCLT),,not given,C16.5,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Corporate Insolvency Resolution Process (CIRP),,not given,C16.5,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Tribunal (DRT),,not given,C12.1,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Debt Recovery Appellate Tribunal (DRAT),,not given,C12.5,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,General provisions of the RTI Act,,not given,D25.1,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the RTI Act,,not given,D26.4,medium
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Limitation period in the context of legal claims,,not given,C20.2,low
2025-06,,Shift 2,https://www.oliveboard.in/blog/?p=205428,blog,,Limitation period for mortgage claims,,not given,C20.5,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Insolvency and Bankruptcy Code (IBC),,not given,C16.2,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Right to Information Act (RTI),,not given,D25.1,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Limitation Act,,not given,C20.2,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Board of Directors provisions and structure,,not given,A2.5,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Salomon v. Salomon & Co. landmark company law case,,not given,D16.2,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Handling DRT jurisdiction when a case is filed in more than one tribunal,,not given,C13.1,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Role of the DRT Presiding Officer in granting adjournments,,not given,C14.4,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Benefits of an equitable mortgage,,not given,D24.3,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on the Negotiable Instruments Act,,not given,B2.4,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Case study on mortgage,,not given,B5.1,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Key provisions of the RBI Act,,not given,A1.3,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Legal definition and provisions of a cheque,,not given,B2.2,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Limited Liability Partnership (LLP),,not given,D10.4,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Interim compensation on cheque bounce under Section 143A of NI Act,Section 143A,not given,B2.4,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Banking Regulation Act,,not given,A1.4,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Year of enactment of the Payment and Settlement Systems Act,,not given,B4.1,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Definition and criteria of a small company,,not given,D17.3,low
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Minimum default amount to initiate IBC proceedings,,not given,C16.6,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Requirement for a woman director under company law,,not given,D22.1,medium
2025-06,,Shift 3,https://www.oliveboard.in/blog/?p=205428,blog,,Maximum paid-up share capital limit for a small company,,not given,D17.3,medium
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which laws among the Banking Regulation Act, RBI Act, and SARFAESI Act govern the business of banking in India?",,(b) Only A and B (Banking Regulation Act and RBI Act),A1.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Case (Kishan Bank): Bank's internal audit found deposit accounts inoperative for over 10 years and it missed filing last calendar year's unclaimed-deposit return. Under Section 26 of the Banking Regulation Act, within how many days after the end of the calendar year must banks file this return?",10 years; 15 days; 30 days; 60 days; 90 days,b) 30 days,A4.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Case (Kishan Bank): For unclaimed deposits transferred under Section 26 / DEAF rules after 10 years of inactivity, when does the 10-year period begin for fixed deposits?",10 years,d) From the expiry of the fixed deposit period,A3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"In relation to unclaimed bank deposits, what does the acronym DEAF stand for?",,e) Depositor Education and Awareness Fund,A3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under the 2013 amendment regarding unclaimed deposits, within how many months after the 10-year period expires must banks transfer those balances to DEAF?",2013; 10 years; 1 month; 3 months; 6 months; 12 months,b) 3 months,A3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which statements are true regarding Regional Rural Banks (Section 3 establishment authority, 35%/50%/15% paid-up share capital split, board regulation-making power, and vacation of office after three consecutive absences without leave)?",Section 3; 35%; 50%; 15%; 3 consecutive meetings,(v) (c) and (d),A5.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Under which statutory provision does the Reserve Bank of India hold the right to issue bank notes?,Section 22; Section 21; Section 20,a) Section 22 of RBI Act,A1.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Which section and Act prohibit banks from engaging directly or indirectly in trading activities and taking on trading risk?,RBI Act Section 12; RBI Act Section 9; BR Act Section 6; BR Act Section 8,d) BR Act Section 8,A1.4,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Where a bank acquires immovable property for its own use, by how many years may RBI extend the holding limit beyond what initial period from acquisition?","3 years, 5 years; 5 years, 7 years; 7 years, 7 years; 15 years, 17 years","b) 5 years, 7 years",A1.4,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Under what type of legal enactment were Regional Rural Banks established?,,a) Special statute,A5.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which sectors underwent reforms following the 1991 liberalization and globalization initiatives (monetary policy, banking sector, forex market, capital market)?",1991,"(iv) (a), (b), (c), and (d)",A7.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which statements about bank regulation are false (Central Govt directions to RBI, RBI solely regulating all bank business, Central Govt as primary regulator, State Govt having no control over cooperative banks)?",,"(iv) (b), (c) and (d) only",A1.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Besides the Governor, how many Deputy Governors sit on the RBI Central Board?",2; 3; 4; 5,c) 4,A1.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Who holds the share capital of the Reserve Bank of India?,,a) Central govt.,A1.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Which option is an example of a non-banking activity permitted for banks under the Banking Regulation Act?,,(a) Providing consultancy services related to mergers and acquisitions,A1.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,What is the minimum capital required for an Indian bank operating in more than one state with an office in Mumbai or Kolkata?,Rs.1 lac; Rs.2 lac; Rs.5 lac; Rs.10 lac,d) Rs.10 lac,A2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Case (Mr. X): A jewelry-chain businessman helps a criminal syndicate route drug-trade proceeds through foreign shell companies, fake transactions, luxury investments, and charitable donations to hide their origin. How does money laundering law classify his conduct?",,b) Guilty of money laundering for assisting in disguising the proceeds of crime,B1.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Case (Mr. X): Following the same drug-proceeds layering scenario through shell companies and charities, what penalty applies upon conviction under Section 4 of PMLA 2002?",Section 4; PMLA 2002; 3 to 7 years; 6 months; 3 to 10 years,e) Minimum 3 years and up to 10 years of rigorous imprisonment along with a fine,B1.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which statements about mortgages are true (transfer of full ownership, security for loan/obligation, Section 58 of Transfer of Property Act, securing only existing debts)?",Section 58,(i) (b) and (c) only,B5.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,What percentage of yearly profit must banks incorporated in India transfer to the reserve fund?,20%; 25%; 15%; 10%,b) 25%,A2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under the Companies Act, which of the listed instruments is included within the definition of a charge?",,a) Mortgage,B7.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under the Companies (Registration of Charges) Rules, 2014, which e-form is used to create or modify charges relating to debentures?",2014; CHG-2; CHG-5; CHG-7; CHG-9,d) Form No. CHG-9,B7.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"How is a 'Gross settlement system' defined under the Payment and Settlement Systems Act, 2007?",2007,b) A payment system where settlements occur on the basis of separate or individual instructions,B4.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,What is meant by a 'trade repository' under the Payment and Settlement Systems Act?,,"a) Entity collecting, storing, and disseminating electronic records or data on derivatives or financial transactions",B4.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"If a bank misses the CRAR norm but maintains at least 9% CRAR in the current accounting year, what is the maximum Net NPA percentage permitted to declare a dividend?",9%; less than 3%; less than 5%; less than 7%; less than 9%,b) Less than 5%,A2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under Section 13 of the Banking Regulation Act (as per the 2013 amendment), what is the cap on commission, brokerage, discount, or remuneration for selling shares of banking companies?",Section 13; 2013; 1% paid-up value; 2.5% issue price; 3% issue price; 2.5% paid-up value,d) 2.5% of the paid-up value of the shares,A2.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,What minimum capital ratio (Tier 1 plus Tier 2) must an NBFC maintain?,9%; 10%; 12%; 15%; 20%,c) 12%,A6.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Banking companies are barred from paying dividends until which items are fully written off?,,(c) Capitalised expenses,A2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under PMLA 2002, what is the minimum record-preservation period for specified suspicious transactions after reporting?",2002; 5 years; 12 years; 15 years; 10 years; 8 years,(a) Five years,B1.12,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Which Act's Third Schedule prescribes the format in which co-operative banks must prepare their balance sheet and profit and loss account?,Third Schedule,a) Banking Regulation Act,A4.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Which entity is listed as the promoter of the Financial Stability and Development Council (FSDC)?,,(d) GOI,A7.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under Section 4 of the Negotiable Instruments Act, how is a promissory note defined?",Section 4,c) An unconditional undertaking to pay money signed by the maker,B2.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under Section 8 of the NI Act 1881, who qualifies as a holder of a promissory note, bill of exchange, or cheque?",Section 8; 1881,d) Person entitled in their own name to possession and to recover the amount due,B2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,Within how many working days must a reporting entity's Principal Officer furnish information on suspicious transactions?,7 working days; 30 working days; 15 working days; 45 working days; 120 working days,a) Within 7 working days,B1.10,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Which statements on registration of charges are correct (mandatory ROC registration, risk of losing security on winding up if unregistered, public notice of encumbrances, exemption for charges created outside India)?",,"a. (i), (ii) and (iii)",B7.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"What are financial instruments called whose value derives from underlying factors such as interest rates, forex rates, credit indices, or security prices?",,(c) Derivatives,A3.8,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under Section 82 of the Companies Act 2013, within how many days of full payment or satisfaction of a charge must a company notify the Registrar?",Section 82; 2013; 120 days; 300 days; 30 days; 45 days; 180 days,(c) 30 days,B7.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,What term describes converting a floating charge into a fixed charge on movable property?,,b) Crystallization,B7.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Besides debt and deposit of title deeds, what is the third essential element of a valid equitable mortgage?",,(B) Intention as security,B5.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under FEMA 1999, what maximum penalty can be levied for a contravention where the amount is not quantifiable?","1999; Rs.10,000; Rs.1,00,000; Rs.5,00,000; Rs.2,00,000",d) Up to Rs.200000,B3.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Under FEMA 1999, what penalty can be imposed for a contravention where the amount involved is quantifiable?",1999; 3x; 1x; 2x; 4x,a) Three times of the amount,B3.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"After a bank issues a SARFAESI Section 13(2) demand notice on default and the borrower disputes taking possession without a civil court order, which statements are correct (60-day notice without court approval, direct possession under Sec 13(4), borrower appeal to DRT under Sec 17, mandatory civil court order)?",Section 13(2); 60 days; Section 13(4); Section 17,"a. 1, 2, 3",C6.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"An Indian LLP admits an NRI partner contributing capital from abroad and later shares profits. Which statements are correct (FEMA governs cross-border capital, mandatory RBI approval for every NRI LLP contribution, resident/non-resident distinction drives compliance, only MCA governs with FEMA inapplicable)?",,"C. 1, 3",B3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower challenges the appointment of a DRT Presiding Officer. Which statements are correct (5-year tenure or age 65 earlier, Central Govt appoints, appeal to DRAT, RBI appoints)?",5 years; age 65,"A. 1, 2, 3",C12.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A partner contracts in good faith and incurs losses while the LLP agreement is silent on indemnity. Which statements are correct (personal liability despite good faith, good-faith acts bind firm under Partnership Act, indemnity for good-faith losses, LLP partner liability limited to contribution)?",,"B. 2, 3, 4",D11.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A corporate wants to issue Commercial Paper for short-term funds. Which statements are correct (Rs 5 lakh multiples, 7 days to 3 years maturity, Rs 100 crore minimum tangible net worth, only NBFCs allowed)?",Rs 5 lakh; 7 days to 3 years; Rs 100 crore,"C. 1, 3",A3.8,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"An Asset Reconstruction Company applies for registration in 2022. Which statements are correct (minimum NOF revised to Rs 300 crore, regulated by RBI under SARFAESI, acquires NPAs from banks/FIs, barred from issuing Security Receipts)?",2022; Rs 300 crore,"B. 2, 3",C5.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank must produce records in court during a fraud probe. Which statements are correct (certified copies admissible as secondary evidence, judge may order originals, applies to electronic records, applies only to nationalised banks)?",,"A. 1, 2, 3",C17.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A customer complains against an NBFC under the Ombudsman Scheme. Which statements are correct (power to penalise frivolous complaints, extended to NBFCs in 2018, award binding if accepted by complainant, appeal to Appellate Authority in RBI)?",2018,"D. 2, 3, 4",C1.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company in CIRP realises Rs 100 crore from asset sales. Which statements on the IBC waterfall are correct (insolvency costs first, secured creditors and workmen dues next, government dues below unsecured creditors, shareholders paid last)?",Rs 100 crore,"D. 1, 2, 3, 4",C16.15,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower challenges a Lok Adalat award. Which statements are correct (binding and final, no appeal lies, constituted under Legal Services Authorities Act 1987, advisory only)?",1987,"A. 1, 2, 3",C18.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A customer stores goods at a warehouse for safekeeping. Which statements on bailment are correct (delivery for specific purpose, bailor must disclose unknown defects, gratuitous bailment possible without consideration, transfers ownership to bailee)?",,"C. 1, 3",D4.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,A manufacturing unit seeks MSME classification. Which statements are correct (Micro: <=Rs 1 cr inv / <=Rs 5 cr turnover; Small: <=Rs 10 cr / <=Rs 50 cr; Medium: <=Rs 50 cr / <=Rs 250 cr; governed by MSME Act 2006 as amended 2020)?,Micro <=1 cr / 5 cr; Small <=10 cr / 50 cr; Medium <=50 cr / 250 cr; 2006; 2020,"D. 1, 2, 3, 4",C2.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A cheque bounces for insufficient funds. Which statements are correct (drawer, drawee, payee are essential parties; holder in due course has special rights under NI Act; endorser cannot transfer title; drawee is always RBI)?",,"B. 1, 2",B2.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank employee indemnifies the bank against third-party fraud losses. Which statements are correct (defined under Section 124 Contract Act, covers promisor or third-party conduct, holder recovers damages/costs, applies only to guarantee contracts)?",Section 124,"A. 1, 2, 3",D2.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A guarantor signs for a borrower's loan. Which statements are correct (3 parties: creditor/principal debtor/surety, surety liability co-extensive with debtor, oral or written allowed, requires consideration)?",3 parties,"D. 1, 2, 3, 4",D3.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A consumer complains against an e-commerce firm. Which statements are correct (penalty up to Rs 25 lakh, consumer protection covers digital transactions, establishes CCPA, applies only to banks/FIs)?",Rs 25 lakh,"A. 1, 2, 3",C19.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A citizen is dissatisfied with an RTI reply. Which statements are correct (first appeal within 60 days, second appeal within 90 days, information within 30 days, applies only to central govt authorities)?",60 days; 90 days; 30 days,"B. 2, 3",D26.4,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank creates a property mortgage and must register the charge. Which statements are correct (CERSAI governed by SARFAESI Act 2002, mandatory registration to curb multiple financing, records immovable and movable charges, optional for NBFCs)?",2002,"A. 1, 2, 3",C7.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A customer's fixed deposit stays unclaimed for 10 years. Which statements are correct (transferred to DEAF Fund, SEBI manages DEAF, customer can claim anytime through bank, banks permanently write off)?",10 years,"C. 1, 3",A3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company in CIRP seeks an extension of the resolution period. Which statements are correct (66% CoC vote for extension, 75% vote for liquidation, 66% vote for resolution plan approval, 51% vote for CIRP initiation)?",66%; 75%; 51%,"A. 1, 2, 3",C16.12,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"An LLP appoints an NRI as designated partner. Which statements are correct (FEMA compliance for capital contribution, MCA filings reflect NRI status, RBI approval mandatory for every appointment, LLP Act permits NRIs subject to FEMA)?",,"C. 1, 2, 4",D23.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower disputes loan records produced by a bank. Which statements are correct (certified copies admissible under Bankers' Books Evidence Act, electronic records excluded, court may order originals if challenged, only nationalised banks can certify)?",,"B. 1, 3",C17.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A Recovery Officer issues an attachment order on a borrower's property. Which statements are correct (executes DRT orders, can attach and sell property, powers akin to civil court execution, can independently adjudicate disputes)?",,"A. 1, 2, 3",C15.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower creates a mortgage to secure a loan. Which statements on Transfer of Property Act are correct (Sec 58 defines mortgage, Sec 60 gives right of redemption, Sec 61 abolishes mortgage rights, Sec 59 requires registration above Rs 100)?",Section 58; Section 60; Section 61; Section 59; Rs 100,"C. 1, 2, 4",D24.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A partner contracts without the consent of other partners. Which statements are correct (Partnership Act exempts partners in all cases, good-faith acts bind firm, partner indemnified for good-faith losses, fraudulent acts do not bind firm)?",,"D. 2, 3, 4",D12.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank indemnifies its officer for litigation losses. Which statements are correct (defined under Section 124 Contract Act, applies only to guarantee, covers promisor or third-party losses, holder recovers damages/costs/sums paid)?",Section 124,"C. 1, 3, 4",D2.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank and an ARC dispute an asset transfer. Which statements are correct (governed by SARFAESI Act, SEBI issues dispute resolution guidelines, DRT may adjudicate if referred, Supreme Court directly settles)?",,"B. 1, 3",C5.9,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A consumer sues a company for misleading advertising. Which statements are correct (COPA establishes CCPA, penalty up to Rs 25 lakh, applies to e-commerce platforms, applies only to banking sector)?",Rs 25 lakh,"A. 1, 2, 3",C19.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company submits financial accounts to a bank. Which statements are correct (P&L shows only assets, Balance Sheet shows assets and liabilities, P&L shows income and expenditure, reserves appear in Balance Sheet)?",,"D. 2, 3, 4",A4.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A private bank appoints a new CEO. Which statements are correct (RBI sets max age 65 for MD/CEO, tenure needs RBI approval, exceeding age limit needs RBI exemption, no age limit applies)?",65 years,"B. 2, 3",A2.9,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower challenges a Lok Adalat award. Which statements are correct (binding and final, no appeal lies, deemed civil court decree, appeal lies to DRAT)?",,"A. 1, 2, 3",C18.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company stores customer records. Which statements on 'data' under the IT Act are correct (includes representation of information in any form; includes text, images, sound, signals; limited to financial records only; definition is technology-neutral)?",,"B. 2, 3",D27.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"Two mortgages are created on the same property. Which statements on priority are correct (registered prevails over equitable, equitable prevails if earlier, priority depends on creation and registration dates, both rank equally)?",,"A. 1, 2, 3",B5.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"An MSME supplier complains of delayed payment. Which statements are correct (Council cannot order interim compensation, compensation payable before final award, statutory right to interest on delayed payments, RBI decides interim compensation)?",,"B. 2, 3",C2.7,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower appeals a DRT order. Which statements are correct (appeal to DRAT within 45 days, 50% debt deposit required, direct appeal from DRAT to Supreme Court, DRAT has High Court-like appellate powers)?",45 days; 50%,"C. 2, 4",C14.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank transfers a loan receivable. Which statements are correct (governed by Transfer of Property Act as actionable claim, includes unsecured debts, transfer must be in writing, requires court approval)?",,"A. 1, 2, 3",D24.7,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A guarantor disputes liability under SARFAESI. Which statements on 'borrower' definition are correct (excludes guarantor, includes mortgagor, wide enough for any liable person, excludes guarantors)?",,"B. 2, 3",C4.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A bank registers a charge with CERSAI. Which statements are correct (governed by Companies Act 2013, governed by SARFAESI Act 2002, curbs multiple financing on same asset, records movable and immovable charges)?",2013; 2002,"D. 2, 3, 4",C7.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A customer claims a deposit after 12 years. Which statements are correct (transferred to DEAF after 10 years, claimable through bank after transfer, RBI manages DEAF, forfeited after 10 years)?",12 years; 10 years,"A. 1, 2, 3",A3.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A partner signs a supplier contract believing it benefits the firm but losses occur. Which statements are correct (good-faith acts bind firm except when losses happen, partner indemnified for good-faith losses, fraudulent acts do not bind firm and impose personal liability, partners always exempt from loss)?",,"B. 2, 3",D11.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A customer keeps jewellery in a bank locker facility. Which statements on bailment are correct (delivery for specific purpose without ownership transfer, bailor must disclose known defects, gratuitous bailment impossible without consideration, transfers ownership to bailee)?",,"C. 1, 2",D4.2,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company indemnifies its director against litigation losses. Which statements are correct (defined under Section 124 Contract Act, covers promisor or third-party loss, holder recovers damages/costs/sums paid, applies only to guarantee contracts)?",Section 124,"A. 1, 2, 3",D2.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower's dispute goes to Lok Adalat. Which statements are correct (constituted under Legal Services Authorities Act 1987, appeal lies against award, final and binding like a civil court decree, advisory and unenforceable)?",1987,"B. 1, 3",C18.5,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"An MSME supplier complains about delayed payment. Which statements are correct (excludes service enterprises, provides for Facilitation Council, statutory right to delayed-payment interest, classifies enterprises by investment and turnover)?",,"D. 2, 3, 4",C2.8,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A borrower appeals a DRT order under SARFAESI. Which statements are correct (requires 50% debt deposit, reducible to not less than 25%, DRAT has High Court-like appellate powers, requires no deposit)?",50%; 25%,"A. 1, 2, 3",C6.6,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A public servant tries to accept a bribe but is caught before completion. Which statements under the Prevention of Corruption Act are correct (attempt not punishable, attempt is punishable, punishment depends on intent and demand evidence, attempt treated like completed offence)?",,"C. 2, 3, 4",D28.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A company disputes a penalty under the Income Tax Act. Which statements are correct (appeal lies to ITAT, CBDT issues circulars rather than hearing appeals, High Court hears substantial questions of law after ITAT, DRAT is the appellate authority)?",,"A. 1, 2, 3",C21.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A One Person Company seeks conversion to a private company. Which statements are correct (no RBI/SEBI approval needed, mandatory if paid-up capital >Rs 50 lakh or turnover >Rs 2 crore, OPC cannot convert, requires MCA approval and prescribed filings)?",Rs 50 lakh; Rs 2 crore,"B. 2, 4",D17.3,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A public company is incorporated. Which statements are correct (minimum 3 directors, maximum 15 unless special resolution, governed by Companies Act 2013, minimum 5 directors)?",3; 15; 2013; 5,"A. 1, 2, 3",D22.1,high
2025-12,,,https://download.oliveboard.in/pdf/CAIIB-BRBL-Memory-Based-Paper-2025.pdf,pdf,,"A private company is incorporated under the Companies Act, 2013. Which statements are correct (mandatory woman director regardless of size, minimum 2 directors under Sec 149, max 15 extendable by special resolution, at least 1 director resident in India >=182 days in a financial year)?",2013; 2; Section 149; 15; 1; 182 days,"C. 2, 3, 4",D22.1,high
```

