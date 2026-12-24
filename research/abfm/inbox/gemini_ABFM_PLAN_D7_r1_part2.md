# ABFM_PLAN_D7 r1 — Part 2 (Classes D25 and D26)

## Input CSV Verification (Row Counts & Last IDs)

All CSV files for Part 2 were read in full and match the expected counts and last IDs:

- `D25_facts.csv`: **21 rows**, last ID `D7.13f9` (matches expected 21 / `D7.13f9`)
- `D25_questions.csv`: **5 rows**, last ID `D7.13-3` (matches expected 5 / `D7.13-3`)
- `D26_facts.csv`: **28 rows**, last ID `D7.12f9` (matches expected 28 / `D7.12f9`)
- `D26_questions.csv`: **18 rows**, last ID `D7.12-5` (matches expected 18 / `D7.12-5`)

This Part 2 covers **D25** and **D26** in full. Part 1 (`from_gemini_ABFM_PLAN_D7_r1_part1.md`) covers **D23** and **D24**.

---

# D25 — The SPAC marries: the merger and the de-SPAC (`D7.4`, `D7.13`)

## 1. Goal & Opening

- **Goal**: Walk through the 5-step de-SPAC merger mechanics, enforce the 80% Fair Market Value test and shareholder approval/redemption rules (US vs. IFSCA), and apply SEC July 2024 co-registrant and Rule 145a liability rules.
- **Opening (from `story.md`)**: Picking up Swathi's homework question from D24, Yazhini laughs: "Wait — Thulir has ₹6 crore sales today, so could a \$100 million SPAC even legally buy us?" Kabir shakes his head: "There is an **80% size test**, a shareholder vote, and a wall of audit and liability paperwork." Mr. Ponnappa writes **DE-SPAC** on the whiteboard: "This is the moment the blank-check shell marries the real operating business — and where most deals either succeed or fall apart."

## 2. Steps & 3. Depth

1. **Step 1 — What a De-SPAC Merger Is & Legal Structures (`D7.4f1`, `D7.4f6`, `D7.4f10`, `D7.13f1`)**
   - *Link*: How does a listed cash shell turn into a listed solar-dryer company overnight?
   - *Content*:
     - **De-SPAC (`D7.4f1`, `D7.4f10`, `D7.13f1`)**: Business combination where the listed SPAC merges with a private operating target, transferring trust + PIPE cash to the target and launching the operating company under a new ticker (redemption rights end and sponsor promote unlocks subject to lock-up). Distinguish from a classic reverse merger (private firm acquires an existing operating/dormant public shell).
     - **Legal & Accounting Nuance (`D7.4f1`, `D7.4f6`)**: Standard structure = **Reverse Triangular Merger** (SPAC's merger sub merges into target, leaving target as surviving operating subsidiary); complex tax variants = **Up-C** (LLC/partnership targets with Tax Receivable Agreements) and **Double-Dummy** (new parent acquires both). In accounting (Ind AS 103 / ASC 805), the private target is usually the **accounting acquirer** (reverse recapitalisation) even though the SPAC is the legal acquirer!
   - *Depth*: **Asked often** (definition & de-SPAC meaning in 3 of 5 questions) — teach clearly with the Reverse Triangular Merger picture.
2. **Step 2 — The 80% Fair Market Value Test & IFSCA Related-Party Ban (`D7.4f2`, `D7.4f7`, `D7.4f8`, `D7.4f9`)**
   - *Link*: Answering Yazhini's opening question — why can't a \$100M SPAC buy a tiny ₹6 crore company just to unlock the sponsor's promote?
   - *Content*:
     - **80% FMV Test (`D7.4f2`, `D7.4f7`)**: Target's aggregate Fair Market Value must be **\$\ge 80%\$ of the money held in the trust/escrow account** (NYSE, Nasdaq, and IFSCA — NOT 80% of the SPAC's market cap!). Under **IFSCA (`D7.4f7`)**, subtract **BOTH** deferred underwriting commissions held in escrow **AND** taxes payable on escrow income BEFORE taking 80%.
     - **IFSCA Audit & Related-Party Gates (`D7.4f8`, `D7.4f9`)**: IFSCA detailed business-combination prospectus requires audited target financials for at least the **previous 3 financial years** (`D7.4f8`), and **strictly prohibits** any related-party transaction or connection of sponsor/associates with the business combination (`D7.4f9` — disclosure alone does NOT cure it!).
   - *Depth*: **Asked once / syllabus core** — work one crisp IFSCA 80% FMV calculation.
