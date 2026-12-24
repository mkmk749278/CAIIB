# CAIIB ABFM_GAPS_A2 (r1) — Second-Pass Gap Re-Audit Report

Re-audited **167 previously flagged past exam questions** (`A1.1-14` to `A6.8-23`) from zero against `facts_1.csv` (225 rows), `facts_2.csv` (221 rows), `facts_3.csv` (184 rows), and `facts_4.csv` (11 rows) = **641 facts**, under **24 December 2026** rules.

## 1. Summary

- **Total questions audited:** 167
- **Verdicts:** `YES`: **155** (92.8%) | `PARTLY`: **11** (6.6%) | `NO`: **0** (0.0%) | `GARBLED`: **1** (0.6%)
- **Printed answer accuracy (`printed_answer_ok`):** `yes`: **71** | `partly`: **4** | `no`: **0** | `n/a` (blank): **92**
- **Misplaced questions (`right_id` populated):** **10** questions.
- **New facts added (Part 2):** **8** deduplicated rows (5 with verbatim quotes from opened official/authoritative sources; 3 marked `not opened`).

### Printed Answers Flagged (`no` or `partly`)

- **`A1.1-16`** (`YES`, `printed_answer_ok=partly`): See audit row for exact detail.
- **`A5.1-4`** (`PARTLY`, `printed_answer_ok=partly`): Composite recall line: Inbound acquisition and FOC/FCC (FOCC) model are missing from facts, and no BEP case numbers are given.
- **`A5.5-77`** (`YES`, `printed_answer_ok=partly`): See audit row for exact detail.
- **`A6.8-11`** (`PARTLY`, `printed_answer_ok=partly`): Actual volume figure is partly cut off in caption and unit cost (Rs 100) needed to derive the printed Rs 1,50,000 adverse variance is unstated.

### Weakest Sub-Topics (Remaining `PARTLY` / `GARBLED` Gaps)

| Sub-topic | Total Qs | YES | PARTLY | NO | GARBLED |
|---|---:|---:|---:|---:|---:|
| `A1.7` | 11 | 9 | 2 | 0 | 0 |
| `A2.8` | 7 | 6 | 1 | 0 | 0 |
| `A3.1` | 4 | 3 | 1 | 0 | 0 |
| `A3.4` | 2 | 1 | 1 | 0 | 0 |
| `A4.12` | 6 | 5 | 1 | 0 | 0 |
| `A4.7` | 5 | 4 | 1 | 0 | 0 |
| `A4.9` | 1 | 0 | 1 | 0 | 0 |
| `A5.1` | 1 | 0 | 1 | 0 | 0 |
| `A6.1` | 7 | 6 | 1 | 0 | 0 |
| `A6.8` | 7 | 6 | 1 | 0 | 0 |
| `A6.5` | 1 | 0 | 0 | 0 | 1 |

### Output Split Across 2 Files

- **`from_gemini_ABFM_GAPS_A2_r1_part1.md`**: Summary + Audit CSV rows 1–84 (`A1.1-14` to `A3.6-24`).
- **`from_gemini_ABFM_GAPS_A2_r1_part2.md`**: Audit CSV rows 85–167 (`A3.6-26` to `A6.8-23`) + New Facts CSV (8 deduplicated rows).

## 2. Audit Table (Part 1 of 2: Rows 1–84, `A1.1-14` to `A3.6-24`)

