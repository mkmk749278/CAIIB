# ABFM_PLAN_A2 r1 — Part 2: Classes A09, A10, A11

## File Count & ID Verification

All 6 input CSV files for Part 2 (along with `to_gemini.md` and `ABFM_PATTERN_r1.txt`) were downloaded and verified row-by-row against the handoff specification. All 12 pack files across Parts 1–2 are accounted for in `to_gemini.md`; Part 2 covers the 6 files below:

| File | Expected Rows | Observed Rows | Expected Last ID | Observed Last ID | Status |
|---|---|---|---|---|---|
| `A09_facts.csv` | 44 | 44 | `A3.8f11` | `A3.8f11` | Verified |
| `A09_questions.csv` | 62 | 62 | `A3.8-18` | `A3.8-18` | Verified |
| `A10_facts.csv` | 26 | 26 | `A3.11f13` | `A3.11f13` | Verified |
| `A10_questions.csv` | 19 | 19 | `A5.4-26` | `A5.4-26` | Verified |
| `A11_facts.csv` | 42 | 42 | `A3.13f13` | `A3.13f13` | Verified |
| `A11_questions.csv` | 12 | 12 | `A3.12-6` | `A3.12-6` | Verified |

*Note on remaining pack files referenced in `to_gemini.md`*: Part 1 covers A06 (`A06_facts.csv` 29 rows / `A2.6f13`, `A06_questions.csv` 43 rows / `A2.6-10`), A07 (`A07_facts.csv` 33 rows / `A2.8f14`, `A07_questions.csv` 21 rows / `A2.8-16`), and A08 (`A08_facts.csv` 55 rows / `A3.5f13`, `A08_questions.csv` 23 rows / `A3.6-11`), bringing the full A06–A11 pack specification to 12 CSV files.

---

# Class A09 — Types of Organisation, Structures, Charts and Manuals (A3.6, A3.7, A3.8)

## 1. Goal & Opening

**Goal**: Distinguish formal and informal organisation, choose the right structural model (line, line-and-staff, functional, divisional, matrix, committee, project, mechanistic/organic, network/virtual, McKinsey 7-S), and read organisation charts and manuals accurately.

**Opening (Bank Story & A08 → A09 Bridge)**:
Answering A08's homework directly: *Your bank has now grouped departments, defined roles, and applied the principles of organising for its new Digital Lending Cell—but when the Regional Head asks whether to run it as a pure Line structure, a Line-and-Staff setup, or a Matrix team, and wants a single visual map showing who reports to whom, which structure should you choose and what documents record those reporting lines?*

Inside a large public-sector bank's Regional Office, the Regional Head launches a **Digital Lending Cell** to cut retail loan turnaround time. Pure **Line** gives fast vertical decisions, **Line-and-Staff** adds advisory risk/legal specialists without breaking unity of command, and **Matrix** pulls existing IT, Credit, and Marketing officers into a horizontal product team while keeping their functional heads—making **Matrix** strongest for multi-project digital delivery (provided conflict rules exist for dual bosses), with **Line-and-Staff** preferred where legal/compliance advice must stay separate from sanctioning authority. To record it on paper, the bank uses two linked documents: an **Organisation Chart** (the visual snapshot of formal reporting lines) and an **Organisation Manual** (the written rulebook of job descriptions, authority limits, and procedures). Meanwhile, officers already trade loan shortcuts over tea—showing the **informal organisation** working quietly beside the formal chart.

## 2. Steps

1. **Formal vs Informal Organisation — Nature, 6 Dimensions & Bureaucracy**
   *Link*: Before picking a structure for the Digital Lending Cell, the Regional Head must know the two organisations already living inside the office: the official one on paper and the social one in the canteen.
   Cover deliberate design vs spontaneous emergence, official reporting lines and rules vs invisible interpersonal network, accountability/compliance risks of bypassing formal channels, Weber's 5 elements of bureaucracy (specialization, command-and-control, span of control, centralization, formalization), and the 6 comparison dimensions (**Origin, Authority, Behaviour, Communication flow, Nature, Leadership** — memory hook: **O-A-B-C-N-L**, *"Officers Always Build Clear New Lines"*). Stress that management cannot abolish informal organisation and should recognize and leverage both.

