# CAIIB ABFM — Recalled Exam Questions (`recall_captions_txt_2`)

Processed all **27 caption files** (22 YouTube videos) in `CAIIB/ABFM/_downloads/recall_captions_txt_2/` to their final `[m:ss]` time marks. Total unique recalled questions extracted: **549**.

## Summary by File

| file | kind_of_video | last_time_mark_read | rows_written | reason_if_0 |
|---|---|---|---|---|
| `-MGK4ybgnvk_part1of2.txt` | Exam analysis / memory-based recall (Jun 2025 — Part 1 of 2) | `[28:05]` | 8 | — |
| `-MGK4ybgnvk_part2of2.txt` | Exam analysis / memory-based recall (Jun 2025 — Part 2 of 2) | `[32:11]` | 1 | — |
| `3umWlhr72EQ.txt` | Exam analysis / memory-based recall (Jun 2026, Shift 1) | `[9:19]` | 18 | — |
| `4NiRBap9mZ8.txt` | Exam analysis / memory-based recall (Jun 2026, Shift 2 & Shift 3) | `[34:24]` | 20 | — |
| `5XnZHwEiNsI.txt` | Exam analysis / memory-based recall (Jun 2025, Shift 3) | `[12:37]` | 6 | — |
| `8FsGFx9hPEM_part1of2.txt` | Memory-based recalled questions (Jun 2026, Shift 2 — Part 1 of 2) | `[35:39]` | 13 | — |
| `8FsGFx9hPEM_part2of2.txt` | Memory-based recalled questions (Jun 2026, Shift 2 — Part 2 of 2) | `[50:41]` | 0 | All recalled questions in Part 2 repeated items already captured in Part 1 (deduplicated within same video) |
| `8VIUrEZk-1g.txt` | Exam analysis / memory-based recall (Jun 2025, Shift 3) | `[22:26]` | 32 | — |
| `DQ7ByOAhvZk.txt` | Memory-based recalled questions (Dec 2023, 9 Dec 2023) | `[40:19]` | 22 | — |
| `EOzx1fcGw1M.txt` | Exam analysis / memory-based recall (Dec 2025, Shift 2; 1 item Shift 1) | `[36:53]` | 32 | — |
| `ITl0tjzTp8o.txt` | Exam analysis / memory-based recall (Jun 2026, Shift 2) | `[13:12]` | 24 | — |
| `L5LVleY_zPU.txt` | Exam analysis / memory-based recall (Dec 2025, Shift 2; 1 item Shift 1) | `[20:02]` | 14 | — |
| `Lhm_sVWj1cE.txt` | Exam analysis / memory-based recall (Dec 2025, 13 Dec 2025, Shift 1) | `[17:09]` | 27 | — |
| `NeHmhqV1odY.txt` | Memory-based recalled questions (Dec 2023, 9 Dec 2023) | `[24:57]` | 18 | — |
| `PtNJn-L2cQQ.txt` | Exam analysis / memory-based recall (Jun 2025, 22 Jun 2025, Shift 2) | `[17:46]` | 29 | — |
| `QQgq3MfReTE_part1of2.txt` | Recalled questions + explanations (Jun 2023 — Part 1 of 2) | `[30:57]` | 9 | — |
| `QQgq3MfReTE_part2of2.txt` | Recalled questions + explanations (Jun 2023 — Part 2 of 2) | `[47:33]` | 3 | — |
| `S2JNVwFaBd8.txt` | Exam analysis / memory-based recall (Dec 2025, Shift 2 & 3) | `[19:02]` | 30 | — |
| `ZZEKqmEwBP8_part1of3.txt` | PYQ / recollected questions (Jul/Nov 2024 — Part 1 of 3) | `[34:08]` | 27 | — |
| `ZZEKqmEwBP8_part2of3.txt` | PYQ / recollected questions (Jul/Nov 2024 — Part 2 of 3) | `[65:32]` | 33 | — |
| `ZZEKqmEwBP8_part3of3.txt` | PYQ / recollected questions (Jul/Nov 2024 — Part 3 of 3) | `[101:24]` | 43 | — |
| `aP8faLwwKwo.txt` | Practice PYP session (Module C practice MCQs, no named shift/date recall) | `[58:22]` | 0 | Curated Module C practice MCQs (Q1-Q21 + 2 homework Qs) with no named exam date, shift, or specific exam-recall attribution |
| `aT-LjctnF4M.txt` | Exam analysis / memory-based recall (Jun 2026, 13 Jun 2026, Shift 1) | `[14:54]` | 30 | — |
| `cjKt7aO8jQA.txt` | Memory-based recalled paper (Jun 2025, 2 Jun 2025) | `[33:27]` | 20 | — |
| `fon1roAnnoM.txt` | Exam analysis / memory-based recall (Dec 2025, Shift 1) | `[23:52]` | 40 | — |
| `jqiKYy4JFgg.txt` | Memory-based recalled paper (Jun 2026, 13 Jun 2026) | `[49:09]` | 25 | — |
| `yWN7HFoJ4x8.txt` | Exam analysis / memory-based recall (Dec 2026, Shift 2; 2 items Shift 1) | `[44:39]` | 25 | — |

## Extracted Recalled Questions (CSV)

