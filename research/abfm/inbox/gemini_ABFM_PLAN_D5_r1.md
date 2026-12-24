# ABFM_PLAN_D5 r1 — Part 1 (Classes D16, D17, D18)

## Input File Verification

| File | Rows Seen | Last ID | Matches Pack Spec |
| :---- | ----: | :---- | :---- |
| `D16_facts.csv` | 23 | `D5.2f10` | Yes (23 rows, last `D5.2f10`) |
| `D16_questions.csv` | 52 | `D5.4-16` | Yes (52 rows, last `D5.4-16`) |
| `D17_facts.csv` | 28 | `D5.4f8` | Yes (28 rows, last `D5.4f8`) |
| `D17_questions.csv` | 37 | `D5.4-24` | Yes (37 rows, last `D5.4-24`) |
| `D18_facts.csv` | 25 | `D5.7f9` | Yes (25 rows, last `D5.7f9`) |
| `D18_questions.csv` | 8 | `D5.7-3` | Yes (8 rows, last `D5.7-3`) |

---

# Class D16: From data to decision: the essentials and the types of analytics (D5.1, D5.2)

### 1. Goal & Opening

- **Goal:** Equip bank officers to distinguish Business Analytics from BI, apply the BA lifecycle, roles, and As-Is/To-Be/Gap analysis, and classify every banking scenario across the four analytics maturity layers (Descriptive, Diagnostic, Predictive, Prescriptive) plus Cognitive analytics.
- **Opening (Thulir Dryers Private Limited, Coimbatore):** Suppose Thulir Dryers has scaled its solar dryers from a handful of prototypes to 1,000 units across Tamil Nadu, and every dryer's camera and moisture sensor now streams readings back to Coimbatore alongside Thulir's ₹6 crore sales ledger, ₹0.50 crore loss statement, and ₹10 crore funding plan. Kabir opens three separate spreadsheets—sales, warranty repairs, and farmer calls—and realizes each sheet gives a different defect count. Swathi from Mandovi Bank asks Mr. Ponnappa how a lender or founder turns messy operational logs into crisp credit and business decisions rather than gut feel.

### 2. Steps & Depth

1. **Step 1 — What Business Analytics Is, BI vs BA, and Data Literacy** (`D5.1f1`, `D5.1f3`)

   - *Link:* Opening question: how do we turn raw dryer logs into decisions? Start by separating reporting the past (BI) from modeling the future (BA) and building data literacy across every role.
   - *Teaching:* Define Business Analytics (statistical methods, quantitative modeling, data mining, computing on operational + external data for evidence-based decisions). Contrast BI (underlying storage, past reporting/dashboards) with BA (subset/evolution adding statistical, predictive, and prescriptive modeling). Introduce Prof. Jan Hammond's definition of Data Literacy—analyzing, interpreting, and critically questioning data across all functions (not just data scientists; Swathi as credit officer needs it to challenge model assumptions).
   - *Depth:* **Asked often** (core foundation inside 5-mark and 10-mark BA case studies) — teach slowly with Thulir's sales dashboard (BI) vs defect-prediction model (BA).



2. **Step 2 — The End-to-End Business Analytics Lifecycle, Data Silos, Cleaning & KDD Sequence** (`D5.1f2`, `D5.1f5`, `D5.1f6`, `D5.1f8`, `D5.1f9`)

   - *Link:* Swathi now knows what BA is; next she asks what exact sequence turns Thulir's scattered spreadsheets into a live model.
   - *Teaching:* Walk through the 5-stage BA lifecycle starting with **defining the business problem** and ending with **deploying and monitoring** (`D5.1f8`): (1) Data Collection (first-party operational CRM/CBS + third-party credit bureaus/market feeds; breaking data silos into a single pane of glass), (2) Data Cleaning & Preparation (consumes 60%–80% of team time; fixes 4 flaws—incorrect manual entries, stale values, missing fields, duplicates; Master Data Management creates a golden record; avoid blind mean imputation), (3) Data Analysis & Modeling, (4) Data Visualization & Storytelling, (5) Ongoing Data Management & Decision Action. Note the **KDD 7-step sequence** (`D5.1f9`) with memory hook **"C-I-S-T-M-E-K"** (*Clean, Integrate, Select, Transform, Mine, Evaluate, Knowledge representation*), emphasizing Data Mining is ONE step inside KDD. Explicitly flag the **recalled-key trap (`D5.1-13`)**: in a retention project, collecting customer behavior data is the primary first analytics step after problem definition—NOT jumping straight to targeted marketing campaigns (printed key D was wrong).
   - *Depth:* **Asked often** — teach slowly with Thulir's 3 silos merged into 1 golden farmer record, and drill the C-I-S-T-M-E-K order.



3. **Step 3 — Analytics Team Roles vs Business Analyst Role, As-Is/To-Be/Gap Analysis & Core BA Skills** (`D5.1f4`, `D5.1f7`, `D5.1f10`, `D5.1f11`)

   - *Link:* Yazhini asks who actually runs those stages—does she need to hire three coders or a business analyst?
   - *Teaching:* Separate the 3 analytics team roles (`D5.1f4`): **Data Engineer** (pipelines, ETL, warehouses), **Data Scientist** (ML/statistical algorithms in Python/SQL), and **Data Analyst** (queries datasets, builds dashboards, tells stakeholder stories). Contrast all three with the **Business Analyst** (`D5.1f7`), who examines operations and recommends efficiency/effectiveness improvements using three core analyses: **As-Is** (current state), **To-Be** (desired future state), and **Gap Analysis** (roadmap bridging current to future). Cover IIBA/BABOK core BA soft skills (`D5.1f10`, `D5.1f11`): communication, critical thinking, problem-solving, negotiation, attention to detail, teamwork, stakeholder engagement, listening, adaptability, business knowledge, facilitation, systems thinking, decision-making (plus BABOK techniques: brainstorming, user stories, interviewing, process modeling). Hammer the high-frequency MCQ trap: **advanced software coding is NOT a required core skill for a general Business Analyst**.
   - *Depth:* **Asked often** (highest-frequency D5.1 cluster—As-Is/To-Be/Gap and BA role recalled 12+ times) — teach slowly with Swathi mapping Mandovi Bank's As-Is vs To-Be loan appraisal.



4. **Step 4 — Descriptive & Diagnostic Analytics (Hindsight -> Insight)** (`D5.2f1`, `D5.2f2`, `D5.2f7`, `D5.2f8`)

   - *Link:* With the team and clean data ready, Kabir asks what questions the data can answer first—starting with what already happened and why.
   - *Teaching:*
     - **Descriptive Analytics ("What happened?"):** Simplest, most widely deployed layer; summarizes historical/current data via aggregations, KPIs, and dashboards (e.g., Thulir's monthly dryer warranty claims; a bank's monthly NPA ratio). Reports THAT something happened, never WHY.
     - **Diagnostic Analytics ("Why did it happen?"):** Drills down into historical data using data discovery, correlation, anomaly detection, hypothesis testing, and diagnostic regression to isolate root causes (e.g., why turmeric dryers in one district failed more often; why branch fee income dropped). Stress the exam trap: **correlation does NOT prove causation**.
   - *Depth:* **Asked often** (recalled in almost every cycle) — teach slowly with paired banking examples.



