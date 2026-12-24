# ABFM_PLAN_D3 r1 (Part 1 of 2): Class Plans for D09 and D10

Companion file: `from_gemini_ABFM_PLAN_D3_r1_part2.md` (Class Plans for D11 and D12, End-of-Pack Review, and consolidated `NUMBERS WE ADDED`).

## Input File Verification (All 8 Files Checked)

- `D09_facts.csv`: **32 rows**, last id `D3.1f9` (matches expected 32, `D3.1f9`).
- `D09_questions.csv`: **50 rows**, last id `D3.5-1` (matches expected 50, `D3.5-1`).
- `D10_facts.csv`: **20 rows**, last id `D3.3f10` (matches expected 20, `D3.3f10`).
- `D10_questions.csv`: **40 rows**, last id `D3.3-9` (matches expected 40, `D3.3-9`).
- `D11_facts.csv`: **34 rows**, last id `D3.6f6` (matches expected 34, `D3.6f6`).
- `D11_questions.csv`: **58 rows**, last id `D4.2-10` (matches expected 58, `D4.2-10`).
- `D12_facts.csv`: **14 rows**, last id `D3.8f8` (matches expected 14, `D3.8f8`).
- `D12_questions.csv`: **20 rows**, last id `D3.8-19` (matches expected 20, `D3.8-19`).

---

# D09 · Venture Capital: Who Gives It, and What Makes It Different (D3.1)

## 1. Goal & Opening

- **Goal:** Explain how Venture Capital works — its core features versus bank loans, fund economics (`2 and 20`, hurdle rate, waterfalls), VC firm career roles, and SEBI's live Angel Fund & AIF rules (contrasted with legacy exam figures).
- **Opening (Module D story — Thulir Dryers Private Limited, Coimbatore):** Answering D08's homework on what happens once Thulir Dryers secures its startup recognition, Yazhini and Kabir sit across from Mr. Ponnappa and Swathi with Thulir's numbers (`Sales ₹6 crore`, `Loss ₹0.50 crore`, `10 lakh founder shares`, needing `₹10 crore` to build 500 solar dryers). Swathi knows Mandovi Bank cannot give a ₹10 crore collateral-free term loan to a loss-making three-year-old firm — so Mr. Ponnappa asks Yazhini a quiet question: *"When you bring a venture investor into this room, are you borrowing money, or are you taking a partner who sits on your board and plans an exit from day one?"*

## 2. Steps (7 Steps)

- **Step 1 — What Venture Capital is, its four core features, and how it differs from a bank loan**

  - *Link from Opening:* Before Yazhini dials a venture fund, she must see what VC capital actually is and why it behaves nothing like Swathi's bank loan.
  - *Content:* Define **Venture Capital (VC)**: professionally managed risk capital invested as equity or quasi-equity (CCPS/CCD) into early-stage, high-growth, innovative private firms without collateral (`D3.1f1`). Four hallmarks: (1) **High risk–high return & illiquidity** — locked in unlisted shares for 5–10 years (closed-ended fund life 8–10 yrs, extendable 2 yrs with 2/3rd consent; individual deal exit horizon often 3–7 yrs in Indian exams), relying on 10x+ winners and targeting higher returns than both debt and public equity (`D3.1f2`, `D3.1f21`); (2) **Active hands-on value addition ("smart money")** — board seats, strategy, CXO hiring, customer doors, follow-on fundraising, despite holding a minority 10%–30% stake (`D3.1f3`); (3) **Staged financing** — milestone-based tranches (Seed → Series A → B → C) preserving the real option to abandon failing bets (`D3.1f4`); (4) **Bank Loan vs. VC contrast** — bank loans charge 10%–24% fixed/floating interest with mandatory EMIs, collateral, fast 2-day–6-week disbursal, 0% dilution, and no exit obligation; VC takes 15%–35% equity dilution per round, charges no EMI/principal repayment, takes 3–6 months, absorbs failure loss, and requires a 7–10 yr exit (`D3.1f24`). Contrast VC early-stage minority example with PE majority buyout (`D3.1f29`).
  - *Depth:* **Asked very often** (`D3.1-1` x23, `D3.1-31` x5, `D3.1-32` x2, `D3.1-61`, `D3.1-71`, `D3.1-72`, etc.) — taught slowly using Thulir Dryers' ₹10 crore funding choice.


- **Step 2 — Fund structure: Limited Partners (LPs), General Partners (GPs), and the "2 and 20" model**

  - *Link from Step 1:* Yazhini asks where a VC firm itself gets ₹10 crore to invest — Mr. Ponnappa draws the two-layer fund structure.
  - *Content:* **Limited Partners (LPs)** are institutional/HNI capital providers (pension funds, endowments, SWFs, insurers) who supply 95%–99% of capital, remain passive (cannot run day-to-day management without risking limited-liability loss), and hold limited liability up to their commitment (`D3.1f7`, `D3.1f19`). **General Partners (GPs)** manage the fund, make investment decisions, commit skin-in-the-game, and bear unlimited liability (outside corporate/LLP shields; Indian AIFs are typically Trusts or LLPs) (`D3.1f7`, `D3.1f19`). **Fee structure ("2 and 20")**: ~2% annual management fee + ~20% carried interest (profit share) above a ~8% hurdle rate (`D3.1f7`).
  - *Depth:* **Asked often** (`D3.1-8`, `D3.1-29`, `D3.1-34`, `D3.1-36`, `D3.1-75`) — clear LP vs. GP visual + Thulir fund-origin example.