2. **Merits, Limitations & the Grapevine**
   *Link*: Knowing both exist raises the practical question—what does each give the bank, and where does each hurt?
   Cover formal merits (easy fixation of responsibility, zero role ambiguity, unity of command, stability, compliance) and formal limitations (procedural delay, rigidity stifling initiative, neglecting interpersonal/psychological/social needs). Cover informal merits (faster communication, quick feedback, social needs, compensating for formal gaps — Keith Davis's "two blades of scissors") and demerits (rumours, resistance to change, group conformity pressure), plus **Grapevine** as the unofficial communication network.

3. **Classical Authority Structures — Line, Line-and-Staff, Functional, Committee & Project**
   *Link*: With formal rules accepted, the Regional Head asks who actually holds command inside the Digital Lending Cell—one boss, advisors, specialists, a group, or a temporary team?
   Cover **Line** (oldest, vertical command, unity of command, quick decisions), **Line-and-Staff** (vertical command + specialist advisors who do not give orders), **Functional** (F.W. Taylor — multiple specialist bosses, violates unity of command), **Committee** (collective group authority — balanced views vs delays, weak compromise, diffused accountability), and **Project** (temporary, time-limited structure that disbands on completion).

4. **Departmental Structures — Functional Silos vs Divisional & Geographic**
   *Link*: As the bank scales beyond one cell into multiple products and zones, it must decide whether to group staff by skill or by product/region.
   Cover **Functional** (credit under Credit Head, HR under HR Head — specialization, economies of scale, easy training, but creates silos/functional empires and inflexibility) versus **Divisional** (self-contained multifunctional profit centers — easy accountability and expansion, but duplicates functions and risks siloed independence) and note **Geographic** as an extension of divisional by region (linked with Step 6).

5. **Matrix & Team-Based Structures — The Dual-Boss Trade-Off**
   *Link*: Functional silos slowed the Digital Lending Cell; divisional duplication costs too much—so the bank tries overlaying a horizontal product team onto its vertical departments.
   Cover **Matrix** (dual/multiple reporting to both functional head and project manager; violates classic unity of command; enables flexible use of existing specialists across multiple projects) and **Team-based horizontal structures** (faster horizontal information sharing, coordination, and integration, requiring interpersonal conflict-management skills).

6. **Modern & Alignment Models — Mechanistic vs Organic, Tall vs Flat, Network/Virtual & McKinsey 7-S**
   *Link*: Why does one structure work for routine branch cash handling while another fits fintech digital lending? Environment and alignment decide.
   Cover **Burns & Stalker** (20 English/Scottish industrial firms): **Mechanistic** (stable, rigid, vertical communication, high formalization, centralized) vs **Organic** (unstable/dynamic, flat, participatory, fewer rules, wider spans). Contrast **Vertical (tall)** vs **Horizontal (flat)** structures. Cover **Geographic** (divisional extension), **Networked team** ("soft structure"), and **Virtual/Boundaryless** (ICT-dependent, minimal physical HQ, outsourced/dispersed teams, e.g., Uber/Airbnb/Dell — cost savings vs isolation/trust gaps). Finish with **McKinsey 7-S Framework**: **3 Hard S's** (`Strategy, Structure, Systems`) and **4 Soft S's** (`Shared Values, Style, Staff, Skills`), with `Shared Values` at the center (originally "Superordinate Goals", Waterman, Peters & Phillips 1980). Memory hook: **"3 Hard = S-S-S (Strategy, Structure, Systems); 4 Soft = Shared Values + Skills + Style + Staff."**

7. **Organisation Charts — Types, Line Conventions, Management Levels & Limitations**
   *Link*: Now that the structure is chosen, the Regional Head wants a single visual map showing who reports to whom.
   Cover definition (diagrammatic snapshot of formal hierarchy, not the structure itself and not informal ties/exact authority quantum). Teach **line codes**: **unbroken** = line authority, **broken** = staff position, **dotted** = advisory committee. Teach **chart types**: **Vertical** (top-to-down pyramid, showing 3 classic levels: Top, Middle e.g. branch/division heads, Frontline/supervisory), **Horizontal** (left-to-right sideways pyramid), **Circular** (concentric circles reducing rigid vertical superiority feelings), and **Master vs Supplementary** (enterprise-wide vs detailed unit chart). Memory hook for line codes: **"Solid Commands, Broken Advises, Dotted Suggests."**

8. **Organisation Manuals & Culture Complementarity**
   *Link*: A box-and-line chart only shows *who* reports to *whom*—it cannot spell out sanction limits, SOPs, or unwritten branch habits.
   Cover the 3 manual types (**Policy** = broad action limits, **Operations** = established methods/standards, **Organisation** = departmental duties/relationships), limitations (high prep cost and time, rigidity, reduced initiative, needs periodic updates), and how manuals codify formal roles while **organisational culture** (shared tacit assumptions) guides unwritten day-to-day behavior—both complement each other.

## 3. Depth

- **Step 1 (Formal vs Informal — 6 Dimensions & Risks)**: **Asked often — slow with example** (12 mapped qids; `A3.6-1` recalled 7× across 4 cycles, `A3.6-2` 2×, `A3.6-17` 2×).
- **Step 2 (Merits, Limitations & Grapevine)**: **Asked often — slow with example** (8 mapped qids; reinforces `A3.6-1` case study, plus targeted MCQ traps like `A3.6-23`, `A3.6-24`).
- **Step 3 (Classical Structures — Line, Line-and-Staff, Functional, Committee, Project)**: **Asked often — slow with example** (7 mapped qids; `A3.7-1` Line & Staff recalled 7× across 3 cycles, `A3.6-9` case study 2×).
- **Step 4 (Functional vs Divisional & Geographic)**: **Asked often — slow with example** (4 mapped qids; `A3.7-6` recalled 2× plus Suraksha Bank case items `A3.7-14`, `A3.7-18`).
- **Step 5 (Matrix & Team-Based Structures)**: **Asked often — slow with example** (7 mapped qids; Suraksha Bank case `A3.7-15/16/19/20`, `A3.7-3`, `A3.7-9`, `A3.7-22`).
- **Step 6 (Mechanistic/Organic, Tall/Flat, Network/Virtual, McKinsey 7-S)**: **Asked once — one clear line** (6 mapped qids, mostly 1× each; `A3.7-10` 2×; `A3.7-21` 7-S recalled 1×).
- **Step 7 (Organisation Charts — Types, Lines & Levels)**: **Asked often — slow with example** (12 mapped qids; `A3.8-1` 5×, `A3.8-2` 3×, `A3.8-3` 3×, `A3.8-5` 2×).
- **Step 8 (Organisation Manuals & Culture)**: **Asked once — one clear line** (5 mapped qids; `A3.8-4` 2×, remaining 4 qids 1× each).

## 4. Confusions

1. **Formal vs Informal Organisation** — *Test*: Designed by rules with official accountability & scalar chain = Formal; spontaneous social ties with group-chosen leader & grapevine = Informal.
2. **Line vs Staff Authority** — *Test*: Issues direct orders down the chain = Line (unbroken line); gives specialist advice without commanding line staff = Staff (broken line).
3. **Functional vs Divisional Structure** — *Test*: Groups similar jobs (all IT together, no duplication, silo risk) = Functional; groups all functions around one product/region as a profit center (duplicates functions) = Divisional.
4. **Organisation Chart vs Organisation Manual (and Actual Structure)** — *Test*: Visual snapshot of who reports to whom (never shows informal ties or authority quantum) = Chart; written book of duties, limits & SOPs = Manual.
5. **Hard S's vs Soft S's (McKinsey 7-S)** — *Test*: Strategy, Structure, Systems = 3 Hard S's; Shared Values (center), Skills, Style, Staff = 4 Soft S's.

## 5. Mind Map

- **Centre**: `A09 Organisation & Maps`
  - **Formal vs Informal**
    - `Deliberate rules, accountability`
    - `Spontaneous ties, grapevine`
    - `Six NCERT dimensions`
    - `Weber five bureaucracy elements`
    - `Neglects social needs`
  - **Classical Structures**
    - `Line: vertical command`
    - `Line-Staff: command plus advice`
    - `Functional: multiple specialist bosses`
    - `Committee: collective group authority`
    - `Project: temporary delivery team`
  - **Modern Structures**
    - `Divisional: profit center units`
    - `Geographic: regional divisional extension`
    - `Matrix: dual-boss reporting`
    - `Mechanistic: stable, tall, rigid`
    - `Organic: dynamic, flat, flexible`
    - `Virtual: ICT-linked dispersed teams`
    - `McKinsey 7-S: 3H, 4S`
  - **Charts**
    - `Snapshot, not structure`
    - `Unbroken: line authority`
    - `Broken: staff position`
    - `Dotted: advisory committee`
    - `Vertical, horizontal, circular`
    - `Master vs supplementary`
    - `Top, middle, frontline`
  - **Manuals**
    - `Policy: broad limits`
    - `Operations: methods, standards`
    - `Organisation: departmental duties`
    - `Costly, rigid, updatable`
    - `Complements unwritten culture`

## 6. Sums

No numerical sums in this class's facts.

## 7. Case & Practice

**5-Mark Case Study**: *Narmada Commercial Bank* reorganises its retail lending wing. Earlier, IT, Credit, and Marketing worked in separate silos reporting only to their own functional heads, delaying digital loan launches by months. To speed delivery, the bank overlays a **Digital Loan Squad** where each officer reports to both their functional head and the Squad Leader. HR publishes a new diagram using **unbroken lines** for branch sanctioning authority, **broken lines** for Legal advisors, and **dotted lines** for the Risk Advisory Committee. Officers also rely on an unofficial WhatsApp group to hear policy rumours before circulars arrive.

1. *What major limitation did the bank's earlier functional silo setup cause?* — **Answer**: Functional empires, inflexibility, and poor cross-departmental coordination that delayed product launches.
2. *Which organisation structure does the Digital Loan Squad represent, and what classic principle does it violate?* — **Answer**: Matrix structure (dual reporting to functional head and project/squad leader), which violates **unity of command**.
3. *On the new chart, what do the unbroken, broken, and dotted lines signify?* — **Answer**: Unbroken = line command authority; broken = staff advisory position; dotted = advisory committee function.
4. *Which management level sits at the branch-head layer implementing plans and allocating resources?* — **Answer**: Middle management (between Top strategy managers and Frontline supervisors).
5. *What risk arises if branch officers act on the WhatsApp rumour group instead of formal channels?* — **Answer**: Confusion in accountability and risk of regulatory non-compliance (lack of official audit trail).

**5 Past-Exam Style Questions (covering points outside the case)**:
1. *In **McKinsey's 7-S Framework**, `Systems` belongs to which group, and which element sits at the center?* — **Answer**: `Systems` is one of the 3 **Hard S's** (Strategy, Structure, Systems); **Shared Values** sits at the center among the 4 Soft S's (Shared Values, Style, Staff, Skills).
2. *Which statement is UNTRUE about a formal organisation: (a) consciously designed, (b) unity of command, (c) no predetermined chain of command, (d) avoids role duplication?* — **Answer**: **(c)** is untrue — "no predetermined chain of command" describes informal organisation.
3. *According to Burns and Stalker's study of 20 industrial firms, which structure suits a rapidly changing technology environment?* — **Answer**: **Organic structure** (flatter hierarchy, participatory communication, fewer rules, wider spans).
4. *Which type of chart places top executives at the center with equal-status positions equidistant on the same ring to reduce feelings of vertical superiority?* — **Answer**: **Circular (concentric) chart**.
5. *How does a **Policy Manual** differ from an **Operations Manual**?* — **Answer**: A Policy Manual states broad courses of action and limits; an Operations Manual documents established work methods and standards.

## 8. Homework

*You have picked the Matrix structure and drawn the chart and manual for the Digital Lending Cell—but when the Regional Head gives the Cell Manager the target of approving 1,000 digital loans a month, how far can authority be delegated downward without losing ultimate accountability, and how many officers can one manager actually supervise directly before communication turns chaotic?* (Answered inside A10's opening story.)

## Machine-Checked Coverage Table (A09)

```csv
lesson,step,fids,qids
A09,1,A3.6f1 A3.6f2 A3.6f17 A3.6f18,A3.2-1 A3.6-1 A3.6-2 A3.6-4 A3.6-14 A3.6-15 A3.6-16 A3.6-17 A3.6-20 A3.6-21 A3.6-26 A3.8-14
A09,2,A3.6f4 A3.6f5 A3.6f7 A3.6f8 A3.6f9 A3.6f16,A3.6-3 A3.6-12 A3.6-13 A3.6-19 A3.6-22 A3.6-23 A3.6-24 A3.6-25
A09,3,A3.6f10 A3.6f11 A3.6f12 A3.6f13 A3.6f14 A3.7f1 A3.7f14,A3.6-9 A3.6-18 A3.7-1 A3.7-4 A3.7-5 A3.7-12 A3.8-13
A09,4,A3.7f5 A3.7f6 A3.7f7,A3.7-6 A3.7-14 A3.7-18 A3.7-24
A09,5,A3.6f15 A3.7f8 A3.7f9,A3.7-3 A3.7-9 A3.7-15 A3.7-16 A3.7-19 A3.7-20 A3.7-22
A09,6,A3.7f2 A3.7f3 A3.7f4 A3.7f10 A3.7f11 A3.7f12 A3.7f13 A3.7f15,A3.1-8 A3.7-2 A3.7-10 A3.7-13 A3.7-21 A3.8-15
A09,7,A3.8f1 A3.8f2 A3.8f3 A3.8f4 A3.8f5 A3.8f6 A3.8f7 A3.8f10,A3.6-5 A3.6-7 A3.7-11 A3.8-1 A3.8-2 A3.8-3 A3.8-5 A3.8-10 A3.8-11 A3.8-12 A3.8-17 A3.8-18
A09,8,A3.8f8 A3.8f9 A3.8f11,A3.8-4 A3.8-6 A3.8-7 A3.8-9 A3.8-16
A09,SAME,A3.6f3 A3.6f6,
D3.4,MOVE,,A3.6-6
```

*Notes*: `A3.6f3` repeats `A3.6f1` (formal org definition) and `A3.6f6` repeats `A3.6f2` (spontaneous informal org). `A3.6-6` asks about SEBI's 3 categories of Alternative Investment Funds (`D3.4f1`) and belongs in Module D (`D3.4`).

---

# Class A10 — Authority, Responsibility and the Key Issues in a Structure (A3.10, A3.11)

## 1. Goal & Opening

**Goal**: Distinguish authority from power (including French & Raven's 5 bases), apply delegation and parity rules without losing accountability, separate centralisation from decentralisation, compute Graicunas's span of control, and diagnose key structural issues.

**Opening (Bank Story & A09 → A10 Bridge)**:
Answering A09's homework directly: *Head Office can delegate loan-sanctioning authority downward (for example, trained branch managers approving eligible retail loans up to Rs 15 lakh within policy limits), but ultimate **accountability cannot be delegated**—the Regional Head and Head Office still answer to regulators and the Board. As for how many officers one manager can supervise directly, **Span of Control** has a mathematical ceiling: adding just one extra direct report from 5 to 6 more than doubles potential superior-subordinate relationships from **100 to 222** under Graicunas's formula.*

Picture a Zonal Office running retail credit across 6 hub branches. The Zonal Manager gives sanction limits to Branch Managers (**delegation**), realizes a senior risk analyst influences decisions without issuing orders (**expert power** vs **formal authority**), keeps treasury and risk policy at Head Office while decentralizing branch loans (**centralisation vs decentralisation**), and checks whether adding a 6th direct report breaks supervision (**Graicunas's formula**).

## 2. Steps

1. **Authority vs Power — Nature, Types & Three Theories**
   *Link*: Before transferring authority to branch managers, the Zonal Manager separates the formal right attached to a chair from personal influence.
   Cover **Authority** (legitimate positional right to give orders and expect compliance) vs **Power** (broader ability to influence behavior or results; specialists can hold expert power without command authority). Cover **3 Types of Authority** (`Line`, `Staff`, `Functional`) and **3 Theories/Sources** (`Formal` positional, `Acceptance` subordinate acceptance, `Competence` technical expertise).

2. **French & Raven's Five Bases of Power**
   *Link*: If power is broader than formal authority, where else does influence come from inside a bank?
   Teach all 5 bases in contrast: **Reward** (valued incentives/recognition — can trigger transactional calculation), **Coercive** (punish/withhold — risks alienation), **Legitimate** (positional right to be obeyed), **Referent** (admiration/identification — charisma), and **Expert** (specialized knowledge held and shared). Memory hook: **R-C-L-R-E** (*"Real Chiefs Lead Respectfully with Expertise"*).

3. **Delegation of Authority — Three Elements, Flow, Parity & Barriers**
   *Link*: Knowing what authority is, the Zonal Manager must pass part of it downward so branches do not wait on Head Office for every retail loan.
   Teach the **3 Elements in order**: (1) **Assignment of duties**, (2) **Granting of authority**, (3) **Creation of accountability**. Show directional flow: **Authority flows downward; Responsibility and Accountability flow upward** — and ultimate **accountability CANNOT be delegated**. Cover **Parity of Authority and Responsibility** (mismatch causes misuse or helplessness), **Barriers** (fear of losing power, low confidence in subordinates, fear of exposure, poor briefing), and the **Rs 15 lakh retail loan bank case**.

4. **Centralisation vs Decentralisation (vs Delegation)**
   *Link*: When Head Office delegates Rs 15 lakh limits systematically across all trained branches rather than one officer, delegation becomes policy—decentralisation.
   Contrast **Delegation** (mandatory in all orgs, narrow superior-subordinate scope) vs **Decentralisation** (optional top-management policy dispersing decision-making to lowest levels — not mere physical dispersion of offices). Cover the bank pattern: **routine branch credit sanctions decentralized for speed; treasury, risk policy, and strategic capital centralized at Head Office.** Explicitly warn against the wrong printed claim that "formal banks are centralized and informal orgs are decentralized."

5. **Span of Control — Wide (Flat) vs Narrow (Tall) & Determinants**
   *Link*: Once branches hold local authority, the Zonal Manager asks how many Branch Managers one supervisor can manage directly.
   Define **Span of Control (Span of Management)** as the number of subordinates supervised directly. Contrast **Wide span** (flat, fewer levels, lower overhead, empowering) vs **Narrow span** (tall, more levels, closer supervision, communication difficulty, higher payroll cost). Cover determinants: nature/variety of activities, time per activity, and manager/subordinate capability (no fixed universal number).

6. **V.A. Graicunas's Span of Control Formula (Numerical Heart)**
   *Link*: Why does a manager suddenly feel overwhelmed after adding just one more direct report? Graicunas's math explains why.
   Teach the formula `R = n(2^(n-1) + n - 1)` broken into 3 relationship types: **Direct Single** `n`, **Cross** `n(n - 1)`, and **Direct Group** `n(2^(n-1) - 1)`. Highlight the classic CAIIB trap: moving from `n = 5` to `n = 6` raises headcount by 20% but **more than doubles relationships from 100 to 222**. (Worked twice in Section 6.)

7. **Key Structural Issues & Contingency Design**
   *Link*: Beyond authority and span, five structural realities decide whether the Zonal Office thrives or stalls during growth.
   Cover **Mechanistic chain of command**, **Formalization** (definition of roles — distinct from centralization), **Internal vs External Complexity** (products/tech/HR/processes vs markets/suppliers/customers/stakeholders), **Structural Inertia** (systemic resistance to changing architecture), **Matrix Conflict** (dual bosses) & **Line-vs-Staff Conflict** (structural perception/authority-responsibility clashes), **Alfred Chandler's "Structure Follows Strategy"** (growth/diversification pushes functional → multi-divisional/SBU), and **Joan Woodward's core technology** (unit/small-batch, mass production, continuous process) plus size and environmental uncertainty.

## 3. Depth

- **Step 1 (Authority vs Power — Nature, Types & Theories)**: **Asked often — slow with example** (`A3.10-2` 2×, `A3.10-3` 1×).
- **Step 2 (French & Raven's 5 Bases of Power)**: **Asked once — one clear line** (`A5.4-22` 1×, `A5.4-26` 1×).
- **Step 3 (Delegation — 3 Elements, Flow, Parity, Barriers)**: **Asked often — slow with example** (`A3.10-1` 3×, `A3.10-4` 1×).
- **Step 4 (Centralisation vs Decentralisation)**: **Asked often — slow with example** (5 taught qids + `A3.11-4` CHECK 2×).
- **Step 5 (Span of Control — Flat vs Tall & Staffing)**: **Asked once — one clear line** (5 qids, 1× each, incl. `A3.11-7` numerical).
- **Step 6 (Graicunas's Formula)**: **Asked often — slow with example** (`A3.11-1` 2× in 2026-12, flagged as frequent CAIIB numerical).
- **Step 7 (Structural Issues, Chandler & Woodward)**: **Never asked — one line/card** (0 direct qids in A10 pack; syllabus coverage).

## 4. Confusions

1. **Delegation vs Decentralisation** — *Test*: Compulsory superior-to-subordinate transfer (narrow scope) = Delegation; optional org-wide policy pushing decisions to lower levels = Decentralisation.
2. **Authority vs Accountability (Flow)** — *Test*: Flows downward and can be delegated = Authority; flows upward and can NEVER be delegated = Accountability.
3. **Formalization vs Centralisation** — *Test*: How tightly roles/rules are written = Formalization; which management level makes decisions = Centralisation.
4. **Wide Span vs Narrow Span** — *Test*: Many subordinates, flat chart, fewer layers, lower payroll = Wide; few subordinates, tall chart, more layers, higher payroll = Narrow.
5. **Legitimate vs Referent vs Expert Power** — *Test*: Positional right = Legitimate; personal admiration = Referent; shared specialized knowledge = Expert.

## 5. Mind Map

- **Centre**: `A10 Authority & Span`
  - **Authority & Power**
    - `Line, Staff, Functional`
    - `Formal, Acceptance, Competence`
    - `Reward: incentives, recognition`
    - `Coercive: penalties, alienation`
    - `Legitimate: positional right`
    - `Referent: personal admiration`
    - `Expert: shared knowledge`
  - **Delegation**
    - `Assign duties first`
    - `Grant matching authority`
    - `Create upward accountability`
    - `Parity of authority-responsibility`
    - `Accountability never delegated`
    - `Fear barriers block`
  - **Central vs Decentral**
    - `Central: top-level decisions`
    - `Decentral: lower-level policy`
    - `HO keeps treasury`
    - `Branches sanction retail`
    - `Not physical dispersion`
  - **Span of Control**
    - `Wide equals flat`
    - `Narrow equals tall`
    - `Determinants: task variety`
    - `Graicunas: n=5 gives 100`
    - `Graicunas: n=6 gives 222`
  - **Structural Issues**
    - `Formalization vs centralization`
    - `Internal, external complexity`
    - `Structural inertia resists`
    - `Line-staff built-in conflict`
    - `Chandler: structure follows strategy`
    - `Woodward: technology contingencies`

## 6. Sums

### Sum 1: Graicunas's Span of Control (Regional Manager Scenario)
A Regional Manager currently supervises **`n = 5`** Branch Managers directly. Head Office proposes adding **1 more Branch Manager** (`n = 6`). Calculate total potential relationships for both `n = 5` and `n = 6`, and the percentage jump (basic calculator only: `+ − × ÷`).

* **Method 1 — Formula `R = n × (2^(n−1) + n − 1)`**:
  - For **`n = 5`**: `2^(5−1) = 2^4 = 2 × 2 × 2 × 2 = 16`.
    `R = 5 × (16 + 5 − 1) = 5 × 20 = 100` relationships.
  - For **`n = 6`**: `2^(6−1) = 2^5 = 2 × 2 × 2 × 2 × 2 = 32`.
    `R = 6 × (32 + 6 − 1) = 6 × 37 = 222` relationships.
  - Headcount increase = `(6 − 5) ÷ 5 × 100 = 20%`.
  - Relationship increase = `(222 − 100) ÷ 100 × 100 = 122 ÷ 100 × 100 = 122%` (more than doubles!).

* **Method 2 — Component Sum Check**:
  - For **`n = 5`**:
    - Direct Single = `n` = `5`
    - Cross = `n × (n − 1)` = `5 × 4` = `20`
    - Direct Group = `n × (2^(n−1) − 1)` = `5 × (16 − 1)` = `5 × 15` = `75`
    - Total = `5 + 20 + 75 = 100` ✓
  - For **`n = 6`**:
    - Direct Single = `6`
    - Cross = `6 × 5` = `30`
    - Direct Group = `6 × (32 − 1)` = `6 × 31` = `186`
    - Total = `6 + 30 + 186 = 222` ✓

*(Quick reference check: `n = 3` → `18`; `n = 4` → `44`.)*

### Sum 2: Average Span of Control Staffing Allocation
A Zonal Processing Hub has **`420` clerical staff** and **`14` supervisors**. Out of these, **`3` senior supervisors** handle **`18` clerks each**, and **`4` mid-level supervisors** handle **`22` clerks each**. How many clerks does each **remaining** supervisor handle on average?

* **Method 1 — Subtraction & Division**:
  - Clerks handled by first group = `3 × 18 = 54`.
  - Clerks handled by second group = `4 × 22 = 88`.
  - Remaining clerks = `420 − 54 − 88 = 278`.
  - Remaining supervisors = `14 − 3 − 4 = 7`.
  - Average per remaining supervisor = `278 ÷ 7 = 39.71` clerks (exact: `39` remainder `5`, meaning 5 supervisors handle `40` clerks and 2 handle `39`).

* **Method 2 — Reverse Total Check**:
  - `54 + 88 + (5 × 40) + (2 × 39) = 142 + 200 + 78 = 420` clerks ✓

## 7. Case & Practice

**5-Mark Case Study**: *Dakshin Bharat Bank* authorizes trained branch managers to sanction eligible retail loans up to **Rs 15 lakh** within Head Office policy limits, while keeping treasury operations, risk policy, and strategic capital allocation strictly at Head Office. One Branch Manager delegates document verification to a junior officer, holds back signing rights, and still blames the junior officer when an audit query lands on the Branch Manager's desk. Meanwhile, the Zonal Head manages `4` branch heads directly and plans to bring `2` more under direct supervision.

1. *What organisational change occurred when trained branches received Rs 15 lakh sanction limits?* — **Answer**: Greater **decentralisation** of decision-making authority (systematic downward delegation within policy caps), while Head Office keeps oversight and centralized strategic/treasury functions.
2. *Was the Branch Manager right to blame the junior officer and disclaim accountability?* — **Answer**: **No** — authority can be delegated, but ultimate **accountability cannot be delegated**; the delegating manager remains answerable.
3. *If a manager assigns heavy target responsibility without granting commensurate sanction authority, which principle is violated?* — **Answer**: **Parity of Authority and Responsibility** (causes helplessness).
4. *When the Zonal Head grows from `n = 4` to `n = 6` direct reports, by how many total relationships do interactions jump under Graicunas?* — **Answer**: From `44` (`4 × (8 + 4 − 1)`) to `222` (`6 × (32 + 6 − 1)`), an increase of **178** relationships.
5. *Which classic phrase from Alfred Chandler explains why a growing bank shifts from functional silos to multi-divisional SBUs?* — **Answer**: **"Structure Follows Strategy."**

**5 Past-Exam Style Questions (covering points outside the case)**:
1. *Match French & Raven's 4 power bases: (1) Legitimate, (2) Coercive, (3) Reward, (4) Expert with (a) bonuses/recognition, (b) specialized knowledge shared, (c) positional rank/right, (d) fear of penalties.* — **Answer**: 1-c, 2-d, 3-a, 4-b.
2. *Which theory of authority argues that formal authority fails unless subordinates actually accept the order?* — **Answer**: **Acceptance theory** of authority (alongside Formal and Competence theories).
3. *Distinguish **internal complexity** from **external complexity**.* — **Answer**: Internal = products, technologies, HR, processes, structure; External = markets, suppliers, customers, stakeholders.
4. *What is **structural inertia**?* — **Answer**: Persistent systemic resistance to changing an organisation's architectural features (not individual laziness).
5. *Name the three types of core technology in Joan Woodward's contingency framework.* — **Answer**: Unit/small-batch, mass production, and continuous process.

## 8. Homework

*Now that your bank has delegated loan authority downward and redesigned spans of control across its Zonal Hub, veteran officers push back against the new reporting lines and branch culture—what kind of organisational culture are you facing, how do you move the team through change without reverting to old habits, and how do you handle the resulting conflict?* (Answered inside A11's opening story.)

## Machine-Checked Coverage Table (A10)

```csv
lesson,step,fids,qids
A10,1,A3.10f3 A3.10f4,A3.10-2 A3.10-3
A10,2,A3.10f5 A3.10f6 A3.10f7 A3.10f8 A3.10f9,A5.4-22 A5.4-26
A10,3,A3.10f1 A3.10f2 A3.10f10 A3.10f11 A3.10f13,A3.10-1 A3.10-4
A10,4,A3.10f12 A3.11f13,A3.7-7 A3.7-8 A3.10-5 A3.11-2 A3.11-8
A10,5,A3.11f1 A3.11f3 A3.11f4,A3.7-17 A3.7-23 A3.11-5 A3.11-6 A3.11-7
A10,6,A3.11f2,A3.11-1
A10,7,A3.11f5 A3.11f6 A3.11f7 A3.11f8 A3.11f9 A3.11f10 A3.11f11 A3.11f12,
A08,MOVE,,A3.11-3
A10,CHECK,,A3.11-4
```

*CHECK explanation*: `A3.11-4` contains a wrong printed source statement claiming *"Formal organizations like banks are centralized; informal organizations are decentralized"* — formal vs informal is unrelated to centralization/decentralization, and banks routinely decentralize authority (e.g., branch loan limits). `A3.11-3` cites `A3.1f8; A3.2f3; A3.2f5; A3.6f1` (none in A10 facts) and belongs in A08.

---

# Class A11 — Culture, Change and Conflict in an Organisation (A3.9, A3.12, A3.13)

## 1. Goal & Opening

**Goal**: Identify Schein's culture layers and Cameron & Quinn's 4 CVF cultures, sequence Lewin's, Kotter's, and Bridges' change models (plus resistance strategies), and classify conflict types, Thomas-Kilmann styles, Follett's approaches, and negotiation concepts.

**Opening (Bank Story & A10 → A11 Bridge)**:
Answering A10's homework directly: *When your bank delegates authority downward and reshapes spans of control, veteran officers resist because they are moving out of a rule-bound **Hierarchy Culture** into a faster, target-driven **Market** and collaborative **Clan** mix. To prevent them from reverting to old habits, you guide the transition through **Lewin's Unfreeze → Change → Refreeze** (backed by **Kotter's 8 steps** and **Bridges' psychological transition stages**), and resolve the friction using **constructive task conflict** and **collaborative/integrative** problem-solving rather than silencing dissent.*

During a regional core-banking and branch-restructuring rollout, three bank branches react differently: one treasures tight rule-books and zero errors, one runs morning team huddles and mentoring, and a third chases quarterly targets aggressively—illustrating **culture**, **planned change**, and **conflict** all inside one rollout.

## 2. Steps

1. **Organisational Culture — Schein's Definition, Three Layers & Strong Culture**
   *Link*: Before forcing new reporting lines onto the branches, HR must see what sits *below* the posters on the branch wall.
   Cover **Ed Schein's definition** (pattern of shared tacit assumptions learned by a group), **Schein's 3 layers** (**Artifacts** = visible surface dress/layout, **Espoused Values** = stated beliefs/slogans, **Basic Assumptions** = deepest unconscious layer), **culture & leadership as two sides of the same coin**, **Strong Culture** (high agreement + high intensity), and early socialization (family/school shaping acceptance of hierarchy).

2. **Cameron & Quinn's Competing Values Framework (4 Cultures — NOT Conflict!)**
   *Link*: Once HR looks beneath the surface, it discovers four distinct culture profiles across the bank's units.
   Teach the 2×2 grid: **Clan** (internal + flexible — team huddles, mentoring, empowerment, participatory decisions), **Adhocracy** (external + flexible — innovation, risk-taking, future vision), **Hierarchy** (internal + stable/control — efficiency, process/cost control, precision), and **Market** (external + stable/control — competing, shareholder value, speedy results). **Trap alert**: examiners substitute a bogus **"Conflict Culture"** for **Market Culture**! Memory hook: **C-A-H-M** (*"Calm Bankers Always Hit Markets"* — **C**lan, **A**dhocracy, **H**ierarchy, **M**arket).

3. **Forces for Change & Kurt Lewin's 3-Step Ice-Cube Model**
   *Link*: Knowing the branch culture explains *why* change hurts—now how do you actually unstick old habits?
   Cover **forces for structural change** (external economic/social/political/legal environment, new technology/automation/IT, worker psycho-social shifts) and **Kurt Lewin's 3 steps** with the **ice-cube analogy** (solid ice → **liquid** → reshaped → solid): **(1) Unfreezing** (melt solid cube into **liquid**, disrupt norms), **(2) Changing/Moving** (training, discussions, town halls to reshape), **(3) Refreezing** (solidify via aligned resources, policies, routines so staff do not revert). Mention Lewin's Force Field Analysis (driving vs restraining forces).

4. **John Kotter's 8-Step Change Model (In Exact Order)**
   *Link*: Lewin gives the 3-phase arc; for a large multi-branch bank rollout, Kotter expands it into 8 actionable steps you must execute in sequence.
   Teach as a **bank turnaround story in exact order**: (1) **Sense of urgency** → (2) **Guiding coalition** (cross-area ambassadors) → (3) **Develop vision & strategy** (scope/reason/benefit) → (4) **Communicate the vision** → (5) **Empower broad-based action / remove obstacles** → (6) **Generate short-term wins** (prove tangible benefits) → (7) **Consolidate gains & produce more change** → (8) **Anchor new approaches in the culture**. Memory hook: **U-C-V-C-E-W-C-A** (*"Urgent Coalitions Vision Clearly; Empower Wins, Consolidate, Anchor"*). Note resistance rises when staff lack involvement or clarity of urgency/vision.

5. **Bridges' Transition Model, OD & Overcoming Resistance (Kotter & Schlesinger)**
   *Link*: External memos change org charts overnight, but people change *psychologically* much more slowly—and sometimes fight back.
   Cover **William Bridges' Transition Model** (internal psychological transition): **(1) Endings / Letting Go**, **(2) The Neutral Zone** (confusion/repatterning), **(3) The New Beginning** (acceptance, new identity, renewed energy). Note **Organisation Development (OD)** emergent approaches (**Appreciative Inquiry** & **Complex Adaptive Systems**) vs planned top-down models. Cover **Kotter & Schlesinger's 6 strategies** to overcome resistance: *Education & Communication, Participation & Involvement, Facilitation & Support, Negotiation & Agreement, Manipulation & Co-optation, and Explicit/Implicit Coercion* (risky last resort).

6. **Organisational Conflict — Types, Interactionist View & Follett's 3 Approaches**
   *Link*: Even with great change management, disagreements flare between Credit and Sales over the new targets—not all conflict is bad!
   Cover **3 Conflict Types**: **Task** (*WHAT* — content/goals), **Process** (*HOW* — best way to work; can improve performance), and **Relationship** (*WHO* — personal attacks; harmful/reactive). Cover the **Interactionist View** (moderate functional task conflict counters groupthink; zero conflict breeds apathy/stagnation; dysfunctional relationship conflict harms collaboration). Finish with **Mary Parker Follett's 3 approaches**: *Dominance, Compromise, Integration* (win-win problem rearrangement — distinct from Compromise).

7. **Thomas-Kilmann 5 Conflict Styles & Negotiation (Distributive, Integrative, BATNA)**
   *Link*: When the Branch Manager steps into a dispute, which style and bargaining posture should they pick?
   Teach the **Thomas-Kilmann Conflict Mode Instrument (1974)** along **Assertiveness × Cooperativeness**: **Competing** (high assert, low coop — win-lose), **Collaborating** (high/high — win-win, satisfies both fully), **Compromising** (moderate/moderate — splits the difference), **Avoiding** (low/low — sidestep/withdraw; *watch out*: IGNOU p. 20 mislabels Avoiding as cooperative!), and **Accommodating** (low assert, high coop — self-sacrifice). Teach **Distributive bargaining** (zero-sum, positions, low info sharing, short-term) vs **Integrative bargaining** (win-win, congruent interests, high info sharing, long-term) and **BATNA** (*Best Alternative to a Negotiated Agreement*, Fisher & Ury — guides when to accept or walk away).

## 3. Depth

- **Step 1 (Schein's Culture Layers & Strong Culture)**: **Asked once — one clear line** (`A3.9-1` 1×).
- **Step 2 (CVF 4 Cultures — NOT Conflict!)**: **Asked often — slow with example** (4 taught qids + `A3.9-5` CHECK; total 5 CVF questions across 2024–2026!).
- **Step 3 (Forces & Lewin's 3-Step Ice-Cube Model)**: **Asked often — slow with example** (4 mapped qids: `A3.12-2`, `A3.12-3`, `A3.12-5`, `A3.12-6`).
- **Step 4 (Kotter's 8-Step Model)**: **Asked once — one clear line** (`A3.12-1` 1× in 2025-06 — teach exact sequence clearly).
- **Step 5 (Bridges, OD & 6 Resistance Strategies)**: **Asked once — one clear line** (`A3.12-4` 1× in 2026-12).
- **Step 6 (Conflict Types, Interactionist & Follett)**: **Never asked — one line/card** (0 qids in A11 pack).
- **Step 7 (Thomas-Kilmann 5 Styles & Negotiation/BATNA)**: **Never asked — one line/card** (0 qids in A11 pack).

## 4. Confusions

1. **Market Culture vs Bogus "Conflict Culture" (CVF)** — *Test*: The 4 real CVF cultures are Clan, Adhocracy, Hierarchy, Market; "Conflict Culture" is always a wrong distractor.
2. **Clan vs Adhocracy vs Market vs Hierarchy** — *Test*: Internal + flexible = Clan; External + flexible = Adhocracy; Internal + stable = Hierarchy; External + stable = Market.
3. **Lewin's 3 Stages vs Bridges' 3 Stages** — *Test*: External planned change (*Unfreeze, Change, Refreeze*) = Lewin; internal psychological transition (*Endings, Neutral Zone, New Beginning*) = Bridges.
4. **Collaborating vs Compromising (and Accommodating vs Avoiding)** — *Test*: Collaborating/Integration fully satisfies both (high/high); Compromising splits the difference (mid/mid); Accommodating = low assert/high coop (self-sacrifice); Avoiding = low/low (withdraw).
5. **Task vs Process vs Relationship Conflict** — *Test*: WHAT = Task; HOW = Process; WHO (personal attack) = Relationship.

## 5. Mind Map

- **Centre**: `A11 Culture, Change, Conflict`
  - **Culture**
    - `Artifacts: visible surface`
    - `Espoused values: stated`
    - `Basic assumptions: unconscious`
    - `Strong: agreement, intensity`
    - `Clan: internal, flexible`
    - `Adhocracy: external, flexible`
    - `Hierarchy: internal, stable`
    - `Market: external, stable`
  - **Planned Change**
    - `Lewin: Unfreeze, Change, Refreeze`
    - `Ice melts to liquid`
    - `Kotter: urgency to anchor`
    - `Remove obstacles before wins`
    - `Bridges: Endings, Neutral, Beginning`
    - `OD: emergent informal change`
    - `Coercion: risky last resort`
  - **Conflict & Bargaining**
    - `Task: WHAT; Process: HOW`
    - `Relationship: WHO, harmful`
    - `Follett: Dominance, Compromise, Integration`
    - `Competing: high-low forcing`
    - `Collaborating: high-high win-win`
    - `Compromising: mid-mid split`
    - `Avoiding: low-low withdraw`
    - `Accommodating: low-high self-sacrifice`
    - `Distributive: zero-sum positions`
    - `Integrative: shared interests`
    - `BATNA: walk-away benchmark`

## 6. Sums

No numerical sums in this class's facts.

## 7. Case & Practice

**5-Mark Case Study**: *Suryodaya Bank* restructures its branch network to speed SME approvals. Branch A is comfortable with strict rule-books and zero deviations; Branch B runs daily team huddles, coaching, and mentoring. When new reporting lines are announced by memo alone, staff resist heavily. A senior consultant advises melting old habits into a **liquid** state before reshaping, and tells the MD not to celebrate small early wins too soon without embedding the changes in policies and culture.

1. *Which Competing Values Framework (CVF) cultures do Branch A and Branch B represent?* — **Answer**: Branch A = **Hierarchy Culture** (internal, stable, process control); Branch B = **Clan Culture** (internal, flexible, collaborative, mentoring).
2. *Which change-model stage does melting solid habits into a "liquid" state describe?* — **Answer**: **Unfreezing** (Step 1 of Kurt Lewin's 3-step ice-cube model).
3. *Under Kotter's 8-step model, which two steps follow **generating short-term wins (Step 6)**?* — **Answer**: **Step 7: Consolidate gains and produce more change** and **Step 8: Anchor new approaches in the culture**.
4. *What core challenge does staff resistance to altered reporting lines represent?* — **Answer**: **Organisational change management** (resistance rises when employees lack involvement or clear urgency/vision).
5. *Which Kotter & Schlesinger resistance strategy should be treated ONLY as a risky last resort?* — **Answer**: **Explicit/Implicit Coercion**.

**5 Past-Exam Style Questions (covering points outside the case)**:
1. *Which of the following is NOT one of the four cultures in Cameron & Quinn's Competing Values Framework: Clan, Adhocracy, Conflict, Hierarchy?* — **Answer**: **Conflict** (the real 4th culture is **Market**).
2. *Name the three stages of William Bridges' Transition Model in order.* — **Answer**: (1) **Endings / Letting Go**, (2) **The Neutral Zone**, (3) **The New Beginning**.
3. *In Ed Schein's 3-layer model of culture, which layer is the deepest and unconscious?* — **Answer**: **Basic Assumptions** (below Artifacts and Espoused Values).
4. *Under the Thomas-Kilmann Conflict Mode Instrument (1974), how is **Avoiding** positioned on assertiveness and cooperativeness?* — **Answer**: **Unassertive AND Uncooperative** (low/low — sidestepping/withdrawing).
5. *What does **BATNA** stand for, and who coined it?* — **Answer**: **Best Alternative to a Negotiated Agreement**, coined by **Fisher and Ury**.

## 8. Homework

*Now that your bank's structure, delegated authority, spans of control, culture, and change plan are ready, the empty boxes on your Organisation Chart still need the right people—how should the bank forecast, recruit, select, train, and appraise staff to fill those roles?* (Bridge to **A12: Staffing**.)

## Machine-Checked Coverage Table (A11)

```csv
lesson,step,fids,qids
A11,1,A3.9f2 A3.9f3 A3.9f4 A3.9f9 A3.9f10,A3.9-1
A11,2,A3.9f1 A3.9f5 A3.9f6 A3.9f7 A3.9f8 A3.9f11,A3.6-10 A3.9-2 A3.9-3 A3.9-4
A11,3,A3.12f1 A3.12f3 A3.12f4 A3.12f5 A3.12f6 A3.12f16,A3.12-2 A3.12-3 A3.12-5 A3.12-6
A11,4,A3.12f2 A3.12f7 A3.12f8 A3.12f9 A3.12f10 A3.12f11,A3.12-1
A11,5,A3.12f12 A3.12f15 A3.12f17,A3.12-4
A11,6,A3.13f2 A3.13f3 A3.13f4 A3.13f13 A3.13f14,
A11,7,A3.13f1 A3.13f5 A3.13f6 A3.13f7 A3.13f8 A3.13f9 A3.13f10 A3.13f11 A3.13f12,
A11,SAME,A3.12f13 A3.12f14,
A11,CHECK,,A3.9-5
```

*CHECK explanation*: `A3.9-5` omits the MCQ option text/letters in the source CSV, so choosing between B and C cannot be verified from the row alone (conceptually, CVF's 4 cultures are Clan, Adhocracy, Hierarchy, and Market, not Conflict). `A3.12f13` repeats `A3.12f1` (Lewin) and `A3.12f14` repeats `A3.12f2` (Kotter).

---

## End-of-Part Note (A09–A11)

- **Forward dependencies (needs something taught later)**: `A3.6-6` (SEBI's 3 categories of AIFs, `D3.4f1`) belongs later in Module D (`D3.4`); `A3.10-5` briefly cross-references `A6.3f8` (control visibility), and `A3.8-7` previews organisational culture (fully taught in A11), both harmless forward/backward teasers.
- **Load balance (too full or too thin)**: **A09 is dense** (44 facts, 62 questions / 89 recalls) — consider keeping Steps 1–2 brisk or splitting Charts & Manuals if spoken runtime exceeds target; **A10 is well-balanced** (26 facts, 19 questions + 2 numerical sums); **A11 is fact-heavy on Conflict (`A3.13`, 14 facts, 0 recalls) and light on questions overall** (12 recalls), so keep Steps 6–7 crisp as card-level summaries.
