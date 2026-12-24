# CAIIB ABFM — Module A New Questions Round 2 Audit & Gap Report (`ABFM_NEWQ_A` r2)

## 1. Fact Files & Round-1 Questions Confirmed

All three updated Module A fact files were read in full (**666 rows** total):
- `facts2_A_1.csv`: **262 rows** (`A1.1f1` to `A3.6f11`)
- `facts2_A_2.csv`: **220 rows** (`A3.6f12` to `A4.13f2`)
- `facts2_A_3.csv`: **184 rows** (`A4.13f3` to `A6.9f8`)

Round-1 `questions_A` (132 rows) was read first to ensure zero repeated ideas. **132 brand-new Round-2 questions** across all **58 official Module A sub-topics** (3–4 questions on each of the 11 high-cycle sub-topics and 2 on each of the remaining 47 sub-topics) have been saved separately to `_gemini/handoff/ABFM_RESEARCH/newq/questions2_A.csv`. No question text appears in this public answer file.

## 2. Counts Per Unit (Strict Fact-Only Marking)

| Unit | Questions | Decided by facts | Gaps |
|---|---:|---:|---:|
| A1 | 22 | 19 | 3 |
| A2 | 18 | 17 | 1 |
| A3 | 29 | 29 | 0 |
| A4 | 27 | 27 | 0 |
| A5 | 17 | 13 | 4 |
| A6 | 19 | 17 | 2 |
| **Total** | **132** | **122** | **10** |

Round 1's additions closed the vast majority of Module A gaps (**122 / 132 = 92.4%** of brand-new Round-2 questions are fully decided by `facts2_A`). Only **10 remaining gaps** were found on deeper management/control frameworks.

## 3. Missing Facts Found (10 Gaps)

Every OpenStax quote below is an exact verbatim excerpt verified against `openstax_principles-management.txt`; items whose primary source was not opened are marked `source needed`.

