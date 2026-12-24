# ABFM_PLAN_B1 r1 — Part 1 (B01, B02, B03)

## File Verification Block

| File | Exact Row Count | Last ID Seen |
| :---- | ----: | :---- |
| `B01_facts.csv` | 34 | `B1.2f9` |
| `B01_questions.csv` | 28 | `B4.7-2` |
| `B02_facts.csv` | 45 | `B1.5f11` |
| `B02_questions.csv` | 48 | `B1.5-22` |
| `B03_facts.csv` | 16 | `B1.6f17` |
| `B03_questions.csv` | 9 | `B3.9-43` |

*(Also read: `story.md` — 15 lines; Module B story rules verified. All 6 file counts and last IDs match `to_gemini.md` exactly.)*

---

# B01 — Equity and internal accruals: the owners' money (B1.1, B1.2)

## 1. Goal & Opening

- **Goal:** Understand how a company raises and prices owners' money—new equity shares and internal accruals—so a credit officer knows what protects the bank's loan and what it truly costs the firm.
- **Opening (Varada Tools Limited, Haveri):** Late evening in Haveri. Shailaja wants ₹10 crore to add a small-pump assembly line (sales today are about ₹60 crore). Dattatreya opens a clean notebook and lays down two sheets: *"Owners' money"* and *"Outsiders' money."* Tejas from Mandovi Bank asks the question every first-time officer asks: *"Before my bank lends a single rupee, how much skin are the owners putting in—and if you use your own profits, isn't that money free?"*

## 2. Steps

### Step 1 — Why equity is permanent, lowest risk for the firm, and highest cost

- *Link from previous step:* Opening scene—Tejas starts at the bottom of the balance sheet, the owners' cushion that protects lenders.
- **Core points:** Under Companies Act s. 43, a company limited by shares has only **two kinds** of share capital: **equity** and **preference** (sweat equity s. 54 and bonus shares s. 63 are *modes* of issuing equity, not a third class). Equity holders are residual owners: they control management indirectly by voting for the board (and can act legally if management acts improperly). Dividend is **not mandatory** and **not tax-deductible**. No fixed repayment date makes equity permanent risk capital that boosts net worth and borrowing capacity—ideal when a project has volatile early cash flows. Because equity holders stand last in line (after debenture holders and preference holders), they bear the highest risk and demand the highest return (`Ke`).
- **Depth:** *asked often — taught slowly with an example* (`B1.1-1`, `B1.1-6`, `B1.1-11`, `B1.1-12`, `B1.1-20`, `B2.1-30`, `B4.7-2`).

### Step 2 — Par value, the capital ladder, and the rules on premium and discount

- *Link from previous step:* Before Shailaja sells a single share of Varada Tools, Dattatreya separates the *face tag* on the share from its *selling price* and tracks how much capital the company is legally allowed to issue.
- **Core points (Capital Ladder story in exam order — memory hook: "A-I-S-P, then F if unpaid"):**
  1. **Authorised (Nominal) Capital** (s. 2(8)) — the ceiling printed in the Memorandum.
  2. **Issued Capital** (s. 2(50)) — the slice offered to investors (`≤ Authorised`).
  3. **Subscribed Capital** (s. 2(86)) — the slice investors actually take up.
  4. **Paid-up Capital** (s. 2(64)) — the money actually credited as paid (`≤ Subscribed`).
  5. **Forfeited Shares** — shares cancelled because calls stayed unpaid.
- **Par (Face) Value** = `Paid-up Share Capital ÷ Number of Paid-up Shares` (for bonds, it is the principal repaid at maturity). **Securities Premium** (s. 52): any amount received above par goes into the Securities Premium Account and can be used *only* for listed statutory purposes (fully paid bonus shares, writing off preliminary/issue expenses or redemption premium, buy-back under s. 68)—**never for cash dividends**. **Discount ban** (s. 53): normal shares cannot be issued at a discount to face value (void under s. 53(2)), except sweat equity (s. 54) or creditor debt-conversion under a statutory resolution plan/restructuring.
- **Depth:** *asked often — taught slowly with an example* (`B1.1-5`, `B1.1-9`, `B1.1-10`, `B1.1-16`).

### Step 3 — Voting power and Differential Voting Rights (DVR)

- *Link from previous step:* Shailaja asks, *"If I bring in outside investors, do I lose my chair at the table?"*—Dattatreya turns to voting rules.
- **Core points:** Under s. 47(1), every equity shareholder votes on every resolution; on a poll, voting power is proportional to **paid-up equity capital** (not headcount or face value). Under s. 43, equity shares may carry **differential rights** as to dividend, voting, or otherwise (**DVR**). DVRs are still **equity shares**, not preference shares. Under Rule 4 of the Companies (Share Capital and Debentures) Rules, 2014 (amended Aug 2019), DVR voting power cannot exceed **74% of total voting power** (including DVRs) at any time, and the old 3-year distributable-profit track-record rule was removed.
- **Depth:** *asked once — one clear line* (DVR and s. 47(1) appear via `B1.1f4`, `B1.1f16`, `B1.1f20`; note the 2019 amendment trap: do **not** pick 26% or 3-year track record).

### Step 4 — How new equity is issued, approved, priced in a rights issue, and bought back

- *Link from previous step:* Once Shailaja decides to raise fresh equity, Dattatreya opens s. 62(1) to show *who gets asked first*, *whose permission is needed*, and *what happens to the share price*.
- **Core points:** Under **s. 62(1)**, further shares must first be offered to: (a) existing equity holders proportionately (**rights issue** — protects against dilution; notice period in Act is **15–30 days**, shortened to **minimum 7 days** by Rule 12A), (b) employees under **ESOP** (s. 2(37) — an option/right, *not* an obligation, that vests over time), or (c) any persons on a **preferential basis**. **Approvals:** Board resolution + **Special Resolution** for ESOP/preferential under s. 62(1)(b)–(c) (private-company ESOP needs only an Ordinary Resolution under the June 2015 notification; preferential allotment also needs a registered valuer report). If listed, **prior in-principle approval** from recognised stock exchanges under **SEBI LODR Reg 28(1)** is also needed (exempt where Reg 37 NOC exists)—distinct from post-allotment listing permission. **Rights pricing:** Theoretical Ex-Rights Price `TERP = (N × P_cum + S) ÷ (N + 1)`; `Value of one right = P_cum − TERP = (P_cum − S) ÷ (N + 1)`.
- **Depth:** *asked often — taught slowly with an example* (`B1.1-3`, `B1.1-4`, `B1.1-7`, `B1.1-8`, `B2.1-31`).

### Step 5 — What new equity really costs: Gordon DDM, CAPM, flotation costs, and buy-back

- *Link from previous step:* With the shares legally ready to issue, Tejas asks, *"So what annual return are these new owners quietly charging Varada Tools?"*
- **Core points:** First in Shailaja's words: *"Next year's dividend divided by today's price, plus the yearly growth owners expect."* Then the formula: **Gordon DDM** `Ke = (D1 ÷ P0) + g`, where `D1 = D0(1 + g)` is **next year's expected dividend**, *not* last year's `D0`. (Alternative route: **CAPM** `Ke = Rf + β × (Rm − Rf)`.) **Flotation cost** (`f` = underwriting, brokerage, legal fees) shrinks net proceeds on a *new* issue, pushing external equity cost higher: `Ke(new) = D1 ÷ [P0(1 − f)] + g`. Also note **Buy-back (s. 68)**: a company may buy back its own shares out of free reserves, securities premium account, or proceeds of an earlier issue of a *different* kind of shares (never the same kind).
- **Depth:** *asked often — taught slowly with an example* (`B1.1-1`, `B1.1-4`, `B1.1-8`).

