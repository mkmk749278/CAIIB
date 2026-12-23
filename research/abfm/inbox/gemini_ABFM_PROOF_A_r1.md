# ABFM Module A Proofing Report (`ABFM_PROOF_A` — Round 1)

## 1. Executive Summary

- **Total Module A questions examined:** 273 (all rows in `bank_v1.csv` with `syllabus_id` starting with `A`)
- **Verdict breakdown:**
  - **YES:** 241 (88.3%) — fully answered by `facts_v1.csv`
  - **PARTLY:** 23 (8.4%) — partially covered; specific missing examiner points documented and added in Table 2
  - **NO:** 8 (2.9%) — core tested concept absent from `facts_v1.csv`; added with verified quotes in Table 2
  - **GARBLED:** 1 (0.4%) — `A1.2-3` ("Situation 3 and 4") is a stripped fragment with no scenario stem or topic
- **Printed answers audited:** 76 rows carried a `printed_answers` value:
  - **Verified correct (`YES`):** 59
  - **Wrong (`NO`):** 0 (0 printed answers found factually or mathematically wrong; both numerical sums — `A4.9-4` = 30 employees and `A4.12-11` = Rs 54 — verified two ways)
  - **Unverifiable (`UNVERIFIABLE`):** 17 (bare option letters/pairings like `C` or `1-C, 2-A, 3-D, 4-B` where the recall omitted option text)
- **Misclassified questions (`right_id` populated):** 35 questions were tagged under the wrong `syllabus_id` (including 10 non-Module-A questions parked under `A1.1` and `A3.6` — e.g., Mezzanine Financing `D1.11`, Market/Cost Valuation Approaches `C1.4`/`C1.2`, Preference Share Redemption `B1.3`, Black-Scholes `D1.7`, RADR `B5.9`, Hurdle Rate `B3.9`, Startup India Fund `D2.10`, EV/EBITDA `C3.3`, and SEBI AIF Categories `D3.4` — plus cross-subtopic swaps within Module A).
- **Weakest sub-topics (most `NO` + `PARTLY` gaps):**
  1. **`A1.7` (Introduction to Strategic Management):** 6 gaps (2 `NO` on Business Models — Time, Multi-component Systems, Advertisement, Efficiency — and 4 `PARTLY` on Corporate Grand Strategies, Kodak disruption case, and misclassified PESTLE advantages).
  2. **`A4.12` (Performance Appraisal):** 5 gaps (2 `NO` on Factor Comparison Method wage calculation and Forced Choice / 720-Degree / Pen Portrait methods; 3 `PARTLY` on BARS pros/cons/job-specificity and Psychological Appraisal).
  3. **`A1.8` (Business Environment Analysis):** 5 gaps (1 `NO` on the 4 steps of Environmental Analysis — Scanning, Monitoring, Forecasting, Assessing; 4 `PARTLY` on PESTLE advantages, SWOT pros/cons, and banking macro/digital statement recall).
  4. **`A2.8` (Forecasting & Decision Making):** 3 `NO` gaps (Principle of Identity definition and Rational Decision-Making Process steps).
  5. **`A1.5` (Management Thoughts & Approaches):** 3 `PARTLY` gaps (Quantitative/Management Science School detail and contemporary approaches).
  6. **`A4.7` (Recruitment):** 3 `PARTLY` gaps (Retained recruiting and full IIBF recruitment-type taxonomy).
  7. **`A5.6` (Communication):** 2 `PARTLY` gaps (5 levels of communication — Intrapersonal through Mass — and Mass Communication features).
  8. **`A6.8` (Control Techniques):** 1 `PARTLY` gap (8 main elements/principles of TQM).
- **New verified facts added in Table 2 (Part 2):** 19 rows covering every `PARTLY` and `NO` gap with verbatim quotes from opened sources.

---

## 2. Table 1 — Question-by-Question Audit (Part 1: Rows 1–140 of 273)

