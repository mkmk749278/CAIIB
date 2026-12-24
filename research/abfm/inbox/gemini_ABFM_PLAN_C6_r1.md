# ABFM_PLAN_C6 r1 — Part 1 of 2 (Classes C17 and C18)

## Input File Verification (Full Pack C17 to C20)

- `C17_facts.csv`: **24 rows**, last id `C5.13f8` (matches expected 24 / `C5.13f8`).
- `C17_questions.csv`: **2 rows**, last id `C5.13-1` (matches expected 2 / `C5.13-1`).
- `C18_facts.csv`: **22 rows**, last id `C5.14f8` (matches expected 22 / `C5.14f8`).
- `C18_questions.csv`: **25 rows**, last id `C5.14-11` (matches expected 25 / `C5.14-11`).
- `C19_facts.csv`: **39 rows**, last id `C6.4f8` (matches expected 39 / `C6.4f8`).
- `C19_questions.csv`: **40 rows**, last id `C6.4-19` (matches expected 40 / `C6.4-19`).
- `C20_facts.csv`: **29 rows**, last id `C6.7f10` (matches expected 29 / `C6.7f10`).
- `C20_questions.csv`: **20 rows**, last id `C6.7-1` (matches expected 20 / `C6.7-1`).

*(This file is Part 1 of 2 and covers **C17** and **C18**. Part 2 (`from_gemini_ABFM_PLAN_C6_r1_part2.md`) covers **C19** and **C20** plus the pack-wide end review.)*

---

# Class C17: Partners without marriage, holding companies, and after the deal

**Syllabus sub-topics:** `C5.10`, `C5.11`, `C5.13`

## 1. Goal & Opening

- **Goal:** Choose between a contractual alliance, a joint venture, or a holding-subsidiary pyramid, and steer post-merger integration so promised synergies do not evaporate after closing.
- **Opening (Module C story):** After C16's look at hostile bids and borrowed-money buyouts, Rohini Shenoy sits with Padmini and Akash at Kudla Foods' Mangaluru plant and asks a quieter question: *"Suppose Nazeer and I do not merge Kudla Foods into Malnad Provisions at all. Could we simply share Malnad's distribution trucks, or float a 50-50 snack company together, or let Malnad sit above Kudla as a holding company while Kudla keeps its own name and 300 staff?"* Akash replies that Mandovi Bank lends very differently to a contract partner, a 50-50 JV, and a subsidiary. Padmini draws three boxes on the board and adds a warning: whether they marry or stay partners, signing the paper is only half the work—the real value is won or lost in the first 100 days after the deal.

## 2. Steps (6 Steps)

### Step 1 — Strategic Alliances vs. Joint Ventures: partnering without a full merger

- **Link from opening:** Rohini asked whether she and Nazeer can work together without selling Kudla Foods outright; first separate a contract handshake from a jointly owned company.
- **Depth:** **Never asked yet in PYQs, core syllabus** — teach cleanly in one crisp comparison card + one short example using Kudla Crisp distribution.
- **Teaching flow (Padmini's sentence -> example -> terms):**
  - Padmini's sentence: *"A strategic alliance shares work by contract with no new company; a joint venture creates a jointly controlled vehicle where both sides put in capital and share profit, loss, and control."*
  - Cover `C5.10f1`, `C5.10f2`, `C5.10f3`: non-equity strategic alliances (licensing, franchising, co-marketing, contract manufacturing, R&D consortia) are faster and easier to exit; equity JVs align long-term incentives when heavy dedicated capex is needed. A simple supply contract or franchise is NOT a JV because it lacks joint control and shared residual risk.
  - Cover `C5.10f4`, `C5.10f6`: cross-border JVs help foreign entrants navigate FDI sectoral caps, licensing, and local distribution (e.g., insurance, defence, telecom in India) while Indian partners gain technology and global brands. Under **Companies Act 2013 s. 2(6)**, an *associate company* includes a JV company, and *significant influence* means control of **at least 20% of total voting power** (post-2017 Amendment; old trap: "total share capital") or participation in business decisions under an agreement; Ind AS 28 accounts for associates and JVs via the **equity method**.
  - **When this road leads you wrong:** Treating a 50-50 split as a guarantee of harmony—without exit math, two equal owners stall on the first disagreement.

### Step 2 — Writing a JV Agreement that survives deadlock and break-ups

- **Link from Step 1:** Once two partners form a JV, Akash asks what happens when Nazeer wants to reinvest every rupee while Rohini wants dividends—how does the contract break a tie?
- **Depth:** **Never asked yet in PYQs, practical syllabus** — teach as a crisp checklist card with one legal rule to remember.
- **Teaching flow:**
  - Cover `C5.10f5`, `C5.10f7`: key JV clauses cover capital contribution, reserved matters (veto rights), IP/tech licensing, non-compete, dividend policy, deadlock resolution (shotgun, Russian roulette, buy-sell clauses), and exit options (put/call, ROFR, drag-along, tag-along).
  - Crucial Indian law rule: JV Shareholders' Agreement (SHA) terms **must be incorporated into the JV company's Articles of Association (AoA)** to be enforceable against the company; if SHA and AoA conflict, AoA prevails.
  - Why alliances fail: diverging partner goals, asymmetric learning (one partner absorbs IP and exits), cultural friction, and reinvestment vs. dividend disputes.
  - **When this road leads you wrong:** Leaving deadlock and buyout pricing out of the AoA—the company freezes while courts sort out a private SHA.

### Step 3 — Holding Companies & Subsidiaries: control without merging

- **Link from Step 2:** Suppose Nazeer does not want a 50-50 deadlock—he wants Malnad Provisions to control Kudla Foods while keeping Kudla's separate brand, FSSAI licences, and limited liability. That is a holding-subsidiary structure.
- **Depth:** **Asked once (`C5.13-1`, 2025-06)** — teach slowly with clear statutory thresholds and the Ind AS 110 three-part test.
- **Teaching flow:**
  - Padmini's sentence: *"A holding company sits above a subsidiary by controlling its Board or more than half its voting power—no 100% ownership and no merger of the two balance sheets."*
  - Cover `C5.13f1`, `C5.13f2`, `C5.13f6`, `C5.13f7`:
    - **Companies Act 2013 s. 2(46) & s. 2(87):** Holding company controls subsidiary via Board composition or **strictly more than 50% (>50%) of total voting power** (including chain control through intermediate subsidiaries; exactly 50% is NOT a subsidiary unless Board control exists).
    - **Pure holding company** (investments only; large ones may need RBI Core Investment Company / CIC registration) vs. **operating-cum-holding company** (runs its own business plus subsidiary stakes).
    - Advantage over merger: buys shares directly without target general-body merger approval and keeps separate brands and licences; minority shareholders remain and appear as **Non-Controlling Interest (NCI)** in consolidated accounts.
  - Cover `C5.13f8`: **Ind AS 110 (paras 6–7)** three-element control test—investor controls investee if and only if it has **(1) power** over investee, **(2) exposure/rights to variable returns**, and **(3) ability to use power to affect those returns** (para B74 de facto agent wording amended Aug 12, 2026 w.e.f. 1 Apr 2026). Even >50% voting power does not equal control if substantive regulatory/court control negates power (para B37).
  - **When this road leads you wrong:** Assuming 50% exactly creates a subsidiary, or assuming >50% voting power automatically means control under Ind AS 110 even when a court/regulator holds power.

### Step 4 — Pyramiding, Layer Caps, Ring-Fencing, and the Holding-Company Discount

- **Link from Step 3:** Akash asks how much money Malnad actually needs to control a subsidiary—and whether Mandovi Bank can seize Malnad's Shivamogga factories if a subsidiary defaults.
- **Depth:** **Asked once (`C5.13-1`, 2025-06) + worked numerical (`C5.13f9`)** — teach with the worked pyramid sum and bank credit perspective.
- **Teaching flow:**
  - Padmini's sentence: *"Own 51% of a middle company that owns 51% of an operating company, and a quarter of the equity controls the whole business—but you only keep a quarter of its profit."*
  - Run **Sum 1 (Pyramid control vs. real profit share)** on the board (`C5.13f9`).
  - Cover `C5.13f3`: **Companies (Restriction on Number of Layers) Rules, 2017** cap vertical layers of subsidiaries at **2 layers** for prescribed classes—**exempting banks, systemically important NBFCs, insurance companies, and government companies**.
  - Cover `C5.13f4`: **Risk ring-fencing**—separate legal personality shields the parent and sister subsidiaries from one subsidiary's insolvency unless the parent gives a corporate guarantee (which Akash's bank often demands!) or the corporate veil is pierced.
  - Cover `C5.13f5`: **Holding company discount (20%–50% below Sum-of-the-Parts NAV)** caused by double taxation of dividends/gains, indirect access to operating cash flows, and capital-allocation/governance risk.
  - **When this road leads you wrong:** Valuing a listed holding company at 100% of its subsidiaries' market cap without subtracting HoldCo debt and the holding-company discount, or reading 51% chain control as 51% claim on profit.