5. **Step 5 — Predictive Analytics & Model Validation / Overfitting (Foresight)** (`D5.2f3`, `D5.2f9`, `D5.2f12`)

   - *Link:* Once Kabir knows why last season's dryers failed, Yazhini asks which dryers will fail next season—and Swathi asks which borrowers will default next quarter.
   - *Teaching:* **Predictive Analytics ("What might happen in the future?")** uses historical data, statistical regression, classification, time-series forecasting, and ML models to estimate **probabilities** of future outcomes (PD credit scoring, cash-flow forecasting, churn prediction, staffing forecasts). Stress that forecasts are probability ranges, not deterministic certainties, and do NOT prescribe the optimal action. Teach **Validation & Overfitting (`D5.2f12`)**: split into training and test/holdout sets or use k-fold cross-validation; low training error + high test error = **overfitting** (high variance, memorizing noise); high error on both = **underfitting** (high bias). Mitigation: early stopping, more clean data, feature selection, regularization (lasso/ridge/dropout), ensembles (bagging/boosting).
   - *Depth:* **Asked often** — teach slowly with Mandovi Bank's PD credit-scoring example.



6. **Step 6 — Prescriptive Analytics, Maturity Ladder & Cognitive Analytics (Optimization/Action)** (`D5.2f4`, `D5.2f5`, `D5.2f6`, `D5.2f10`)

   - *Link:* Knowing a dryer has a 70% chance of failure—or a borrower has a high default probability—is not enough; Yazhini and Swathi need to know what action to take right now.
   - *Teaching:* **Prescriptive Analytics ("What should we do next?")** is the most advanced, highest-value stage in Gartner's 4-stage maturity ladder; uses optimization (linear programming), simulation (Monte Carlo), decision rules, A/B testing, and reinforcement learning to recommend the optimal action under constraints (e.g., real-time card freeze, dynamic loan pricing, best recovery action for a defaulting borrower). Teach the 4-stage maturity ladder in order with memory hook **"H-I-F-O"** (*Hindsight [Descriptive] -> Insight [Diagnostic] -> Foresight [Predictive] -> Optimization [Prescriptive]*), noting organizations combine all four on one problem (e.g., retail inventory management). Note the emerging 5th layer, **Cognitive / Automated Analytics (`D5.2f6`)**: self-learning AI/LLMs handling unstructured data (voice, documents, images) for autonomous fraud workflows and BI copilots, while still requiring human governance and auditability in high-stakes banking.
   - *Depth:* **Asked often** for Prescriptive & 4-stage ladder (teach slowly); **Asked once** for Cognitive Analytics (one clear line + governance caveat).

### 3. Confusions (4)

1. **Business Intelligence (BI) vs Business Analytics (BA):** *Test:* BI reports and dashboards the past; BA adds statistical, predictive, and prescriptive modeling to guide future decisions.
2. **Data Engineer vs Data Scientist vs Data Analyst vs Business Analyst:** *Test:* Engineer builds pipelines/ETL; Scientist builds ML models; Data Analyst builds BI dashboards; Business Analyst examines operations with As-Is/To-Be/Gap analysis (no advanced coding required).
3. **Descriptive vs Diagnostic Analytics:** *Test:* Descriptive asks "What happened?" (KPIs/trends); Diagnostic asks "Why did it happen?" (drill-down/root cause—and correlation alone is not causation).
4. **Predictive vs Prescriptive Analytics:** *Test:* Predictive estimates the probability of a future event ("What might happen?"); Prescriptive recommends the optimal action under constraints ("What should we do next?").
5. **Overfitting vs Underfitting:** *Test:* Low training error + high test error = Overfitting (memorized noise); high error on both training and test = Underfitting (model too simple).

### 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Business Analytics Essentials
  - **Branch 1: Core & Literacy**
    - Evidence-based business decisions
    - BI reports past data
    - BA adds future modeling
    - Data literacy across functions
  - **Branch 2: Lifecycle & KDD**
    - Define business problem first
    - Cleaning takes 60-80% time
    - Break departmental data silos
    - MDM builds golden record
    - Seven-step KDD sequence
  - **Branch 3: Roles & Skills**
    - Data Engineer builds pipelines
    - Data Scientist builds ML
    - Data Analyst builds dashboards
    - Business Analyst: As-Is/To-Be/Gap
    - No advanced coding needed
  - **Branch 4: Four Analytics Types**
    - Descriptive: What happened?
    - Diagnostic: Why it happened?
    - Predictive: What might happen?
    - Prescriptive: Best next action
    - Cognitive: Self-learning AI layer
  - **Branch 5: Model Validation**
    - Train-test holdout split
    - K-fold cross-validation
    - Overfitting: high test error
    - Regularization curbs overfitting

### 5. Sums

No complex numerical formula is tested in D16, so include one quick sanity check on basic calculator (`+ − × ÷ %`) illustrating the **60%–80% data cleaning effort** (`D5.1f2`):

- **Problem:** Suppose Thulir's analytics team budgets 250 work-hours for its first dryer-data project. If data cleaning and preparation consume 70% of total time (midpoint of the 60%–80% benchmark), how many hours go to cleaning, and how many remain for modeling, visualization, and deployment?
- **Calculator steps:** `250 × 70 % =` **175 hours** for cleaning; `250 − 175 =` **75 hours** remaining.
- **Second check:** Remaining share is `100 − 70 = 30%`; `250 × 30 % =` **75 hours**; `175 + 75 = 250 hours`. Verified.

### 6. Case & 5 Past-Exam Style Questions

- **5-Mark Case (Kovai Spice Cooperative, Erode & Chola Mercantile Bank):** Kovai Spice Cooperative in Erode supplies turmeric to 400 retail stores and banks with Chola Mercantile Bank. Over two quarters, its working-capital drawdowns rose sharply while receivable collections slowed. Revathi, credit manager at Chola Mercantile Bank, and Senthil, operations head at Kovai Spice, launch an analytics review. First, they document current invoicing turnaround (14 days), target turnaround (5 days), and the process changes required to close the 9-day gap. Second, their analyst merges ERP invoices with bank ledger records, removing duplicate entries and stale customer addresses. Third, a monthly dashboard shows collections fell 18% in three districts. Fourth, a drill-down into dispute logs shows 70% of delays stem from missing GST e-way bills. Fifth, a scoring model estimates a 35% chance of payment delay on orders above ₹10 lakh, and an automated rule engine recommends requiring advance partial payment for high-risk accounts.
  1. Documenting the 14-day current state, 5-day target state, and 9-day bridge is an example of which business analysis framework? *(Ans: As-Is, To-Be, and Gap Analysis — `D5.1f7`.)*
  2. Which analytics layer is used when the drill-down into dispute logs identifies missing GST e-way bills as the cause of delayed collections? *(Ans: Diagnostic Analytics — `D5.2f2`.)*
  3. Estimating a 35% probability of payment delay on large orders represents which analytics type? *(Ans: Predictive Analytics — `D5.2f3`.)*
  4. Recommending advance partial payment for high-risk accounts via a rule engine represents which analytics type? *(Ans: Prescriptive Analytics — `D5.2f4`.)*
  5. Removing duplicate entries and stale addresses after merging ERP and bank records corresponds to which lifecycle stage? *(Ans: Data Cleaning & Preparation — `D5.1f2`, `D5.1f6`.)*