```
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
A1.1-1,YES,F.W. Taylor defined management as the art of knowing what you want to do and seeing that it is done in the best and cheapest way.,A1.1f1,,,YES
A1.1-2,PARTLY,"Quantitative/Management Science school applies mathematical models, linear programming, and operations research to decision-making.",A1.5f5,"Dedicated fact on Quantitative School covering WWII origin, three branches (Management Science/OR, Operations Management, MIS), core tools (LP, queuing, simulation), and limitation (ignores human/behavioral variables).",A1.5,
A1.1-3,YES,"Mezzanine financing is subordinated (unsecured or second-lien) debt paired with an equity kicker (warrants or conversion rights), bridging senior debt and equity.",D1.11f1; D1.11f2; D1.11f3; D1.11f4,,D1.11,
A1.1-4,YES,"Market (Direct Comparison/Relative) approach values a firm using comparable listed company trading multiples (P/E, P/B, EV/EBITDA) or precedent M&A transaction multiples.",C1.1f1; C1.4f1; C1.4f2; C1.4f3; C1.4f4,,C1.4,
A1.1-5,YES,Cost/Asset (Adjusted Book Value) approach values a firm by restating balance sheet assets and liabilities to fair/replacement or liquidation value and subtracting liabilities.,C1.1f1; C1.2f1; C1.2f6,,C1.2,
A1.1-6,YES,"Under Section 55 of the Companies Act, 2013, a company cannot issue irredeemable preference shares; maximum redemption period is 20 years (30 years for infrastructure projects).",B1.3f2; B1.3f4,,B1.3,
A1.1-7,YES,"Black-Scholes option-pricing model values warrants, convertibles, and real options using six drivers: share price, strike price, volatility, time to expiry, risk-free rate, and dividends.",D1.7f3; C4.1f7; C4.9f1,,D1.7,
A1.1-8,YES,"Risk-Adjusted Discount Rate (RADR) adds a risk premium to the risk-free rate (k = Rf + Risk Premium, or via CAPM) to discount risky project cash flows.",B5.9f2; B4.8f8,,B5.9,
A1.1-9,PARTLY,"In capital budgeting, a project is accepted when IRR exceeds WACC (the required cut-off rate).",B3.9f4,"Explicit definition of 'hurdle rate' as the minimum acceptable rate of return (cut-off rate, typically WACC or risk-adjusted cost of capital) required to approve a capital project.",B3.9,
A1.1-10,YES,"Fund of Funds for Startups (FFS 1.0 Rs 10,000 cr & FFS 2.0 via SIDBI investing in SEBI-registered AIFs) and Startup India Seed Fund Scheme (SISFS Rs 945 cr via incubators).",D2.10f1; D2.10f3,,D2.10,
A1.1-11,YES,EV/EBITDA multiple and Enterprise Value (Market Cap + Debt + Preferred + Minority Interest - Cash); capital-structure and depreciation-policy neutral.,C3.3f1; C3.3f2; C3.3f3; C3.3f4,,C3.3,
A1.1-12,YES,"Management is a dynamic and goal-oriented function that adapts products, processes, and people to changing external conditions.",A1.1f4; A1.4f5,,,YES
A1.2-1,YES,"Management process links planning, organizing, staffing, directing, and controlling as an ongoing multidimensional cycle bound by coordination.",A1.1f1; A1.2f1; A1.2f3; A1.2f4; A1.2f6; A1.3f6,,,
A1.2-2,YES,"Management process links planning, organizing, staffing, directing, and controlling as an ongoing multidimensional cycle bound by coordination.",A1.1f1; A1.2f1; A1.2f3; A1.2f4; A1.2f6; A1.3f6,,,
A1.2-3,GARBLED,,,"Unanswerable stripped fragment ('Situation 3 and 4') with no scenario text, question stem, or identifiable topic.",,
A1.3-1,YES,"Core management functions: Planning (setting goals/plans), Organizing (structuring resources), Staffing (right people for right job), Directing (leading/motivating), Controlling (standards vs actuals).",A1.2f1; A1.3f6; A1.3f7; A1.3f8,,,UNVERIFIABLE
A1.5-1,YES,"Classical School comprises Taylor's Scientific Management (shop-floor efficiency), Fayol's Administrative Theory (14 principles), and Weber's Ideal Bureaucracy (rational-legal authority).",A1.5f1; A1.5f2; A1.5f6; A1.5f8; A1.5f12; A1.5f20; A1.5f21,,,
A1.5-2,YES,Systems Theory views an organization as an open system of interrelated subsystems interacting with its external environment (inputs -> transformation -> outputs -> feedback).,A1.5f4; A1.5f15; A1.5f23,,,
A1.5-3,PARTLY,"Covers Classical (Taylor, Fayol, Weber), Neoclassical/Human Relations (Mayo Hawthorne), Systems, and Contingency schools.",A1.5f1; A1.5f2; A1.5f3; A1.5f4; A1.5f5,"Dedicated fact on Quantitative/Management Science School (branches, tools, limits) and Contemporary approaches (TQM, Learning Organization).",,
A1.5-4,YES,"Proponents and features: Taylor (Scientific Management), Fayol (14 Principles), Weber (Bureaucracy), Mayo (Hawthorne/Human Relations), Follett (conflict integration), Barnard (Zone of Indifference), Gulick (4Ps), Simon (proverbs).",A1.5f1; A1.5f2; A1.5f3; A1.5f4; A1.5f5; A1.5f6; A1.5f12; A1.5f13; A1.5f17; A1.5f18; A1.5f22; A1.5f23,,,
A1.5-5,PARTLY,Covers Systems Approach (open vs closed systems) and Contingency/Situational Approach (no one best way).,A1.5f4; A1.5f5; A1.5f16,"Missing other standard contemporary approaches tested in ABFM: Quantitative/Management Science School detail, Total Quality Management (TQM), and Learning Organization (Peter Senge).",,
A1.5-6,YES,"Classical (efficiency/principles/bureaucracy), Neoclassical (human relations/informal groups), System (open interrelated subsystems), Quantitative (mathematical/OR models).",A1.5f1; A1.5f3; A1.5f4; A1.5f5,,,UNVERIFIABLE
A1.5-7,YES,"Matches major management theories with proponents and features across Classical, Neoclassical, Systems, and Contingency schools.",A1.5f1; A1.5f2; A1.5f3; A1.5f4; A1.5f5; A1.5f6; A1.5f12; A1.5f13,,,
A1.5-8,YES,"Classical School model includes Scientific Management (Taylor), Administrative Theory (Fayol's 14 principles), and Bureaucracy (Weber's rational-legal authority).",A1.5f1; A1.5f2; A1.5f6; A1.5f8; A1.5f12; A1.5f20; A1.5f21,,,
A1.5-9,PARTLY,"Quantitative/Management Science school applies mathematical models, linear programming, and operations research to decision-making.",A1.5f5,"Dedicated fact on Quantitative School covering WWII origin, three branches (Management Science/OR, Operations Management, MIS), core tools, and behavioral limitation.",,
A1.7-1,YES,"Three strategy levels: Corporate (whole company portfolio: growth/stability/retrenchment), Business (SBU competition: cost leadership/differentiation/focus), Functional (departmental execution).",A1.7f2; A1.7f6; A1.7f7,,,
A1.7-2,PARTLY,"Covers Porter's business-level generic strategies (cost leadership, differentiation, focus) and names corporate growth/stability/retrenchment.",A1.7f2; A1.7f8; A1.7f9; A1.7f10; A1.7f11,"Detailed definitions of corporate grand strategies (Stability, Growth/Expansion via concentration/integration/diversification, Retrenchment/Turnaround/Divestment, and Combination).",,
A1.7-3,YES,"Four sequential elements of strategic management (Wheelen & Hunger): Environmental Scanning, Strategy Formulation, Strategy Implementation, and Strategy Evaluation & Control.",A1.7f1; A1.7f4,,,
A1.7-4,NO,,,"Business model types (Time Model, Multi-component Systems Model, Advertisement Model, Efficiency Model, Customer Solutions, Profit Pyramid, Switchboard, etc.) are completely absent from facts_v1.csv.",,UNVERIFIABLE
A1.7-5,YES,"PESTLE stands for Political, Economic, Sociocultural, Technological, Legal, and Environmental factors.",A1.8f1; A1.8f17,,A1.8,
A1.7-6,YES,"Business-level strategy defines how a single SBU competes in its industry via Porter's cost leadership, differentiation, or focus strategies.",A1.7f2; A1.7f6; A1.7f8; A1.7f9; A1.7f10; A1.7f11,,,
A1.7-7,YES,"Corporate, business, and functional strategy definitions are correct; PESTLE is strictly an external macro-environment tool and NOT used for internal labor/machine auditing, so Statements 1 and 2 only are correct.",A1.7f2; A1.8f1,,,YES
A1.7-8,YES,"Four strategic management elements: Environmental Scanning (internal/external analysis), Strategy Formulation (long-range plans), Strategy Implementation (execution via programs/budgets/procedures), Strategy Evaluation & Control (monitoring actual vs desired).",A1.7f1,,,UNVERIFIABLE
A1.7-9,YES,"Corporate Strategy (whole company direction/portfolio), Business Strategy (SBU competitive positioning), Functional Strategy (departmental operational execution).",A1.7f2; A1.7f6; A1.7f7,,,UNVERIFIABLE
A1.7-10,YES,"Internal analysis tools include VRIO, Value Chain, Core Competencies, and GAP analysis; external/non-internal tools include PESTLE, Porter's Five Forces, Sensitivity analysis, and Strategy Evaluation.",A1.8f3; A1.8f16,,A1.8,
A1.7-11,YES,"PESTLE analyzes six external macro-environment factors: Political, Economic, Sociocultural, Technological, Legal, and Environmental.",A1.8f1; A1.8f6; A1.8f7; A1.8f8; A1.8f9; A1.8f17,,A1.8,
A1.7-12,YES,Corporate strategy is prepared at the level of the whole company (top management).,A1.7f2,,,YES
A1.7-13,YES,"Strategic management covers the 4-step cycle (scanning, formulation, implementation, evaluation), 3 levels, vision/mission, objectives, and competitive advantage.",A1.7f1; A1.7f2; A1.7f3; A1.7f4; A1.7f5; A1.7f13; A1.7f14,,,
A1.7-14,PARTLY,PESTLE systematically analyzes six uncontrollable external macro-environment forces affecting all firms.,A1.8f1; A1.8f5,"Explicit advantages of PESTLE analysis (cost-effective structured macro-scanning, early warning of threats/opportunities, encourages strategic foresight, supports market-entry and long-term planning).",A1.8,
A1.7-15,YES,"Sensitivity analysis is not an internal environment analysis tool (internal tools are VRIO, Value Chain, Core Competencies, GAP analysis).",A1.8f3,,A1.8,YES
A1.7-16,YES,"Four basic elements of strategic management are Environmental Scanning, Strategy Formulation (2nd element), Strategy Implementation, and Strategy Evaluation & Control.",A1.7f1,,,YES
A1.7-17,YES,"Four elements of strategic management: Environmental Scanning, Strategy Formulation, Strategy Implementation, and Strategy Evaluation & Control.",A1.7f1,,,
A1.7-18,YES,SWOT evaluates internal Strengths and Weaknesses alongside external Opportunities and Threats.,A1.7f15; A1.8f2; A1.8f15,,A1.8,
A1.7-19,YES,(b) Vision statement — describes broadly where an organization is going and what it aims to become.,A1.7f3,,,YES
A1.7-20,YES,Vision statement is a broad forward-looking statement of why the business exists and where it is going.,A1.7f3,,,
A1.7-21,YES,Vision statement articulates the broad future direction and purpose of the organization.,A1.7f3,,,
A1.7-22,YES,"Vision statement states broad future direction/purpose, whereas mission statement specifies how the vision is fulfilled (products/markets).",A1.7f3,,,
A1.7-23,YES,Vision statement describes broad organizational purpose and long-term desired future state.,A1.7f3,,,
A1.7-24,NO,,,"Definition of Business Model (how a firm creates, delivers, and captures value/revenue) and standard business model types are absent from facts_v1.csv.",,
A1.7-25,PARTLY,Corporate strategy is formulated for the whole company (growth/stability/retrenchment) and uses portfolio tools like BCG Matrix.,A1.7f2; A1.7f12,"Detailed corporate grand strategies: Stability, Growth/Expansion (concentration, vertical/horizontal integration, diversification), Retrenchment (turnaround, divestment, liquidation), and Combination.",,
A1.7-26,YES,Strategic Management covers long-term managerial decisions and actions determining a firm's long-run performance.,A1.7f1; A1.7f14,,,YES
A1.7-27,PARTLY,Technological disruption and continuous environmental scanning are covered generally.,A1.6f4; A1.7f1,Specific strategic lesson from the Kodak case (failure to adapt core film business model to disruptive digital photography despite inventing the digital camera; strategic myopia/incumbent inertia).,,UNVERIFIABLE
A1.8-1,YES,"Internal environmental analysis examines controllable Strengths and Weaknesses using VRIO, Value Chain, Core Competencies, and GAP analysis.",A1.8f2; A1.8f3; A1.8f4; A1.8f16,,,
A1.8-2,PARTLY,PESTLE scans six external macro forces beyond firm control.,A1.8f1; A1.8f5,"Explicit advantages of PESTLE analysis (early threat/opportunity detection, structured low-cost macro framework, fosters long-term strategic thinking, aids market entry decisions).",,
A1.8-3,YES,"PESTLE = Political, Economic, Sociocultural, Technological, Legal, Environmental; applies to external macro forces like taxation, interest rates, demographics, IP laws.",A1.8f1; A1.8f6; A1.8f7; A1.8f8; A1.8f9; A1.8f17,,,
A1.8-4,YES,"Porter's Five Forces analyzes industry profitability via Industry Rivalry, Threat of New Entrants, Threat of Substitutes, Supplier Power, and Buyer Power.",A1.8f3; A1.8f10; A1.8f11; A1.8f12; A1.8f13; A1.8f14; A1.8f18,,,
A1.8-5,PARTLY,"SWOT = Strengths, Weaknesses (internal), Opportunities, Threats (external); limitation noted is analyst blind spots.",A1.8f2; A1.8f15,"Full list of SWOT benefits (simple, low-cost, integrates internal & external views) and disadvantages (subjective, static snapshot, no prioritization/weighting of factors, does not generate concrete action steps).",,
A1.8-6,YES,"Elements of environmental analysis cover internal scanning (SWOT S/W, VRIO) and external macro (PESTEL) and micro/industry (Porter's Five Forces) layers.",A1.8f1; A1.8f2; A1.8f3; A1.8f4; A1.8f5,,,
A1.8-7,YES,"PESTLE analyzes six external macro-environment dimensions: Political, Economic, Sociocultural, Technological, Legal, and Environmental.",A1.8f1; A1.8f5; A1.8f6; A1.8f7; A1.8f8; A1.8f9; A1.8f17,,,
A1.8-8,YES,SWOT maps internal Strengths and Weaknesses against external Opportunities and Threats to guide strategy.,A1.7f15; A1.8f2; A1.8f15,,,
A1.8-9,YES,Environmental scanning is the systematic and intentional analysis of both internal state and external competitive environment (first element of strategic management).,A1.7f1; A1.8f4,,,
A1.8-10,YES,"PESTEL Analysis — drug pricing rules (Political/Legal), consumer shift to herbal products (Sociocultural), and inflation (Economic) are external macro-environment factors.",A1.8f1; A1.8f6; A1.8f7; A1.8f8,,,YES
A1.8-11,YES,Proprietary AI algorithm = internal Strength; scarce talent = internal Weakness; quantum obsolescence risk = external Threat; new quantum product potential = external Opportunity.,A1.8f2; A1.8f15,,,YES
A1.8-12,YES,'Transformally' is the incorrect option; 'T' in PESTLE stands for Technological.,A1.8f1,,,YES
A1.8-13,YES,(b) Environmental — the second 'E' in PESTLE stands for Environmental (first 'E' is Economic).,A1.8f1; A1.8f17,,,YES
A1.8-14,YES,"(c) Strengths, Weaknesses, Opportunities, Threats.",A1.8f2,,,YES
A1.8-15,YES,"Six PESTLE factors: Political, Economic, Sociocultural, Technological, Legal, and Environmental.",A1.8f1; A1.8f6; A1.8f7; A1.8f8; A1.8f9; A1.8f17,,,
A1.8-16,PARTLY,PESTEL scans uncontrollable external macro forces affecting all businesses.,A1.8f1; A1.8f5,"Explicit advantages of PESTEL analysis (early identification of macro threats/opportunities, structured low-cost scan, strategic foresight).",,
A1.8-17,YES,"Internal environment analysis tools include VRIO, Value Chain, Core Competencies, and GAP analysis (not PESTLE or Sensitivity analysis).",A1.8f3; A1.8f16,,,
A1.8-18,NO,,,"The four sequential steps of Environmental Analysis — Scanning, Monitoring, Forecasting, and Assessing — are missing from facts_v1.csv.",,
A1.8-19,YES,"PESTEL analyzes Political, Economic, Sociocultural, Technological, Environmental, and Legal macro-environment factors.",A1.8f1; A1.8f5; A1.8f6; A1.8f7; A1.8f8; A1.8f9; A1.8f17,,,
A1.8-20,PARTLY,"Macro-economic environment, industry rivalry/competitors, and technological disruption are covered generally.",A1.6f4; A1.8f5; A1.8f7; A1.8f10,"Specific statement text on banking macro credit risk and digital transformation is missing from the recall, and banking-specific digital transformation / macro credit risk links are not explicitly detailed in A1.8 facts.",,UNVERIFIABLE
A2.1-1,YES,"Planning is the primary, pervasive, futuristic mental exercise of setting goals and deciding in advance how to achieve them across strategic, tactical, and operational levels.",A2.1f1; A2.1f2; A2.1f3; A2.1f4; A2.1f5; A2.1f6; A2.2f1,,,
A2.1-2,YES,"Planning establishes long-term strategic, medium-term tactical, and short-term operational goals and aligns with strategic management (scanning, formulation, implementation, control).",A2.1f1; A2.1f7; A1.7f1; A1.7f2; A1.7f14,,,
A2.1-3,YES,"Planning is the primary management function establishing objectives and specifying courses of action; it precedes organizing, staffing, directing, and controlling.",A2.1f1; A2.1f2; A2.1f3; A2.1f4,,,
A2.1-4,YES,"Planning lays the foundation (objectives, premises, action plans) and Step 6 (implementing the plan) activates organizing, staffing, and resource allocation.",A2.1f1; A2.1f3; A2.2f7,,,
A2.1-5,YES,"Planning provides direction, reduces uncertainty risks, minimizes overlapping/wasteful activities, promotes innovation, facilitates decision-making, and sets control standards.",A2.3f1; A2.3f2; A2.3f3; A2.3f4; A2.3f5; A2.3f6; A2.3f7,,A2.4,
A2.1-6,PARTLY,"All managers involved in planning must agree on and share uniform premises to avoid confusion and overlapping activities; without information-sharing protocols, execution is delayed.",A2.2f3; A2.3f4,Explicit point on cross-functional planning teams requiring formal information-sharing protocols to prevent coordination bottlenecks and delayed execution.,,YES
A2.4-1,YES,"Advantages of planning: provides direction, reduces uncertainty risks, reduces overlapping/wasteful activities, promotes innovation, facilitates decision-making, and establishes control standards.",A2.3f1; A2.3f2; A2.3f3; A2.3f4; A2.3f5; A2.3f6; A2.3f7,,,
A2.4-2,YES,'Death by plan' is a limitation of planning where over-planning and excessive rigidity consume so much time that execution and initiative are killed.,A2.4f1; A2.4f6,,,
A2.4-3,YES,'Death by plan' refers to over-planning/excessive rigidity that leaves too little time for execution and stifles managerial initiative.,A2.4f1; A2.4f6,,,
A2.4-4,YES,"Disadvantages/limitations of planning: rigidity, fails in dynamic environments, reduces creativity, huge costs, time-consuming ('death by plan'), false sense of security, and inability to eliminate uncertainty.",A2.4f1; A2.4f2; A2.4f3; A2.4f4; A2.4f5; A2.4f6; A2.4f7; A2.4f8,,,
A2.4-5,YES,Planning reduces risk of uncertainty but does NOT eliminate all uncertainty or guarantee success in dynamic environments.,A2.3f1; A2.3f3; A2.4f7,,,
A2.4-6,YES,"Planning provides direction, reduces risk of uncertainty, eliminates wasteful overlap, fosters innovation, supports rational decisions, and sets standards for controlling.",A2.3f1; A2.3f2; A2.3f3; A2.3f4; A2.3f5; A2.3f6; A2.3f7,,,
A2.4-7,YES,"(d) All the above — planning tackles/reduces uncertainty, discards wasteful activities, and promotes innovative ideas.",A2.3f1; A2.3f3; A2.3f4; A2.3f5,,,YES
A2.4-8,YES,"Uses/advantages of planning: direction, risk reduction, minimizing waste, promoting innovation, rational decision-making, and providing control standards.",A2.3f1; A2.3f2; A2.3f3; A2.3f4; A2.3f5; A2.3f6; A2.3f7,,,
A2.4-9,YES,"d) Completely eliminates risks and uncertainties from business operations is NOT an advantage — planning only reduces uncertainty risks, it cannot eliminate them.",A2.3f1; A2.3f3; A2.4f8,,,YES
A2.5-1,YES,"Introduced by Peter F. Drucker (1954), MBO's objective is participative goal planning where superiors and subordinates jointly set clear, measurable goals and review performance against them.",A2.5f1; A2.5f2; A2.5f3,,,YES
A2.5-2,YES,"MBO (Peter Drucker, 1954) integrates goal specificity, participation, explicit time period, and performance feedback across a 5-step cycle using SMART goals and KRAs.",A2.5f1; A2.5f2; A2.5f3; A2.5f4; A2.5f5; A2.5f8; A2.5f12,,,
A2.5-3,YES,"Planning does not eliminate all uncertainty or guarantee success in dynamic environments; its real advantages are direction, risk reduction, waste minimization, innovation, decision aid, and control standards.",A2.3f1; A2.3f3; A2.4f7,,A2.4,
A2.5-4,YES,Peter F. Drucker introduced and popularized Management by Objectives (MBO) in The Practice of Management (1954).,A2.5f1; A2.5f2,,,YES
A2.5-5,YES,"MBO case principles: joint superior-subordinate goal setting in KRAs, action planning, periodic 3/6/12-month reviews, final evaluation/rewards, plus limits like status gap and top-down lock-in.",A2.5f1; A2.5f3; A2.5f4; A2.5f5; A2.5f6; A2.5f7; A2.5f10; A2.5f11,,,
A2.5-6,YES,"Five-step MBO sequence: (1) Set/review organizational objectives, (2) Jointly set departmental/employee objectives, (3) Develop action plans / monitor progress, (4) Periodic performance review / evaluation, (5) Final appraisal, feedback & reward.",A2.5f1; A2.5f5; A2.5f12,,,UNVERIFIABLE
A2.5-7,YES,Vision is a broad aspirational picture/image of an organization's future direction and what it intends to become.,A2.6f1; A1.7f3,,A2.6,YES
A2.5-8,YES,(b) Management by Objectives — process where organizational goals are jointly defined and conveyed to members to achieve each objective.,A2.5f1; A2.5f2; A2.5f12,,,YES
A2.5-9,YES,"MBO is used as a participative planning, decentralization, accountability, and performance-control system linking organizational goals to individual KRAs.",A2.5f1; A2.5f3; A2.5f4; A2.5f9,,,
A2.5-10,YES,"Peter F. Drucker (1954, The Practice of Management).",A2.5f1; A2.5f2,,,
A2.5-11,YES,"SMART stands for Specific, Measurable, Achievable, Relevant, and Time-bound (popularized by George T. Doran).",A2.5f8,,,
A2.5-12,YES,"MBO aligns individual managerial position objectives (KRAs) with organizational goals through participative goal setting, action plans, periodic reviews, and performance feedback.",A2.5f1; A2.5f3; A2.5f4; A2.5f5,,,
A2.5-13,YES,"MBO (Peter Drucker, 1954) is a participative management philosophy and 5-step process of joint goal-setting, action planning, monitoring, evaluation, and reward.",A2.5f1; A2.5f2; A2.5f3; A2.5f5; A2.5f12,,,
A2.5-14,YES,"MBO (Peter Drucker, 1954) integrates goal specificity, participation, explicit time period, and performance feedback across 5 steps.",A2.5f1; A2.5f3; A2.5f5; A2.5f12,,,
A2.5-15,YES,"Assuming 'MOB' is a recall typo for MBO: Management by Objectives (Peter Drucker, 1954), participative goal-setting and performance evaluation across 5 steps.",A2.5f1; A2.5f2; A2.5f3; A2.5f5; A2.5f12,,,
A2.6-1,YES,"Vision is a broad aspirational picture of the organization's future direction and why the business exists (contrasted with Mission, Objectives, Standing Plans, and Single-Use Plans).",A2.6f1; A1.7f3,,,
A2.6-2,YES,"Key plan components: Vision, Mission, Objectives, Standing Plans (Policies, Procedures, Methods, Rules), and Single-Use Plans (Programmes, Projects, Budgets).",A2.6f1; A2.6f2; A2.6f3; A2.6f4; A2.6f5; A2.6f6; A2.6f7; A2.6f8; A2.6f9; A2.6f10; A2.6f11,,,
A2.7-1,YES,Contingency planning develops backup 'what-if' plans for trigger events/shocks; Contingency approach (theory) holds there are no universal rules and management depends on situational variables.,A2.7f1; A2.7f2; A2.7f3; A2.7f6,,,
A2.7-2,YES,Contingency planning — prepares alternative courses of action for unexpected interest-rate shifts and economic cycles.,A2.7f1; A2.7f2,,,YES
A2.7-3,YES,"b) Contingency planning — develops fallback actions activated by unexpected macro, regulatory, or competitive shocks.",A2.7f1; A2.7f2; A2.7f3,,,YES
A2.8-1,NO,,,"A2.8f1 names the three IIBF decision-making principles (Identity, Definition, Evidence) but never defines the Principle of Identity (same fact looks different from different viewpoints/times, so decision-makers must consider diverse perspectives) or Principle of Definition.",,
A2.8-2,YES,"Forecasting uses qualitative methods (Jury of Executive Opinion, Delphi) and quantitative time-series methods (Trend, Seasonality, Cycle, Randomness; Moving Average, Exponential Smoothing, Regression) across short/medium/long horizons.",A2.8f1; A2.8f2; A2.8f3; A2.8f4; A2.8f5; A2.8f6,,,
A2.8-3,YES,Moving average is a quantitative short-term time-series forecasting technique that smooths out seasonal and random fluctuations over L periods to isolate the trend-cycle.,A2.8f1; A2.8f3,,,
A2.8-4,NO,,,Principle of Identity is named in A2.8f1's trap but is not defined in facts_v1.csv.,,
A2.8-5,YES,"Quantitative / time-series extrapolation methods (moving average, exponential smoothing, trend projection, regression) extrapolate historical data into future forecasts.",A2.8f1; A2.8f2; A2.8f3,,,
A2.8-6,YES,Principle of Evidence — deciding solely on personal heroism or intuition without supporting data violates the Principle of Evidence.,A2.8f1,,,YES
A2.8-7,YES,"Organising (Organizational Structure) — task management, reporting structure, and decision-making authority are core to Organising.",A3.1f1,,A3.1,
A2.8-8,NO,,,"The sequential steps of the rational Decision-Making Process (6 steps in OpenStax: Recognize need, Generate alternatives, Assess alternatives, Choose, Implement, Learn from feedback; or 7/8 steps in IIBF) are missing from facts_v1.csv.",,
A3.1-1,YES,"Organizing establishes an organizational structure grouping, connecting, and coordinating work activities, reporting lines, and decision-making (definitions by Allen & Haimann; division of labor, specialization, differentiation, integration).",A3.1f1; A3.1f2; A3.1f3; A3.1f4; A3.1f5; A3.1f6; A3.1f7; A3.1f8; A3.1f9,,,
A3.1-2,YES,"Organising covers the 4-step process (identify/divide work, departmentalize, assign duties, establish reporting relationships), Drucker's 3 analyses, specialization, coordination, and structure design.",A3.1f1; A3.1f2; A3.2f1; A3.3f1; A3.3f6; A3.3f7; A3.3f8,,,
A3.1-3,YES,"Organizing defines and groups activities, delegates authority and responsibility, and establishes reporting relationships to integrate human and physical resources toward goals.",A3.1f1; A3.1f2; A3.1f3; A3.1f4; A3.3f1,,,
A3.1-4,YES,"Organising establishes roles, authority/reporting lines, division of work, departmentalization, and coordination across the enterprise.",A3.1f1; A3.1f2; A3.1f3; A3.3f1,,,
A3.2-1,YES,"Formal organisation is deliberately designed with official reporting lines and rules; informal organisation arises spontaneously from workplace social ties (grapevine, merits, demerits).",A3.6f1; A3.6f2; A3.6f3; A3.6f4; A3.6f5; A3.6f6; A3.6f7; A3.6f8,,A3.6,
A3.2-2,YES,"Social strategy is NOT a standard organizational strategy level (the three strategy levels are Corporate, Business, and Functional strategy).",A1.7f2,,A1.7,YES
A3.5-1,YES,d) Unity of Command — receiving conflicting orders from multiple bosses in a matrix structure violates Unity of Command (one boss per subordinate).,A3.5f1; A3.5f6; A3.7f8,,,YES
A3.6-1,YES,"Covers formal vs informal organisation definitions, merits, demerits, grapevine, and accountability/compliance risks of bypassing formal lines.",A3.6f1; A3.6f2; A3.6f3; A3.6f4; A3.6f5; A3.6f6; A3.6f7; A3.6f8; A3.6f9,,,
A3.6-2,YES,"Formal organisation: consciously designed by management with defined jobs, authority, unity of command, clear accountability, and stability; limitations are procedural delay and rigidity.",A3.6f1; A3.6f2; A3.6f3; A3.6f4; A3.6f5,,,
A3.6-3,YES,"Advantages of formal organisation: easy fixation of responsibility/accountability, zero role ambiguity/overlap, unity of command, operational stability, and regulatory compliance.",A3.6f2; A3.6f4,,,
A3.6-4,YES,Confusion in accountability and risk of regulatory non-compliance — informal channels lack official accountability and documented audit trails.,A3.6f1; A3.6f2,,,YES
A3.6-5,YES,"Organisation chart is a visual diagram showing formal hierarchy, reporting relationships, and departments (vertical, horizontal, circular; unbroken/broken/dotted lines; limitations).",A3.8f1; A3.8f2; A3.8f3; A3.8f4; A3.8f5; A3.8f6; A3.8f7,,A3.8,
A3.6-6,YES,"3 categories under SEBI (AIF) Regulations: Category I (VCFs, SME, Social Impact, Infra), Category II (PE, Debt/Private Credit, Real Estate), and Category III (hedge/complex trading).",D3.4f1,,D3.4,YES
A3.6-7,YES,"An organisation chart is a diagrammatic snapshot depicting formal hierarchy, division of departments, and who reports to whom (not informal ties or exact quantum of authority).",A3.8f1; A3.8f2,,A3.8,
A3.6-8,YES,"Organising — task management, reporting structure, and decision-making authority are core to Organising.",A3.1f1,,A3.1,YES
A3.6-9,YES,"Covers Formal, Informal, Line, Line-and-Staff, Functional, Committee, Project, and Matrix types of organisations with merits and demerits.",A3.6f1; A3.6f3; A3.6f6; A3.6f10; A3.6f11; A3.6f12; A3.6f13; A3.6f14; A3.6f15,,,
A3.6-10,YES,"The statement contains a classic exam error: '1. The conflict culture' is WRONG. Cameron & Quinn's Competing Values Framework has four cultures: Clan, Adhocracy, Hierarchy, and Market (NOT Conflict).",A3.9f1; A3.9f7; A3.9f8,,A3.9,
A3.6-11,YES,"Organising function, 4-step organising process, principles (unity of command, scalar chain, span of control, parity), and formal/informal structures.",A3.1f1; A3.2f1; A3.3f1; A3.5f1; A3.6f1,,A3.1,
A3.6-12,YES,"(d) All the above — formal organisation provides organised tasks, goal completion, and avoidance of duplication of functions.",A3.6f2; A3.6f3; A3.6f4; A3.2f4,,,YES
A3.6-13,YES,"Disadvantages of informal/unorganised structure: spreading rumours (grapevine), resistance to management change, group conformity pressure, and lack of official accountability.",A3.6f2; A3.6f8,,,
A3.6-14,YES,A (Both statements are true) — informal organisation arises spontaneously from personal social interaction at work without a definite formal structure or written rules.,A3.6f1; A3.6f2; A3.6f6,,,YES
A3.6-15,YES,c) Confusion in accountability and risk of regulatory non-compliance — lacking a clear formal organisation structure and reporting lines breaks accountability.,A3.6f1; A3.6f2; A3.6f4,,,YES
A3.6-16,YES,"a) Only Statement I is correct — formal organisations use documented roles, explicit rules, and defined authority rather than subjective ad-hoc task allocation.",A3.6f1; A3.6f3; A3.6f4,,,YES
A3.7-1,YES,Line-and-Staff structure combines vertical line command authority with specialist staff who advise and serve line executives (without direct command over line staff).,A3.6f11; A3.7f1; A3.11f10,,,
A3.7-2,YES,"Covers Line, Line-and-Staff, Functional, Divisional, Matrix, Committee, Team-based, Boundaryless/Virtual, and Mechanistic vs Organic structures.",A3.7f1; A3.7f2; A3.7f3; A3.7f4; A3.7f5; A3.7f6; A3.7f8; A3.7f9; A3.7f10,,,
```