3. **Step 3 — Shareholder Approval, the "20% Wrong-Key" Trap & Dissenting Redemptions (`D7.4f3`, `D7.4f11`, `D7.4f12`, `D7.13f4`, `D7.13f8`, `D7.13f9`)**
   - *Link*: Who must vote YES for the merger to pass, and who gets to walk away with escrow cash?
   - *Content*:
     - **Majority (`> 50%`) Voting Rule (`D7.4f11`)**: De-SPAC approval requires **majority (`> 50%`)** of voting shareholders — **NOT 20%!** *(Wrong Recalled Key Trap in `D7.4-1`: 20% is the sponsor promote stake, NOT the voting threshold! In US practice, sponsors commit via Letter Agreement to vote their ~20% YES, leaving only `30 / 80 = 37.5%` of public shares needed to hit 50%.)*
     - **IFSCA Exclusion of Sponsors (`D7.4f12`)**: Under **IFSCA Reg. 54(5)**, prior approval requires a **majority (`> 50%`) of shareholders OTHER than sponsors** (sponsors CANNOT vote toward the threshold!).
     - **Redemption Rules (`D7.13f4`, `D7.13f8`, `D7.13f9`)**: US = any public holder can vote YES and still redeem; **IFSCA Reg. 54(6)** = ONLY a non-sponsor shareholder who **voted AGAINST** can redeem (and under Reg. 54(6) Explanation `D7.13f8`, the SPAC may deny redemption to non-voting/abstaining holders!). Also under **IFSCA Reg. 54(7)** (`D7.13f9`), any **change in control of the SPAC** itself triggers a redemption option for non-sponsor shareholders (net of taxes payable).
   - *Depth*: **Asked often** (`D7.4-1`, `D7.13-3`) — drill the wrong 20% key twice on the calculator and contrast US vs. IFSCA voting/redemption side by side.