### Step 5 — Managing Acquisitions: Three Phases, Due Diligence, and Winner's Curse

- **Link from Step 4:** Whether Malnad buys 51% as a holding company or 100% in a merger, Padmini turns to the execution side: what must happen *before* signing so Nazeer does not overpay or buy hidden trouble?
- **Depth:** **Never asked directly yet, essential bridge to PMI** — concise story sequence with a memory hook.
- **Teaching flow:**
  - Cover `C5.11f2`, `C5.11f4`, `C5.11f6`:
    - **Three phases of acquisition management** (Memory hook: **"Check – Lock – Mesh"** = Pre-acquisition screening & due diligence -> Deal structuring & closing -> Post-Merger Integration). Most M&A value destruction happens in **Phase 3 (PMI)**, not at signing.
    - **Six-pillar Due Diligence** before binding price is locked: Financial, Legal/Regulatory, Tax, Commercial/Market, Operational/IT, and HR/Cultural. Findings feed into price adjustments, representations & warranties, and indemnities.
    - **Winner's Curse:** in a competitive auction, the winning bidder is often the one that most overestimated synergies, locking in negative NPV on Day 1. Antidote: set a hard walk-away ceiling price before bidding.
  - **When this road leads you wrong:** Auditing only past financial statements while missing off-balance-sheet lawsuits, IT incompatibility, or customer concentration—or inventing "strategic" intangibles mid-auction to beat a rival bid.

### Step 6 — Post-Merger Integration (PMI): Haspeslagh-Jemison Modes, Talent, Synergy Tracking & the SBI Merger

- **Link from Step 5:** Signing is done and the cheque is cleared—now Rohini's 300 workers walk in on Day 1. How should Malnad integrate Kudla Foods without breaking what made *Kudla Crisp* special?
- **Depth:** **Asked once (`C5.11-1`, SBI associate-banks merger)** — teach slowly on the SBI example and the 4-mode grid.
- **Teaching flow:**
  - Cover `C5.11f1`, `C5.11f3`: **Haspeslagh & Jemison (1991)** 2×2 grid based on *Strategic Interdependence* and *Organizational Autonomy* (Memory hook: **A-P-S-H** — *"Absorb the similar, Preserve the fragile, Symbiosis for two-way learning, Hold the distant"*):
    - **Absorption:** High interdependence, Low autonomy (full merge of systems/teams).
    - **Preservation:** Low interdependence, High autonomy (keep target independent to protect talent/brand).
    - **Symbiosis:** High interdependence, High autonomy (gradual mutual learning).
    - **Holding:** Low interdependence, Low autonomy (financial control only).
  - Cover `C5.11f5`, `C5.11f7`: Dedicated **Integration Management Office (IMO)** for Day-1 readiness and 100-day milestones; immediate HR communication (reporting lines, pay continuity, stay bonuses, ESOP roll-overs) to stop top-talent flight; track realized cost savings, cross-sell, working capital release, and capex against the investment case for **2–3 years** with named synergy owners.
  - Cover `C5.11f8` (`C5.11-1`): **SBI Associate Banks & Bharatiya Mahila Bank merger (effective 1 April 2017)** — five associate banks (SBBJ, SBH, SBM, SBP, SBT) + BMB merged into SBI (pre-merger SBI ₹27.1 trillion vs. ₹7.5 trillion for the five associates). Biggest post-merger operational challenges: **integrating employees/HR across legacy entities** and **managing elevated combined NPAs**.
  - **When this road leads you wrong:** Forcing full **Absorption** on a creative or brand-led target that needed **Preservation**, or stopping synergy tracking the day the ledgers merge.