- **5 Past-Exam Style Questions (covering untested points in the case):**
  1. Which of the following is NOT one of the four primary approaches of business analytics? (a) Descriptive (b) Diagnostic (c) Regulatory (d) Prescriptive *(Ans: c — `D5.2f5`.)*
  2. Which skill is generally NOT mandatory for a Business Analyst under IIBA/BABOK standards? (a) Critical thinking (b) Attention to detail (c) Advanced software coding (d) Stakeholder communication *(Ans: c — `D5.1f10`, `D5.1f11`.)*
  3. A predictive credit model achieves 98% accuracy on training data but only 61% accuracy on unseen holdout test data. What condition does this signal? *(Ans: Overfitting / high variance — `D5.2f12`.)*
  4. In the 7-step KDD sequence, where does Data Mining sit? *(Ans: Step 5, after Data Cleaning, Integration, Selection, and Transformation, and before Pattern Evaluation and Knowledge Representation — `D5.1f9`.)*
  5. Who in an analytics team is primarily responsible for building ETL pipelines and maintaining data warehouses? *(Ans: Data Engineer — `D5.1f4`.)*

### 7. Homework

Suppose Thulir's 1,000 solar dryers send 10 sensor readings per minute alongside customer complaint emails in Tamil and English. Can Kabir load all of that straight into his accounting spreadsheet and run a single formula, or what storage and mining tools will he need? *(Answered in Class D17's opening story.)*

### 8. Machine-Checked Coverage Table (D16)

```
lesson,step,fids,qids
D16,1,D5.1f1 D5.1f3,D5.1-4 D5.1-10 D5.1-12 D5.1-15 D5.2-13
D16,2,D5.1f2 D5.1f5 D5.1f6 D5.1f8 D5.1f9,D4.4-1 D5.1-5 D5.1-13
D16,3,D5.1f4 D5.1f7 D5.1f10 D5.1f11,D5.1-1 D5.1-2 D5.1-3 D5.1-6 D5.1-7 D5.1-8 D5.1-9 D5.1-11 D5.2-20 D5.4-16
D16,4,D5.2f1 D5.2f2 D5.2f7 D5.2f8,D5.2-1 D5.2-7 D5.2-17 D5.2-21 D5.2-23 D5.2-24 D5.2-31 D5.2-34 D5.2-37
D16,5,D5.2f3 D5.2f9 D5.2f12,D5.2-16 D5.2-26 D5.2-27 D5.2-30
D16,6,D5.2f4 D5.2f5 D5.2f6 D5.2f10,D2.10-15 D5.2-2 D5.2-3 D5.2-4 D5.2-5 D5.2-6 D5.2-8 D5.2-9 D5.2-10 D5.2-11 D5.2-14 D5.2-15 D5.2-18 D5.2-19 D5.2-22 D5.2-25 D5.2-28 D5.2-29 D5.2-35 D5.2-38 D5.2-39
D16,SAME,D5.2f11,
```

*Note on `SAME`:* `D5.2f11` is a consolidated one-line summary of the four analytics types already taught in detail via `D5.2f1`–`D5.2f5`.

---

# Class D17: What analytics is built from, and big data (D5.3, D5.4)

### 1. Goal & Opening

- **Goal:** Master the six core analytical building blocks (Data Mining/CRISP-DM, Aggregation/EDW, Statistical Modeling, Text Mining/Forecasting, Visualization, Sensitivity Analysis) and Big Data architecture (5 Vs, Hadoop HDFS/YARN, Spark, Data Lakes/Lakehouses, ELT, Hybrid Cloud).
- **Opening (Thulir Dryers Private Limited, Coimbatore):** Answering D16's homework: Kabir tries opening a single month's sensor logs from Thulir's 1,000 dryers alongside farmer voice transcripts and email complaints—and his spreadsheet freezes immediately. Yazhini laughs: structured invoice rows fit a relational database, but live sensor streams and unstructured farmer messages need a data warehouse, data mining pipelines, and Big Data tools. Mr. Ponnappa walks Swathi through the analytical engine room underneath every modern bank.

### 2. Steps & Depth

1. **Step 1 — Data Mining, KDD vs CRISP-DM 6-Phase Lifecycle & Banking Flexibility** (`D5.3f1`, `D5.3f11`, `D5.3f12`)

   - *Link:* Opening problem: before buying Big Data servers, how does an analyst systematically search large datasets for hidden patterns?
   - *Teaching:* Define Data Mining / KDD (`D5.3f1`): systematic process of discovering hidden patterns, associations, clusters, and anomalies using statistical/ML algorithms (Data Mining is an analytical stage inside KDD). Teach the **CRISP-DM 6-phase lifecycle (Chapman et al., 2000)** (`D5.3f11`) in order with memory hook **"B-D-P-M-E-D"** (*Business Understanding -> Data Understanding -> Data Preparation -> Modeling -> Evaluation -> Deployment*), emphasizing iterative return loops and IBM's 10-step extension (Rollins, 2015). Show **CRISP-DM banking flexibility (`D5.3f12`)**: in AML detection without a fixed target model, teams focus on Data Understanding and exploration before formal modeling; in supervised PD credit scoring, all six phases run. Hammer the **wrong printed-key trap (`D5.3-8`, `D5.4-11`)**: **Data Modeling IS Phase 4 of CRISP-DM**; **Data Visualization** is NOT a standalone core CRISP-DM phase.
   - *Depth:* **Asked often** (case study on data mining recalled 12+ times) — teach slowly with AML vs PD loan-default examples.



2. **Step 2 — Data Aggregation, Time Aggregation, ETL, EDW (OLTP vs OLAP) & Data Marts** (`D5.3f2`, `D5.3f7`, `D5.3f8`, `D5.3f9`)

   - *Link:* Data mining needs clean, consolidated inputs; where do we gather operational records without slowing down live customer transactions?
   - *Teaching:* Define **Data Aggregation & Enterprise Data Warehouse (EDW)** (`D5.3f2`): consolidates cleaned data from operational apps, IoT, and spreadsheets into a schema-enforced EDW. Separate **OLTP** (fast daily CBS transactions) from **OLAP** (multidimensional analytical queries—never run heavy OLAP directly on live OLTP!). Explain **ETL** (`D5.3f8`: copies and transforms from OLTP to EDW **without deleting** source CBS records), **Data Mart** (`D5.3f9`: subject-specific curated subset of an EDW for one unit like credit cards—not a Data Lake), and **Time Aggregation** (`D5.3f7`: rolling up granular timestamps into weekly/monthly/quarterly totals or averages—not forecasting).
   - *Depth:* **Asked often** (Data Aggregation recalled 9+ times) — teach slowly with Mandovi Bank's CBS (OLTP) vs Credit Risk EDW (OLAP) and Credit-Card Data Mart.