- **Step 3 — Hurdle rate, Hard vs. Soft Catch-Up, European vs. American Waterfalls, and Clawback**

  - *Link from Step 2:* Kabir spots the phrase *"20% carried interest above an 8% hurdle"* in a sample fund memo and asks: does the GP get 20% from the very first rupee of profit?
  - *Content:* **Hurdle Rate**: the minimum annual IRR (~8% p.a. compounded on paid-in capital; preferred return threshold, NOT a legal guarantee) that LPs must receive after return of capital before the GP earns carried interest (`D3.1f8`, `D3.1f18`). **Hard vs. Soft Hurdle & Catch-Up**: under a **hard hurdle**, 20% carry applies ONLY to profits *above* the hurdle; under a **soft hurdle with catch-up** (50% or 100%), once cleared the GP catches up to 20% of *all* profits (`D3.1f22`). **European (whole-fund) vs. American (deal-by-deal) waterfall**: European returns 100% of whole-fund capital + hurdle before any GP carry (LP-protective, lower clawback reliance); American pays carry deal-by-deal earlier, creating higher reliance on **clawback** provisions if later deals lose money (`D3.1f31`).
  - *Depth:* **Asked very often** (14+ past questions on Hurdle Rate!) — taught slowly with the two-way \$100/\$10 hard vs. 50% vs. 100% catch-up sum.