### Step 6 — Internal accruals: where retained earnings and depreciation come from

- *Link from previous step:* Seeing the flotation bill for new shares, Shailaja points at last year's profit: *"Why pay underwriters at all—can't we just use the profit we kept inside?"*
- **Core points:** Internal accruals = **retained earnings (PAT − Dividends) + non-cash charges (Depreciation & Amortisation)**. On the balance sheet, retained earnings are **earned capital** inside shareholders' equity—**not** a pile of idle cash on the asset side. **Depreciation** is a non-cash expense that creates a **tax shield** (`Depreciation × Tax Rate`) and keeps cash inside the firm. **Free reserves** (s. 2(43)) are reserves available for dividend per the latest audited balance sheet (excluding unrealised/notional gains and revaluation reserves). Under **s. 123(1)** proviso, transferring profit to reserves before dividend is **discretionary** (no mandatory 10% rule under the 2013 Act). Under **s. 63(1)**, internal accruals can be capitalised into fully paid **bonus shares** from free reserves, securities premium, or CRR—never revaluation reserves. **Five factors determining internal accruals:** net operating profitability, depreciation policy, corporate tax rate, dividend payout policy, and lender dividend covenants.
- **Depth:** *asked often — taught slowly with an example* (`B1.2-2`, `B1.2-3`, `B1.2-4`, `B1.2-6`, `B2.1-28`).

### Step 7 — Why retained earnings are NOT free (opportunity cost & personal tax)

- *Link from previous step:* Dattatreya smiles gently at Tejas's opening question: *"No flotation bill does not mean zero cost—these profits belong to Shailaja and her co-owners."*
- **Core points:** Retained earnings carry an **opportunity cost (`Kr`)** equal to what owners could earn by investing those dividends elsewhere (`Ke` on existing equity), strictly **lower than `Ke(new)`** *only* because internal accruals avoid flotation cost `f`. When personal dividend tax (`tp`) and brokerage/reinvestment cost (`b`) apply (Indian textbook convention), `Kr = Ke × (1 − tp) × (1 − b)` (or with capital gains tax `tc`: `Kr = Ke × (1 − tp) ÷ (1 − tc)`). **Trade-off / agency risk:** heavy retention avoids dilution, covenants, and underwriting fees, yet over-retention can depress dividend yield, starve discipline (wasted free cash flow), or cap growth when profits wobble.
- **Depth:** *asked often — taught slowly with an example* (`B1.2-1`, `B1.2-5`, `B2.2-25`).

*(Note: `B1.1f11` and WACC questions `B1.1-17`, `B1.1-19`, `B1.1-21` are moved to **B03** so learners meet Preference Capital and Debt in B02 before combining all three into WACC.)*

## 3. Confusions

1. **Retained earnings = "free money" vs opportunity cost:** *Test:* If Shailaja keeps ₹1 crore inside Varada Tools instead of paying a dividend, owners give up earning `Ke` elsewhere—so `Kr = Ke` (minus flotation savings / personal tax), never `0%`.
2. **D0 (last paid dividend) vs D1 (next expected dividend):** *Test:* Does the question say *"just paid"* (`D0`) or *"expected next year"* (`D1`)? If *"just paid"*, multiply by `(1 + g)` before dividing by `P0`.
3. **Flotation cost on retained earnings vs new equity:** *Test:* Did the company *issue new shares to the public*? Only then apply `(1 − f)` in the denominator; never apply `f` to retained earnings.
4. **Authorised vs Paid-up Capital (and Par Value vs Market Price):** *Test:* Memorandum ceiling = Authorised; money actually received per share × shares = Paid-up. Dividing Paid-up Capital by share count gives **Par Value**; dividing Market Cap by share count gives **Market Price**.
5. **Buy-back & Securities Premium trap:** *Test:* Can you pay cash dividend from Securities Premium (s. 52)? **No.** Can you fund a buy-back (s. 68) from an earlier issue of the *same* kind of shares? **No** (only a *different* kind).

## 4. Mind map

- **Centre:** B01 Owners' Money
  - **Equity Basics**
    - Residual risk capital
    - No mandatory dividend
    - Highest cost (`Ke`)
    - Two kinds only
  - **Capital Ladder**
    - Authorised MoA ceiling
    - Issued offered slice
    - Subscribed taken slice
    - Paid-up credited cash
    - Forfeited unpaid calls
  - **Rights & Approvals**
    - Sec 62 pre-emptive
    - 15–30d (Rule 7d)
    - Special Res ESOP/pref
    - LODR Reg 28
  - **Share Pricing**
    - Par vs premium
    - No discount (s.53)
    - TERP formula
    - DDM uses D1
  - **Internal Accruals**
    - Retained + depreciation
    - Equity reserve, not cash
    - Opportunity cost `Kr`
    - Personal tax `(1-tp)`

## 5. Sums

### Sum 1 — Par Value & Securities Premium (`B1.1f12`, `B1.1f15`)

- **Question:** Varada Tools has paid-up equity capital of ₹2,00,00,000 across 20,00,000 shares. It issues new shares at ₹60 each. Find par value and securities premium per share.
- **Pause:** Think before tapping the calculator—divide capital by share count, not market value.
- **Calculator key presses:** `20000000 ÷ 2000000 =` → `10`. Then `60 − 10 =` → `50`.
- **Answer:** Par Value = **₹10** per share; Securities Premium = **₹50** per share.
- **Decision meaning:** Only ₹10 goes to Share Capital; ₹50 goes to the Securities Premium Account (restricted under s. 52—cannot be paid out as cash dividend).
- **Second check:** `20,00,000 × 10 = ₹2,00,00,000` (paid-up capital). `10 + 50 = ₹60` (issue price).

### Sum 2 — Cost of Existing vs New Equity (Gordon DDM with Flotation Cost) (`B1.1f7`, `B1.1f8`, `B1.2f6`)

- **Question:** Varada Tools' share trades at `P0 = ₹100`. Next year's expected dividend is `D1 = ₹6`, growing at `g = 4%` per year. New shares carry a flotation cost of `f = 4%`. Find `Kr` (retained earnings) and `Ke(new)` (fresh issue).
- **Pause:** Remember—flotation cost hits *only* the fresh issue, not retained earnings.
- **Calculator key presses:**
  - `Kr`: `6 ÷ 100 =` → `0.06`; `+ 0.04 =` → `0.10` (**10%**).
  - `Ke(new)`: `100 × 0.96 =` → `96`; `6 ÷ 96 =` → `0.0625`; `+ 0.04 =` → `0.1025` (**10.25%**).
- **Answer:** `Kr = 10%`; `Ke(new) = 10.25%`.
- **Decision meaning:** Using internal profits saves Varada Tools 0.25% per year in flotation drag—but owners still expect 10%, not 0%.
- **Second check:** Net proceeds = `₹100 − 4% = ₹96`. `6 ÷ 96 = 1/16 = 6.25%`, plus `4%` growth = `10.25%`.

### Sum 3 — Rights Issue: TERP & Value of One Right (`B1.1f21`)