## 3. Confusions (4 Pairs)

1. **Strategic Alliance vs. Joint Venture:** A strategic alliance is purely contractual with no new entity; a JV creates a jointly controlled vehicle with pooled capital and shared residual risk. *One-line test:* Did the partners form a jointly controlled entity or share residual profit/loss? If no, it is an alliance, not a JV.
2. **SHA vs. Articles of Association (AoA) in an Indian JV:** Officers assume a signed Shareholders' Agreement overrides the company's AoA. *One-line test:* In Indian corporate law, AoA prevails over an inconsistent SHA—put veto and deadlock clauses into the AoA.
3. **Pyramid Control (51% × 51%) vs. Profit Ownership:** Owning 51% of a 51% subsidiary gives full board control at each tier, NOT 51% of the operating profit. *One-line test:* Multiply the stakes down the chain (`0.51 × 0.51 = 26.01%`) to find the parent's true profit share; the rest (`73.99%`) is NCI.
4. **Companies Act 2-Layer Cap vs. Regulated Financial Entities:** Officers apply the 2-layer subsidiary cap to every company. *One-line test:* Banks, systemically important NBFCs, insurers, and government companies are exempt from the 2-layer cap.

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Alliances, HoldCos & PMI
  - **Alliances & JVs**
    - Contractual non-equity alliance
    - Jointly controlled equity JV
    - 20% voting power test
    - Ind AS 28 equity
    - AoA overrides conflicting SHA
    - Deadlock needs buyout clause
  - **Holding Companies**
    - Board or >50% votes
    - Ind AS 110 three-part
    - Max 2 subsidiary layers
    - Banks and insurers exempt
    - Risk ring-fencing shield
    - 20%–50% HoldCo discount
    - Pyramid multiplies control
  - **Acquisition Phases**
    - Check, Lock, Mesh
    - Six-pillar due diligence
    - Walk-away beats winner's curse
  - **Post-Merger Integration**
    - IMO runs 100-day plan
    - Absorption vs Preservation modes
    - Symbiosis and Holding modes
    - Day-1 talent retention
    - Track synergies 2–3 years
    - SBI 2017 HR, NPAs

## 5. Sums (Worked Twice on Basic Calculator)

### Sum 1 — Pyramid Control vs. Real Profit Share & NCI (`C5.13f9`)

- **Question:** Suppose Malnad Provisions sets up a 2-tier holding structure over a new operating snack subsidiary (equity ₹200 crore, annual net profit ₹40 crore). A middle company (100% equity-funded) buys 51% of the operating company, and Malnad buys 51% of the middle company. (a) How much equity does Malnad put up to control ₹200 crore? (b) What is Malnad's real share of the ₹40 crore profit, and what is the total Non-Controlling Interest (NCI)?
- *(Pause for learner)*
- **Basic calculator key presses (Method 1 — Step down each tier):**
  - Middle company outlay: `200` `×` `51` `%` `=` **₹102 crore**
  - Malnad outlay: `102` `×` `51` `%` `=` **₹52.02 crore**
  - Operating-company outsiders' profit (49%): `40` `×` `49` `%` `=` **₹19.60 crore**
  - Middle company's profit share (51%): `40` `×` `51` `%` `=` **₹20.40 crore**
  - Middle-company outsiders' profit (49% of ₹20.40 cr): `20.40` `×` `49` `%` `=` **₹9.996 crore**
  - Malnad's real profit share (51% of ₹20.40 cr): `20.40` `×` `51` `%` `=` **₹10.404 crore**
  - Total NCI: `19.60` `+` `9.996` `=` **₹29.596 crore**
- **What it means for the price/control:** With just ₹52.02 crore (26.01% of equity), Malnad controls ₹200 crore of operating assets—but 73.99% of the profit belongs to outside minority shareholders.
- **Second way to check:** Combined effective stake = `0.51` `×` `0.51` `=` `0.2601` (26.01%). Malnad outlay = `200` `×` `0.2601` `=` **₹52.02 crore**. Malnad profit = `40` `×` `0.2601` `=` **₹10.404 crore**. Total NCI = `40` `−` `10.404` `=` **₹29.596 crore**. Matches!

*(Board check on textbook pyramid `C5.13f9`: ₹1,000 cr OpCo equity -> ₹510 cr MidCo -> ₹260.10 cr TopCo; ₹100 cr profit -> ₹26.01 cr TopCo + ₹73.99 cr NCI.)*

## 6. Case (5-Mark Style) & 5 Past-Exam Style Questions

### 5-Mark Case — Brahmani Pumps Limited (Cuttack, Odisha)

**Brahmani Pumps Limited** (Cuttack, Odisha), led by CEO **Pradeep Mohanty**, wants to enter high-pressure solar pumps. It evaluates two options:

- **Option A (JV):** Form a 50:50 equity joint venture in Bhubaneswar with **Nordic Flow GmbH** (Germany), governed by a Shareholders' Agreement giving Brahmani veto rights over dividend payouts—though those veto clauses are not copied into the JV's Articles of Association.
- **Option B (Holding Pyramid & Acquisition):** Acquire 60% of **Kalinga Motors Private Limited** (Bhubaneswar, founder **Subhashree Dash**, equity ₹500 crore, annual profit ₹50 crore) through an equity-funded intermediate holding subsidiary in which Brahmani holds 60%. Kalinga Motors has an innovative R&D design team that thrives on independence, and Brahmani plans to integrate Kalinga immediately into Brahmani's rigid factory hierarchy on Day 1.

**Case Questions (5 × 1 mark):**

1. Under Option B, how much equity does Brahmani Pumps commit to control Kalinga Motors' ₹500 crore equity, and what is Brahmani's real share of Kalinga's ₹50 crore profit?
   - *Answer:* Outlay = `500 × 0.60 × 0.60` = **₹180 crore**. Real profit share = `50 × 0.36` = **₹18 crore** (total NCI = `₹20 cr + ₹12 cr` = **₹32 crore**).
2. Does Option B's two-tier subsidiary chain violate the Companies (Restriction on Number of Layers) Rules, 2017?
   - *Answer:* **No**—Brahmani (parent) -> intermediate subsidiary (Layer 1) -> Kalinga Motors (Layer 2) is within the **maximum 2-layer** cap.