```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
A1.1-14,YES,"Management process links planning, organizing, staffing, directing, and controlling (POSDC) as a continuous cycle. Banking case example (A1.2f8): moving 120 branches to a new core system — Planning (date, budget, risks), Organizing (regional teams/reporting), Staffing (choosing/training branch champions), Directing (daily calls, clearing doubts, praise), Controlling (weekly error count vs limit and fix).",A1.1f1 A1.1f4 A1.2f1 A1.2f4 A1.2f8 A1.3f6,,A1.2,n/a
A1.1-16,YES,"Companies Act 2013 Sec 197(1): public co. total managerial remuneration cap 11% of net profits (Sec 198); exceeding 11% needs general meeting + Schedule V (CG approval omitted w.e.f. 12 Sep 2018 by Companies (Amendment) Act 2017). Individual caps (exceedable by 75% special resolution): 5% one MD/WTD/manager; 10% multiple; 1% NEDs with MD/WTD/manager; 3% NEDs without. Secured creditor prior approval needed on default. For banks, Sec 35B (NOT Sec 35, which is Inspection) of BR Act 1949 requires prior RBI approval.",A1.1f11 A1.1f12,,,partly
A1.3-2,YES,"POSDC sequence in Indian syllabus/NCERT treats Staffing distinctly after Planning and Organizing. Banking case example (A1.3f11): digital banking unit — Planning (2,000 accounts/yr), Organizing (head + service/support desks with clear reporting), Staffing (selecting and training digital officers).",A1.2f1 A1.3f6 A1.3f7 A1.3f11,,,n/a
A1.5-10,YES,"Classical / Traditional (Administrative) school: treats organizations mechanistically, emphasizing production efficiency, technology, rules, centralization, and error detection/rectification.",A1.5f1 A1.5f30,,,yes
A1.5-11,YES,"1-Classical -> C (production, centralization, error rectification); 2-Neoclassical -> A (motivation, communication, informal groups); 3-Systems -> D (open system interacting with external environment); 4-Quantitative -> B (mathematical & statistical models, hypotheses, controlled experiments).",A1.5f4 A1.5f24 A1.5f30 A1.5f32,,,yes
A1.5-12,YES,"Classical school (C): treats organizations mechanistically with employees viewed like machine parts, emphasizing production efficiency, technology, rules, and error detection/rectification.",A1.5f30,,,yes
A1.5-13,YES,"Covers all major Schools of Management with definitions, parts, numbers, exceptions, and examples: Classical (Taylor 1911 differential piece-rate, Fayol 1916 14 principles/Gang Plank, Weber 1922 bureaucracy, machine-parts/error rectification), Neoclassical/Human Relations (Hawthorne 1924-32 Bank Wiring/Illumination, Follett, McGregor Theory X/Y), Systems (Katz & Kahn 1966 open system, negentropy, Barnard zone of indifference), Contingency, Quantitative (OR/MS, OM, MIS), and Contemporary (TQM, Senge Learning Org).",A1.5f1 A1.5f2 A1.5f3 A1.5f4 A1.5f5 A1.5f7 A1.5f10 A1.5f24 A1.5f25 A1.5f27 A1.5f28 A1.5f29 A1.5f30 A1.5f31 A1.5f32 A5.5f5 A5.5f30,,,n/a
A1.5-15,YES,"Classical / Traditional school (ABFM textbook explicitly labels it focusing on technology, efficiency, accounting model, and error detection/rectification).",A1.5f30,,,yes
A1.5-16,YES,Exact chronology: Taylor (1911) -> Fayol (1916) -> Weber (1922) -> Mayo / Hawthorne Studies (1924-1932) -> Maslow Hierarchy of Needs (1943) -> Drucker MBO (1954) -> Herzberg Two-Factor Theory (1959) [-> McGregor Theory X/Y (1960)].,A1.5f31,,,yes
A1.5-17,YES,"All of the above (D): Quantitative School uses mathematical and statistical models, hypotheses, and controlled experiments across Management Science/OR, Operations Management, and MIS (limitation: ignores non-quantifiable human/behavioral variables).",A1.5f24 A1.5f30,,,yes
A1.5-18,YES,"Open system: Daniel Katz and Robert Kahn (1966), The Social Psychology of Organizations, applied Bertalanffy's open systems theory to organizations (inputs -> throughput -> outputs -> feedback to prevent entropy).",A1.5f4 A1.5f15 A1.5f28 A1.5f32,,,yes
A1.5-20,YES,"Classical School: mechanistic view treating employees like machine parts, emphasizing production efficiency, centralization, rules, and error detection/rectification while neglecting motivation, leadership, and informal communication.",A1.5f30,,,yes
A1.5-21,YES,"Classical School: focuses on production efficiency, accounting model, error detection/rectification, and treating employees like machine parts.",A1.5f30,,,yes
A1.5-22,YES,"Option C: Henri Fayol (1916, General and Industrial Management) is founder of modern management methods; F.W. Taylor (1911) — NOT Fayol — published Principles of Scientific Management (Taylorism).",A1.5f1 A1.5f2 A1.5f11 A1.5f31,,,yes
A1.5-23,YES,"Option A (Classical or Traditional): focuses on efficiency, technology, rules, and error detection/rectification (note: facts do not use the exact phrase 'improves employee concentration' verbatim, only error detection/rectification).",A1.5f30,,,yes
A1.5-24,YES,"Option A (1-C, 2-A, 3-D, 4-B): Classical (production/centralization), Neoclassical (motivation & communication), Systems (external environment interaction), Quantitative (mathematical/statistical models).",A1.5f4 A1.5f24 A1.5f30 A1.5f32,,,yes
A1.5-25,YES,Option C (Statements 1 & 3 correct): Fayol is founder of modern management methods (1916); Taylor (1911) — not Fayol — published Principles of Scientific Management; scientific management is also known as Taylorism.,A1.5f31,,,yes
A1.5-26,YES,"Option B (Theory Y): McGregor's Theory Y (1960) assumes employees seek and accept responsibility, are self-directed, and can solve problems on their own (contrasting with Theory X).",A5.5f5 A5.5f16 A5.5f17 A5.5f26 A5.5f30 A5.5f46,,A5.5,yes
A1.7-28,YES,"Option A (1-B, 2-D, 3-C, 4-A): Wheelen & Hunger's 4 stages — Environmental scanning (SWOT internal/external analysis), Strategy formulation (long-term plans/mission/objectives/policies), Strategy implementation (programs/budgets/procedures), Evaluation & control (comparing actual vs objectives & corrective action).",A1.7f1 A1.7f25,,,yes
A1.7-31,YES,"Facts cover full planning & strategy framework with definitions, stages, numbers, and examples: Wheelen & Hunger 4 stages (A1.7f1/f25), 3 levels (A1.7f2), Vision/Mission/Objectives (A1.7f3/f27), Porter generic & Value Chain (A1.7f8-f11/f28), BCG (A1.7f23), Ansoff (A1.7f22), Grand Strategies (A1.7f26), Kodak case (A1.7f18), banking SWOT case (A1.8f30), and bank management process case (A1.2f8).",A1.2f8 A1.7f1 A1.7f2 A1.7f18 A1.7f22 A1.7f23 A1.7f25 A1.7f26 A1.7f27 A1.8f30,,,n/a
A1.7-32,YES,"Covers all levels (Corporate, Business, Functional), Grand Strategy sub-types (Stability: No change, Pause/proceed with caution, Profit; Growth/Expansion; Retrenchment: Turnaround, Divestment, Liquidation; Combination), Ansoff's 4 growth strategies, and Porter's generic strategies (Walmart/Starbucks/Flux examples).",A1.7f2 A1.7f8 A1.7f9 A1.7f10 A1.7f11 A1.7f16 A1.7f22 A1.7f26,,,n/a
A1.7-33,PARTLY,"Facts define Vision as a broad, aspirational expression of what founders/leaders want to accomplish in the long run (the destination), contrasted with Mission (specific how) and Objectives (measurable goals).",A1.7f3 A1.7f5 A1.7f27,No concrete corporate/banking example of a vision statement (and note common confusion between vision and mission statements as illustrated in OpenStax 9.2).,,n/a
A1.7-34,YES,"Strategy has 3 NCERT dimensions (long-term objectives, course of action, resource allocation). Long-term strategic plans span a year or longer; short-term/operational plans span a year or less (functional level).",A1.7f6 A1.7f7 A1.7f14 A1.7f27,,,n/a
A1.7-35,YES,"Covers Porter's Five Forces (A1.8f3/f10-f14/f18), Generic Strategies (Cost Leadership, Differentiation, Focus, Stuck-in-the-middle; A1.7f8-f11), and Value Chain (5 Primary + 4 Support activities + Margin; A1.7f28).",A1.7f8 A1.7f9 A1.7f10 A1.7f11 A1.7f28 A1.8f3 A1.8f10 A1.8f11 A1.8f12 A1.8f13 A1.8f14 A1.8f18,,,n/a
A1.7-37,YES,"McKinsey 7S Framework (Peters, Waterman, Phillips): internal alignment across 3 Hard S (Strategy, Structure, Systems) and 4 Soft S (Shared Values at center, Skills, Style, Staff); excludes external PESTLE; distinct from GE-McKinsey 9-Cell.",A1.7f29 A1.7f32,,,n/a
A1.7-39,PARTLY,"Facts define Vision as a broad, aspirational expression of long-run destination (vs Mission = how, Objectives = measurable goals) and note it anchors strategic planning.",A1.7f3 A1.7f5 A1.7f27,No concrete corporate/banking example of a vision statement (and note how firms commonly confuse vision vs mission statements).,,n/a
A1.7-41,YES,"Option B: 3 Hard S (Strategy, Structure, Systems) and 4 Soft S (Style, Staff, Skills, Shared Values).",A1.7f29 A1.7f32,,,yes
A1.7-42,YES,"Carpenter & Sanders: process by which a firm manages the formulation and implementation of a strategy. Hambrick & Fredrickson Strategy Diamond (5 elements): Arenas, Vehicles, Differentiators, Staging, Economic Logic.",A1.7f30 A1.7f31,,,n/a
A1.7-54,YES,"Option B: 3 Hard S (Strategy, Structure, Systems) and 4 Soft S (Style, Staff, Skills, Shared Values).",A1.7f29 A1.7f32,,,yes
A1.8-23,YES,"All 6 PESTEL external macro factors covered with definitions, examples, pros/cons, and banking context: P (A1.8f6), E-Econ (A1.8f7), S (A1.8f8), T (A1.8f27/f31), E-Env (A1.8f28/f32), L (A1.8f9/f34 incl. DPDP Act 2023/Rules 2025).",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-25,YES,"All 6 PESTEL external macro factors, pros/cons, traps (strictly external), and banking examples covered.",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-26,YES,"Option B (VRIO framework): strictly internal resource analysis tool (Value, Rarity, Imitability, Organization). PESTEL (external macro), Porter's Five Forces (external industry), and Strategic Group Mapping (external industry competitor clustering, A1.8f29) are all external.",A1.8f1 A1.8f3 A1.8f16 A1.8f18 A1.8f24 A1.8f29,,,yes
A1.8-27,YES,"All 6 PESTLE external macro factors, pros/cons, traps, and banking examples covered.",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-31,YES,"SWOT analysis: internal Strengths & Weaknesses vs external Opportunities & Threats, benefits/limitations (A1.8f20), TOWS Matrix pairing SO/WO/ST/WT (A1.8f25), and worked banking/business SWOT case illustration (A1.8f30).",A1.8f2 A1.8f15 A1.8f20 A1.8f25 A1.8f30,,,yes
A1.8-32,YES,"All 6 PESTEL external macro factors, pros/cons, traps, and banking examples covered.",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-40,YES,"Covers meaning/features of environmental analysis (4 steps: Scanning, Monitoring, Forecasting, Assessing), all 6 PESTEL factors, SWOT + TOWS + worked banking illustration, internal components, pros/cons, and traps.",A1.8f1 A1.8f2 A1.8f4 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f20 A1.8f21 A1.8f25 A1.8f27 A1.8f28 A1.8f30 A1.8f31 A1.8f32 A1.8f33 A1.8f34,,,n/a
A1.8-43,YES,"Covers internal vs external environmental analysis: 4 stages (Scanning, Monitoring, Forecasting, Assessing), ETOP vs SAP, PESTEL (all 6 factors), Five Forces, Strategic Group Mapping, VRIO, SWOT/TOWS + banking case, and internal components.",A1.8f1 A1.8f2 A1.8f3 A1.8f4 A1.8f16 A1.8f21 A1.8f23 A1.8f24 A1.8f25 A1.8f26 A1.8f27 A1.8f28 A1.8f29 A1.8f30 A1.8f31 A1.8f32 A1.8f33 A1.8f34 A1.8f35,,,n/a
A1.8-46,YES,"All 6 PESTEL external macro factors, pros/cons, traps, and banking examples covered.",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f17 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-48,YES,"All 6 PESTLE factors covered with dedicated breakdown facts for P, E (Econ), S, T (A1.8f27/f31), L (A1.8f9/f34), and E (Env/Ecological: A1.8f28/f32) plus banking macro link (A1.8f23) and pros/cons (A1.8f19).",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f19 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,yes
A1.8-52,YES,"Internal environment components (inside and controllable by organization): physical assets/machines, financial resources, human resources (employees & skill sets), organizational structure, culture, and internal processes.",A1.8f3 A1.8f33,,,yes
A1.8-55,YES,"Covers all 6 PESTEL factors with dedicated breakdowns (incl. T and E-Ecological), pros/cons, 4 steps of environmental analysis, and banking macro illustration (A1.8f23).",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f19 A1.8f21 A1.8f23 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,n/a
A1.8-56,YES,"All 6 external macro-environment PESTLE components covered (P, E-Econ, S, T, L, E-Env/Ecological) with dedicated breakdown facts and traps.",A1.8f1 A1.8f5 A1.8f6 A1.8f7 A1.8f8 A1.8f9 A1.8f27 A1.8f28 A1.8f31 A1.8f32 A1.8f34,,,yes
A1.8-60,YES,"Legal factor: data privacy/protection laws (e.g. DPDP Act 2023, DPDP Rules 2025, GDPR) restricting cross-border customer data transfers fall under PESTEL Legal.",A1.8f34,,,yes
A1.8-63,YES,"Option B (feedback loop review for strategic deviations) belongs to Evaluation & Control / administrative control, not environmental scanning.",A1.8f35 A1.7f1 A1.8f4,,,yes
A1.8-65,YES,"Legal factor (changes in compliance requirements): new data protection/consent laws (e.g. DPDP Act 2023) are Legal, not Technological.",A1.8f34,,,yes
A2.1-9,YES,"Classic scholar definitions covered: Koontz & O'Donnell (incl. when and who is to do it), M.E. Hurley, and George R. Terry.",A2.1f1 A2.1f2 A2.1f3 A2.1f4 A2.1f5 A2.1f6 A2.1f9,,,n/a
A2.1-10,YES,Executing the plan is NOT a static planning component (though Implementing the Plan is Step 6 of the IIBF 7-step planning process).,A2.1f10,,,yes
A2.1-12,YES,"Organizational vision definition, characteristics (broad, distinct from mission which specifies products/markets), and Microsoft example covered.",A1.7f3 A1.7f27 A2.6f1 A2.6f12,,,n/a
A2.3-7,YES,"All 5 advantages of planning covered, including coordination of activities, inspiration, adaptability, balanced resource optimization, and execution principles.",A2.3f1 A2.3f2 A2.3f3 A2.3f4 A2.3f5 A2.3f6 A2.3f7 A2.3f8,,,yes
A2.4-10,YES,"Disadvantages covered: lack of trustworthy data, forestalls activity/adaptability, lack of concern, hinders innovativeness, rivalries/bias, and periodic-review mitigation.",A2.4f1 A2.4f2 A2.4f3 A2.4f4 A2.4f5 A2.4f6 A2.4f7 A2.4f8 A2.4f9 A2.4f10 A2.4f11,,,n/a
A2.4-12,YES,Always results in trustworthy data is NOT an advantage of planning; planning does not guarantee reliable/accurate data.,A2.4f10,,,yes
A2.4-16,YES,Planning forestalls activity is a disadvantage (not an advantage) of planning.,A2.4f11,,,yes
A2.4-17,YES,"Death by plan refers to Forestalls Activity (over-planning delaying execution), distinct from Forestalls Adaptability, Lack of Concern, and Hinders Innovativeness.",A2.4f11,,,yes
A2.5-17,YES,Correct 5-step MBO sequence: Establish org goals -> Communicate goals to employees -> Encourage employee participation -> Monitor progress -> Evaluate and reward.,A2.5f14,,,yes
A2.5-20,YES,Option C sequence covered verbatim: Establish org goals -> Communicate goals -> Encourage participation -> Monitor progress -> Evaluate and reward progress.,A2.5f14,,,yes
A2.5-21,YES,"SMART covered with all 3 variants including Specific, Measurable, Achievable, Realistic, Timely and Doran (1981) original.",A2.5f8 A2.5f15,,,yes
A2.5-24,YES,"MBO definition, joint goal setting, 5-step sequence, SMART variants, worked cascading case, and short-term quantitative focus limitation all covered.",A2.5f1 A2.5f2 A2.5f3 A2.5f5 A2.5f7 A2.5f10 A2.5f11 A2.5f13 A2.5f14 A2.5f15 A2.5f16,,,yes
A2.5-25,YES,"MBO (mis-captioned mdo) concept, 5-step sequence, SMART variants, advantages, limitations, and worked cascading example covered.",A2.5f1 A2.5f2 A2.5f3 A2.5f5 A2.5f13 A2.5f14 A2.5f15 A2.5f16,,,n/a
A2.6-3,YES,Executing the plan is NOT a static component of planning (versus Step 6 of the planning process).,A2.6f13 A2.1f10,,,yes
A2.6-4,YES,"Key plan components covered: objectives, forecasting, strategies, policies, procedures, rules, programmes, budgets, time schedules, core values, SWOT, and banking example.",A2.6f1 A2.6f2 A2.6f3 A2.6f4 A2.6f5 A2.6f6 A2.6f7 A2.6f8 A2.6f9 A2.6f10 A2.6f11 A2.6f13,,,n/a
A2.6-7,YES,"All 6 listed components covered (objectives, forecasting, policies, procedures, programmes, budgets).",A2.6f1 A2.6f5 A2.6f6 A2.6f7 A2.6f10 A2.6f11 A2.6f13 A2.1f5,,,yes
A2.7-4,YES,"Contingency planning definition, triggers, activation thresholds, ownership, testing/review, and cost/never-implemented limitation covered.",A2.7f1 A2.7f2 A2.7f3 A2.7f4 A2.7f5 A2.7f6 A2.7f7 A2.7f8,,,n/a
A2.7-5,YES,"Contingency planning elements (triggers, protocols, resource allocation, review cadence) and cost-benefit limitation covered.",A2.7f1 A2.7f2 A2.7f3 A2.7f4 A2.7f8,,,n/a
A2.7-6,YES,"Plan B mechanics (triggers, activation authority, drills) and cost/limitation exceptions covered.",A2.7f1 A2.7f2 A2.7f3 A2.7f8,,,n/a
A2.8-9,PARTLY,"Forecasting qualitative/quantitative methods, SMA/WMA/EMA, and horizons covered; MAE/RMSE/MAPE/sMAPE are only named without formulas.",A2.8f2 A2.8f3 A2.8f4 A2.8f5 A2.8f6 A2.8f20 A2.8f21 A2.8f22,"Missing explicit formulas for forecast accuracy/error metrics (MAE, RMSE, MAPE, sMAPE) and a worked SMA numerical example.",,n/a
A2.8-10,YES,"Decision-making process, group advantages/disadvantages, groupthink, devil's advocate, dialectical inquiry, and evaluation criteria covered.",A2.8f1 A2.8f7 A2.8f8 A2.8f9 A2.8f10 A2.8f11 A2.8f12 A2.8f13 A2.8f14 A2.8f15 A2.8f16 A2.8f17 A2.8f18 A2.8f19 A2.8f23 A2.8f24,,,n/a
A2.8-11,YES,SMA formula = sum of last n actual values divided by n (A2.8f20). Verified check: (120+140+160)/3 = 140.0; weighted check 120*(1/3)+140*(1/3)+160*(1/3) = 140.0.,A2.8f3 A2.8f20,,,yes
A2.8-12,YES,"Decision-making steps, group advantages/disadvantages, brainstorming/time-cost trade-off, and alternative-evaluation criteria covered.",A2.8f1 A2.8f15 A2.8f16 A2.8f18 A2.8f19 A2.8f23 A2.8f24,,,n/a
A2.8-13,YES,"All of the above: cost/profitability/BEP, strengths and weaknesses, and timing are evaluation criteria for alternatives.",A2.8f24,,,yes
A2.8-14,YES,Short-term forecasting horizon is 0 to 1 year under the Indian/IIBF textbook convention (distinct from <3 months ops convention).,A2.8f21 A2.8f6,,,yes
A2.8-16,YES,"Advantages and disadvantages of group decision-making (thorough evaluation, diverse views, commitment/team spirit vs time/cost, conflict, groupthink) covered.",A2.8f23,,,n/a
A3.1-6,YES,"Organizing fundamentals, departmentation, delegation vs decentralization (authority, responsibility, accountability), and worked case covered.",A3.1f1 A3.1f2 A3.1f3 A3.1f4 A3.1f5 A3.1f6 A3.1f7 A3.1f8 A3.1f9 A3.1f10 A3.4f1 A3.4f13 A3.10f12 A3.10f13,,,n/a
A3.1-7,YES,"Organizing concepts, delegation/decentralization elements, and worked application linking principles and structure covered.",A3.1f1 A3.1f2 A3.1f3 A3.1f5 A3.1f8 A3.1f9 A3.1f10 A3.10f12 A3.10f13,,,n/a
A3.1-8,YES,"Organizational structures covered under A3.7 facts: functional, divisional, matrix, networked team, virtual/boundaryless, formalization, and centralization.",A3.7f1 A3.7f2 A3.7f3 A3.7f4 A3.7f5 A3.7f6 A3.7f7 A3.7f8 A3.7f9 A3.7f10 A3.7f11 A3.7f12 A3.7f13 A3.7f14 A3.7f15,,A3.7,n/a
A3.1-11,PARTLY,"Organizing principles, departmentation, and delegation/decentralization covered, but no fact lists the 4 sequential stages of the organising process.",A3.1f1 A3.1f2 A3.1f3 A3.1f5 A3.1f10 A3.4f1 A3.10f12 A3.10f13,Missing explicit 4 sequential stages of the organising process (A3.3 has zero A3.3f* facts across facts_1-facts_4).,,n/a
A3.4-1,PARTLY,"Departmentation bases, suitability, efficiency formula, and delegation covered, but the 4 sequential stages of the organising process are absent.",A3.4f1 A3.4f2 A3.4f3 A3.4f4 A3.4f5 A3.4f6 A3.4f7 A3.4f8 A3.4f9 A3.4f10 A3.4f11 A3.4f13 A3.1f10,"Missing explicit 4 sequential stages of the organising process (A3.3: identification & division of work, departmentalisation, assignment of duties, establishing reporting relationships).",,n/a
A3.4-3,YES,Time_new = Time_old / (1 + efficiency_gain) = 6 / 1.25 = 4.8 hrs (4h 48m). Check: 48/6 = 8 emp/hr; 8*1.25 = 10 emp/hr; 48/10 = 4.8 hrs.,A3.4f12,,,n/a
A3.5-5,YES,"Principles of organizing covered: work specialization, unity of command, scalar chain, Fayol's gang plank exception, and span of control determinants.",A3.5f1 A3.5f2 A3.5f3 A3.5f4 A3.5f5 A3.5f6 A3.5f7 A3.5f8 A3.5f9 A3.5f10 A3.5f11 A3.5f12 A3.5f13 A3.5f14 A3.5f15,,,n/a
A3.6-18,YES,"Types of organizations covered: formal/informal, functional, divisional, matrix, networked team, virtual/boundaryless, and selection conditions.",A3.6f1 A3.6f2 A3.6f10 A3.6f11 A3.6f12 A3.6f13 A3.6f14 A3.6f15 A3.7f1 A3.7f5 A3.7f6 A3.7f7 A3.7f8 A3.7f10 A3.7f12 A3.7f14,,,n/a
A3.6-19,YES,"Formal organization definition, merits, limitations (incl. ignoring psychological/social needs), and informal compensation covered.",A3.6f1 A3.6f2 A3.6f3 A3.6f4 A3.6f5 A3.6f16 A3.6f17 A3.6f18,,,n/a
A3.6-20,YES,"Formal vs informal comparison table (meaning, origin, authority, behavior, communication flow, nature, leadership) and leveraging guidance covered.",A3.6f1 A3.6f2 A3.6f3 A3.6f4 A3.6f5 A3.6f6 A3.6f7 A3.6f8 A3.6f9 A3.6f16 A3.6f17 A3.6f18,,,n/a
A3.6-21,YES,"Informal and formal organization comparison dimensions and managerial best practice (recognize and leverage, cannot abolish) covered.",A3.6f1 A3.6f2 A3.6f6 A3.6f7 A3.6f8 A3.6f9 A3.6f16 A3.6f17 A3.6f18,,,n/a
A3.6-22,YES,"Formal organization features, advantages, and limitations (incl. ignoring psychological/social needs) covered.",A3.6f1 A3.6f3 A3.6f4 A3.6f5 A3.6f16 A3.6f17 A3.6f18,,,n/a
A3.6-24,YES,Disadvantage of formal organization: does not give emphasis to psychological and social needs of employees.,A3.6f16,,,yes
```