- **Question:** Varada Tools offers 1 new share at `S = ₹50` for every `N = 4` existing shares. Cum-rights market price is `P_cum = ₹100`. Find TERP and the value of one right.
- **Pause:** Do not divide by `N = 4`; there are `N + 1 = 5` shares after the issue.
- **Calculator key presses:**
  - `TERP`: `4 × 100 + 50 =` → `450`; `÷ 5 =` → `90`.
  - `Value of right`: `100 − 90 =` → `10`.
- **Answer:** `TERP = ₹90`; Value of one right = **₹10**.
- **Decision meaning:** An existing owner's value stays intact—four shares worth ₹90 each plus one right offsets the lower price of the new share.
- **Second check:** `(P_cum − S) ÷ (N + 1)` → `(100 − 50) ÷ 5 = 50 ÷ 5 = ₹10`.

### Sum 4 — Internal Cash Accrual (`B1.2f7`, `B1.2f9`)

- **Question:** In a year, Varada Tools reports `PAT = ₹6 crore`, pays `₹2 crore` as equity dividend, and charges `₹2 crore` as depreciation. Find internal cash accrual.
- **Pause:** Did the ₹2 crore depreciation actually leave the bank account? No.
- **Calculator key presses:** `6 − 2 + 2 =` → `6`.
- **Answer:** Internal Cash Accrual = **₹6 crore**.
- **Decision meaning:** Out of the ₹10 crore pump-line need, Varada Tools can fund ₹6 crore from inside this year and only needs ₹4 crore from outside.
- **Second check:** Retained Earnings = `6 − 2 = ₹4 crore`; add non-cash depreciation `₹2 crore` = `₹6 crore`.

## 6. Case & Past-Exam Questions

### 5-Mark Case Study — Kaveri Agro Plastics Ltd., Tumakuru

*Kaveri Agro Plastics Ltd., Tumakuru (MD: Raghav; CFO: Meenakshi), plans a ₹15 crore irrigation-pipe plant. Its cash flows in Years 1–2 will be volatile. Paid-up equity capital is ₹4 crore (40 lakh shares of ₹10 par). Meenakshi wants to issue new equity at ₹80 per share to fund part of the plant, while using ₹5 crore of accumulated free reserves.*

1. **Why is equity capital better suited than a bank loan for Years 1–2?** → Equity has no mandatory dividend or repayment date, reducing default risk during volatile cash flows, and boosts net worth and future borrowing capacity.
2. **How much goes to Share Capital and Securities Premium per new share?** → ₹10 to Share Capital (par value); `₹80 − ₹10 = ₹70` to Securities Premium Account (s. 52).
3. **Can Meenakshi use the Securities Premium Account to pay next year's cash dividend?** → No. Under s. 52(2), it can only be used for specified statutory purposes (bonus shares, writing off preliminary/issue expenses or redemption premium, buy-back under s. 68), never cash dividends.
4. **If Kaveri Agro issues shares on a preferential basis to a strategic partner, what approval is needed?** → Board resolution + **Special Resolution** of shareholders under s. 62(1)(c) (with a registered valuer report), plus prior in-principle approval from stock exchanges under SEBI LODR Reg 28(1) if listed.
5. **Meenakshi says the ₹5 crore free reserves are "zero-cost money." Is she right?** → No. Retained earnings carry an opportunity cost (`Kr`) equal to what shareholders could earn elsewhere (`Ke`), though `Kr < Ke(new)` because flotation costs are avoided.

### 5 Past-Exam Style Questions (points not covered in the case)

1. **Match capital types under the Companies Act, 2013:** Authorised (s. 2(8)) = MoA ceiling; Issued (s. 2(50)) = offered for subscription; Subscribed (s. 2(86)) = taken up by members; Paid-up (s. 2(64)) = credited as paid; Forfeited = cancelled for unpaid calls.
2. **What is the maximum voting power allowed for DVR equity shares under Indian rules?** → **74%** of total voting power (including DVRs) at any time under Rule 4 (Aug 2019 amendment); the earlier 3-year profit track-record rule was removed.
3. **Can a company issue normal equity shares at a discount to face value?** → No. Under s. 53(1)–(2), issuing shares at a discount is **void**, except sweat equity (s. 54) or debt-conversion under a statutory resolution plan/restructuring.
4. **How many days must a rights issue stay open?** → Companies Act s. 62(1)(a)(i) states **15 to 30 days**; Rule 12A shortens the minimum offer window to **7 days**.
5. **What formula adjusts Cost of Retained Earnings for personal dividend tax (`tp`) and brokerage (`b`)?** → `Kr = Ke × (1 − tp) × (1 − b)` (or `Ke × (1 − tp) ÷ (1 − tc)` when capital gains tax `tc` applies).

## 7. Homework