3. Under Option A, if Nordic Flow later votes to retain all profits contrary to the Shareholders' Agreement, can Brahmani enforce the SHA veto clause against the JV company?
   - *Answer:* **No**—in Indian corporate law, JV agreement clauses must be incorporated into the **Articles of Association (AoA)** to bind the company; where SHA and AoA conflict, AoA prevails.
4. Under Haspeslagh & Jemison's PMI framework, what mistake is Brahmani making by forcing immediate full Absorption on Kalinga Motors' autonomous R&D team, and which mode fits better?
   - *Answer:* Forcing **Absorption** (high interdependence, low autonomy) on a creative R&D team destroys talent; **Preservation** (or **Symbiosis** if gradual two-way sharing is needed) protects organizational autonomy.
5. If Kalinga Motors later defaults on a bank loan taken without a parent guarantee, can Kalinga's lenders automatically seize Brahmani Pumps' Cuttack factory?
   - *Answer:* **No**—separate legal personality creates **risk ring-fencing** shielding the parent's assets unless Brahmani gave a corporate guarantee or the corporate veil is pierced.

### 5 Past-Exam Style Questions (Untouched Points)

1. **Associate / JV voting threshold (`C5.10f6`):** Under Section 2(6) of the Companies Act, 2013 (post-2017 Amendment), "significant influence" in an associate or joint venture company requires control of at least:
   - *(a) 10% of paid-up share capital (b) 20% of total share capital (c) 20% of total voting power (d) 50% of total voting power.* **Answer: (c)** (post-2017 wording is *total voting power*, not total share capital).
2. **Ind AS 110 control test (`C5.13f8`, `C5.13-1`):** Which of the following is NOT one of the three mandatory elements of control under Ind AS 110 (paras 6–7)?
   - *(a) Power over the investee (b) Exposure or rights to variable returns (c) Ability to use power to affect returns (d) Holding 100% of equity share capital.* **Answer: (d)**.
3. **SBI Associate Banks merger (`C5.11f8`, `C5.11-1`):** What were the two biggest post-merger operational challenges after the 1 April 2017 merger of five SBI associate banks and Bharatiya Mahila Bank into SBI?
   - *Answer:* **Integrating employees/HR across legacy entities** and **managing elevated combined NPAs**.
4. **Winner's curse (`C5.11f6`):** In a competitive M&A auction, what causes the "winner's curse" and how do disciplined bidders prevent it?
   - *Answer:* The winning bidder is typically the one that **most overestimated target synergies**, locking in negative NPV; prevented by setting a firm **walk-away ceiling price** before bidding.
5. **Holding company discount (`C5.13f5`):** Why do listed holding companies typically trade at a 20%–50% discount to their Sum-of-the-Parts NAV?
   - *Answer:* **Double taxation** of dividends/capital gains, **lack of direct access** to operating subsidiaries' cash flows, and **governance/capital-allocation risk**.

## 7. Homework (Answered in C18 Opening)

- *"Suppose Malnad Provisions decides it already owns an unprofitable spice-packing unit it does not need before buying Kudla Foods—should it sell that unit for cash, list 20% of it in an IPO, or hand its shares free to Malnad's own shareholders? Which of the three brings cash into Malnad's bank account?"*

## 8. Machine-Checked Coverage Table (C17)

```
lesson,step,fids,qids
C17,1,C5.10f1 C5.10f2 C5.10f3 C5.10f4 C5.10f6,
C17,2,C5.10f5 C5.10f7,
C17,3,C5.13f1 C5.13f2 C5.13f6 C5.13f7 C5.13f8,C5.13-1
C17,4,C5.13f3 C5.13f4 C5.13f5 C5.13f9,
C17,5,C5.11f2 C5.11f4 C5.11f6,
C17,6,C5.11f1 C5.11f3 C5.11f5 C5.11f7 C5.11f8,C5.11-1
```

---

# Class C18: Letting go: divestitures and demergers

**Syllabus sub-topics:** `C5.12`, `C5.14`

## 1. Goal & Opening

- **Goal:** Distinguish partial sell-offs (slump sales), equity carve-outs, share buy-backs, and the three demerger forms (spin-off, split-off, split-up), and calculate their tax, debt, and shareholder-cost effects.
- **Opening (Module C story — answers C17 homework):** Akash answers the C17 homework right away: *"Selling the spice-packing unit outright for cash or listing 20% of it in an IPO brings cash in; handing its shares free to Malnad's own shareholders raises zero cash."* Nazeer nods—before Malnad Provisions approaches Mandovi Bank for a loan to buy Kudla Foods, his Board wants to shed an unrelated packaging unit to trim debt and remove the conglomerate discount dragging down Malnad's multiple. Padmini lays out the full menu of "letting go"—from selling a division for cash to splitting a company cleanly in two under the Companies Act and the Income-tax Act, 2025.

## 2. Steps (7 Steps)

### Step 1 — Why Let Go? Reverse Synergy & Partial Sell-Offs (Divestitures)

- **Link from opening:** Nazeer wants to shed a non-core unit before borrowing for Kudla Foods; first see why subtracting a division can actually *add* value.
- **Depth:** **Asked often (`C5.12-7`, `C5.12-8`, `C5.12-10`, 2025-06)** — teach slowly with the worked slump-sale sum.
- **Teaching flow:**
  - Padmini's sentence: *"When two businesses weigh each other down so the pieces are worth more apart than together, selling the odd piece unlocks value—that is reverse synergy."*
  - Cover `C5.12f7`, `C5.12f1`, `C5.12f2`, `C5.12f9`:
    - **Reverse synergy (negative synergy):** \$V_A + V_B > V_{AB}\$ — removes conglomerate discount, sharpens management focus, and lets each unit pick its own capital structure.
    - **Partial sell-off (divestiture):** outright sale of a division, subsidiary, or product line to a third party for cash or securities. Five practical reasons: (1) raise immediate liquidity / repay debt, (2) unlock reverse synergy, (3) shed chronically loss-making or underperforming units, (4) raise emergency funds, (5) comply with regulatory/antitrust directives. (Not always a distress sale!)
  - **When this road leads you wrong:** Assuming every divestiture signals financial distress—healthy companies routinely divest non-core divisions to unlock higher valuation multiples.