3. **Step 3 — Statistical Modeling: Regression, Classification, Clustering, Association Rules & Sensitivity Analysis** (`D5.3f3`, `D5.3f4`, `D5.3f13`, `D5.3f15`)

   - *Link:* Once data is aggregated in the warehouse, which algorithm answers which banking question?
   - *Teaching:*
     - **Regression vs Classification (`D5.3f3`):** Regression predicts a **continuous** number (loan loss amount, CLV); Classification assigns **discrete** categories from labelled data (Default vs Non-Default, Fraud vs Legit). List classification methods: **Logistic Regression** (high-frequency trap: classification despite its name!), Decision Trees, Random Forest, Naive Bayes, SVM, k-NN.
     - **Clustering vs Association Rules (`D5.3f4`):** Clustering (K-means, hierarchical) groups **unlabeled** customers into segments; Association Rules (Apriori / market basket analysis) find co-occurring purchases using Support, Confidence, and **Lift** (`Lift > 1` = positive association; `Lift = 1` = independence). Clarify `D5.4-18`: classification, regression, and clustering are Data Mining / statistical techniques, not data aggregation.
     - **Sensitivity Analysis (`D5.3f13`, `D5.3f15`):** Spreadsheet what-if **single-variable sensitivity** vs **multi-variable scenario analysis** (plus Goal Seek, Data Tables); in predictive data mining/neural networks, **Independent Variable Importance** ranks each predictor's influence on model output (computationally expensive with many predictors/cases—do not confuse with confusion-matrix sensitivity/recall).
   - *Depth:* **Asked often** — teach slowly, emphasizing the Logistic Regression trap and Classification vs Clustering.



4. **Step 4 — Text Analytics / NLP Pipeline, Time-Series Forecasting & Data Visualization** (`D5.3f5`, `D5.3f6`, `D5.3f10`, `D5.3f14`)

   - *Link:* Numeric tables are now modeled; what about Thulir's Tamil/English farmer emails, seasonal spice-drying demand, and presenting findings to Kabir?
   - *Teaching:*
     - **Text Mining (`D5.3f5`, `D5.3f14`):** Converts unstructured text (emails, reviews, transcripts, social media—characterized by noise and ambiguity) into structured tabular features via NLP preprocessing (language ID, tokenization, **Part-of-Speech [POS] tagging**—noun/verb/adjective, chunking, syntax parsing), IR (stemming), and IE (Named-Entity Recognition/NER, feature extraction) to run **sentiment analysis** (positive/negative/neutral) and complaint triage.
     - **Forecasting (`D5.3f5`):** Models 4 time-series components (Trend, Seasonality, Cyclicality, Irregularity) using Moving Averages, Exponential Smoothing, and ARIMA; recalibrate continuously.
     - **Data Visualization (`D5.3f6`, `D5.3f10`):** Represents data via charts, plots, heatmaps, scatter plots, dashboards, infographics, animations, word clouds, and knowledge graphs across 4 HBR purposes (idea generation, idea illustration, visual discovery, everyday dataviz). Match chart type to data (line = trend, bar = category, scatter = correlation, histogram = distribution); avoid truncated Y-axes and cluttered 3D pie charts; use color-blind accessible palettes; open-source tools include D3.js, ECharts, Vega, deck.gl.
   - *Depth:* **Asked often** (POS tagging, sentiment analysis, visualization recalled repeatedly) — teach slowly with farmer-complaint triage and chart-choice rules.



5. **Step 5 — Big Data Definition & The 5 Vs (From 3 Vs to 5 Vs)** (`D5.4f1`, `D5.4f2`, `D5.4f7`, `D5.4f8`)

   - *Link:* When Thulir's 1,000 dryers grow to 100,000 IoT sensors streaming video and audio, a single EDW hits its ceiling—enter Big Data.
   - *Teaching:* Define **Big Data** (`D5.4f1`): massive, rapidly generated, multi-format datasets (TB to PB) exceeding traditional RDBMS limits, spanning structured, semi-structured (JSON/XML), and unstructured (text, audio, video) formats. Teach the **5 Vs** (`D5.4f2`, `D5.4f7`, `D5.4f8`) with memory hook **"V-V-V-V-V: Scale, Speed, Shapes, Sanity, Worth"**: (1) **Volume** (TB/PB scale), (2) **Velocity** (real-time streams), (3) **Variety** (structured/semi-structured/unstructured), (4) **Veracity** (accuracy/trustworthiness), (5) **Value** (business ROI). Note original **3 Vs coined by Doug Laney (META Group / Gartner, 2001, File 949)**—not IBM or Hadoop. Flag the **wrong printed-key trap (`D5.2-32`)**: Volume, Velocity, Variety, and Veracity are ALL genuine Big Data Vs (calling "Velocity" not a characteristic was a defective key).
   - *Depth:* **Asked often** — teach slowly with all 5 Vs and the Laney (2001) credit.



6. **Step 6 — Big Data Processing & Storage: Hadoop (HDFS DataNode & YARN), Spark, NoSQL, Data Lake/Lakehouse & ELT** (`D5.4f3`, `D5.4f4`, `D5.4f5`, `D5.4f9`, `D5.4f10`)

   - *Link:* How do we store and compute petabytes of dryer streams without buying one giant supercomputer?
   - *Teaching:*
     - **3 Processing Technologies (`D5.4f3`):** (1) **Apache Hadoop** (distributed disk storage **HDFS** + MapReduce batch processing on commodity clusters), (2) **Apache Spark** (in-memory RAM processing, up to 100x faster for streaming/ML), (3) **NoSQL Databases** (horizontally scalable document/key-value/graph stores; plus Kafka for streaming, Hive/Pig for queries).
     - **Hadoop Core Daemons (`D5.4f9`, `D5.4f10`):** **HDFS DataNode** = worker daemon storing actual data blocks on local disks and serving client read/write/replication requests (while **NameNode** manages metadata). **YARN (Yet Another Resource Negotiator)** = cluster resource-management layer splitting global ResourceManager and per-app ApplicationMaster so MapReduce, Spark, etc. share one cluster (YARN manages compute, NOT block storage).
     - **Storage & Pipelines (`D5.4f4`, `D5.4f5`):** **Data Lake** (raw native format, **Schema-on-Read**, **ELT**—load raw then transform on query) vs **Data Warehouse** (cleaned structured tables, **Schema-on-Write**, **ETL**—transform before load) vs **Data Lakehouse** (unified hybrid with ACID governance).
   - *Depth:* **Asked often** (HDFS DataNode and YARN are high-scoring MCQs) — teach slowly with clear side-by-side contrasts.