- **Question for Shailaja & Tejas:** *"Shailaja wants ₹4 crore more without diluting her voting control, yet she fears a bank loan's fixed EMI if a monsoon fails. Is there a middle-ground security that pays a fixed return with no bankruptcy trigger when profits vanish—and what trap sits inside Indian law if she tries to make it permanent?"* (Answered at the start of B02.)

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B01,1,B1.1f1 B1.1f2 B1.1f3 B1.1f10 B1.1f23,B1.1-2 B1.1-11 B1.1-12 B1.1-20 B2.1-30 B4.7-2 B1.1-6
B01,2,B1.1f12 B1.1f13 B1.1f15 B1.1f17 B1.1f18,B1.1-5 B1.1-9 B1.1-10 B1.1-16
B01,3,B1.1f4 B1.1f16 B1.1f20,
B01,4,B1.1f5 B1.1f6 B1.1f19 B1.1f21 B1.1f22 B1.1f24,B1.1-3 B1.1-4 B1.1-7 B1.1-8 B2.1-31
B01,5,B1.1f7 B1.1f8 B1.1f9,B1.1-1
B01,6,B1.2f1 B1.2f2 B1.2f3 B1.2f4 B1.2f7 B1.2f9 B1.2f10,B1.2-2 B1.2-3 B1.2-4 B1.2-6 B2.1-28
B01,7,B1.2f5 B1.2f6 B1.2f8 B1.2f11,B1.2-1 B1.2-5 B2.2-25
B03,MOVE,B1.1f11,B1.1-17 B1.1-19 B1.1-21
```

---

# B02 — Preference capital, term loans and debentures (B1.3, B1.4, B1.5)

## 1. Goal & Opening

- **Goal:** Compare the three non-equity funding routes—preference shares, bank term loans, and debentures—on tax shield, voting rights, redemption rules, appraisal ratios, and valuation so a credit officer picks the right instrument and catches legal traps.
- **Opening (answering B01's homework):** Next morning at Varada Tools. Tejas walks in with the answer to last night's puzzle: *"There IS a middle-ground security—**preference shares**. They pay a fixed dividend ahead of equity, trigger no default if profits vanish, and dilute no voting control at first. But Indian law bans making them permanent!"* Shailaja grins: *"Good. Now compare that against taking a term loan from Mandovi Bank or issuing debentures."*

## 2. Steps

### Step 1 — Preference shares: the hybrid security and its types

- *Link from previous step:* Opening scene—Tejas puts preference shares on the whiteboard between equity and debt.
- **Core points:** Equity = *"common stock"*; Preference = *"preferred stock"* (never reverse them). Fixed predetermined dividend + priority over equity on dividend and winding up. **Hybrid** because fixed dividend looks like debt, yet dividend is paid **after tax (NOT tax-deductible)** and missing a year does not cause bankruptcy. **No general voting rights**, EXCEPT under the 2nd proviso to **s. 47(2)**: if dividend stays unpaid for **2 years or more**, holders gain voting rights on **all resolutions** (applies to *both* cumulative and non-cumulative preference shares). **Types:** cumulative vs non-cumulative (presumed **cumulative**), participating vs non-participating (presumed **non-participating**), convertible vs non-convertible, redeemable, and **callable** (issuer's option to retire early when market rates fall—do not confuse with convertible).
- **Depth:** *asked often — taught slowly with an example* (`B1.3-3`, `B1.3-4`, `B1.3-7`, `B1.3-8`, `B1.3-10`, `B1.3-11`).

### Step 2 — Redemption rules (s. 55), CRR, private placement (s. 42), and Kp

- *Link from previous step:* Shailaja asks, *"If I can't make preference shares permanent, how long can I keep them and how do I pay them back?"*
- **Core points:** **s. 55(1):** irredeemable preference shares are **prohibited** in India. **s. 55(2):** maximum redemption is **20 years** (exception: **infrastructure projects** up to **30 years**, redeeming at least **10% per year from the 21st year**). Only **fully paid-up** shares may be redeemed, solely out of profits available for dividend or fresh-issue proceeds. Redeeming out of profits requires transferring nominal value to **Capital Redemption Reserve (CRR)**—usable **only** for fully paid bonus shares (never cash dividend or writing off losses). **Private placement (s. 42):** identified persons only, max **200 per FY** (excl. QIBs and ESOP employees), **no public advertisement** (s. 42(7)), return of allotment in **Form PAS-3** (penalty u/s 42(10): lower of amount raised or ₹2 crore). **Cost `Kp`:** irredeemable `PD ÷ NP`; redeemable `[PD + (RV − NP)/n] ÷ [(RV + NP)/2]`. **NEVER multiply `Kp` by `(1 − t)`.**
- **Depth:** *asked often — taught slowly with an example* (`A1.1-6`, `B1.3-1`, `B1.3-2`, `B1.3-5`, `B1.3-6`, `B1.3-12`).

### Step 3 — Term loans: how banks structure long-term CapEx debt

- *Link from previous step:* Shailaja says, *"Preference dividends aren't tax-deductible. What if I just borrow ₹4 crore from Mandovi Bank?"*
- **Core points:** Term loans run **3–10 years** (generally >1 yr up to 10 yrs) for **fixed assets / CapEx** (not routine working capital). Bilateral or syndicated/consortium—no public-issue flotation cost, flexible rescheduling, **but** backed by tangible **collateral** (first charge) and **restrictive covenants** (asset disposal, dividend cap, D/E cap). Repaid in amortised instalments after a **moratorium** (principal deferred; interest usually serviced/funded). **Interest During Construction (IDC)** is capitalised into project cost before commercial operations start, then expensed in P&L after COD. **Tax shield:** interest is tax-deductible (`Kd(after-tax) = Kd × (1 − t)` when profitable). Using debt when ROA > interest rate magnifies **EPS** without diluting control—*but* heavy borrowing raises bankruptcy risk and is **not** always better than low/no borrowing.
- **Depth:** *asked often — taught slowly with an example* (`B1.4-8`, `B1.4-9`, `B1.4-12`).

### Step 4 — Term-loan appraisal, Prime Mortgage, and External Benchmark Rate

- *Link from previous step:* Tejas flips the file to his side of the desk: *"Before Mandovi Bank says yes, here is what I check."*
- **Core points:** Four viability pillars (**Technical, Commercial, Financial, Managerial**) + ratios: **DSCR** = `(PAT + Dep + Interest) ÷ (Interest + Principal Instalment)` (banks typically require avg `≥ 1.50`, min `1.25`), **FACR**, **D/E ratio**, and promoter margin. **Prime Mortgage:** granted to borrowers with high credit score, strong history, low default risk, standard **LTV ≤ 80%**, competitive rate (vs subprime). **External Benchmark Rate:** all floating-rate retail/personal loans and floating-rate loans to **Micro, Small AND Medium Enterprises (MSMEs)** (medium included since 1 Apr 2020) must be linked to an External Benchmark Rate (Base Rate and BPLR are old systems).
- **Depth:** *asked often — taught slowly with an example* (`B1.4-1`, `B1.4-2`, `B1.4-7`).

### Step 5 — Term-loan valuation & EMI formula

- *Link from previous step:* Dattatreya asks, *"How much will leave our bank account every month if we take a loan?"*
- **Core points:** Loan value = present value of remaining scheduled EMIs discounted at current market yield: `PV = PMT × [1 − (1 + r)^(−n)] ÷ r`, so `EMI = P × r × (1 + r)^n ÷ [(1 + r)^n − 1]`. **Rule:** always convert annual nominal rate to **monthly (`r ÷ 12`)** and years to **months (`n × 12`)**.
- **Depth:** *asked often — taught slowly with an example* (`B1.4-3`, `B1.4-4`).

### Step 6 — Loan conversion, WCTL, and RBI Stressed Assets Directions (2025)

- *Link from previous step:* Tejas asks the hard question: *"What if the pump line struggles and the loan cannot be paid on schedule?"*
- **Core points:** **Term-loan conversion (s. 62(3)):** a term loan/debenture can convert to equity *without* a fresh s. 62(1) rights offer if the conversion option was approved beforehand by a **Special Resolution** when raised (RBI restructuring norms also permit lender conversion on default). **WCTL (Working Capital Term Loan):** carves out the irregular/hardcore part of Cash Credit into a fixed-schedule amortised term loan (*trap:* the old 90-day limit no longer applies). **RBI (Commercial Banks — Resolution of Stressed Assets) Directions, 2025:** after default → **30-day Review Period** + **Inter-Creditor Agreement (ICA)** (75% by value and 60% by number binds all). For borrowers **≥ ₹1,500 crore**, resolution plan within **180 days from END of Review Period**; else **20%** extra provision, and **+15% (35% total)** after **365 days from START of Review Period**. *(Below ₹1,500 cr: review applies, extra provision does not.)*
- **Depth:** *asked often — taught slowly with an example* (`B1.4-5`, `B1.4-6`, `B1.4-13`).

### Step 7 — Debentures: definition, secured vs unsecured, trust deed & s. 71 rules

- *Link from previous step:* Shailaja asks, *"Instead of one bank watching us, can we borrow from many investors through debentures?"*
- **Core points:** **s. 2(30)** defines *debenture* to include debenture stock, bonds, or any debt instrument **whether secured by a charge on assets or not** (contrast US textbook = strictly unsecured). Debenture holders are **creditors** entitled to fixed, tax-deductible interest under an **indenture (trust deed)** with protective covenants. **s. 71 rules:** **s. 71(1)** convertible option needs **Special Resolution**; **s. 71(2)** **NO voting rights** (even convertibles until actually converted); **s. 71(3) & Rule 18(1)** secured debentures max **10 years** (up to **30 years** for infrastructure, IFCs, IDF-NBFCs); **s. 71(4) & Rule 18(7) (amended Aug 2019)** **DRR** = **0%** for listed companies, AIFIs, banks, RBI-registered NBFCs/HFCs; **10%** for other unlisted companies (+ **15% DRF** where applicable); **s. 71(5)** **Debenture Trustee** mandatory for public issue or offer to **> 500 persons**.
- **Depth:** *asked often — taught slowly with an example* (`B1.5-2`, `B1.5-4`, `B1.5-6`, `B1.5-7`, `B1.5-8`, `B1.5-9`, `B1.5-11`, `B1.5-12`, `B1.5-13`, `B1.5-15`, `B1.5-17`, `B1.5-18`, `B1.5-19`, `B1.5-20`).

### Step 8 — Debenture types, options, after-tax Kd, and bond pricing

- *Link from previous step:* Dattatreya asks, *"How do we price a debenture—and what if we want to repay it early when rates drop?"*
- **Core points:** **Zero-coupon (deep-discount) bonds** pay no periodic coupon; return = par − issue price. **Subordinated debentures** rank junior to senior debt (higher coupon) yet ahead of preference/equity. **Transferability:** **Registered** (transfer deed) vs **Bearer** (mere delivery). **Tenure:** Redeemable vs Perpetual. **Options:** **Call option** belongs to the **ISSUER** (redeem early when rates fall); **Put option** belongs to the **INVESTOR** (sell back early). **After-tax cost (redeemable):** `Kd = [I(1 − t) + (RV − NP)/n] ÷ [(RV + NP)/2]`. **Bond Price:** `P0 = C × PVIFA(r, n) + RV × PVIF(r, n)` (if Coupon > YTM → **Premium**; = → **Par**; < → **Discount**). Semi-annual: halve `C` and `r`, double `n`.
- **Depth:** *asked often — taught slowly with an example* (`B1.5-1`, `B1.5-3`, `B1.5-5`, `B1.5-10`, `B1.5-14` *[bond half; SLM half belongs with depreciation]*, `B1.5-16`, `B1.5-21`, `B1.5-22`).

*(Note: `B1.3-9` on Basel III PNCPS moves to **B03** with `B1.6f16`; `B1.4-10` and `B1.4-11` on ICR move to **B05** where ICR is taught.)*

## 3. Confusions

1. **Kp vs Kd tax shield:** *Test:* Is the payout *interest* (deductible before tax) or *dividend* (paid after tax)? Multiply **Kd** by `(1 − t)`; **NEVER** multiply **Kp** by `(1 − t)`.
2. **US vs Indian debenture definition:** *Test:* Does Indian Companies Act s. 2(30) allow secured debentures? **Yes** (either secured or unsecured). US textbooks call debentures unsecured only.
3. **Call option vs Put option (and Callable vs Convertible):** *Test:* **Call** = **Issuer** calls it back early; **Put** = **Investor** puts it back early. **Convertible** = turns into equity.
4. **365-day stressed-asset clock:** *Test:* Count **180 days** from the **END** of the 30-day Review Period, but count **365 days** from the **START** of the Review Period.
5. **DSCR vs ICR:** *Test:* Does the denominator include **principal repayment** and the numerator add back **depreciation**? Yes = **DSCR**; `EBIT ÷ Interest` alone = **ICR**.

## 4. Mind map

- **Centre:** B02 Pref, Loans & Debs
  - **Preference Shares**
    - Hybrid, no tax shield
    - Max 20y (30y infra)
    - Unpaid 2y = vote
    - CRR bonus only
  - **Term Loans**
    - 3–10y CapEx debt
    - Tax-deductible interest
    - DSCR ≥ 1.50 typical
    - EBR for MSMEs
  - **Stressed & Restructuring**
    - s.62(3) prior SR
    - WCTL irregular CC
    - ICA 75% value
    - 180d end / 365d start
  - **Debentures**
    - s.2(30) secured/not
    - s.71(2) no vote
    - Trustee > 500
    - DRR 0% / 10%
  - **Pricing & Options**
    - Call = issuer
    - Put = investor
    - Coupon < YTM = discount
    - Halve C,r; double n

## 5. Sums

### Sum 1 — Cost of Redeemable Preference Shares (`Kp`) (`B1.3f8`)

- **Question:** Varada Tools issues `₹100` par preference shares with `10%` dividend (`PD = ₹10`), `₹4` flotation cost (`NP = ₹96`), redeemable at par (`RV = ₹100`) after `4` years. Find approximate `Kp` (tax rate 30%).
- **Pause:** Trap check—do you touch the 30% tax rate? **No.**
- **Calculator key presses:**
  - Numerator: `100 − 96 = 4`; `4 ÷ 4 = 1`; `10 + 1 = 11`.
  - Denominator: `100 + 96 = 196`; `196 ÷ 2 = 98`.
  - `Kp`: `11 ÷ 98 =` → `0.112245` (**11.22%**).
- **Answer:** `Kp ≈ 11.22%`.
- **Decision meaning:** Even at the same 10% headline rate, preference shares cost far more than a 10% term loan (7% after tax) because there is no tax shield.
- **Second check:** `11.22% × 98 = 10.996 ≈ 11` (`₹10` dividend + `₹1/yr` spread of the `₹4` flotation cost).

### Sum 2 — Preference Redemption Cash Outflow (`B1.3-6` pattern)

- **Question:** Varada Tools redeems `₹10 crore` preference shares at a `10%` premium plus `₹1 crore` accrued dividend. Find total cash outflow.
- **Pause:** Add face value, premium, and accrued dividend.
- **Calculator key presses:** `10 × 10% = 1`; `10 + 1 + 1 =` → `12`.
- **Answer:** Total cash outflow = **₹12 crore**.
- **Decision meaning:** Tejas must verify Varada Tools has ₹12 crore cash (or fresh-issue proceeds) ready before maturity, plus CRR if redeemed out of profits.
- **Second check:** Redemption price = `10 × 1.10 = ₹11 crore`; `+ ₹1 crore` dividend = `₹12 crore`.

### Sum 3 — After-Tax Cost of Term Loan & Redeemable Debenture (`B1.4f3`, `B1.5f8`)

- **Question:** Compare (a) a `10%` term loan (tax `30%`) and (b) a `₹1,000` par `10%` debenture (`I = ₹100`, `NP = ₹960`, `RV = ₹1,000`, `n = 4` yrs, tax `30%`).
- **Pause:** Apply `(1 − t)` to *interest* first.
- **Calculator key presses:**
  - (a) Term loan: `10 × 0.70 =` → **7.00%**.
  - (b) Debenture: `100 × 0.70 = 70`; `(1000 − 960) ÷ 4 = 10`; `70 + 10 = 80`; `(1000 + 960) ÷ 2 = 980`; `80 ÷ 980 =` → `0.08163` (**8.16%**).
- **Answer:** Term loan = **7.00%**; Debenture = **8.16%**.
- **Decision meaning:** Both beat the 11.22% preference shares on cost thanks to the 30% tax shield; the ₹40 issue discount lifts the debenture's cost by 1.16% over the term loan.
- **Second check:** `8.16% × 980 = 79.97 ≈ 80` (`₹70` after-tax coupon + `₹10/yr` amortised discount).

### Sum 4 — Bond Issue Price (`B1.5f9`, `B1.5f13`)

- **Question:** A `₹1,000` par bond pays `8%` annual coupon (`C = ₹80`), matures in `3` years, and market yield (YTM) is `10%`. Find issue price `P0`.
- **Pause:** Coupon (`8%`) < YTM (`10%`), so the price *must* be below `₹1,000` (discount).
- **Calculator key presses (year by year):**
  - Yr 1: `80 ÷ 1.1 =` → `72.73`
  - Yr 2: `80 ÷ 1.1 ÷ 1.1 =` → `66.12`
  - Yr 3: `1080 ÷ 1.1 ÷ 1.1 ÷ 1.1 =` → `811.42`
  - Sum: `72.73 + 66.12 + 811.42 =` → **₹950.26**.
- **Answer:** `P0 = ₹950.26` (discount bond).
- **Decision meaning:** Investors pay less than ₹1,000 so their extra ₹49.74 gain makes up for the lower 8% coupon.
- **Second check (PVIFA/PVIF):** `(80 × 2.48685) + (1000 × 0.75131) = 198.95 + 751.31 = ₹950.26`.

### Sum 5 — Term-Loan Monthly EMI (`B1.4f11`, `B1.4f15`)

- **Question:** Varada Tools borrows `P = ₹12,00,000` at `12%` p.a. (`r = 1%` per month) for `1` year (`n = 12` months). Find the monthly EMI.
- **Pause:** Never plug `12%` with `n = 12` months—always use `1%` (`0.01`).
- **Calculator key presses:**
  - `1.01 × 1.01` then press `=` 10 more times (total power 12) → `1.126825`.
  - Numerator: `1200000 × 0.01 × 1.126825 =` → `13521.90`.
  - Denominator: `1.126825 − 1 =` → `0.126825`.
  - `EMI`: `13521.90 ÷ 0.126825 =` → **₹1,06,618.55**.
- **Answer:** `EMI = ₹1,06,618.55` per month (total paid `₹12,79,422.56`; total interest `₹79,422.56`).
- **Decision meaning:** Month 1 interest is `₹12,000`, so `₹94,618.55` cuts principal right away—Tejas checks monthly cash flow can comfortably cover `₹1.07 lakh`.
- **Second check:** Average principal ≈ half of `₹12L` (`₹6L`) × `12%` = `₹72,000` interest (actual `₹79,422.56` is slightly higher because reducing balance stays above midpoint early on—matches!).

## 6. Case & Past-Exam Questions

### 5-Mark Case Study — Narmada Textiles Ltd., Nashik

*Narmada Textiles Ltd., Nashik (MD: Prakash; Finance Head: Sunita), issued ₹20 crore of 9% cumulative preference shares 3 years ago and has not paid dividend for the last 2 consecutive years. It also has a ₹25 crore bank term loan and plans a ₹10 crore secured debenture issue to 650 investors (unlisted manufacturing company).*

1. **Can the preference shareholders now vote at the AGM?** → Yes. Under the 2nd proviso to s. 47(2), unpaid dividend for **2 years or more** gives preference shareholders voting rights on all resolutions (applies to both cumulative and non-cumulative shares).
2. **What is the maximum redemption period allowed for Narmada's preference shares?** → **20 years** (irredeemable shares are barred under s. 55(1); the 30-year exception is only for infrastructure projects).
3. **Since the debenture offer goes to 650 investors, what must Narmada appoint before the issue?** → One or more **Debenture Trustees** under s. 71(5) (mandatory for public issues or offers to > 500 persons).
4. **What Debenture Redemption Reserve (DRR) percentage applies to Narmada?** → **10%** of outstanding debentures (unlisted non-financial company under Rule 18(7); 0% applies only to listed companies, AIFIs, banks, and RBI-registered NBFCs/HFCs).
5. **What is the maximum maturity for Narmada's secured debentures?** → **10 years** under s. 71(3) read with Rule 18(1) (30 years applies only to infrastructure, IFCs, and IDF-NBFCs).

### 5 Past-Exam Style Questions (points not covered in the case)

1. **Can debentures carry voting rights under the Companies Act, 2013?** → No. **s. 71(2)** strictly prohibits debentures with voting rights—even convertible debentures have zero voting rights until actually converted into equity.
2. **What is the private placement limit under Section 42?** → Identified persons only, max **200 in aggregate per FY** (excl. QIBs & ESOP employees), no public advertisement (s. 42(7)), return in **Form PAS-3**.
3. **What is a Prime Mortgage?** → A residential or commercial mortgage to a borrower with high credit score, strong history, low default risk, standard **LTV ≤ 80%**, and competitive interest rate.
4. **What is a Working Capital Term Loan (WCTL)?** → The irregular/hardcore part of a Cash Credit limit carved out into a fixed-schedule term loan; the old 90-day limit no longer applies.
5. **Under RBI's Stressed Assets Directions (2025), how is the ICA binding threshold defined, and when do 20% / 35% extra provisions apply?** → ICA binds all lenders at **75% by value and 60% by number**. For borrowers **≥ ₹1,500 crore**: +20% if no RP within 180 days from **END** of 30-day Review Period; +15% more (35% total) at 365 days from **START** of Review Period.

## 7. Homework

- **Question for Shailaja & Dattatreya:** *"Now you know the cost of equity (14%), preference (10%), and after-tax term loan (7%). If you take a mix of all three—say ₹5 cr equity, ₹1 cr preference, and ₹4 cr term loan—what is the single blended hurdle rate your ₹10 crore pump line must beat? And can a company in India also raise cheaper foreign money or green/convertible bonds without breaking RBI/SEBI rules?"* (Answered at the start of B03.)

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B02,1,B1.3f1 B1.3f3 B1.3f7 B1.3f9 B1.3f10 B1.3f12,B1.3-3 B1.3-4 B1.3-7 B1.3-8 B1.3-10 B1.3-11
B02,2,B1.3f2 B1.3f5 B1.3f6 B1.3f8 B1.3f11 B1.3f13,A1.1-6 B1.3-1 B1.3-2 B1.3-5 B1.3-6 B1.3-12
B02,SAME,B1.3f4,
B02,3,B1.4f1 B1.4f2 B1.4f3 B1.4f4 B1.4f5 B1.4f6 B1.4f7 B1.4f8,B1.4-8 B1.4-9 B1.4-12
B02,4,B1.4f9 B1.4f10 B1.4f16,B1.4-1 B1.4-2 B1.4-7
B02,5,B1.4f11 B1.4f15,B1.4-3 B1.4-4
B02,6,B1.4f12 B1.4f13 B1.4f17 B1.4f18,B1.4-5 B1.4-6 B1.4-13
B02,7,B1.5f1 B1.5f2 B1.5f3 B1.5f4 B1.5f5 B1.5f6 B1.5f14 B1.5f15,B1.5-2 B1.5-4 B1.5-6 B1.5-7 B1.5-8 B1.5-9 B1.5-11 B1.5-12 B1.5-13 B1.5-15 B1.5-17 B1.5-18 B1.5-19 B1.5-20
B02,8,B1.5f7 B1.5f8 B1.5f9 B1.5f10 B1.5f11 B1.5f13 B1.5f16,B1.5-1 B1.5-3 B1.5-5 B1.5-10 B1.5-14 B1.5-16 B1.5-21 B1.5-22
B03,MOVE,,B1.3-9
B05,MOVE,,B1.4-10 B1.4-11
```

