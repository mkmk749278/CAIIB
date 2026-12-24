# CAIIB ABFM — Recalled Questions Extraction (`ABFM_RECALLS` r4, Part 1 of 2)

Processed all three files in `CAIIB/ABFM/_downloads/web_recalls_4/` on 2026-12-24 and mapped every row to the 226 official IIBF ABFM sub-topic IDs. Split into 2 parts:

- **Part 1** (`from_gemini_ABFM_RECALLS_r4.md`): Audit table + File 1 (64 rows) + File 2 (376 rows) = **440 rows**
- **Part 2** (`from_gemini_ABFM_RECALLS_r4_part2.md`): File 3 (102 rows — undated Oliveboard Memory-Based Questions rewritten in our own short words with law/formula verification)

## Audit Table

| # | Input File | Recalled Items on Page | Rows Written | Notes / Reason if Different |
| ----: | :---- | ----: | ----: | :---- |
| 1 | `-advanced-business-and-financial-management-recollected-questions-18-june-2023-.txt` | 64 | 64 | Exact match (18 June 2023 Shift 1; all 64 lines preserved including duplicate `Financial leverage if break even point is nil`; flagged minor typo in payback intermediate line `100000/1.75 lac` vs `10,00,000/1,75,000 = 5.71`). |
| 2 | `-uploads-multisite-2025-05-18020857-CAIIB-ABFM-Previous-Year-Question-Paper-pdf.txt` | 376 | 376 | Exact match across all 8 two-column exam sections (July 2024, Shift 1: 46; July 2024, Shift 2 & 3: 31; December 2024, Shift 1: 42; December 2024, Shift 2 & 3: 26; June 2023, Shift 1: 67; June 2023, Shift 2 & 3: 64; December 2023, Shift 1: 48; December 2023, Shift 2 & 3: 52). |
| 3 | `download-oliveboard-in-pdf-CAIIB-ABFM-Memory-Based-Questions-pdf.txt` | 102 | 102 | Exact match (numbered Q1–Q101 including duplicate Q52a/Q52b; all in Part 2). Undated set marked `cycle=unknown` and `confidence` starting with `low: undated set`; rewritten in our own short words with all figures kept; flagged printed answer/working errors on Q46 (IRP arithmetic slip), Q52b (s. 72A vs s. 47(vi)/(vii) / s. 70 IT Act 2025), Q59 (truncated solution -> Rs 45.34), and Q65 (option letter typo `b) 9` vs `c) 9`). |
|  | **Total** | **542** | **542** | **0 dropped items; 100% mapped to valid official 226 ABFM syllabus IDs.** |

## Extracted Recalls CSV — Part 1 (File 1 & File 2)