- **Step 4 — Inside a VC firm: Career Hierarchy (Analysts, Associates, Principals, Partners) & EIR**

  - *Link from Step 3:* When Thulir Dryers pitches a Coimbatore venture fund, four different people email Kabir — who actually makes the yes/no decision?
  - *Content:* Four-step career ladder in order (`D3.1f9`, `D3.1f32`): (1) **Analysts** (often fresh graduates) — research sectors, screen pitch decks, build financial models; (2) **Associates** (junior/mid apprentice professionals, 1–2 yrs finance/IB/consulting) — source deals, conduct due diligence, build models & ecosystem relationships; (3) **Principals** — lead deal execution, negotiate term sheets, hold board observer seats; (4) **Partners** — raise LP funds, make final Investment Committee decisions, sit on portfolio boards. *(Memory hook: **A-A-P-P** — **A**nalysts screen, **A**ssociates source & check, **P**rincipals negotiate, **P**artners decide & fundraise.)* Also cover **Entrepreneur in Residence (EIR)** — experienced operator hosted by a VC firm to advise portfolio companies, evaluate deals, and incubate a new venture with first-look rights for the host VC (distinct from DST's NIDHI-EIR fellowship; alert officers to the exam garble *"EIR principle"* meaning *"EIR and Principal"*) (`D3.1f23`, `D3.1f30`).
  - *Depth:* **Asked often** (`D3.1-1` x23, `D3.1-30`, `D3.1-43`, `D3.1-55`, `D3.3-7`) — taught slowly with the A-A-P-P ladder.


- **Step 5 — VC Deal Math: Liquidation Preference (1x Non-Participating vs. Participating) & MOIC / IRR**

  - *Link from Step 4:* The Principal sends Kabir a term sheet with *"1x liquidation preference"* — why does Kabir frown at the word *"participating"*?
  - *Content:* **Liquidation Preference** (`D3.1f13`): **1x non-participating** gives the VC `max(1x investment, ownership% × exit proceeds)`; **1x participating** gives the VC `1x investment + ownership% × remaining proceeds` ("double dipping"). **Single-cashflow exit return formulas** (`D3.1f14`): `MOIC = Exit Proceeds / Invested Capital`; `Annualized IRR = (Exit Proceeds / Invested Capital)^(1/n) − 1` (never simple `(MOIC − 1) / n`).
  - *Depth:* **Never asked standalone** (high-value term-sheet & numerical readiness) — crisp two-way calculator example on Thulir Dryers.


- **Step 6 — SEBI AIF Core Thresholds (2026 Amendments) & Sponsor Continuing Interest**

  - *Link from Step 5:* Swathi asks who polices these venture funds in India and what minimum capital they must put in.
  - *Content:* **SEBI AIF Regulations (amended 14 Jul 2026) & Master Circular (Nov 2026)** (`D3.1f5`): Minimum corpus per AIF scheme = **₹20 crore** (₹5 crore for Social Impact Funds); minimum investment per investor = **₹1 crore** (₹25 lakh for employees/directors of manager; **WAIVED for Accredited Investors**); Cat I & II AIFs must be close-ended, min tenure **3 years** (`D3.1f2`); GARUDA green-channel PPM processing launched 30 Jul 2026 (`D3.1f5`). **Sponsor/Manager Continuing Interest ("skin in the game")** (`D3.1f6`): Cat I/II = **LOWER of 2.5% of corpus OR ₹5 crore**; Cat III = **LOWER of 5% OR ₹10 crore** (actual capital, not fee waiver).
  - *Depth:* **Asked often** (`D3.1-5`, `D3.1-31`) — crisp numbers card + GARUDA 2026 update.


- **Step 7 — SEBI Angel Fund Rules (2025/2026 Accredited Investor Overhaul vs. Legacy Exam Rules)**

  - *Link from Step 6:* Before going to a large VC fund, Yazhini wonders if an Angel Fund could back Thulir — Mr. Ponnappa warns that SEBI overhauled Angel Funds in September 2025.
  - *Content:* **LIVE rules (SEBI 2nd Amendment Regs, w.e.f. 9 Sep 2025; 2026 amendments):** Angel Funds are now a distinct Category I AIF sub-category; must raise **ONLY from Accredited Investors (AIs)** (Reg 19D(1); KMP proviso) with **NO minimum investor ticket** (Reg 19D(2)) and **no ₹5 cr min corpus** (min 5 AIs before first close within 12 months; scheme-by-scheme & 200-investor cap removed; lock-in 6 months third-party / 1 yr promoter buyback; annual PPM audit if cost >₹100 cr) (`D3.1f15`, `D3.1f28`). **Transition deadline**: pre-10 Sep 2025 Angel Funds have until **31 March 2027** (cap 200 non-AI offers) (`D3.1f12`). **Per-investee limit (Reg 19F(2))**: **₹10 lakh to ₹25 crore** (replacing old ₹25 lakh–₹10 crore) (`D3.1f10`). **Sponsor continuing interest (Reg 19G(1))**: **HIGHER of 0.5% per investment OR ₹50,000** (`D3.1f11`). **Corporate group turnover cap (Reg 19F(1))**: investee startup cannot be related to a group with turnover **> ₹300 crore** (`D3.1f17`). **Merchant banker omitted** for PPM filing w.e.f. 14 Jul 2026 (Reg 19D(4)) (`D3.1f16`). **Accredited Investor (AI) financial thresholds** (`D3.1f27`): Individual/HUF — annual income ≥₹2 cr, OR net worth ≥₹7.5 cr (≥₹3.75 cr financial assets), OR income ≥₹1 cr + net worth ≥₹5 cr (≥₹2.5 cr financial assets); Body corporate — net worth **≥ ₹50 crore**. **OLD/LEGACY rules (clearly marked OLD for legacy PYQs):** pre-Sep 2025 Individual Angel needed **₹2 crore net tangible assets** (excl. primary residence) + experience (`D3.1f25`), Body Corporate needed **₹10 crore net worth** (`D3.1f26`), and minimum investment was **₹25 lakh** for up to 5 years (`D3.1f20`).
  - *Depth:* **Asked often** (`D3.1-39`, `D3.1-42`, `D3.1-44`, `D3.1-45`, `D3.1-67`, `D3.1-69`) — taught slowly with an explicit **Live 2026 vs. Legacy Pre-2025** table so officers nail both updated and legacy exam questions.

## 3. Confusions (5 Pairs)

1. **Hurdle Rate vs. Carried Interest (and Hard vs. Soft Hurdle):** Hurdle rate is the **minimum LP preferred return (~8% IRR)** before GP profit sharing; carried interest is the **GP's ~20% profit share** above it — *Test:* Hard hurdle taxes only profits *above* 8%; soft hurdle with 100% catch-up lets GP reach 20% of *total* profits once 8% is cleared.
2. **European vs. American Waterfall:** European = **whole-fund** (LP recovers 100% of fund capital + hurdle first; low clawback need); American = **deal-by-deal** (earlier GP carry; higher clawback reliance) — *Test:* Whole-fund = European; Deal-by-deal = American.
3. **Principals vs. Partners vs. Associates vs. Analysts:** Analysts screen/model, Associates source/check, Principals negotiate term sheets, Partners raise LP funds and sit on Investment Committee — *Test:* Who signs the final IC decision and raises LP money? Only **Partners**.
4. **Cat I/II Continuing Interest vs. Angel Fund Continuing Interest:** General Cat I/II AIF = **LOWER of 2.5% of corpus or ₹5 crore**; Angel Fund = **HIGHER of 0.5% per investment or ₹50,000** — *Test:* General AIF uses *lower* on corpus; Angel Fund uses *higher* per deal.
5. **Live 2025/2026 Angel Fund Rules vs. Legacy Pre-Sep 2025 Rules:** Live = **Accredited Investors only** (₹7.5 cr individual NW or ₹2 cr income; ₹50 cr body corporate NW), **no min ticket**, ₹10L–₹25 cr per deal; Legacy = ₹2 cr individual net tangible assets, ₹10 cr body corporate NW, ₹25L min ticket — *Test:* Always check whether the question cites the legacy ₹2 cr / ₹10 cr / ₹25L rule or the post-Sep 2025 AI rule.

## 4. Mind Map

- **Centre:** Venture Capital Fundamentals (D09)
  - **Core VC Features**
    - Unlisted equity / CCPS
    - High risk; 5–10 yr lock
    - Smart money: board seats
    - Staged milestone tranches
    - VC vs. Bank Loan
  - **Fund Economics**
    - LP (95–99%) vs. GP (1–5%)
    - 2% fee + 20% carry
    - ~8% Hurdle Rate
    - Hard vs. Soft catch-up
    - European vs. American waterfall
  - **VC Firm Roles**
    - Analyst: research & models
    - Associate: source & diligence
    - Principal: negotiate term sheets
    - Partner: LP raise & IC
    - EIR: hosted operator
  - **Deal Math**
    - 1x Non-participating vs. Participating
    - MOIC = Exit / Cost
    - IRR = MOIC^(1/n) − 1
  - **SEBI AIF & Angel Rules**
    - AIF: ₹20 cr corpus, ₹1 cr ticket
    - Skin: lower 2.5% / ₹5 cr
    - Angel 2025+: AI only, no min
    - Angel per deal: ₹10L–₹25 cr
    - Legacy: ₹2 cr / ₹10 cr / ₹25L

## 5. Sums (Worked Twice on a Basic Calculator)

- **Sum 1 — Hard Hurdle vs. 50% Catch-Up vs. 100% Catch-Up (`D3.1f22`):**
  - *Numbers:* LP contributes ₹100 crore, fund earns ₹10 crore profit (1-year simplified), 8% preferred return (₹8 crore), 20% carry.
  - *Way 1 (Tier by tier):*
    - **Hard hurdle:** LP gets ₹8 crore pref; remaining ₹2 crore split 80/20 → LP `8 + (2 × 0.80) = ₹9.60 crore`, GP `2 × 0.20 = ₹0.40 crore`.
    - **50% catch-up:** LP gets ₹8 crore pref; remaining ₹2 crore split 50/50 during catch-up → LP `8 + 1 = ₹9.00 crore`, GP `₹1.00 crore`.
    - **100% catch-up:** LP gets ₹8 crore pref; GP takes 100% of next ₹2 crore to reach 20% of ₹10 crore total profit → LP `₹8.00 crore`, GP `₹2.00 crore`.
  - *Way 2 (Total profit check):* Hard `9.60 + 0.40 = 10.00`; 50% `9.00 + 1.00 = 10.00`; 100% `8.00 + 2.00 = 10.00` (and `2.00 ÷ 10.00 = 20%` exact carry on total profit!).
- **Sum 2 — 1x Non-Participating vs. 1x Participating Liquidation Preference (Thulir Dryers):**
  - *Numbers:* Suppose VC invests ₹10 crore for 25% of Thulir Dryers (`NUMBERS WE ADDED`), and Thulir later sells for ₹20 crore.
  - *Way 1:* **1x Non-participating:** `max(10, 25% × 20) = max(10, 5) = ₹10 crore` (founders get `20 − 10 = ₹10 crore`). **1x Participating:** VC gets ₹10 crore first + `25% × (20 − 10) = ₹2.50 crore` = `₹12.50 crore` (founders get `₹7.50 crore`).
  - *Way 2 (Check):* Participating extra "double-dip" = `25% × 10 = ₹2.50 crore`; `10 + 2.50 = ₹12.50 crore`; `12.50 + 7.50 = ₹20 crore`.
- **Sum 3 — MOIC & Compound Annualized IRR (`D3.1f14`):**
  - *Numbers:* VC invests ₹10 crore and exits at ₹40 crore after 4 years.
  - *Way 1:* `MOIC = 40 ÷ 10 = 4.0x`. On a basic calculator, 4th root = press `√` twice: `√4 = 2`, `√2 = 1.4142`. `IRR = 1.4142 − 1 = 41.42%`. *(Trap: simple `(4 − 1) ÷ 4 = 75%` is wrong!)*
  - *Way 2 (Compound check):* `10 × 1.4142 × 1.4142 × 1.4142 × 1.4142 = 39.999 ≈ ₹40 crore`.

## 6. Case & Untouched Questions

- **5-Mark Case — Vellar Solar Pumps Private Limited, Tiruchirappalli (Anitha, founder; Senthil, VC associate; Gautam, angel investor):**

  - Anitha's three-year-old agri-tech startup Vellar Solar Pumps seeks ₹5 crore of risk capital without collateral. Senthil (with 2 years of IB experience) sources the deal and runs diligence at a SEBI-registered Category I VC Fund (`corpus ₹100 crore`), which charges a 2% management fee and 20% carry above an 8% hard hurdle. Meanwhile, Gautam wants to join a newly registered 2026 Angel Fund.
  - *Q1:* Why is Vellar Solar Pumps suited to Venture Capital rather than a standard bank term loan? *(Answer: Early-stage innovative startup lacking collateral/track record; VC provides minority equity/CCPS without mandatory EMI and adds active hands-on mentorship.)*
  - *Q2:* What is Senthil's role as an Associate, and who at his VC firm makes the final Investment Committee decision? *(Answer: Associates source deals, conduct due diligence, and build models; **Partners** make final IC decisions and raise LP funds.)*
  - *Q3:* What is the minimum continuing interest the VC Fund's Sponsor/Manager must maintain under SEBI AIF Regulations? *(Answer: Lower of 2.5% of ₹100 crore (= ₹2.5 crore) or ₹5 crore → **₹2.5 crore**, via actual capital commitment, not fee waiver.)*
  - *Q4:* If the VC Fund invests ₹10 crore and exits at ₹12 crore after 1 year with an 8% hard hurdle (₹0.80 crore) and 20% carry, how much carried interest does the GP earn? *(Answer: Profit = ₹2 crore; profit above 8% hurdle = `2.00 − 0.80 = ₹1.20 crore`; GP carry = `20% × 1.20 = ₹0.24 crore`.)*
  - *Q5:* Under SEBI's post-September 2025 Angel Fund rules, what status must Gautam hold to invest in a newly registered 2026 Angel Fund, and what is the statutory minimum investment ticket per angel investor? *(Answer: Gautam must be an **Accredited Investor**; under Reg 19D(2), there is **no minimum value of investment** per angel investor — unlike the legacy ₹25 lakh rule.)*


- **5 Past-Exam Style Questions (Untouched Points):**

  1. Distinguish a European (whole-fund) distribution waterfall from an American (deal-by-deal) waterfall, and state which relies more heavily on clawback provisions. *(European pays carry only after whole-fund capital + hurdle is returned to LPs; American pays deal-by-deal earlier and relies more heavily on clawback — `D3.1f31`.)*
  2. Under SEBI AIF Reg 19F(2) (amended Sep 2025), what are the minimum and maximum investment limits for an Angel Fund in a single investee company, and what is the corporate-group turnover cap under Reg 19F(1)? *(Min ₹10 lakh, max ₹25 crore per investee; startup cannot be related to a corporate group with turnover > ₹300 crore — `D3.1f10`, `D3.1f17`.)*
  3. State the legacy pre-Sep 2025 SEBI Angel Investor net-worth thresholds for an individual and a body corporate, and the new Accredited Investor net-worth threshold for a body corporate. *(Legacy: ₹2 crore net tangible assets for individual, ₹10 crore net worth for body corporate; New AI: ₹50 crore net worth for body corporate — `D3.1f20`, `D3.1f25`, `D3.1f26`, `D3.1f27`.)*
  4. What is an Entrepreneur in Residence (EIR) in a VC/PE firm, and how is it different from DST's NIDHI-EIR? *(VC EIR is an experienced operator hosted by a VC firm to advise portfolio firms, evaluate deals, and launch a venture with first-look rights; DST NIDHI-EIR is a government stipend fellowship for aspiring founders via incubators — `D3.1f23`, `D3.1f30`.)*
  5. What change did SEBI's Second Amendment Regulations, 2026 (w.e.f. 14 Jul 2026) make to Reg 19D(4) for filing an Angel Fund's placement memorandum? *(Omitted the requirement to file through a registered merchant banker — `D3.1f16`.)*

## 7. Homework (Bridges to D10)

- "Yazhini hears two funds interested in Thulir Dryers: one calls itself a Venture Capital fund offering early-stage Start-up Capital, and the other is a Private Equity buyout fund that usually buys 80% of mature factories with heavy debt. What do VC and PE share in common, where do they split, and which stage and instrument fit Thulir right now?"

## 8. Machine-Checked Coverage Table (D09)

```
lesson,step,fids,qids
D09,1,D3.1f1 D3.1f2 D3.1f3 D3.1f4 D3.1f21 D3.1f24 D3.1f29,D3.1-7 D3.1-12 D3.1-15 D3.1-26 D3.1-31 D3.1-32 D3.1-41 D3.1-48 D3.1-57 D3.1-58 D3.1-61 D3.1-62 D3.1-63 D3.1-71 D3.1-72 D3.1-73 D3.1-76
D09,2,D3.1f7 D3.1f19,D3.1-8 D3.1-29 D3.1-34 D3.1-36 D3.1-75
D09,3,D3.1f8 D3.1f18 D3.1f22 D3.1f31,D2.9-2 D3.1-2 D3.1-9 D3.1-16 D3.1-24 D3.1-35 D3.1-37 D3.1-40 D3.1-52 D3.1-65 D3.1-66 D3.1-68 D3.1-70 D3.1-74 D3.1-77 D3.5-1
D09,4,D3.1f9 D3.1f23 D3.1f30 D3.1f32,D3.1-1 D3.1-5 D3.1-30 D3.1-43 D3.1-55 D3.3-7
D09,5,D3.1f13 D3.1f14,
D09,6,D3.1f5 D3.1f6,
D09,7,D3.1f10 D3.1f11 D3.1f12 D3.1f15 D3.1f16 D3.1f17 D3.1f20 D3.1f25 D3.1f26 D3.1f27 D3.1f28,D3.1-39 D3.1-42 D3.1-44 D3.1-45 D3.1-67 D3.1-69
```

---

# D10 · Venture Capital or Private Equity? And in What Form the Money Comes (D3.2, D3.3)

## 1. Goal & Opening

- **Goal:** Contrast Venture Capital and Private Equity (similarities, differences, RBI AIF & NBFC-P2P rules) and match each startup funding stage and instrument (Seed to Bridge, VC Method, Venture Debt, Convertible Note/SAFE) to the right business.
- **Opening (Module D story — Thulir Dryers Private Limited, Coimbatore):** Picking up D09's homework, Yazhini lays two term-sheet brochures on the workshop table beside a half-built solar dryer: one from an early-stage VC fund and one from a mature Private Equity buyout fund. Swathi asks whether VC and PE are basically the same thing under different names — and Mr. Ponnappa draws a clean line down the whiteboard: *"First see what they share, then see why a buyout PE fund would choke a three-year-old firm like Thulir with debt."*

## 2. Steps (7 Steps)

- **Step 1 — Similarities between Venture Capital and Private Equity (highest-frequency D3.2 exam topic)**

  - *Link from Opening:* Start on the left half of Mr. Ponnappa's board — what makes VC and PE cousins?
  - *Content:* Both PE and VC operate as **autonomous, privately pooled investment vehicles** (closed-ended AIFs in India, NOT publicly traded or open to retail public solicitation — SEBI AIF Regs 2(1)(b), 2(1)(r), 2(1)(z)) (`D3.2f1`, `D3.2f8`, `D3.2f10`). Both pool long-term institutional/HNI capital from LPs, invest in **unlisted/private companies unable or not yet ready to raise public equity**, add active governance value, use LP–GP / `2 and 20` economics and deep due diligence, lock capital for 5–10 years (far LESS liquid than listed stock!), and seek capital-gains exits (`D3.2f1`, `D3.2f8`). Note: `PE` here stands for **Private Equity** — flag the wrong recalled key `"price-earnings"` in `D3.2-5`!
  - *Depth:* **Asked very often** (`D3.2-1` x16, `D3.1-13`, `D3.1-49`, `D3.2-3`, `D3.2-5`, `D3.2-7`, `D3.2-12`, `D3.2-18`, `D3.2-29`) — taught slowly with a crisp 4-point shared-traits anchor.


- **Step 2 — Key Differences: VC vs. PE across 5 dimensions (Stage, Stake, Leverage, Cheque Size, AIF Category)**

  - *Link from Step 1:* Now move to the right half of the board — why does Thulir Dryers (`Sales ₹6 crore`, `Loss ₹0.50 crore`) belong with VC and NOT a PE buyout fund?
  - *Content:* Five crystal-clear splits (`D3.2f2`, `D3.2f3`, `D3.2f4`, `D3.2f5`, `D3.2f7`):
    1. **Stage:** VC = early-stage, high-growth startups (often pre-profit); PE = mature, established, cash-generating businesses (Growth Equity sits in the middle).
    2. **Ownership & Control:** VC = **minority stakes (10%–35%)** across 15–30+ startups; PE = **majority/control stakes (51%–100%)** in 5–10 companies (single failure hurts PE far more).
    3. **Leverage:** VC = ~100% equity (minimal debt); PE LBOs = heavy debt (50%–70%+ of purchase price) at target level. *(Reminder: Cat I & II AIFs cannot borrow for fund-level leverage except ≤30-day temporary borrowing; only Cat III can leverage at fund level.)*
    4. **Deal Size & Valuation:** VC = smaller cheques (\$0.5M–\$25M), revenue/TAM/VC method; PE = large cheques (\$50M–\$1B+), EV/EBITDA and LBO cash-flow models.
    5. **SEBI AIF Category:** VC = **Category I AIF**; PE = **Category II AIF** (`D3.2f1`).
  - *Depth:* **Asked very often** (`D2.8-59`, `D3.1-19`, `D3.1-23`, `D3.1-51`, `D3.2-2`, `D3.2-4`, `D3.2-8`–`D3.2-11`, `D3.2-15`–`D3.2-17`, `D3.2-19`, `D3.2-23`, `D3.2-24`) — taught slowly with a 5-row comparison card.


- **Step 3 — Indian Regulatory Rules: RBI Investment in AIFs (2025) & Crowdfunding vs. NBFC-P2P (2025)**

  - *Link from Step 2:* Swathi asks two banker's questions: can Mandovi Bank itself invest in a VC/PE AIF, and how do VC/PE differ from online crowdfunding and P2P lending?
  - *Content:* **RBI Investment in AIFs Directions, 2025 (eff. 1 Jan 2026)** (`D3.2f6`): caps a single Regulated Entity (bank/NBFC) at **≤10%** of an AIF scheme's corpus and all REs collectively at **≤20%**; if an RE holds **>5%** in an AIF with downstream debt exposure to its debtor company, it must make a **proportionate 100% provision** *(superseding old Dec 2023 circular that barred any debtor-AIF exposure)*. **Crowdfunding vs. P2P Lending (`D3.2f9`)**: Crowdfunding pools small online contributions across 4 models (donation, reward, equity, debt/P2P). **NBFC-P2P** (Base Layer, min NOF ₹2 cr) connects borrowers and lenders directly; under **RBI NBFC-P2P Directions, 2025 (28 Nov 2025)**: aggregate **lender cap ₹50 lakh** across all platforms (CA net-worth cert ≥₹50 lakh required above ₹10 lakh), aggregate **borrower cap ₹10 lakh**, single lender-to-borrower **₹50,000**, max tenure **36 months**, T+1 escrow, clean loans only, no credit guarantees.
  - *Depth:* **Asked twice** (`D3.2-20`, `D3.2-21`, plus `D3.2-13` regulator) — crisp numbers table contrasting lender cap (₹50L) vs. borrower cap (₹10L) vs. single pair (₹50k).


- **Step 4 — Five Stages of VC / PE Financing (Seed → Start-up → Expansion → Bridge → Turnaround/Buyout)**

  - *Link from Step 3:* Now look at Thulir Dryers' timeline — its prototype works and farmers are ordering, so which exact funding stage does Thulir sit in?
  - *Content:* Teach in chronological order (`D3.3f1`–`D3.3f5`, `D3.3f10`):
    1. **Seed / Pre-Seed** (\$100k–\$2M): validate idea, market research, build MVP; highest failure risk & target return (`D3.3f1`).
    2. **Start-up Capital (Early Stage / Series A)**: prototype/MVP is tested and ready — fund product engineering, core team, and **commercial production/launch** *(this is where Thulir Dryers sits, and directly answers the blood-testing-machine prototype PYQ!)* (`D3.3f2`).
    3. **First-Stage / Expansion (Series B & C; Second/Third-Stage)**: proven sales traction — scale manufacturing, new geographies, acquisitions, operating breakeven (`D3.3f3`).
    4. **Bridge / Mezzanine (Pre-IPO / Fourth-Round)**: short-term (6–18 months) pre-listing financing to clean balance sheet and pay IPO costs; **lowest risk and lowest target IRR** among VC stages (e.g., ₹20 cr convertible bridge notes at 15% IPO discount converting at ₹170 on ₹200 IPO = 11,76,470 shares) (`D3.3f4`, `D3.3f10`).
    5. **Turnaround & Acquisition/Buyout**: rescue viable IP (turnaround; Special Situation Funds under SEBI AIF Regs Ch. 9 target stressed assets/NPAs) or **MBO** (existing management buys) vs. **MBI** (outside management buys in) (`D3.3f5`).
  - *Depth:* **Asked often** (`D3.1-21`, `D3.1-46`, `D3.3-1` x4, `D3.3-6`, `D3.3-8`, `D3.3-9`) — taught as a 5-step story on Thulir's growth path.


- **Step 5 — VC Method of Valuation with Future-Round Dilution (Retention Ratio)**

  - *Link from Step 4:* Kabir asks: if a Series A VC puts ₹10 crore into Thulir today expecting a future Series B round to dilute them, how much equity will the VC demand today?
  - *Content:* **VC Method** (`D3.3f6`): `Exit Value = Terminal Earnings/Revenue × Multiple` → `Post-Money = Exit Value / (1 + Target IRR)^n` → `Pre-Money = Post-Money − Investment` → `Final Ownership Needed = Investment / Post-Money`. **Dilution adjustment**: `Retention Ratio = 1 − Future Dilution`; `Required Today's Ownership = Final Ownership Needed / Retention Ratio` (e.g., if Series B dilutes by 25%, divide final ownership by `0.75`).
  - *Depth:* **Asked in case studies** (`D3.3-1` x4) — worked twice on a basic calculator.


- **Step 6 — Hybrid Instruments: Venture Debt & Convertible Notes / SAFE**

  - *Link from Step 5:* Yazhini worries about giving away too much equity right now — Mr. Ponnappa shows her two instruments that reduce or defer dilution.
  - *Content:* **Venture Debt** (`D3.3f7`): non-dilutive debt facility extended to VC-backed startups, typically paired with small **equity warrants (sweetener)** (distinct from ordinary collateralised bank working-capital loans). **Convertible Note / SAFE** (`D3.3f8`): defers valuation to a priced equity round using a **valuation cap** and **discount rate**; `Effective Conversion Valuation = min(Priced Round × (1 − Discount), Valuation Cap)` (never apply the discount to the cap, and never pick the higher value!).
  - *Depth:* **Asked in case studies** (`D3.3-1`) — worked sum for SAFE cap vs. discount.


- **Step 7 — Auxiliary VC Roles: Venture Partner vs. EIR (and Quick D09 Role Recap)**

  - *Link from Step 6:* Finally, a *"Venture Partner"* calls Yazhini offering introductions — Kabir asks if he can approve the ₹10 crore cheque himself.
  - *Content:* **Venture Partner** (`D3.3f9`): part-time/affiliated senior operator who sources deals, advises, and represents the fund externally — does **NOT** handle day-to-day operations or always hold final IC voting rights (full-time **Partners** do!). **EIR** (`D3.3f9`): temporary (6–12 months) senior founder/operator affiliated with a VC firm to launch a venture or advise portfolio firms. Re-anchor `D3.3-2`, `D3.3-3`, `D3.3-4`, `D3.3-5` (LPs = investors; Analysts/Associates/Principals/Partners ladder from D09) and `D3.2-6` / `D3.2-14` (VC returns > debt & public equity; Hurdle Rate recap).
  - *Depth:* **Asked 4 times** (`D3.3-2`, `D3.3-3`, `D3.3-4`, `D3.3-5`) — crisp trap-buster on Venture Partner vs. full-time Partner.

## 3. Confusions (5 Pairs)

1. **PE = Private Equity vs. Price-Earnings (`D3.2-5` wrong printed key):** In alternative investments, `PE` stands for **Private Equity**, NOT Price-Earnings (which is the `P/E` valuation ratio) — *Test:* Check context; fund/buyout context = Private Equity.
2. **Seed Capital vs. Start-up (Series A) Capital:** Seed funds idea validation & MVP; **Start-up Capital** funds commercial production & launch **after** the prototype is tested — *Test:* Prototype already tested and needs production money? Pick **Start-up Capital (VC)**, not Seed.
3. **NBFC-P2P Lender Cap vs. Borrower Cap vs. Single Pair Cap (RBI 2025):** Lender cap = **₹50 lakh**, Borrower cap = **₹10 lakh**, Single lender-to-borrower = **₹50,000** — *Test:* Lenders can spread ₹50L across many borrowers, capped at ₹50k each; a borrower can borrow at most ₹10L total.
4. **Convertible Note / SAFE Cap vs. Discount:** Effective conversion valuation = **LOWER (`min`)** of `Priced Round × (1 − Discount)` and `Valuation Cap` — *Test:* Never apply the discount on top of the cap, and always pick the investor-friendly **lower** valuation.
5. **Venture Partner vs. Full-Time Partner:** Full-time **Partners** run day-to-day operations and final IC decisions; **Venture Partners** are part-time/affiliated advisors who source deals without day-to-day control — *Test:* Statement claiming Venture Partners run daily operations & final IC votes is **INCORRECT**.

## 4. Mind Map

- **Centre:** VC vs. PE & Funding Forms (D10)
  - **Shared Traits**
    - Autonomous private pools
    - Unlisted firms; 5–10 yr lock
    - LP–GP & active governance
    - Not public / less liquid
  - **VC vs. PE Split**
    - Early startup vs. Mature
    - Minority (10–35%) vs. Control
    - 100% Equity vs. LBO Debt
    - Small vs. Large cheques
    - Cat I vs. Cat II AIF
  - **2025 RBI Rules**
    - AIF: ≤10% RE / ≤20% all
>     - 5% debtor AIF = 100% prov
    - P2P: ₹50L lender, ₹10L bor
    - P2P: ₹50k pair, 36m max
  - **5 Funding Stages**
    - Seed: idea & MVP
    - Start-up: post-prototype launch
    - Expansion: scale Series B/C
    - Bridge: pre-IPO (lowest risk)
    - Turnaround / MBO vs. MBI
  - **Instruments & Roles**
    - VC Method + Retention Ratio
    - Venture Debt + warrants
    - SAFE: min(Discounted, Cap)
    - Venture Partner = part-time

## 5. Sums (Worked Twice on a Basic Calculator)

- **Sum 1 — VC Method with Future-Round Dilution (`D3.3f6`, Thulir Dryers):**
  - *Numbers:* Thulir seeks ₹10 crore (`story.md`), expected Year 5 Exit Value = ₹250 crore, VC target IRR = 30% (`1.30^5 = 3.71293`), expected future Series B dilution = 20% *(added to `NUMBERS WE ADDED`)*.
  - *Way 1:* `Post-Money = 250 ÷ 1.3 ÷ 1.3 ÷ 1.3 ÷ 1.3 ÷ 1.3 = ₹67.33 crore`. `Final Ownership Needed = 10 ÷ 67.33 = 14.85%`. `Retention Ratio = 1 − 0.20 = 0.80`. `Required Today's Ownership = 14.85% ÷ 0.80 = 18.56%`.
  - *Way 2 (Check):* At exit after 20% dilution, VC holds `18.56% × 0.80 = 14.85%`; `14.85% × 250 = ₹37.13 crore`; `37.13 ÷ 10 = 3.713x = 1.30^5` (exact 30% IRR!).
- **Sum 2 — SAFE / Convertible Note Effective Conversion Valuation (`D3.3f8`):**
  - *Numbers:* Investor puts ₹2 crore via a SAFE with ₹40 crore Valuation Cap and 20% Discount. Next priced round values the firm at ₹60 crore.
  - *Way 1:* Discounted valuation = `60 × (1 − 0.20) = 60 × 0.80 = ₹48 crore`. Compare with Cap = `₹40 crore`. Pick the **lower**: `min(48, 40) = ₹40 crore`. Investor stake = `2 ÷ 40 = 5.0%`.
  - *Way 2 (Check):* Effective discount achieved via cap = `(60 − 40) ÷ 60 = 33.3%`, which beats the 20% discount — proving why the ₹40 crore cap governs.
- **Sum 3 — Pre-IPO Bridge Note Conversion (`D3.3f10`):**
  - *Numbers:* ₹20 crore convertible bridge note, 15% IPO discount, IPO price = ₹200/share.
  - *Way 1:* Conversion price = `200 × (1 − 0.15) = 200 × 0.85 = ₹170/share`. Shares issued = `20,00,00,000 ÷ 170 = 11,76,470` shares (rounded down).
  - *Way 2 (Check):* `11,76,470 × 170 = ₹19,99,99,900 ≈ ₹20 crore`; IPO listing value = `11,76,470 × 200 = ₹23.53 crore` (`17.65%` instant upside = `15 / 85`).

## 6. Case & Untouched Questions

- **5-Mark Case — Kovai MedTech Devices Private Limited & Erode Spinning Mills Limited, Erode (Lakshmi, founder; Rohan, PE director; Deepak, credit analyst):**

  - In Erode, Lakshmi's startup *Kovai MedTech* has just tested its portable ECG prototype and needs ₹8 crore for commercial production. Across town, *Erode Spinning Mills* is a 25-year-old profitable yarn producer seeking a buyer for a 75% stake funded 60% by acquisition debt. Meanwhile, Deepak's bank considers investing 12% of a Category II AIF scheme's corpus.
  - *Q1:* Which financing type and stage fit *Kovai MedTech*, and which fit *Erode Spinning Mills*? *(Answer: Kovai MedTech = **Venture Capital — Start-up / Series A Capital** (post-prototype commercial launch, minority equity, Cat I AIF); Erode Spinning Mills = **Private Equity Leveraged Buyout (LBO)** (mature cash-generating firm, majority stake + debt, Cat II AIF).)*
  - *Q2:* Name two core characteristics shared by both the VC fund backing Kovai MedTech and the PE fund buying Erode Spinning Mills. *(Answer: Both are autonomous privately pooled closed-ended investment vehicles/AIFs investing in unlisted firms not ready for public equity, with active governance and 5–10 yr exit horizons.)*
  - *Q3:* Under RBI's Investment in AIFs Directions, 2025 (eff. 1 Jan 2026), is Deepak's bank allowed to hold 12% of the AIF scheme's corpus? *(Answer: **No** — a single Regulated Entity is capped at **≤10%** of an AIF scheme's corpus, and all REs collectively at ≤20%.)*
  - *Q4:* If Kovai MedTech also takes a ₹2 crore non-dilutive facility paired with small equity warrants from a specialty lender, what is this instrument called? *(Answer: **Venture Debt**.)*
  - *Q5:* If Erode Spinning Mills' existing senior managers instead lead the buyout themselves (rather than an outside team), is that an MBO or an MBI? *(Answer: **MBO — Management Buyout**; outside team buying in is MBI.)*