### Step 2 — Slump Sale: Lump-Sum Transfer & Net Worth as Deemed Cost

- **Link from Step 1:** If Malnad sells its packaging division as a running business for one lump sum, how does the Income-tax Act, 2025 tax the gain?
- **Depth:** **Asked often (`C5.12-6`, `C5.12-7`, `C5.12-8`) + worked numerical (`C5.12f11`)** — teach slowly with **Sum 1** on the board.
- **Teaching flow:**
  - Padmini's sentence: *"Sell a whole running unit for one lump-sum cheque without putting price tags on individual machines, and the tax law treats the unit's net worth as your cost."*
  - Cover `C5.12f8`, `C5.12f11`:
    - **Slump sale** under **Income-tax Act, 2025** (old s. 2(42C) IT Act 1961): transfer of one or more undertakings, by any means, for a **lump-sum consideration without values assigned to individual assets and liabilities**.
    - Tax computation under **IT Act 2025 Section 77** (old Section 50B): deemed cost of acquisition = **net worth of the undertaking** (not zero, not sale price!).
  - Run **Sum 1 (Partial sell-off / slump sale value unlock)** on the board.
  - **When this road leads you wrong:** Putting separate item-by-item prices on machines and land inside a slump-sale contract—that breaks slump-sale classification!

### Step 3 — Equity Carve-Out (Partial IPO): Cash In, Control Kept, Primary vs. Secondary

- **Link from Step 2:** Suppose Nazeer wants cash and a separate stock-market price for a fast-growing division, *without* giving up majority control—that is an equity carve-out.
- **Depth:** **Asked very often (`C5.12-1` ×4, `C5.12-2`, `C5.12-3`, `C5.12-5`, `C5.12-11`, `C5.12-14`, `C5.14-8`) + worked numerical (`C5.12f12`)** — teach slowly with **Sum 2** and the primary vs. secondary tax distinction.
- **Teaching flow:**
  - Padmini's sentence: *"List a 15% to 30% slice of a subsidiary to public investors: fresh cash comes in and the market puts a price tag on the unit, while the parent keeps over 50% control—and still carries residual risk."*
  - Cover `C5.12f3`, `C5.12f10`, `C5.12f12`:
    - **Equity carve-out (partial IPO):** creates a separate publicly traded entity by selling a minority stake (typically 15%–30%) to the public via IPO; parent retains majority (>50%) voting control and residual risk/liability (so it does **NOT** completely eliminate parent risk—direct PYQ `C5.12-3`!). Must follow SEBI (ICDR) Regulations norms.
    - **Primary carve-out** (subsidiary issues *new* shares): cash goes to the **subsidiary**, parent's share count is unchanged (diluted by larger denominator), **no immediate capital gains tax** on parent.
    - **Secondary carve-out** (parent sells *existing* shares): cash goes to the **parent**, parent's share count drops, **triggers capital gains tax** in the parent's hands.
  - Run **Sum 2 (Primary vs. Secondary Equity Carve-out)** on the board.
  - **When this road leads you wrong:** Claiming a carve-out eliminates parent liability/risk, or reducing the parent's stake to 80% when 20 lakh *new* shares were issued on top of 100 lakh old shares (`100/120 = 83.33%`, not 80%!).

### Step 4 — Share Buy-Back: Section 68 Caps & SEBI's August 2026 Open-Market Reintroduction

- **Link from Step 3:** What if a divestiture leaves a company with surplus cash and no better project? It can return cash by buying back its own shares.
- **Depth:** **Never asked yet in Module C PYQs, high-trap updated 2026 rule** — teach cleanly with the exact 10% / 25% / 2:1 numbers and the Aug 2026 SEBI update.
- **Teaching flow:**
  - Cover `C5.12f4`, `C5.12f5`, `C5.12f6`:
    - **Companies Act 2013 Section 68:** permissible sources = free reserves, securities premium, or proceeds of an earlier issue of a *different* kind of shares (never same kind; shares must be fully paid-up; cannot just borrow a bank loan bypassing s. 68).
    - **Section 68(2) caps:** max **25%** of aggregate paid-up capital + free reserves (**Board resolution up to 10%**; **Special Resolution up to 25%**); equity buy-back in any FY also capped at **25% of paid-up equity capital**; post-buyback **debt-to-(capital + free reserves) <= 2:1**; **1-year cooling-off** period between buy-backs.
    - **SEBI June 19, 2026 Board decision (effective 1 August 2026):** reintroduced **open-market buy-backs through stock exchanges** — max **66 working days**, **>= 40% utilization in first half**, **promoters barred**, no separate trading window. *(Old trap: older books claiming open-market buy-backs were permanently phased out from April 2025 are superseded!)*
  - **When this road leads you wrong:** Mixing up the 10% Board cap with the 25% Special Resolution cap, or answering that open-market buy-backs are banned in 2026.

### Step 5 — Demergers: Spin-Off vs. Split-Off vs. Split-Up

- **Link from Step 4:** Now compare the three ways to split a business directly to shareholders *without* selling it to an outside buyer.
- **Depth:** **Asked very often (`C5.1-12` ×2, `C5.5-3`, `C5.12-2`, `C5.12-4`, `C5.12-12`, `C5.12-13`, `C5.14-1` ×6, `C5.14-2`..`C5.14-7`, `C5.14-9`, `C5.14-11`)** — teach slowly using a 3-way story and memory hook.
- **Teaching flow:**
  - Memory hook: **"Spin = Keep + Free Bonus; Split-Off = Swap/Trade; Split-Up = Parent Gone."**
  - Cover `C5.14f5`, `C5.14f6`, `C5.14f7`, `C5.14f10`:
    - **Spin-off:** creates a new independent company and distributes its shares **pro-rata** to existing parent shareholders; **no cash inflow** to parent; **parent survives**; unlocks reverse synergy / removes conglomerate discount.
    - **Split-off:** parent shareholders **surrender (swap)** some or all of their parent shares to receive subsidiary shares; changes ownership proportions between parent and subsidiary (economically like a stock-for-stock repurchase).
    - **Split-up:** divides the entire parent into **two or more new independent companies**, distributes their shares to existing shareholders, and **dissolves/liquidates the original parent** (often used for family partitions or regulatory break-ups).
  - Briefly tie back to `C5.14-7` (exam contrast between demerger forms and horizontal/vertical mergers taught in C13–C15).
  - **When this road leads you wrong:** Saying the parent survives after a split-up, or claiming a spin-off raises cash for the parent.