---

# B03 — Other ways to raise money, and what the rules allow (B1.6)

## 1. Goal & Opening

- **Goal:** Blend all capital costs into WACC, decide how much debt is *too much* (MM & Trade-Off), and map India's alternative financing instruments—convertibles, REITs/InvITs, SFAC, ECBs, Masala bonds, and Basel III PNCPS—to their exact RBI/SEBI rules.
- **Opening (answering B02's homework):** Next evening at Haveri. Dattatreya writes the single blended hurdle rate for the ₹10 crore pump line on one line: *"50% equity at 14% + 10% preference at 10% + 40% after-tax term loan at 7% = **10.8%**. Anything returning less than 10.8% destroys value!"* Shailaja nods, then asks: *"And what if a bank says no—or what if we look beyond plain equity and plain rupee loans?"*

## 2. Steps

### Step 1 — The menu of alternative financing strategies

- *Link from previous step:* Opening scene—Shailaja looks beyond conventional equity, preference, term loans, and debentures.
- **Core points:** Alternative routes include **convertible bonds** (lower coupon + upside equity participation; `Conversion Value = Conversion Ratio × CMP`), **mezzanine finance**, **securitisation**, **ECBs**, **REITs** (**Real Estate Investment Trust**) / **InvITs**, **green bonds**, **venture capital / private equity**, **leasing**, and **government subsidies** (which cut promoter contribution or debt needed in the project financial matrix). **High-yield (junk/non-investment-grade) bonds** carry higher default risk and demand higher coupons after credit-rating downgrades.
- **Depth:** *asked often — taught slowly with an example* (`B1.6-1`, `B1.6-2`, `B1.6-4`).

### Step 2 — Blending all costs: WACC (and Net Debt)

- *Link from previous step:* Every new instrument changes the company's mix—so Dattatreya shows the single master formula that prices the whole balance sheet.
- **Core points:** First in Shailaja's words: *"Each slice's share of total market value, times its after-tax cost, added up."* Then the formula: `WACC = (E/V)Ke + (P/V)Kp + (D/V)Kd(1 − t)`. Always prefer **market-value weights** (or target weights) over historical book-value weights, and use **after-tax `Kd(1 − t)`**. When a firm holds idle cash, treat **cash as negative debt** (`Net Debt = Total Debt − Cash`); paying down debt with idle cash changes `V`, `E/V`, and `D/V` (as in `B1.1-21`).
- **Depth:** *asked often — taught slowly with an example* (`B3.9-43` plus `B1.1-17`, `B1.1-19`, `B1.1-21` moved from B01).

### Step 3 — How much debt is optimal? MM (1958/1963) & Trade-Off Theory

- *Link from previous step:* Seeing 7% debt is cheaper than 14% equity, Tejas asks, *"Why not fund the entire ₹10 crore with debt?"*
- **Core points:** **MM Proposition I (1958, no taxes/frictions):** firm value is independent of the debt–equity mix. **With corporate taxes (MM 1963):** `V_L = V_U + t × D`. **Trade-Off Theory:** optimal debt sits where the **marginal PV of the tax shield equals the marginal PV of expected financial distress/bankruptcy costs**. Beyond that point, **stop adding debt**—high business risk (volatile earnings) must be paired with **low** financial leverage; stable cash flows can carry more.
- **Depth:** *asked often — taught slowly with an example* (`B1.6-8`, `B1.6-9`).

### Step 4 — Agribusiness support: SFAC and Venture Capital Assistance (VCA)

- *Link from previous step:* Since Varada Tools serves farmers, Shailaja asks if government agribusiness equity exists.
- **Core points:** **SFAC** = **Small Farmers' Agri-Business Consortium**, an autonomous society promoted by the Dept. of Agriculture & Farmers Welfare, Ministry of Agriculture & Farmers Welfare, GoI. Under its erstwhile **VCA** scheme (with nationalised banks, SBI, IDBI), it provided interest-free venture capital equal to the **lowest of 10% of bank-assessed project cost, 26% of project equity, or ₹75 lakh** (NE/Hilly States: **lowest of 25% of cost, 40% of equity, or ₹75 lakh**; up to **₹3 crore** on merit), repayable after bank term loan, plus PDF support for DPRs. *(Note: poultry/dairy excluded under VCA; currently discontinued for fresh online applications, while SFAC promotes FPOs and eNAM.)*
- **Depth:** *asked once — one clear line* (`B1.6-3`).

### Step 5 — Overseas borrowing: ECB (2026 FEMA rules) & Masala Bonds

- *Link from previous step:* Dattatreya asks, *"What if we borrow abroad—who sets the ceiling, and who takes the currency risk?"*
- **Core points:** **FEMA (Borrowing and Lending) Regulations, 2018 (amended up to 16 Feb 2026):**
  - **ECB limit:** higher of **USD 1 billion outstanding** OR total outstanding borrowing (external + domestic) up to **300% of net worth** (standalone audited BS). *(Do NOT use the old USD 750M/FY limit! Exempt for regulated financial-sector borrowers.)*
  - **MAMP:** **3 years**; manufacturing sector may raise **1–3 yr** ECB up to **USD 150 million outstanding** (previously USD 50M/FY).
  - **Prohibited end-uses (Reg 3A(1)):** chit funds, Nidhi Company, real estate business / farmhouses, repaying domestic INR loans for restricted end-uses or classified as NPA.
  - **Cost ceiling:** prevailing market conditions; under-3-yr ECBs must meet the **Trade Credit cost ceiling**.
- **Masala Bonds:** **INR-denominated bonds issued overseas** by Indian resident entities (monitored under **ECB framework since Oct 3, 2017**). Currency risk shifts to the **foreign investor**—do **not** confuse with Euro-dollar bonds (USD-denominated outside the US).
- **Depth:** *asked often — taught slowly with an example* (`B1.6-10` + 2026 FEMA update).

### Step 6 — Who regulates what? (SEBI vs RBI) & Basel III PNCPS

- *Link from previous step:* Tejas closes his notebook with the bank-side rulebook that governs his own employer, Mandovi Bank.
- **Core points:** **Regulatory map:** **QIPs** → SEBI (ICDR); **InvITs** → SEBI (InvIT); **ECBs** → RBI (FEMA 1999); **Basel III AT1 perpetual bonds** → RBI Basel III Capital Regulations. **PNCPS (Perpetual Non-Cumulative Preference Shares):** issued directly by bank/AIFI (not SPV), fully paid in INR, perpetual, **no put option** (call option allowed **≥ 5 years**). **Critical cap:** `PNCPS + PDI` in **AT1** cannot exceed **1.5% of RWAs** (NOT 2%; excess may count in Tier 2 subject to limits).
- **Depth:** *asked once — one clear line* (`B1.6-7` and `B1.3-9` moved from B02).

## 3. Confusions

1. **PNCPS + PDI cap in AT1 (1.5% vs 2%):** *Test:* Under RBI Basel III, AT1 cap for `PNCPS + PDI` is **1.5% of RWAs** (never 2%); excess may spill into Tier 2.
2. **Masala Bonds vs Euro-dollar Bonds:** *Test:* **INR**-denominated overseas = **Masala Bond** (FX risk on foreign investor); **USD**-denominated outside the US = **Euro-dollar Bond**.
3. **2026 ECB limit vs old limit:** *Test:* For 2026 exams, use **higher of USD 1B outstanding or 300% of net worth** (and **USD 150M** for 1–3 yr manufacturing ECB)—*not* USD 750M/FY or USD 50M/FY.
4. **Who regulates QIP/InvIT vs ECB/AT1:** *Test:* Equity/unit market issues (**QIP, InvIT**) = **SEBI**; foreign debt & bank capital (**ECB, Basel III AT1**) = **RBI**.
5. **WACC book-value vs market-value weights (and pre-tax vs after-tax Kd):** *Test:* Always use **market-value** weights and **`Kd × (1 − t)`**.

## 4. Mind map

- **Centre:** B03 Alt Finance & Rules
  - **Alt Instruments**
    - Convertible lower coupon
    - High-yield junk bonds
    - REIT / InvIT / green
    - VC, PE, subsidies
  - **WACC & Theories**
    - Market-value weights
    - After-tax Kd(1−t)
    - MM 1958 irrelevant
    - Trade-off tax vs distress
  - **SFAC & VCA**
    - Small Farmers' Agri
    - 10% / 26% / ₹75L
    - NE: 25% / 40%
    - Discontinued online
  - **ECB (2026 Rules)**
    - USD 1B or 300% NW
    - MAMP 3y (mfg 1–3y)
    - No real estate/NPA
    - Masala = INR overseas
  - **Regulators & AT1**
    - QIP/InvIT = SEBI
    - ECB/AT1 = RBI
    - PNCPS call ≥ 5y
    - AT1 cap 1.5% RWA

## 5. Sums

### Sum 1 — WACC for Varada Tools' ₹10 Crore Expansion (`B1.6f2`, `B1.1-17` pattern)

- **Question:** Varada Tools plans to fund `₹10 crore` with `₹5 crore` equity (`Ke = 14%`), `₹1 crore` preference (`Kp = 10%`), and `₹4 crore` term loan (`Kd(after-tax) = 7%`). Find WACC.
- **Pause:** Are the debt and preference rates already after-tax? Yes (`7%` is already `10% × 0.70`; `Kp` has no tax shield).
- **Calculator key presses:**
  - Equity: `0.50 × 14 = 7.0`
  - Preference: `0.10 × 10 = 1.0`
  - Debt: `0.40 × 7 = 2.8`
  - Total: `7.0 + 1.0 + 2.8 =` → **10.8%**.
- **Answer:** `WACC = 10.8%`.
- **Decision meaning:** The new small-pump line must earn more than 10.8% per year after tax, or Shailaja destroys owners' value.
- **Second check (rupee cost):** `(5 × 14% = ₹0.70 cr) + (1 × 10% = ₹0.10 cr) + (4 × 7% = ₹0.28 cr) = ₹1.08 cr ÷ ₹10 cr = 10.8%`.

### Sum 2 — MM Proposition I with Taxes (1963) (`B1.6f3`)

- **Question:** An all-equity firm has value `V_U = ₹40 crore`. If it borrows `D = ₹10 crore` permanently at tax rate `t = 30%` (ignoring distress costs), what is levered firm value `V_L`?
- **Pause:** The gain equals the PV of the tax shield (`t × D`), not the full debt.
- **Calculator key presses:** `10 × 0.30 = 3`; `40 + 3 =` → **₹43 crore**.
- **Answer:** `V_L = ₹43 crore`.
- **Decision meaning:** Under pure MM (1963), taxes add ₹3 crore—but in the real world (Trade-Off Theory), Shailaja must subtract expected distress costs before adding more debt.
- **Second check:** Tax shield = 30% of ₹10 crore = ₹3 crore; added to ₹40 crore = ₹43 crore.

## 6. Case & Past-Exam Questions

### 5-Mark Case Study — Deccan Forge Ltd., Pune

*Deccan Forge Ltd., Pune (MD: Ananya; CFO: Vivek), is a manufacturing company with standalone net worth of ₹500 crore and total existing borrowing of ₹200 crore. It wants to raise foreign funding for a plant expansion, considers issuing INR-denominated bonds overseas, and also checks whether it can use foreign funds to repay an NPA-classified domestic rupee loan.*

1. **Under FEMA rules amended up to 16 Feb 2026, what is Deccan Forge's overall ECB borrowing limit?** → Higher of (a) **USD 1 billion** outstanding ECB or (b) total outstanding borrowing (external + domestic) up to **300% of net worth** (`₹1,500 crore` total; minus existing ₹200 crore leaves ₹1,300 crore headroom under the 300% limb, or up to USD 1B outstanding if higher).
2. **Since it is a manufacturing firm, can it raise ECB with maturity between 1 and 3 years?** → Yes, up to **USD 150 million outstanding** (complying with the Trade Credit cost ceiling).
3. **What are the INR-denominated bonds issued overseas called, and who bears FX risk?** → **Masala Bonds** (monitored under ECB framework since Oct 3, 2017); **foreign investors** bear the exchange-rate risk.
4. **Can Deccan Forge use ECB proceeds to repay its NPA-classified domestic INR loan?** → **No.** Under Reg 3A(1), ECB proceeds cannot be used for real estate/farmhouses, chit funds, Nidhi Companies, or repaying domestic INR loans for restricted end-uses or classified as NPA.
5. **Which regulator oversees Deccan Forge's ECB vs a domestic QIP?** → **RBI** (under FEMA 1999) oversees ECBs; **SEBI** (under ICDR Regulations) oversees QIPs.

### 5 Past-Exam Style Questions (points not covered in the case)

1. **What does REIT stand for?** → **Real Estate Investment Trust**.
2. **What does SFAC stand for?** → **Small Farmers' Agri-Business Consortium** (Dept. of Agriculture & Farmers Welfare, GoI).
3. **Under RBI Basel III norms, what is the AT1 cap for PNCPS + PDI, and when is a call option allowed?** → **1.5% of RWAs** (not 2%); call option allowed after **at least 5 years** (no put option; excess may count in Tier 2).
4. **Evaluate MM (1958) vs Trade-Off Theory:** → Both are true: without taxes/frictions, firm value is independent of leverage (MM 1958); with taxes and distress, debt brings both tax shields and expected distress costs (Trade-Off).
5. **A heavily indebted firm sees rising distress costs outweigh additional debt tax shields. What should the CFO do at the margin?** → **Stop increasing debt** beyond the value-maximising point.

## 7. Homework *(bridge to B04 — Operating Leverage)*

- **Question for Shailaja & Tejas:** *"Now that Varada Tools has locked in the ₹10 crore pump line with fixed factory rent, machines, and permanent staff, suppose pump sales jump by 10%—or drop by 10%—next season. Why will operating profit (EBIT) swing by **far more than 10%** in either direction?"* (Answered at the start of B04 — Operating Leverage.)

## 8. Machine-Checked CSV Table

```
lesson,step,fids,qids
B03,1,B1.6f1 B1.6f5 B1.6f6 B1.6f8,B1.6-1 B1.6-2 B1.6-4
B03,2,B1.6f2,B3.9-43
B03,3,B1.6f3 B1.6f4 B1.6f7,B1.6-8 B1.6-9
B03,4,B1.6f10,B1.6-3
B03,5,B1.6f11 B1.6f12 B1.6f13 B1.6f14 B1.6f17,B1.6-10
B03,6,B1.6f15 B1.6f16,B1.6-7
```

---

## End-of-Part Review Notes (B01–B03)

- **Needs something taught later:** B01 references `B1.1f11` (WACC) and three WACC numericals (`B1.1-17`, `B1.1-19`, `B1.1-21`), all moved to **B03** after learners meet Preference Shares and Debt in B02; B02 also holds two ICR questions (`B1.4-10`, `B1.4-11`) moved to **B05** (where ICR is taught), plus one mixed SLM+bond question (`B1.5-14`) whose SLM half belongs in the depreciation/capital-budgeting class.
- **Class pacing (too full or too thin):** **B02** is **heavy** (45 facts, 45 kept questions covering preference shares, term loans, and debentures plus EMI & bond pricing math), so consider splitting it into two sittings when recording; **B01** is **well-balanced** (33 kept facts, 25 kept questions), and **B03** is **concise and crisp** (16 own facts + `B1.1f11`, 9 own questions + 4 moved in).