4. **Step 4 — The 5-Step De-SPAC Execution Playbook & Minimum Cash Condition (`D7.4f4`, `D7.13f2`, `D7.13f3`, `D7.13f5`, `D7.13f6`)**
   - *Link*: Once the 80% test and voting rules are clear, walk through the five operational steps from signing to new ticker.
   - *Content (ordered story with memory hook **B-P-V-C-S** — **B**CA/PIPE, **P**CAOB/S-4, **V**ote/Redeem, **C**lose/Ticker, **S**uper 8-K/Resale S-1)*:
     1. **BCA & PIPE (`D7.13f2`, `D7.4f4`)**: Sign Business Combination Agreement (rollover equity, earn-outs, **Minimum Cash Condition**) + binding PIPE subscriptions; waiving minimum cash leaves the combined firm undercapitalized while suffering full promote dilution.
     2. **PCAOB Audit & Form S-4 (`D7.13f3`)**: Target upgrades 2–3 years of financials to **PCAOB** audit standards (#1 bottleneck — private AICPA audits are NOT accepted!).
     3. **Vote & Redemptions (`D7.13f4`)**: Clear SEC/IFSCA comments, hold vote, settle redemptions.
     4. **Closing, Funds Flow & Ticker Change (`D7.13f5`)**: Net trust + PIPE cash transfers; Class B converts to Class A; combined company is an **"ineligible issuer"** for **3 years** under SEC rules (no WKSI / free-writing prospectus).
     5. **Post-Closing Filings (`D7.13f6`)**: **Super 8-K** within **4 business days**, **SRC (Smaller Reporting Company)** re-determination within 4 business days, and **Resale S-1** registering PIPE/sponsor shares (often creates a second wave of share supply!).
   - *Depth*: **Asked once** (`D7.13-2`) — crisp 5-step **B-P-V-C-S** flow.
2. **Step 5 — US SEC July 2024 Liability Revolution: Rule 145a & Target Co-Registrant (`D7.4f3`, `D7.4f5`, `D7.13f2`)**
   - *Link*: Swathi asks: "If Yazhini signs a US de-SPAC registration statement and projections miss, is she personally liable?"
   - *Content*: Under **SEC Final Rules 33-11265 (effective 1 July 2024)**:
     - **SEC Rule 145a (`D7.4f3`)**: Every de-SPAC is legally deemed a **"sale of securities"** to the SPAC's existing shareholders, closing the pre-2024 loophole and triggering IPO-grade Securities Act liability.
     - **Co-Registrant Rule (`D7.4f5`)**: The private target company and its officers/directors MUST sign Form S-4/F-4 as **co-registrants**, bearing strict **Section 11 misstatement liability** (plus mandatory projection assumption & board-view disclosures `D7.13f2`).
   - *Depth*: **Syllabus core / 2024 regulatory update** — one crisp "Before vs. After 1 July 2024" card.

## 4. Confusions (5 Pairs)

2. **20% Sponsor Promote vs. >50% De-SPAC Approval Threshold**: *Test* — 20% is the sponsor's equity stake (recalled key trap!); approval ALWAYS requires **> 50%** (in US: 37.5% of public shares if sponsor votes 20% YES; in **IFSCA Reg. 54(5)**: > 50% of **non-sponsor** shares!).
3. **80% of Escrow Net Base vs. 80% of SPAC Market Cap**: *Test* — The 80% FMV test is measured against **escrow/trust funds** (under IFSCA, minus BOTH deferred underwriting commission AND taxes payable on escrow income), NOT market cap.
4. **Accounting Acquirer vs. Legal Acquirer**: *Test* — Legally the SPAC acquires the target; in accounting (Ind AS 103 / ASC 805), the **private operating target** is normally the **accounting acquirer** (reverse recapitalisation).
5. **PCAOB Audit vs. Private AICPA Audit**: *Test* — US de-SPAC S-4 filings reject private AICPA audits and require full public-company **PCAOB audits** (IFSCA requires **3 years** of audited target financials).
6. **Dissenting vs. Abstaining Shareholders under IFSCA**: *Test* — Under IFSCA Reg. 54(6), ONLY shareholders who vote **AGAINST** have a guaranteed redemption right; the SPAC may deny redemption to **non-voting/abstaining** holders.

## 5. Mind Map

- **Centre**: SPAC Merger & De-SPAC
  - **Structure & Accounting**
    - Reverse Triangular Merger
    - Up-C / Double-Dummy (tax)
    - Target = accounting acquirer
    - Redemption ends at close
  - **80% Test & IFSCA Gates**
    - Target FMV ≥ 80% net escrow
    - Subtract def fee + escrow tax
    - 3-yr audited financials (IFSCA)
    - Zero sponsor related-party
  - **Voting & Redemption**
>     - 50% needed (NOT 20%!)
    - US: 37.5% public (+20% sponsor)
    - IFSCA: >50% non-sponsors only
    - IFSCA: vote AGAINST to redeem
    - Change of control → redemption
  - **5-Step De-SPAC (B-P-V-C-S)**
    - BCA + PIPE (Min Cash Cond)
    - PCAOB audit + Form S-4
    - SEC Rule 145a + s.11 co-reg
    - Close + 3-yr ineligible issuer
    - Super 8-K (4d) + Resale S-1

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — IFSCA 80% Fair Market Value Test

- *Question*: Suppose a GIFT City SPAC holds **\$100 million** in escrow, including **\$3 million** deferred underwriting commission and **\$2 million** taxes payable on escrow income. What is the minimum target FMV required? *(Pause)*
- *Calculator*: Net escrow base = `100 − 3 − 2 = 95`; 80% minimum = `95 × 80 % = 76`.
- *Answer*: **\$76 million**.
- *Meaning*: A tiny ₹6 crore startup like Thulir today cannot merge with a \$100M SPAC — the target must be at least \$76M.
- *Second check*: `95 × 0.80 = $76M` (`100 − 5 = 95`; `95 − 19 = 76`).
- *When this road leads you wrong*: Taking 80% of gross \$100M (`$80M`) without subtracting deferred commission and escrow-income taxes.

### Sum 2 — De-SPAC Shareholder Approval Math (Fixing the Wrong "20%" Recalled Key)

- *Question*: A US SPAC has **100 million** voting shares: 20 million sponsor shares (bound via Letter Agreement to vote YES) and 80 million public shares. What percentage of **public shares** must vote YES to reach 50% (+1 share)? And what if this SPAC were listed in GIFT City under **IFSCA Reg. 54(5)**? *(Pause)*
- *Calculator*:
  - **US**: Total votes needed = `100 × 50 % = 50` (+1 share). Minus sponsor's `20` = `30` million public shares (+1). As % of public shares: `30 ÷ 80 = 0.375` (**37.5%** + 1 share).
  - **IFSCA Reg. 54(5)**: Sponsors excluded! Majority of 80M public shares = `80 × 50 % = 40` (+1 share), i.e., **> 50% of non-sponsor shares**.
- *Answer*: **US**: `> 37.5%` of public shares (total `> 50%`, NEVER 20%); **IFSCA**: `> 50%` of non-sponsor shares (`> 40M` shares).
- *Meaning*: In the US, sponsor voting lowers the public hurdle to 37.5%, whereas IFSCA protects minority holders by excluding sponsors completely.
- *Second check (US)*: `20% + (0.375 × 80%) = 20% + 30% = 50%`.
- *When this road leads you wrong*: Selecting "20%" (the sponsor promote stake) as the required approval vote!

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Visakhapatnam Marine Robotics Limited (Visakhapatnam, Andhra Pradesh)

**Visakhapatnam Marine Robotics Limited** (CEO **Srinivas Rao**, finance head **Padma Latha**) negotiates a de-SPAC merger with **Bayview IFSC Acquisition Corp**, a GIFT City SPAC holding **USD 80 million** in escrow (which includes **USD 2.5 million** deferred underwriting commission and **USD 1.5 million** taxes payable on escrow income). Bayview has 8 million public shares and 2 million sponsor shares (20%). During diligence, two issues emerge: (1) Bayview's lead sponsor owns a 15% associate stake in Visakhapatnam Marine Robotics, and (2) an abstaining public shareholder who did not vote demands escrow redemption. Meanwhile, Padma also compares a rival US SPAC offer subject to SEC July 2024 rules.

**Questions (1 mark each)**:

1. Compute the minimum aggregate Fair Market Value required for Visakhapatnam Marine Robotics under IFSCA's 80% test.
   - *Answer*: Net escrow \$= 80 - 2.5 - 1.5 = \text{USD } 76\text{ million}\$; Minimum FMV \$= 80% \times 76 = \mathbf{\text{USD } 60.8\text{ million}}\$.
2. Under IFSCA Reg. 54(5), how many public shares must vote YES to approve the merger — and can Bayview's sponsors vote their 2 million shares toward that threshold?
   - *Answer*: More than **4 million** public shares (\$> 50%\$ of 8 million non-sponsor shares). **No** — IFSCA Reg. 54(5) excludes sponsors from the approval majority.
3. Can Bayview cure the sponsor's 15% associate connection simply by disclosing it prominently in the prospectus?
   - *Answer*: **No.** IFSCA **strictly prohibits** any related-party transaction or connection of the sponsor/associates with the business combination — disclosure alone does not permit it.
4. Is Bayview legally required to grant redemption rights to the abstaining public shareholder who did not vote?
   - *Answer*: **No.** Under IFSCA Reg. 54(6) and its Explanation, guaranteed redemption belongs only to non-sponsor shareholders who **voted AGAINST**; the SPAC has the option NOT to extend redemption rights to non-voting shareholders.
5. Under the rival US SPAC offer (SEC Final Rules 33-11265, eff. 1 July 2024), what liability status applies to Visakhapatnam Marine Robotics and CEO Srinivas Rao on the Form F-4/S-4 registration statement?
   - *Answer*: They must sign as **co-registrants**, bearing strict **Section 11 misstatement liability** (and SEC Rule 145a deems the de-SPAC a "sale of securities").

### 5 Past-Exam Style Questions (Untouched Points)

1. **IFSCA Audited Financials**: How many previous financial years of audited target financial statements must an IFSCA SPAC business-combination prospectus include?
   - *Answer*: At least **3 previous financial years**.
2. **IFSCA Change-in-Control Redemption**: Under IFSCA Regulation 54(7), what right must a SPAC provide if there is a change in control of the SPAC itself?
   - *Answer*: A **redemption option to non-sponsor shareholders** (net of taxes payable).
3. **US De-SPAC Audit Bottleneck**: Why are private-company AICPA audits rejected for US de-SPAC Form S-4 filings?
   - *Answer*: US de-SPAC filings mandate public-company **PCAOB audits** (typically 2–3 years of financials), making PCAOB upgrade the #1 timeline bottleneck.
4. **Post-Closing Filings & Supply Wave**: Within how many business days of US de-SPAC closing must the Super 8-K and SRC re-determination be completed, and why does the Resale S-1 often pressure the stock?
   - *Answer*: Within **4 business days**; when the **Resale S-1** becomes effective, PIPE investors (and later sponsors) become free to sell restricted shares, creating a second wave of share supply.
5. **Ineligible Issuer Status**: For how many years post-de-SPAC is the combined US company classified as an "ineligible issuer" under SEC rules?
   - *Answer*: **3 years** (barring WKSI status and free-writing prospectuses initially).

## 8. Homework

- **Question**: Suppose a SPAC closes with 80% of public shareholders redeeming their shares — what happens to the net cash per share left for the target, how do \$11.50 warrants and Forward Purchase Agreements (FPAs) work, and what six legal agreements hold a SPAC IPO together? *(Answered inside D26's opening story.)*

## Machine-Check CSV (D25)

```
lesson,step,fids,qids
D25,1,D7.4f1 D7.4f6 D7.4f10 D7.13f1,D7.4-2 D7.13-1 D7.13-2
D25,2,D7.4f2 D7.4f7 D7.4f8 D7.4f9,
D25,3,D7.4f3 D7.4f11 D7.4f12 D7.13f4 D7.13f8 D7.13f9,D7.4-1 D7.13-3
D25,4,D7.4f4 D7.13f2 D7.13f3 D7.13f5 D7.13f6,
D25,5,D7.4f5,
D25,SAME,D7.13f7,
```

*Note*: `D7.13f7` (`SAME`) repeats `D7.4f12` (IFSCA majority approval by non-sponsor shareholders). `D7.4-1` had a wrong printed key ("20%"); worked twice in Sum 2 and flagged explicitly.

---

# D26 — Units, warrants and promises: how a SPAC is financed (`D7.8`, `D7.10`, `D7.11`, `D7.12`)

## 1. Goal & Opening

- **Goal**: Analyse SPAC capital structure and redemption dilution math, value SPAC warrants (cash vs. cashless exercise), distinguish FPAs/NRAs/PIPEs, and identify the exact role of every SPAC IPO legal agreement and the Green Shoe Option.
- **Opening (from `story.md`)**: Answering Swathi's final Module D homework question, Kabir opens a spreadsheet at Thulir Dryers. "Look at what happens if 80% of public SPAC investors take their money back at the vote," Kabir warns Yazhini: "the sponsor's 20% founder shares do NOT shrink, the fees do NOT shrink, and the warrants sit over our heads like a ceiling!" Mr. Ponnappa nods: "In our final class of Module D, let us open the financing engine of a SPAC — **capital stack & dilution**, **warrants**, **forward purchase promises**, and the **seven legal contracts** that bind it all."

## 2. Steps & 3. Depth

1. **Step 1 — SPAC Capital Stack, the 20%-vs-25% Promote Trap & Redemption Dilution (`D7.8f1`, `D7.8f2`, `D7.8f3`, `D7.8f4`, `D7.8f6`)**
   - *Link*: Before looking at warrants or PIPEs, check who owns the slices of the post-merger pie — and how redemptions crush net cash per share.
   - *Content*:
     - **Sponsor Promote Math Trap (`D7.8f1`)**: To hold **20%** of *total* post-IPO equity (IFSCA Reg. 48(2): **15%–20%**), founder shares equal **25% of public shares** (e.g., 5M founder / [20M public + 5M founder] = 20%, NOT 20% of 20M!). Pre-IPO sponsor subscription under **IFSCA Reg. 48(3)** (`D7.8f3`): lower of **USD 10M or 2.5% of issue size** (sponsor's only real cash at risk).
     - **Four Post-Merger Equity Slices (`D7.8f2`)**: (1) Target Rollover Equity (60%–80%, largest), (2) Non-Redeeming Public Shares, (3) Sponsor Promote (converted to Class A; anti-dilution clause `D7.8f4` preserves 20% across IPO + PIPE unless waived), and (4) PIPE / FPA shares — plus Warrant & Earn-out overhang (distinguish **Basic** vs. **Fully Diluted** ownership!).
     - **Redemption Sensitivity (`D7.8f6`)**: \$\text{Net Cash per Share} = \frac{\text{Remaining Trust Cash} - \text{Deal Fees}}{\text{Remaining Public Shares} + \text{Promote Shares}}\$ — collapses sharply at 75%–90% redemption!
   - *Depth*: **Asked often** (20% promote vs. 80% public asked twice) — work the 0%-vs-80% redemption dilution sum twice!
2. **Step 2 — SPAC Warrants: Strike Price, Exercise Window, Cashless Math & Accounting (`D7.8f5`, `D7.10f1`, `D7.10f2`, `D7.10f3`, `D7.10f4`, `D7.10f5`, `D7.10f6`, `D7.10f7`)**
   - *Link*: Why do hedge funds happily park cash in a \$10 SPAC unit for two years? Because of the detachable warrant sweetener!
   - *Content*:
     - **Strike Price (`D7.10f1`)**: Set at IPO issuance at a **15% premium** over unit price — US benchmark **\$11.50** on a \$10 IPO (recalled in **8 exam questions**!). Under **IFSCA Reg. 54(13)(b)**, exercise price **cannot be lower than IPO equity price**; max 1 warrant/share; fractional warrants must be combined into whole warrants.
     - **Exercise Window & Expiry (`D7.10f2`, `D7.10f7`)**: Exercisable ONLY after the **later of 30 days post-de-SPAC OR 12 months post-IPO** (NEVER before merger closes!); expires **5 years** post-closing, or **\$0 immediately** on liquidation. Under **IFSCA Reg. 54(13)(f)** (`D7.10f7`), warrants have **ZERO entitlement to escrow funds on liquidation OR redemption**.
     - **Public vs. Private Warrants & Cashless Exercise (`D7.10f3`, `D7.10f4`)**: Public warrants callable by company if stock \$\ge \mathbf{\$18.00}\$ (20 of 30 trading days); sponsor private-placement warrants are non-redeemable while held by sponsors and allow **cashless exercise**: net shares per warrant \$= \frac{P - E}{P}\$ (less dilution, zero cash inflow).
     - **Detachability, Overhang & Liability Accounting (`D7.10f5`, `D7.10f6`, `D7.8f5`)**: Units split ~52 days post-IPO ("free option" arbitrage); large \$11.50 warrant pools cap stock rallies (prompting smaller 1/4–1/5 fractions or **SPAC Rights** converting to e.g. 1/10 share at \$0). Under **SEC April 2021 accounting guidance (`D7.8f5`)**, warrants with tender-offer/variable clauses are **derivative liabilities** marked to fair value through P&L each quarter (creating non-cash earnings swings).
   - *Depth*: **Asked often** (warrant strike price \$11.50 & basis is the #1 tested topic in D26!) — teach slowly with the cashless-exercise sum.
3. **Step 3 — Forward Purchase Agreements (FPAs), NRAs & Prepaid Forwards (`D7.11f1`, `D7.11f2`, `D7.11f3`, `D7.11f4`, `D7.11f5`, `D7.11f6`)**
   - *Link*: How can a SPAC reassure Yazhini that cash will actually arrive at closing even if public investors redeem?
   - *Content*:
     - **FPA vs. PIPE (`D7.11f1`, `D7.11f2`, `D7.11f5`)**: **FPA** is a binding pre-commitment signed **AT or BEFORE the SPAC IPO** (before any target is known, typically at \$10/share) to buy extra shares/units upon closing (committed vs. optional) — **PIPE** is signed **AT DE-SPAC** after target selection. Affiliate FPAs (`D7.11f6`) carry pricing/conflict risks (disclosed under SEC Item 1603(b)) and lack arm's-length PIPE validation.
     - **Non-Redemption Agreements (NRAs) (`D7.11f3`)**: Holders agree NOT to redeem public shares in exchange for sponsor-transferred founder shares/fees (disclosed under SEC Subpart 1600).
     - **Prepaid Forward Purchase (`D7.11f4`)**: Counterparty buys redeeming shares and settles later on post-merger price — preserves headline cash temporarily, NOT permanent net cash if put back at ~\$10 (creates derivative liability).
   - *Depth*: **Never asked in CSV but in syllabus** — crisp 3-row card comparing FPA vs. PIPE vs. NRA.
4. **Step 4 — The Seven Core SPAC IPO Legal Agreements & Green Shoe Option (`D7.12f1`, `D7.12f2`, `D7.12f3`, `D7.12f4`, `D7.12f5`, `D7.12f6`, `D7.12f7`, `D7.12f8`, `D7.12f9`)**
   - *Link*: Kabir pulls out the legal closing binder: "Which exact contract does what — and who signs the Sponsor Letter Agreement?"
   - *Content (taught as a clean 7-contract checklist with memory hook **C-U-T-W-L-P-A**)*:
     1. **Charter / Certificate of Incorporation (US) or MAA (India/IFSCA) (`D7.12f6`, `D7.12f8`)**: Foundational document defining governance, Class A/B rights, sunset (18–24 / 36 mo), 80% rule, anti-dilution, trust limits, and historically \$5,000,001 min net tangible assets.
     2. **Underwriting Agreement (`D7.12f1`, `D7.12f9`)**: Sets \$10 unit price, 2% upfront + 3.5% deferred fee, and **Green Shoe (over-allotment) Option** (up to **15%** extra units for **45 days** in US SPACs). Contrast **India SEBI ICDR Regs 2018 (`D7.12f9`: Reg. 57 IPO / 153 FPO / 279 SME)**: discretionary post-listing price stabilisation via up to **15%** over-allotment borrowed from promoters, managed by Stabilising Agent for up to **30 days** — does NOT guarantee listing price!
     3. **Investment Management Trust / Escrow Agreement (`D7.12f2`)**: With independent trustee; governs 100% IPO cash custody, Treasury investments, tax withdrawals, release triggers (adverse amendment needs ~65%+ vote + redemption offer).
     4. **Warrant Agreement (`D7.12f3`)**: With warrant agent; sets \$11.50 strike, exercise window, 5-year expiry, \$18 call, and private-warrant carve-out.
     5. **Sponsor Letter Agreement (LOA / Insider Letter) (`D7.12f4`, `D7.12f7`)**: Executed at IPO between **SPAC, Sponsor, officers, and directors (alongside IPO underwriters — NOT target company!)** — commits them to: (i) vote FOR board-approved merger, (ii) WAIVE redemption/liquidation claims on founder shares, (iii) observe lock-ups, and (iv) **indemnify the SPAC/Trust Account against third-party creditor/vendor claims** reducing trust cash below the redemption floor (unless vendor signed a trust waiver).
     6. **Private Placement Warrant Purchase Agreement & Registration Rights Agreement (`D7.12f5`)**: Documents sponsor's at-risk cash warrant purchase; Registration Rights lets sponsors demand resale registration post-lock-up (need BOTH lock-up expiry AND effective registration to sell!).
     7. **Administrative Services Agreement (`D7.12f6`)**: Modest monthly office/secretarial fee (e.g., \$10,000/month from non-trust working capital) — **ZERO cash salaries** to sponsor officers from the Trust Account!
   - *Depth*: **Asked often** (Charter, LOA indemnification, IPO agreements asked 6+ times) — drill who signs the LOA and the 30-day India vs. 45-day US SPAC greenshoe distinction.

## 4. Confusions (5 Pairs)

2. **20% of Total Post-IPO Equity vs. 20% of Public Shares**: *Test* — 20% of total = **25% of public shares** (`5M / [20M + 5M] = 20%`).
3. **SPAC Warrant Strike Price (\$11.50) vs. Caption/Distractor Traps (\$1.50 / NAV)**: *Test* — Determined **at IPO** at a **15% premium** to unit price (**\$11.50** on \$10 US IPO; IFSCA floor = IPO share price), NEVER at NAV!
4. **FPA vs. PIPE**: *Test* — **FPA** is signed **at/before SPAC IPO** (target unknown); **PIPE** is signed **at de-SPAC** (after target chosen).
5. **Sponsor Letter Agreement (LOA) Counterparties**: *Test* — Signed at IPO between **SPAC, Sponsor, officers, and directors** (alongside IPO underwriters) for trust indemnification/waivers — NOT with the target company!
6. **India SEBI ICDR Green Shoe (30 Days) vs. US SPAC Green Shoe (45 Days)**: *Test* — Both cap over-allotment at **15%** for post-listing price stabilisation (no price guarantee!), but India/traditional US IPO = **30 days** vs. US SPAC = **45 days**.

## 5. Mind Map

- **Centre**: SPAC Financing, Warrants & Contracts
  - **Capital Stack & Dilution**
    - 20% total = 25% of public
    - 4 slices (Target 60–80%)
    - Redemptions crush Net Cash/sh
    - Basic vs fully diluted
  - **Warrants (\$11.50)**
    - 15% IPO premium (IFSCA ≥ IPO)
    - Exercise: 30d post / 12m IPO
    - 5-yr expiry; \$0 on liquidation
    - Call ≥ \$18; Cashless (P−E)/P
    - Derivative liability (SEC 2021)
  - **Promises & Backstops**
    - FPA = signed at/before IPO
    - PIPE = signed at de-SPAC
    - NRA = paid not to redeem
    - Prepaid forward ≠ perm cash
  - **7 Contracts (C-U-T-W-L-P-A)**
    - Charter / MAA (sunset, rights)
    - Underwriting (Greenshoe 15%)
    - Trust / Escrow Agreement
    - Warrant Agreement
    - Sponsor LOA (trust indemnity)
    - Private Placement & Reg Rights
    - Admin Services (\$10k/mo, no salary)

## 6. Sums (Basic Calculator, Worked Twice)

### Sum 1 — Redemption Sensitivity on Net Cash per Share (D24 SPAC Continued)

- *Question*: Using our D24 US SPAC (20M public shares at \$10 = \$200M trust, 5M sponsor founder shares = 20% of 25M total, \$10M deal fees), compare Net Cash per Share at **0% redemption** vs. **80% redemption**. *(Pause)*
- *Calculator*:
  - **0% redemption**: Remaining trust `200 − 10 = 190`; shares `20 + 5 = 25`; `190 ÷ 25 = 7.60` (**\$7.60/share**).
  - **80% redemption**: 16M public shares redeem (\$160M leaves); 4M public shares remain with \$40M trust. Net cash `40 − 10 = 30`; remaining shares `4 + 5 = 9`; `30 ÷ 9 = 3.3333` (**\$3.33/share**).
- *Answer*: Net Cash per Share plunges from **\$7.60** (at 0% redemption) to **\$3.33** (at 80% redemption)!
- *Meaning*: Because 5M founder shares and \$10M fees stay fixed while 80% of public cash exits, non-redeeming investors suffer brutal dilution.
- *Second check*: Total dilution per remaining share at 80% redemption \$= 10.00 - 3.33 = \$6.67\$ (`$6.67 × 9M = $60M` = `$50M` founder shares at `$10` + `$10M` fees!).
- *When this road leads you wrong*: Computing Net Cash per Share only at 0% redemption without testing high-redemption scenarios.

### Sum 2 — Cashless Warrant Exercise

- *Question*: Suppose a SPAC's post-merger stock trades at **\$P = \$20.00\$** and warrants have strike **\$E = \$11.50\$**. How many net shares does a holder of **1,000 warrants** receive in a **cashless exercise**? *(Pause)*
- *Calculator*:
  - Per warrant: `20 − 11.50 = 8.50`; `8.50 ÷ 20 = 0.425` shares.
  - For 1,000 warrants: `0.425 × 1000 = 425` shares.
- *Answer*: **425 net shares** (0.425 shares per warrant, zero cash paid to company).
- *Meaning*: Cashless exercise cuts share issuance from 1,000 to 425 shares, reducing dilution while giving the holder the exact same dollar profit.
- *Second check*: Value of 425 shares \$= 425 \times \$20 = \$8,500\$; cash-exercise profit \$= 1,000 \times (\$20 - \$11.50) = \$8,500\$ — exact match!
- *When this road leads you wrong*: Dividing \$(P - E)\$ by strike \$E\$ instead of market price \$P\$.

## 7. Case (5 Marks) & 5 Past-Exam Style Questions

### 5-Mark Case: Guwahati Bio-Packaging Limited (Guwahati, Assam)

**Guwahati Bio-Packaging Limited** (founder **Pranjal Das**, advisor **Nabanita Kalita**) reviews a US SPAC merger proposal from **Brahma Valley Acquisition Corp**. Brahma Valley raised **\$100 million** via 10 million public Class A shares at \$10 (with 2.5 million sponsor Class B founder shares, \$6 million total deal fees, and detachable \$11.50 warrants). At the IPO, an institutional anchor signed a binding commitment to buy \$20 million of shares at \$10 upon merger closing. At the de-SPAC vote, **75% of public shareholders redeem**. Post-merger, suppose the stock rallies to **\$23.00** and the company calls public warrants for cashless exercise. Separately, a third-party printer sues the SPAC for an unpaid \$1 million bill without having signed a trust waiver.

**Questions (1 mark each)**:

1. Verify Brahma Valley's sponsor promote percentage of total post-IPO equity, and compute **Net Cash per Share** at 75% public redemption (before the anchor funds).
   - *Answer*: Sponsor promote \$= 2.5 / (10 + 2.5) = 2.5 / 12.5 = \mathbf{20%}\$ (25% of public shares). At 75% redemption, 2.5M public shares (\$25M) remain: Net Cash per Share \$= (25 - 6) / (2.5 + 2.5) = 19 / 5 = \mathbf{\$3.80\text{ per share}}\$.
2. What is the institutional anchor's IPO-stage \$20 million pre-commitment called, and how does it differ from a PIPE?
   - *Answer*: **Forward Purchase Agreement (FPA)** — signed **at or before the SPAC IPO** before a target is known (whereas a **PIPE** is signed **at de-SPAC** after target identification).
3. At post-merger stock price \$P = \$23.00\$ and strike \$E = \$11.50\$, how many net shares does a holder of 200 warrants receive on cashless exercise?
   - *Answer*: \$(23 - 11.50) / 23 = 11.50 / 23 = 0.50\$ shares/warrant \$\rightarrow 200 \times 0.50 = \mathbf{100\text{ net shares}}\$.
4. Which IPO contract requires Brahma Valley's sponsor to indemnify the Trust Account against the printer's \$1 million claim, and with whom was it executed?
   - *Answer*: **Sponsor Letter Agreement (LOA / Insider Letter)**, executed at IPO between the **SPAC, its Sponsor, officers, and directors** (alongside IPO underwriters — NOT with Guwahati Bio-Packaging).
5. Under SEC April 2021 accounting guidance, how are SPAC warrants with tender-offer/variable settlement clauses classified on the balance sheet?
   - *Answer*: As **derivative liabilities** marked to fair value through P&L each quarter (creating non-cash earnings volatility).

### 5 Past-Exam Style Questions (Untouched Points)

1. **Warrant Exercise Timing**: When do standard US SPAC public warrants first become exercisable, when do they expire, and at what stock price can the company call them for redemption?
   - *Answer*: Exercisable after the **later of 30 days post-de-SPAC OR 12 months post-IPO**; expire **5 years** post-merger (or \$0 on liquidation); callable if stock trades **\$\ge \$18.00\$** for 20 of 30 trading days.
2. **IFSCA Warrant Escrow Entitlement**: Under IFSCA Regulation 54(13)(f), do warrant holders have any claim to escrow funds upon liquidation or redemption?
   - *Answer*: **No** — warrants have **zero entitlement** to escrow funds upon either liquidation OR redemption.
3. **India Green Shoe Option (SEBI ICDR 2018)**: Under SEBI ICDR Regulations, 2018 (Reg. 57 IPO), what is the maximum over-allotment cap, stabilisation window, and does it guarantee the listing price?
   - *Answer*: Up to **15%** of issue size for up to **30 days** from trading start (vs. 45 days in US SPACs), managed by a Stabilising Agent — it stabilizes post-listing price and does **NOT guarantee** the listing price.
4. **Administrative Services Agreement**: Can SPAC sponsor officers draw high cash salaries from the Trust Account while searching for a target?
   - *Answer*: **No** — officers receive **zero cash salary** from the Trust Account; only a modest monthly administrative/office fee (e.g., \$10,000/month) from non-trust working capital is permitted.
5. **Non-Redemption Agreements (NRAs) vs. Prepaid Forwards**: How do NRAs work, and why do prepaid forward transactions fail to deliver permanent net cash?
   - *Answer*: **NRAs** pay institutional holders (in sponsor shares/fees) not to redeem public shares; **prepaid forwards** only preserve headline cash temporarily because the counterparty can put shares back at ~\$10, creating future cash outflows and derivative liabilities.

## 8. Homework

- **Question**: Looking back across all of Module D — from Thulir's first venture-debt term sheet to green finance and SPACs — which single financing path fits Thulir Dryers Private Limited best today, and why? *(Course capstone reflection for Module D wrap-up.)*

## Machine-Check CSV (D26)

```
lesson,step,fids,qids
D26,1,D7.8f1 D7.8f2 D7.8f3 D7.8f4 D7.8f6,D7.1-30 D7.8-1
D26,2,D7.8f5 D7.10f1 D7.10f2 D7.10f3 D7.10f4 D7.10f5 D7.10f6 D7.10f7,D7.1-33 D7.1-34 D7.10-1 D7.10-2 D7.10-3 D7.10-4 D7.10-5 D7.10-6 D7.10-7
D26,3,D7.11f1 D7.11f2 D7.11f3 D7.11f4 D7.11f5 D7.11f6,
D26,4,D7.12f1 D7.12f2 D7.12f3 D7.12f4 D7.12f5 D7.12f6 D7.12f7 D7.12f8 D7.12f9,D7.1-8 D7.1-32 D7.3-9 D7.12-1 D7.12-2 D7.12-4 D7.12-5
```

---

## Closing Notes (Part 2 — D25 & D26)

### NUMBERS WE ADDED (for Module D completion)

- **D25 — Hypothetical GIFT City SPAC 80% Test**: \$100M escrow, \$3M deferred underwriting commission, \$2M escrow-income taxes \$\rightarrow\$ net base \$95M \$\rightarrow\$ 80% minimum target FMV = \$76M; US vs. IFSCA voting example on 100M shares (20M sponsor + 80M public).
- **D26 — Continuation of D24 US SPAC Dilution & Warrant Sums**: \$200M trust (20M public shares + 5M founder shares), \$10M deal fees \$\rightarrow\$ Net Cash/share \$7.60 at 0% redemption vs. \$3.33 at 80% redemption; cashless warrant exercise at \$P = \$20\$, \$E = \$11.50 \rightarrow 0.425\$ shares/warrant (425 shares per 1,000 warrants).

### Forward-Dependency & Class Load Notes

- **Need something taught later?** Neither D25 nor D26 depends on any later class — D26 closes Module D cleanly.
- **Too full or too thin?** **D25** (21 facts, 5 past questions) is crisp and focused; **D26** (28 facts, 18 past questions) sits comfortably below the 35-fact threshold with a tight 4-step structure (no split needed).
