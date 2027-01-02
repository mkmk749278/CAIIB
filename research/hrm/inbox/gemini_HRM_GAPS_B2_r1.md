# HRM_GAPS_B2 — Coverage Audit & Gap-Fill (Module B: B6.1–B10.4)


## Summary


- **Total questions audited:** 146 (`B6.1-1` to `B10.4-11`)
- **Verdict counts:**
  - `YES`: **143** (97.9%)
  - `PARTLY`: **3** (2.1%) — `B6.1-1`, `B6.1-2`, `B7.6-1`
  - `NO`: **0** (0.0%)
  - `GARBLED`: **0** (0.0%)
- **Printed answers found wrong (`no`):**
  - `B8.2-18`: Printed answer says `15%` for body language; Mehrabian's rule is **55%** body language, 38% tone, 7% words (`B8.2f3`).
  - `B9.7-10`: Printed answer says zero attrition means "Neither has any employee joined nor left"; zero attrition means **0% outflow only**, independent of hiring/inflow (`B9.7f18`).
  - `B10.4-5`: Printed answer says "Ability to understand and apply principles of genetics" (speaker misread *generic* as *genetic*); generic competency means transferable skills across roles and industries (`B10.4f16`).
- **Printed answers found incomplete/imprecise (`partly`):**
  - `B8.2-16`: Gives `50-55%` range instead of exact **55%** (`B8.2f3`).
  - `B8.2-28`: Claims two-way communication is "always better"; Leavitt & Mueller (1951) show two-way is more accurate, while one-way is faster/orderly in command/emergency settings (`B8.2f4`).
  - `B9.1-8`: Defines only the Delphi forecasting technique rather than Human Resource Planning (HRP) as a whole (`B9.1f4`, `B9.1f6`, `B9.1f9`).
  - `B9.5-2`: Says NED remuneration is "Decided by Government"; true for PSBs, whereas in Private Sector Banks/SFBs/PBs/WOS the **Bank's Board** decides up to RBI's ₹30 lakh p.a. ceiling (`B9.5f4`).
  - `B9.7-1`: Defines zero attrition ("No employee leaves") instead of the attrition rate formula (`B9.7f17`).
- **Sub-topic re-mappings (`right_id`):**
  - `B6.6-2` -> `B6.4` (Organisational capabilities)
  - `B8.1-4`, `B8.1-5`, `B8.1-7`, `B8.1-9` -> `B8.5` (Johari Window)
- **Weakest sub-topics (most `PARTLY` gaps):**
  - `B6.1` (2 `PARTLY`: CSO role categories/CEO interface, external/internal drivers of SHRM)
  - `B7.6` (1 `PARTLY`: HRA valuation model definitions—Historical Cost, Lev & Schwartz, Hekimian & Jones).