7. **Step 7 — Big Data Challenges, Hybrid Cloud Architecture & Enterprise Use Cases** (`D5.4f6`, `D5.4f11`, `D5.4f12`)

   - *Link:* Swathi asks: can Mandovi Bank keep sensitive CBS customer records safe while still getting cloud Big Data scale, and where does Big Data pay off?
   - *Teaching:*
     - **Challenges (`D5.4f6`):** Veracity/noise, scalability costs, silo integration, privacy/security compliance (DPDP Act 2023, GDPR; 2026 global average breach cost USD 4.99M; *limited privacy concerns is NOT a challenge!*), talent shortage, and **Data Swamp** risk without governance.
     - **Hybrid Cloud Architecture (`D5.4f12`):** Combines legacy on-premises/private core systems (high security, control, regulatory compliance for PII/CBS) with public cloud (agility, elastic pay-as-you-go scalability, faster DevOps); trade-offs include setup cost, multi-cloud integration complexity, observability, and cost control.
     - **Use Cases (`D5.4f11`):** Real-time fraud detection (JP Morgan Chase cut fraud losses by 50% in year 1), holistic credit scoring, customer segmentation/personalization/service integration (MOL micro-segmentation: 3x returns, 20% higher satisfaction), dynamic pricing, supply chain optimization (bottlenecks, routes, inventory), and predictive maintenance.
   - *Depth:* **Asked often** (Hybrid cloud and Big Data use cases recalled across 2025–2026) — teach slowly with Mandovi Bank's hybrid CBS + cloud fraud engine.

### 3. Confusions (5)

1. **Regression vs Classification (and Logistic Regression):** *Test:* Continuous number = Regression; discrete category = Classification—and Logistic Regression is a Classification algorithm despite its name.
2. **Data Warehouse (ETL / Schema-on-Write) vs Data Lake (ELT / Schema-on-Read):** *Test:* Warehouse cleans and structures BEFORE loading (ETL); Lake dumps raw files first and applies schema when reading (ELT).
3. **Hadoop MapReduce vs Apache Spark:** *Test:* MapReduce writes intermediate results to disk (batch, slower); Spark processes in-memory RAM (up to 100x faster for streaming/ML).
4. **HDFS NameNode vs DataNode vs YARN:** *Test:* NameNode holds metadata; DataNode stores actual data blocks and serves reads/writes; YARN schedules cluster compute resources.
5. **CRISP-DM Modeling vs Data Visualization (`D5.3-8` trap):** *Test:* Modeling IS Phase 4 of CRISP-DM; Data Visualization is not a standalone core CRISP-DM phase.

### 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Analytics Tools & Big Data
  - **Branch 1: Data Mining & CRISP-DM**
    - Hidden patterns and anomalies
    - Six iterative CRISP-DM phases
    - Modeling is Phase Four
    - Flexible for AML exploration
  - **Branch 2: Warehousing & Aggregation**
    - OLTP runs live CBS
    - OLAP runs warehouse queries
    - ETL keeps source intact
    - Data Mart: single department
    - Time aggregation rolls periods
  - **Branch 3: Modeling & Text**
    - Regression predicts continuous values
    - Classification assigns discrete labels
    - Logistic Regression is classification
    - Clustering groups unlabeled records
    - POS tags unstructured text
  - **Branch 4: Big Data 5 Vs**
    - Volume: TB/PB scale
    - Velocity: real-time streams
    - Variety: multi-format data
    - Veracity: accuracy and trust
    - Value: measurable business ROI
  - **Branch 5: Hadoop, Cloud & Cases**
    - DataNode stores actual blocks
    - YARN schedules cluster compute
    - Spark runs in RAM
    - Hybrid cloud balances security
    - Fraud, supply chain, personalization

### 5. Sums

Worked twice on a basic calculator (`+ − × ÷ %`):

1. **Association Rule Lift (`D5.3f4`):** Out of 1,000 Mandovi Bank customers, 200 hold a Home Loan (`P(HL) = 200/1000 = 0.20`), 250 hold Home Insurance (`P(HI) = 250/1000 = 0.25`), and 100 hold both (`Support = 100/1000 = 0.10`). Calculate Confidence (`HL -> HI`) and Lift.
   - **Calculator steps:** `100 ÷ 200 =` **0.50** (50% Confidence); `0.50 ÷ 0.25 =` **2.0** (Lift). Since `Lift = 2.0 > 1`, positive association exists for cross-selling.
   - **Second check:** `Support ÷ (P(HL) × P(HI))` = `0.10 ÷ (0.20 × 0.25)` = `0.10 ÷ 0.05 =` **2.0**. Verified.
2. **Time Aggregation (`D5.3f7`):** A branch logs daily UPI counts over 5 working days: `1,200`, `1,350`, `1,150`, `1,400`, `1,400`. Roll up to weekly total and daily average.
   - **Calculator steps:** `1200 + 1350 + 1150 + 1400 + 1400 =` **6,500** weekly total; `6500 ÷ 5 =` **1,300** daily average.
   - **Second check:** Deviations from 1,300 are `-100 + 50 - 150 + 100 + 100 = 0`. Verified.

### 6. Case & 5 Past-Exam Style Questions

- **5-Mark Case (Malabar Coir Exports Limited, Kochi & Periyar Commercial Bank):** Malabar Coir Exports in Kochi ships coir mats globally and runs both a legacy on-premises ERP and a cloud order portal. Deepak (analytics lead) and Ananya (risk officer at Periyar Commercial Bank) design a modern analytics stack. First, they keep sensitive payroll and banking settlement tables on-premises while bursting seasonal shipment-tracking workloads to public cloud. Second, raw container IoT streams (JSON) and port-delay emails are loaded unmodified into cloud object storage, with schemas applied only when analysts query them. Third, Deepak runs an Apache cluster where worker nodes store data blocks on local disks while a separate resource-negotiation layer schedules both batch and in-memory RAM jobs. Fourth, Ananya trains a model on labelled historical export bills to classify new shipments as "On-Time" or "Delayed" using Logistic Regression. Fifth, customer complaint emails are tokenized and tagged by grammatical category to score customer sentiment.
  1. Keeping sensitive settlement tables on-premises while bursting seasonal workloads to public cloud illustrates which architecture and primary benefit? *(Ans: Hybrid Cloud Architecture — balances elastic scalability/flexibility with high security and compliance — `D5.4f12`.)*
  2. Loading raw JSON streams and emails unmodified and applying schema at query time describes which storage architecture and pipeline? *(Ans: Data Lake with Schema-on-Read and ELT — `D5.4f4`, `D5.4f5`.)*
  3. In the Hadoop cluster, which daemon stores actual data blocks on local disks, and which layer manages and schedules cluster compute resources? *(Ans: HDFS DataNode stores blocks; YARN manages and schedules resources — `D5.4f9`, `D5.4f10`.)*
  4. Using Logistic Regression on labelled past bills to assign "On-Time" vs "Delayed" is an example of which statistical technique? *(Ans: Classification — `D5.3f3`.)*
  5. Tagging words in complaint emails by grammatical category (noun, verb, adjective) is called what? *(Ans: Part-of-Speech [POS] tagging in text analytics — `D5.3f5`, `D5.3f14`.)*