```csv
cycle,exam_date,shift,source_url,source_type,timestamp,question,numbers_given,claimed_answer,syllabus_id,confidence
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[0:31],"ROI initial cost numerical: given annual return and ROI percentage, calculate the initial cost.","Annual return = $5,000; ROI = 10%; options: $500, $5,000, $50,000 (caption '$00'), $5,00,000; formula: ROI = Yield / Cost * 100","$50,000",B3.9,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[2:35],Which of the following is NOT an advantage of planning in management?,Options: (A) better coordination; (B) optimal resource allocation; (C) reduces employee motivation due to rigid goal setting; (D) improved adaptability via milestones,(C) reduces employee motivation due to rigid goal setting,A2.4,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[6:40],"Break-Even Point (BEP) numerical: calculate BEP in units given fixed cost, selling price per unit, and variable cost per unit.","Fixed cost = $10,000 (caption briefly said $10 lakh then $10,000); SP/unit = $25; VC/unit = $15; options: 500, 750, 1,000, 1,250 units; BEP = FC / (SP - VC)","1,000 units",B6.1,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[10:46],"A startup developed a blood-testing machine and tested its prototype, and now needs funding for production. Which type of financing is most suitable?",Options: (A) Venture Capital; (B) Bank loan; (C) Crowdfunding; (D) Government grant,(A) Venture Capital,D3.1,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[13:20],Which statement about warrants is INCORRECT?,Options: (A) right not obligation to buy shares at fixed price; (B) preferential allotment in India requires 100% upfront payment; (C) can be attached to debt as sweetener or issued to promoters; (D) conversion price follows SEBI historical stock price rules,"(B) 100% upfront payment (SEBI requires 25% upfront, balance on conversion)",D1.4,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[18:23],"A startup has 8 independent critical success factors, each with an 80% probability of success. What is the overall probability of success?","8 independent factors; p = 80% (0.8) each; options: (A) 80%, (B) 17%, (C) 50%, (D) 10%; formula: 0.8^8 = 0.16777",(B) 17%,D2.3,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[20:56],Discounted Cash Flow (DCF) valuation can be reliably applied to an intangible asset only if it meets which condition?,Options: (A) has physical form and can be sold separately; (B) is independent and generates identifiable cash flows; (C) is listed on a public stock exchange; (D) value is purely based on market speculation,"(B) is independent and generates identifiable cash flows (e.g., patented technology earning royalty)",C2.1,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[25:32],Which of the following defines a demerger in corporate restructuring?,Options: (A) merger of two companies to form a new entity; (B) transfer of one or more business undertakings from one company to another creating a separate entity; (C) liquidation of company assets to pay off debt; (D) hostile takeover of a company by another firm,(B) transfer of one or more business undertakings from one company to another,C5.5,high
Jun 2025,,,https://youtu.be/-MGK4ybgnvk,youtube,[28:36],"A cement company's annual growth declines linearly from a high rate before stabilizing at a steady rate after some years. Which valuation model best captures this growth pattern? (Question starts in part 1 at [28:05], answered in part 2 at [28:36].)",Options: (A) Two-stage (abrupt drop); (B) H-Model (linear decline); (C) Three-stage; (D) Four-stage; example: 15% declining linearly over 5 years to 5%,(B) H-Model,C2.4,high
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[0:35],Difference between warrants and convertible debentures.,not given,not given,D1.6,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[1:07],Dividend Discount Model (DDM) / Gordon Growth Model.,D1 / (r - g); zero-growth D1 / r,not given,C2.4,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[1:37],"4 to 5 questions plus a case study on DOL, DFL, and DTL (algebraic and % change formulas).","DOL, DFL, DTL (also reiterated at [3:42])",not given,B2.5,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[2:09],"Motivation theories (Herzberg, Vroom Expectancy Theory).",not given,not given,A5.5,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[2:39],Leadership / Directing (heavy weightage in Shift 1).,not given,not given,A5.4,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[2:39],Price-to-Sales (P/S) ratio formula involving Net Profit Margin (NPM) as the dominating factor.,P/S ratio; Net Profit Margin (NPM); PEG and P/B mentioned at [4:12] as related prep,not given,C3.2,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[3:11],Break-Even Analysis formula question.,FC / Contribution per unit,not given,B6.1,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[4:12],Questions on SPAC (Special Purpose Acquisition Company).,not given,not given,D7.1,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[4:42],Predictive analytics (business analytics).,not given,not given,D5.2,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[4:42],Cost efficiency question comparing cost allocated vs actual cost.,cost allocated vs actual cost; speaker also mentions 'profit per invested',not given,B6.1,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[5:12],"Green bonds question (climate finance, green finance, and sustainable finance scope).",not given,not given,D6.2,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[5:44],Synergy trap in M&A comparing combined PV(AB) vs PV(A) + PV(B).,PV(AB) vs PV(A) + PV(B),not given,C5.2,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[5:44],"PE/VC exit strategies (IPO, trade sale, secondary buyout).",not given,not given,D3.8,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[6:45],M&A deal structuring.,not given,not given,C6.1,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[7:15],Theory question on venture capital.,not given,not given,D3.1,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[7:15],International Valuation Standards (IVS).,not given,not given,C1.1,low
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[7:46],Damodaran's Bludgeon view on using multiple valuation multiples.,not given,not given,C3.4,medium
Jun 2026,,Shift 1,https://youtu.be/3umWlhr72EQ,youtube,[8:17],Staffing: training and difference between recruitment and selection.,not given,not given,A4.7,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[2:49],"Comparison of 3 mutually exclusive projects (A, B, C) using NPV (DCF capital budgeting method) to find which project is best.","Projects A, B, C; mutually exclusive; NPV",not given,B3.9,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[4:20],Case study on management process.,not given,not given,A1.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[4:52],P/E ratio calculation and match-the-following question.,P/E = MPS / EPS or (1 - b) / (r - ROE * b),not given,C3.2,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[5:23],Questions on mergers and acquisitions.,not given,not given,C5.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[5:53],Question on SPAC (Special Purpose Acquisition Company).,not given,not given,D7.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[5:53],Question on startups.,not given,not given,D2.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[6:28],8 to 10 questions on corporate valuation.,8-10 questions reported,not given,C1.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[6:28],"Preference shares under Section 43 of Companies Act, 2013 and rights on winding up ([7:29]).","Section 43, Companies Act, 2013",not given,D1.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[7:29],Match-the-following question on venture capital (VC).,not given,not given,D3.1,low
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[8:30],Case study on demerger.,not given,not given,C5.5,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[9:32],3 questions on SPV (Special Purpose Vehicle).,3 questions reported,not given,D7.1,low
Jun 2026,,Shift 2,https://youtu.be/4NiRBap9mZ8,youtube,[10:04],Capital budgeting / WACC numerical (explicitly cited as Shift 2 by candidate): company invests Rs 720 crore with initial cash flow Rs 95 crore; grows 18% in year 1 and 7% for next 4 years.,Investment = Rs 720 crore; initial CF = Rs 95 crore; year 1 growth = 18%; next 4 years growth = 7%; caption incomplete,not given,B4.1,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[10:41],Two companies A and B have a buyer-seller relationship. What type of merger is this?,Companies A and B; buyer-seller relationship,Vertical merger,C5.1,high
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[14:20],Numerical on FCFF (Free Cash Flow to Firm).,not given,not given,C2.5,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[16:22],"Corporate valuation standard IVS 105 (caption says 'IBS 105') covering market, income, and cost approaches.","IVS 105; market, income, cost approaches",not given,C1.1,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[25:36],Numerical on SPAC (reported in both Shift 2 and Shift 3).,not given,not given,D7.1,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[26:37],Case study and numerical on Profitability Index (PI) and NPV ([28:11]).,"PI, NPV",not given,B3.9,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[30:11],"Numerical on Enterprise Valuation multiples (EV/EBITDA, EV/Book Value, EV/Sales, EV/FCFF).","EV/EBITDA, EV/Book Value, EV/Sales, EV/FCFF",not given,C3.3,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[30:41],NPV numerical / case study comparing 3 companies over 4 years.,3 companies; 4 years,not given,B3.9,medium
Jun 2026,,Shift 3,https://youtu.be/4NiRBap9mZ8,youtube,[32:12],Question based on spot rate.,caption unclear ('spot rate 95 India 4'),not given,B4.3,low; caption unclear
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[2:26],Numerical on Net Present Value (NPV).,not given,not given,B3.9,low
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[2:26],"Numericals on DFL, DOL, and DCL.",not given,not given,B2.5,low
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[2:56],Numerical on Accounting Rate of Return (ARR).,not given,not given,B3.9,low
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[2:56],Numerical on spot rate.,not given,not given,B4.3,low
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[3:27],"Equity valuation multiple models: P/S, P/E, and P/B ratios (also noted at [5:00]).","P/S, P/E, P/B ratios",not given,C3.2,low
Jun 2025,,Shift 3,https://youtu.be/5XnZHwEiNsI,youtube,[4:30],Mergers and Acquisitions (many questions reported).,not given,not given,C5.1,low
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[1:06],"Numericals on leverages: DOL, DFL, and DCL/DTL (also repeated in part 2 at [36:10]).",Contribution = Sales - VC or Sales * PV Ratio; EBIT = Contribution - FC; EBT = EBIT - Interest; DOL = Contribution/EBIT; DFL = EBIT/EBT; DCL = Contribution/EBT,not given,B2.5,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[5:38],"Equity valuation multiple models: P/S (asked in Shift 1), P/E, and P/B ratios.",P/E = MPS/EPS or (1-b)/(r - ROE*b); P/B = ROE*(1-b)/(r-g); P/S = Market Cap/Annual Sales or MPS/Sales per share,not given,C3.2,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[7:40],Case study / numerical on Accounting Rate of Return (ARR) (also repeated at [21:06] and part 2 [36:10]).,"3 methods: Annual basis, Total investment basis, Average investment basis ((Initial + Scrap)/2)",not given,B3.9,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[13:49],Question on valuation types.,not given,not given,C1.1,low
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[13:49],"Question on PEG ratio (speaker adds at part 2 [44:03] that earnings growth should be entered as a whole number percentage, not decimal).",PEG = PE / Earnings growth rate (whole number %),not given,C3.2,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[15:57],Motivation theory question on Theory X and Theory Y (also mentioned at [13:49] and [33:31]).,Theory X: people dislike work; Theory Y: people love work under good culture,not given,A5.5,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[16:28],Case study on merger and synergy (explained at [19:03] as combined value > sum of individual values).,"Example used by speaker: A = Rs 50 cr, B = Rs 60 cr, combined = Rs 130 cr",not given,C5.2,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[16:59],"5 questions on types of mergers (horizontal, vertical, conglomerate).",5 questions reported,not given,C5.1,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[23:48],Questions on leadership models / types of leadership (also mentioned at [17:31]).,not given,not given,A5.4,low
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[23:48],Question on Net Present Value (NPV) DCF capital budgeting method (also repeated in part 2 at [36:10]).,NPV > 0 accept; NPV < 0 reject; NPV = 0 no profit no loss,not given,B3.9,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[25:18],Questions on startup guidelines and match-the-following on startups (part 2 [37:11]).,not given,not given,D2.1,low
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[25:18],Question on internal accruals.,"Retained earnings, depreciation, provisions, reserves",not given,B2.1,medium
Jun 2026,,Shift 2,https://youtu.be/8FsGFx9hPEM,youtube,[28:25],Question on Artificial Intelligence (AI) (also repeated in part 2 at [37:11]).,not given,not given,D5.1,low
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[1:11],Financial leverage topic asked (part of 6-7 marks leverage block),,not given,B2.1,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[1:11],Operating leverage topic asked (part of 6-7 marks leverage block),,not given,B2.3,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[1:42],Total / combined leverage topic asked,,not given,B2.5,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[2:44],Risk Adjusted Discount Rate (RADR) question,,not given,B5.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[3:46],Payback period calculation,,not given,B3.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[3:46],Net Present Value (NPV) question,,not given,B3.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[3:46],Accounting Rate of Return (ARR) question,,not given,B3.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[4:17],P/E ratio question,,not given,C3.2,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[4:17],Dividend Discount Model (DDM) question,,not given,C2.4,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[4:17],Spot rate question,,not given,B4.3,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[5:48],"Sensitivity analysis, scenario analysis and simulation questions",,not given,B5.2,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[5:48],Profitability Index (PI) question,,not given,B3.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[6:50],SPAC case study / questions (5-6 marks),,not given,D7.1,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[7:51],Anti-takeover defenses question,,not given,C5.7,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[7:51],Types of mergers question,,not given,C5.1,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[7:51],Tax exemptions in mergers and acquisitions,,not given,C6.4,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[7:51],Directing case study,,not given,A5.1,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[8:23],Internal and external factors analysis,,not given,A1.8,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[8:57],Contingency plans question,,not given,A2.7,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[9:58],Partial sell-off / divestitures question,,not given,C5.12,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[9:58],PNCPS / PCNPS preference share question,,not given,D1.3,low caption unclear
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[11:06],IRR comparison with NPV and PI,,not given,B3.9,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[11:37],Angel investors (no-option question confirmed at [16:39]),,not given,D2.8,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[12:10],Bootstrapping question,,not given,D2.8,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[13:24],Artificial Intelligence (AI) case study,,not given,D4.2,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[13:24],Discounted Cash Flow (DCF) question,,not given,C1.5,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[14:28],Relative valuation and EV/EBITDA multiple,,not given,C3.3,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[15:33],Alderfer's ERG theory of motivation,,not given,A5.5,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[16:07],"P/S, P/B and PEG ratio questions",,not given,C3.2,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[17:14],Steps of company valuation,,not given,C1.6,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[17:46],EV/Book Value multiple; ISO 32210 and ISO 14008,,not given,D6.1,medium
Jun 2025,,Shift 3,https://youtu.be/8VIUrEZk-1g,youtube,[18:17],Hillier model; ABC costing; overseas project valuation; ISO 14001 & 14007; leadership case study; BEP ([19:47]),,not given,B5.4,medium
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[0:54],Full form of WING and SIDBI FoF women reservation,SIDBI Rs 10000 cr FoF 10% reservation,Women Capacity Development Program,D2.10,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[3:01],Which is incorrect about McGregor's Theory X and Theory Y,Theory X described as self-directed and creative,Theory X = self-directed/creative is incorrect,A5.5,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[6:04],Which is incorrect about Maslow's hierarchy of needs,,Order of importance statement (caption unclear),A5.5,low caption unclear
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[8:39],Which is incorrect about relative valuation,,Focus on absolute value,C3.1,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[9:39],Which is NOT an internal analysis tool?,"Gap analysis, SWOT, Strategy evaluation",None of the above,A1.8,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[12:14],Which is NOT an advantage of planning?,,Always results in trustworthy data,A2.4,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[14:16],ISO standard for environmental costs and benefits,,ISO 14007,D6.1,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[16:21],Startup India Yatra target cities,,Tier 2 and Tier 3 cities,D2.10,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[17:52],Higher P/E ratio than peers indicates,,Stock is overvalued,C3.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[19:27],Which is NOT factored into WACC calculation?,,Individual tax rate on interest income,C2.1,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[21:30],Ratio showing market readiness to pay per Rs 1 of EPS,,P/E ratio,C3.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[22:34],Startup India Seed Fund Scheme launched by,,DPIIT,D2.10,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[24:09],Which is incorrect about Venture Capital roles?,"Analyst, Associate, Partner, Venture Partner, EIR",Venture partners involved in day-to-day operations & investment decisions (incorrect),D3.3,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[26:17],Internal annual rate of return VC firm must deliver to LPs before receiving profit,"Fund load rate, Hurdle rate, None of the above",Hurdle rate,D3.5,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[27:18],Term used for investors in venture capital firms,"General partners, Limited partners, EIR, None of the above",Limited partners,D3.3,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[28:20],Which is true regarding return on Venture Capital?,"Debt 8-10%, Equity 12-15%, VC 25-35%",More than equity and more than debt,D3.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[29:22],Which one is NOT an intangible fixed asset?,"Patents, License, Plant and machinery, Software",Plant and machinery,C1.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[30:24],Calculate P/E multiple,"ROE=20%, r=15%, dividend payout=0.3, retention ratio b=0.7",30 (verified: 0.3 / (0.15 - 0.20*0.7) = 30.0),C3.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[32:28],Valuation approach adding current market value of all outstanding securities on public exchange,"Stock and debt, Direct comparison, DCF, None of the above",Stock and debt approach,C1.4,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[34:32],Calculate P/B multiple,"ROE=25%, r=18%, dividend payout=0.5, growth g=15%",4.17 (verified: 0.25*0.5 / (0.18-0.15) = 4.1667),C3.2,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[35:35],What does the second E stand for in PESTEL analysis?,"Economic, Environmental, External, Exterior",Environmental,A1.8,high
Dec 2023,2023-12-09,,https://youtu.be/DQ7ByOAhvZk,youtube,[37:40],Debt securities designed to finance environmentally friendly projects,"Sustainable bonds, Farm bonds, Green bonds, None of the above",Green bonds,D6.2,high
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[0:14],Three-stage growth model case study,,not given,C2.4,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[1:57],Risk Adjusted Discount Rate (RADR),,not given,B5.9,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[2:37],Financial leverage question,,not given,B2.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[2:37],Break-even point (BEP) question,1000 units mentioned,not given,B6.1,low
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[3:07],Terminal value case study,,not given,C2.4,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[3:07],EV ratios (EV/EBITDA / EV/Book Value),,not given,C3.3,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[3:58],Spot rate calculation,,not given,B4.3,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[4:29],"ROIC, NOPAT and WACC case study",,not given,C2.1,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[4:29],Arbitrage Pricing Theory (APT) repeated from Shift 1,,not given,B4.8,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[4:29],Home currency and foreign currency NPV/payback case study,,not given,B4.3,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[5:31],"P/E, P/B and P/S multiple questions",,not given,C3.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[6:06],Mutual funds questions (3 Qs),,not given,D1.2,low
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[7:01],Taxation of shareholders in mergers,,not given,C6.4,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[7:31],Mergers questions (~10 Qs incl. S Dairy/N Dairy horizontal merger),,Horizontal merger,C5.1,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[7:31],Conglomerate and reverse merger questions,,not given,C5.1,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[8:09],Relevant cost below BEP,,not given,B6.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[10:05],Modified Internal Rate of Return (MIRR) theory,,not given,B3.9,medium
Dec 2025,,Shift 1,https://youtu.be/EOzx1fcGw1M,youtube,[12:46],Interest Coverage Ratio (ICR) - noted as Shift 1 only,,not given,B2.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[17:40],Green bonds question,,not given,D6.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[18:10],Delegative authority / leadership style,,not given,A5.4,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[19:13],Black-Scholes option pricing theory,,not given,C4.9,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[19:43],Organizing culture and organizational manual,,not given,A3.8,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[19:43],PESTEL analysis,,not given,A1.8,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[22:49],Startup India Action Plan and startup stages,,not given,D2.2,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[23:19],Mezzanine financing,,not given,D1.11,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[24:23],Data mining sequence,,not given,D4.4,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[24:55],"Business, corporate and functional strategies",,not given,A1.6,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[24:55],Accounting Rate of Return (ARR),,not given,B3.9,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[25:28],VC vs PE and VC roles,,not given,D3.3,medium
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[27:02],Operating leverage (DOL) truck numerical,"1400 units, SP=250, VC=100, FC=75000",1.56 (verified: DOL=1.5556),B2.4,high
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[28:02],Combined leverage (DCL) numerical,"Sales=20L, VC=14L, FC=3L, Debt=4L @ 8%",2.23 (verified: 6L / 2.68L = 2.2388; rounds to 2.24),B2.5,high
Dec 2025,,Shift 2,https://youtu.be/EOzx1fcGw1M,youtube,[30:09],DOL with PV ratio,,not given,B2.4,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[0:47],P/E ratio question,not given,not given,C3.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[0:47],P/S ratio impact question,not given,not given,C3.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[0:47],PEG ratio question,not given,PE / expected growth rate,C3.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[1:19],Home currency approach,not given,not given,B4.3,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[1:19],Leadership style question,not given,not given,A5.4,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[1:19],Motivation style question,not given,not given,A5.5,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[1:52],Case study on ARR (all 3 methods) and NPV (confirmed at [7:44]),not given,not given,B3.9,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[1:52],Mergers question,not given,not given,C5.1,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[2:23],Three-stage growth model case study,"g=18% for 3 yrs, 4% for next 4 yrs, 7% infinite, r=12% (caption unclear)",not given,C2.4,low caption unclear
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[2:53],SPAC question,not given,not given,D7.1,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[2:53],Degree of Combined Leverage (DCL),not given,not given,B2.5,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[2:53],Degree of Financial Leverage (DFL),not given,not given,B2.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[3:25],CAPM model question,not given,Rf + Beta*(Rm - Rf),B4.8,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[3:57],Venture capital positions match-the-following (confirmed at [8:59]),"Analyst, Principal, LP, Associate",not given,D3.3,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[5:00],Types of leadership,"Autocratic, laissez-faire, democratic",not given,A5.4,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[5:32],Synergy in mergers,not given,V(A+B) > VA + VB,C5.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[5:32],Preference share case study,not given,not given,D1.3,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[5:32],Planning stages,not given,not given,A2.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[6:10],Numericals from mergers,not given,not given,C5.3,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[6:10],Expected return at end of term,not given,not given,B4.7,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[6:40],Spot rate (international project),not given,not given,B4.3,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[6:40],Risk Adjusted Discount Rate (RADR),not given,not given,B5.9,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[6:40],Startup companies and green bonds,not given,not given,D6.2,medium
Jun 2026,,Shift 2,https://youtu.be/ITl0tjzTp8o,youtube,[8:16],Internal accruals / retained earnings,not given,not given,B1.2,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[0:44],Green finance question,not given,not given,D6.2,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[1:14],"Mergers (8-10 Qs: horizontal, vertical, reverse at [2:49], conglomerate, congeneric)",not given,not given,C5.1,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[4:23],"P/E, P/B and P/S ratio questions",P/B formula stated as ROE*(1-b)/(r-g) (caption says 1-3),not given,C3.2,low caption unclear
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[5:56],Break-even point in units and rupees,not given,not given,B6.1,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[7:27],Degree of Financial Leverage (DFL),not given,not given,B2.2,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[7:27],Degree of Combined Leverage (DCL),not given,not given,B2.5,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[7:27],Degree of Operating Leverage (DOL),not given,not given,B2.4,medium
Dec 2025,,Shift 1,https://youtu.be/L5LVleY_zPU,youtube,[9:31],PV ratio based contribution question (noted as Shift 1),not given,not given,B6.1,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[10:02],Spot rate formula,not given,not given,B4.3,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[11:37],EV/EBITDA ratio,not given,not given,C3.3,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[11:37],EV/Book Value ratio,not given,not given,C3.3,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[14:42],Interest coverage ratio,not given,EBIT / Interest,B2.2,medium
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[15:14],PESTEL analysis (external factors only),not given,not given,A1.8,low caption unclear
Dec 2025,,Shift 2,https://youtu.be/L5LVleY_zPU,youtube,[17:21],Delegating / laissez-faire leadership style,not given,not given,A5.4,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[0:45],McClelland need theory of motivation,not given,not given,A5.5,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[0:45],Startup Action Plan,not given,not given,D2.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[0:45],AI uses computer vision to conceptualize objects (fill in blank),not given,Computer vision,D4.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[1:15],DFL calculation,not given,EBIT / EBT,B2.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[1:15],AI in banking and finance,not given,not given,D4.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[1:54],Types of mergers,not given,not given,C5.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[1:54],Interest coverage ratio,not given,EBIT / Interest,B2.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[1:54],Cyclical and non-cyclical firms,not given,not given,C4.10,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[2:27],Combined leverage (DCL) calculation,not given,Contribution / EBIT (answer looks wrong: DCL = Contribution / EBT),B2.5,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[2:27],Steps of relative valuation model,not given,not given,C3.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[3:03],Discounted cash flow (DCF) approach calculation,not given,not given,C1.5,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[3:03],Match the following on ISO standards,not given,not given,D6.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[3:03],Components of planning,not given,not given,A2.6,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[4:22],Equity valuation multiple models,not given,not given,C3.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[4:56],"DCL, DFL and ROI questions",not given,not given,B3.9,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[4:56],EV/EBITDA multiple,not given,not given,C3.3,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[4:56],WACC calculation,not given,Wd*Kd + We*Ke*(1-t) (answer looks wrong: tax shield applies to debt i.e. Wd*Kd*(1-t) + We*Ke),C2.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[5:38],CAPM model,not given,Rf + Beta*(Rm - Rf),B4.8,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[5:38],Green bond question,not given,not given,D6.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[6:40],Alternative cost / opportunity cost,not given,not given,B6.2,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[6:40],Cost-volume-profit (CVP) analysis,not given,not given,B6.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[6:40],Cash flow after tax (CFAT) numerical,not given,PAT + Depreciation,B3.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[7:12],Profitability Index (PI),not given,PV inflow / PV outflow,B3.9,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[7:12],Corporate risk analysis elements (IAM),not given,"Identification, assessment, mitigation, control and monitoring",B5.7,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[8:14],Responsibility accounting (theoretical) and real estate firms valuation,not given,not given,A6.1,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[9:16],Exit strategies for VC and PE,"Secondary sale, IPO, acquisition",not given,D3.8,medium
Dec 2025,2025-12-13,Shift 1,https://youtu.be/Lhm_sVWj1cE,youtube,[9:50],Inbound acquisition; FOC/FCC model (caption FOCC); SWOT; BEP case study; 4 elements of directing ([10:23]),not given,"Supervision, motivation, communication, leadership",A5.1,low caption unclear
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[1:03],Which is untrue about Private Equity (PE)?,,PE is more liquid than publicly traded stock,D3.2,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[3:59],Objective of Startup India Single-Use Plastic International Challenge,,Reduce plastic in food and beverage industry,D2.10,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[5:01],Which is an incorrect benefit of a term loan?,,Heavy borrowing is always rated above low/no borrowing,B1.4,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[7:03],Which is false about equity of a new project?,,Cost of raising equity is much lower than other securities,B1.1,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[8:35],Match ISO standards,"ISO 32210, 14007, 14008, 14097",All four correctly matched,D6.1,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[9:06],Match benefits of green investment,not given,not given,D6.2,medium
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[11:38],Which is untrue about formal organization?,,No predetermined chain of command,A3.6,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[13:40],Which is true about organizational chart?,"Statements 1, 2, 3 true; overlapping authority false","1, 2 and 3 true",A3.8,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[15:13],Which is true about organizational manual?,,Helps employees quickly learn processes and practices,A3.8,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[16:14],Two significant procedures after SPAC creation,,Shareholder approval and proxy statement / Form 8-K,D7.1,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[17:18],Growth pattern assumption in 1-/2-/3-stage valuation model,,Current status assumed to be stable growth stage,C2.4,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[18:19],Purpose of Startup India Yatra,,"Boot camps for idea validation, awareness workshops and pitching in Tier 2 to Tier 6 cities",D2.10,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[18:50],Which does NOT represent a central component of the Quantitative School of Management?,"Models/hypotheses, data analysis, empirical data collection, focus on motivation",Focus on motivation,A1.2,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[19:20],Correct method for valuing an asset using the relative valuation model,,Comparison of financial ratios with nearest competitor,C3.1,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[19:50],Asset valuation using the DCF approach is predicated on,,Present value of sum of future cash flows adjusted for risk factor,C1.5,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[20:21],Minimum net tangible assets required for an Angel Investor under AIF (no-option numerical),Whole number in crore rupees,2 crore,D2.8,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[21:24],How do international foundations and NGOs typically finance green projects?,"Bank guarantee, underwriting, loan, project-specific grant",Project-specific grant,D6.2,high
Dec 2023,2023-12-09,,https://youtu.be/NeHmhqV1odY,youtube,[22:25],Disadvantage of green bonds associated with cost,,"Labeling, certification, administrative, verification and monitoring costs",D6.2,high
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[1:08],Two questions on Schools of Management,2 questions,not given,A1.5,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[1:38],Questions on definitions of planning,,not given,A2.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[3:13],Questions on organizational structures (organizing),,not given,A3.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[4:47],Case study on forced-choice method of performance appraisal (staffing),case study format,not given,A4.3,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[4:47],Question on theories of motivation (directing),,not given,A5.5,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[4:47],Question on break-even point (controlling),,not given,A6.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[5:47],Multiple questions on leverage (operating/financial/combined),5-7 questions,not given,B2.4,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[6:18],Case study on Josephson Institute ethical decision-making model,case study,not given,B1.1,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[6:18],Question on Enterprise Value (EV) calculation,market value of equity + debt - cash (if cash given),not given,C1.3,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[6:18],Questions on Gordon Growth Model / Discounted Cash Flow (DCF),4-5 marks weightage,not given,C2.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[6:50],"Questions on relative valuation models (P/E, P/S, P/B, EV/EBITDA)",,not given,C3.3,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[7:51],Two questions on international capital budgeting,2 questions,not given,B4.3,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[7:51],Question on relevant costing,,not given,B6.2,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[7:51],Question on Cost-Volume-Profit (CVP) decision making,,not given,B6.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[8:21],Question on Accounting Rate of Return (ARR),,not given,B3.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[8:21],Conceptual question on cost of retained earnings (personal tax rate adjustment),Ke*(1 - personal tax rate),not given,B2.2,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[8:52],Question on types/features of equity shares (sources of finance),,not given,B2.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[8:52],Question on Perpetual Non-Cumulative Preference Shares (PNCPS),,not given,D1.3,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[9:56],Question on difference between merger and amalgamation,A+B -> new entity (amalgamation) vs one absorbs other (merger),not given,C5.1,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[9:56],Question on Special Purpose Acquisition Company (SPAC),,not given,D7.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[10:30],Question on hybrid securities and warrants,,not given,D1.4,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[10:30],Four questions on startups,4 questions,not given,D2.1,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[10:30],Case study on Artificial Intelligence (AI),case study,not given,D4.2,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[11:02],Question on business incubators (venture capital funding),,not given,D2.8,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[11:34],Question on WING scheme / Startup India Seed Fund Scheme,,not given,D2.10,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[12:07],Question on approvals required for issuing new shares (BoD / shareholders SR / SEBI/exchange),,"BoD, shareholders special resolution, SEBI/stock exchange",B2.1,medium
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[14:13],Question on bridge financing,,not given,D3.3,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[14:43],Question on SIDBI contribution to AIFs/VC,,not given,D3.4,low
Jun 2025,2025-06-22,Shift 2,https://youtu.be/PtNJn-L2cQQ,youtube,[15:14],Question on ISO 14000 series / sustainable finance ISO standard,1400x / 32210 series,not given,D6.1,low
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[0:33],Which of the following is NOT a step in the data mining process?,"Options: Data cleaning, Data exploration, Data modeling, Data visualization",Data modeling (answer looks wrong: speaker says visualization is not a step at 2:07 then picks Data modeling citing ML; in CRISP-DM modeling is a core step),D5.4,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[3:08],Which of the following is NOT a component of planning?,"Options: Goal setting, Strategy development, Executing the plan, Monitoring and evaluating results",Executing the plan,A2.1,high
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[5:11],Which of the following is NOT used to calculate Degree of Operating Leverage (DOL)?,"Options: Contribution margin, Fixed cost, Variable cost, Sales","Contribution margin in part 1 (7:43) and Sales in part 2 (31:59) (answer looks wrong: DOL = Contribution/EBIT = (Sales-VC)/(Sales-VC-FC), so Contribution margin, Sales, VC, and FC are all used)",B2.4,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[9:46],Which of the following is NOT a characteristic of Big Data?,"Options: Volume, Velocity, Variety, Veracity","Velocity (answer looks wrong: all four V's—Volume, Velocity, Variety, Veracity—plus Value are standard Big Data characteristics)",D5.2,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[11:49],Which of the following is NOT a risk associated with investing in a SPAC?,"Options: Unable to find suitable target, Overpayment, Unable to complete due to regulatory issues, Share may be illiquid after acquisition completes",SPAC share may be illiquid after acquisition completes (note: speaker confuses argument in part 2 at 37:37),D7.1,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[14:51],Which of the following is NOT an example of a hybrid finance product?,"Options: Convertible bond, Preferred stock, CDO, ETF",ETF,D1.1,high
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[17:58],Which of the following is NOT a direct benefit of using business analytics?,"Options include operational insights, increasing efficiency, cost reduction, customer satisfaction",Customer satisfaction,D5.4,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[21:36],Which statement is TRUE about mezzanine financing?,"Capital for expansion/acquisition, hybrid of debt and equity","Subordinate to senior debt, senior to equity",D1.11,high
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[22:07],What is the best definition of Management by Objectives (MBO)?,"Cyclical process of setting SMART objectives, measuring performance against set targets",All of the above,A2.5,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[32:30],What is the correct formula for Degree of Operating Leverage (DOL)?,"Options include Contribution margin / Fixed cost, Contribution margin / Sales, EBIT / Sales","Contribution margin / Fixed cost (answer looks wrong: correct DOL formula is Contribution / EBIT, not Contribution / Fixed cost)",B2.4,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[44:58],Which of the following is NOT a feature of mezzanine financing?,,Secured by borrower assets (mezzanine financing is unsecured/subordinated),D1.11,medium
Jun 2023,,,https://youtu.be/QQgq3MfReTE,youtube,[46:30],Which of the following is NOT a type of green bond?,"Options mentioned: Climate bond, Sustainability bond, Social bond, Water bond",not given (video cuts to course promo),D6.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[2:00],Question on debt-to-equity ratio,,not given,B2.4,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[2:31],Question on Startup India Action Plan and startup concept,,not given,D2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[2:31],MCQs on sunk cost,,not given,B6.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[3:02],Multiple questions on Weighted Average Cost of Capital (WACC),more than 5 questions,not given,C2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[3:33],Question on EV/EBIT valuation multiple,,not given,C3.3,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[4:03],Case study on Dividend Discount Model (DDM),Shift 2 case study,not given,C2.1,medium
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[4:34],Numericals on H-model valuation,,not given,C2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[4:34],Case study on financial forecasting,case study,not given,C1.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[5:36],Multiple MCQs and 2 case studies on Mergers & Acquisitions (M&A),"10 questions across Shift 2 & 3, 2 case studies",not given,C5.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[5:36],"Question on stages of startup (seed stage, R&D)",,not given,D2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[6:08],Case study on PESTEL analysis,case study,not given,A1.8,medium
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[7:10],Questions on organizing,,not given,A3.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[7:10],Case study on terminal value,case study,not given,C2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[7:10],Questions on Return on Invested Capital (ROIC),,not given,C1.5,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[7:41],Numerical on NOPLAT (Net Operating Profit Less Adjusted Taxes),Shift 3 numerical,not given,C1.5,medium
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[7:41],Question on data mining (unstructured to structured data),,not given,D5.4,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[8:11],Home currency numerical finding NPV and payback period,,not given,B4.3,medium
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[8:43],Numerical on Price-to-Earnings (P/E) ratio,,not given,C3.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[8:43],Numerical on Price-to-Book (P/B) ratio,,not given,C3.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[8:43],Numerical on Price-to-Sales (P/S) ratio,,not given,C3.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[9:16],Question on Black-Scholes model (used for options and warrants valuation),,Options and warrants,D1.7,high
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[9:47],Multiple questions on ISO standards (sustainable finance),,not given,D6.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[10:19],Foreign currency capital budgeting case study finding NPV,case study,not given,B4.3,medium
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[10:19],Questions on NPV and Accounting Rate of Return (ARR),,not given,B3.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[10:51],Question on three-stage growth model,,not given,C2.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[13:55],"Multiple questions on DFL, DOL, and DCL",,not given,B2.4,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[14:55],Two questions on hybrid financing,2 questions,not given,D1.1,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[14:55],Question on role of AI in banking and finance sector,,not given,D4.2,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[15:25],Question on advantages of business analytics,,not given,D5.4,low
Dec 2025,,Shift 2 & 3,https://youtu.be/S2JNVwFaBd8,youtube,[15:25],Question on SPAC advantages and stages,,not given,D7.1,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[1:32],"Who gave the POLC (Planning, Organizing, Leading, Controlling) functions of management?",,Henri Fayol,A1.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[2:34],Which motivation theory is known as satisfier-dissatisfier theory?,,Herzberg's Motivation-Hygiene (Two-Factor) Theory,A5.5,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[4:08],Identify correct statements regarding Henri Fayol and F.W. Taylor (scientific management 1911),,Statements 1 and 3 (Taylor wrote Principles of Scientific Management in 1911),A1.5,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[4:38],"Which school of management focuses on technology, efficiency, and error rectification?",,Classical/Traditional school,A1.5,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[5:38],Which assumptions of Maslow's hierarchy of needs theory are NOT correct?,,Options C and D,A5.5,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[8:11],Why is planning considered the basis of management?,,Provides direction for organizational efforts,A2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[9:44],Identify the external environmental factors under PESTEL analysis,,Economical and Legal (options 2 and 4),A1.8,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[10:49],What does span of management refer to?,,Maximum number of direct subordinates a manager can effectively supervise,A3.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[11:20],What are the three stages of Kurt Lewin's change management model?,,"Unfreeze, Change, Refreeze (solid to liquid analogy)",A3.12,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[12:22],"In SMART goals, what does 'S' stand for?",,Specific,A2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[12:53],Who introduced Management by Objectives (MBO) and its 5-step process?,,Peter Drucker,A2.5,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[13:55],Calculate expected return using CAPM,"Rf=3.5%, Rm=12%, Beta=1.8",18.8% (3.5 + 1.8*(12-3.5) = 18.8%),B4.8,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[16:01],Activity-Based Costing (ABC) numerical on LED bulbs,"15,000 units, SP=1200, VC=1000, batch=50, setup=600, FC=12 lakh (caption says 1L then 12L)",caption unclear,B6.3,low; caption unclear
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[20:40],"In Hillier's model for capital budgeting risk, which measure is computed?",,Standard deviation,B5.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[21:42],Calculate DOL and % change in EBIT for a 10% increase in sales,"12,000 shirts, SP=600, VC=200, FC=25.5 lakh",DOL=2.13; +10% sales -> +21.33% EBIT,B2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[25:22],What does Profitability Index (PI) > 1 indicate?,,PV of cash inflows exceeds initial outlay,B3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[26:25],Calculate Accounting Rate of Return (ARR),"Investment=5 lakh, Profit before dep=2 lakh, Dep=1 lakh",20% ((2L-1L)/5L = 20%),B3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[27:26],Which statement about payback period method is NOT true?,,Takes time value of money into account,B3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[27:56],Question on international portfolio investment / cross-border capital budgeting,,not given,B4.3,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[28:56],What is the formula for Degree of Total Leverage (DTL)?,,DOL * DFL = Contribution / EBT,B2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[29:27],"If fixed costs are greater than variable costs, what does it indicate?",,High operating leverage,B2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[29:57],Calculate 2-year forward exchange rate using Interest Rate Parity (IRP),"Spot=83, India rate=9%, US rate=3%, t=2 years",Rs 92.95 (83*(1.09/1.03)^2 = 92.95; note speaker says 93.94 at 30:59 then corrects to 92.95 at 75:19),B4.3,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[31:30],What does a call option on debentures allow?,,Company can repay principal before the due date,D1.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[32:02],What is the purpose of Modified Internal Rate of Return (MIRR)?,,Corrects IRR's unrealistic reinvestment rate assumption,B3.9,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[33:03],What does the Interest Coverage Ratio measure?,,Ability of a firm to cover interest expenses from operating earnings (EBIT),B2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[33:35],What type of merger occurs between unrelated business lines?,,Conglomerate merger,C5.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[34:08],Which DCF model uses WACC as the discount rate?,,Enterprise DCF model,C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[35:08],Zero-growth Dividend Discount Model (DDM) share value,"D=Rs 3, r=12%",Rs 25 (3/0.12),C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[35:40],The direct comparison approach in valuation is based on which principle?,,Principle of substitution,C2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[36:42],What is a poison put defense in M&A?,,Redeemable bonds that holders can sell back before maturity upon a takeover,C5.7,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[38:15],Constant growth Dividend Discount Model (DDM) share value,"D1=Rs 7, g=4%, r=10%",Rs 116.67 (7/(0.10-0.04)),C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[39:16],Which regulator oversees M&A takeovers of listed companies in India?,,SEBI,C5.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[39:47],How can Mergers & Acquisitions (M&A) be financed?,,"Cash, stock, or debt",C5.6,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[40:17],What is the primary valuation basis used in M&A transactions?,,Fair value,C5.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[40:49],Calculate conversion price of a convertible bond,"Par/PV=Rs 500, conversion ratio=20",Rs 25 (500/20),D1.5,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[41:19],Question on mezzanine financing characteristics,,Subordinated hybrid financing between debt and equity,D1.11,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[41:49],Question on green bonds (proceeds earmarked for environmental projects),,not given,D6.2,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[41:49],Within how many months must a SPAC typically complete an acquisition?,,24 months (NOT 1 year),D7.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[42:49],Question on advantages of an AI Hub,,not given,D4.2,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[43:20],Maximum redemption period for redeemable preference shares in India,,Within 20 years,D1.3,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[43:51],Objective of the Startup India Action Plan,,Long-term economic growth and innovation ecosystem,D2.1,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[44:22],What is the typical horizon and stage of a venture capital (VC) exit strategy?,,"3-7 years, final step of VC cycle",D3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[45:25],What is SIDBI's primary function under the Fund of Funds for Startups?,,Providing capital to SEBI-registered AIFs,D3.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[45:56],Identify the floating rate note with both a floor and a cap,7%-11% tied to LIBOR,Collared Floating Rate Note (Collared FRN),D1.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[46:58],What characteristic is shared by both Private Equity (PE) and Venture Capital (VC)?,,Autonomous pools of capital,D3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[47:30],Which of the following is NOT an objective of ISO 32210 (Sustainable Finance)?,,Short-term gains,D6.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[48:32],How do real estate funds generally differ from private equity funds?,,Higher minimum capital requirement,D3.8,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[49:04],Which condition is NOT allowed for Perpetual Non-Cumulative Preference Shares (PNCPS)?,,"Fixed maturity date, step-ups, or redemption incentives",D1.3,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[50:36],Which of the following is NOT a standard organizational/business strategy?,,Social strategy,A2.3,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[51:36],Which of the following is NOT an internal environment analysis tool?,,Sensitivity analysis,A2.3,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[52:38],Question on Herzberg's hygiene factors,,Prevents dissatisfaction (extrinsic factors),A5.5,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[55:40],Question on traits of an effective leader,,not given,A5.6,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[58:51],What is the full form of PESTEL?,,"Political, Economic, Social, Technological, Environmental, Legal",A1.8,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[59:22],Which is NOT one of the 4 elements of strategic management?,,Foundation,A2.3,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[59:54],Question on organizational vision,,not given,A2.1,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[60:24],Question on Management by Objectives (MBO),,not given,A2.5,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[60:54],What does 'death by plan' refer to in planning?,,Over-planning that forestalls/delays actual activity,A2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[61:56],Which management function defines the reporting structure?,,Organizing,A3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[62:28],Who developed the learning organization framework?,,Peter Senge,A1.8,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[63:31],Calculate expected return using Arbitrage Pricing Theory (APT),"Rf=3%, GDP 6*4%, 8*2%, gold -3.5?, Sensex 1.3*9% (caption garbled on betas)",15.2% (caption unclear on factor betas),B2.3,low; caption unclear
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[66:33],Which costing method is used for continue vs. shutdown decisions?,,Relevant costing,B6.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[67:35],Calculate payback period of a project,"Cost=Rs 10 lakh, PBT=Rs 1.5 lakh after dep 10% (Rs 1 lakh), tax=50%",5.71 years (PAT=75k + dep 1L = 1.75L CF; 10L/1.75L = 5.71 yrs),B3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[69:39],Which type of risk is rewarded under CAPM?,,Systematic (non-diversifiable) risk,B4.8,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[70:40],Calculate Risk-Adjusted Discount Rate (RADR) in US terms,"Rf US=4%, Rf India=7%, RADR India=12%",8.86% ((1.12*1.04/1.07)-1 = 8.86%; speaker says 8.88%),B4.3,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[72:42],Identify valid formulas for Degree of Total Leverage (DTL),,"All of the above (DOL*DFL, Contribution/EBT)",B2.4,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[73:12],How many steps and pillars are in the Josephson Institute character-based decision-making model?,,"7 steps, 6 pillars of character",B1.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[75:52],Calculate Degree of Financial Leverage (DFL),"Sales=40L, PV ratio=50%, FC=12L, Debt=6L @10%","1.08 (EBIT=8L, Int=0.6L, EBT=7.4L, DFL=8/7.4=1.08)",B2.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[77:54],For which type of companies is the EV/EBITDA multiple most suitable?,,"Stable, mature companies",C3.3,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[78:25],Calculate Price-to-Book (P/B) ratio,"ROE=20%, payout=80%, r=15%, g=8%","1.6 (answer looks wrong: speaker uses inconsistent formula; standard (ROE-g)/(r-g) = (0.20-0.08)/(0.15-0.08) = 1.71, ROE*payout/(r-g) = 2.29)",C3.2,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[80:02],Calculate stock value using constant-growth DDM,"D1=Rs 5, g=10%, r=14%",Rs 125 (5/(0.14-0.10)),C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[81:27],What is the formula for PEG ratio?,,P/E ratio divided by earnings growth rate (PE/G),C3.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[82:28],Which of the following is NOT a legitimate reason for M&A?,,Tax evasion,C5.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[82:59],"In the H-model of dividend growth, how does the supernormal growth rate decline?",,Linearly,C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[83:29],Calculate Weighted Average Cost of Capital (WACC),"Debt 40% @7%, Equity 50% @14%, Preference 10% @10%",10.8% (0.4*7 + 0.5*14 + 0.1*10 = 10.8%),C2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[85:00],Which of the following is NOT the role of an investment bank in M&A?,,Managing day-to-day operations,C5.6,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[85:31],Which category of AIF employs diverse/complex trading strategies and leverage?,,Category III AIF,D3.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[86:01],Identify Private Equity (PE) exit strategies,,"All of the above (IPO, strategic sale, secondary sale, buyback)",D3.1,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[86:33],What right do unhappy SPAC shareholders have before the acquisition closes?,,Redeem their shares,D7.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[87:34],What is the maximum turnover limit for a startup to claim Section 80-IAC deduction?,,Rs 100 crore,D2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[88:04],For how many years can an eligible startup claim Section 80-IAC tax deduction?,,3 consecutive assessment years out of 10 years,D2.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[88:34],Which of the following is NOT a benefit of business analytics?,,Guarantees results/success,D5.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[89:34],Which of the following is NOT a key skill required of a business analyst?,,Advanced coding,D5.4,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[90:05],Who issues the Green Bond Principles (GBP)?,,ICMA (International Capital Market Association),D6.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[91:06],A green bond backed by a solar farm's cash flows is what type of bond?,,Asset-backed green bond,D6.2,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[91:36],What does ISO 14008 cover?,,Monetary valuation of environmental impacts and related environmental aspects,D6.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[92:07],Question on reputational benefit of issuing green bonds,,not given,D6.2,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[92:37],Question on SPAC warrant strike price,,not given,D7.10,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[93:08],Question on role of business incubators,,not given,D2.8,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[93:40],Minimum price basis for preferential allotment of warrants under SEBI rules,,2 months average weekly high-low,D1.4,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[94:10],Question on convertible debentures,,not given,D1.5,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[94:43],What feature defines stock warrants?,,"Right, but not obligation, to buy shares at a fixed price",D1.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[95:13],Which statement about PNCPS in AT1 capital is incorrect?,Caption states 'cannot exceed 2%?',caption unclear (RBI limit for PNCPS/PDI in AT1 is capped; verify exact %),D1.3,low; caption unclear
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[95:45],Question on Series A funding phase of a startup,,not given,D2.1,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[96:16],Which funding type targets later-stage mature companies?,,Private equity (PE),D3.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[96:47],Question on data visualization,,not given,D5.2,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[97:18],Question on two major issues faced by startups,,not given,D2.1,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[97:49],Identify AI tools/applications used in finance,,All of the above,D4.2,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[98:19],Identify possibilities/characteristics of Venture Capital (VC) investments,,All of the above,D3.1,medium
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[98:51],Question on hurdle rate in PE/VC funds,,not given,D3.1,low
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[99:21],What is the Black-Scholes model used to value?,,Options and warrants,D1.7,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[99:52],What is the full form of SPAC?,,Special Purpose Acquisition Company,D7.1,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[99:52],Minimum investment/contribution by an angel investor in an Angel Fund,,Rs 25 lakh,D3.4,high
Jul/Nov 2024,,,https://youtu.be/ZZEKqmEwBP8,youtube,[100:23],Which statement about mezzanine financing maturity is incorrect?,Speaker mentions 'matures in <...',caption unclear,D1.11,low; caption unclear
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:15],Vroom's expectancy theory of motivation,,Expectancy x Instrumentality x Valence,A5.5,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:15],Who proposed the ERG theory of motivation and what are its three needs?,,"Alderfer; Existence, Relatedness, and Growth",A5.5,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:15],Dividend Discount Model (Gordon growth model) formula,,"P0 = D1 / (r - g), where r is cost of equity (Ke)",C2.4,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:47],Combined leverage (total leverage) formula,,Operating Leverage x Financial Leverage,B2.5,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:47],Break-even point calculation (units and rupees),,BEP (units) = Fixed Cost / Contribution per unit; BEP (Rs) = Fixed Cost / PV ratio (PV ratio = Contribution/Sales x 100),B6.1,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[1:47],Case study on warrants (5 marks),,not given,D1.4,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[2:17],Equity valuation multiple model,,not given,C3.2,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[2:17],Special Purpose Acquisition Companies (SPAC) features/concepts,,not given,D7.6,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[2:54],Value of synergy in a merger,"Example given: A = 100 Cr, B = 100 Cr, combined > 200 Cr (e.g. 250-300 Cr)",Value(A+B) > Value(A) + Value(B),C5.4,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[3:25],Exit strategies available for venture capital (VC) investors,,"Acquisition, secondary buyout (selling stake to another VC/investor), recapitalization",D3.8,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[3:56],Case study on Planning (and strategy),,not given,A2.1,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[5:08],Operating leverage formula,,Contribution / EBIT,B2.3,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[5:08],"Alternative Investment Funds (AIF) categories (Cat I, II, III)",,Venture capital and angel investors fall under Category I,D3.1,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[5:39],Payback period formula and decision criterion,,Original cost / Annual cash inflows; lower payback period is better,B3.9,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[6:11],Green bonds / green securities,,not given,D6.2,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[6:11],What is transfer pricing also known as?,,Arm's length price,B4.13,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[6:42],IRR decision criterion (theoretical question),,Accept if IRR > cost of capital; reject if IRR < cost of capital,B3.9,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[7:12],Valuation view in cyclical firms (as spoken: 'blood geon view' - likely Benjamin Graham / cyclical firm view),,not given,C4.10,low
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[7:12],Three valuation approaches under IVS 105,,"Market approach (comparison), Cost approach (asset-based), Income approach (discounted)",C1.1,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[7:44],What does 'T' stand for in PESTEL analysis?,,Technological,A1.8,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[8:14],Calculate cost efficiency from allocated cost and actual cost,"Allocated cost = Rs 48,50,000; Actual cost = Rs 50,00,000",48.5 / 50 x 100 = 97%,A6.8,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[8:45],Maximum limit for Perpetual Non-Cumulative Preference Shares (PNCPS) under Tier 1 and Tier 2 capital,,Tier 1: 1.5% of RWA; excess up to 2% of RWA under Tier 2 (as claimed by speaker),D1.3,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[8:45],Case study on convertible debentures,,not given,D1.5,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[9:18],Average Rate of Return (ARR) formula and decision criterion,,Average PAT / Average investment (or initial investment); select project with higher ARR,B3.9,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[10:26],Mergers and acquisitions (general topic recalled),,not given,C5.1,low
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[10:26],Hillier model for risk and uncertainty analysis in capital budgeting,,Risk is measured using standard deviation; higher SD = higher risk,B5.4,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[10:57],Internal accruals features (retained earnings),,No explicit cost; does not change ownership pattern of shareholders,B1.2,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[12:02],Price-to-Earnings (P/E) ratio formula,,MPS / EPS,C3.2,high
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[12:53],Robo-advice and how it helps in banking and financial sector,,not given,D4.3,medium
Jun 2026,2026-06-13,Shift 1,https://youtu.be/aT-LjctnF4M,youtube,[13:24],Span of control definition,,Number of subordinates one individual/manager can control,A3.5,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[0:33],Which approach to corporate valuation considers the value of similar companies in the market?,,Market approach,C1.4,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[2:04],Fair value of share using Gordon Growth Model,D1 = Rs 3 per share (1 year from now); g = 5% p.a.; required return r = 12%,3 / (0.12 - 0.05) = Rs 42.86,C2.4,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[4:41],Ratio illustrating the stock market's readiness to pay for Rs 1 of earnings per share (earnings multiple),,Price to Earnings (P/E) ratio = MPS / EPS,C3.2,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[5:45],Dividing a large corporation/conglomerate into multiple independent businesses is called?,,Demerger,C5.14,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[6:49],A taxpayer in India may generally carry forward business losses for up to how many assessment years?,,8 assessment years,C6.3,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[7:25],Preference shares on which arrears of dividend accumulate and are paid later are called?,,Cumulative preference shares,D1.3,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[9:30],Investors who typically invest in established businesses at later stages with a proven track record,,Private equity investors,D3.2,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[11:03],Which type of analytics focuses on previous performance to understand what factors drove particular trends?,,Diagnostic analytics,D5.2,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[13:06],"Big data analytics can be used for which purposes (customer integration, fraud detection, supply chain efficiency)?",,All of the above,D5.4,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[14:40],Value of firm under Stock and Debt approach,15 lakh equity shares at Rs 50 each; Debt book value = Rs 15 Cr; Debt market value = Rs 14.8 Cr,22.5 Cr (equity 7.5 Cr + debt 15 Cr) and 14.8 Cr (debt market value),C1.3,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[17:45],Calculate Interest Coverage Ratio (ICR),Sales = Rs 25 lakh (Rs 100/unit); Variable cost = 40% of sales; Fixed cost = Rs 10 lakh; Debt = Rs 8 lakh at 9% p.a.; Equity = Rs 10 lakh,"EBIT = 5 lakh; Interest = 0.72 lakh; ICR = 5,00,000 / 72,000 = 6.94",B2.1,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[20:52],Official document of a SPAC outlining its purpose of merging with a private company to take it public,,SPAC Charter,D7.3,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[22:08],Calculate Earnings Per Share (EPS),PAT = Rs 20 lakh; Preference share capital = Rs 5 lakh at 10% dividend; Equity shares = 4 lakh,"(20,00,000 - 50,000) / 4,00,000 = Rs 4.88 (4.875)",C3.2,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[24:40],Calculate 2-year forward exchange rate using interest rate parity,Spot rate = Rs 75/USD; India risk-free rate = 6%; Foreign risk-free rate = 2%; Time = 2 years,75 x (1.06/1.02)^2 = 80.9977 (spoken as Rs 80.99 / approx Rs 81/USD),B4.2,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[26:15],Accounting for mergers and acquisitions is governed by which Indian Accounting Standard?,,Ind AS 103,C6.5,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[26:15],Find cost of investment given annual yield and ROI,"Annual yield = Rs 60,000; ROI = 12%","60,000 x 100 / 12 = Rs 5 lakh",B3.9,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[27:49],Calculate payback period,"Initial investment = Rs 1,00,000; Annual cash inflow = Rs 25,000","1,00,000 / 25,000 = 4 years",B3.9,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[28:53],"Which among the following is NOT an intangible asset (software, brand value, insurance paid, patent rights)?",,Insurance paid,C4.1,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[29:55],Steps involved in Activity-Based Costing (ABC) analysis,,"All of the above (identify activities & costs, identify cost drivers & allocation rate, allocate overhead to products/services)",B6.3,high
Jun 2025,2025-06-02,,https://youtu.be/cjKt7aO8jQA,youtube,[31:25],Characteristics of Venture Capital (VC) investments,,"All of the above (high risk/return, active interest in leading companies, stock/quasi-equity instruments)",D3.1,high
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[1:38],P/E multiple numerical/concept,,not given,C3.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[2:10],Price-to-Book (P/B) value method,,not given,C3.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[2:10],Price-to-Sales (P/S) multiple method,,not given,C3.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[2:40],Degree of Financial Leverage (DFL) and Degree of Combined Leverage (DCL),,not given,B2.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[3:10],Return on Investment (ROI),,not given,B3.9,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[3:46],Hurdle rate concept,,not given,B3.9,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[4:16],Asset-liability approach to valuation / gross valuation,,not given,C1.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[4:16],Stock and debt approach,,not given,C1.3,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[4:46],Investor claim approach,,not given,C1.1,low
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[4:46],Interest Coverage Ratio (ICR) calculation,,not given,B2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[4:46],Break-even point (BEP) calculation,,not given,B6.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[5:16],Enterprise Value / EBITDA multiple (non-DCF valuation),,not given,C3.3,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[6:17],"ISO standards for green finance (ISO 32210, 14007/14097, 14098 as spoken)",,not given,D6.1,high
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[6:47],Green bonds,,not given,D6.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[6:47],Opportunity cost,,not given,B6.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[7:18],Key components of planning (Module A),,not given,A2.6,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[7:51],Controlling concepts (Module A),,not given,A6.1,low
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[8:22],Case study numerical on Cash Flow After Tax (CFAT),,not given,B3.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[8:52],Weighted Average Cost of Capital (WACC) numerical,,not given,C2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[9:22],Cost-Volume-Profit (CVP) analysis,,not given,B6.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[9:54],Return on Invested Capital (ROIC) numerical,,not given,C2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[9:54],NOPAT (Net Operating Profit Less Adjusted Taxes),,not given,C2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[10:25],Profitability Index (PI),,not given,B3.9,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[10:25],Corporate risk analysis,,not given,B5.7,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[10:25],Angel investor,,not given,D2.8,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[10:55],Responsibility accounting,,not given,A6.8,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[11:27],Startup financing / Startup plan,,not given,D2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[11:27],Role and uses of AI in banking and finance sector,,not given,D4.3,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[12:31],Startup India Action Plan,,not given,D2.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[13:01],McClelland's need theory of motivation,,not given,A5.5,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[13:32],Capital Asset Pricing Model (CAPM) numerical,,not given,B4.8,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[14:02],Advantages of Special Purpose Acquisition Company (SPAC),,not given,D7.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[15:06],Steps in relative valuation model,,not given,C3.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[15:06],Methods of non-DCF valuation model,,not given,C3.1,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[15:36],Discounted Cash Flow (DCF) model numerical,,not given,C2.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[16:06],Controlling process in financial management,,not given,A6.6,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[16:37],Strike price of warrants issued by SPAC (on percentage basis),,not given,D7.10,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[17:39],Exit strategies used by Private Equity (PE) firms,,not given,D3.8,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[18:10],Factors determining internal accruals of a company,,not given,B1.2,medium
Dec 2025,,Shift 1,https://youtu.be/fon1roAnnoM,youtube,[19:43],Enterprise Value (fundamental analysis view),,not given,C3.3,low
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[1:06],Calculate Degree of Operating Leverage (DOL),"Sales = 1.2M; Variable cost = 50% of sales; Fixed operating cost = 300,000; Debt = 400,000 at 8% p.a.","2 (Contribution 600,000 / EBIT 300,000; debt interest ignored for DOL)",B2.4,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[5:29],Which capital budgeting technique does NOT discount cash flows?,,Accounting Rate of Return (ARR) (traditional payback period also non-discounted),B3.9,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[7:08],Calculate Cost Efficiency Ratio and Cost Variance,"Allocated/standard cost = 48,50,000; Actual cost = 50,00,000","Cost efficiency = 97%; Cost variance = 1,50,000 adverse",A6.8,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[9:42],"Under the income approach to valuation, calculate capitalization multiple and capitalized value of a commercial property",Perpetual NOI = Rs 64 lakh; Capitalization rate = 8%,Cap multiple = 12.5; Capitalized value = Rs 8 crore,C4.3,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[13:17],To whom does the interest accrued on IPO funds placed in a SPAC's escrow/trust account belong?,,"It remains in the trust account, increasing pro-rata liquidation/redemption value for shareholders",D7.9,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[15:07],Free Cash Flow to Firm (FCFF) formula,,NOPAT + Depreciation & Amortization - Reinvestments,C2.3,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[16:49],Find intrinsic value of a share using Dividend Discount Model (Gordon model),Expected next-year dividend D1 = Rs 6 per share; denominator (r - g) = 8% (0.08),Rs 75,C2.4,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[19:33],What happens when a warrant holder exercises a detachable warrant vs converting a convertible debenture?,,Fresh equity capital enters the company (dilution occurs); underlying debenture continues to trade,D1.6,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[21:51],Calculate Degree of Combined Leverage (DCL),"DOL = 2.5; Contribution = Rs 10 lakh; Interest = Rs 1,50,000",EBIT = 4 lakh; EBT = 2.5 lakh; DFL = 1.6; DCL = 2.5 x 1.6 = 4,B2.5,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[26:01],Increase in firm value due to restructuring cost savings,"Current value = 2,600 Cr; Recurring cost savings = 80 to 100 Cr; Cap multiple = 5","Increase in value = 400 to 500 Cr (total value range 3,000 to 3,100 Cr)",C1.5,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[29:55],"Features of Compulsorily, Optionally, and Partly Convertible Debentures",,"All three statements correct (CCD auto-converts, OCD gives option, PCD partly converts and partly redeems)",D1.5,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[31:22],"Regulation and categories of Alternative Investment Funds (VC, PE, Hedge Funds)",,"Regulated by SEBI; VC = Cat I, PE = Cat II, Hedge funds/PIPE = Cat III",D3.1,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[32:36],What is a cost driver in Activity-Based Costing (machine setup example)?,,"Factor that actually impacts the cost (e.g., each machine reconfiguration/setup)",B6.3,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[33:50],"Environmental/non-monetary motivational factors (recognition, stock options, office layout, cafeteria)",,Option B (environmental factors),A5.5,medium
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[35:00],What is the Hillier model in capital budgeting?,,Proposed by Frederick Hillier; evaluates project risk under uncertain periodic cash flows using expected NPV and SD of NPV,B5.4,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[35:31],Calculate P/E multiple,PAT = 18 Cr; Preference dividend = 3 Cr; Equity shares = 50 lakh; MPS = Rs 450,EPS = Rs 30; P/E multiple = 15 times,C3.2,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[39:06],Synergy and the winner's curse in mergers and acquisitions,,V(A+B) > V(A)+V(B); winner's curse is overestimating combined profit/valuation and overpaying,C5.4,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[40:27],What are green bonds?,,Fixed-income instruments permitted and listed on stock exchanges whose proceeds are used for eligible green projects,D6.2,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[41:09],Calculate payback period,Initial investment = Rs 12 lakh; Annual cash inflow = Rs 3 lakh,4 years,B3.9,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[42:47],Formula for Break-Even Point (BEP) in rupees,,Fixed Cost / PV Ratio (or Fixed Cost / Contribution x Sales),B6.1,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[43:58],Startup India / tier-2 and tier-3 cities entrepreneurship support statement question,,"First and second statements correct; third incorrect (targeted tier-2 and tier-3 cities, not metro tier-1)",D2.6,medium
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[44:29],Correct full form of acronym PESTEL in macro-environmental scanning,,"Political, Economic, Social, Technological, Environmental, Legal (Option A as spoken)",A1.8,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[45:30],Direct formula for Degree of Combined Leverage (DCL),,DOL x DFL = Contribution / EBT,B2.5,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[46:32],Which valuation multiple is used for most banks and financial institutions?,,Price-to-Book (P/B) multiple,C4.6,high
Jun 2026,2026-06-13,,https://youtu.be/jqiKYy4JFgg,youtube,[47:37],False statement related to Maslow's Hierarchy of Needs,,Only unsatisfied needs influence human behavior; satisfied needs do not motivate,A5.5,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[1:10],"Case study on types of recruitment (outplacement, contingency recruitment, reverse recruitment)",,not given,A4.7,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[1:10],"Case study on Degree of Operating Leverage (DOL), Degree of Financial Leverage (DFL), and Combined Leverage",,7 to 8 questions from leverage overall (also noted at [12:53]),B2.5,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[3:11],Case study on Organizing (Module A),,not given,A3.1,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[3:11],Meaning/features of environmental analysis (SWOT / PESTEL),,not given,A1.8,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[4:46],Case study / numerical on Profitability Index (PI),,not given,B3.9,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[5:50],Free Cash Flow (FCF) numerical question,,not given,C2.3,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[7:23],Question on Perpetual Non-Cumulative Preference Shares (PNCPS),,not given,D1.3,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[8:27],"Match the following on Venture Capital roles: Limited Partner (LP), General Partner (GP), and EIR (Entrepreneur in Residence)",,not given,D3.1,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[11:48],Case study / theory question on CAPM and beta (systematic risk),,not given,B4.8,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[12:53],Synergy value question in M&A (case mix),,not given,C5.4,low
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[15:17],"Numerical on warrants (Black-Scholes model: market price and value given, calculate warrant price of share)",,not given,D1.7,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[18:28],DuPont method of ROI analysis,,not given,B3.9,medium
Dec 2026,,Shift 1,https://youtu.be/yWN7HFoJ4x8,youtube,[20:01],Span of control numerical (explicitly noted as Morning / Shift 1): total employees supervised by remaining supervisors,156 employees; 12 supervisors; 4 supervise 15 each (60); 5 supervise 12 each (60),Remaining 36 employees / 3 supervisors = 12 each,A3.5,high
Dec 2026,,Shift 1,https://youtu.be/yWN7HFoJ4x8,youtube,[21:34],"Numerical on Training (explicitly noted as Morning / Shift 1, Module A)",,not given,A4.9,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[22:22],"Interest Coverage Ratio (ICR) / relative P/E valuation (asked by host, unconfirmed)",,not given,B2.1,low
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[23:25],"Classification, regression, and clustering are techniques of what?",,"Data mining / data aggregation (Business Analytics, Ch. 23)",D5.4,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[24:27],H-model and Two-stage DCF valuation numerical (6-year / 3-year period),,not given,C2.3,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[24:58],Case study on informal and formal organization,,not given,A3.6,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[27:45],Question on EV / EBITDA multiple,,not given,C3.3,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[31:55],Question on SPAC (case study also asked in Shift 1),,not given,D7.1,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[36:22],Question combining NPV and DCF/TCF for 3 to 4 years,,not given,B3.9,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[38:53],Case study on organization staffing / managerial role,,not given,A4.1,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[40:54],Question on fossil vs renewable energy / green finance,,not given,D6.5,medium
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[43:03],Meaning of Vision statement,,Future direction of the organization,A2.6,high
Dec 2026,,Shift 2,https://youtu.be/yWN7HFoJ4x8,youtube,[43:36],Question on COP28 Dubai conference (green finance),,not given,D6.3,high
```