### Step 6 — Tax-Neutral Demerger Rules (Companies Act ss. 230–232 & Income-tax Act 2025)

- **Link from Step 5:** A spin-off or split-up is only attractive if neither the company nor its shareholders get hit with capital gains tax or dividend tax. What conditions must the scheme pass?
- **Depth:** **Asked very often (`C5.14-1` ×6, `C5.14-2`..`C5.14-4`, `C5.1-12`, `C5.5-3`)** — teach as a crisp 4-point checklist.
- **Teaching flow:**
  - Cover `C5.14f1`, `C5.14f2`, `C5.14f3`:
    - **Companies Act 2013 ss. 230–232** (NCLT scheme) + **Income-tax Act, 2025 s. 2** tax-neutrality conditions:
      1. Transfer of one or more **self-contained business undertakings** on a **going-concern basis** (a bare plot of land does NOT qualify!).
      2. **All** relatable assets and liabilities transfer at **book value** (or Ind AS values).
      3. Resulting company issues shares **proportionately** to the demerged company's shareholders (cash-only consideration breaks tax neutrality!).
      4. Shareholders holding **>= 3/4ths (75%) in value** of the demerged company become shareholders of the resulting company.
    - Distribution of resulting-company shares to shareholders is **explicitly excluded from "dividend"** under s. 2 IT Act 2025.
  - **When this road leads you wrong:** Paying cash instead of proportionate shares, or trying to demerge a standalone parcel of land as an "undertaking."

### Step 7 — The Two Statutory Split Formulas: General Borrowings & Shareholder Cost

- **Link from Step 6:** Two practical bank-and-tax questions remain after a demerger: Akash asks how Mandovi Bank's *general* term loan is split between parent and newco, and a shareholder asks how to split her original purchase cost for future capital gains.
- **Depth:** **Asked in PYQs (`C5.14-1`, `C5.14-4`, `C5.12-12`) + worked numerical (`C5.14f9`)** — teach slowly with **Sum 3** (two formulas side by side, highlighting the different denominators!).
- **Teaching flow:**
  - Padmini's sentence: *"Two splits, two denominators: general loans follow gross asset value, while a shareholder's cost follows net book value over net worth."*
  - Cover `C5.14f4`: **General/multipurpose borrowings allocation:** \$\$N = K \times \frac{L}{M}\$\$ where \$K\$ = general borrowings, \$L\$ = transferred asset value, \$M\$ = total pre-demerger asset value (**ignore revaluation** in \$L\$ and \$M\$; specific loans raised solely for the undertaking move in full).
  - Cover `C5.14f8`, `C5.14f9`: **Shareholder cost of acquisition** under **Income-tax Act, 2025 s. 73 (Table Sl. No. 14–15, effective 1 Apr 2026; replacing s. 49(2C)/(2D) of IT Act 1961)**: \$\$X = \frac{A \times B}{C}\$\$ where \$A\$ = original share cost, \$B\$ = **net book value** of assets transferred, \$C\$ = **net worth** of demerged company before demerger (paid-up capital + general reserves). Original share cost becomes \$A - X\$. Total cost stays \$A\$.
  - Run **Sum 3 (Demerger Cost Split & General Borrowing Allocation)** on the board.
  - **When this road leads you wrong:** Splitting shareholder cost by listing-day market prices instead of net book value over net worth, or including revaluation surplus in \$L\$ and \$M\$.

*(Formula check: 3 formulas in C18—slump-sale net-worth gain, general borrowing \$N = K(L/M)\$, shareholder cost \$X = (A \times B)/C\$—with checks in between.)*

## 3. Confusions (5 Pairs)

1. **Spin-Off vs. Equity Carve-Out:** Both create a separate listed company from a division. *One-line test:* Spin-off gives shares free pro-rata to existing holders (zero cash raised, parent gives up ownership); Equity Carve-out sells 15%–30% to the public in an IPO (cash raised, parent keeps >50% control and residual risk).
2. **Spin-Off vs. Split-Off vs. Split-Up:** Officers mix up what happens to the parent and to shareholders' old shares. *One-line test:* Spin-off = parent survives, holders keep old + get new; Split-off = parent survives, holders *surrender* old to get new; Split-up = parent *dissolves* into two or more new companies.
3. **Primary vs. Secondary Equity Carve-Out:** Both sell shares of a subsidiary to the public. *One-line test:* Primary issues *new* shares (cash to subsidiary, no parent capital-gains tax, bigger denominator); Secondary sells *parent's old* shares (cash to parent, parent pays capital-gains tax).
4. **General Loan Split (\$L/M\$) vs. Shareholder Cost Split (\$B/C\$) in Demerger:** Both are statutory ratios. *One-line test:* General borrowings use *transferred assets / total assets* (ignoring revaluation); shareholder cost uses *net book value transferred / pre-demerger net worth*.
5. **Buy-Back 10% vs. 25% Cap & 2026 Open-Market Rule:** Officers confuse Board vs. shareholder limits or cite the old April 2025 ban. *One-line test:* Board up to 10%, Special Resolution up to 25% (debt-equity <= 2:1); SEBI reintroduced stock-exchange open-market buy-backs w.e.f. 1 August 2026 (max 66 working days, promoters barred).

## 4. Mind Map (Max 4 Words per Leaf)

- **Centre:** Divestitures & Demergers
  - **Partial Sell-Off**
    - Cash from third party
    - Reverse synergy unlocks value
    - Slump sale lump sum
    - IT Act 2025 s.77
    - Cost equals net worth
  - **Equity Carve-Out**
    - Partial IPO raises cash
    - Parent keeps >50% control
    - Residual risk stays parent
    - Primary: cash to sub
    - Secondary: tax on parent
  - **Share Buy-Back**
    - Companies Act s.68
    - Board 10%, SR 25%
    - Debt-equity max 2:1
    - Open market Aug 2026
    - 66 days, promoters barred
  - **Demerger Forms**
    - Spin-off: pro-rata, survives
    - Split-off: swap parent shares
    - Split-up: parent dissolves
  - **Demerger Tax & Math**
    - ss.230-232 going concern
    - Book value, >=75% holders
    - Not taxed as dividend
    - Loans: K × (L/M)
    - Cost: (A × B)/C