- **5 Past-Exam Style Questions:**
  1. Which of the following is NOT a standalone core phase of the 6-phase CRISP-DM data mining lifecycle? (a) Business Understanding (b) Data Preparation (c) Data Modeling (d) Data Visualization *(Ans: d — `D5.3f11`.)*
  2. Why should heavy OLAP queries NOT be run directly on a bank's live OLTP Core Banking System? *(Ans: OLTP is optimized for fast daily transactions; heavy OLAP queries slow live banking and should run on an EDW/Data Mart populated via ETL without deleting source records — `D5.3f2`, `D5.3f8`.)*
  3. How does single-variable sensitivity analysis differ from scenario analysis? *(Ans: Sensitivity analysis changes one independent input at a time; scenario analysis shifts multiple variables together across best/base/worst cases — `D5.3f13`.)*
  4. Which processing engine is up to 100x faster than Hadoop MapReduce for streaming and ML because it processes data in RAM? *(Ans: Apache Spark — `D5.4f3`.)*
  5. Who originally coined the 3 Vs of Big Data (Volume, Velocity, Variety) in 2001? *(Ans: Doug Laney of META Group / Gartner — `D5.4f2`, `D5.4f7`.)*

### 7. Homework

Thulir launches both a website where agro-dealers request quotes and an Android app where farmers check dryer moisture in rural villages with patchy mobile signal. Will browser cookies work inside the Android app when the farmer is offline, and how should Kabir measure whether the website and app actually grow Thulir's business? *(Answered in Class D18's opening story.)*

### 8. Machine-Checked Coverage Table (D17)

```
lesson,step,fids,qids
D17,1,D5.3f1 D5.3f11 D5.3f12,D5.2-12 D5.3-1 D5.3-8 D5.3-11 D5.3-13 D5.4-5 D5.4-6 D5.4-7 D5.4-10 D5.4-11 D5.4-20 D5.4-21 D5.4-23
D17,2,D5.3f2 D5.3f7 D5.3f8 D5.3f9,D5.3-2 D5.3-4 D5.3-6
D17,3,D5.3f3 D5.3f4 D5.3f13 D5.3f15,D5.2-36 D5.3-3 D5.3-9 D5.4-18
D17,4,D5.3f5 D5.3f6 D5.3f10 D5.3f14,D5.2-33 D5.3-5 D5.3-7 D5.3-10 D5.3-12 D5.3-14 D5.4-13
D17,5,D5.4f1 D5.4f2 D5.4f7 D5.4f8,D5.2-32 D5.4-8
D17,6,D5.4f3 D5.4f4 D5.4f5 D5.4f9 D5.4f10,D5.4-1 D5.4-3 D5.4-4
D17,7,D5.4f6 D5.4f11 D5.4f12,D5.4-2 D5.4-17 D5.4-19 D5.4-22 D5.4-24
D17,SAME,D5.4f13,
```

*Note on `SAME`:* `D5.4f13` repeats the Big Data business use cases (fraud detection, JP Morgan Chase 50% loss cut, customer personalization, dynamic pricing, supply chain optimization, predictive maintenance) already taught in `D5.4f11`.

---

# Class D18: Website, phone and the reason for it all (D5.5, D5.6, D5.7)

### 1. Goal & Opening

- **Goal:** Distinguish Web Analytics from Mobile App Analytics across tracking, metrics, offline behavior, and privacy, compute core digital metrics (Conversion Rate, CPA, Stickiness, Day-30 Retention), and separate direct benefits, indirect outcomes, and limitations of Business Analytics.
- **Opening (Thulir Dryers Private Limited, Coimbatore):** Answering D17's homework: Yazhini shows Swathi why Thulir's website browser tags fail when a turmeric farmer opens Thulir's Android app in a village with zero signal—browser cookies need a live connection, whereas a native mobile SDK queues events locally and syncs once signal returns. Before Mandovi Bank funds Thulir's ₹10 crore expansion, Kabir asks the final executive question: what exact business benefits can analytics deliver—and can it ever guarantee that Thulir's ₹0.50 crore loss turns into a profit?

### 2. Steps & Depth

1. **Step 1 — Web Analytics: On-Site vs Off-Site, Collection Methods & Core Metrics** (`D5.5f1`, `D5.5f2`, `D5.5f3`, `D5.5f7`, `D5.5f9`)

   - *Link:* Opening question: start with Thulir's dealer website—how do we track visits and measure whether ad spend actually produces dryer orders?
   - *Teaching:* Define **Web Analytics** (`D5.5f1`, `D5.5f7`): measuring, collecting, analyzing, and reporting website traffic and clickstream behavior via **Page Tagging** (JavaScript tags + first-party cookies; tracks client-side clicks/scroll depth, works with CDNs) or **Server Log File Analysis** (captures bots/crawlers and raw HTTP errors). Contrast **On-site** (visitor behavior inside your site—funnels, heatmaps, A/B tests) vs **Off-site** (market potential, share of voice, competitor traffic, social listening outside your site) (`D5.5f3`). Cover core metrics (`D5.5f2`, `D5.5f9`): Pageviews, Unique Visitors, Sessions, **Bounce Rate** (single-page sessions without interaction—bad on loan checkout, normal on IFSC lookup), Average Session Duration, CTR, **Conversion Rate** (`Completed Goals / Sessions × 100`), Traffic Sources, UTM/GCLID, and **Cost per Acquisition (CPA)** (`Total Campaign Spend / Completed Conversions`—not divided by total visits!). Note trap: **mobile browser traffic** is tracked by Web Analytics, not Mobile App Analytics.
   - *Depth:* **Asked once / syllabus core** — one clear pass with Thulir's website quote funnel + CPA formula.



2. **Step 2 — Mobile App Analytics, Core App Metrics & Funnel Attribution** (`D5.5f4`, `D5.5f5`, `D5.5f6`, `D5.5f8`, `D5.5f10`)

   - *Link:* Now switch from Thulir's browser site to its native Android farmer app (and Mandovi Bank's mobile banking app, where >80% of retail touchpoints happen).
   - *Teaching:* Define **Mobile Analytics** (`D5.5f4`, `D5.5f8`): captures native iOS/Android app behavior via embedded **SDKs** and persistent device/app-instance IDs (IDFA on iOS, GAID on Android), supporting offline event queuing. Cover core metrics (`D5.5f5`, `D5.5f10`): Downloads/Installs (*vanity metric alone!*), **DAU/MAU** (**Stickiness = DAU / MAU**), **Day-1 / Day-7 / Day-30 Retention Rate** (`Active Users from Cohort on Day 30 / Total Users in Initial Cohort × 100`—numerator is cohort users, not all Day-30 active users!), Churn Rate, Crash/ANR Rate, App Load Time, In-App Funnel Drop-off, ARPU/LTV, deep-linking, and push open rates. Cover **Attribution & Funnel Analytics (`D5.5f6`)**: multi-touch attribution (vs last-click bias over-crediting branded search), Video-KYC drop-off funnels, and A/B testing.
   - *Depth:* **Asked once** (`D5.5-1`) — crisp explanation with Mandovi Bank's mobile app cohort retention.