```
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Suppose a project cost 10 Lac and yield a profit of 1.5 Lac after depreciation of 10% (straight line method) but before tax of 50%. What is payback period?,10; 1.5; 10%; 50%; 75000; 100000; 1.75; 5.71,"EBT 1.5 lac, Tax 50% = 75000, Eat = 75000, Add depreciation= 100000, Total cash inflow = 1.75 lac per year Then 100000/1.75 lac = 5.71",B3.9,"high (minor typo in printed working: 100000/1.75 lac should be 10,00,000/1,75,000 = 5.71 years; final answer 5.71 is correct)"
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Vision statement is a written document that describes where an organization is going and what it will look like when it gets there,,not given,A1.7,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Case study on business analytics,,not given,D5.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Case study on staffing,,not given,A4.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Which is not reason for merger and acquisition?,,Tax Evasion.,C5.2,high
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Which is not a method of appraisal among,,not given,A4.12,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Black shole method used for calculating,,not given,D1.7,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Advantages of formal organisation,,not given,A3.6,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Types of recruitment,,not given,A4.7,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Organisation chart is,,not given,A3.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,When business is less than break even but Enti is positive then,,not given,B2.4,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,MBO is used,,not given,A2.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,CAPM Related Qus?,,not given,B4.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Types of performance appraisal,,not given,A4.12,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Different stake holders of SPAC,,not given,D7.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,More questions on business analyst,,not given,D5.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,About Angel fund,,not given,D2.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,About Seed funds,,not given,D2.10,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,What is Mezzzanine Financing ?,,not given,A1.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Section 47 of Companies act about preference share?,Section 47,not given,D1.3,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,About SPAC (Special Purpose Acquistion Company) Related 2-3 Qus,2; 3,not given,D7.3,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Pestle full form or case studies,,not given,A1.8,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Dividend model Related Qus,,not given,C2.4,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,All source of fund,,not given,B1.6,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,SWOT full form,,not given,A1.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,BARS full form,,not given,A4.12,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Directing,,not given,A5.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,4- to 5 questions on business analysis types,4; 5,not given,D5.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Financial leverage if break even point is nil,,not given,B2.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Financial leverage if break even point is nil,,not given,B2.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Questions from Private Equite and P/E,,not given,C3.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Which is not reason for merger and acquistion,,not given,C5.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Behavioural anchorched ranking scheme,,not given,A4.12,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,TQM (Total Qualty Management ) Related Qus,,not given,A6.8,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Question regarding section 55 also came,section 55,not given,D1.3,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,financial leverage operating leaverag,,not given,B2.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,A company will pay dividend of Rs 5 one year from now. Dividend expected to grow at 10% PA. if investor need return of 14%. What is the fair price of share?,Rs 5; 10%; 14%; 5; 14; 10; 125,5/(14℅-10℅) =125,C2.4,high
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Which is not type of control based on timing?,,Historical,A6.5,high
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Case study based on these 4 types of data analytics,4,not given,D5.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Payback method,,not given,B3.9,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus From Market approch,,not given,A1.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from cost approch,,not given,A1.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Income approach,,not given,C1.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Factors of PESTLE,,not given,A1.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Which type nature of Authority?.,,not given,A3.10,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Question on descriptive analytics diag analytics perdictive analytics and prescriptive analytics,,not given,D5.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Green bond issued by?,,not given,D6.2,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,"Private equity is trust, who invest,",,not given,D3.4,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Objective of HRD is,,not given,A4.13,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Angel Investors,,not given,D2.8,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Hybrid finance related 6-7 questions,6-7 questions,not given,D1.2,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Predictive descriptive description and prescription 5 question the,5,not given,D5.2,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,EV/Ebit numericals case study,,not given,C3.3,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Advantages of planning,,not given,A2.4,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Debentures,,not given,B1.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Preference share,,not given,D1.3,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Elements of environment analysis,,not given,A1.8,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Types of strategies,,not given,A1.7,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Calculate enterprise value,,not given,C3.3,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Break-even point undefined DOL,,not given,B2.4,medium
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Steps in control,,not given,A6.5,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Qus from Relative value approach,,not given,C3.1,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,Loan valuation one numerical,,not given,C1.2,low
2023-06,2023-06-18,1,https://ambitiousbaba.com/caiib-advanced-business-and-financial-management-recollected-questions-18-june-2023/,blog,,"Trademark filing fee rebate percentage for DPIIT-recognized startups (options: 80%, 50%, 30%, 100%)",80; 50; 30; 100,not given,D2.7,"medium (note: under Startup India, trademark filing fee rebate is 50% and patent filing fee rebate is 80%)"
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Types of Merger,,not given,C5.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Startup Definition,,not given,D2.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Poison Put,,not given,C5.7,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Convertible Debenture,,not given,D1.5,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PNCPS,,not given,D1.3,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Redeemable Shares,,not given,D1.3,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Venture Capital,,not given,D3.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Operating Leverage,,not given,B2.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,H Model,,not given,C2.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Floating Rate Note,,not given,D1.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Zero Growth Model,,not given,C2.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,What is the Call Option in Debentures?,,not given,B1.5,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,EV/EBITDA,,not given,C3.3,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IOS Sustainability,,not given,D6.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Section 62 of the Companies Act,Section 62,not given,B1.1,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ISO Standard for Sustainable Energy,,not given,D6.1,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Section 55,Section 55,not given,D1.3,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Issue of Fresh Share,,not given,B1.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Non-Participating Share,,not given,D1.3,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study on Management,,not given,A1.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SFAC Full Form,,not given,B1.6,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SIDBI Fund-of-Fund Scheme,,not given,D2.10,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,AI Hub,,not given,D4.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Founder of MBO,,not given,A2.5,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Risk Free Rate,,not given,C2.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,REIT Full Form,,not given,B1.6,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Call Option,,not given,D1.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Merger,,not given,C5.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Discount Cash Flow,,not given,C2.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Google Rank Brain,,not given,D4.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial Leverage,,not given,B2.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Machine Learning,,not given,D4.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Valuation on Merger,,not given,C5.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Different Approaches of Corporate Valuation Numerical,,not given,C1.1,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Numerical on PAR Value,,not given,B1.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Numerical on Dividend Growth,,not given,C2.4,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Break Even Point,,not given,B6.1,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Management Case Study,,not given,A1.2,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Capital Budgeting,,not given,B3.9,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Management Theory Matches,,not given,A1.5,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Spot Rate,,not given,B4.6,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Similarity Between Venture Capital and Private Equity,,not given,D3.2,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Advantage of PESTSTAL Analysis?,,not given,A1.8,low
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,As per SEBI how many types of Alternate Investment Fund?,,not given,D3.1,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"XYZ Ltd is expected to declare a dividend of Rs.7 per share one year from now. The dividend payments are expected to grow at 4% per annum. If an investor needs 10% rate of return on his investment, what would be the fair price of the share for the investor?",Rs.7; 4%; 10%,not given,C2.4,medium
2024-06,July 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Participating And Non-Participating Preference Shares Meaning?,,not given,D1.3,medium
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Break Even Point,,not given,B6.1,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial Leverage,,not given,B2.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Operation Leverage,,not given,B2.4,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pay Back Period,,not given,B3.9,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC,,not given,D7.3,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Preferential Share,,not given,D1.3,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,REIT Full Form,,not given,B1.6,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Types of Leadership,,not given,A5.4,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Mezanine Scheme,,not given,D1.11,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PNCPS,,not given,D1.3,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Performance Appraisal,,not given,A4.12,medium
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IRR,,not given,B3.9,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Bond Energy,,not given,D6.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SMART Full Form,,not given,A2.5,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ISO Code Number,,not given,D6.1,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Start-Up India,,not given,D2.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Two Factor Theory,,not given,A5.5,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,NPV,,not given,B3.9,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Transfer Pricing,,not given,B4.13,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Interest Coverage Ratio,,not given,B2.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,P/E Multiple,,not given,C3.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Staffing,,not given,A4.1,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Total Quality Management,,not given,A6.8,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Mobile Analytic,,not given,D5.5,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,CESI Model was given by?,,not given,A4.11,medium
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Business Analysis Type,,not given,D5.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SECI Model,,not given,A4.11,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Alternative Financing Method,,not given,B1.6,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Disadvantages of Unorganised,,not given,A3.6,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Non DCF,,not given,C2.2,low
2024-06,July 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Sensitivity Analysis,,not given,B5.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Internal Environment Tool,,not given,A1.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Meaning of Vision,,not given,A1.7,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Prescriptive Analysis,,not given,D5.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Hurdle Rate,,not given,C2.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Section 45, 47",Section 45; 47,not given,D1.3,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,MBO Objective,,not given,A2.5,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Full Form of PESTLE,,not given,A1.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Stages of Startup,,not given,D2.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Disadvantages of Planning,,not given,A2.4,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Redemption of Share,,not given,A1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Not an advantage of Hybrid Security,,not given,D1.2,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC Advantages and disadvantages,,not given,D7.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,CAPM,,not given,B4.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Risk Free Rate in India is 7% and in the US 5% and the Risk-adjusted return in India is 12% then risk-adjusted return in the US will be considering the same rate of premium in both country?,7%; 5%; 12%,not given,C2.1,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study on Approach,,not given,C1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Chart,,not given,A3.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IVS 105,105,not given,C1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Task Management, reporting structure and decision making is part of?",,not given,A2.8,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Classical School of Management,,not given,A1.5,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Operating Leverage,,not given,B2.4,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,p/E Case Study,,not given,C3.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Valuation,,not given,C1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PEG Ratio,,not given,C3.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Advantages of Short Term Forecast,,not given,B3.3,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Angel Fund,,not given,D2.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Black Scholes Model,,not given,A1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,H Model Question,,not given,C2.4,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Job at VC include?,,not given,D3.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Preference Share Case Study,,not given,D1.3,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IRR,,not given,B3.9,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Functional Organization,,not given,A3.7,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"The dividend is Rs.4 and the expected is also the same Rs.4, the expected growth is 16%. What is Present Value?","Rs.4; Rs.4,; 16%",not given,C2.4,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Relevant Cost,,not given,B6.2,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Exit Strategy,,not given,D3.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Risk Adjusted Rate,,not given,A1.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Steps of Environment Analysis,,not given,A1.8,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study on Leadership Style,,not given,A5.4,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PVT Equity,,not given,D3.4,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Concentration and Decentralisation Case Study,,not given,A3.7,medium
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Venture Capital,,not given,D3.1,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Stand Up India Scheme,,not given,D2.10,low
2024-12,December 2024,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Incuberator,,not given,D2.10,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC,,not given,D7.3,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,3-Stage Growth Model Case Study,3,not given,C2.4,medium
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Cost of Debt,,not given,C2.1,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Cost of Equity,,not given,C2.1,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Calculate Warrant Conversion,,not given,D1.7,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Bond and Green Finance,,not given,D6.2,medium
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Warrant and Convertible Debentures Case Study,,not given,D1.7,medium
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Spot Rate 1st/2nd,,not given,B4.6,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Sunk Cost,,not given,B6.2,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,RADR,,not given,C2.1,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Decision Making-Number of Steps,,not given,A2.8,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IRR Case Study,,not given,B3.9,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Leveraged Buyout,,not given,C5.8,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Control,,not given,A6.5,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Private Equity,,not given,D3.4,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organizational Chart,,not given,A3.8,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Bank's Loan Portfolio- 15000 Crores, WAD-5 Years Duration, Int Revenue-1600 Crores, Fair Market Interest Rate-10%, PV of annuity 6 Years 10%=4.3553. As per asset-based valuation find the value of the loan.",15000; 5; 1600; 10%; 6; rs 10; 4.3553,not given,C1.2,medium
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Merger and Acquisition,,not given,C5.4,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial Leverage,,not given,B2.2,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Preference Share,,not given,D1.3,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Country Risk Exchange Rate,,not given,B4.6,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Corporate Risk,,not given,B5.7,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"WACC, ROIC",,not given,C2.1,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"DCF, Non-DCF",,not given,C2.2,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Horizontal and Vertical Reverse,,not given,C5.1,low
2024-12,December 2024,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Strike Price of Warrant,,not given,D1.7,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Hybrid Finance,,not given,D1.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC-7-8 Questions,7-8 Questions,not given,D7.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Business Analytics-10 Marks Questions,10,not given,D5.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Mezzanine Financing,,not given,D1.11,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Prescriptive Analysis,,not given,D5.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Descriptive Analysis,,not given,D5.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pestle Analysis,,not given,A1.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Warrants,,not given,D1.7,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Situation 3 and 4,3; 4,not given,A1.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Management by Objective,,not given,A2.5,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Bond,,not given,D6.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Chart,,not given,A3.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Vision Statement,,not given,A1.7,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study From Module C,,not given,C1.1,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Comparison Numerical,,not given,B3.9,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Type of recruitment,,not given,A4.7,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,MBO,,not given,A2.5,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"BARS Full Form, Benefits & Disadvantages",,not given,A4.12,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"SWOT Full Form, Benefits & Disadvantages",,not given,A1.8,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Black Shole Method Used For Calculating,,not given,D1.7,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Advantages Of Formal Organisation,,not given,A3.6,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Types Of Performance Appraisal,,not given,A4.12,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Data Mining,,not given,D5.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Section 47 of Companies act about preference share?,Section 47,not given,D1.3,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Which is not Reason For Merger and Acquisition??,,not given,C5.2,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Directing,,not given,A5.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Which is not a method of appraisal among:self evaluation, peer assesment, 360 degree appriasal and pro active appriasal",360,not given,C1.1,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Total Quality Management,,not given,A6.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Environment Related Companies,,not given,D6.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Private Equity and Venture,,not given,D3.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial Leverage Operating,,not given,B2.5,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pay Back Period Numerical,,not given,B3.9,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Market Approach, Cost Approach and Income Approach",,not given,C1.4,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Capital Asset and Pricing Model,,not given,B4.8,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Company Act Section 47,Section 47,not given,D1.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,CAPM,,not given,B4.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Data Analytics AND SPAC,,not given,D7.13,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IVS,,not given,C1.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Corporate Valuation Case Study,,not given,C1.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Staffing Case Study,,not given,A4.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,When business is less than break even but Enti is positive then,,not given,B2.4,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Business Analyst,,not given,D5.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Angel Fund,,not given,D2.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Seed Funds,,not given,D2.10,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Dividend Model,,not given,C2.4,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,All Source of Fund,,not given,B1.6,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial leverage if break even point is nil,,not given,B2.2,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Behavioural Anchorched Ranking Scheme,,not given,A4.12,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Section 55,Section 55,not given,D1.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,A company will pay dividend of Rs 5 one year from now. Dividend expected to grow at 10% PA. if investor need return of 14%. What is the fair price of share?,Rs 5; 10%; 14%,5/(14℅-10℅) (= Rs 125),C2.4,high
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Not A type of control based on timing,,not given,A6.5,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case study based on 4 types of Data Analytics,4,not given,D5.2,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Which Type Nature of Authority?,,not given,A3.10,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Objective Of HRD,,not given,A4.13,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Predictive Descriptive Description and Prescription-5 Questions,5,not given,D5.2,medium
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,EV/Ebit Numericals Case Study,,not given,C3.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Advantages of planning,,not given,A2.4,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Debentures,,not given,B1.5,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Preference share,,not given,D1.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Elements of Environment Analysis,,not given,A1.8,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Types of Strategies,,not given,A1.7,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Calculate Enterprise Value,,not given,C3.3,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Break-even point undefined DOL,,not given,B2.4,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Steps in control,,not given,A6.5,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Relative value approach,,not given,C3.1,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Loan valuation-1 numerical,1,not given,C1.2,low
2023-06,June 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Trademark filling Tax Rebate?,,not given,D2.7,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Which Does Not Use Time Value Of Money,,not given,B3.9,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC Related Shareholder,,not given,D7.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ARR,,not given,B3.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PESTLE Full Form,,not given,A1.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,EV/EBIT,,not given,C3.3,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Financial Leverage,,not given,B2.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Operating Leverage,,not given,B2.4,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,CAPM Numerical,,not given,B4.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Motivation Theory Case Study,,not given,A5.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Venture Capital,,not given,D3.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Classical School Of Modal,,not given,A1.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,MCclelland Theory,,not given,A5.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Performance Appraisal Types,,not given,A4.12,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ERG Theory,,not given,A5.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Self Determination,,not given,A5.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Hurdel Rate,,not given,A1.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Data Aggregation,,not given,D5.3,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Arbitrage Pricing Theory,,not given,B4.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PE Ratio,,not given,C3.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Equity Multiplier,,not given,B2.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Stages Of Start Up,,not given,D2.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Bond,,not given,D6.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Financing,,not given,D6.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Time Aggregation,,not given,D5.3,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Accounting Standard,,not given,C6.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Total Quality Management,,not given,A6.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Numerical on Average Rate Of Return,,not given,B3.9,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Numerical on Depreciation Straight Line Method and Bond Value,,not given,B3.9,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Artificial Intelligence,,not given,D4.2,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Prescriptve,,not given,D5.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Business Analytics,,not given,D5.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Relative Valuation Model,,not given,C3.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Chart,,not given,A3.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Advantages Of SPAC,,not given,D7.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Big Data Analyst-5-6 Questions,5-6 Questions,not given,D5.4,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Intangible Asset,,not given,C4.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"AI Used In Which Medical Diagnosis, Scientific Discovery, Trading",,not given,D4.2,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Relation Between BEP, EBIT, and DFL",,not given,B2.2,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Theory X,,not given,A5.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Merger & Acquisition,,not given,C5.4,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pay Back Period,,not given,B3.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Scientific Discovery,,not given,D4.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Valuation of Organisation,,not given,C1.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Takeover,,not given,C5.7,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ISO,,not given,D6.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Market Valuation-3-4 Question,3-4 Question,not given,C1.4,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Discount Case Study,,not given,C2.2,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Leverage Buyout,,not given,C5.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study on VC and PE,,not given,D3.2,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Angel Fund Related,,not given,D2.8,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Approach Of Business Analyst,,not given,D5.1,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Series A and Series B,,not given,D2.10,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,IRR Case Study,,not given,B3.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Drop Out Formula,,not given,B3.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Type Of Controlling,,not given,A6.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Centralisation,,not given,A3.7,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Vision,,not given,A1.7,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,MOB,,not given,A2.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Steps Of Cobit,,not given,A6.5,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Who are Investors in Angel Investor?,,not given,D2.8,medium
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Discount Dividend,,not given,C2.4,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Discounted PBP,,not given,B3.9,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Preference Shares,,not given,D1.3,low
2023-06,June 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Black Shole Method,,not given,D1.7,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Two Factor Theory,,not given,A5.5,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Profit Multiplier Model,,not given,C3.2,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Business Model,,not given,A1.7,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Make In India Grant In Aid Funds Amount and Percentage,,not given,D2.10,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SEBI AI F Regulation 3(4)c,3; 4,not given,D4.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Financial Leverage Ratio,,not given,B2.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Free Cash Flow is calculated by adjusting for,,not given,C2.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Non Conventional Energy Based Public Utilities Covered under,,not given,D6.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Discount Rate Includes,,not given,C2.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Private Equity Includes,,not given,D3.4,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Two Important Process After SPAC Formation,,not given,D7.3,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Learning Organization,,not given,A4.11,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Risk Adjustment Discount Rate Calculation,,not given,C2.1,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,NPV Calculation,,not given,B3.9,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC Features,,not given,D7.3,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Strategic Management,,not given,A1.7,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,WING Full Form,,not given,D2.10,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Operation Leverage,,not given,B2.4,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Venture Capital,,not given,D3.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Private Equity,,not given,D3.4,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organizational Chart,,not given,A3.8,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pestel Analysis,,not given,A1.8,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ARR Questions,,not given,B3.9,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Forecasting Case Study,,not given,B3.3,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Planning Advantages,,not given,A2.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Planning Use,,not given,A2.4,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Start Up India Fund,,not given,A1.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Angel Investor,,not given,D2.8,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Parish Agreement Non Fossie Capacity 2030,2030,not given,D6.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Green Bond,,not given,D6.2,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ISO,,not given,D6.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,DCF,,not given,C2.2,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Manuals,,not given,A3.8,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,EBITDA-5 Case Studies,5,not given,A1.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Valuation Methods,,not given,C1.1,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,DOL DOF Case Study,,not given,B2.5,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,PE Ratio,,not given,C3.2,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Equity and Debenture Related Question,,not given,B1.5,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Startup Chart,,not given,D2.2,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Maslow First Stage,,not given,A5.5,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Single Plastic Use Need,,not given,D2.10,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Hergberg Theory,,not given,A5.5,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Quantitative School,,not given,A1.5,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Mutual Fund,,not given,B1.6,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Manual,,not given,A3.8,low
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Planning and Forecasting Case Study,,not given,B3.3,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Numerical On P/E, P/S, Ratio",,not given,C3.2,medium
2023-12,December 2023,1,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Internal Factors Of Environmental Analysis,,not given,A1.8,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organization Chart,,not given,A3.8,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,DCF,,not given,C2.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ARR-Case Study,,not given,B3.9,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Fair Price(Numerical),,not given,C2.4,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Main Elements Of TQM Approach,,not given,A6.8,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Return On Investment Method Useful For,,not given,B3.9,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Corporate Strategy Of A Company,,not given,A1.7,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Free Cash Flow Is Calculated By,,not given,C2.2,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Net worth of Co-2 Primary Models,2,not given,C1.2,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,AI Case Study(Many Questions),,not given,D4.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Types Of Merger,,not given,C5.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Mobile Internet Access,,not given,D5.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Year Of Seed Funding,,not given,D2.10,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Startup India Year,,not given,D2.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Organizing &Business Analytics Case Study-2,2,not given,D5.1,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Leadership,,not given,A5.4,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Relative Valuation,,not given,C3.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Relevant Cost-Incorrect Option,,not given,B6.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Conglomerate,,not given,C5.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SPAC and D SPAC,,not given,D7.13,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Direct Cost Approach,,not given,C1.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,DPIT Origin Year,,not given,D2.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Controlling Case Study,,not given,A6.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Venture Capital,,not given,D3.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Horizontal Merger,,not given,C5.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Direct Comparison Approach Is Used In,,not given,C1.4,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,SECI Components,,not given,A4.11,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Merger,,not given,C5.4,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Dividend,,not given,C2.4,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Knowledge Management,,not given,A4.11,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Investment Guideline-SEBI,,not given,D3.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Herzberg Motivation Theory,,not given,A5.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,DOL and DFL,,not given,B2.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"OL, CL, and FL-4-5 Questions",4-5 Questions,not given,B2.5,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,X Y Theory,,not given,A5.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Whose Approval Required In DESPAC,,not given,D7.13,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Category Three AIF,,not given,D3.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Convertible Debenture,,not given,D1.5,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Asset Based Valuation Approach,,not given,C1.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Case Study On Break Even Analysis,,not given,B6.1,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"P/E, P/B Ratios",,not given,C3.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,WACC,,not given,C2.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ROIC,,not given,C2.1,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Variable and Fixed Cost Numerical,,not given,B6.1,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,ALAN Turing,,not given,D4.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Start up India Single Use Plastic,,not given,D2.10,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Pipe,,not given,D3.4,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,"Match The Following: Descriptive, Diagnostic, Perspective, Predictive",,not given,D2.10,medium
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Animal Dairy Startup,,not given,D2.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,India-Croatia Startup Policy,,not given,D2.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,Chatboot Match Case Study,,not given,D4.2,low
2023-12,December 2023,2 & 3,https://www.bankersadda.com/wp-content/uploads/multisite/2025/05/18020857/CAIIB-ABFM-Previous-Year-Question-Paper.pdf,pdf_text,,BEP Case Study,,not given,B6.1,low
```