- **5 Past-Exam Style Questions (Untouched Points):**

  1. Under RBI's NBFC-P2P Directions, 2025 (28 Nov 2025), state the aggregate lender cap, aggregate borrower cap, single lender-to-borrower cap, and maximum loan tenure. *(Lender cap ₹50 lakh, borrower cap ₹10 lakh, single pair ₹50,000, max tenure 36 months, clean loans only — `D3.2f9`.)*
  2. Which VC funding stage carries the lowest risk and lowest target IRR, and what is its typical duration? *(Bridge / Mezzanine / Pre-IPO financing; 6–18 months — `D3.3f4`, `D3.3f10`.)*
  3. Why is the statement *"Private Equity is more liquid than publicly traded stock"* false? *(PE capital is locked in unlisted companies for 7–10+ years with no liquid public exchange — `D3.2f1`, `D3.2-7`.)*
  4. Why is the statement *"Venture Partners manage day-to-day fund operations and hold final Investment Committee voting authority"* incorrect? *(Venture Partners are part-time/affiliated senior operators who source deals and advise; full-time Partners run daily operations and final IC decisions — `D3.3f9`.)*
  5. Under RBI's 2025 AIF Directions, when must a bank make a proportionate 100% provision on its AIF investment? *(When the bank holds **>5%** of the AIF scheme and the AIF has downstream debt exposure to a debtor company of that bank — `D3.2f6`.)*