3. **Step 3 — Web vs Mobile App Analytics: Five Structural Differences & Unified Omnichannel Model** (`D5.6f1`, `D5.6f2`, `D5.6f3`, `D5.6f4`, `D5.6f5`, `D5.6f6`)

   - *Link:* Put website and app side by side so Swathi never confuses a web metric with an app metric on the exam.
   - *Teaching:* Walk through the 5 structural contrasts (`D5.6f1`–`D5.6f5`):
     1. **Tracking:** Web = JS tags + cookies (cookie deletion, ad-blockers); Mobile App = native SDK + OS/app-instance ID.
     2. **Identity:** Web = fragmented across browsers/devices unless logged in; Mobile App = persistently logged in on personal device (cleaner LTV/cohort tracking; stitch both via authenticated Customer ID).
     3. **Measurement Unit:** Web = URLs, Pageviews, Bounce Rate, Referrers; Mobile App = Screens/Events, Gestures, Crashes/Latency, OS versions, App Store install attribution, GPS/network context.
     4. **Offline Capability:** Web = requires continuous internet to fire beacons; Mobile App = SDK caches logs offline and batch-syncs on reconnect (vital in rural banking, saves battery/bandwidth).
     5. **Privacy & Consent:** Web = browser ITP, cookie banners; Mobile App = Apple ATT opt-in, Android Privacy Sandbox; both require explicit consent & purpose limitation under India's **DPDP Act, 2023**. Close with **Unified Omnichannel Analytics (`D5.6f6`)**: GA4 / Customer Data Platform (CDP) merges web and mobile into one user-centric event stream to avoid double-counting conversions.
   - *Depth:* **Asked once** (`D5.5-2`) — crisp 5-row comparison card.



4. **Step 4 — Six Strategic Advantages of Business Analytics** (`D5.7f1`, `D5.7f2`, `D5.7f3`, `D5.7f4`, `D5.7f5`, `D5.7f6`)

   - *Link:* Zoom back out to Kabir's executive question: why invest in all of this analytics infrastructure?
   - *Teaching:* Present the 6 core advantages with banking hooks:
     1. **Faster, higher-quality evidence-based decisions (`D5.7f1`):** Eliminates guesswork/bias; HBR/Google Cloud study shows data-driven firms lead peers in operational efficiency (81% vs 58%), revenue growth (77% vs 61%), and CX (77% vs 45%). Sharpens—does not replace—managerial judgment.
     2. **Dynamic pricing & revenue optimization (`D5.7f2`):** Risk-based loan pricing aligned to borrower PD and LGD (avoids overpricing prime borrowers or underpricing risky ones).
     3. **Enhanced CX, personalization & retention (`D5.7f3`):** Behavioral analytics drives next-best-offer cross-selling and early churn intervention (retaining beats acquiring).
     4. **Operational efficiency & cost reduction (`D5.7f4`):** Pinpoints bottlenecks, optimizes ATM cash & branch staffing, predictive maintenance; lowers Cost-to-Income ratio.
     5. **Proactive risk, fraud & compliance (`D5.7f5`):** Real-time anomaly detection, Ind AS 109 ECL loss forecasting, Basel III Pillar 2 ICAAP stress testing, AML monitoring, Early Warning Signals (EWS).
     6. **Single-window alignment & competitive moat (`D5.7f6`):** Unified source of truth across finance, risk, marketing, operations; advantage comes from acting faster on insights, not merely owning data.
   - *Depth:* **Asked often** (`D5.4-14`, `D5.7-3`) — teach slowly with Mandovi Bank's Cost-to-Income and EWS examples.



2. **Step 5 — Exam Framing Traps: Direct vs Indirect Benefits & What Analytics CANNOT Guarantee** (`D5.7f7`, `D5.7f9`)

   - *Link:* Finally, answer Kabir's exact question: can analytics guarantee that Thulir's ₹0.50 crore loss turns into a profit, and how does the examiner test "NOT a benefit"?
   - *Teaching:*
     - **Direct vs Indirect Benefits (`D5.7f7`):** In CAIIB MCQs (`D5.4-12`, `D5.7-1`), **operational insights, faster/better decision-making, increased efficiency, and cost reduction** are classified as **direct** internal operational benefits, whereas **customer satisfaction** is classified as an **indirect / downstream outcome** resulting from better service and personalization.
     - **Limitation (`D5.7f9`):** Business analytics **CANNOT guarantee an increase in company profit** or guarantee success (`D5.4-15`, `D5.7-2`)—outputs are probabilistic and depend on data quality, execution, and market conditions. Eliminate absolute-guarantee options ("guarantees profit", "100% accuracy", "zero risk").
   - *Depth:* **Asked often** (4 recalled PYQs in this pack alone!) — drill both MCQ traps slowly.

### 3. Confusions (4)

2. **Mobile Web vs Mobile App Analytics:** *Test:* A customer visiting a bank site in Chrome on a phone is tracked by **Web Analytics** (cookies/JS tags); only native iOS/Android apps use **Mobile App Analytics** (SDKs).
3. **CPA vs Cost per Visit (CPC):** *Test:* CPA divides campaign spend by **completed conversions**; dividing by total visits gives Cost per Visit.
4. **Day-30 Retention Numerator:** *Test:* Use only **retained users from the original Day-0 cohort** in the numerator—not total active app users on Day 30.
5. **Direct Operational Benefits vs Indirect Outcomes vs Unlawful Guarantees:** *Test:* Efficiency, cost reduction, and sharper decisions = direct benefits; customer satisfaction = indirect outcome in CAIIB MCQs; "guarantees profit" = false limitation trap.

### 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Web, Mobile & Benefits
  - **Branch 1: Web Analytics**
    - Page tags and logs
    - On-site vs off-site tracking
    - Bounce rate and CTR
    - Conversion rate and CPA
    - Tracks mobile browser traffic
  - **Branch 2: Mobile App Analytics**
    - Native iOS/Android SDKs
    - DAU/MAU measures stickiness
    - Cohort Day-30 retention rate
    - Offline local event queuing
    - Multi-touch funnel attribution
  - **Branch 3: Web vs Mobile**
    - Cookies vs device SDKs
    - Fragmented vs persistent login
    - Pageviews vs app screens
    - Live internet vs offline
    - GA4/CDP unifies both
  - **Branch 4: Six Core Benefits**
    - Sharper evidence-based decisions
    - Risk-based dynamic pricing
    - Personalization and churn prevention
    - Lower Cost-to-Income ratio
    - Proactive ECL/AML/EWS risk
    - Single-window strategic moat
  - **Branch 5: Exam Traps**
    - Customer satisfaction: indirect benefit
    - Never guarantees higher profit
    - Outputs remain probabilistic

### 5. Sums

Worked twice on a basic calculator (`+ − × ÷ %`):

1. **Conversion Rate & CPA (`D5.5f2`, `D5.5f9`):** Thulir spends ₹1,20,000 on an online campaign that generates 4,000 website sessions and 80 completed dryer quote requests. Calculate Conversion Rate and CPA.
   - **Conversion Rate:** `80 ÷ 4000 × 100 =` **2%**. *Check:* `4000 × 2 % = 80`. Verified.
   - **CPA:** `120000 ÷ 80 =` **₹1,500 per acquisition**. *Check:* `1500 × 80 = ₹1,20,000`. (Trap check: `120000 ÷ 4000 = ₹30` is Cost per Session, NOT CPA.)