## Question-by-Question Audit Table (146 rows)


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
B6.1-1,PARTLY,"A Chief Strategy Officer (CSO) is the senior executive responsible for formulating, communicating, executing, and sustaining corporate strategic initiatives.",B6.1f17,"CSO's 3 core role categories (insight generation, owning value levers, enabling strategic decisions) and interface with CEO/Board/CFO missing from facts",,
B6.1-2,PARTLY,"SHRM combines human capital management with overall business strategy to drive efficiency, strategic integration, and sustained competitive advantage.",B6.1f3 B6.1f5 B6.1f9 B6.1f15 B6.1f16,"Explicit external and internal drivers of SHRM (globalisation, cost constraints, diversification, process specialisation, productivity pressure) missing from facts",,
B6.1-3,YES,"SHRM links HR practices with business strategy (vertical and horizontal fit, RBV/VRIO, HPWS, Ulrich's 4 roles/waves, people analytics, and RBI Gopalakrishna Committee evidence-based HR).",B6.1f1 B6.1f3 B6.1f5 B6.1f10 B6.1f12 B6.1f15 B6.3f2 B6.3f11,,,yes
B6.1-4,YES,"Transitioning from administrative HRM to Strategic/Sustainable HRM aligns human capital management with the Triple Bottom Line (People, Planet, Profit) and long-term business strategy.",B6.1f17 E22.2f1 E22.2f2,,,yes
B6.2-1,YES,"The 5-step SHRM process is: (1) Assess current HR capabilities and environment, (2) Forecast future HR needs aligned with business strategy, (3) Formulate/design HR strategy, (4) Implement HR programmes, and (5) Evaluate outcomes and take corrective action.",B6.2f14,,,yes
B6.3-1,YES,"Competitive advantage is adding superior value so customers prefer a firm's offerings over rivals, sustained when resources/capabilities satisfy VRIO (Valuable, Rare, difficult to Imitate, Organised) via cost leadership, differentiation, or focus.",B6.3f9 B6.3f10 B6.4f21 B6.4f22 B6.4f24,,,yes
B6.4-4,YES,"Organisational capabilities are intangible collective abilities arising from organisational systems, processes, culture, and control mechanisms (distinct from tangible resources/assets).",B6.4f24 B6.4f17 B6.3f7,,,
B6.4-5,YES,"Organisational capabilities are generally a result of organisational systems, processes, culture, and control mechanisms and are intangible in nature.",B6.4f24,,,yes
B6.4-6,YES,"Competitive advantage means delivering superior value and performing consistently better than competitors through VRIO resources/capabilities and generic strategies (cost leadership, differentiation, focus).",B6.4f21 B6.4f22 B6.4f24 B6.3f9,,,yes
B6.5-1,YES,Exploratory Factor Analysis (EFA) uncovers underlying latent factors from observed variables without a prior structure (distinct from CFA testing a hypothesised structure and PCA explaining total variance).,B6.5f15 B6.5f1 B6.5f2 B6.5f13,,,
B6.5-2,YES,Structural Equation Modelling (SEM) combines factor analysis and path/regression analysis to test causal relationships among latent HR variables.,B6.5f15,,,yes
B6.6-1,YES,"McCarthy's Four Ps of Marketing are Product, Price, Place, and Promotion; in services like banking, this expands to 7 Ps by adding People, Process, and Physical Evidence.",B6.6f11,,,
B6.6-2,YES,"Organisational capabilities are intangible abilities arising from organisational systems, processes, culture, and control mechanisms.",B6.4f24,,B6.4,yes
B6.8-1,YES,"HR frameworks/operating models include Deloitte's HR Framework (aligning service delivery, CoEs, and HRBPs with business decisions), Ulrich's three-legged stool, Bersin's 4-level maturity model, and McKinsey's 5 archetypes.",B6.8f13 B6.8f7 B6.8f9 B6.8f10,,,
B6.8-2,YES,Deloitte gave the HR Framework / HR Operating Model guidelines cited in IIBF HRM.,B6.8f13,,,yes
B7.1-1,YES,"CEO and HR interface spans corporate strategy leadership, RBI/PVB governance (Board delegation, CRO reporting, 50%+ variable pay, 15-yr cap), and Mintzberg's 10 managerial roles.",B7.1f11 B7.1f13 B7.1f14 B7.1f22 B7.1f24,,,
B7.1-2,YES,"Henry Mintzberg classified CEO/managerial roles into 10 roles across 3 groups: Interpersonal (Figurehead, Leader, Liaison), Informational (Monitor, Disseminator, Spokesperson), and Decisional (Entrepreneur, Disturbance Handler, Resource Allocator, Negotiator).",B7.1f24 B8.1f11,,,
B7.1-3,YES,"Mintzberg's four Decisional CEO roles are Entrepreneur, Disturbance Handler, Resource Allocator, and Negotiator, exercised alongside powers delegated by the Board.",B7.1f24 B7.1f11 B7.1f22,,,
B7.1-4,YES,"The CEO is the top executive officer managing day-to-day operations on the Board's behalf (SBI/PSB/PVB age/tenure/KMP rules), requiring high conceptual skill and performing Mintzberg's 10 roles.",B7.1f3 B7.1f5 B7.1f6 B7.1f11 B7.1f19 B7.1f23 B7.1f24,,,
B7.1-5,YES,"In an unexpected crisis (a branch manager becoming unconscious while swimming on a tour), the GM performs Mintzberg's Disturbance Handler (Decisional) role.",B7.1f24,,,
B7.1-6,YES,"Mintzberg's three Interpersonal CEO roles are Figurehead (ceremonial duties), Leader (motivating/directing staff), and Liaison (networking with external/internal contacts).",B7.1f24 B8.1f11,,,
B7.4-1,YES,"Succession planning is the organisation-driven process of identifying critical roles, assessing talent via 9-box grids/potential appraisals/assessment centres across readiness horizons (<1 yr, 1-3 yrs, 3+ yrs), building IDPs, and reviewing bench strength.",B7.4f1 B7.4f3 B7.4f4 B7.4f7 B7.4f14,,,
B7.4-3,YES,"Long-term effects of succession planning include leadership continuity, deeper internal talent bench visibility, lower transition disruption and external hiring costs, and stronger employee retention.",B7.4f14 B7.4f12,,,
B7.6-1,PARTLY,"Human Resource Accounting (HRA) measures and reports the economic value of human resources as organisational assets; named methods include Historical Cost, Replacement Cost, Opportunity Cost, Lev & Schwartz, and Flamholtz's stochastic model.",B7.6f14 B9.7f13 B9.7f14,"Definitions/mechanics of Historical Cost, Hekimian & Jones Opportunity Cost (competitive bidding), and Lev & Schwartz Present Value of Future Earnings models missing from facts",,
B7.6-2,YES,"HR Audit is a voluntary, systematic diagnostic check of HR policies, practices, and compliance across 5 stages (Policy framing -> Pre-audit -> Audit -> Report -> Follow-up) using 5 approaches (Comparative, Outside Authority, Statistical, Compliance, MBO).",B7.6f1 B7.6f3 B7.6f11 B7.6f14,,,
B7.6-3,YES,"HR Audit diagnoses gaps between planned and actual HR systems (policy/programme/compliance audits) across 5 stages and 5 approaches, noting limitations of cost, time, and guarded responses.",B7.6f1 B7.6f4 B7.6f6 B7.6f7 B7.6f9 B7.6f10 B7.6f11 B7.6f14,,,
B8.1-1,YES,Shannon and Weaver (1948/1949) proposed a linear mathematical communication model with 5 elements: Information Source (Sender) -> Transmitter (Encoder) -> Channel (with Noise) -> Receiver (Decoder) -> Destination.,B8.1f4,,,yes
B8.1-2,YES,"Communication (Latin *communis*) is creating/sharing mutual understanding via sender-encoding-channel-decoding-feedback (with noise), spanning linear/cyclical models, 6 organisational functions, and 4 directional flows.",B8.1f1 B8.1f2 B8.1f3 B8.1f4 B8.1f5 B8.1f7 B8.2f5,,,
B8.1-3,YES,"Employee communication uses formal downward, upward (grievance, suggestion, surveys), horizontal, and diagonal channels alongside intranets and multi-channel employee voice.",B8.2f5 B8.2f9 B8.2f10 B8.2f14 B8.5f5 B8.5f7,,,
B8.1-4,YES,"Johari Window (Luft & Ingham, 1955) maps self-awareness across 4 quadrants: Open/Arena, Blind, Hidden/Facade, and Unknown/Dark; feedback shrinks Blind and self-disclosure shrinks Hidden.",B8.5f3,,B8.5,
B8.1-5,YES,"Johari Window (Luft & Ingham, 1955) defines 4 quadrants (Open/Arena, Blind, Hidden/Facade, Unknown/Dark) expanded via self-disclosure and feedback.",B8.5f3,,B8.5,
B8.1-6,YES,"Shannon-Weaver (1948/1949) is a linear communication model famous for introducing Noise in the channel (5 elements, no feedback loop in original form).",B8.1f4,,,yes
B8.1-7,YES,"The four quadrants of the Johari Window are Open (Arena), Blind (Blind Spot), Hidden (Facade/Closed), and Unknown (Dark).",B8.5f3,,B8.5,yes
B8.1-8,YES,"A linear communication model (such as Shannon-Weaver 1948/1949) transmits one-way from sender to destination without a feedback loop, unlike cyclical/interactive/transactional models where sender and receiver swap roles.",B8.1f4 B8.1f9 B8.1f2,,,
B8.1-9,YES,"Johari Window (Luft & Ingham, 1955) maps self vs others' perception across Open/Arena, Blind, Hidden/Facade, and Unknown/Dark quadrants, adjusted through feedback and self-disclosure.",B8.5f3,,B8.5,
B8.1-10,YES,"Organisational communication performs 6 core functions across 4 directional flows (Downward, Upward, Horizontal, Diagonal), Leavitt's networks, and informal grapevine chains.",B8.1f7 B8.2f4 B8.2f5 B8.2f12,,,
B8.2-1,YES,"Body language (Kinesics) covers facial expressions, eye contact, posture, and gestures; under Mehrabian's 55-38-7 rule, 55% of feeling/attitude impact comes from body language.",B8.2f3 B8.2f7,,,
B8.2-2,YES,"Albert Mehrabian's 55%-38%-7% rule (1967/1971) states that when conveying feelings/attitudes, 55% comes from body language/facial expressions, 38% from voice tone, and 7% from spoken words.",B8.2f3,,,yes
B8.2-4,YES,"Communication types include oral, written, and non-verbal; one-way vs two-way; formal directional (downward, upward, horizontal, diagonal); and informal grapevine.",B8.2f1 B8.2f4 B8.2f5 B8.2f7,,,
B8.2-5,YES,"In Harold Leavitt's (1951) communication networks, the Y pattern is a moderately centralised network sitting between Wheel/Star (most centralised, fastest) and Chain/Circle (decentralised, higher satisfaction).",B8.2f4,,,
B8.2-6,YES,"Grapevine is informal organisational communication classified by Keith Davis into 4 chains: Single Strand, Gossip, Probability, and Cluster (most common); it surfaces issues fast but risks rumours.",B8.2f5 B8.2f12,,,
B8.2-7,YES,"According to Albert Mehrabian, 55% is conveyed through body language/facial expressions and 38% through tone of voice (7% words).",B8.2f3,,,yes
B8.2-8,YES,One-way communication (specifically one-way chain command) is used in the military because it is fast and orderly.,B8.2f4,,,yes
B8.2-10,YES,55% is conveyed through body language under Mehrabian's 55-38-7 rule.,B8.2f3,,,yes
B8.2-11,YES,"Leavitt's (1951) communication patterns are Wheel/Star (most centralised, fastest, low satisfaction), Y, Chain, and Circle (decentralised, slower, highest satisfaction).",B8.2f4 B8.2f11,,,yes
B8.2-13,YES,"Communication spans oral/written/non-verbal and 4 directional flows; Mehrabian's rule attributes 55% of feeling/attitude impact to body language, 38% to tone, and 7% to words.",B8.2f1 B8.2f3 B8.2f5 B8.2f7,,,
B8.2-14,YES,"Leavitt's (1951) experiments compare 4 network structures (Wheel/Star, Y, Chain, Circle) and Leavitt & Mueller (1951) compare one-way (faster, orderly) vs two-way (more accurate, higher confidence).",B8.2f4,,,
B8.2-15,YES,Military communication is one-way (chain) communication.,B8.2f4,,,yes
B8.2-16,YES,"Under Mehrabian's rule, exact shares are 55% body language, 38% tone of voice, and 7% spoken words (not a 50-55% range).",B8.2f3,,,partly
B8.2-17,YES,55% of communication of feelings/attitudes is conveyed through body language (Mehrabian's rule).,B8.2f3,,,yes
B8.2-18,YES,"55% is conveyed through body language (38% tone, 7% words) under Mehrabian's rule; the printed answer '15%' is wrong.",B8.2f3,,,no
B8.2-19,YES,"Kinesics is the study of body language (facial expressions, posture, gestures), which accounts for 55% under Mehrabian's 55-38-7 rule.",B8.2f3 B8.2f7,,,yes
B8.2-20,YES,"Leavitt's (1951) communication network experiment tested Wheel/Star, Y, Chain, and Circle networks on speed, accuracy, leader emergence, and member satisfaction.",B8.2f4 B8.2f11,,,
B8.2-22,YES,"Leavitt & Mueller (1951) concluded that two-way communication is more accurate, builds receiver confidence, and lets receivers point out mistakes, though one-way is faster and more orderly.",B8.2f4,,,yes
B8.2-23,YES,"Communication includes verbal (oral/written) and non-verbal (body, sign, space) modes, flowing Downward, Upward, Horizontal/Lateral, and Diagonal/Cross-sectional.",B8.2f1 B8.2f5 B8.2f7 B8.2f10,,,
B8.2-25,YES,Leavitt & Mueller (1951) found two-way communication is more accurate and allows the receiver to ask questions and point out mistakes.,B8.2f4,,,yes
B8.2-26,YES,"Communication models include Shannon & Weaver (linear, 5 elements, noise); types include verbal/non-verbal and downward, upward, horizontal, and diagonal/cross-sectional flows.",B8.1f4 B8.2f1 B8.2f5 B8.2f7,,,
B8.2-27,YES,Military communication is one-way chain communication flowing top-down for speed and order.,B8.2f4,,,yes
B8.2-28,YES,"Choice is situational: two-way communication is more accurate and builds confidence, but one-way is faster and orderly (e.g., emergencies/military), so two-way is not 'always' better.",B8.2f4,,,partly
B8.2-29,YES,"Leavitt's (1951) 4 communication networks are Wheel/Star (most centralised, fastest, low satisfaction), Y, Chain, and Circle (decentralised, slower, highest satisfaction).",B8.2f4 B8.2f11,,,
B8.2-30,YES,Military communication operates as one-way chain communication flowing top-down from superior to subordinate based on command and control.,B8.2f4,,,yes
B8.3-1,YES,"Perceptual barriers distort how a receiver interprets reality (selective perception, stereotyping, projection, halo effect), whereas interpersonal barriers arise from sender-receiver relationships (filtering, lack of trust, emotional disconnects, status differences).",B8.3f4 B8.3f1 B8.3f8 B8.3f9 B8.3f13,,,yes
B8.5-1,YES,"The four quadrants of the Johari Window (Luft & Ingham, 1955) are Open/Arena, Blind (Blind Spot), Hidden/Closed/Facade, and Unknown/Dark.",B8.5f3,,,yes
B8.5-2,YES,"Johari Window (Luft & Ingham, 1955) maps 4 quadrants (Open/Arena, Blind, Hidden/Facade, Unknown/Dark); seeking feedback shrinks Blind and self-disclosure shrinks Hidden.",B8.5f3,,,
B8.5-3,YES,"Eric Berne's Transactional Analysis defines 3 ego states: Parent (Critical/Nurturing), Adult (rational/objective), and Child (Free/Adapted), interacting via complementary, crossed, or ulterior transactions.",B8.5f4 A2.1f24,,,
B9.1-1,YES,"The Delphi technique qualitatively forecasts HR demand by collecting independent, anonymous estimates from a panel of experts across iterative rounds with summarised feedback until consensus emerges, avoiding groupthink.",B9.1f4,,,
B9.1-2,YES,"Employee transfer is a lateral/horizontal move to another role or location without change in pay or status (types: production, replacement, versatility, shift, remedial).",B9.1f4,,,
B9.1-3,YES,"Transfer is a horizontal move without pay/status change (unlike vertical promotion), classified into production, replacement, versatility, shift, and remedial transfers.",B9.1f4,,,
B9.1-6,YES,"Job Description (JD) is an output of Job Analysis listing tasks, duties, and responsibilities of the job (distinct from Job Specification, which lists the person's required KSAs).",B9.1f3,,,
B9.1-8,YES,"Human Resource Planning (HRP) matches the right number of trained people to the right jobs by comparing HR demand and internal supply forecasts (using ratio/trend/regression or qualitative Delphi); the printed answer defines only the Delphi technique, not HRP.",B9.1f1 B9.1f4 B9.1f6 B9.1f9,,,partly
B9.1-9,YES,"Job Analysis is the systematic study of a job to determine its tasks, duties, and qualifications, producing two outputs: Job Description (JD) and Job Specification (JS).",B9.1f3 B9.1f5,,,yes
B9.2-1,YES,"External recruitment agencies include public employment exchanges, private placement agencies, executive search firms (headhunters), and campus/job fairs (plus IBPS CRP in Indian PSBs).",B9.2f30 B9.2f7,,,
B9.2-2,YES,Social sources of recruitment use social networks such as LinkedIn to reach both active and passive candidates as part of e-recruitment.,B9.2f31 B9.3f4,,,
B9.2-3,YES,Posting job openings on various platforms (recruitment/sourcing) is the first step to build the applicant pool before screening and selection.,B9.2f29,,,yes
B9.2-4,YES,Reviewing resumes and applications serves as the initial screening of candidates to filter out unqualified applicants.,B9.2f29,,,yes
B9.2-5,YES,"Aptitude test (measuring potential ability to learn a new job) is an example of a selection tool alongside cognitive, personality, situational, and work-sample tests.",B9.2f29 B9.2f10 B9.2f11 B9.2f25,,,yes
B9.2-6,YES,"Selection interviews obtain information from applicants and assess their fit with organisational culture, job requirements, communication, and motivation.",B9.2f29 B9.2f15 B9.2f23,,,yes
B9.2-7,YES,"In Indian PSBs, Banking Service Recruitment Boards (BSRBs, set up 1978-79) handled recruitment before being abolished in 2001-02 and later succeeded by IBPS CRP.",B9.2f30 B9.2f7,,,
B9.2-8,YES,"E-recruitment uses internet job portals, company career websites, and online application forms to attract, source, and screen candidates.",B9.2f31,,,yes
B9.2-9,YES,"Employer branding (recruitment branding) is presenting a positive, accurate image of the organisation as a great place to work to attract and retain talent.",B9.2f32,,,yes
B9.2-10,YES,Social sources of recruitment use online social networks like LinkedIn to source active and passive candidates.,B9.2f31,,,yes
B9.2-11,YES,Sourcing candidates through web platforms is E-recruitment.,B9.2f31,,,yes
B9.2-12,YES,Recruitment through online sources and web portals is E-recruitment.,B9.2f31,,,yes
B9.3-1,YES,Social media HR tools support online candidate sourcing (LinkedIn) and employer branding alongside operational/relational/transformational e-HRM.,B9.3f4 B9.3f3 B9.2f31,,,
B9.3-2,YES,"Payroll management software within HRMS/HRIS automates salary computation, attendance/leave integration, statutory deductions (PF, ESI, TDS), payslips, and compliance filings.",B9.3f4 B9.3f2 B9.3f3,,,yes
B9.5-1,YES,"CTC = Direct pay (basic, DA, allowances) + Indirect benefits + Retirals (employer PF, gratuity); under Code on Wages 2019 (in force 21 Nov 2025; central Rules 8 May 2026), wages must be at least 50% of total remuneration.",B9.5f3 B9.5f1,,,
B9.5-2,YES,"In PSBs, Central Government decides NED sitting fees/remuneration; in Private Sector Banks, SFBs, PBs, and WOS of foreign banks, the Bank's Board decides up to RBI's ₹30 lakh p.a. ceiling (earlier ₹20 lakh; Part-time Chairman needs RBI approval). Printed answer 'Decided by Government' is only true for PSBs.",B9.5f4,,,partly
B9.5-5,YES,"A bank's Total Reward System combines direct financial pay, indirect benefits, and non-financial rewards (recognition, autonomy, career growth); routine weekly meetings are administrative work, not a reward.",B9.5f5,,,yes
B9.5-6,YES,"Rewards and Recognition integrates direct financial compensation, indirect statutory/voluntary benefits (including cafeteria plans), and non-financial intrinsic rewards.",B9.5f5 B9.5f8 B9.5f11 B9.5f12,,,
B9.6-1,YES,"Promotion is a permanent vertical job advancement with higher responsibility and pay (unlike a dry promotion without pay raise), distinct from short-term variable incentives and merit rewards.",B9.6f22 B9.7f8,,,
B9.6-2,YES,"Under 11th BPS (2020), PSB PLI slabs by YoY Operating Profit growth are: <5% = Nil, 5%-10% = 5 days, >10%-15% = 10 days* (with Net Profit), >15% = 15 days* (with Net Profit); 12th BPS (2024) shifted to an 8-parameter matrix up to 15 days.",B9.6f21,,,yes
B9.6-4,YES,"Incentives span individual plans (merit pay, commissions, Taylor/Halsey/Rowan/Gantt), group/org-wide plans (Scanlon gainsharing, profit sharing, ESOPs, PLI), and RBI deferred variable pay/malus/clawback norms for bank MRTs.",B9.6f22 B9.6f15 B9.6f16 B9.6f18 B9.6f19 B9.6f1 B9.6f2 B9.6f3,,,
B9.7-1,YES,Attrition Rate (%) = (Employees who left / Average employees) x 100; the printed answer ('No employee leaves') defines zero attrition rather than attrition rate.,B9.7f17 B9.7f18,,,partly
B9.7-2,YES,"Zero attrition (0% turnover) means no outflow of manpower during a period; prolonged 0% attrition can harbour low productivity, resistance to change, and deadwood.",B9.7f18,,,
B9.7-3,YES,"Job hopping is frequent voluntary switching between employers over short tenures for faster pay or career growth, addressed via competitive pay, empowerment, career paths, and stay interviews.",B9.7f19,,,
B9.7-4,YES,"Attrition/turnover is the rate at which employees leave an organisation: (Exits / Average headcount) x 100, classified as voluntary vs involuntary and functional vs dysfunctional.",B9.7f17 B9.7f18 B9.7f7,,,yes
B9.7-5,YES,"Employee attrition rate = (Exits / Average headcount) x 100; HR manages voluntary/involuntary and dysfunctional vs functional attrition via onboarding, training, empowerment, and stay/exit interviews.",B9.7f17 B9.7f18 B9.7f1 B9.7f3 B9.7f4 B9.7f19,,,
B9.7-6,YES,"Zero attrition means 0% outflow of manpower (no employee leaves), independent of whether new employees join (note: the recalled stem loosely says 'no employee joins or leaves').",B9.7f18,,,yes
B9.7-7,YES,"Retention Rate = 100% - Attrition Rate; retention strategies include structured onboarding, pre-hire screening (WABs), continuous training, empowerment, competitive pay, career paths, and stay/exit interviews.",B9.7f17 B9.7f1 B9.7f3 B9.7f4 B9.7f5 B9.7f6 B9.7f19,,,
B9.7-8,YES,"Attrition rate = (Exits / Average headcount) x 100, spanning voluntary/involuntary and functional/dysfunctional exits, with high replacement and customer-continuity costs in banking.",B9.7f17 B9.7f18 B9.7f11 B9.7f12,,,
B9.7-9,YES,"Attrition rate measures the percentage of employees leaving over a period: (Exits / Average headcount) x 100; causes (compensation, poor empowerment, dry promotions, lack of growth) are diagnosed via stay/exit interviews.",B9.7f17 B9.7f1 B9.7f3 B9.7f8 B9.7f19,,,yes
B9.7-10,YES,"Zero attrition means 0% outflow of manpower (no employee leaves), regardless of hiring/inflow; the printed answer 'Neither has any employee joined nor left' is wrong.",B9.7f18,,,no
B9.7-11,YES,"As HR manager, address attrition using predictive analytics, stay and exit interviews, root-cause diagnosis, targeted retention for high-value talent, and balanced management of functional vs dysfunctional turnover.",B9.7f3 B9.7f10 B9.7f18 B9.7f19,,,
B9.7-12,YES,"Retain leaving employees by diagnosing causes through stay/exit interviews and deploying empowerment, competitive pay, career progression, structured onboarding, and training.",B9.7f1 B9.7f3 B9.7f4 B9.7f6 B9.7f19,,,
B9.7-13,YES,Zero attrition rate means no outflow of manpower (0% exits) during a given period.,B9.7f18,,,yes
B9.7-14,YES,"Attrition is the reduction in workforce as employees leave (voluntarily via resignation/job hopping or involuntarily via termination/layoffs), measured as (Exits / Average headcount) x 100.",B9.7f17 B9.7f7,,,
B9.7-15,YES,"Balanced attrition management: losing 3 rare credit-risk analysts is dysfunctional attrition requiring targeted retention, whereas 8 years of 0% attrition with low productivity and tech resistance in back-office signals stagnation needing performance management/functional attrition.",B9.7f18 B9.7f19 B10.1f20,,,yes
B9.7-16,YES,"Attrition Rate (%) = (Exits / Average headcount) x 100; distinguish voluntary/involuntary and functional/dysfunctional attrition, and apply retention levers.",B9.7f17 B9.7f18 B9.7f19,,,
B9.7-17,YES,"5-mark attrition case studies apply the attrition/retention formulas, replacement/acquisition/start/separation costs, functional vs dysfunctional turnover, and stay/exit interview interventions.",B9.7f17 B9.7f18 B9.7f19 B9.7f15 B9.7f3,,,
B10.1-1,YES,"The 4-stage Performance Management Cycle is Plan (set goals/KRAs) -> Do/Act (execute with coaching) -> Review/Monitor (evaluate progress) -> Revise/Reward (update goals, develop, reward).",B10.1f18 B10.1f1,,,yes
B10.1-2,YES,"The four Balanced Scorecard perspectives (Kaplan & Norton, 1992) are Financial, Customer, Internal Business Process, and Learning & Growth.",B10.1f19 B6.4f2 B6.4f4,,,yes
B10.1-4,YES,"The Balanced Scorecard (Kaplan & Norton, 1992) translates Vision & Strategy into financial and non-financial KPIs across 4 perspectives linked by a strategy map.",B10.1f19 B6.4f2 B6.4f3 B6.4f4,,,
B10.1-5,YES,"Balanced Scorecard (Kaplan & Norton, 1992) has 4 perspectives: Financial, Customer, Internal Business Process, and Learning & Growth.",B10.1f19 B6.4f2,,,yes
B10.1-7,YES,"An Ace Performer (star/top performer) is an exceptionally skilled employee who consistently outperforms peers and needs retention, recognition, and stretch roles.",B10.1f20,,,yes
B10.1-8,YES,Non-performers are managed progressively: diagnose skill vs will gap -> coaching/training & PIP -> formal warning / non-improvement notice -> reassignment or separation.,B10.1f20,,,yes
B10.1-9,YES,Ace Performer means a star/top performer who consistently outperforms peers.,B10.1f20,,,yes
B10.1-10,YES,"Ace Performers consistently outperform peers; HR manages them through recognition, retention, development, and stretch assignments.",B10.1f20,,,yes
B10.1-11,YES,Handle a non-performer progressively: diagnose skill vs will gap -> coaching/training and Performance Improvement Plan (PIP) -> formal warning/non-improvement notice -> reassignment or separation.,B10.1f20,,,
B10.1-12,YES,"Balanced Scorecard (Kaplan & Norton, 1992) is a strategic management tool combining financial and non-financial metrics across Financial, Customer, Internal Business Process, and Learning & Growth perspectives.",B10.1f19 B6.4f2,,,
B10.1-13,YES,"Balanced Scorecard (Kaplan & Norton, 1992) is a strategic planning and management system integrating financial and non-financial measures across 4 perspectives: Financial, Customer, Internal Business Process, and Learning & Growth.",B10.1f19 B6.4f2 B6.4f3,,,yes
B10.1-17,YES,"The Balanced Scorecard aligns strategy execution across 4 perspectives: Financial, Customer, Internal Business Process, and Learning & Growth.",B10.1f19 B6.4f3,,,yes
B10.1-18,YES,"Balanced Scorecard is a strategic planning and management system measuring performance across 4 perspectives: Financial, Customer, Internal Business Process, and Learning & Growth.",B10.1f19 B6.4f2,,,yes
B10.2-4,YES,"Behaviour-based appraisal (e.g., BARS) is most suitable because Samantha maintained strong effort/behaviours while external family illness temporarily depressed her sales results.",B10.2f25,,,yes
B10.2-5,YES,"The primary developmental purpose of performance appraisal is identifying training and development needs, coaching, and feedback for improvement.",B10.2f27 B10.2f6,,,yes
B10.2-7,YES,"Standard performance appraisal typically involves the HR department, the immediate supervisor, and the employee.",B10.2f27,,,yes
B10.2-11,YES,"Performance appraisal methods span traditional (Graphic Rating Scales, Ranking, Paired Comparison [n(n-1)/2], Forced Distribution, Critical Incident, Essay, Confidential Report) and modern (BARS, BOS, MBO, 360-degree, Assessment Centres).",B10.2f1 B10.2f2 B10.2f5 B10.2f12 B10.2f13 B10.2f15 B10.2f16 B10.2f26 B10.2f28,,,
B10.2-12,YES,"Traditional and modern appraisal methods include Graphic Rating Scales, Checklists, Ranking, Paired Comparison, Forced Distribution, Critical Incident, BARS, BOS, MBO, 360-degree, and Assessment Centres, trading off cost vs rater-error accuracy.",B10.2f1 B10.2f17 B10.2f26 B10.2f28,,,
B10.2-13,YES,"BARS (Behaviourally Anchored Rating Scales) is built by collecting critical incidents, clustering into dimensions, retranslating incidents, and rating them numerically; it yields high accuracy/reliability but is costly and job-specific.",B10.2f28 B10.2f14 B10.1f14,,,
B10.2-15,YES,"Forced Distribution Method requires managers to assign employees into predetermined percentage categories (e.g., bell curve), curbing leniency/central tendency bias.",B10.2f26 B10.1f13,,,yes
B10.2-17,YES,"MBO (Peter Drucker, 1954) uses 4 steps (goal setting, action planning, self-control, periodic review) with SMART goals; BARS anchors 6-10 rating scales to observable critical-incident behaviours (high accuracy, costly per job).",B10.2f2 B10.2f3 B10.2f24 B10.2f28 B10.2f14,,,
B10.2-18,YES,Behaviour-based appraisal is most suitable when external personal challenges temporarily reduce results despite sustained employee effort and productive behaviours.,B10.2f25,,,yes
B10.2-19,YES,The main developmental purpose of performance appraisal is identifying training and development needs alongside coaching and feedback.,B10.2f27 B10.2f6,,,yes
B10.3-1,YES,"360-degree appraisal (MAFS) collects anonymous ratings from 6 parties including Self: self, immediate superior, top management, peers, subordinates, and customers/suppliers.",B10.3f1 B10.3f2 B10.3f4 B10.3f14,,,yes
B10.3-2,YES,"360-degree feedback uses anonymous multi-rater input (including self-appraisal) primarily for development (supplementing KRA appraisals), with 720-degree repeating the cycle post-intervention.",B10.3f3 B10.3f4 B10.3f8 B10.3f14,,,
B10.3-4,YES,"360-degree appraisal evaluates an employee via 6 parties including self (self, superior, top management, peers, subordinates, customers/suppliers), popularised in corporate HR by GE (USA) in 1992.",B10.3f14 B10.3f8,,,yes
B10.4-1,YES,"Competencies are classified into Generic/Core, Functional/Technical, Managerial/Leadership, and Threshold vs Differentiating competencies (Spencer & Spencer Iceberg model).",B10.4f16 B10.4f1,,,
B10.4-2,YES,"Competency mapping is the strategic HRM process of identifying skills, knowledge, abilities, and behaviours needed for a job role and aligning them with business goals across 4 steps (PIQ -> competency JD -> assessment -> gap/HR action).",B10.4f15 B10.4f5,,,yes
B10.4-3,YES,"Competency types comprise Generic/Core (transferable), Functional/Technical (job-specific), Managerial/Leadership, and Boyatzis/Spencer's Threshold (baseline) vs Differentiating (superior performance) competencies.",B10.4f16,,,
B10.4-4,YES,"Generic (Core) competencies are transferable skills, knowledge, and abilities applicable across different roles and industries (e.g., interpersonal skills, communication, teamwork).",B10.4f16,,,yes
B10.4-5,YES,"Generic competencies are transferable skills applicable across roles and industries (e.g., communication, interpersonal skills); the printed answer ('principles of genetics') is wrong due to misreading 'generic' as 'genetic'.",B10.4f16,,,no
B10.4-6,YES,"Generic competencies are transferable cross-role skills such as interpersonal skills, communication, and teamwork.",B10.4f16,,,yes
B10.4-7,YES,"Competency mapping acts as a strategic HRM tool aligning job-role behaviours with organisational goals for hiring, training gap analysis, performance appraisal, and succession planning.",B10.4f15 B10.4f5 B10.4f13,,,
B10.4-8,YES,"Competency mapping covers definition, Spencer & Spencer Iceberg model, 4 mapping steps (PIQ, competency JD, assessment, gap alignment), competency types, BEI (STAR), and Assessment Centres.",B10.4f1 B10.4f2 B10.4f5 B10.4f6 B10.4f15 B10.4f16,,,
B10.4-9,YES,"Generic competencies are transferable across roles/industries (communication, interpersonal), Functional/Technical are job-specific, and Managerial/Leadership cover leading teams and decision-making.",B10.4f16,,,
B10.4-10,YES,Generic competencies are transferable competencies applicable across different roles and industries.,B10.4f16,,,yes
B10.4-11,YES,"Competency mapping aligns a job role with the required skills, knowledge, abilities, and behaviours to meet organisational goals.",B10.4f15 B10.4f5,,,yes
```


## New Facts for PARTLY Gaps (3 rows)


```csv
syllabus_id,point,kind,source,quote,other_version,trap
B6.1,"A Chief Strategy Officer (CSO) advises the CEO, board, and executive team in navigating volatility across three core role categories: (1) insight generation (trend forecasting, competitive intelligence, portfolio optimisation), (2) owning value levers (strategy formulation, M&A, innovation), and (3) enacting/enabling strategic decisions (planning, capability building, resource reallocation).",role,https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/the-strategy-leaders-evolving-mandate,"Of any role in the C-suite, the strategist is the one that the CEO, boards, and executive teams look to for help charting value-creating paths through this kind of volatility.","McKinsey's three CSO role categories: 'The first category is insight generation. That includes trend forecasting, competitive intelligence development, and portfolio optimization. The second category is to own value levers... The third is to enact and enable strategic decisions.'","The CEO ultimately owns corporate strategy; the CSO partners with the CEO, Board, and CFO/CMO to formulate, syndicate, and execute strategic priorities."
B6.1,"Key external and internal factors driving Strategic HRM include globalisation, competitive pressure, cost constraints, business diversification, process specialisation, and the need to sustain productivity and efficiency through aligned human capital.",concept,https://egyankosh.ac.in/bitstream/123456789/25744/1/Unit-2.pdf,"Globalisation has put pressure on governments and businesses to carry out structural alterations or adjustments, diversify businesses, specialise processes, optimise 'efficiency,' sustain and augment productivity, maintain competitive edge all in the face of increasing cost constraints.",,"SHRM is driven by both external pressures (globalisation, competition, regulation, technology) and internal strategic needs (efficiency, coherence, capability building)."
B7.6,"Human Resource Accounting (HRA) valuation uses two approaches: (1) Cost Approach—Historical Cost (actual recruitment, selection, hiring, placement, orientation, and training costs) and Replacement Cost; and (2) Economic Value Approach—Lev & Schwartz Model (present value of future earnings from employment, widely used by Indian PSUs like SAIL/BHEL/NTPC) and Hekimian & Jones Opportunity Cost / Competitive Bidding Model (internal labour market where managers bid for scarce employees).",framework,https://egyankosh.ac.in/bitstream/123456789/6655/1/Unit-18.pdf,"The historical cost of human resources is the sacrifice that was made to acquire and develop the resource. These include the costs of recruiting, selection, hiring, placement, orientation, and on the job training.","Lev & Schwartz: 'According to this model, the value of human capital embodied in a person who is 'y' years old, is the present value of his/her future earnings from employment'; Hekimian & Jones: 'In this method, an internal market for labour is developed and the value of the employees is determined by the managers. Managers bid against each other for human resources already available within the organisation. The highest bidder 'wins' the resource.'","Lev & Schwartz values employees via discounted future earnings (ignoring morale/contribution), whereas Hekimian & Jones values scarce talent via internal managerial bidding."
```