## 7. Homework (Bridges to D11)

- "Suppose a Category II Private Equity fund is ready to back a larger mature agro-processing group in Coimbatore — how does SEBI classify all three AIF categories, how does a PE fund actually call money from LPs and measure cash-back performance, and what are the real rewards and dangers of bringing PE inside the door?"

## 8. Machine-Checked Coverage Table (D10)

```
lesson,step,fids,qids
D10,1,D3.2f1 D3.2f8 D3.2f10,D3.1-13 D3.1-49 D3.2-1 D3.2-3 D3.2-5 D3.2-6 D3.2-7 D3.2-12 D3.2-14 D3.2-18 D3.2-29
D10,2,D3.2f2 D3.2f3 D3.2f4 D3.2f5 D3.2f7,D2.8-59 D3.1-19 D3.1-23 D3.1-51 D3.2-2 D3.2-4 D3.2-8 D3.2-9 D3.2-10 D3.2-11 D3.2-15 D3.2-16 D3.2-17 D3.2-19 D3.2-23 D3.2-24
D10,3,D3.2f6 D3.2f9,D3.2-13 D3.2-20 D3.2-21
D10,4,D3.3f1 D3.3f2 D3.3f3 D3.3f4 D3.3f5 D3.3f10,D3.1-21 D3.1-46 D3.3-1 D3.3-6 D3.3-8 D3.3-9
D10,5,D3.3f6,
D10,6,D3.3f7 D3.3f8,
D10,7,D3.3f9,D3.3-2 D3.3-3 D3.3-4 D3.3-5
```