2. **Stickiness (DAU/MAU) & Day-30 Retention (`D5.5f5`, `D5.5f10`):** Thulir's Android app has 1,000 MAU and 350 DAU. Separately, of an initial Day-0 cohort of 400 farmers who installed the app, 112 remain active on Day 30 (while total active users across all cohorts on Day 30 is 600). Calculate Stickiness and Day-30 Retention Rate.
   - **Stickiness:** `350 ÷ 1000 × 100 =` **35%**. *Check:* `1000 × 35 % = 350`. Verified.
   - **Day-30 Retention:** `112 ÷ 400 × 100 =` **28%**. *Check:* `400 × 28 % = 112`. (Trap check: ignore the 600 total active users on Day 30; use only the 112 retained cohort users.)

### 6. Case & 5 Past-Exam Style Questions

- **5-Mark Case (Satpura Agri-Inputs Private Limited, Indore & Nimar Co-operative Bank):** Satpura Agri-Inputs in Indore sells drip-irrigation kits through both a website and a native Android app, funded by Nimar Co-operative Bank. Harsh (digital product head) and Nandini (relationship manager at Nimar Co-operative Bank) audit digital ROI. On the website, a ₹2,00,000 ad campaign drove 5,000 visits and 100 completed orders, while the branch-locator page showed a 75% bounce rate. Inside the Android app, farmers record field inspections offline during power outages and the app syncs logs when 4G returns; out of 500 farmers in the March install cohort, 150 stayed active on Day 30. Harsh also pitches to the board that analytics will lower operating costs, detect dealer fraud early, and "guarantee a 25% jump in net profit next year."
  1. What is Satpura's Cost per Acquisition (CPA) for the ₹2,00,000 website campaign? *(Ans: `2,00,000 ÷ 100 = ₹2,000` — `D5.5f9`.)*
  2. Does the 75% bounce rate on the branch-locator page necessarily indicate a broken page? *(Ans: No — high bounce rate is normal on a locator/contact page where users get their answer immediately, unlike a checkout page — `D5.5f2`.)*
  3. How does Satpura's Android app log farmer activity during offline outages, unlike its website? *(Ans: Embedded native mobile SDK caches event logs locally and batch-syncs once connectivity resumes, whereas web analytics requires continuous internet — `D5.5f8`, `D5.6f4`.)*
  4. What is the Day-30 Retention Rate of the March cohort? *(Ans: `150 ÷ 500 × 100 = 30%` — `D5.5f10`.)*
  5. Why should Nandini challenge Harsh's claim that analytics will "guarantee a 25% jump in net profit"? *(Ans: Analytics provides probabilistic insights and sharpens judgment, but cannot guarantee higher profit — `D5.7f9`, `D5.7f1`.)*
- **5 Past-Exam Style Questions:**
  1. Under CAIIB exam framing, which of the following is NOT classified as a *direct* internal operational benefit of business analytics? (a) Operational insights (b) Increased efficiency (c) Cost reduction (d) Customer satisfaction *(Ans: d — classified as an indirect/downstream outcome — `D5.7f7`.)*
  2. A customer browses a bank's loan page on Safari on an iPhone without installing the bank's app. Which analytics channel tracks this visit? *(Ans: Web Analytics — `D5.5f7`.)*
  3. Why can a single non-logged-in user appear as two "unique visitors" in web analytics? *(Ans: Browser cookies are isolated per browser/device, so office Chrome and home Safari generate two separate cookies unless stitched by an authenticated Customer ID — `D5.6f2`.)*
  4. What is the main weakness of last-click attribution in digital banking campaigns? *(Ans: It over-credits branded search ads and under-credits upper-funnel awareness channels — `D5.5f6`.)*
  5. How does a Customer Data Platform (CDP) or GA4 solve the web-vs-mobile measurement split? *(Ans: Merges web and mobile into one unified user-centric event model to avoid double-counting conversions — `D5.6f6`.)*

### 7. Homework

With 1,000 solar dryers running cleanly on sun-powered energy and data analytics proving real carbon savings on every batch of turmeric, Yazhini asks Swathi: can Thulir raise cheaper "green" money from banks or bond investors just because its dryers run on solar power? *(Opens Class D19 — Green Finance.)*

### 8. Machine-Checked Coverage Table (D18)

```
lesson,step,fids,qids
D18,1,D5.5f1 D5.5f2 D5.5f3 D5.5f7 D5.5f9,
D18,2,D5.5f4 D5.5f5 D5.5f6 D5.5f8 D5.5f10,D5.5-1
D18,3,D5.6f1 D5.6f2 D5.6f3 D5.6f4 D5.6f5 D5.6f6,D5.5-2
D18,4,D5.7f1 D5.7f2 D5.7f3 D5.7f4 D5.7f5 D5.7f6,D5.4-14 D5.7-3
D18,5,D5.7f7 D5.7f9,D5.4-12 D5.4-15 D5.7-1 D5.7-2
D18,SAME,D5.7f8,
```

*Note on `SAME`:* `D5.7f8` repeats the exact direct-vs-indirect benefit framing ("Customer satisfaction" as indirect outcome vs decision-making/efficiency/cost reduction as direct benefits) already taught in `D5.7f7`.

---

## Editorial Notes & Numbers Added

### Dependency Check (Does any class need something taught later?)

- No forward dependency blocks D16–D18; `D5.3f15` references confusion-matrix sensitivity/recall (`D4.9f10`) and `D5.3f5`/`D5.3f14` reference NLP (`D4.9f3`), both of which were already taught earlier in D13–D15.
- D16 (`D5.1-3`) is a 10-mark cross-topic recall spanning As-Is/To-Be/Gap (D16) plus Time Aggregation and Hadoop HDFS/YARN (D17); keeping `D5.1-3` anchored to D16 Step 3 and teaching the Big Data/Time Aggregation pieces in D17 avoids forward-loading D17 into D16.

### Pacing & Density Check (Too full or too thin?)

- **D16 (23 facts, 52 questions)** and **D17 (28 facts, 37 questions)** are well-balanced under the 35-fact ceiling; D16's 52 questions are mostly heavy repetition across the same 4 analytics types and As-Is/To-Be/Gap, so neither needs splitting.
- **D18 (25 facts, 8 questions)** is conceptually clean and compact, with strong practical calculator sums (Conversion Rate, CPA, Stickiness, Day-30 Retention) balancing the lower PYQ count.

### NUMBERS WE ADDED (for Thulir Dryers continuity)

- **D16:** 1,000 deployed solar dryers (from `story.md` arc); 250 budgeted analytics work-hours (illustrative 70% cleaning = 175 hrs).
- **D17:** 10 sensor readings per minute per dryer (illustrative telemetry volume).
- **D18:** ₹1,20,000 online campaign spend / 4,000 sessions / 80 quote requests (CPA ₹1,500, Conversion 2%); 1,000 MAU / 350 DAU (35% stickiness) and 400 Day-0 farmer cohort / 112 Day-30 active (28% retention).