## 5. Sums (Worked Twice on Basic Calculator)

### Sum 1 — Partial Sell-Off (Slump Sale) Value Unlock (`C5.12f11`)

- **Question:** Suppose Malnad Provisions has total EBITDA of ₹100 crore, valued by the market at 6× (enterprise value ₹600 crore), and debt of ₹250 crore (equity ₹350 crore). It sells a non-core packaging division (EBITDA ₹20 crore, net worth ₹100 crore) as a slump sale for ₹180 crore (9×). Tax on the slump-sale gain is 12.5%, and the after-tax cash repays debt. What is the new equity value and net value unlocked?
- *(Pause for learner)*
- **Basic calculator key presses (Method 1 — Full valuation bridge):**
  - Slump-sale gain: `180` `−` `100` `=` **₹80 crore**
  - Tax at 12.5%: `80` `×` `12.5` `%` `=` **₹10 crore**
  - Net cash to repay debt: `180` `−` `10` `=` **₹170 crore**
  - New debt: `250` `−` `170` `=` **₹80 crore**
  - Remaining EBITDA: `100` `−` `20` `=` **₹80 crore** -> EV at 6×: `80` `×` `6` `=` **₹480 crore**
  - New equity value: `480` `−` `80` `=` **₹400 crore**
  - Value unlocked: `400` `−` `350` `=` **₹50 crore**
- **What it means for the price:** Selling a 6×-valued division at 9× creates ₹50 crore of shareholder wealth after tax and cuts debt by ₹170 crore.
- **Second way to check:** Multiple arbitrage = `20 × (9 − 6)` = `20 × 3` = **₹60 crore** minus tax **₹10 crore** = **₹50 crore**. Matches!

### Sum 2 — Primary vs. Secondary Equity Carve-Out (`C5.12f12`)

- **Question:** A subsidiary has 80 lakh shares, 100% owned by the parent. Public investors pay ₹250 per share for 20 lakh shares (₹50 crore). Compare parent's post-IPO stake and cash recipient under (a) Primary carve-out (new shares) vs. (b) Secondary carve-out (parent's existing shares).
- *(Pause for learner)*
- **Basic calculator key presses:**
  - Gross IPO proceeds: `20` `×` `250` `÷` `100` `=` **₹50 crore** (since 100 lakh = 1 crore)
  - (a) Primary (new shares): Total shares = `80` `+` `20` `=` `100 lakh`; Parent stake = `80` `÷` `100` `×` `100` `=` **80.00%**. Cash ₹50 cr goes to **subsidiary**; zero capital-gains tax on parent.
  - (b) Secondary (old shares): Parent keeps `80` `−` `20` `=` `60 lakh` of `80 lakh`; Parent stake = `60` `÷` `80` `×` `100` `=` **75.00%**. Cash ₹50 cr goes to **parent**; parent pays capital-gains tax on its gain.
- **What it means:** Control (>50%) stays with the parent in both cases, but only a secondary carve-out puts cash into the parent's hands and triggers capital-gains tax on the parent.
- **Second way to check:** Public stake in Primary = `20/100 = 20%` -> parent = `100% − 20% = 80%`. Public stake in Secondary = `20/80 = 25%` -> parent = `100% − 25% = 75%`. Matches!

### Sum 3 — Demerger Shareholder Cost Split & General Borrowing Allocation (`C5.14f4`, `C5.14f8`, `C5.14f9`)

- **Question:** An investor bought 200 shares of a parent company for ₹1,60,000. In a tax-neutral demerger, net book value of assets transferred is ₹200 crore and pre-demerger net worth of the parent is ₹800 crore. The parent also has ₹300 crore of general borrowings; total pre-demerger assets (excluding revaluation) are ₹1,500 crore, of which ₹450 crore move to the resulting company. Find (a) cost of new and old shares under IT Act 2025 s. 73, and (b) general borrowings allocated to the resulting company.
- *(Pause for learner)*
- **Basic calculator key presses:**
  - (a) Cost of resulting-company shares \$X\$: `160000` `×` `200` `÷` `800` `=` **₹40,000**; remaining cost of original parent shares = `160000` `−` `40000` `=` **₹1,20,000**.
  - (b) General borrowings allocated \$N\$: `300` `×` `450` `÷` `1500` `=` **₹90 crore** (parent retains `300 − 90` = **₹210 crore**).
- **What it means:** No cash enters the parent, the investor's total cost remains ₹1,60,000, and the bank's general loan splits strictly by pre-revaluation asset ratio.
- **Second way to check:** Net book value ratio = `200/800 = 0.25` (25%) -> `25% of 1,60,000 = ₹40,000` (75% = ₹1,20,000). Asset ratio = `450/1500 = 0.30` (30%) -> `30% of 300 = ₹90 crore`. Matches!

## 6. Case (5-Mark Style) & 5 Past-Exam Style Questions

### 5-Mark Case — Sabarmati Textiles & Chemicals Limited (Surat, Gujarat)

**Sabarmati Textiles & Chemicals Limited** (Surat, Gujarat), advised by CFO **Harshvardhan Patel**, runs two divisions:

- **Textiles** (EBITDA ₹60 crore; standalone peers trade at 10× EV/EBITDA)
- **Chemicals** (EBITDA ₹90 crore; standalone peers trade at 5× EV/EBITDA) Combined, the market values Sabarmati at 6× total EBITDA (net debt ₹150 crore, all general multipurpose borrowings; total pre-revaluation assets ₹1,000 crore, of which ₹400 crore belong to Textiles). Pre-demerger net worth is ₹600 crore; net book value of Textiles assets transferred is ₹240 crore. Harshvardhan compares two restructuring plans:
- **Plan 1 (Split-up):** Divide Sabarmati via an NCLT ss. 230–232 scheme into two separate listed companies (Textiles Co and Chemicals Co), distribute shares proportionately to 100% of shareholders, and dissolve Sabarmati.
- **Plan 2 (Spin-off of Textiles):** Transfer Textiles at book value to a new company (proportionate shares to 100% of shareholders) while Sabarmati continues running Chemicals. Investor **Kiranben Shah** holds shares of Sabarmati originally bought for ₹2,00,000.

**Case Questions (5 × 1 mark):**