```csv
syllabus_id,point,source,quote,other,trap
A1.5,Chester I. Barnard viewed organizations as cooperative systems and proposed the Acceptance Theory of Authority and the 'zone of indifference'—directives falling within a subordinate's zone of indifference are accepted without questioning authority.,openstax_principles-management.txt (Section 3.6 Human Relations Movement),Chester Barnard (1886–1961) was president of the New Jersey Bell Telephone Company.,Barnard's classic work 'The Functions of the Executive' (1938) bridged classical management and behavioural/systems theory.,Confusing Chester Barnard (Acceptance Theory / Zone of Indifference) with Max Weber (Bureaucracy) or Henri Fayol (Formal Authority).
A1.7,"The GE-McKinsey Nine-Cell Matrix evaluates Strategic Business Units (SBUs) across two multi-factor dimensions—Industry Attractiveness (High/Medium/Low) and Business Unit Strength (Strong/Average/Weak)—prescribing Invest/Grow, Selectivity/Earnings, or Harvest/Divest.",source needed,source needed,Extends the 4-cell BCG Growth-Share Matrix by incorporating multi-variable attractiveness and competitive-strength scores.,Confusing GE-McKinsey 9-Cell Matrix (Industry Attractiveness vs Business Strength) with BCG 4-Cell Matrix (Market Growth vs Relative Market Share).
A1.8,"ETOP (Environmental Threat and Opportunity Profile), popularized by William Glueck, structures external macro-environmental scanning by sector (economic, regulatory, technological, social) to summarize net opportunities and threats, complementing the internal Strategic Advantage Profile (SAP).",source needed,source needed,"Provides a concise directional summary (+, -, 0) before strategy formulation.",Swapping ETOP (external opportunities/threats) with SAP (internal strengths/weaknesses).
A2.8,"Decision-making under complete uncertainty (no probabilities) uses five classic criteria: Maximax (optimistic — best of the best), Maximin (Wald's pessimistic — best of the worst), Minimax Regret (Savage — minimize maximum opportunity loss), Hurwicz (weighted optimism alpha), and Laplace (equal probability).",source needed,source needed,Distinct from decision-making under risk (where Expected Monetary Value uses known probabilities).,Confusing Maximin (choose highest minimum payoff — conservative) with Minimax Regret (minimize maximum regret).
A5.4,"Leader-Member Exchange (LMX) Theory focuses on dyadic leader-follower relationships in which leaders form high-trust 'in-group' exchanges (greater autonomy, mentoring) and formal-contract 'out-group' exchanges.",openstax_principles-management.txt (Section 13.7 Substitutes for and Neutralizers of Leadership / LMX),The leader-member exchange (LMX) theory of the leadership process focuses attention on consequences,Emphasizes that leaders do not treat all subordinates uniformly; relationship quality affects performance and turnover.,Assuming leadership theories treat all followers identically; LMX specifically models differential in-group vs. out-group dyads.
A5.4,"The Vroom-Yetton-Jago Normative Decision Model prescribes five leader decision styles—Autocratic (AI, AII), Consultative (CI, CII), and Group consensus (GII)—selected via a decision tree based on decision quality, information, and subordinate acceptance.",source needed,source needed,Helps managers match the degree of subordinate participation to situational decision attributes.,Confusing Vroom-Yetton-Jago (Leadership decision-participation model) with Victor Vroom's Expectancy Theory (Motivation).
A5.5,"Hackman and Oldham's Job Characteristics Model identifies five core job dimensions—Skill Variety, Task Identity, Task Significance, Autonomy, and Feedback—which combine into the Motivating Potential Score: MPS = [(Skill Variety + Task Identity + Task Significance) / 3] x Autonomy x Feedback.",source needed,source needed,"Because Autonomy and Feedback are multiplicative, a zero score in either reduces MPS to zero.",Treating all five job dimensions as purely additive; Autonomy and Feedback multiply the average of the first three.
A5.6,"The Johari Window (developed by Joseph Luft and Harrington Ingham) maps interpersonal communication awareness into four quadrants—Open (Arena), Blind Spot, Hidden (Facade), and Unknown—expanding the Open quadrant via feedback and self-disclosure.",source needed,source needed,Feedback reduces the Blind Spot; self-disclosure reduces the Hidden/Facade quadrant.,"Swapping Blind Spot (known to others, unknown to self) with Hidden/Facade (known to self, unknown to others)."
A6.8,"Six Sigma is a data-driven incremental process-improvement and quality-control methodology targeting near-zero defects (3.4 defects per million opportunities) through the five-phase DMAIC cycle: Define, Measure, Analyze, Improve, and Control.",openstax_principles-management.txt (Section 10.2 Organizational Change),"Common incremental change practices are LEAN and Six Sigma, which are used to find relatively small changes","For designing brand-new processes, Six Sigma uses DMADV (Define, Measure, Analyze, Design, Verify).","Scrambling DMAIC letters or confusing Six Sigma (statistical defect reduction, 3.4 DPMO) with Zero-Based Budgeting."
A6.9,"ITIL (Information Technology Infrastructure Library) provides a structured best-practice framework for IT Service Management (incident, problem, and change management), while COSO's Internal Control Integrated Framework comprises five components: Control Environment, Risk Assessment, Control Activities, Information & Communication, and Monitoring.",source needed,source needed,"Banks commonly combine COBIT (IT governance), ITIL (IT service delivery), and COSO (enterprise internal control).",Confusing COBIT (ISACA IT governance framework) with ITIL (IT Service Management) or COSO (5-component enterprise internal control framework).
```

## 4. Facts That Look Wrong, Duplicated, or Need Harmonization (`fid | what looks wrong | source`)

- `A6.6f1` | States the Control Process follows **four** sequential steps while `A6.6f2` immediately below states **five** sequential steps (merging vs separating 'comparing' and 'analysing deviations'). Consider harmonizing `A6.6f1` to note both the 4-step (eGyanKosh) and 5-step (NCERT) models upfront so learners are not tripped by step-count MCQs. | `facts2_A_3.csv` (`A6.6f1` vs `A6.6f2`)
- `A3.5f13` | Duplicates V.A. Graicunas's Span of Control formula already covered in richer detail in `A3.11f2`, and notes a source PDF typo ('W.A. Graicunas'). Keep `A3.11f2` as canonical and cross-reference from `A3.5f13` so learners always see 'V.A. Graicunas'. | `facts2_A_1.csv` (`A3.5f13`) vs `facts2_A_2.csv` (`A3.11f2`)