1. Under Plan 1 (Split-up), what is Sabarmati's current equity value, its combined post-split-up equity value, and the conglomerate discount unlocked?
   - *Answer:* Current EV = `150 × 6 = ₹900 cr`, current equity = `900 − 150 = ₹750 cr`. Post-split-up EV = `(60 × 10) + (90 × 5) = 600 + 450 = ₹1,050 cr`, equity = `1,050 − 150 = ₹900 cr`. Conglomerate discount unlocked = **₹150 crore**.
2. What is the key legal difference for the original parent company between Plan 1 (Split-up) and Plan 2 (Spin-off)?
   - *Answer:* In Plan 1 (Split-up), Sabarmati **dissolves/ceases to exist**; in Plan 2 (Spin-off), Sabarmati **continues to exist** running Chemicals.
3. Under Plan 2, how much of Sabarmati's ₹150 crore general borrowings shifts to the resulting Textiles company?
   - *Answer:* \$N = 150 \times (400 / 1,000)\$ = **₹60 crore** (Sabarmati retains ₹90 crore).
4. Under Income-tax Act, 2025 s. 73, what is Kiranben Shah's cost of acquisition for her new Textiles shares and her remaining Sabarmati shares?
   - *Answer:* New Textiles shares \$X = 2,00,000 \times (240 / 600)\$ = **₹80,000**; remaining Sabarmati shares = **₹1,20,000**.
5. If Sabarmati instead paid cash (instead of proportionate shares) to 40% of its shareholders in Plan 2, would the demerger remain tax-neutral under the Income-tax Act, 2025?
   - *Answer:* **No**—tax-neutral demerger requires proportionate share issue to shareholders holding **>= 75% (three-fourths) in value** (only 60% would continue here, and cash consideration disqualifies tax neutrality).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Equity carve-out vs. spin-off risk (`C5.12-3`, `C5.12f1`):** A conglomerate lists 30% of its subsidiary (valued at ₹15,000 crore) via an equity carve-out IPO instead of a 100% spin-off. Which of the following is **NOT** an advantage of the carve-out?
   - *(a) Raises ₹4,500 crore gross IPO proceeds (b) Establishes a separate market price (c) Parent retains 70% majority control (d) Completely eliminates parent's residual liability and risk exposure.* **Answer: (d)**.
2. **Split-off mechanics (`C5.14f6`):** In which restructuring form do parent shareholders choose to surrender some or all of their parent shares in exchange for shares of a separated subsidiary?
   - *Answer:* **Split-off** (economically similar to a stock-for-stock repurchase, altering ownership proportions).
3. **Share buy-back caps (`C5.12f5`):** Under Section 68(2) of the Companies Act, 2013, what is the maximum share buy-back a Board of Directors can approve without a Special Resolution, and what is the maximum post-buyback debt-to-(capital + free reserves) ratio?
   - *Answer:* **10%** of paid-up equity capital and free reserves by Board resolution (25% with Special Resolution); post-buyback debt-to-capital+free-reserves ratio must not exceed **2:1**.
4. **SEBI 2026 open-market buy-back rule (`C5.12f6`):** Effective 1 August 2026, SEBI reintroduced open-market buy-backs through stock exchanges with which key conditions?
   - *Answer:* Maximum **66 working days**, at least **40% utilization in the first half**, **promoters barred**, and no separate trading window.
5. **Slump sale classification trap (`C5.12f8`, `C5.12-6`):** A company sells its logistics division as a going concern but attaches a schedule assigning individual sale prices to every truck and warehouse. Does this qualify as a slump sale under the Income-tax Act, 2025?
   - *Answer:* **No**—a slump sale requires a **lump-sum consideration without values assigned to individual assets and liabilities**.

## 7. Homework (Answered in C19 Opening)

- *"Malnad Provisions has now cleared its balance sheet and is ready to sit across the table from Rohini Shenoy to buy Kudla Foods. Before naming a price, should Nazeer propose buying Rohini's shares (stock sale) or buying Kudla's factory and brand out of the company (asset sale)—and why will Rohini and Nazeer pull in opposite directions?"*

## 8. Machine-Checked Coverage Table (C18)

```
lesson,step,fids,qids
C18,1,C5.12f1 C5.12f2 C5.12f7 C5.12f9,C5.12-7 C5.12-10
C18,2,C5.12f8 C5.12f11,C5.12-6 C5.12-8
C18,3,C5.12f3 C5.12f10 C5.12f12,C5.12-1 C5.12-2 C5.12-3 C5.12-5 C5.12-11 C5.12-14 C5.14-8
C18,4,C5.12f4 C5.12f5 C5.12f6,
C18,5,C5.14f5 C5.14f6 C5.14f7 C5.14f10,C5.12-4 C5.12-13 C5.14-5 C5.14-6 C5.14-7 C5.14-9 C5.14-11
C18,6,C5.14f1 C5.14f2 C5.14f3,C5.1-12 C5.5-3 C5.14-2 C5.14-3
C18,7,C5.14f4 C5.14f8 C5.14f9,C5.12-12 C5.14-1 C5.14-4
```

---

## NUMBERS WE ADDED (Part 1: C17–C18)

- *(Kudla Foods' baseline figures from `story.md` remain unchanged: sales ₹50 cr, EBITDA ₹10 cr, depreciation ₹2 cr, EBIT ₹8 cr, debt ₹10 cr, interest 10% = ₹1 cr, tax 25%, net profit ₹5.25 cr, cash ₹2 cr, 1 cr shares.)*
- **C17 (hypothetical "suppose" pyramid for Malnad Provisions):** Illustrative operating subsidiary equity ₹200 cr, annual net profit ₹40 cr; 2-tier 51% × 51% chain -> Malnad outlay ₹52.02 cr, Malnad profit share ₹10.404 cr, NCI ₹29.596 cr.
- **C18 (hypothetical "suppose" pre-deal divestiture for Malnad Provisions):** Malnad total EBITDA ₹100 cr (6× = ₹600 cr EV), debt ₹250 cr, equity ₹350 cr; non-core packaging unit EBITDA ₹20 cr, net worth ₹100 cr, slump-sale price ₹180 cr (9×), tax 12.5% = ₹10 cr -> net debt falls to ₹80 cr, equity rises to ₹400 cr (+₹50 cr unlocked).
